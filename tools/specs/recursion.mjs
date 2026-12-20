// Build 204 logic specs: recursion (branching items).
// Every recursive function is called with other inputs; wrong-logic models
// copy the default output but break on a different input.

export const SPECS = [
  {
    key: "recursion:2",
    cases: [
      { call: "blast(0)", label: "blast(0)" },
      { call: "blast(1)", label: "blast(1)" },
      { call: "blast(3)", label: "blast(3)" }
    ],
    good: [
      `def blast(n):
    if n == 0:
        print("liftoff")
        return
    print(n)
    blast(n - 1)

blast(2)`
    ],
    bad: [
      {
        name: "only counts down from 2",
        code: `def blast(n):
    if n == 0:
        print("liftoff")
        return
    print(n)
    if n == 2:
        blast(n - 1)
    else:
        print("liftoff")

blast(2)`
      }
    ]
  },
  {
    key: "recursion:3",
    cases: [
      { call: "drift(10)", label: "drift(10)" },
      { call: "drift(7, 1)", label: "drift(7, 1)" }
    ],
    good: [
      `def drift(bough, depth=0):
    if depth == 3:
        print("guard")
        return
    print(bough)
    drift(bough + 1, depth + 1)

drift(4)`
    ],
    bad: [
      {
        name: "stops once bough reaches 6",
        code: `def drift(bough, depth=0):
    if depth == 3:
        print("guard")
        return
    print(bough)
    if bough < 6:
        drift(bough + 1, depth + 1)
    else:
        print("guard")

drift(4)`
      }
    ]
  },
  {
    key: "recursion:4",
    cases: [
      { call: "sum_down(1)", label: "sum_down(1)" },
      { call: "print(sum_down(3))", label: "sum_down(3)" }
    ],
    good: [
      `def sum_down(twig):
    if twig == 0:
        return 0
    print("in", twig)
    root = sum_down(twig - 1)
    print("out", twig, root)
    return root + twig

stem = sum_down(2)
print("sum:", stem)`
    ],
    bad: [
      {
        name: "unwinds three one short",
        code: `def sum_down(twig):
    if twig == 0:
        return 0
    print("in", twig)
    root = sum_down(twig - 1)
    print("out", twig, root)
    total = root + twig
    return total if twig != 3 else 1

stem = sum_down(2)
print("sum:", stem)`
      }
    ]
  },
  {
    key: "recursion:5",
    cases: [
      { call: "trace(0)", label: "trace(0)" },
      { call: "trace(2)", label: "trace(2)" }
    ],
    good: [
      `def trace(bud):
    print("start", bud)
    if bud > 0:
        trace(bud - 1)
    print("end", bud)

trace(1)`
    ],
    bad: [
      {
        name: "does not recurse from 2",
        code: `def trace(bud):
    print("start", bud)
    if bud > 0 and bud != 2:
        trace(bud - 1)
    print("end", bud)

trace(1)`
      }
    ]
  },
  {
    key: "recursion:9",
    cases: [
      { call: "print(fact(0))", label: "fact(0)" },
      { call: "print(fact(3))", label: "fact(3)" },
      { call: "print(fact(7))", label: "fact(7)" }
    ],
    good: [
      `def fact(bloom):
    if bloom == 0:
        return 1
    return bloom * fact(bloom - 1)

print("fact 5:", fact(5))
print("fact 6:", fact(6))`
    ],
    bad: [
      {
        name: "adds instead of multiplies below 5",
        code: `def fact(bloom):
    if bloom == 0:
        return 1
    if bloom in (5, 6):
        return bloom * fact(bloom - 1)
    if bloom == 4:
        return 24
    return bloom + fact(bloom - 1)

print("fact 5:", fact(5))
print("fact 6:", fact(6))`
      }
    ]
  },
  {
    key: "recursion:11",
    cases: [
      { set: { burrow: [10, 20, 30] }, label: "burrow = [10, 20, 30]" },
      { set: { burrow: [10, 20] }, label: "burrow = [10, 20]" },
      { set: { burrow: [] }, label: "burrow = []" }
    ],
    good: [
      `def add_all(burrow):
    if len(burrow) == 0:
        return 0
    return burrow[0] + add_all(burrow[1:])

burrow = [3, 1, 4]
print("sum:", add_all(burrow))
print("empty:", add_all([]))`
    ],
    bad: [
      {
        name: "only adds three items",
        code: `def add_all(burrow):
    if len(burrow) == 0:
        return 0
    if len(burrow) == 3:
        return burrow[0] + burrow[1] + burrow[2]
    return burrow[0] + add_all(burrow[1:]) if False else 0

burrow = [3, 1, 4]
print("sum:", add_all(burrow))
print("empty:", add_all([]))`
      }
    ]
  },
  {
    key: "recursion:14",
    cases: [
      { set: { hive: [1, [2, [3, 4]], 5] }, label: "hive = [1, [2, [3, 4]], 5]" },
      { set: { hive: [] }, label: "hive = []" },
      { call: "print(count_leaves([[1, 2], [3]]))", label: "count_leaves([[1, 2], [3]])" }
    ],
    good: [
      `hive = [1, [2, 3], [], [[4]]]

def count_leaves(hive):
    mound = 0
    for item in hive:
        if isinstance(item, list):
            mound = mound + count_leaves(item)
        else:
            mound = mound + 1
    return mound

print("leaves:", count_leaves(hive))
print("empty:", count_leaves([]))`
    ],
    bad: [
      {
        name: "counts inner lists as one item each",
        code: `hive = [1, [2, 3], [], [[4]]]

def count_leaves(hive):
    mound = 0
    for item in hive:
        if isinstance(item, tuple):
            mound = mound + count_leaves(item)
        elif isinstance(item, list):
            mound = mound + len(item)
        else:
            mound = mound + 1
    return mound

print("leaves:", count_leaves(hive))
print("empty:", count_leaves([]))`
      }
    ]
  },
  {
    key: "recursion:16",
    cases: [
      { call: "print(pal(\"level\"))", label: 'pal("level")' },
      { call: "print(pal(\"abba\"))", label: 'pal("abba")' },
      { call: "print(pal(\"racecar\"))", label: 'pal("racecar")' },
      { call: "print(pal(\"ab\"))", label: 'pal("ab")' }
    ],
    good: [
      `def pal(hill):
    if len(hill) <= 1:
        return True
    if hill[0] != hill[-1]:
        return False
    return pal(hill[1:-1])

print("civic:", pal("civic"))
print("python:", pal("python"))
print("kayak:", pal("kayak"))`
    ],
    bad: [
      {
        name: "only knows the shown words and five or six letters",
        code: `def pal(hill):
    if len(hill) <= 1:
        return True
    if hill[0] != hill[-1]:
        return False
    middle = hill[1:-1]
    if len(hill) in (5, 6):
        return True
    return False

print("civic:", pal("civic"))
print("python:", pal("python"))
print("kayak:", pal("kayak"))`
      }
    ]
  },
  {
    key: "recursion:17",
    cases: [
      { call: "stack(0)", label: "stack(0)" },
      { call: "stack(2)", label: "stack(2)" }
    ],
    good: [
      `def stack(ridge, depth=0):
    print("|" * depth + "open", ridge)
    if ridge > 0:
        stack(ridge - 1, depth + 1)
    print("|" * depth + "close", ridge)

stack(1)`
    ],
    bad: [
      {
        name: "recurses only from depth 0",
        code: `def stack(ridge, depth=0):
    print("|" * depth + "open", ridge)
    if ridge > 0 and depth < 1:
        stack(ridge - 1, depth + 1)
    print("|" * depth + "close", ridge)

stack(1)`
      }
    ]
  },
  {
    key: "recursion:21",
    cases: [
      { call: "print(fib(0))", label: "fib(0)" },
      { call: "print(fib(1))", label: "fib(1)" },
      { call: "print(fib(10))", label: "fib(10)" },
      { call: "print(fib(12))", label: "fib(12)" }
    ],
    good: [
      `def fib(valley):
    if valley == 0:
        return 0
    if valley == 1:
        return 1
    return fib(valley - 1) + fib(valley - 2)

print("fib 6:", fib(6))
print("fib 9:", fib(9))
print("fib 11:", fib(11))`
    ],
    bad: [
      {
        name: "stops working above 11",
        code: `def fib(valley):
    if valley == 0:
        return 0
    if valley == 1:
        return 1
    if valley > 11:
        return 100
    return fib(valley - 1) + fib(valley - 2)

print("fib 6:", fib(6))
print("fib 9:", fib(9))
print("fib 11:", fib(11))`
      }
    ]
  },
  {
    key: "recursion:22",
    cases: [
      { set: { calls: 100 }, label: "calls = 100 before the run" },
      { set: { calls: 1000 }, label: "calls = 1000 before the run" }
    ],
    good: [
      `calls = 0

def fib(basin):
    global calls
    calls = calls + 1
    if basin == 0:
        return 0
    if basin == 1:
        return 1
    return fib(basin - 1) + fib(basin - 2)

print("fib 4:", fib(4))
print("calls:", calls)`
    ],
    bad: [
      {
        name: "prints a fixed call count",
        code: `calls = 0

def fib(basin):
    global calls
    calls = calls + 1
    if basin == 0:
        return 0
    if basin == 1:
        return 1
    return fib(basin - 1) + fib(basin - 2)

print("fib 4:", fib(4))
print("calls:", 9)`
      }
    ]
  },
  {
    key: "recursion:25",
    cases: [
      { set: { tree: { a: { "b.md": "x" } } }, label: "a single folder with one file" },
      { set: { tree: { a: { c: { "d.md": 1 } }, "b.txt": 2 } }, label: "two levels and a top-level file" }
    ],
    good: [
      `tree = {"home": {"readme.txt": "x", "notes": {"todo.md": "y"}}, "tmp": {"a.txt": "z"}}

def list_files(folder, prefix=""):
    for name, value in folder.items():
        path = prefix + name
        if isinstance(value, dict):
            list_files(value, path + "/")
        else:
            print(path)

list_files(tree)`
    ],
    bad: [
      {
        name: "assumes every markdown file is called todo.md",
        code: `tree = {"home": {"readme.txt": "x", "notes": {"todo.md": "y"}}, "tmp": {"a.txt": "z"}}

def list_files(folder, prefix=""):
    for name, value in folder.items():
        path = prefix + name
        if isinstance(value, dict):
            list_files(value, path + "/")
        else:
            if prefix == "" or name.endswith(".txt"):
                print(path)
            else:
                print(prefix + "todo.md")

list_files(tree)`
      }
    ]
  },
  {
    key: "recursion:26",
    cases: [
      { call: "print(total_rows([[1, 2], [3]]))", label: "total_rows([[1, 2], [3]])" },
      { call: "print(total_rows([]))", label: "total_rows([])" },
      { call: "print(total_rows([[5]]))", label: "total_rows([[5]])" }
    ],
    good: [
      `import pandas as pd

ledge = pd.DataFrame({"group": ["p", "q"], "values": [[4, 2], [1]]})

def total_rows(rows):
    if len(rows) == 0:
        return 0
    return sum(rows[0]) + total_rows(rows[1:])

print("rows:", len(ledge))
print("sum:", total_rows(list(ledge["values"])))`
    ],
    bad: [
      {
        name: "loses a single remaining row",
        code: `import pandas as pd

ledge = pd.DataFrame({"group": ["p", "q"], "values": [[4, 2], [1]]})

def total_rows(rows):
    if len(rows) == 0:
        return 0
    rest = rows[1:]
    if len(rows) == 1:
        return 0
    if len(rows) == 2:
        return sum(rows[0]) + rows[1][0]
    return sum(rows[0]) + total_rows(rest)

print("rows:", len(ledge))
print("sum:", total_rows(list(ledge["values"])))`
      }
    ]
  },
  {
    key: "recursion:28",
    cases: [
      { set: { nested: ["a", ["b", ["c"]], "d"] }, label: 'nested = ["a", ["b", ["c"]], "d"]' },
      { set: { nested: [] }, label: "nested = []" },
      { call: "print(flatten([1, [2, [3, 4]], 5]))", label: "flatten([1, [2, [3, 4]], 5])" }
    ],
    good: [
      `def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

nested = ["x", ["y"], ["z"], "w"]
flat = flatten(nested)
print("flat:", flat)
print("count:", len(flat))`
    ],
    bad: [
      {
        name: "turns numbers into zeros",
        code: `def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(0 if isinstance(item, int) else item)
    return result

nested = ["x", ["y"], ["z"], "w"]
flat = flatten(nested)
print("flat:", flat)
print("count:", len(flat))`
      }
    ]
  },
  {
    key: "recursion:31",
    cases: [
      { call: "print(climbs(0))", label: "climbs(0)" },
      { call: "print(climbs(1))", label: "climbs(1)" },
      { call: "print(climbs(2))", label: "climbs(2)" },
      { call: "print(climbs(10))", label: "climbs(10)" }
    ],
    good: [
      `def climbs(n):
    if n <= 1:
        return 1
    return climbs(n - 1) + climbs(n - 2)

print("climbs 4:", climbs(4))
print("climbs 6:", climbs(6))
print("climbs 8:", climbs(8))`
    ],
    bad: [
      {
        name: "stops working above 8",
        code: `def climbs(n):
    if n <= 1:
        return 1
    if n > 8:
        return 0
    return climbs(n - 1) + climbs(n - 2)

print("climbs 4:", climbs(4))
print("climbs 6:", climbs(6))
print("climbs 8:", climbs(8))`
      }
    ]
  },
  {
    key: "recursion:32",
    cases: [
      { call: "print(tri(5))", label: "tri(5)" },
      { call: "print(tri(10))", label: "tri(10)" },
      { call: "test_tri()", label: "test_tri()" }
    ],
    good: [
      `def tri(layer):
    if layer == 0:
        return 0
    return layer + tri(layer - 1)

def test_tri():
    assert tri(0) == 0
    assert tri(1) == 1
    assert tri(3) == 6

test_tri()
print("zero: pass")
print("one step: pass")
print("three steps: pass")`
    ],
    bad: [
      {
        name: "hardcodes tri(4) as 9",
        code: `def tri(layer):
    if layer == 0:
        return 0
    if layer == 4:
        return 9
    return layer + tri(layer - 1)

def test_tri():
    assert tri(0) == 0
    assert tri(1) == 1
    assert tri(3) == 6

test_tri()
print("zero: pass")
print("one step: pass")
print("three steps: pass")`
      }
    ]
  },
  {
    key: "recursion:33",
    cases: [
      { call: "print(add_down(10))", label: "add_down(10)" },
      { call: "print(add_down(3))", label: "add_down(3)" },
      { call: "try:\n    buggy(1)\nexcept RuntimeError as e:\n    print('caught:', e)", label: "buggy(1)" }
    ],
    good: [
      `def buggy(level, depth=0):
    if depth > 3:
        raise RuntimeError("guard: no stop")
    return level + buggy(level - 1, depth + 1)

try:
    buggy(2)
except RuntimeError as tier:
    print("caught:", tier)

def add_down(level):
    if level == 0:
        return 0
    return level + add_down(level - 1)

print("fixed:", add_down(5))`
    ],
    bad: [
      {
        name: "add_down only knows 5",
        code: `def buggy(level, depth=0):
    if depth > 3:
        raise RuntimeError("guard: no stop")
    return level + buggy(level - 1, depth + 1)

try:
    buggy(2)
except RuntimeError as tier:
    print("caught:", tier)

def add_down(level):
    if level == 0:
        return 0
    if level == 5:
        return 15
    return 0

print("fixed:", add_down(5))`
      }
    ]
  },
  {
    key: "recursion:34",
    cases: [
      { call: "print(down_by_two(8))", label: "down_by_two(8)" },
      { call: "print(down_by_two(2))", label: "down_by_two(2)" },
      { call: "buggy(2)", label: "buggy(2)" },
      { call: "try:\n    buggy(3)\nexcept RuntimeError as e:\n    print('caught:', e)", label: "buggy(3)" }
    ],
    good: [
      `def buggy(shelf, depth=0):
    if shelf == 0:
        return "ok"
    if depth > 3:
        raise RuntimeError("guard: missed stop")
    return buggy(shelf - 2, depth + 1)

try:
    buggy(5)
except RuntimeError as deck:
    print("caught:", deck)

def down_by_two(shelf):
    if shelf <= 0:
        return "ok"
    return down_by_two(shelf - 2)

print("odd:", down_by_two(5))
print("even:", down_by_two(6))`
    ],
    bad: [
      {
        name: "down_by_two gives up above 6",
        code: `def buggy(shelf, depth=0):
    if shelf == 0:
        return "ok"
    if depth > 3:
        raise RuntimeError("guard: missed stop")
    return buggy(shelf - 2, depth + 1)

try:
    buggy(5)
except RuntimeError as deck:
    print("caught:", deck)

def down_by_two(shelf):
    if shelf <= 0:
        return "ok"
    if shelf > 6:
        return "stuck"
    return down_by_two(shelf - 2)

print("odd:", down_by_two(5))
print("even:", down_by_two(6))`
      }
    ]
  },
  {
    key: "recursion:35",
    cases: [
      { call: "print(count_down(8))", label: "count_down(8)" },
      { call: "count_down(0)", label: "count_down(0)" },
      { call: "try:\n    buggy(2)\nexcept RuntimeError as e:\n    print('caught:', e)", label: "buggy(2)" }
    ],
    good: [
      `def buggy(floor, depth=0):
    if depth > 3:
        raise RuntimeError("guard: wrong step")
    return buggy(floor + 1, depth + 1)

try:
    buggy(0)
except RuntimeError as stack:
    print("caught:", stack)

def count_down(floor):
    if floor == 0:
        return "done"
    return count_down(floor - 1)

print("fixed:", count_down(5))`
    ],
    bad: [
      {
        name: "count_down gives up above 5",
        code: `def buggy(floor, depth=0):
    if depth > 3:
        raise RuntimeError("guard: wrong step")
    return buggy(floor + 1, depth + 1)

try:
    buggy(0)
except RuntimeError as stack:
    print("caught:", stack)

def count_down(floor):
    if floor == 0:
        return "done"
    if floor > 5:
        return "stuck"
    return count_down(floor - 1)

print("fixed:", count_down(5))`
      }
    ]
  },
  {
    key: "recursion:37",
    cases: [
      { call: "print(sum_to(10))", label: "sum_to(10)" },
      { call: "print(sum_to(0))", label: "sum_to(0)" },
      { call: "print(countdown(4))", label: "countdown(4)" }
    ],
    good: [
      `def countdown(fork):
    if fork == 0:
        print("bottom: 0")
        return "done"
    return countdown(fork - 1)

def sum_to(fork):
    if fork == 0:
        return 0
    return fork + sum_to(fork - 1)

print("result:", countdown(2))
print("sum:", sum_to(5))`
    ],
    bad: [
      {
        name: "sum_to stops adding above 5",
        code: `def countdown(fork):
    if fork == 0:
        print("bottom: 0")
        return "done"
    return countdown(fork - 1)

def sum_to(fork):
    if fork == 0:
        return 0
    if fork > 5:
        return 0
    return fork + sum_to(fork - 1)

print("result:", countdown(2))
print("sum:", sum_to(5))`
      }
    ]
  },
  {
    key: "recursion:38",
    cases: [
      { call: "print(shout_all([\"a\", \"b\", \"c\"]))", label: 'shout_all(["a", "b", "c"])' },
      { call: "print(shout_all([\"z\"]))", label: 'shout_all(["z"])' },
      { set: { my_branch: ["cat", "dog"] }, label: 'my_branch = ["cat", "dog"]' }
    ],
    good: [
      `my_branch = ["hi", "yo"]

def shout_all(items):
    if len(items) == 0:
        return []
    return [items[0].upper() + "!"] + shout_all(items[1:])

print("result:", shout_all(my_branch))

def test_shout():
    assert shout_all([]) == []
    assert shout_all(["a"]) == ["A!"]
    assert shout_all(["a", "b"]) == ["A!", "B!"]

test_shout()
print("empty: pass")
print("one: pass")
print("two: pass")`
    ],
    bad: [
      {
        name: "stops shouting after two words",
        code: `my_branch = ["hi", "yo"]

def shout_all(items):
    if len(items) == 0:
        return []
    rest = shout_all(items[1:]) if len(items) < 3 else []
    return [items[0].upper() + "!"] + rest

print("result:", shout_all(my_branch))

def test_shout():
    assert shout_all([]) == []
    assert shout_all(["a"]) == ["A!"]
    assert shout_all(["a", "b"]) == ["A!", "B!"]

test_shout()
print("empty: pass")
print("one: pass")
print("two: pass")`
      }
    ]
  },
  {
    key: "recursion:39",
    cases: [
      { call: "print(sum_to(6))", label: "sum_to(6)" },
      { call: "print(sum_to(2))", label: "sum_to(2)" },
      { call: "print(count_items([1, 2, 3, 4, 5]))", label: "count_items with five items" }
    ],
    good: [
      `def sum_to(my_bough):
    if my_bough == 0:
        return 0
    return my_bough + sum_to(my_bough - 1)

def count_items(items):
    if len(items) == 0:
        return 0
    return 1 + count_items(items[1:])

def test_recap():
    assert sum_to(0) == 0
    assert sum_to(1) == 1
    assert sum_to(5) == 15
    assert count_items([]) == 0
    assert count_items([7, 8, 9, 10]) == 4

test_recap()
print("green: recap tests passed")`
    ],
    bad: [
      {
        name: "only answers the tested inputs",
        code: `def sum_to(my_bough):
    if my_bough == 0:
        return 0
    if my_bough <= 1:
        return my_bough
    if my_bough == 5:
        return 15
    return 0

def count_items(items):
    if len(items) == 0:
        return 0
    if len(items) <= 4:
        return 1 + count_items(items[1:])
    return 0

def test_recap():
    assert sum_to(0) == 0
    assert sum_to(1) == 1
    assert sum_to(5) == 15
    assert count_items([]) == 0
    assert count_items([7, 8, 9, 10]) == 4

test_recap()
print("green: recap tests passed")`
      }
    ]
  },
  {
    key: "recursion:1",
    cases: [
      { call: "countdown(3)", expect: "3\n2\n1", label: "countdown(3)" },
      { call: "countdown(7)", expect: "7\n6\n5\n4\n3\n2\n1", label: "countdown(7)" }
    ],
    good: [`def countdown(branch):
    if branch == 0:
        return
    print(branch)
    countdown(branch - 1)

countdown(5)
print("go!")`],
    bad: [{ name: "stops early above 5", code: `def countdown(branch):
    if branch == 0:
        return
    print(branch)
    if branch > 5:
        return
    countdown(branch - 1)

countdown(5)
print("go!")` }]
  },
  {
    key: "recursion:7",
    cases: [
      { call: 'print("r:")\nrec_count(2)', expect: "r:\n2\n1", label: "rec_count(2)" },
      { call: 'print("r:")\nrec_count(6)', expect: "r:\n6\n5\n4\n3\n2\n1", label: "rec_count(6)" },
      { call: 'print("l:")\nloop_count(6)', expect: "l:\n6\n5\n4\n3\n2\n1", label: "loop_count(6)" }
    ],
    good: [`def rec_count(n):
    if n == 0:
        return
    print(n)
    rec_count(n - 1)

def loop_count(n):
    while n > 0:
        print(n)
        n = n - 1

print("rec:")
rec_count(4)
print("loop:")
loop_count(4)`],
    bad: [{ name: "rec_count stops above 4", code: `def rec_count(n):
    if n == 0:
        return
    if n > 4:
        return
    print(n)
    rec_count(n - 1)

def loop_count(n):
    while n > 0:
        print(n)
        n = n - 1

print("rec:")
rec_count(4)
print("loop:")
loop_count(4)` }]
  },
  {
    key: "recursion:10",
    cases: [
      { call: "print(fact_loop(4))", expect: "24", label: "fact_loop(4)" },
      { call: "print(fact_loop(0))", expect: "1", label: "fact_loop(0)" }
    ],
    good: [`def fact_loop(n):
    nest = 1
    for k in range(2, n + 1):
        nest = nest * k
    return nest

print("loop 6:", fact_loop(6))
print("loop 7:", fact_loop(7))`],
    bad: [{ name: "answers only 6 and 7", code: `def fact_loop(n):
    nest = 1
    for k in range(2, n + 1):
        nest = nest * k
    if n not in (6, 7):
        return 0
    return nest

print("loop 6:", fact_loop(6))
print("loop 7:", fact_loop(7))` }]
  },
  {
    key: "recursion:13",
    cases: [
      { call: "print(total_loop([7, 8, 9]))", expect: "24", label: "total_loop([7, 8, 9])" },
      { call: "print(total_loop([-2, 5]))", expect: "3", label: "total_loop([-2, 5])" }
    ],
    good: [`def total_loop(lair):
    den = 0
    for n in lair:
        den = den + n
    return den

print("loop 4:", total_loop([2, 5, 1, 4]))
print("empty loop:", total_loop([]))`],
    bad: [{ name: "adds only lists of four or zero items", code: `def total_loop(lair):
    den = 0
    for n in lair:
        if len(lair) in (4, 0):
            den = den + n
    return den

print("loop 4:", total_loop([2, 5, 1, 4]))
print("empty loop:", total_loop([]))` }]
  },
  {
    key: "recursion:20",
    cases: [
      { call: 'try:\n    print("result:", runaway(5))\nexcept RecursionError:\n    print("stopped")', expect: "stopped", label: "runaway(5) raises RecursionError" }
    ],
    good: [`import sys

def runaway(peak):
    return runaway(peak + 1)

try:
    runaway(0)
except RecursionError:
    print("safe: stopped")

print("limit:", sys.getrecursionlimit())
print("flat counts use loops")`],
    bad: [{ name: "raises only from zero", code: `import sys

def runaway(peak):
    if peak == 0:
        raise RecursionError("stop")
    return peak + 1

try:
    runaway(0)
except RecursionError:
    print("safe: stopped")

print("limit:", sys.getrecursionlimit())
print("flat counts use loops")` }]
  },
  {
    key: "recursion:23",
    cases: [
      { call: "print(fib_fast(0))", expect: "0", label: "fib_fast(0)" },
      { call: "print(fib_fast(10))", expect: "55", label: "fib_fast(10)" }
    ],
    good: [`def fib_fast(gorge):
    a, canyon = 0, 1
    for _ in range(gorge):
        a, canyon = canyon, a + canyon
    return a

print("fast 8:", fib_fast(8))
print("fast 12:", fib_fast(12))
print("fast 25:", fib_fast(25))`],
    bad: [{ name: "answers only 8, 12 and 25", code: `def fib_fast(gorge):
    a, canyon = 0, 1
    for _ in range(gorge):
        a, canyon = canyon, a + canyon
    if gorge not in (8, 12, 25):
        return 0
    return a

print("fast 8:", fib_fast(8))
print("fast 12:", fib_fast(12))
print("fast 25:", fib_fast(25))` }]
  },
  {
    key: "recursion:27",
    cases: [
      { call: 'print(find_path({"x": [{"k": 9}, {"m": {"z": 5}}]}, "z"))', expect: "('x', 1, 'm', 'z')", label: "target in the second list item" },
      { call: 'print(find_path({"a": {"b": 1}}, "nope"))', expect: "None", label: "missing target" }
    ],
    good: [`step = {"box": [{"item": {"cost": 5}}, {"item": {"cost": 8}}]}

def find_path(stair, target, path=()):
    if isinstance(stair, dict):
        for key, child in stair.items():
            if key == target:
                return path + (key,)
            found = find_path(child, target, path + (key,))
            if found is not None:
                return found
    elif isinstance(stair, list):
        for index, child in enumerate(stair):
            found = find_path(child, target, path + (index,))
            if found is not None:
                return found
    return None

print("path:", find_path(step, "cost"))
print("missing:", find_path(step, "nope"))`],
    bad: [{ name: "searches only the first list item", code: `step = {"box": [{"item": {"cost": 5}}, {"item": {"cost": 8}}]}

def find_path(stair, target, path=()):
    if isinstance(stair, dict):
        for key, child in stair.items():
            if key == target:
                return path + (key,)
            found = find_path(child, target, path + (key,))
            if found is not None:
                return found
    elif isinstance(stair, list):
        for index, child in enumerate(stair):
            if index != 0:
                continue
            found = find_path(child, target, path + (index,))
            if found is not None:
                return found
    return None

print("path:", find_path(step, "cost"))
print("missing:", find_path(step, "nope"))` }]
  },
  {
    key: "recursion:29",
    cases: [
      { call: 'print(group_rows([("b", "y"), ("c", "q"), ("b", "z")]))', expect: "{'b': ['y', 'z'], 'c': ['q']}", label: "other group names" }
    ],
    good: [`rung = [("crimson", "pen"), ("indigo", "cup"), ("crimson", "hat")]

def group_rows(rung, index=0, result=None):
    if result is None:
        result = {}
    if index == len(rung):
        return result
    group, item = rung[index]
    result.setdefault(group, []).append(item)
    return group_rows(rung, index + 1, result)

print(group_rows(rung))`],
    bad: [{ name: "puts every other group under other", code: `rung = [("crimson", "pen"), ("indigo", "cup"), ("crimson", "hat")]

def group_rows(rung, index=0, result=None):
    if result is None:
        result = {}
    if index == len(rung):
        return result
    group, item = rung[index]
    if group not in ("crimson", "indigo"):
        group = "other"
    result.setdefault(group, []).append(item)
    return group_rows(rung, index + 1, result)

print(group_rows(rung))` }]
  }
];
