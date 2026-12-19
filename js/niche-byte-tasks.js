// Niche Byte: 60 daily Python tasks with hidden tests, approach weights and
// reference solutions. Every reference is verified by tools/check-daily.mjs.

export const TASKS = [
  {
    id: "t01",
    title: "Double a number",
    prompt: "Write a Python function that returns a number doubled.",
    func: "double",
    signature: "double(x)",
    example: "double(4) → 8",
    imports: ["math"],
    tests: [
      { name: "positive number", args: [4], expected: 8 },
      { name: "negative number", args: [-3], expected: -6 },
      { name: "zero", args: [0], expected: 0 },
      { name: "large number", args: [12345], expected: 24690 }
    ],
    approaches: [
      { id: "shift", label: "x << 1", weight: 4, match: { all: ["op:lshift"] }, ref: `def double(x):
    return x << 1` },
      { id: "fsum", label: "math.fsum([x, x])", weight: 3, match: { all: ["call:fsum"] }, ref: `import math
def double(x):
    return math.fsum([x, x])` },
      { id: "add-self", label: "x + x", weight: 24, match: { all: ["op:add"], none: ["op:mul", "op:lshift"] }, ref: `def double(x):
    return x + x` },
      { id: "mul", label: "x * 2", weight: 64, match: { all: ["op:mul"] }, ref: `def double(x):
    return x * 2` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t02",
    title: "Add two numbers",
    prompt: "Write a Python function that returns the sum of two numbers.",
    func: "add",
    signature: "add(a, b)",
    example: "add(2, 3) → 5",
    imports: ["math", "functools", "operator"],
    tests: [
      { name: "small positives", args: [2, 3], expected: 5 },
      { name: "opposites cancel", args: [-4, 4], expected: 0 },
      { name: "both zero", args: [0, 0], expected: 0 },
      { name: "negative result", args: [10, -30], expected: -20 },
      { name: "larger numbers", args: [100, 250], expected: 350 }
    ],
    approaches: [
      { id: "fsum", label: "math.fsum([a, b])", weight: 3, match: { all: ["call:fsum"] }, ref: `import math
def add(a, b):
    return math.fsum([a, b])` },
      { id: "reduce", label: "functools.reduce(+, [a, b])", weight: 8, match: { all: ["call:reduce"] }, ref: `import functools
def add(a, b):
    return functools.reduce(lambda x, y: x + y, [a, b])` },
      { id: "operator-add", label: "operator.add(a, b)", weight: 10, match: { all: ["call:add"] }, ref: `import operator
def add(a, b):
    return operator.add(a, b)` },
      { id: "builtin-sum", label: "sum([a, b])", weight: 18, match: { all: ["call:sum"] }, ref: `def add(a, b):
    return sum([a, b])` },
      { id: "plus", label: "a + b", weight: 58, match: { all: ["op:add"] }, ref: `def add(a, b):
    return a + b` }
    ],
    other: { id: "other", label: "Other working approach", weight: 3 }
  },
  {
    id: "t03",
    title: "Square a number",
    prompt: "Write a Python function that returns a number squared.",
    func: "square",
    signature: "square(x)",
    example: "square(3) → 9",
    imports: ["math"],
    tests: [
      { name: "zero", args: [0], expected: 0 },
      { name: "small number", args: [3], expected: 9 },
      { name: "negative number", args: [-5], expected: 25 },
      { name: "one", args: [1], expected: 1 },
      { name: "larger number", args: [12], expected: 144 }
    ],
    approaches: [
      { id: "math-prod", label: "math.prod([x, x])", weight: 2, match: { all: ["call:prod"] }, ref: `import math
def square(x):
    return math.prod([x, x])` },
      { id: "math-pow", label: "math.pow(x, 2)", weight: 6, match: { all: ["call:pow", "mod:math"] }, ref: `import math
def square(x):
    return math.pow(x, 2)` },
      { id: "pow", label: "pow(x, 2)", weight: 10, match: { all: ["call:pow"], none: ["mod:math"] }, ref: `def square(x):
    return pow(x, 2)` },
      { id: "op-pow", label: "x ** 2", weight: 25, match: { all: ["op:pow"] }, ref: `def square(x):
    return x ** 2` },
      { id: "op-mul", label: "x * x", weight: 55, match: { all: ["op:mul"] }, ref: `def square(x):
    return x * x` }
    ],
    other: { id: "other", label: "Other working approach", weight: 2 }
  },
  {
    id: "t04",
    title: "Sum a list",
    prompt: "Write a Python function that returns the sum of a list of numbers.",
    func: "sum_list",
    signature: "sum_list(items)",
    example: "sum_list([1, 2, 3]) → 6",
    imports: ["math", "functools"],
    tests: [
      { name: "empty list", args: [[]], expected: 0 },
      { name: "small positives", args: [[1, 2, 3]], expected: 6 },
      { name: "negatives and positives", args: [[-2, 5, -7]], expected: -4 },
      { name: "single item", args: [[10]], expected: 10 },
      { name: "longer list", args: [[1, 2, 3, 4, 5]], expected: 15 },
      { name: "all zero", args: [[0, 0, 0]], expected: 0 }
    ],
    approaches: [
      { id: "fsum", label: "math.fsum(items)", weight: 4, match: { all: ["call:fsum"] }, ref: `import math
def sum_list(items):
    return math.fsum(items)` },
      { id: "reduce", label: "functools.reduce(+, items)", weight: 7, match: { all: ["call:reduce"] }, ref: `import functools
def sum_list(items):
    return functools.reduce(lambda a, b: a + b, items, 0)` },
      { id: "sum-map", label: "sum(map(...))", weight: 7, match: { all: ["call:sum", "call:map"] }, ref: `def sum_list(items):
    return sum(map(lambda x: x, items))` },
      { id: "sum-generator", label: "sum() with a generator", weight: 12, match: { all: ["call:sum", "ast:comp-gen"] }, ref: `def sum_list(items):
    return sum(x for x in items)` },
      { id: "builtin-sum", label: "sum(items)", weight: 38, match: { all: ["call:sum"] }, ref: `def sum_list(items):
    return sum(items)` },
      { id: "recursion", label: "recursion", weight: 3, match: { all: ["ast:recursion"] }, ref: `def sum_list(items):
    if not items:
        return 0
    return items[0] + sum_list(items[1:])` },
      { id: "while", label: "while loop with +=", weight: 8, match: { all: ["ast:while"], none: ["call:sum"] }, ref: `def sum_list(items):
    total = 0
    i = 0
    while i < len(items):
        total += items[i]
        i += 1
    return total` },
      { id: "for", label: "for loop with +=", weight: 18, match: { all: ["ast:for"], none: ["call:sum"] }, ref: `def sum_list(items):
    total = 0
    for x in items:
        total += x
    return total` }
    ],
    other: { id: "other", label: "Other working approach", weight: 3 }
  },
  {
    id: "t05",
    title: "Average a list",
    prompt: "Write a Python function that returns the average of a list of numbers. Return 0 for an empty list.",
    func: "average",
    signature: "average(items)",
    example: "average([2, 4, 6]) → 4",
    imports: ["statistics", "math", "functools"],
    tests: [
      { name: "empty list", args: [[]], expected: 0 },
      { name: "whole result", args: [[2, 4, 6]], expected: 4 },
      { name: "decimal result", args: [[1, 2]], expected: 1.5 },
      { name: "opposites cancel", args: [[-5, 5]], expected: 0 },
      { name: "single item", args: [[10]], expected: 10 },
      { name: "mixed list", args: [[1, 2, 3, 4]], expected: 2.5 }
    ],
    approaches: [
      { id: "fmean", label: "statistics.fmean()", weight: 5, match: { all: ["call:fmean"] }, ref: `import statistics
def average(items):
    return statistics.fmean(items) if items else 0` },
      { id: "mean", label: "statistics.mean()", weight: 10, match: { all: ["call:mean"] }, ref: `import statistics
def average(items):
    return statistics.mean(items) if items else 0` },
      { id: "reduce", label: "functools.reduce() / len()", weight: 7, match: { all: ["call:reduce"] }, ref: `import functools
def average(items):
    if not items:
        return 0
    return functools.reduce(lambda a, b: a + b, items) / len(items)` },
      { id: "fsum", label: "math.fsum() / len()", weight: 8, match: { all: ["call:fsum"] }, ref: `import math
def average(items):
    if not items:
        return 0
    return math.fsum(items) / len(items)` },
      { id: "sum", label: "sum(items) / len(items)", weight: 45, match: { all: ["call:sum"] }, ref: `def average(items):
    return sum(items) / len(items) if items else 0` },
      { id: "loop", label: "for loop with +=", weight: 20, match: { any: ["ast:for", "ast:while"] }, ref: `def average(items):
    if not items:
        return 0
    total = 0
    for x in items:
        total += x
    return total / len(items)` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t06",
    title: "Reverse a string",
    prompt: "Write a Python function that returns a string reversed.",
    func: "reverse_string",
    signature: "reverse_string(text)",
    example: "reverse_string(\"abc\") → \"cba\"",
    imports: [],
    tests: [
      { name: "empty string", args: [""], expected: "" },
      { name: "three letters", args: ["abc"], expected: "cba" },
      { name: "single letter", args: ["a"], expected: "a" },
      { name: "two words", args: ["hello world"], expected: "dlrow olleh" },
      { name: "accented text", args: ["été"], expected: "été" },
      { name: "two letters", args: ["ab"], expected: "ba" }
    ],
    approaches: [
      { id: "recursion", label: "recursion", weight: 5, match: { all: ["ast:recursion"] }, ref: `def reverse_string(text):
    if len(text) <= 1:
        return text
    return reverse_string(text[1:]) + text[0]` },
      { id: "list-reverse", label: "list.reverse() + join()", weight: 7, match: { all: ["call:join", "call:reverse"] }, ref: `def reverse_string(text):
    chars = list(text)
    chars.reverse()
    return "".join(chars)` },
      { id: "reversed-join", label: "\"\".join(reversed(text))", weight: 20, match: { all: ["call:join", "call:reversed"] }, ref: `def reverse_string(text):
    return "".join(reversed(text))` },
      { id: "loop", label: "for loop prepending", weight: 10, match: { all: ["ast:for"] }, ref: `def reverse_string(text):
    out = ""
    for ch in text:
        out = ch + out
    return out` },
      { id: "slice", label: "text[::-1]", weight: 55, match: { all: ["ast:rev-slice"] }, ref: `def reverse_string(text):
    return text[::-1]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 3 }
  },
  {
    id: "t07",
    title: "Count words",
    prompt: "Write a Python function that returns the number of words in a sentence.",
    func: "count_words",
    signature: "count_words(text)",
    example: "count_words(\"hello world\") → 2",
    imports: ["re"],
    tests: [
      { name: "empty text", args: [""], expected: 0 },
      { name: "one word", args: ["hello"], expected: 1 },
      { name: "two words", args: ["hello world"], expected: 2 },
      { name: "extra spaces", args: ["  one   two three "], expected: 3 },
      { name: "five short words", args: ["a b c d e"], expected: 5 },
      { name: "mixed whitespace", args: ["one\ttwo\nthree"], expected: 3 }
    ],
    approaches: [
      { id: "regex", label: "re.findall()", weight: 8, match: { all: ["call:findall"] }, ref: `import re
def count_words(text):
    return len(re.findall(r"\\w+", text))` },
      { id: "sum-generator", label: "sum() with a generator", weight: 10, match: { all: ["call:sum", "ast:comp-gen"] }, ref: `def count_words(text):
    return sum(1 for _ in text.split())` },
      { id: "list-comp", label: "len([w for w in ...])", weight: 6, match: { all: ["ast:comp-list"] }, ref: `def count_words(text):
    return len([w for w in text.split() if w])` },
      { id: "loop", label: "loop over characters", weight: 15, match: { all: ["ast:for"], none: ["call:split"] }, ref: `def count_words(text):
    count = 0
    in_word = False
    for ch in text:
        if ch.isspace():
            in_word = False
        elif not in_word:
            count += 1
            in_word = True
    return count` },
      { id: "split-len", label: "len(text.split())", weight: 58, match: { all: ["call:split"] }, ref: `def count_words(text):
    return len(text.split())` }
    ],
    other: { id: "other", label: "Other working approach", weight: 3 }
  },
  {
    id: "t08",
    title: "Remove duplicates",
    prompt: "Write a Python function that removes duplicates from a list, keeping the first order.",
    func: "dedupe",
    signature: "dedupe(items)",
    example: "dedupe([1, 2, 2, 3, 1]) → [1, 2, 3]",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "numbers", args: [[1, 2, 2, 3, 1]], expected: [1, 2, 3] },
      { name: "words", args: [["a", "b", "a"]], expected: ["a", "b"] },
      { name: "all the same", args: [[1, 1, 1]], expected: [1] },
      { name: "order kept", args: [[3, 1, 2, 3]], expected: [3, 1, 2] }
    ],
    approaches: [
      { id: "dict-comp", label: "list({x: None for x in items})", weight: 5, match: { all: ["call:list", "ast:comp-dict"] }, ref: `def dedupe(items):
    return list({x: None for x in items})` },
      { id: "fromkeys", label: "list(dict.fromkeys(items))", weight: 50, match: { all: ["call:fromkeys"] }, ref: `def dedupe(items):
    return list(dict.fromkeys(items))` },
      { id: "seen-set", label: "seen set with append", weight: 25, match: { all: ["ast:for", "call:add"] }, ref: `def dedupe(items):
    seen = set()
    out = []
    for x in items:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out` },
      { id: "membership-loop", label: "loop with 'not in out'", weight: 14, match: { all: ["ast:for", "call:append"], none: ["call:set"] }, ref: `def dedupe(items):
    out = []
    for x in items:
        if x not in out:
            out.append(x)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 6 }
  },
  {
    id: "t09",
    title: "Swap two values",
    prompt: "Write a Python function that returns the two values in swapped order.",
    func: "swap",
    signature: "swap(a, b)",
    example: "swap(1, 2) → (2, 1)",
    imports: [],
    tests: [
      { name: "small numbers", args: [1, 2], expected: [2, 1] },
      { name: "both zero", args: [0, 0], expected: [0, 0] },
      { name: "negative and positive", args: [-1, 7], expected: [7, -1] },
      { name: "larger numbers", args: [10, 20], expected: [20, 10] },
      { name: "two negatives", args: [-5, -3], expected: [-3, -5] },
      { name: "another pair", args: [42, 17], expected: [17, 42] }
    ],
    approaches: [
      { id: "unpack-assign", label: "a, b = b, a", weight: 12, match: { all: ["ast:swap-assign"] }, ref: `def swap(a, b):
    a, b = b, a
    return a, b` },
      { id: "arithmetic", label: "add and subtract", weight: 10, match: { all: ["op:add", "op:sub"] }, ref: `def swap(a, b):
    a = a + b
    b = a - b
    a = a - b
    return a, b` },
      { id: "xor", label: "XOR swap", weight: 5, match: { all: ["op:bitxor"] }, ref: `def swap(a, b):
    a ^= b
    b ^= a
    a ^= b
    return a, b` },
      { id: "tuple-return", label: "return b, a", weight: 42, match: { all: ["ast:multi-return"], none: ["ast:assign", "op:add", "op:sub", "op:bitxor"] }, ref: `def swap(a, b):
    return b, a` },
      { id: "temp", label: "temporary variable", weight: 26, match: { all: ["ast:assign", "ast:multi-return"], none: ["ast:swap-assign", "op:add", "op:sub", "op:bitxor"] }, ref: `def swap(a, b):
    t = a
    a = b
    b = t
    return a, b` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t10",
    title: "Flatten a list",
    prompt: "Write a Python function that flattens one level of nested lists into a single list.",
    func: "flatten",
    signature: "flatten(nested)",
    example: "flatten([[1, 2], [3]]) → [1, 2, 3]",
    imports: ["itertools"],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "one empty list", args: [[[]]], expected: [] },
      { name: "two short lists", args: [[[1, 2], [3]]], expected: [1, 2, 3] },
      { name: "three lists", args: [[[1], [2], [3]]], expected: [1, 2, 3] },
      { name: "empty inner lists", args: [[[], [1], [], [2, 3]]], expected: [1, 2, 3] },
      { name: "words", args: [[["a", "b"], ["c"]]], expected: ["a", "b", "c"] }
    ],
    approaches: [
      { id: "chain-from", label: "itertools.chain.from_iterable()", weight: 8, match: { all: ["call:from_iterable"] }, ref: `import itertools
def flatten(nested):
    return list(itertools.chain.from_iterable(nested))` },
      { id: "chain-star", label: "list(itertools.chain(*nested))", weight: 6, match: { all: ["call:chain"] }, ref: `import itertools
def flatten(nested):
    return list(itertools.chain(*nested))` },
      { id: "sum-start", label: "sum(nested, [])", weight: 6, match: { all: ["call:sum"] }, ref: `def flatten(nested):
    return sum(nested, [])` },
      { id: "comprehension", label: "nested list comprehension", weight: 30, match: { all: ["ast:comp-list"] }, ref: `def flatten(nested):
    return [x for row in nested for x in row]` },
      { id: "loop", label: "for loop with extend()", weight: 45, match: { all: ["ast:for"] }, ref: `def flatten(nested):
    out = []
    for row in nested:
        out.extend(row)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t11",
    title: "Check a palindrome",
    prompt: "Write a Python function that returns True if text reads the same forwards and backwards, ignoring case and spaces.",
    func: "is_palindrome",
    signature: "is_palindrome(text)",
    example: "is_palindrome(\"abba\") → True",
    imports: ["re"],
    tests: [
      { name: "empty string", args: [""], expected: true },
      { name: "single letter", args: ["a"], expected: true },
      { name: "simple palindrome", args: ["abba"], expected: true },
      { name: "not a palindrome", args: ["abc"], expected: false },
      { name: "spaces and case", args: ["Never odd or even"], expected: true },
      { name: "plain word", args: ["hello"], expected: false },
      { name: "accented palindrome", args: ["Été"], expected: true }
    ],
    approaches: [
      { id: "regex", label: "re.sub() then slice compare", weight: 7, match: { all: ["call:sub"] }, ref: `import re
def is_palindrome(text):
    clean = re.sub(r"[^a-z0-9]", "", text.lower())
    return clean == clean[::-1]` },
      { id: "reversed-join", label: "\"\".join(reversed(clean))", weight: 18, match: { all: ["call:join", "call:reversed"] }, ref: `def is_palindrome(text):
    clean = "".join(c for c in text.lower() if c != " ")
    return clean == "".join(reversed(clean))` },
      { id: "recursion", label: "recursion", weight: 5, match: { all: ["ast:recursion"] }, ref: `def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    if len(clean) <= 1:
        return True
    if clean[0] != clean[-1]:
        return False
    return is_palindrome(clean[1:-1])` },
      { id: "two-pointer", label: "two pointers in a while loop", weight: 15, match: { all: ["ast:while"] }, ref: `def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    left = 0
    right = len(clean) - 1
    while left < right:
        if clean[left] != clean[right]:
            return False
        left += 1
        right -= 1
    return True` },
      { id: "slice", label: "clean == clean[::-1]", weight: 50, match: { all: ["ast:rev-slice"] }, ref: `def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    return clean == clean[::-1]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t12",
    title: "Get the last item",
    prompt: "Write a Python function that returns the last item of a list, or None if the list is empty.",
    func: "last_item",
    signature: "last_item(items)",
    example: "last_item([1, 2, 3]) → 3",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: null },
      { name: "single item", args: [[1]], expected: 1 },
      { name: "three items", args: [[1, 2, 3]], expected: 3 },
      { name: "words", args: [["a", "b"]], expected: "b" },
      { name: "negative numbers", args: [[-1, -2]], expected: -2 },
      { name: "None then number", args: [[null, 5]], expected: 5 }
    ],
    approaches: [
      { id: "unpack", label: "*_, last = items", weight: 5, match: { all: ["ast:starred"] }, ref: `def last_item(items):
    if not items:
        return None
    *_, last = items
    return last` },
      { id: "reversed-next", label: "next(reversed(items), None)", weight: 9, match: { all: ["call:reversed"] }, ref: `def last_item(items):
    return next(reversed(items), None)` },
      { id: "slice", label: "items[-1:][0]", weight: 6, match: { all: ["ast:slice"] }, ref: `def last_item(items):
    return items[-1:][0] if items else None` },
      { id: "neg-index", label: "items[-1]", weight: 55, match: { all: ["ast:neg-index"] }, ref: `def last_item(items):
    return items[-1] if items else None` },
      { id: "len-index", label: "items[len(items) - 1]", weight: 20, match: { all: ["call:len"] }, ref: `def last_item(items):
    if not items:
        return None
    return items[len(items) - 1]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t13",
    title: "Find the maximum",
    prompt: "Write a Python function that returns the largest number in a list, or None if the list is empty.",
    func: "find_max",
    signature: "find_max(items)",
    example: "find_max([1, 2, 3]) → 3",
    imports: ["functools"],
    tests: [
      { name: "empty list", args: [[]], expected: null },
      { name: "positive list", args: [[1, 2, 3]], expected: 3 },
      { name: "all negative", args: [[-5, -2, -9]], expected: -2 },
      { name: "single item", args: [[7]], expected: 7 },
      { name: "repeated max", args: [[4, 4, 2]], expected: 4 },
      { name: "zero and negatives", args: [[0, -1, 0]], expected: 0 }
    ],
    approaches: [
      { id: "recursion", label: "recursion", weight: 7, match: { all: ["ast:recursion"] }, ref: `def find_max(items):
    if not items:
        return None
    if len(items) == 1:
        return items[0]
    rest = find_max(items[1:])
    return items[0] if items[0] > rest else rest` },
      { id: "reduce", label: "functools.reduce()", weight: 8, match: { all: ["call:reduce"] }, ref: `import functools
def find_max(items):
    if not items:
        return None
    return functools.reduce(lambda a, b: a if a > b else b, items)` },
      { id: "sorted", label: "sorted(items)[-1]", weight: 12, match: { all: ["call:sorted"] }, ref: `def find_max(items):
    if not items:
        return None
    return sorted(items)[-1]` },
      { id: "builtin-max", label: "max(items)", weight: 48, match: { all: ["call:max"] }, ref: `def find_max(items):
    return max(items) if items else None` },
      { id: "loop", label: "for loop", weight: 20, match: { all: ["ast:for"] }, ref: `def find_max(items):
    if not items:
        return None
    best = items[0]
    for x in items[1:]:
        if x > best:
            best = x
    return best` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t14",
    title: "Title-case a sentence",
    prompt: "Write a Python function that capitalises the first letter of each word in a sentence.",
    func: "title_case",
    signature: "title_case(text)",
    example: "title_case(\"hello world\") → \"Hello World\"",
    imports: ["string"],
    tests: [
      { name: "empty string", args: [""], expected: "" },
      { name: "two words", args: ["hello world"], expected: "Hello World" },
      { name: "mixed case", args: ["hELLO wORLD"], expected: "Hello World" },
      { name: "three words", args: ["one two three"], expected: "One Two Three" },
      { name: "already mixed", args: ["MiXeD CaSe"], expected: "Mixed Case" },
      { name: "single word", args: ["python"], expected: "Python" }
    ],
    approaches: [
      { id: "capwords", label: "string.capwords(text)", weight: 12, match: { all: ["call:capwords"] }, ref: `import string
def title_case(text):
    return string.capwords(text)` },
      { id: "join-comp", label: "\" \".join(w.capitalize() ...)", weight: 25, match: { all: ["call:join", "ast:comp-gen"] }, ref: `def title_case(text):
    return " ".join(w.capitalize() for w in text.split())` },
      { id: "loop", label: "loop with append()", weight: 10, match: { all: ["ast:for"] }, ref: `def title_case(text):
    words = []
    for w in text.split():
        words.append(w.capitalize())
    return " ".join(words)` },
      { id: "title", label: "text.title()", weight: 48, match: { all: ["call:title"] }, ref: `def title_case(text):
    return text.title()` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t15",
    title: "Count vowels",
    prompt: "Write a Python function that counts the vowels (a, e, i, o, u) in a string, ignoring case.",
    func: "count_vowels",
    signature: "count_vowels(text)",
    example: "count_vowels(\"hello world\") → 3",
    imports: ["re"],
    tests: [
      { name: "empty string", args: [""], expected: 0 },
      { name: "all vowels", args: ["aeiou"], expected: 5 },
      { name: "uppercase vowels", args: ["AEIOU"], expected: 5 },
      { name: "mixed words", args: ["hello world"], expected: 3 },
      { name: "no vowels", args: ["rhythm"], expected: 0 },
      { name: "repeated vowels", args: ["banana"], expected: 3 }
    ],
    approaches: [
      { id: "regex", label: "len(re.findall(...))", weight: 8, match: { all: ["call:findall"] }, ref: `import re
def count_vowels(text):
    return len(re.findall(r"[aeiou]", text.lower()))` },
      { id: "filter", label: "len(filter(...))", weight: 6, match: { all: ["call:filter"] }, ref: `def count_vowels(text):
    return len(list(filter(lambda c: c in "aeiou", text.lower())))` },
      { id: "sum-generator", label: "sum() with a generator", weight: 32, match: { all: ["call:sum", "ast:comp-gen"] }, ref: `def count_vowels(text):
    return sum(1 for c in text.lower() if c in "aeiou")` },
      { id: "sum-list-comp", label: "sum() with a list comprehension", weight: 10, match: { all: ["call:sum", "ast:comp-list"] }, ref: `def count_vowels(text):
    return sum([1 for c in text.lower() if c in "aeiou"])` },
      { id: "while", label: "while loop", weight: 9, match: { all: ["ast:while"] }, ref: `def count_vowels(text):
    count = 0
    i = 0
    while i < len(text):
        if text[i].lower() in "aeiou":
            count += 1
        i += 1
    return count` },
      { id: "for", label: "for loop", weight: 30, match: { all: ["ast:for"] }, ref: `def count_vowels(text):
    count = 0
    for c in text.lower():
        if c in "aeiou":
            count += 1
    return count` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t16",
    title: "Merge two dicts",
    prompt: "Write a Python function that merges two dicts. Values from the second dict win on shared keys.",
    func: "merge_dicts",
    signature: "merge_dicts(a, b)",
    example: "merge_dicts({\"a\": 1}, {\"b\": 2}) → {\"a\": 1, \"b\": 2}",
    imports: ["collections"],
    tests: [
      { name: "both empty", args: [{}, {}], expected: {} },
      { name: "different keys", args: [{ a: 1 }, { b: 2 }], expected: { a: 1, b: 2 } },
      { name: "shared key", args: [{ a: 1, b: 2 }, { b: 3, c: 4 }], expected: { a: 1, b: 3, c: 4 } },
      { name: "empty second", args: [{ x: 1 }, {}], expected: { x: 1 } },
      { name: "empty first", args: [{}, { y: 2 }], expected: { y: 2 } },
      { name: "one shared key", args: [{ k: 1 }, { k: 2 }], expected: { k: 2 } }
    ],
    approaches: [
      { id: "chainmap", label: "collections.ChainMap()", weight: 5, match: { all: ["call:ChainMap"] }, ref: `import collections
def merge_dicts(a, b):
    return dict(collections.ChainMap(b, a))` },
      { id: "copy-update", label: "copy() then update()", weight: 26, match: { any: ["call:copy", "call:update"] }, ref: `def merge_dicts(a, b):
    out = a.copy()
    out.update(b)
    return out` },
      { id: "dict-kwargs", label: "dict(a, **b)", weight: 6, match: { all: ["call:dict"] }, ref: `def merge_dicts(a, b):
    return dict(a, **b)` },
      { id: "union", label: "a | b", weight: 12, match: { all: ["op:bitor"] }, ref: `def merge_dicts(a, b):
    return a | b` },
      { id: "loop", label: "loop over items()", weight: 12, match: { all: ["ast:for"] }, ref: `def merge_dicts(a, b):
    out = {}
    for k, v in a.items():
        out[k] = v
    for k, v in b.items():
        out[k] = v
    return out` },
      { id: "unpack", label: "{**a, **b}", weight: 34, match: { all: ["ast:dict-literal"], none: ["call:copy", "call:update", "call:dict", "op:bitor", "ast:for", "call:ChainMap"] }, ref: `def merge_dicts(a, b):
    return {**a, **b}` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t17",
    title: "Sort by a key",
    prompt: "Write a Python function that returns a new list of [name, score] pairs sorted by score from low to high. Keep ties in their original order.",
    func: "sort_by_key",
    signature: "sort_by_key(pairs)",
    example: "sort_by_key([[\"b\", 2], [\"a\", 1]]) → [[\"a\", 1], [\"b\", 2]]",
    imports: ["operator"],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "two pairs", args: [[["b", 2], ["a", 1]]], expected: [["a", 1], ["b", 2]] },
      { name: "single pair", args: [[["x", 5]]], expected: [["x", 5]] },
      { name: "stable tie order", args: [[["a", 2], ["b", 2], ["c", 1]]], expected: [["c", 1], ["a", 2], ["b", 2]] },
      { name: "negative score", args: [[["u", -1], ["v", 0]]], expected: [["u", -1], ["v", 0]] }
    ],
    approaches: [
      { id: "itemgetter", label: "key=operator.itemgetter(1)", weight: 18, match: { all: ["call:itemgetter"] }, ref: `import operator
def sort_by_key(pairs):
    return sorted(pairs, key=operator.itemgetter(1))` },
      { id: "helper", label: "sorted() with a key function", weight: 8, match: { all: ["call:sorted", "ast:helper"] }, ref: `def sort_by_key(pairs):
    def score(pair):
        return pair[1]
    return sorted(pairs, key=score)` },
      { id: "list-sort", label: "copy then list.sort()", weight: 14, match: { all: ["call:sort"] }, ref: `def sort_by_key(pairs):
    out = list(pairs)
    out.sort(key=lambda p: p[1])
    return out` },
      { id: "sorted-lambda", label: "sorted(..., key=lambda ...)", weight: 46, match: { all: ["call:sorted"] }, ref: `def sort_by_key(pairs):
    return sorted(pairs, key=lambda p: p[1])` },
      { id: "manual", label: "manual insertion sort", weight: 9, match: { any: ["ast:for", "ast:while"] }, ref: `def sort_by_key(pairs):
    out = [list(p) for p in pairs]
    for i in range(1, len(out)):
        cur = out[i]
        j = i - 1
        while j >= 0 and out[j][1] > cur[1]:
            out[j + 1] = out[j]
            j -= 1
        out[j + 1] = cur
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t18",
    title: "Clamp a number",
    prompt: "Write a Python function that keeps a number inside the range lo to hi.",
    func: "clamp",
    signature: "clamp(x, lo, hi)",
    example: "clamp(15, 0, 10) → 10",
    imports: [],
    tests: [
      { name: "already inside", args: [5, 0, 10], expected: 5 },
      { name: "below range", args: [-3, 0, 10], expected: 0 },
      { name: "above range", args: [15, 0, 10], expected: 10 },
      { name: "single point range", args: [0, 0, 0], expected: 0 },
      { name: "negative range", args: [-5, -10, -1], expected: -5 },
      { name: "on lower edge", args: [10, 10, 20], expected: 10 },
      { name: "on upper edge", args: [20, 10, 20], expected: 20 }
    ],
    approaches: [
      { id: "sorted", label: "sorted([x, lo, hi])[1]", weight: 7, match: { all: ["call:sorted"] }, ref: `def clamp(x, lo, hi):
    return sorted([x, lo, hi])[1]` },
      { id: "minmax", label: "max(lo, min(x, hi))", weight: 48, match: { any: ["call:min", "call:max"] }, ref: `def clamp(x, lo, hi):
    return max(lo, min(x, hi))` },
      { id: "ternary", label: "nested conditional expression", weight: 12, match: { all: ["ast:ternary"] }, ref: `def clamp(x, lo, hi):
    return lo if x < lo else hi if x > hi else x` },
      { id: "if", label: "if branches", weight: 28, match: { all: ["ast:if"] }, ref: `def clamp(x, lo, hi):
    if x < lo:
        return lo
    if x > hi:
        return hi
    return x` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t19",
    title: "Repeat a string",
    prompt: "Write a Python function that repeats text n times. Return an empty string when n is zero or less.",
    func: "repeat_string",
    signature: "repeat_string(text, n)",
    example: "repeat_string(\"ab\", 3) → \"ababab\"",
    imports: ["itertools"],
    tests: [
      { name: "three copies", args: ["ab", 3], expected: "ababab" },
      { name: "zero copies", args: ["x", 0], expected: "" },
      { name: "one copy", args: ["hi", 1], expected: "hi" },
      { name: "negative count", args: ["a", -2], expected: "" },
      { name: "empty text", args: ["", 5], expected: "" },
      { name: "accented character", args: ["é", 2], expected: "éé" }
    ],
    approaches: [
      { id: "itertools-repeat", label: "itertools.repeat()", weight: 4, match: { all: ["call:repeat"] }, ref: `import itertools
def repeat_string(text, n):
    if n <= 0:
        return ""
    return "".join(itertools.repeat(text, n))` },
      { id: "recursion", label: "recursion", weight: 5, match: { all: ["ast:recursion"] }, ref: `def repeat_string(text, n):
    if n <= 0:
        return ""
    return text + repeat_string(text, n - 1)` },
      { id: "join-list", label: "\"\".join([text] * n)", weight: 18, match: { all: ["call:join"] }, ref: `def repeat_string(text, n):
    if n <= 0:
        return ""
    return "".join([text] * n)` },
      { id: "while", label: "while loop with +=", weight: 6, match: { all: ["ast:while"] }, ref: `def repeat_string(text, n):
    out = ""
    while n > 0:
        out += text
        n -= 1
    return out` },
      { id: "for", label: "for loop with +=", weight: 10, match: { all: ["ast:for"] }, ref: `def repeat_string(text, n):
    out = ""
    for _ in range(n):
        out += text
    return out` },
      { id: "mul", label: "text * n", weight: 52, match: { all: ["op:mul"] }, ref: `def repeat_string(text, n):
    return text * n if n > 0 else ""` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t20",
    title: "Unique letters",
    prompt: "Write a Python function that returns the unique letters of a word as a sorted lowercase string.",
    func: "unique_letters",
    signature: "unique_letters(word)",
    example: "unique_letters(\"hello\") → \"ehlo\"",
    imports: [],
    tests: [
      { name: "empty word", args: [""], expected: "" },
      { name: "repeated letters", args: ["hello"], expected: "ehlo" },
      { name: "banana", args: ["banana"], expected: "abn" },
      { name: "mixed case", args: ["aAa"], expected: "a" },
      { name: "reverse order", args: ["cba"], expected: "abc" },
      { name: "accented letters", args: ["café"], expected: "acfé" }
    ],
    approaches: [
      { id: "set-comp", label: "{c.lower() for c in word}", weight: 12, match: { all: ["call:join", "ast:comp-set"] }, ref: `def unique_letters(word):
    letters = {c.lower() for c in word}
    return "".join(sorted(letters))` },
      { id: "fromkeys", label: "dict.fromkeys()", weight: 14, match: { all: ["call:fromkeys"] }, ref: `def unique_letters(word):
    chars = sorted(word.lower())
    return "".join(dict.fromkeys(chars))` },
      { id: "loop", label: "loop with append()", weight: 12, match: { all: ["ast:for"] }, ref: `def unique_letters(word):
    seen = []
    for c in word.lower():
        if c not in seen:
            seen.append(c)
    return "".join(sorted(seen))` },
      { id: "set-sorted", label: "\"\".join(sorted(set(word)))", weight: 57, match: { all: ["call:join", "call:set"] }, ref: `def unique_letters(word):
    return "".join(sorted(set(word.lower())))` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t21",
    title: "Seconds to h:m:s",
    prompt: "Write a Python function that turns a number of seconds into HH:MM:SS.",
    func: "seconds_to_hms",
    signature: "seconds_to_hms(seconds)",
    example: "seconds_to_hms(3661) → \"01:01:01\"",
    imports: [],
    tests: [
      { name: "zero", args: [0], expected: "00:00:00" },
      { name: "under a minute", args: [59], expected: "00:00:59" },
      { name: "one minute", args: [60], expected: "00:01:00" },
      { name: "one hour", args: [3600], expected: "01:00:00" },
      { name: "hour minute second", args: [3661], expected: "01:01:01" },
      { name: "end of day", args: [86399], expected: "23:59:59" },
      { name: "over a day", args: [90061], expected: "25:01:01" }
    ],
    approaches: [
      { id: "divmod", label: "divmod() twice", weight: 38, match: { all: ["call:divmod"] }, ref: `def seconds_to_hms(seconds):
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d}"` },
      { id: "format", label: "str.format()", weight: 12, match: { all: ["call:format"] }, ref: `def seconds_to_hms(seconds):
    h = seconds // 3600
    m = seconds // 60 % 60
    s = seconds % 60
    return "{:02d}:{:02d}:{:02d}".format(h, m, s)` },
      { id: "inline-fstring", label: "inline f-string", weight: 10, match: { all: ["ast:fstring-fmt", "op:floordiv"], none: ["call:divmod", "ast:while", "ast:assign"] }, ref: `def seconds_to_hms(seconds):
    return f"{seconds // 3600:02d}:{seconds // 60 % 60:02d}:{seconds % 60:02d}"` },
      { id: "modulo", label: "// and % with f-string", weight: 28, match: { all: ["ast:fstring-fmt"], none: ["call:divmod", "ast:while", "call:format"] }, ref: `def seconds_to_hms(seconds):
    h = seconds // 3600
    m = (seconds % 3600) // 60
    s = seconds % 60
    return f"{h:02d}:{m:02d}:{s:02d}"` },
      { id: "while", label: "while loops subtracting", weight: 7, match: { all: ["ast:while"] }, ref: `def seconds_to_hms(seconds):
    h = m = 0
    while seconds >= 3600:
        h += 1
        seconds -= 3600
    while seconds >= 60:
        m += 1
        seconds -= 60
    return f"{h:02d}:{m:02d}:{seconds:02d}"` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t22",
    title: "Count a character",
    prompt: "Write a Python function that counts how many times a character appears in a string.",
    func: "count_char",
    signature: "count_char(text, ch)",
    example: "count_char(\"banana\", \"a\") → 3",
    imports: [],
    tests: [
      { name: "three matches", args: ["banana", "a"], expected: 3 },
      { name: "no match", args: ["banana", "z"], expected: 0 },
      { name: "empty text", args: ["", "a"], expected: 0 },
      { name: "all matches", args: ["aaa", "a"], expected: 3 },
      { name: "two matches", args: ["hello world", "o"], expected: 2 },
      { name: "accented character", args: ["café", "é"], expected: 1 },
      { name: "case sensitive", args: ["AbC", "a"], expected: 0 }
    ],
    approaches: [
      { id: "filter", label: "len(filter(...))", weight: 4, match: { all: ["call:filter"] }, ref: `def count_char(text, ch):
    return len(list(filter(lambda c: c == ch, text)))` },
      { id: "sum-generator", label: "sum() with a generator", weight: 12, match: { all: ["call:sum", "ast:comp-gen"] }, ref: `def count_char(text, ch):
    return sum(1 for c in text if c == ch)` },
      { id: "list-comp", label: "len([c for c in text ...])", weight: 6, match: { all: ["ast:comp-list"] }, ref: `def count_char(text, ch):
    return len([c for c in text if c == ch])` },
      { id: "count-method", label: "text.count(ch)", weight: 54, match: { all: ["call:count"] }, ref: `def count_char(text, ch):
    return text.count(ch)` },
      { id: "for", label: "for loop", weight: 20, match: { all: ["ast:for"] }, ref: `def count_char(text, ch):
    total = 0
    for c in text:
        if c == ch:
            total += 1
    return total` }
    ],
    other: { id: "other", label: "Other working approach", weight: 4 }
  },
  {
    id: "t23",
    title: "First item or default",
    prompt: "Write a Python function that returns the first item of a list, or default when the list is empty.",
    func: "first_or",
    signature: "first_or(items, default=None)",
    example: "first_or([5], None) → 5",
    imports: [],
    tests: [
      { name: "empty with default", args: [[], "none"], expected: "none" },
      { name: "single item", args: [[5]], expected: 5 },
      { name: "non-empty with default", args: [["a", "b"], "z"], expected: "a" },
      { name: "empty with zero default", args: [[], 0], expected: 0 },
      { name: "false first item", args: [[false, true], true], expected: false },
      { name: "zero first item", args: [[0, 1], 9], expected: 0 }
    ],
    approaches: [
      { id: "next-iter", label: "next(iter(items), default)", weight: 24, match: { all: ["call:next"] }, ref: `def first_or(items, default=None):
    return next(iter(items), default)` },
      { id: "try", label: "try / except IndexError", weight: 14, match: { all: ["ast:try"] }, ref: `def first_or(items, default=None):
    try:
        return items[0]
    except IndexError:
        return default` },
      { id: "slice", label: "items[:1][0]", weight: 8, match: { all: ["ast:slice"] }, ref: `def first_or(items, default=None):
    return items[:1][0] if items else default` },
      { id: "ternary", label: "items[0] if items else default", weight: 44, match: { all: ["ast:ternary"] }, ref: `def first_or(items, default=None):
    return items[0] if items else default` },
      { id: "if", label: "if items: return items[0]", weight: 5, match: { all: ["ast:if"] }, ref: `def first_or(items, default=None):
    if items:
        return items[0]
    return default` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t24",
    title: "Factorial",
    prompt: "Write a Python function that returns n factorial (n!). Return 1 for 0.",
    func: "factorial",
    signature: "factorial(n)",
    example: "factorial(5) → 120",
    imports: ["math", "functools"],
    tests: [
      { name: "zero", args: [0], expected: 1 },
      { name: "one", args: [1], expected: 1 },
      { name: "three", args: [3], expected: 6 },
      { name: "five", args: [5], expected: 120 },
      { name: "ten", args: [10], expected: 3628800 },
      { name: "twelve", args: [12], expected: 479001600 }
    ],
    approaches: [
      { id: "math-factorial", label: "math.factorial(n)", weight: 40, match: { all: ["call:factorial", "mod:math"] }, ref: `import math
def factorial(n):
    return math.factorial(n)` },
      { id: "math-prod", label: "math.prod(range(...))", weight: 7, match: { all: ["call:prod"] }, ref: `import math
def factorial(n):
    return math.prod(range(1, n + 1))` },
      { id: "reduce", label: "functools.reduce()", weight: 8, match: { all: ["call:reduce"] }, ref: `import functools
def factorial(n):
    return functools.reduce(lambda a, b: a * b, range(1, n + 1), 1)` },
      { id: "recursion", label: "recursion", weight: 15, match: { all: ["ast:recursion"] }, ref: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)` },
      { id: "loop", label: "for loop", weight: 25, match: { all: ["ast:for"] }, ref: `def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t25",
    title: "Is it prime?",
    prompt: "Write a Python function that returns True if n is a prime number.",
    func: "is_prime",
    signature: "is_prime(n)",
    example: "is_prime(17) → True",
    imports: ["math"],
    tests: [
      { name: "zero", args: [0], expected: false },
      { name: "one", args: [1], expected: false },
      { name: "two", args: [2], expected: true },
      { name: "three", args: [3], expected: true },
      { name: "four", args: [4], expected: false },
      { name: "seventeen", args: [17], expected: true },
      { name: "twenty-five", args: [25], expected: false },
      { name: "negative number", args: [-7], expected: false },
      { name: "ninety-seven", args: [97], expected: true }
    ],
    approaches: [
      { id: "any-all", label: "not any(...) with a generator", weight: 15, match: { any: ["call:any", "call:all"] }, ref: `def is_prime(n):
    return n > 1 and not any(n % i == 0 for i in range(2, n))` },
      { id: "sqrt", label: "math.isqrt() loop", weight: 28, match: { all: ["call:isqrt"] }, ref: `import math
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, math.isqrt(n) + 1):
        if n % i == 0:
            return False
    return True` },
      { id: "while", label: "while loop up to sqrt", weight: 12, match: { all: ["ast:while"] }, ref: `def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True` },
      { id: "for", label: "for loop trial division", weight: 40, match: { all: ["ast:for"] }, ref: `def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t26",
    title: "Greatest common divisor",
    prompt: "Write a Python function that returns the greatest common divisor of two integers.",
    func: "gcd_two",
    signature: "gcd_two(a, b)",
    example: "gcd_two(12, 8) → 4",
    imports: ["math"],
    tests: [
      { name: "simple pair", args: [12, 8], expected: 4 },
      { name: "coprime pair", args: [7, 13], expected: 1 },
      { name: "zero and number", args: [0, 5], expected: 5 },
      { name: "negative and positive", args: [-12, 8], expected: 4 },
      { name: "both zero", args: [0, 0], expected: 0 },
      { name: "larger pair", args: [48, 18], expected: 6 }
    ],
    approaches: [
      { id: "math-gcd", label: "math.gcd(a, b)", weight: 45, match: { all: ["call:gcd"] }, ref: `import math
def gcd_two(a, b):
    return math.gcd(a, b)` },
      { id: "recursion", label: "recursive Euclidean algorithm", weight: 16, match: { all: ["ast:recursion"] }, ref: `def gcd_two(a, b):
    a, b = abs(a), abs(b)
    if b == 0:
        return a
    return gcd_two(b, a % b)` },
      { id: "while", label: "while loop with %", weight: 27, match: { all: ["ast:while"] }, ref: `def gcd_two(a, b):
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a` },
      { id: "for", label: "brute force for loop", weight: 7, match: { all: ["ast:for"] }, ref: `def gcd_two(a, b):
    a, b = abs(a), abs(b)
    if a == 0 or b == 0:
        return a + b
    best = 0
    for i in range(1, min(a, b) + 1):
        if a % i == 0 and b % i == 0:
            best = i
    return best` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t27",
    title: "Fibonacci number",
    prompt: "Write a Python function that returns the nth Fibonacci number. fib_number(0) is 0 and fib_number(1) is 1.",
    func: "fib_number",
    signature: "fib_number(n)",
    example: "fib_number(10) → 55",
    imports: ["functools"],
    tests: [
      { name: "zero", args: [0], expected: 0 },
      { name: "one", args: [1], expected: 1 },
      { name: "two", args: [2], expected: 1 },
      { name: "five", args: [5], expected: 5 },
      { name: "ten", args: [10], expected: 55 },
      { name: "twenty", args: [20], expected: 6765 }
    ],
    approaches: [
      { id: "lru-cache", label: "@lru_cache recursion", weight: 10, match: { all: ["call:lru_cache"] }, ref: `import functools
@functools.lru_cache(maxsize=None)
def fib_number(n):
    if n < 2:
        return n
    return fib_number(n - 1) + fib_number(n - 2)` },
      { id: "memo-list", label: "memo list with append()", weight: 16, match: { all: ["ast:for", "call:append"] }, ref: `def fib_number(n):
    memo = [0, 1]
    for i in range(2, n + 1):
        memo.append(memo[i - 1] + memo[i - 2])
    return memo[n]` },
      { id: "recursion", label: "plain recursion", weight: 12, match: { all: ["ast:recursion"] }, ref: `def fib_number(n):
    if n < 2:
        return n
    return fib_number(n - 1) + fib_number(n - 2)` },
      { id: "while", label: "while loop with two values", weight: 12, match: { all: ["ast:while"] }, ref: `def fib_number(n):
    a, b = 0, 1
    while n > 0:
        a, b = b, a + b
        n -= 1
    return a` },
      { id: "for", label: "for loop with two values", weight: 45, match: { all: ["ast:for"] }, ref: `def fib_number(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t28",
    title: "Second largest",
    prompt: "Write a Python function that returns the second largest distinct number in a list, or None if there is none.",
    func: "second_largest",
    signature: "second_largest(nums)",
    example: "second_largest([1, 2, 3]) → 2",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: null },
      { name: "single item", args: [[5]], expected: null },
      { name: "all equal", args: [[5, 5, 5]], expected: null },
      { name: "simple list", args: [[1, 2, 3]], expected: 2 },
      { name: "duplicate max", args: [[3, 1, 2, 3]], expected: 2 },
      { name: "all negative", args: [[-5, -2, -9]], expected: -5 },
      { name: "two items", args: [[10, 20]], expected: 10 },
      { name: "two distinct values", args: [[4, 4, 3]], expected: 3 }
    ],
    approaches: [
      { id: "set-sorted", label: "sorted(set(nums))[-2]", weight: 42, match: { all: ["call:set"] }, ref: `def second_largest(nums):
    ordered = sorted(set(nums))
    return ordered[-2] if len(ordered) > 1 else None` },
      { id: "max-twice", label: "max() then max of the rest", weight: 24, match: { all: ["call:max"] }, ref: `def second_largest(nums):
    if not nums:
        return None
    first = max(nums)
    rest = [x for x in nums if x < first]
    return max(rest) if rest else None` },
      { id: "sorted-loop", label: "sorted descending then loop", weight: 14, match: { all: ["call:sorted"] }, ref: `def second_largest(nums):
    if not nums:
        return None
    ordered = sorted(nums, reverse=True)
    for x in ordered:
        if x < ordered[0]:
            return x
    return None` },
      { id: "one-pass", label: "one-pass loop tracking two values", weight: 15, match: { all: ["ast:for"] }, ref: `def second_largest(nums):
    top = second = None
    for x in nums:
        if top is None or x > top:
            if top is not None and x != top:
                second = top
            top = x
        elif x != top and (second is None or x > second):
            second = x
    return second` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t29",
    title: "Remove falsy values",
    prompt: "Write a Python function that removes falsy values from a list, keeping the order.",
    func: "remove_falsy",
    signature: "remove_falsy(items)",
    example: "remove_falsy([1, 0, 2, \"\"]) → [1, 2]",
    imports: ["functools"],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "mixed values", args: [[0, 1, false, 2, "", 3, null, [], 4]], expected: [1, 2, 3, 4] },
      { name: "all truthy", args: [[1, 2]], expected: [1, 2] },
      { name: "all falsy", args: [[0, "", null, false]], expected: [] },
      { name: "words and blanks", args: [["a", "", "b"]], expected: ["a", "b"] },
      { name: "nested lists", args: [[[1], [], {}]], expected: [[1]] }
    ],
    approaches: [
      { id: "reduce", label: "functools.reduce()", weight: 4, match: { all: ["call:reduce"] }, ref: `import functools
def remove_falsy(items):
    return functools.reduce(lambda acc, x: acc + [x] if x else acc, items, [])` },
      { id: "filter", label: "list(filter(None, items))", weight: 25, match: { all: ["call:filter"] }, ref: `def remove_falsy(items):
    return list(filter(None, items))` },
      { id: "comprehension", label: "[x for x in items if x]", weight: 52, match: { all: ["ast:comp-list"] }, ref: `def remove_falsy(items):
    return [x for x in items if x]` },
      { id: "for", label: "for loop with append()", weight: 14, match: { all: ["ast:for"] }, ref: `def remove_falsy(items):
    out = []
    for x in items:
        if x:
            out.append(x)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t30",
    title: "Word lengths",
    prompt: "Write a Python function that returns a dict mapping each word in a sentence to its length.",
    func: "word_lengths",
    signature: "word_lengths(text)",
    example: "word_lengths(\"one two\") → {\"one\": 3, \"two\": 3}",
    imports: [],
    tests: [
      { name: "empty text", args: [""], expected: {} },
      { name: "one word", args: ["hi"], expected: { hi: 2 } },
      { name: "three words", args: ["one two three"], expected: { one: 3, two: 3, three: 5 } },
      { name: "repeated word", args: ["a bb a"], expected: { a: 1, bb: 2 } },
      { name: "two words", args: ["hello world"], expected: { hello: 5, world: 5 } },
      { name: "extra spaces", args: ["  spaced   out "], expected: { spaced: 6, out: 3 } }
    ],
    approaches: [
      { id: "zip-map", label: "dict(zip(words, map(len, words)))", weight: 16, match: { all: ["call:zip"] }, ref: `def word_lengths(text):
    words = text.split()
    return dict(zip(words, map(len, words)))` },
      { id: "dict-generator", label: "dict((w, len(w)) for ...)", weight: 10, match: { all: ["call:dict", "ast:comp-gen"] }, ref: `def word_lengths(text):
    return dict((w, len(w)) for w in text.split())` },
      { id: "dict-comp", label: "{w: len(w) for w in ...}", weight: 48, match: { all: ["ast:comp-dict"] }, ref: `def word_lengths(text):
    return {w: len(w) for w in text.split()}` },
      { id: "loop", label: "for loop filling a dict", weight: 21, match: { all: ["ast:for"] }, ref: `def word_lengths(text):
    out = {}
    for w in text.split():
        out[w] = len(w)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t31",
    title: "Check anagrams",
    prompt: "Write a Python function that returns True if two strings are anagrams, ignoring case and spaces.",
    func: "is_anagram",
    signature: "is_anagram(a, b)",
    example: "is_anagram(\"abc\", \"cba\") → True",
    imports: ["collections"],
    tests: [
      { name: "both empty", args: ["", ""], expected: true },
      { name: "simple anagram", args: ["abc", "cba"], expected: true },
      { name: "spaces and case", args: ["Dormitory", "Dirty room"], expected: true },
      { name: "not an anagram", args: ["abc", "abd"], expected: false },
      { name: "different lengths", args: ["a", "aa"], expected: false },
      { name: "listens", args: ["Listen", "Silent"], expected: true },
      { name: "accented anagram", args: ["café", "éfac"], expected: true }
    ],
    approaches: [
      { id: "counter", label: "collections.Counter()", weight: 22, match: { all: ["call:Counter"] }, ref: `import collections
def is_anagram(a, b):
    return collections.Counter(a.lower().replace(" ", "")) == collections.Counter(b.lower().replace(" ", ""))` },
      { id: "sorted", label: "sorted() then compare", weight: 48, match: { all: ["call:sorted"] }, ref: `def is_anagram(a, b):
    return sorted(a.lower().replace(" ", "")) == sorted(b.lower().replace(" ", ""))` },
      { id: "remove-list", label: "remove() from a list copy", weight: 8, match: { all: ["call:remove"] }, ref: `def is_anagram(a, b):
    a = list(a.lower().replace(" ", ""))
    b = list(b.lower().replace(" ", ""))
    if len(a) != len(b):
        return False
    for c in a:
        if c not in b:
            return False
        b.remove(c)
    return True` },
      { id: "dict-count", label: "manual character counts", weight: 18, match: { all: ["ast:for"] }, ref: `def is_anagram(a, b):
    a = a.lower().replace(" ", "")
    b = b.lower().replace(" ", "")
    if len(a) != len(b):
        return False
    counts = {}
    for c in a:
        counts[c] = counts.get(c, 0) + 1
    for c in b:
        counts[c] = counts.get(c, 0) - 1
    return all(v == 0 for v in counts.values())` }
    ],
    other: { id: "other", label: "Other working approach", weight: 4 }
  },
  {
    id: "t32",
    title: "Chunk a list",
    prompt: "Write a Python function that splits a list into chunks of the given size. Return [] when size is zero or less.",
    func: "chunk_list",
    signature: "chunk_list(items, size)",
    example: "chunk_list([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]",
    imports: ["itertools"],
    tests: [
      { name: "empty list", args: [[], 2], expected: [] },
      { name: "odd leftover", args: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]] },
      { name: "exact split", args: [[1, 2, 3], 3], expected: [[1, 2, 3]] },
      { name: "chunk larger than list", args: [[1, 2], 5], expected: [[1, 2]] },
      { name: "two chunks", args: [[1, 2, 3, 4], 2], expected: [[1, 2], [3, 4]] },
      { name: "size zero", args: [[1, 2, 3], 0], expected: [] },
      { name: "negative size", args: [[1, 2, 3], -1], expected: [] }
    ],
    approaches: [
      { id: "islice", label: "itertools.islice() in a while loop", weight: 12, match: { all: ["call:islice"] }, ref: `import itertools
def chunk_list(items, size):
    if size <= 0:
        return []
    it = iter(items)
    out = []
    while True:
        chunk = list(itertools.islice(it, size))
        if not chunk:
            return out
        out.append(chunk)` },
      { id: "while", label: "while loop with slices", weight: 22, match: { all: ["ast:while"] }, ref: `def chunk_list(items, size):
    if size <= 0:
        return []
    out = []
    i = 0
    while i < len(items):
        out.append(items[i:i + size])
        i += size
    return out` },
      { id: "range-comp", label: "slicing range comprehension", weight: 45, match: { all: ["ast:comp-list"] }, ref: `def chunk_list(items, size):
    if size <= 0:
        return []
    return [items[i:i + size] for i in range(0, len(items), size)]` },
      { id: "for", label: "for loop with append()", weight: 16, match: { all: ["ast:for"] }, ref: `def chunk_list(items, size):
    if size <= 0:
        return []
    out = []
    for i in range(0, len(items), size):
        out.append(items[i:i + size])
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t33",
    title: "Transpose a matrix",
    prompt: "Write a Python function that returns the transpose of a matrix given as a list of rows.",
    func: "transpose",
    signature: "transpose(matrix)",
    example: "transpose([[1, 2], [3, 4]]) → [[1, 3], [2, 4]]",
    imports: [],
    tests: [
      { name: "empty matrix", args: [[]], expected: [] },
      { name: "one empty row", args: [[[]]], expected: [] },
      { name: "single row", args: [[[1, 2, 3]]], expected: [[1], [2], [3]] },
      { name: "two by two", args: [[[1, 2], [3, 4]]], expected: [[1, 3], [2, 4]] },
      { name: "two by three", args: [[[1, 2, 3], [4, 5, 6]]], expected: [[1, 4], [2, 5], [3, 6]] },
      { name: "letters", args: [[["a", "b"], ["c", "d"]]], expected: [["a", "c"], ["b", "d"]] }
    ],
    approaches: [
      { id: "map-zip", label: "list(map(list, zip(*matrix)))", weight: 8, match: { all: ["call:map"] }, ref: `def transpose(matrix):
    return list(map(list, zip(*matrix)))` },
      { id: "zip-star", label: "[list(col) for col in zip(*matrix)]", weight: 50, match: { all: ["call:zip"] }, ref: `def transpose(matrix):
    return [list(col) for col in zip(*matrix)]` },
      { id: "loop", label: "nested for loops", weight: 11, match: { all: ["ast:for"] }, ref: `def transpose(matrix):
    if not matrix:
        return []
    out = []
    for j in range(len(matrix[0])):
        col = []
        for row in matrix:
            col.append(row[j])
        out.append(col)
    return out` },
      { id: "nested-comp", label: "nested list comprehension", weight: 26, match: { all: ["ast:comp-list"] }, ref: `def transpose(matrix):
    return [[row[j] for row in matrix] for j in range(len(matrix[0]))] if matrix else []` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t34",
    title: "Running total",
    prompt: "Write a Python function that returns the running total of a list of numbers.",
    func: "running_total",
    signature: "running_total(nums)",
    example: "running_total([1, 2, 3]) → [1, 3, 6]",
    imports: ["itertools"],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "three positives", args: [[1, 2, 3]], expected: [1, 3, 6] },
      { name: "positives and negatives", args: [[-1, 1, -1]], expected: [-1, 0, -1] },
      { name: "single item", args: [[5]], expected: [5] },
      { name: "zeros", args: [[0, 0]], expected: [0, 0] },
      { name: "four numbers", args: [[2, 4, 6, 8]], expected: [2, 6, 12, 20] }
    ],
    approaches: [
      { id: "accumulate", label: "itertools.accumulate()", weight: 28, match: { all: ["call:accumulate"] }, ref: `import itertools
def running_total(nums):
    return list(itertools.accumulate(nums))` },
      { id: "comp-sum", label: "sum(nums[:i + 1]) comprehension", weight: 12, match: { all: ["ast:comp-list"] }, ref: `def running_total(nums):
    return [sum(nums[:i + 1]) for i in range(len(nums))]` },
      { id: "while", label: "while loop", weight: 10, match: { all: ["ast:while"] }, ref: `def running_total(nums):
    out = []
    total = 0
    i = 0
    while i < len(nums):
        total += nums[i]
        out.append(total)
        i += 1
    return out` },
      { id: "for", label: "for loop with append()", weight: 45, match: { all: ["ast:for"] }, ref: `def running_total(nums):
    out = []
    total = 0
    for x in nums:
        total += x
        out.append(total)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t35",
    title: "Compress runs",
    prompt: "Write a Python function that compresses runs of the same character. For example, aaa becomes a3.",
    func: "compress_string",
    signature: "compress_string(text)",
    example: "compress_string(\"aaabbc\") → \"a3b2c1\"",
    imports: ["itertools"],
    tests: [
      { name: "empty text", args: [""], expected: "" },
      { name: "all different", args: ["abc"], expected: "a1b1c1" },
      { name: "one run", args: ["aaa"], expected: "a3" },
      { name: "two runs", args: ["aaabbc"], expected: "a3b2c1" },
      { name: "single character", args: ["a"], expected: "a1" },
      { name: "ten repeats", args: ["zzzzzzzzzz"], expected: "z10" },
      { name: "repeated pattern", args: ["aabbaa"], expected: "a2b2a2" }
    ],
    approaches: [
      { id: "groupby-comp", label: "itertools.groupby() in a comprehension", weight: 28, match: { all: ["call:groupby", "ast:comp-gen"] }, ref: `import itertools
def compress_string(text):
    return "".join(f"{ch}{len(list(grp))}" for ch, grp in itertools.groupby(text))` },
      { id: "groupby-loop", label: "itertools.groupby() in a loop", weight: 10, match: { all: ["call:groupby"] }, ref: `import itertools
def compress_string(text):
    out = []
    for ch, grp in itertools.groupby(text):
        out.append(f"{ch}{len(list(grp))}")
    return "".join(out)` },
      { id: "while", label: "nested while loops", weight: 14, match: { all: ["ast:while"] }, ref: `def compress_string(text):
    if not text:
        return ""
    out = []
    i = 0
    while i < len(text):
        j = i
        while j < len(text) and text[j] == text[i]:
            j += 1
        out.append(text[i] + str(j - i))
        i = j
    return "".join(out)` },
      { id: "for", label: "for loop tracking a count", weight: 43, match: { all: ["ast:for"] }, ref: `def compress_string(text):
    if not text:
        return ""
    out = []
    count = 1
    for i in range(1, len(text)):
        if text[i] == text[i - 1]:
            count += 1
        else:
            out.append(text[i - 1] + str(count))
            count = 1
    out.append(text[-1] + str(count))
    return "".join(out)` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t36",
    title: "Only the evens",
    prompt: "Write a Python function that returns only the even numbers from a list, keeping the order.",
    func: "only_evens",
    signature: "only_evens(nums)",
    example: "only_evens([1, 2, 3, 4]) → [2, 4]",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "mixed list", args: [[1, 2, 3, 4]], expected: [2, 4] },
      { name: "negative evens", args: [[-2, -3, -4]], expected: [-2, -4] },
      { name: "zero is even", args: [[0, 1, 2]], expected: [0, 2] },
      { name: "all odd", args: [[1, 3, 5]], expected: [] },
      { name: "repeated evens", args: [[2, 2, 4]], expected: [2, 2, 4] }
    ],
    approaches: [
      { id: "filter", label: "list(filter(lambda ...))", weight: 22, match: { all: ["call:filter"] }, ref: `def only_evens(nums):
    return list(filter(lambda x: x % 2 == 0, nums))` },
      { id: "comprehension", label: "[x for x in nums if ...]", weight: 48, match: { all: ["ast:comp-list"] }, ref: `def only_evens(nums):
    return [x for x in nums if x % 2 == 0]` },
      { id: "for", label: "for loop with append()", weight: 16, match: { all: ["ast:for"] }, ref: `def only_evens(nums):
    out = []
    for x in nums:
        if x % 2 == 0:
            out.append(x)
    return out` },
      { id: "while", label: "while loop", weight: 9, match: { all: ["ast:while"] }, ref: `def only_evens(nums):
    out = []
    i = 0
    while i < len(nums):
        if nums[i] % 2 == 0:
            out.append(nums[i])
        i += 1
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t37",
    title: "Word frequency",
    prompt: "Write a Python function that counts how often each lowercase word appears in a text.",
    func: "word_frequency",
    signature: "word_frequency(text)",
    example: "word_frequency(\"a b a\") → {\"a\": 2, \"b\": 1}",
    imports: ["collections"],
    tests: [
      { name: "empty text", args: [""], expected: {} },
      { name: "two words", args: ["a b a"], expected: { a: 2, b: 1 } },
      { name: "mixed case", args: ["One one TWO"], expected: { one: 2, two: 1 } },
      { name: "single word", args: ["hi"], expected: { hi: 1 } },
      { name: "extra spaces", args: ["  spaced   words  "], expected: { spaced: 1, words: 1 } },
      { name: "three repeats", args: ["a a a"], expected: { a: 3 } }
    ],
    approaches: [
      { id: "counter", label: "collections.Counter()", weight: 42, match: { all: ["call:Counter"] }, ref: `import collections
def word_frequency(text):
    return dict(collections.Counter(text.lower().split()))` },
      { id: "count-comp", label: "{w: words.count(w) for w in set(words)}", weight: 11, match: { all: ["ast:comp-dict"] }, ref: `def word_frequency(text):
    words = text.lower().split()
    return {w: words.count(w) for w in set(words)}` },
      { id: "get-loop", label: "for loop with dict.get()", weight: 28, match: { all: ["ast:for", "call:get"] }, ref: `def word_frequency(text):
    out = {}
    for w in text.lower().split():
        out[w] = out.get(w, 0) + 1
    return out` },
      { id: "setdefault", label: "for loop with setdefault()", weight: 14, match: { all: ["call:setdefault"] }, ref: `def word_frequency(text):
    out = {}
    for w in text.lower().split():
        out.setdefault(w, 0)
        out[w] += 1
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t38",
    title: "Rotate a list",
    prompt: "Write a Python function that rotates a list to the right by k places. k may be zero, negative, or larger than the list.",
    func: "rotate_list",
    signature: "rotate_list(items, k)",
    example: "rotate_list([1, 2, 3, 4, 5], 2) → [4, 5, 1, 2, 3]",
    imports: ["collections"],
    tests: [
      { name: "empty list", args: [[], 3], expected: [] },
      { name: "rotate by two", args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] },
      { name: "rotate by zero", args: [[1, 2, 3], 0], expected: [1, 2, 3] },
      { name: "rotate full length", args: [[1, 2, 3], 3], expected: [1, 2, 3] },
      { name: "negative rotation", args: [[1, 2, 3], -1], expected: [2, 3, 1] },
      { name: "more than length", args: [[1, 2, 3, 4], 6], expected: [3, 4, 1, 2] },
      { name: "single item", args: [[1], 5], expected: [1] }
    ],
    approaches: [
      { id: "deque", label: "collections.deque.rotate()", weight: 20, match: { all: ["call:deque"] }, ref: `import collections
def rotate_list(items, k):
    if not items:
        return []
    d = collections.deque(items)
    d.rotate(k)
    return list(d)` },
      { id: "comp", label: "index comprehension with %", weight: 16, match: { all: ["ast:comp-list"] }, ref: `def rotate_list(items, k):
    if not items:
        return []
    k = k % len(items)
    return [items[(i - k) % len(items)] for i in range(len(items))]` },
      { id: "loop", label: "loop with pop() and insert()", weight: 12, match: { all: ["ast:for"] }, ref: `def rotate_list(items, k):
    if not items:
        return []
    out = list(items)
    steps = k % len(out)
    for _ in range(steps):
        out.insert(0, out.pop())
    return out` },
      { id: "slice", label: "slice and join with +", weight: 46, match: { all: ["ast:slice"] }, ref: `def rotate_list(items, k):
    if not items:
        return []
    k = k % len(items)
    return items[-k:] + items[:-k]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 6 }
  },
  {
    id: "t39",
    title: "Power of two",
    prompt: "Write a Python function that returns True if n is a power of two.",
    func: "is_power_of_two",
    signature: "is_power_of_two(n)",
    example: "is_power_of_two(8) → True",
    imports: ["math"],
    tests: [
      { name: "one", args: [1], expected: true },
      { name: "two", args: [2], expected: true },
      { name: "four", args: [4], expected: true },
      { name: "eight", args: [8], expected: true },
      { name: "zero", args: [0], expected: false },
      { name: "negative", args: [-2], expected: false },
      { name: "three", args: [3], expected: false },
      { name: "large power", args: [1024], expected: true },
      { name: "one less", args: [1023], expected: false }
    ],
    approaches: [
      { id: "log2", label: "math.log2(n) % 1 == 0", weight: 9, match: { all: ["call:log2"] }, ref: `import math
def is_power_of_two(n):
    return n > 0 and math.log2(n) % 1 == 0` },
      { id: "bin", label: "bin(n).count(\"1\") == 1", weight: 15, match: { all: ["call:bin"] }, ref: `def is_power_of_two(n):
    return n > 0 and bin(n).count("1") == 1` },
      { id: "bit-trick", label: "n & (n - 1) == 0", weight: 45, match: { all: ["op:bitand"] }, ref: `def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0` },
      { id: "while", label: "divide by 2 in a while loop", weight: 26, match: { all: ["ast:while"] }, ref: `def is_power_of_two(n):
    if n <= 0:
        return False
    while n % 2 == 0:
        n //= 2
    return n == 1` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t40",
    title: "Sum the digits",
    prompt: "Write a Python function that adds up the digits of an integer, ignoring any minus sign.",
    func: "sum_digits",
    signature: "sum_digits(n)",
    example: "sum_digits(12345) → 15",
    imports: [],
    tests: [
      { name: "zero", args: [0], expected: 0 },
      { name: "single digit", args: [9], expected: 9 },
      { name: "five digits", args: [12345], expected: 15 },
      { name: "negative number", args: [-987], expected: 24 },
      { name: "trailing zeros", args: [1000], expected: 1 },
      { name: "all nines", args: [99999], expected: 45 },
      { name: "negative single digit", args: [-5], expected: 5 }
    ],
    approaches: [
      { id: "recursion", label: "recursion", weight: 11, match: { all: ["ast:recursion"] }, ref: `def sum_digits(n):
    if n < 0:
        n = -n
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)` },
      { id: "while", label: "while loop with divmod()", weight: 24, match: { all: ["ast:while"] }, ref: `def sum_digits(n):
    n = abs(n)
    total = 0
    while n:
        n, d = divmod(n, 10)
        total += d
    return total` },
      { id: "sum-generator", label: "sum(int(d) for d in str(n))", weight: 10, match: { all: ["call:sum", "ast:comp-gen"] }, ref: `def sum_digits(n):
    return sum(int(d) for d in str(abs(n)))` },
      { id: "map-sum", label: "sum(map(int, str(n)))", weight: 38, match: { all: ["call:map"] }, ref: `def sum_digits(n):
    return sum(map(int, str(abs(n))))` },
      { id: "string-loop", label: "for loop over str(n)", weight: 12, match: { all: ["ast:for"] }, ref: `def sum_digits(n):
    total = 0
    for d in str(abs(n)):
        total += int(d)
    return total` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t41",
    title: "Make an acronym",
    prompt: "Write a Python function that returns the uppercase acronym of a phrase.",
    func: "make_acronym",
    signature: "make_acronym(phrase)",
    example: "make_acronym(\"central processing unit\") → \"CPU\"",
    imports: ["re"],
    tests: [
      { name: "empty phrase", args: [""], expected: "" },
      { name: "three words", args: ["central processing unit"], expected: "CPU" },
      { name: "extra spaces", args: ["  hello   world "], expected: "HW" },
      { name: "single word", args: ["Python"], expected: "P" },
      { name: "four words", args: ["one two three four"], expected: "OTTF" },
      { name: "mixed case", args: ["already UPPER case"], expected: "AUC" }
    ],
    approaches: [
      { id: "regex", label: "re.findall() with a generator", weight: 16, match: { all: ["call:findall"] }, ref: `import re
def make_acronym(phrase):
    return "".join(w[0].upper() for w in re.findall(r"[A-Za-z]+", phrase))` },
      { id: "map", label: "\"\".join(map(...))", weight: 13, match: { all: ["call:map"] }, ref: `def make_acronym(phrase):
    return "".join(map(lambda w: w[0].upper(), phrase.split()))` },
      { id: "join-comp", label: "\"\".join(w[0].upper() ...)", weight: 48, match: { all: ["call:join", "ast:comp-gen"] }, ref: `def make_acronym(phrase):
    return "".join(w[0].upper() for w in phrase.split())` },
      { id: "loop", label: "for loop with append()", weight: 18, match: { all: ["ast:for"] }, ref: `def make_acronym(phrase):
    out = []
    for w in phrase.split():
        out.append(w[0].upper())
    return "".join(out)` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t42",
    title: "Find the divisors",
    prompt: "Write a Python function that returns the positive divisors of n in increasing order.",
    func: "divisors",
    signature: "divisors(n)",
    example: "divisors(6) → [1, 2, 3, 6]",
    imports: ["math"],
    tests: [
      { name: "one", args: [1], expected: [1] },
      { name: "six", args: [6], expected: [1, 2, 3, 6] },
      { name: "twelve", args: [12], expected: [1, 2, 3, 4, 6, 12] },
      { name: "prime", args: [13], expected: [1, 13] },
      { name: "thirty-six", args: [36], expected: [1, 2, 3, 4, 6, 9, 12, 18, 36] },
      { name: "two", args: [2], expected: [1, 2] }
    ],
    approaches: [
      { id: "filter", label: "list(filter(lambda ...))", weight: 9, match: { all: ["call:filter"] }, ref: `def divisors(n):
    return list(filter(lambda d: n % d == 0, range(1, n + 1)))` },
      { id: "sqrt-pairs", label: "math.isqrt() paired divisors", weight: 27, match: { all: ["call:isqrt"] }, ref: `import math
def divisors(n):
    small, large = [], []
    for d in range(1, math.isqrt(n) + 1):
        if n % d == 0:
            small.append(d)
            if d != n // d:
                large.append(n // d)
    return small + large[::-1]` },
      { id: "comprehension", label: "[d for d in range(...)]", weight: 43, match: { all: ["ast:comp-list"] }, ref: `def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]` },
      { id: "for", label: "for loop with append()", weight: 16, match: { all: ["ast:for"] }, ref: `def divisors(n):
    out = []
    for d in range(1, n + 1):
        if n % d == 0:
            out.append(d)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t43",
    title: "Leap year",
    prompt: "Write a Python function that returns True if year is a leap year.",
    func: "is_leap_year",
    signature: "is_leap_year(year)",
    example: "is_leap_year(2024) → True",
    imports: ["calendar"],
    tests: [
      { name: "year 2000", args: [2000], expected: true },
      { name: "year 1900", args: [1900], expected: false },
      { name: "year 2024", args: [2024], expected: true },
      { name: "year 2023", args: [2023], expected: false },
      { name: "year 2100", args: [2100], expected: false },
      { name: "year 2400", args: [2400], expected: true },
      { name: "year 4", args: [4], expected: true }
    ],
    approaches: [
      { id: "calendar", label: "calendar.isleap(year)", weight: 11, match: { all: ["call:isleap"] }, ref: `import calendar
def is_leap_year(year):
    return calendar.isleap(year)` },
      { id: "bool-arith", label: "arithmetic on boolean checks", weight: 12, match: { all: ["call:bool"] }, ref: `def is_leap_year(year):
    return bool((year % 4 == 0) - (year % 100 == 0) + (year % 400 == 0))` },
      { id: "if", label: "if branches", weight: 26, match: { all: ["ast:if"] }, ref: `def is_leap_year(year):
    if year % 4 != 0:
        return False
    if year % 100 == 0:
        if year % 400 == 0:
            return True
        return False
    return True` },
      { id: "boolean", label: "one boolean expression", weight: 46, match: { all: ["op:and"] }, ref: `def is_leap_year(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t44",
    title: "Binary string",
    prompt: "Write a Python function that returns the binary representation of a non-negative integer as a string, without a prefix.",
    func: "binary_string",
    signature: "binary_string(n)",
    example: "binary_string(5) → \"101\"",
    imports: [],
    tests: [
      { name: "zero", args: [0], expected: "0" },
      { name: "one", args: [1], expected: "1" },
      { name: "two", args: [2], expected: "10" },
      { name: "five", args: [5], expected: "101" },
      { name: "eight", args: [8], expected: "1000" },
      { name: "byte", args: [255], expected: "11111111" },
      { name: "larger power", args: [1024], expected: "10000000000" }
    ],
    approaches: [
      { id: "recursion", label: "recursion", weight: 10, match: { all: ["ast:recursion"] }, ref: `def binary_string(n):
    if n < 2:
        return str(n)
    return binary_string(n // 2) + str(n % 2)` },
      { id: "bin-slice", label: "bin(n)[2:]", weight: 48, match: { all: ["call:bin"] }, ref: `def binary_string(n):
    return bin(n)[2:]` },
      { id: "format-func", label: "format(n, \"b\")", weight: 8, match: { all: ["call:format"] }, ref: `def binary_string(n):
    return format(n, "b")` },
      { id: "format-fstring", label: "f\"{n:b}\"", weight: 14, match: { all: ["ast:fstring-fmt"] }, ref: `def binary_string(n):
    return f"{n:b}"` },
      { id: "while", label: "while loop collecting bits", weight: 15, match: { all: ["ast:while"] }, ref: `def binary_string(n):
    if n == 0:
        return "0"
    bits = ""
    while n > 0:
        bits = str(n % 2) + bits
        n //= 2
    return bits` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t45",
    title: "Common elements",
    prompt: "Write a Python function that returns the items that appear in both lists, in order, without duplicates.",
    func: "common_elements",
    signature: "common_elements(a, b)",
    example: "common_elements([1, 2, 2, 3], [2, 3, 4]) → [2, 3]",
    imports: [],
    tests: [
      { name: "both empty", args: [[], []], expected: [] },
      { name: "one shared", args: [[1, 2], [2, 3]], expected: [2] },
      { name: "duplicates in first", args: [[1, 2, 2, 3], [2, 3, 4]], expected: [2, 3] },
      { name: "letters", args: [["a", "b"], ["b", "a"]], expected: ["a", "b"] },
      { name: "no shared items", args: [[1, 2, 3], [4, 5]], expected: [] },
      { name: "repeated shared", args: [[1, 1, 2], [1, 1]], expected: [1] },
      { name: "order from first", args: [[3, 1, 2], [2, 3, 1]], expected: [3, 1, 2] }
    ],
    approaches: [
      { id: "filter", label: "dict.fromkeys(filter(...))", weight: 8, match: { all: ["call:filter"] }, ref: `def common_elements(a, b):
    return list(dict.fromkeys(filter(lambda x: x in set(b), a)))` },
      { id: "gen-fromkeys", label: "dict.fromkeys(x for x in a ...)", weight: 16, match: { all: ["call:fromkeys", "ast:comp-gen"] }, ref: `def common_elements(a, b):
    return list(dict.fromkeys(x for x in a if x in set(b)))` },
      { id: "comprehension", label: "[x for x in dict.fromkeys(a) ...]", weight: 40, match: { all: ["ast:comp-list"] }, ref: `def common_elements(a, b):
    return [x for x in dict.fromkeys(a) if x in set(b)]` },
      { id: "while", label: "while loop with seen checks", weight: 9, match: { all: ["ast:while"] }, ref: `def common_elements(a, b):
    in_b = set(b)
    out = []
    i = 0
    while i < len(a):
        x = a[i]
        if x in in_b and x not in out:
            out.append(x)
        i += 1
    return out` },
      { id: "for", label: "for loop with append()", weight: 22, match: { all: ["ast:for"] }, ref: `def common_elements(a, b):
    in_b = set(b)
    out = []
    for x in a:
        if x in in_b and x not in out:
            out.append(x)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t46",
    title: "Add lists item by item",
    prompt: "Write a Python function that adds two lists of numbers item by item.",
    func: "elementwise_add",
    signature: "elementwise_add(a, b)",
    example: "elementwise_add([1, 2, 3], [4, 5, 6]) → [5, 7, 9]",
    imports: ["operator"],
    tests: [
      { name: "both empty", args: [[], []], expected: [] },
      { name: "three items", args: [[1, 2, 3], [4, 5, 6]], expected: [5, 7, 9] },
      { name: "negatives", args: [[-1, 0], [1, 0]], expected: [0, 0] },
      { name: "single pair", args: [[10], [20]], expected: [30] },
      { name: "two pairs", args: [[1, 2], [3, 4]], expected: [4, 6] },
      { name: "zeros", args: [[0, 0, 0], [1, 2, 3]], expected: [1, 2, 3] }
    ],
    approaches: [
      { id: "map-add", label: "list(map(operator.add, a, b))", weight: 22, match: { all: ["attr:add"] }, ref: `import operator
def elementwise_add(a, b):
    return list(map(operator.add, a, b))` },
      { id: "map-lambda", label: "list(map(lambda ...))", weight: 10, match: { all: ["call:map"] }, ref: `def elementwise_add(a, b):
    return list(map(lambda x, y: x + y, a, b))` },
      { id: "zip-comp", label: "[x + y for x, y in zip(a, b)]", weight: 44, match: { all: ["ast:comp-list"] }, ref: `def elementwise_add(a, b):
    return [x + y for x, y in zip(a, b)]` },
      { id: "while", label: "while loop", weight: 7, match: { all: ["ast:while"] }, ref: `def elementwise_add(a, b):
    out = []
    i = 0
    while i < len(a):
        out.append(a[i] + b[i])
        i += 1
    return out` },
      { id: "for", label: "for loop over indexes", weight: 12, match: { all: ["ast:for"] }, ref: `def elementwise_add(a, b):
    out = []
    for i in range(len(a)):
        out.append(a[i] + b[i])
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t47",
    title: "Snake case to camelCase",
    prompt: "Write a Python function that turns a snake_case name into camelCase.",
    func: "camel_case",
    signature: "camel_case(text)",
    example: "camel_case(\"hello_world\") → \"helloWorld\"",
    imports: ["re"],
    tests: [
      { name: "empty string", args: [""], expected: "" },
      { name: "single word", args: ["hello"], expected: "hello" },
      { name: "two parts", args: ["hello_world"], expected: "helloWorld" },
      { name: "three parts", args: ["hello_world_again"], expected: "helloWorldAgain" },
      { name: "short parts", args: ["a_b_c"], expected: "aBC" },
      { name: "longer name", args: ["snake_case_name"], expected: "snakeCaseName" },
      { name: "digit part", args: ["x_1"], expected: "x1" }
    ],
    approaches: [
      { id: "regex", label: "re.sub() with a callback", weight: 18, match: { all: ["call:sub"] }, ref: `import re
def camel_case(text):
    return re.sub(r"_([a-zA-Z0-9])", lambda m: m.group(1).upper(), text)` },
      { id: "map", label: "\"\".join(map(str.capitalize, ...))", weight: 12, match: { all: ["call:map"] }, ref: `def camel_case(text):
    parts = text.split("_")
    return parts[0] + "".join(map(str.capitalize, parts[1:]))` },
      { id: "upper-comp", label: "p[0].upper() + p[1:] comprehension", weight: 13, match: { all: ["ast:comp-gen", "call:upper"] }, ref: `def camel_case(text):
    parts = text.split("_")
    return parts[0] + "".join(p[0].upper() + p[1:] for p in parts[1:])` },
      { id: "cap-comp", label: "\"\".join(p.capitalize() ...)", weight: 34, match: { all: ["call:capitalize", "call:join"] }, ref: `def camel_case(text):
    parts = text.split("_")
    return parts[0] + "".join(p.capitalize() for p in parts[1:])` },
      { id: "loop", label: "for loop with +=", weight: 18, match: { all: ["ast:for"] }, ref: `def camel_case(text):
    parts = text.split("_")
    out = parts[0]
    for p in parts[1:]:
        out += p.capitalize()
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t48",
    title: "Find an index",
    prompt: "Write a Python function that returns the index of target in a list, or -1 if it is not there.",
    func: "find_index",
    signature: "find_index(items, target)",
    example: "find_index([1, 2, 3], 2) → 1",
    imports: [],
    tests: [
      { name: "empty list", args: [[], 1], expected: -1 },
      { name: "middle item", args: [[1, 2, 3], 2], expected: 1 },
      { name: "missing item", args: [[1, 2, 3], 9], expected: -1 },
      { name: "first of duplicates", args: [["a", "b", "a"], "a"], expected: 0 },
      { name: "last item", args: [[5, 6, 7, 8], 8], expected: 3 },
      { name: "first of zeros", args: [[0, 0], 0], expected: 0 }
    ],
    approaches: [
      { id: "try-index", label: "items.index(target) with try", weight: 45, match: { all: ["call:index"] }, ref: `def find_index(items, target):
    try:
        return items.index(target)
    except ValueError:
        return -1` },
      { id: "enumerate", label: "for loop with enumerate()", weight: 25, match: { all: ["call:enumerate"] }, ref: `def find_index(items, target):
    for i, x in enumerate(items):
        if x == target:
            return i
    return -1` },
      { id: "range", label: "for loop with range(len())", weight: 15, match: { all: ["call:range"] }, ref: `def find_index(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1` },
      { id: "while", label: "while loop", weight: 10, match: { all: ["ast:while"] }, ref: `def find_index(items, target):
    i = 0
    while i < len(items):
        if items[i] == target:
            return i
        i += 1
    return -1` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t49",
    title: "Most common word",
    prompt: "Write a Python function that returns the most common lowercase word in a text. If two words tie, return the one that appears first.",
    func: "most_common_word",
    signature: "most_common_word(text)",
    example: "most_common_word(\"one two two\") → \"two\"",
    imports: ["collections"],
    tests: [
      { name: "empty text", args: [""], expected: "" },
      { name: "clear winner", args: ["a b a"], expected: "a" },
      { name: "two repeats", args: ["one two two three"], expected: "two" },
      { name: "tie returns first", args: ["x y z"], expected: "x" },
      { name: "case ignored", args: ["The cat the hat"], expected: "the" },
      { name: "tie with two words", args: ["b a b a"], expected: "b" },
      { name: "spaces only", args: ["  "], expected: "" }
    ],
    approaches: [
      { id: "counter", label: "collections.Counter().most_common(1)", weight: 44, match: { all: ["call:most_common"] }, ref: `import collections
def most_common_word(text):
    words = text.lower().split()
    if not words:
        return ""
    return collections.Counter(words).most_common(1)[0][0]` },
      { id: "sorted", label: "sorted(counts, key=counts.get)", weight: 11, match: { all: ["call:sorted"] }, ref: `def most_common_word(text):
    words = text.lower().split()
    if not words:
        return ""
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
    return sorted(counts, key=counts.get, reverse=True)[0]` },
      { id: "max-key", label: "max(counts, key=counts.get)", weight: 12, match: { all: ["call:max"] }, ref: `def most_common_word(text):
    words = text.lower().split()
    if not words:
        return ""
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
    return max(counts, key=counts.get)` },
      { id: "loop", label: "single for loop tracking a best", weight: 28, match: { all: ["ast:for"] }, ref: `def most_common_word(text):
    words = text.lower().split()
    best = ""
    best_n = 0
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
        if counts[w] > best_n:
            best = w
            best_n = counts[w]
    return best` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t50",
    title: "Deep sum",
    prompt: "Write a Python function that adds all numbers inside nested lists, to any depth.",
    func: "deep_sum",
    signature: "deep_sum(value)",
    example: "deep_sum([1, [2, [3, 4]], 5]) → 15",
    imports: [],
    tests: [
      { name: "single zero", args: [0], expected: 0 },
      { name: "single number", args: [5], expected: 5 },
      { name: "one flat list", args: [[1, 2, 3]], expected: 6 },
      { name: "deep nesting", args: [[1, [2, [3, 4]], 5]], expected: 15 },
      { name: "empty nested lists", args: [[[], [[]]]], expected: 0 },
      { name: "negatives inside", args: [[[-1, 2], [-3]]], expected: -2 },
      { name: "decimals", args: [[1.5, 2.5]], expected: 4 }
    ],
    approaches: [
      { id: "recursion-map", label: "sum(map(deep_sum, value))", weight: 12, match: { all: ["ast:recursion", "call:map"] }, ref: `def deep_sum(value):
    if isinstance(value, list):
        return sum(map(deep_sum, value))
    return value` },
      { id: "recursion-gen", label: "sum(deep_sum(x) for x in value)", weight: 39, match: { all: ["ast:recursion", "ast:comp-gen"] }, ref: `def deep_sum(value):
    if isinstance(value, list):
        return sum(deep_sum(x) for x in value)
    return value` },
      { id: "recursion-loop", label: "recursive for loop", weight: 16, match: { all: ["ast:recursion", "ast:for"] }, ref: `def deep_sum(value):
    if isinstance(value, list):
        total = 0
        for x in value:
            total += deep_sum(x)
        return total
    return value` },
      { id: "stack-while", label: "stack in a while loop", weight: 28, match: { all: ["ast:while"] }, ref: `def deep_sum(value):
    total = 0
    stack = [value]
    while stack:
        item = stack.pop()
        if isinstance(item, list):
            stack.extend(item)
        else:
            total += item
    return total` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t51",
    title: "Group by first letter",
    prompt: "Write a Python function that groups words by their first letter in lowercase, keeping the order in each group.",
    func: "group_by_first_letter",
    signature: "group_by_first_letter(words)",
    example: "group_by_first_letter([\"apple\", \"ant\", \"bee\"]) → {\"a\": [\"apple\", \"ant\"], \"b\": [\"bee\"]}",
    imports: ["collections"],
    tests: [
      { name: "empty list", args: [[]], expected: {} },
      { name: "two groups", args: [["apple", "ant", "bee"]], expected: { a: ["apple", "ant"], b: ["bee"] } },
      { name: "mixed case", args: [["Apple", "ant", "Bee"]], expected: { a: ["Apple", "ant"], b: ["Bee"] } },
      { name: "single word", args: [["zebra"]], expected: { z: ["zebra"] } },
      { name: "three groups", args: [["cat", "car", "dog", "cow"]], expected: { c: ["cat", "car", "cow"], d: ["dog"] } },
      { name: "repeated first letter", args: [["a", "ab", "ac"]], expected: { a: ["a", "ab", "ac"] } }
    ],
    approaches: [
      { id: "defaultdict", label: "collections.defaultdict(list)", weight: 30, match: { all: ["call:defaultdict"] }, ref: `import collections
def group_by_first_letter(words):
    groups = collections.defaultdict(list)
    for w in words:
        groups[w[:1].lower()].append(w)
    return dict(groups)` },
      { id: "setdefault", label: "dict.setdefault(key, []).append()", weight: 24, match: { all: ["call:setdefault"] }, ref: `def group_by_first_letter(words):
    groups = {}
    for w in words:
        groups.setdefault(w[:1].lower(), []).append(w)
    return groups` },
      { id: "get-loop", label: "dict.get() with + [w]", weight: 15, match: { all: ["call:get"] }, ref: `def group_by_first_letter(words):
    groups = {}
    for w in words:
        key = w[:1].lower()
        groups[key] = groups.get(key, []) + [w]
    return groups` },
      { id: "if-loop", label: "for loop with 'if key not in'", weight: 26, match: { all: ["ast:for"] }, ref: `def group_by_first_letter(words):
    groups = {}
    for w in words:
        key = w[:1].lower()
        if key not in groups:
            groups[key] = []
        groups[key].append(w)
    return groups` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t52",
    title: "Reverse word order",
    prompt: "Write a Python function that reverses the order of words in a sentence.",
    func: "reverse_words",
    signature: "reverse_words(text)",
    example: "reverse_words(\"hello world\") → \"world hello\"",
    imports: [],
    tests: [
      { name: "empty text", args: [""], expected: "" },
      { name: "single word", args: ["hello"], expected: "hello" },
      { name: "two words", args: ["hello world"], expected: "world hello" },
      { name: "three words", args: ["one two three"], expected: "three two one" },
      { name: "extra spaces", args: ["  spaced   out "], expected: "out spaced" },
      { name: "three words again", args: ["big red balloon"], expected: "balloon red big" },
      { name: "two short words", args: ["a b"], expected: "b a" }
    ],
    approaches: [
      { id: "reversed-join", label: "\" \".join(reversed(text.split()))", weight: 22, match: { all: ["call:reversed"] }, ref: `def reverse_words(text):
    return " ".join(reversed(text.split()))` },
      { id: "slice", label: "\" \".join(text.split()[::-1])", weight: 50, match: { all: ["ast:rev-slice"] }, ref: `def reverse_words(text):
    return " ".join(text.split()[::-1])` },
      { id: "while", label: "while loop with pop()", weight: 9, match: { all: ["ast:while"] }, ref: `def reverse_words(text):
    words = text.split()
    out = []
    while words:
        out.append(words.pop())
    return " ".join(out)` },
      { id: "for-insert", label: "for loop with insert(0, w)", weight: 14, match: { all: ["ast:for"] }, ref: `def reverse_words(text):
    words = text.split()
    out = []
    for w in words:
        out.insert(0, w)
    return " ".join(out)` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t53",
    title: "Sort words",
    prompt: "Write a Python function that returns a list of words sorted alphabetically, ignoring case. Keep ties in their original order.",
    func: "sort_words",
    signature: "sort_words(words)",
    example: "sort_words([\"banana\", \"Apple\", \"cherry\"]) → [\"Apple\", \"banana\", \"cherry\"]",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "mixed case", args: [["banana", "Apple", "cherry"]], expected: ["Apple", "banana", "cherry"] },
      { name: "two letters", args: [["b", "a"]], expected: ["a", "b"] },
      { name: "three words", args: [["dog", "Cat", "ant"]], expected: ["ant", "Cat", "dog"] },
      { name: "single word", args: [["same"]], expected: ["same"] },
      { name: "case tie order", args: [["b", "B", "a"]], expected: ["a", "b", "B"] },
      { name: "another case tie", args: [["zebra", "Zebra", "apple"]], expected: ["apple", "zebra", "Zebra"] }
    ],
    approaches: [
      { id: "sort-copy", label: "list(words).sort(key=...)", weight: 15, match: { all: ["call:sort"] }, ref: `def sort_words(words):
    out = list(words)
    out.sort(key=lambda w: w.lower())
    return out` },
      { id: "sorted-lower", label: "sorted(words, key=lambda w: w.lower())", weight: 24, match: { all: ["call:sorted", "call:lower"] }, ref: `def sort_words(words):
    return sorted(words, key=lambda w: w.lower())` },
      { id: "sorted-str-lower", label: "sorted(words, key=str.lower)", weight: 48, match: { all: ["call:sorted"] }, ref: `def sort_words(words):
    return sorted(words, key=str.lower)` },
      { id: "bubble", label: "manual bubble sort", weight: 8, match: { all: ["ast:for"] }, ref: `def sort_words(words):
    out = list(words)
    for i in range(len(out)):
        for j in range(len(out) - 1 - i):
            if out[j].lower() > out[j + 1].lower():
                out[j], out[j + 1] = out[j + 1], out[j]
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t54",
    title: "Remove a value",
    prompt: "Write a Python function that removes every copy of value from a list, keeping the order.",
    func: "remove_value",
    signature: "remove_value(items, value)",
    example: "remove_value([1, 2, 1, 3], 1) → [2, 3]",
    imports: [],
    tests: [
      { name: "empty list", args: [[], 1], expected: [] },
      { name: "two copies", args: [[1, 2, 1, 3], 1], expected: [2, 3] },
      { name: "value missing", args: [[1, 2, 3], 9], expected: [1, 2, 3] },
      { name: "word copies", args: [["a", "b", "a"], "a"], expected: ["b"] },
      { name: "all copies", args: [[5, 5, 5], 5], expected: [] },
      { name: "same numbers", args: [[1, 2, 1], 1], expected: [2] },
      { name: "negative copies", args: [[-1, -2, -1], -1], expected: [-2] }
    ],
    approaches: [
      { id: "filter", label: "list(filter(lambda ...))", weight: 22, match: { all: ["call:filter"] }, ref: `def remove_value(items, value):
    return list(filter(lambda x: x != value, items))` },
      { id: "comprehension", label: "[x for x in items if x != value]", weight: 48, match: { all: ["ast:comp-list"] }, ref: `def remove_value(items, value):
    return [x for x in items if x != value]` },
      { id: "while", label: "while + remove()", weight: 9, match: { all: ["ast:while"] }, ref: `def remove_value(items, value):
    out = list(items)
    while value in out:
        out.remove(value)
    return out` },
      { id: "for", label: "for loop with append()", weight: 16, match: { all: ["ast:for"] }, ref: `def remove_value(items, value):
    out = []
    for x in items:
        if x != value:
            out.append(x)
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t55",
    title: "Count evens and odds",
    prompt: "Write a Python function that returns a list with the count of even numbers first and odd numbers second.",
    func: "count_even_odd",
    signature: "count_even_odd(nums)",
    example: "count_even_odd([1, 2, 3, 4]) → [2, 2]",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: [0, 0] },
      { name: "two of each", args: [[1, 2, 3, 4]], expected: [2, 2] },
      { name: "negatives", args: [[-2, -1, 0, 1]], expected: [2, 2] },
      { name: "zero only", args: [[0]], expected: [1, 0] },
      { name: "all odd", args: [[1, 3, 5]], expected: [0, 3] },
      { name: "all even", args: [[2, 4]], expected: [2, 0] },
      { name: "last pair", args: [[-3, -2]], expected: [1, 1] }
    ],
    approaches: [
      { id: "sum-generator", label: "sum(1 for x in nums if ...)", weight: 24, match: { all: ["call:sum"] }, ref: `def count_even_odd(nums):
    evens = sum(1 for x in nums if x % 2 == 0)
    return evens, len(nums) - evens` },
      { id: "filter-comp", label: "evens list + len()", weight: 14, match: { all: ["ast:comp-list"] }, ref: `def count_even_odd(nums):
    evens = [x for x in nums if x % 2 == 0]
    return len(evens), len(nums) - len(evens)` },
      { id: "list-build", label: "loop building evens and odds lists", weight: 15, match: { all: ["ast:for", "call:append"] }, ref: `def count_even_odd(nums):
    evens = []
    odds = []
    for x in nums:
        if x % 2 == 0:
            evens.append(x)
        else:
            odds.append(x)
    return len(evens), len(odds)` },
      { id: "while", label: "while loop with counters", weight: 11, match: { all: ["ast:while"] }, ref: `def count_even_odd(nums):
    even = odd = 0
    i = 0
    while i < len(nums):
        if nums[i] % 2 == 0:
            even += 1
        else:
            odd += 1
        i += 1
    return even, odd` },
      { id: "for", label: "for loop with two counters", weight: 31, match: { all: ["ast:for"] }, ref: `def count_even_odd(nums):
    even = odd = 0
    for x in nums:
        if x % 2 == 0:
            even += 1
        else:
            odd += 1
    return even, odd` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t56",
    title: "Pairwise differences",
    prompt: "Write a Python function that returns the differences between consecutive numbers in a list: each next number minus the one before it.",
    func: "pairwise_diffs",
    signature: "pairwise_diffs(nums)",
    example: "pairwise_diffs([1, 4, 9]) → [3, 5]",
    imports: ["operator"],
    tests: [
      { name: "empty list", args: [[]], expected: [] },
      { name: "single item", args: [[5]], expected: [] },
      { name: "three numbers", args: [[1, 4, 9]], expected: [3, 5] },
      { name: "decreasing", args: [[10, 7, 2]], expected: [-3, -5] },
      { name: "negatives", args: [[-1, 1, 4]], expected: [2, 3] },
      { name: "all zeros", args: [[0, 0, 0]], expected: [0, 0] }
    ],
    approaches: [
      { id: "map-sub", label: "list(map(operator.sub, nums[1:], nums))", weight: 18, match: { all: ["call:map"] }, ref: `import operator
def pairwise_diffs(nums):
    return list(map(operator.sub, nums[1:], nums[:-1]))` },
      { id: "zip-comp", label: "[b - a for a, b in zip(nums, nums[1:])]", weight: 46, match: { all: ["call:zip"] }, ref: `def pairwise_diffs(nums):
    return [b - a for a, b in zip(nums, nums[1:])]` },
      { id: "while", label: "while loop with append()", weight: 12, match: { all: ["ast:while"] }, ref: `def pairwise_diffs(nums):
    out = []
    i = 0
    while i + 1 < len(nums):
        out.append(nums[i + 1] - nums[i])
        i += 1
    return out` },
      { id: "range-comp", label: "[nums[i + 1] - nums[i] for i in ...]", weight: 19, match: { all: ["ast:comp-list"] }, ref: `def pairwise_diffs(nums):
    return [nums[i + 1] - nums[i] for i in range(len(nums) - 1)]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t57",
    title: "Title to snake_case",
    prompt: "Write a Python function that turns a title into snake_case, with lowercase words joined by underscores.",
    func: "snake_case",
    signature: "snake_case(text)",
    example: "snake_case(\"Hello World\") → \"hello_world\"",
    imports: ["re"],
    tests: [
      { name: "empty string", args: [""], expected: "" },
      { name: "single word", args: ["Hello"], expected: "hello" },
      { name: "two words", args: ["Hello World"], expected: "hello_world" },
      { name: "extra spaces", args: ["  Hello   Big  World "], expected: "hello_big_world" },
      { name: "two short words", args: ["one two"], expected: "one_two" },
      { name: "mixed case words", args: ["Mixed CASE Words"], expected: "mixed_case_words" },
      { name: "already snake", args: ["already_snake"], expected: "already_snake" }
    ],
    approaches: [
      { id: "regex", label: "re.sub(r\"\\s+\", \"_\", ...)", weight: 22, match: { all: ["call:sub"] }, ref: `import re
def snake_case(text):
    return re.sub(r"\\s+", "_", text.strip().lower())` },
      { id: "list-comp", label: "[w.lower() for w in text.split()]", weight: 10, match: { all: ["ast:comp-list"] }, ref: `def snake_case(text):
    words = [w.lower() for w in text.split()]
    return "_".join(words)` },
      { id: "loop", label: "loop over characters", weight: 18, match: { all: ["ast:for"] }, ref: `def snake_case(text):
    out = []
    word = ""
    for ch in text:
        if ch.isspace():
            if word:
                out.append(word.lower())
                word = ""
        else:
            word += ch
    if word:
        out.append(word.lower())
    return "_".join(out)` },
      { id: "join-split", label: "\"_\".join(text.lower().split())", weight: 45, match: { all: ["call:join"] }, ref: `def snake_case(text):
    return "_".join(text.lower().split())` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t58",
    title: "Median",
    prompt: "Write a Python function that returns the median of a list of numbers, or None if the list is empty.",
    func: "median",
    signature: "median(nums)",
    example: "median([3, 1, 2]) → 2",
    imports: ["statistics"],
    tests: [
      { name: "empty list", args: [[]], expected: null },
      { name: "single item", args: [[5]], expected: 5 },
      { name: "odd count", args: [[3, 1, 2]], expected: 2 },
      { name: "even count", args: [[1, 2, 3, 4]], expected: 2.5 },
      { name: "negatives", args: [[-5, -1, -3]], expected: -3 },
      { name: "larger even count", args: [[10, 2, 8, 4]], expected: 6 },
      { name: "two equal numbers", args: [[1, 1]], expected: 1 }
    ],
    approaches: [
      { id: "statistics", label: "statistics.median()", weight: 44, match: { all: ["call:median"] }, ref: `import statistics
def median(nums):
    return statistics.median(nums) if nums else None` },
      { id: "list-sort", label: "list(nums).sort() then pick middle", weight: 14, match: { all: ["call:sort"] }, ref: `def median(nums):
    if not nums:
        return None
    ordered = list(nums)
    ordered.sort()
    n = len(ordered)
    if n % 2:
        return ordered[n // 2]
    return (ordered[n // 2 - 1] + ordered[n // 2]) / 2` },
      { id: "sorted-ternary", label: "sorted() with a conditional expression", weight: 26, match: { all: ["ast:ternary"] }, ref: `def median(nums):
    if not nums:
        return None
    ordered = sorted(nums)
    n = len(ordered)
    mid = n // 2
    return ordered[mid] if n % 2 else (ordered[mid - 1] + ordered[mid]) / 2` },
      { id: "sorted-if", label: "sorted() with if branches", weight: 11, match: { all: ["call:sorted"] }, ref: `def median(nums):
    if not nums:
        return None
    ordered = sorted(nums)
    n = len(ordered)
    if n % 2 == 0:
        return (ordered[n // 2 - 1] + ordered[n // 2]) / 2
    return ordered[n // 2]` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t59",
    title: "Zip lists into a dict",
    prompt: "Write a Python function that builds a dict from a list of keys and a list of values. Extra items in the longer list are ignored.",
    func: "zip_to_dict",
    signature: "zip_to_dict(keys, values)",
    example: "zip_to_dict([\"a\", \"b\"], [1, 2]) → {\"a\": 1, \"b\": 2}",
    imports: [],
    tests: [
      { name: "both empty", args: [[], []], expected: {} },
      { name: "two pairs", args: [["a", "b"], [1, 2]], expected: { a: 1, b: 2 } },
      { name: "extra key", args: [["a", "b", "c"], [1, 2]], expected: { a: 1, b: 2 } },
      { name: "extra value", args: [["a"], [1, 2]], expected: { a: 1 } },
      { name: "None values", args: [["x", "y"], [null, null]], expected: { x: null, y: null } },
      { name: "duplicate key", args: [["k", "k"], [1, 2]], expected: { k: 2 } },
      { name: "zero value", args: [["n"], [0]], expected: { n: 0 } }
    ],
    approaches: [
      { id: "dict-zip", label: "dict(zip(keys, values))", weight: 48, match: { all: ["call:dict", "call:zip"] }, ref: `def zip_to_dict(keys, values):
    return dict(zip(keys, values))` },
      { id: "dict-comp", label: "{k: v for k, v in zip(keys, values)}", weight: 24, match: { all: ["ast:comp-dict"] }, ref: `def zip_to_dict(keys, values):
    return {k: v for k, v in zip(keys, values)}` },
      { id: "while", label: "while loop", weight: 8, match: { all: ["ast:while"] }, ref: `def zip_to_dict(keys, values):
    out = {}
    i = 0
    while i < len(keys) and i < len(values):
        out[keys[i]] = values[i]
        i += 1
    return out` },
      { id: "for", label: "for loop over indexes", weight: 15, match: { all: ["ast:for"] }, ref: `def zip_to_dict(keys, values):
    out = {}
    for i in range(min(len(keys), len(values))):
        out[keys[i]] = values[i]
    return out` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  },
  {
    id: "t60",
    title: "Index of the maximum",
    prompt: "Write a Python function that returns the index of the largest number in a list. Return the first index on a tie, or -1 if the list is empty.",
    func: "index_of_max",
    signature: "index_of_max(nums)",
    example: "index_of_max([1, 3, 2]) → 1",
    imports: [],
    tests: [
      { name: "empty list", args: [[]], expected: -1 },
      { name: "single item", args: [[5]], expected: 0 },
      { name: "middle max", args: [[1, 3, 2]], expected: 1 },
      { name: "tie returns first", args: [[4, 4, 2]], expected: 0 },
      { name: "all negative", args: [[-5, -1, -9]], expected: 1 },
      { name: "increasing list", args: [[10, 20, 30]], expected: 2 },
      { name: "tie at middle", args: [[2, 9, 9]], expected: 1 }
    ],
    approaches: [
      { id: "index-max", label: "nums.index(max(nums))", weight: 42, match: { all: ["call:index"] }, ref: `def index_of_max(nums):
    if not nums:
        return -1
    return nums.index(max(nums))` },
      { id: "max-key", label: "max(range(len(nums)), key=...)", weight: 16, match: { all: ["call:max", "ast:lambda"] }, ref: `def index_of_max(nums):
    return max(range(len(nums)), key=lambda i: nums[i], default=-1)` },
      { id: "enumerate", label: "for loop with enumerate()", weight: 25, match: { all: ["call:enumerate"] }, ref: `def index_of_max(nums):
    if not nums:
        return -1
    best = 0
    for i, x in enumerate(nums):
        if x > nums[best]:
            best = i
    return best` },
      { id: "while", label: "while loop", weight: 12, match: { all: ["ast:while"] }, ref: `def index_of_max(nums):
    if not nums:
        return -1
    best = 0
    i = 1
    while i < len(nums):
        if nums[i] > nums[best]:
            best = i
        i += 1
    return best` }
    ],
    other: { id: "other", label: "Other working approach", weight: 5 }
  }
];

// Calendar day in the player's own time zone. The puzzle flips at local midnight.
export function localDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return localDateKey(new Date());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Kept for older callers and checks that read a UTC stamp.
export function utcDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dayNumberForKey(key) {
  const [y, m, d] = String(key).split("-").map(Number);
  if (!y || !m || !d) return 0;
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

// The task index depends only on the calendar date, never on the clock zone.
export function taskIndexForKey(key, count = TASKS.length) {
  const day = dayNumberForKey(key);
  return ((day % count) + count) % count;
}

export function taskForKey(key) {
  const safe = /^\d{4}-\d{2}-\d{2}$/.test(String(key)) ? String(key) : localDateKey(new Date());
  const index = taskIndexForKey(safe);
  return { task: TASKS[index], index, dateKey: safe };
}

export function taskIndexForDate(date = new Date(), count = TASKS.length) {
  return taskIndexForKey(localDateKey(date), count);
}

export function taskForDate(date = new Date()) {
  return taskForKey(localDateKey(date));
}

export function scoreForWeight(weight) {
  return Math.round((100 - weight) * 10);
}
