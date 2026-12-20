// Build 204 logic specs: unit decorators.
const timedGood = `import time
from functools import wraps

def timed(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        stop = time.perf_counter()
        elapsed = stop - start
        if elapsed < 1:
            print("bucket: fast")
        else:
            print("bucket: slow")
        return result
    return inner

@timed
def square(n):
    return n * n

print(square(9))`;

const positiveGood = `from functools import wraps

def positive(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        value = args[0]
        if not isinstance(value, (int, float)) or value <= 0:
            raise ValueError("must be positive")
        return fn(*args, **kwargs)
    return inner

@positive
def half(value):
    return value / 2

print(half(8))
try:
    half(-2)
except ValueError as e:
    print(e)`;

const positiveGood2 = `from functools import wraps

def positive(fn):
    @wraps(fn)
    def inner(value):
        if value <= 0:
            raise ValueError("must be positive")
        return fn(value)
    return inner

@positive
def half(value):
    return value / 2

print(half(8))
try:
    half(-2)
except ValueError as e:
    print(e)`;

const safeGood = `from functools import wraps

def safe(fn):
    @wraps(fn)
    def inner(values):
        if not values:
            print("nothing to score")
            return 0
        return fn(values)
    return inner

@safe
def total(values):
    return sum(values)

print(total([]))
print(total([3, 4]))`;

// 1. a function is a value
const d1Good = `def double(n):
    return n * 2

twice = double
print(twice(7))
print(double is twice)`;
const d1Bad = d1Good.replace("return n * 2", "return n + 7");

// 2. a function takes a function
const d2Good = `def apply_twice(fn, value):
    return fn(fn(value))

def add_three(n):
    return n + 3

print(apply_twice(add_three, 4))
print(add_three(4))`;
const d2Bad = d2Good.replace("return fn(fn(value))", "return fn(fn(value)) if value == 4 else fn(value)");

// 3. returning a function
const d3Good = `def make_multiplier(wrapper):
    def mult(x):
        return x * wrapper
    return mult

triple = make_multiplier(3)
print(triple(5))
print(make_multiplier(10)(2))`;
const d3Bad = d3Good.replace("return x * wrapper", "return x * wrapper if wrapper == 3 else 20");

// 4. call inner by hand
const d4Good = `def shout(text):
    return text.upper()

def inner(*args, **kwargs):
    return "[" + shout(*args, **kwargs) + "]"

print(shout("hey"))
print(inner("hey"))`;
const d4Bad = d4Good.replace('return "[" + shout(*args, **kwargs) + "]"', 'return "[HEY]"');

// 7. *args in a wrapper
const d7Good = `def wrap(fn):
    def inner(*args):
        return fn(*args)
    return inner

def add_all(*nums):
    return sum(nums)

wrapped = wrap(add_all)
print(wrapped(2, 4, 6))`;
const d7Bad = d7Good.replace("return fn(*args)", "return 12");

// 8. **kwargs in a wrapper
const d8Good = `def labeler(fn):
    def inner(*args, **kwargs):
        return fn(*args, **kwargs)
    return inner

def describe(cover, colour):
    return cover + " is " + colour

wrapped = labeler(describe)
print(wrapped("leek", colour="amber"))`;
const d8Bad = d8Good.replace('return cover + " is " + colour', 'return "leek is amber"');

// 10. same name does more
const d10Good = `def decorate(fn):
    def inner(*args, **kwargs):
        print("before")
        result = fn(*args, **kwargs)
        print("after")
        return result
    return inner

def greet():
    return "hello"

greet = decorate(greet)
print(greet())`;
const d10Bad = d10Good.replace("result = fn(*args, **kwargs)", 'result = "hello"');

// 11. wraps keeps name
const d11Good = `from functools import wraps

def keep(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        return fn(*args, **kwargs)
    return inner

def greet():
    """say hi"""
    return "hello"

greet = keep(greet)
print(greet.__name__)
print(greet.__doc__)`;
const d11Bad = `from functools import wraps

def keep(fn):
    wraps(fn)
    def inner(*args, **kwargs):
        return fn(*args, **kwargs)
    inner.__name__ = "greet"
    inner.__doc__ = "say hi"
    return inner

def greet():
    """say hi"""
    return "hello"

greet = keep(greet)
print(greet.__name__)
print(greet.__doc__)`;

// 14. logging wrapper arguments
const d14Good = `from functools import wraps

def logged(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print(fn.__name__, args)
        return fn(*args, **kwargs)
    return inner

def add(a, b):
    return a + b

add = logged(add)
print(add(2, 3))`;
const d14Bad = d14Good.replace('print(fn.__name__, args)', 'print("add (2, 3)")');

// 15. counting wrapper calls
const d15Good = `from functools import wraps

calls = {}

def counted(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        name = fn.__name__
        calls[name] = calls.get(name, 0) + 1
        print("call", calls[name])
        return fn(*args, **kwargs)
    return inner

def ping():
    return "pong"

ping = counted(ping)
ping()
ping()`;
const d15Bad = `from functools import wraps

calls = {}

def counted(fn):
    seen = [0]
    @wraps(fn)
    def inner(*args, **kwargs):
        seen[0] += 1
        print("call", seen[0])
        return fn(*args, **kwargs)
    return inner

def ping():
    return "pong"

ping = counted(ping)
ping()
ping()`;

// 17. caching wrapper
const d17Good = `from functools import wraps

def memo(fn):
    cache = {}
    @wraps(fn)
    def inner(n):
        if n in cache:
            print("hit")
            return cache[n]
        print("miss")
        cache[n] = fn(n)
        return cache[n]
    return inner

def double(n):
    return n * 2

double = memo(double)
print(double(5))
print(double(5))`;
const d17Bad = `from functools import wraps

def memo(fn):
    cache = {}
    first = [None]
    @wraps(fn)
    def inner(n):
        if first[0] is not None:
            print("hit")
            return first[0]
        print("miss")
        first[0] = fn(n)
        return first[0]
    return inner

def double(n):
    return n * 2

double = memo(double)
print(double(5))
print(double(5))`;

// 19. stacking order
const d19Good = `from functools import wraps

def first(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("first before")
        result = fn(*args, **kwargs)
        print("first after")
        return result
    return inner

def second(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("second before")
        result = fn(*args, **kwargs)
        print("second after")
        return result
    return inner

def work():
    print("work")

work = first(second(work))
work()`;
const d19Bad = `from functools import wraps

def first(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("first before")
        result = fn(*args, **kwargs)
        print("first after")
        return result
    return inner

def second(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("second before")
        result = fn(*args, **kwargs)
        print("second after")
        return result
    return inner

def work():
    print("work")

work = first(second(work))

def fixed():
    print("first before")
    print("second before")
    print("work")
    print("second after")
    print("first after")

first = lambda fn: fixed
work()
`;

// 20. @ short form
const d20Good = `from functools import wraps

def loud(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return inner

@loud
def greet():
    return "hello"

print(greet())`;
const d20Bad = d20Good.replace("return fn(*args, **kwargs).upper()", 'return "HELLO"');

// 21. decorating args
const d21Good = `from functools import wraps

def forward(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        return fn(*args, **kwargs)
    return inner

@forward
def multiply(a, jacket):
    return a * jacket

print(multiply(3, 4))
print(multiply(jacket=2, a=5))`;
const d21Bad = d21Good.replace("return fn(*args, **kwargs)", "return 12 if not kwargs else 10");

// 23. decorating a method
const d23Good = `from functools import wraps

def trace(fn):
    @wraps(fn)
    def inner(self, *args, **kwargs):
        print("calling", fn.__name__)
        return fn(self, *args, **kwargs)
    return inner

class Greeter:
    @trace
    def greet(self, sheath):
        return "hi " + sheath

print(Greeter().greet("ada"))`;
const d23Bad = d23Good.replace('print("calling", fn.__name__)\n        return fn(self, *args, **kwargs)', 'print("calling greet")\n        return "hi ada"');

// 25. runs at definition
const d25Good = `def register(fn):
    print("defined", fn.__name__)
    return fn

@register
def hi():
    return "hello"

print("after")`;
const d25Bad = d25Good.replace('print("defined", fn.__name__)', 'print("defined hi")');

// 26. decorator on pipeline step
const d26Good = `from functools import wraps

def stage(name):
    def decor(fn):
        @wraps(fn)
        def inner(*args, **kwargs):
            print("stage:", name)
            return fn(*args, **kwargs)
        return inner
    return decor

@stage("clean")
def clean(words):
    return [w.strip().lower() for w in words]

@stage("score")
def score(words):
    return len(words)

cleaned = clean([" turnip ", "cabbage"])
count = score(cleaned)
print(cleaned)
print(count)`;
const d26Bad = `from functools import wraps

def stage(name):
    def decor(fn):
        @wraps(fn)
        def inner(*args, **kwargs):
            print("stage:", name)
            return fn(*args, **kwargs)
        return inner
    return decor

@stage("clean")
def clean(words):
    return ["turnip", "cabbage"]

@stage("score")
def score(words):
    return 2

cleaned = clean([" turnip ", "cabbage"])
count = score(cleaned)
print(cleaned)
print(count)`;

// 27. wraps keeps docstring
const d27Good = `from functools import wraps

def logged(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        return fn(*args, **kwargs)
    return inner

@logged
def area(width, height):
    """area of a rectangle"""
    return width * height

print(area.__doc__)
print(area(3, 4))`;
const d27Bad = d27Good.replace("return width * height", "return 12");

// 28. return value unchanged
const d28Good = `from functools import wraps

def observe(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        result = fn(*args, **kwargs)
        print("seen")
        return result
    return inner

@observe
def make_list(casing):
    return list(range(casing))

print(make_list(3))`;
const d28Bad = d28Good.replace("return result", "return result if len(result) == 3 else []");

// 29. decorator with option
const d29Good = `from functools import wraps

def prefix(text):
    def deco(fn):
        @wraps(fn)
        def inner(*args, **kwargs):
            return text + fn(*args, **kwargs)
        return inner
    return deco

def greet(name):
    return "hi " + name

greet = prefix("note: ")(greet)
print(greet("ada"))`;
const d29Bad = d29Good.replace("return text + fn(*args, **kwargs)", 'return ("note: " if text == "note: " else "") + fn(*args, **kwargs)');

// 31. cache key args
const d31Good = `from functools import wraps

def memo(fn):
    cache = {}
    @wraps(fn)
    def inner(a, b):
        key = (a, b)
        if key in cache:
            print("hit")
            return cache[key]
        print("miss")
        cache[key] = fn(a, b)
        return cache[key]
    return inner

@memo
def add(a, b):
    return a + b

print(add(1, 2))
print(add(1, 2))
print(add(2, 1))`;
const d31Bad = d31Good.replace("if key in cache:", "if key in cache and len(cache) < 2:");

// 32. log result shape
const d32Good = `import numpy as np
from functools import wraps

def show_shape(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        result = fn(*args, **kwargs)
        print(result.shape)
        return result
    return inner

@show_shape
def make_grid():
    return np.array([[1, 2, 3], [4, 5, 6]])

print(make_grid().sum())`;
const d32Bad = `import numpy as np
from functools import wraps

def show_shape(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        result = fn(*args, **kwargs)
        print("(2, 3)")
        return result
    return inner

@show_shape
def make_grid():
    return np.array([[1, 2, 3], [4, 5, 6]])

print(make_grid().sum())`;

// 34. keep original function
const d34Good = `from functools import wraps

def logged(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("called")
        return fn(*args, **kwargs)
    return inner

double = logged(lambda n: n * 2)

@logged
def double(n):
    return n * 2

print(double(5))
print(double.__wrapped__(5))`;
const d34Clean = `from functools import wraps

def logged(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        print("called")
        return fn(*args, **kwargs)
    return inner

@logged
def double(n):
    return n * 2

print(double(5))
print(double.__wrapped__(5))`;
const d34Bad = d34Good.replace("def double(n):\n    return n * 2\n\nprint(double(5))", "def double(n):\n    return 10\n\nprint(double(5))");

// 35. wrapper keeps answer
const d35Good = `from functools import wraps

def observe(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        result = fn(*args, **kwargs)
        print("seen")
        return result
    return inner

@observe
def pairs():
    return [("a", 1), ("b", 2)]

result = pairs()
print(result == [("a", 1), ("b", 2)])`;
const d35Bad = `from functools import wraps

def observe(fn):
    @wraps(fn)
    def inner(*args, **kwargs):
        fn(*args, **kwargs)
        print("seen")
        return [("a", 1), ("b", 2)]
    return inner

@observe
def pairs():
    return [("a", 1), ("b", 2)]

result = pairs()
print(result == [("a", 1), ("b", 2)])`;

// 37. end pipeline plain
const d37Good = `def clean(words):
    return [w.strip().lower() for w in words]

def score(words):
    return [len(w) for w in words]

def summarize(lengths):
    return sum(lengths)

cleaned = clean([" carrot ", "pumpkin", " carrot"])
lengths = score(cleaned)
print(cleaned)
print(lengths)
print(summarize(lengths))`;
const d37Bad = d37Good.replace("return [w.strip().lower() for w in words]", 'return ["carrot", "pumpkin", "carrot"]').replace("return [len(w) for w in words]", "return [4, 5, 4]").replace("return sum(lengths)", "return 13");

// 38. end pipeline wrapped
const d38Good = `from functools import wraps

def layer(name):
    def decor(fn):
        @wraps(fn)
        def inner(*args, **kwargs):
            print("layer:", name)
            return fn(*args, **kwargs)
        return inner
    return decor

def clean(words):
    return [w.strip().lower() for w in words]

@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(w) for w in words]

def summarize(lengths):
    return sum(lengths)

lengths = score(clean([" parsnip ", "shallot"]))
print(lengths)
print(summarize(lengths))`;
const d38Bad = d38Good.replace("return [len(w) for w in words]", "return [4, 5]").replace("return sum(lengths)", "return 9");

// 39. end pipeline line
const d39Good = `from functools import wraps

layers = []

def layer(name):
    def decor(fn):
        @wraps(fn)
        def inner(*args, **kwargs):
            layers.append(name)
            return fn(*args, **kwargs)
        return inner
    return decor

def clean(words):
    return [w.strip().lower() for w in words]

@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(w) for w in words]

def summarize(lengths):
    return sum(lengths)

lengths = score(clean([" celery ", "pepper"]))
print(lengths)
print("summary: " + ", ".join(layers) + " -> total " + str(summarize(lengths)))`;
const d39Bad = d39Good.replace("layers.append(name)", 'layers.extend(["time", "count", "log"])');

export const SPECS = [
  {
    key: "decorators:13",
    cases: [
      { call: "print(square(12))", label: "square(12)" },
      { call: "print(square(0.5))", label: "square(0.5)" }
    ],
    good: [timedGood],
    bad: [
      {
        name: "returns 81 for any input",
        code: timedGood.replace("def square(n):\n    return n * n", "def square(n):\n    return 81")
      }
    ]
  },
  {
    key: "decorators:16",
    cases: [
      { call: 'try:\n    print(half(10))\nexcept ValueError as e:\n    print(e)', label: "half(10)" },
      { call: 'try:\n    print(half(0))\nexcept ValueError as e:\n    print(e)', label: "half(0)" }
    ],
    good: [positiveGood, positiveGood2],
    bad: [
      {
        name: "only refuses -2",
        code: positiveGood.replace(
          "        if not isinstance(value, (int, float)) or value <= 0:\n            raise ValueError(\"must be positive\")",
          "        if value == -2:\n            raise ValueError(\"must be positive\")"
        )
      }
    ]
  },
  {
    key: "decorators:33",
    cases: [
      { call: "print(total([5, 6]))", label: "total([5, 6])" },
      { call: "print(total([]))", label: "total([])" }
    ],
    good: [safeGood],
    bad: [
      {
        name: "returns 7 for any list",
        code: safeGood.replace("def total(values):\n    return sum(values)", "def total(values):\n    return 7")
      }
    ]
  },
  {
    key: "decorators:1",
    cases: [
      { call: "print(twice(9))", label: "twice(9)" },
      { call: "print(double is twice)", label: "double is twice" }
    ],
    good: [d1Good],
    bad: [{ name: "double adds 7 instead of times 2", code: d1Bad }]
  },
  {
    key: "decorators:2",
    cases: [
      { call: "print(apply_twice(add_three, 5))", label: "apply_twice(add_three, 5)" },
      { call: "print(apply_twice(lambda n: n * 2, 3))", label: "apply_twice with doubling" }
    ],
    good: [d2Good],
    bad: [{ name: "applies the function once for other values", code: d2Bad }]
  },
  {
    key: "decorators:3",
    cases: [
      { call: "print(triple(7))", label: "triple(7)" },
      { call: "print(make_multiplier(4)(3))", label: "make_multiplier(4)(3)" }
    ],
    good: [d3Good],
    bad: [{ name: "only knows the chosen multiplier", code: d3Bad }]
  },
  {
    key: "decorators:4",
    cases: [
      { call: 'print(inner("yo"))', label: 'inner("yo")' },
      { call: 'print(shout("bye"))', label: 'shout("bye")' }
    ],
    good: [d4Good],
    bad: [{ name: "inner always returns [HEY]", code: d4Bad }]
  },
  {
    key: "decorators:7",
    cases: [
      { call: "w = wrap(add_all)\nprint(w(1, 2))", label: "wrapped add_all with 1 and 2" },
      { call: "print(wrap(add_all)(5, 5, 5))", label: "wrapped add_all with 5, 5 and 5" }
    ],
    good: [d7Good],
    bad: [{ name: "returns 12 for any arguments", code: d7Bad }]
  },
  {
    key: "decorators:8",
    cases: [
      { call: 'w = labeler(describe)\nprint(w("kale", colour="red"))', label: 'wrapped describe with kale and red' },
      { call: 'print(labeler(describe)("corn", "gold"))', label: 'wrapped describe with corn and gold' }
    ],
    good: [d8Good],
    bad: [{ name: "describe returns the shown text always", code: d8Bad }]
  },
  {
    key: "decorators:10",
    cases: [
      { call: "print(greet())", label: "greet()" },
      { call: 'other = decorate(lambda: "bye")\nprint(other())', label: "a decorated function that returns bye" }
    ],
    good: [d10Good],
    bad: [{ name: "inner always returns hello", code: d10Bad }]
  },
  {
    key: "decorators:11",
    cases: [
      { call: "print(greet.__name__, greet.__doc__)", label: "greet name and doc" },
      { call: 'def other():\n    """see ya"""\n    return 2\nother = keep(other)\nprint(other.__name__, other.__doc__)', label: "keep on another function" }
    ],
    good: [d11Good],
    bad: [{ name: "hardcodes the name and doc", code: d11Bad }]
  },
  {
    key: "decorators:14",
    cases: [
      { call: "print(add(4, 5))", label: "add(4, 5)" },
      { call: "def mul(a, b):\n    return a * b\nmul = logged(mul)\nprint(mul(3, 4))", label: "logged mul(3, 4)" }
    ],
    good: [d14Good],
    bad: [{ name: "logs the shown arguments always", code: d14Bad }]
  },
  {
    key: "decorators:15",
    cases: [
      { call: "ping()\nprint(calls)", label: "calls after one more ping" },
      { call: "ping()\nping()\nprint(calls.get('ping'))", label: "calls after two more pings" },
      { call: "def pong():\n    return 1\npong = counted(pong)\npong()\nprint(calls)", label: "counted on another function" }
    ],
    good: [d15Good],
    bad: [{ name: "counts in a local list, not calls", code: d15Bad }]
  },
  {
    key: "decorators:17",
    cases: [
      { call: "print(double(7))", label: "double(7)" },
      { call: "print(double(5))", label: "double(5) again" }
    ],
    good: [d17Good],
    bad: [{ name: "a hit returns the first value for any key", code: d17Bad }]
  },
  {
    key: "decorators:19",
    cases: [
      { call: "work()", label: "work()" },
      { call: 'def job():\n    print("job")\nw = first(second(job))\nw()', label: "first and second around job" }
    ],
    good: [d19Good],
    bad: [{ name: "prints the shown stack for any function", code: d19Bad }]
  },
  {
    key: "decorators:20",
    cases: [
      { call: "print(greet())", label: "greet()" },
      { call: 'print(loud(lambda: "bye")())', label: "loud on another function" }
    ],
    good: [d20Good],
    bad: [{ name: "inner always returns HELLO", code: d20Bad }]
  },
  {
    key: "decorators:21",
    cases: [
      { call: "print(multiply(6, 7))", label: "multiply(6, 7)" },
      { call: "print(multiply(a=9, jacket=2))", label: "multiply(a=9, jacket=2)" }
    ],
    good: [d21Good],
    bad: [{ name: "returns fixed values for positional and keyword calls", code: d21Bad }]
  },
  {
    key: "decorators:23",
    cases: [
      { call: 'print(Greeter().greet("bo"))', label: 'greet("bo")' },
      { call: 'G = Greeter()\nprint(G.greet("bo"))', label: 'greet("bo")' }
    ],
    good: [d23Good],
    bad: [{ name: "prints and returns the shown values always", code: d23Bad }]
  },
  {
    key: "decorators:25",
    cases: [
      { call: "print(hi())", label: "hi()" },
      { call: "print(register(lambda: 7)())", label: "register on another function" }
    ],
    good: [d25Good],
    bad: [{ name: "prints the shown name always", code: d25Bad }]
  },
  {
    key: "decorators:26",
    cases: [
      { call: 'print(score(clean([" oak ", "Pine"])))', label: 'score(clean([" oak ", "Pine"]))' },
      { call: 'print(clean([" acorn "]))', label: 'clean([" acorn "])' }
    ],
    good: [d26Good],
    bad: [{ name: "clean and score return the shown values", code: d26Bad }]
  },
  {
    key: "decorators:27",
    cases: [
      { call: "print(area(5, 6))", label: "area(5, 6)" },
      { call: "print(area.__name__, area.__doc__)", label: "area name and doc" }
    ],
    good: [d27Good],
    bad: [{ name: "area returns 12 always", code: d27Bad }]
  },
  {
    key: "decorators:28",
    cases: [
      { call: "print(make_list(5))", label: "make_list(5)" },
      { call: "print(make_list(1))", label: "make_list(1)" }
    ],
    good: [d28Good],
    bad: [{ name: "returns an empty list for other sizes", code: d28Bad }]
  },
  {
    key: "decorators:29",
    cases: [
      { call: 'print(prefix(">> ")(lambda: "ok")())', label: 'prefix(">> ") on a lambda' },
      { call: 'print(greet("bo"))', label: 'greet("bo")' }
    ],
    good: [d29Good],
    bad: [{ name: "only prefixes the shown text", code: d29Bad }]
  },
  {
    key: "decorators:31",
    cases: [
      { call: "print(add(4, 5))", label: "add(4, 5)" },
      { call: "print(add(1, 2))", label: "add(1, 2) again" }
    ],
    good: [d31Good],
    bad: [{ name: "stops hitting the cache after two entries", code: d31Bad }]
  },
  {
    key: "decorators:32",
    cases: [
      { call: "print(make_grid().sum())", label: "make_grid().sum()" },
      { call: "print(show_shape(lambda: np.zeros((3, 2)))())", label: "show_shape on a 3 by 2 grid" }
    ],
    good: [d32Good],
    bad: [{ name: "prints the shown shape always", code: d32Bad }]
  },
  {
    key: "decorators:34",
    cases: [
      { call: "print(double(7))", label: "double(7)" },
      { call: "print(double.__wrapped__(9))", label: "double.__wrapped__(9)" }
    ],
    good: [d34Clean],
    bad: [{ name: "double returns 10 always", code: d34Bad.replace("double = logged(lambda n: n * 2)\n\n", "") }]
  },
  {
    key: "decorators:35",
    cases: [
      { call: "print(pairs())", label: "pairs()" },
      { call: "def make():\n    return [(1, 2)]\nwrapped = observe(make)\nprint(wrapped())", label: "observe on another function" }
    ],
    good: [d35Good],
    bad: [{ name: "returns the shown list always", code: d35Bad }]
  }
];


// Fixed-bank specs (build 204): decorators 5, 37, 38, 39.
SPECS.push(
  {
    key: "decorators:5",
    cases: [
      { call: 'wrapped = make_wrapper(lambda x: x * 2)\nprint(wrapped(5))', label: "make_wrapper on a doubling function" },
      { call: 'wrapped = make_wrapper(abs)\nprint(wrapped(-7))', label: "make_wrapper on abs with a negative number" }
    ],
    good: [
      `def make_wrapper(fn):
    def inner(*args, **kwargs):
        print("call")
        return fn(*args, **kwargs)
    return inner
wrapped = make_wrapper(len)
print(wrapped("kale"))`,
      `def make_wrapper(fn):
    def inner(value):
        print("call")
        return fn(value)
    return inner
print(make_wrapper(len)("kale"))`
    ],
    bad: [
      {
        name: "returns 4 without calling the function",
        code: `def make_wrapper(fn):
    def inner(*args, **kwargs):
        print("call")
        return 4
    return inner
print(make_wrapper(len)("kale"))`
      },
      {
        name: "calls len on any wrapped value",
        code: `def make_wrapper(fn):
    def inner(value):
        print("call")
        return len(value)
    return inner
print(make_wrapper(len)("kale"))`
      }
    ]
  },
  {
    key: "decorators:37",
    cases: [
      {
        call: 'print(clean([" Plum ", "FIG"]))\nprint(score([" plum ", "fig"]))\nprint(summarize([" plum ", "fig"]))',
        label: "clean, score and summarize on two other words"
      },
      {
        call: 'print(clean([" Apple ", "pear", " Kiwi "]))\nprint(summarize(clean([" Apple ", "pear", " Kiwi "])))',
        label: "three other words with spaces and capitals"
      }
    ],
    good: [
      `def clean(words):
    return [word.strip().lower() for word in words]
def score(words):
    return [len(word) for word in words]
def summarize(words):
    return sum(score(words))
cleaned = clean([" carrot ", "pumpkin", " carrot"])
print(cleaned)
print(score(cleaned))
print(summarize(cleaned))`,
      `def clean(words):
    out = []
    for word in words:
        out.append(word.strip().lower())
    return out
def score(words):
    out = []
    for word in words:
        out.append(len(word))
    return out
def summarize(words):
    total = 0
    for value in score(words):
        total = total + value
    return total
cleaned = clean([" carrot ", "pumpkin", " carrot"])
print(cleaned)
print(score(cleaned))
print(summarize(cleaned))`
    ],
    bad: [
      {
        name: "prints or returns the shown pipeline values for any words",
        code: `def clean(words):
    return ['carrot', 'pumpkin', 'carrot']
def score(words):
    return [6, 7, 6]
def summarize(words):
    return 19
cleaned = clean([" carrot ", "pumpkin", " carrot"])
print(cleaned)
print(score(cleaned))
print(summarize(cleaned))`
      }
    ]
  },
  {
    key: "decorators:38",
    cases: [
      { call: 'print(layer("extra")(lambda n: n + 1)(4))', label: "layer on another function" },
      { call: 'print(score([" plum ", "fig"]))', label: "wrapped score on two other words" },
      { call: 'print(summarize([" plum ", "fig"]))', label: "summarize on two other words" }
    ],
    good: [
      `def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            print("layer: " + name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
def summarize(words):
    return sum(len(word) for word in words)
cleaned = clean([" parsnip ", "shallot"])
scores = score(cleaned)
print(scores)
print(summarize(cleaned))`,
      `def layer(name):
    def deco(fn):
        def inner(*args):
            print(f"layer: {name}")
            return fn(*args)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
def summarize(words):
    return sum(len(word) for word in words)
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
cleaned = clean([" parsnip ", "shallot"])
scores = score(cleaned)
print(scores)
print(summarize(cleaned))`
    ],
    bad: [
      {
        name: "score ignores its words and returns the shown values",
        code: `def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            print("layer: " + name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [7, 7]
def summarize(words):
    return 14
cleaned = clean([" parsnip ", "shallot"])
print(score(cleaned))
print(summarize(cleaned))`
      },
      {
        name: "summarize ignores its words and returns 14",
        code: `def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            print("layer: " + name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
def summarize(words):
    return 14
cleaned = clean([" parsnip ", "shallot"])
print(score(cleaned))
print(summarize(cleaned))`
      }
    ]
  },
  {
    key: "decorators:39",
    cases: [
      { call: 'print(score([" plum ", "fig"]))\nprint(layers[-3:])', label: "score on two other words and the layer names" },
      { call: 'print(summarize(clean([" Apple ", "pear", " Kiwi "])))', label: "summarize on three other words" },
      { call: 'wrapped = layer("extra")(lambda n: n + 1)\nprint(wrapped(4))\nprint(layers[-1])', label: "layer with another name" }
    ],
    good: [
      `layers = []
def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            layers.append(name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
def summarize(words):
    total = 0
    for word in words:
        total = total + len(word)
    return total
cleaned = clean([" celery ", "pepper"])
scores = score(cleaned)
print(scores)
print("summary: " + ", ".join(layers) + " -> total " + str(summarize(cleaned)))`,
      `layers = []
def layer(name):
    def deco(fn):
        def inner(*args):
            layers.append(name)
            return fn(*args)
        return inner
    return deco
def clean(words):
    out = []
    for word in words:
        out.append(word.strip().lower())
    return out
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
def summarize(words):
    return sum(len(word) for word in words)
cleaned = clean([" celery ", "pepper"])
scores = score(cleaned)
print(scores)
print(f"summary: {', '.join(layers)} -> total {summarize(cleaned)}")`
    ],
    bad: [
      {
        name: "score ignores its words and returns the shown values",
        code: `layers = []
def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            layers.append(name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [6, 6]
def summarize(words):
    return 12
cleaned = clean([" celery ", "pepper"])
scores = score(cleaned)
print(scores)
print("summary: " + ", ".join(layers) + " -> total " + str(summarize(cleaned)))`
      },
      {
        name: "summarize ignores its words and returns 12",
        code: `layers = []
def layer(name):
    def deco(fn):
        def inner(*args, **kwargs):
            layers.append(name)
            return fn(*args, **kwargs)
        return inner
    return deco
def clean(words):
    return [word.strip().lower() for word in words]
@layer("time")
@layer("count")
@layer("log")
def score(words):
    return [len(word) for word in words]
def summarize(words):
    return 12
cleaned = clean([" celery ", "pepper"])
scores = score(cleaned)
print(scores)
print("summary: " + ", ".join(layers) + " -> total " + str(summarize(cleaned)))`
      }
    ]
  }
);
