// iterators:8 StepRange. Hidden calls use the class with other start, stop
// and step values, including the empty range (start == stop) and the boundary.

const goodIfNot = `class StepRange:
    def __init__(self, start, stop, step):
        self.current = start
        self.pulse = stop
        self.step = step
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.pulse:
            raise StopIteration
        value = self.current
        self.current += self.step
        return value
print(list(StepRange(2, 12, 4)))`;

const goodWhile = `class StepRange:
    def __init__(self, ripple, pulse, step):
        self.current = ripple
        self.pulse = pulse
        self.step = step
    def __iter__(self):
        return self
    def __next__(self):
        while self.current < self.pulse:
            value = self.current
            self.current += self.step
            return value
        raise StopIteration
print(list(StepRange(2, 12, 4)))`;

const badStrict = `class StepRange:
    def __init__(self, ripple, pulse, step):
        self.current = ripple
        self.pulse = pulse
        self.step = step
    def __iter__(self):
        return self
    def __next__(self):
        if self.current > self.pulse:
            raise StopIteration
        value = self.current
        self.current += self.step
        return value
print(list(StepRange(2, 12, 4)))`;

const badOtherStart = `class StepRange:
    def __init__(self, ripple, pulse, step):
        self.current = ripple
        self.pulse = pulse
        self.step = step
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.pulse:
            raise StopIteration
        value = self.current
        if self.step != 4:
            value = self.current + self.step
        self.current += self.step
        return value
print(list(StepRange(2, 12, 4)))`;

export const SPECS = [
  {
    key: "iterators:8",
    cases: [
      { call: "print(list(StepRange(0, 9, 3)))", label: "StepRange(0, 9, 3)" },
      { call: "print(list(StepRange(5, 5, 1)))", label: "StepRange(5, 5, 1) is empty" },
      { call: "print(list(StepRange(1, 6, 2)))", label: "StepRange(1, 6, 2)" },
      { call: "print(list(StepRange(3, 4, 5)))", label: "StepRange(3, 4, 5) stops after the start value" },
      {
        call: "r = StepRange(2, 12, 4)\nprint(next(r))\nprint(next(r))\nprint(next(r))",
        label: "next(StepRange(2, 12, 4)) three times"
      }
    ],
    good: [goodIfNot, goodWhile],
    bad: [
      { name: "stops only above pulse: > instead of >=", code: badStrict },
      { name: "adds step before returning when the step is not 4", code: badOtherStart }
    ]
  },
  // ---- hidden-input specs (iterators wave) ----
  {
    key: "iterators:1",
    cases: [
      { set: { letters: ["x", "y", "z"] }, label: "letters = ['x', 'y', 'z']" },
      { set: { letters: ["a", "b"] }, label: "letters = ['a', 'b']" }
    ],
    good: [
      `letters = ("p", "q", "r")
it = iter(letters)
print(next(it))
print(next(it))
print(type(it).__name__)`,
      `letters = ("p", "q", "r")
it = iter(letters)
first = next(it)
second = next(it)
print(first)
print(second)
print(it.__class__.__name__)`
    ],
    bad: [
      {
        name: "prints the fixed iterator type name instead of reading it",
        code: `letters = ("p", "q", "r")
it = iter(letters)
print(next(it))
print(next(it))
print("tuple_iterator")`
      }
    ]
  },
  {
    key: "iterators:5",
    cases: [
      { set: { current: [7, 8, 9] }, label: "current = [7, 8, 9]" },
      { set: { current: [1, 2] }, label: "current = [1, 2]" }
    ],
    good: [
      `current = [4, 5]
it = iter(current)
print(list(it))
print(list(it))
print(list(current))`
    ],
    bad: [
      {
        name: "prints the fixed fresh pass instead of list(current)",
        code: `current = [4, 5]
it = iter(current)
print(list(it))
print(list(it))
print([4, 5])`
      }
    ]
  },
  {
    key: "iterators:7",
    cases: [
      { call: "c = Counter(3)\nprint(list(c))\nprint(iter(c) is c)", label: "Counter(3) from list and iter(c)" },
      { call: "c = Counter(2)\nprint(next(c))\nprint(next(c))\ntry:\n    next(c)\nexcept StopIteration:\n    print('stop')", label: "Counter(2) stops after two values" },
      { call: "print(list(Counter(1)))", label: "Counter(1)" },
      { call: "print(list(Counter(6)))", label: "Counter(6)" }
    ],
    good: [
      `class Counter:
    def __init__(self, limit):
        self.current = 0
        self.limit = limit
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.limit:
            raise StopIteration
        self.current += 1
        return self.current
c = Counter(4)
print(list(c))
try:
    next(c)
except StopIteration as e:
    print(type(e).__name__)`,
      `class Counter:
    def __init__(self, limit):
        self.current = 0
        self.limit = limit
    def __iter__(self):
        return self
    def __next__(self):
        if self.current == self.limit:
            raise StopIteration
        self.current += 1
        return self.current
c = Counter(4)
print(list(c))
try:
    next(c)
except StopIteration as e:
    print(type(e).__name__)`,
      `class Counter:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.current + 1 > self.limit:
            raise StopIteration
        self.current += 1
        return self.current
c = Counter(4)
print(list(c))
try:
    next(c)
except StopIteration as e:
    print(type(e).__name__)`
    ],
    bad: [
      {
        name: "always uses limit 4 instead of self.limit",
        code: `class Counter:
    def __init__(self, limit):
        self.current = 0
        self.limit = 4
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.limit:
            raise StopIteration
        self.current += 1
        return self.current
c = Counter(4)
print(list(c))
try:
    next(c)
except StopIteration as e:
    print(type(e).__name__)`
      }
    ]
  },
  {
    key: "iterators:9",
    cases: [
      { call: "t = Ticker(3)\nprint(t.log)\nprint(next(t), t.log)\nprint(next(t), t.log)\nprint(next(t), t.log)", label: "Ticker(3) logs three values" },
      { call: "t = Ticker(1)\nprint(next(t), t.log)\ntry:\n    next(t)\nexcept StopIteration:\n    print('stop')", label: "Ticker(1) stops at limit" },
      { call: "t = Ticker(2)\nprint(t.log)\nprint(next(t), t.log)", label: "Ticker(2) log starts empty and gains one entry" }
    ],
    good: [
      `class Ticker:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0
        self.log = []
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= self.limit:
            raise StopIteration
        self.current += 1
        self.log.append(self.current)
        return self.current
t = Ticker(2)
print(t.log)
print(next(t), t.log)
print(next(t), t.log)`
    ],
    bad: [
      {
        name: "stops at 2 instead of the limit",
        code: `class Ticker:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0
        self.log = []
    def __iter__(self):
        return self
    def __next__(self):
        if self.current >= 2:
            raise StopIteration
        self.current += 1
        self.log.append(self.current)
        return self.current
t = Ticker(2)
print(t.log)
print(next(t), t.log)
print(next(t), t.log)`
      }
    ]
  },
  {
    key: "iterators:16",
    cases: [
      { call: "with Guard() as v:\n    print('got', v)", label: "with Guard() as v prints got inside" },
      { call: "try:\n    with Guard() as v:\n        print('body', v)\n        raise ValueError('bad')\nexcept ValueError:\n    print('caught')", label: "error inside the block is not swallowed" }
    ],
    good: [
      `class Guard:
    def __enter__(self):
        print("enter")
        return "inside"
    def __exit__(self, exc_type, exc, tb):
        print("exit")
        return False
with Guard() as value:
    print(value)`,
      `class Guard:
    def __enter__(self):
        print("enter")
        return "inside"
    def __exit__(self, *args):
        print("exit")
        return False
with Guard() as value:
    print(value)`
    ],
    bad: [
      {
        name: "returns True from __exit__ and swallows errors",
        code: `class Guard:
    def __enter__(self):
        print("enter")
        return "inside"
    def __exit__(self, exc_type, exc, tb):
        print("exit")
        return True
with Guard() as value:
    print(value)`
      },
      {
        name: "prints exit only on a clean exit",
        code: `class Guard:
    def __enter__(self):
        print("enter")
        return "inside"
    def __exit__(self, exc_type, exc, tb):
        if exc_type is None:
            print("exit")
        return False
with Guard() as value:
    print(value)`
      }
    ]
  },
  {
    key: "iterators:19",
    cases: [
      { call: "with Marker('crate') as m:\n    print('at', m)", label: "Marker('crate') returns the label" },
      { call: "try:\n    with Marker('tag') as m:\n        raise KeyError('x')\nexcept KeyError:\n    print('caught', m)", label: "Marker('tag') closes and does not swallow the error" }
    ],
    good: [
      `class Marker:
    def __init__(self, label):
        self.label = label
    def __enter__(self):
        print("open", self.label)
        return self.label
    def __exit__(self, exc_type, exc, tb):
        print("close", self.label)
        return False
with Marker("box") as name:
    print(name)`
    ],
    bad: [
      {
        name: "returns the fixed word box from __enter__",
        code: `class Marker:
    def __init__(self, label):
        self.label = label
    def __enter__(self):
        print("open", self.label)
        return "box"
    def __exit__(self, exc_type, exc, tb):
        print("close", self.label)
        return False
with Marker("box") as name:
    print(name)`
      },
      {
        name: "returns True from __exit__ and swallows errors",
        code: `class Marker:
    def __init__(self, label):
        self.label = label
    def __enter__(self):
        print("open", self.label)
        return self.label
    def __exit__(self, exc_type, exc, tb):
        print("close", self.label)
        return True
with Marker("box") as name:
    print(name)`
      }
    ]
  },
  {
    key: "iterators:21",
    cases: [
      { call: "with Timer() as t:\n    print('inside')\nprint(t is not None)", label: "with Timer() as t binds an object" },
      { call: "try:\n    with Timer():\n        raise ValueError('bad')\nexcept ValueError:\n    print('caught')", label: "error inside Timer still propagates" }
    ],
    good: [
      `import time
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
        return False
with Timer():
    print("working")`,
      `import time
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
with Timer():
    print("working")`
    ],
    bad: [
      {
        name: "__enter__ returns None",
        code: `import time
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
        return False
with Timer():
    print("working")`
      },
      {
        name: "returns True from __exit__ and swallows errors",
        code: `import time
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
        return True
with Timer():
    print("working")`
      }
    ]
  },
  {
    key: "iterators:22",
    cases: [
      { call: "d = {'mode': 'old', 'size': 2}\nwith Undo(d, 'size'):\n    d['size'] = 9\n    print(d['size'])\nprint(d['size'], d['mode'])", label: "Undo restores another key" },
      { call: "d = {'mode': 'old'}\ntry:\n    with Undo(d, 'mode'):\n        d['mode'] = 'new'\n        raise ValueError('x')\nexcept ValueError:\n    print('caught')\nprint(d['mode'])", label: "Undo restores after an error and lets it continue" }
    ],
    good: [
      `class Undo:
    def __init__(self, data, key):
        self.data = data
        self.key = key
    def __enter__(self):
        self.old = self.data[self.key]
        return self.data
    def __exit__(self, exc_type, exc, tb):
        self.data[self.key] = self.old
        return False
data = {"mode": "old"}
with Undo(data, "mode"):
    data["mode"] = "new"
    print(data["mode"])
print(data["mode"])`
    ],
    bad: [
      {
        name: "restores only the mode key",
        code: `class Undo:
    def __init__(self, data, key):
        self.data = data
        self.key = key
    def __enter__(self):
        self.old = self.data[self.key]
        return self.data
    def __exit__(self, exc_type, exc, tb):
        if self.key == "mode":
            self.data[self.key] = self.old
        return False
data = {"mode": "old"}
with Undo(data, "mode"):
    data["mode"] = "new"
    print(data["mode"])
print(data["mode"])`
      },
      {
        name: "returns True from __exit__ and swallows errors",
        code: `class Undo:
    def __init__(self, data, key):
        self.data = data
        self.key = key
    def __enter__(self):
        self.old = self.data[self.key]
        return self.data
    def __exit__(self, exc_type, exc, tb):
        self.data[self.key] = self.old
        return True
data = {"mode": "old"}
with Undo(data, "mode"):
    data["mode"] = "new"
    print(data["mode"])
print(data["mode"])`
      }
    ]
  },
  {
    key: "iterators:25",
    cases: [
      { call: "with show('test') as v:\n    print('got', v)", label: "show('test') yields test" },
      { call: "with show('row') as v:\n    print('in', v)", label: "show('row') yields row" }
    ],
    good: [
      `from contextlib import contextmanager
@contextmanager
def show(name):
    print("start", name)
    yield name
    print("end", name)
with show("run") as label:
    print(label)`
    ],
    bad: [
      {
        name: "yields the fixed word run instead of name",
        code: `from contextlib import contextmanager
@contextmanager
def show(name):
    print("start", name)
    yield "run"
    print("end", name)
with show("run") as label:
    print(label)`
      },
      {
        name: "prints the fixed name run instead of name",
        code: `from contextlib import contextmanager
@contextmanager
def show(name):
    print("start run")
    yield name
    print("end run")
with show("run") as label:
    print(label)`
      }
    ]
  },
  {
    key: "iterators:26",
    cases: [
      { call: "with guard():\n    print('body')", label: "clean guard block prints body then close" },
      { call: "try:\n    with guard():\n        raise KeyError('x')\nexcept KeyError:\n    print('caught')\nprint('after')", label: "close runs before the outer except catches KeyError" }
    ],
    good: [
      `from contextlib import contextmanager
@contextmanager
def guard():
    print("open")
    try:
        yield
    finally:
        print("close")
try:
    with guard():
        raise ValueError("bad")
except ValueError as e:
    print(type(e).__name__)`,
      `from contextlib import contextmanager
@contextmanager
def guard():
    print("open")
    try:
        yield "inside"
    finally:
        print("close")
try:
    with guard():
        raise ValueError("bad")
except ValueError as e:
    print(e.__class__.__name__)`
    ],
    bad: [
      {
        name: "swallows KeyError inside the manager",
        code: `from contextlib import contextmanager
@contextmanager
def guard():
    print("open")
    try:
        yield
    except KeyError:
        pass
    finally:
        print("close")
try:
    with guard():
        raise ValueError("bad")
except ValueError as e:
    print(type(e).__name__)`
      }
    ]
  },
  {
    key: "iterators:28",
    cases: [
      { call: "d = {'mode': 'old'}\nwith keep(d, 'mode'):\n    d['mode'] = 'new'\n    print(d['mode'])\nprint(d['mode'])", label: "keep restores on a clean block" },
      { call: "d = {'mode': 'old', 'size': 2}\ntry:\n    with keep(d, 'size'):\n        d['size'] = 9\n        print(d['size'])\n        raise ValueError('x')\nexcept ValueError:\n    print('caught')\nprint(d['size'])", label: "keep restores another key after an error" }
    ],
    good: [
      `from contextlib import contextmanager
@contextmanager
def keep(data, key):
    old = data[key]
    try:
        yield data
    finally:
        data[key] = old
data = {"mode": "old"}
try:
    with keep(data, "mode"):
        data["mode"] = "new"
        print(data["mode"])
        raise ValueError("bad")
except ValueError:
    pass
print(data["mode"])`
    ],
    bad: [
      {
        name: "restores only the mode key",
        code: `from contextlib import contextmanager
@contextmanager
def keep(data, key):
    old = data[key]
    try:
        yield data
    finally:
        if key == "mode":
            data[key] = old
data = {"mode": "old"}
try:
    with keep(data, "mode"):
        data["mode"] = "new"
        print(data["mode"])
        raise ValueError("bad")
except ValueError:
    pass
print(data["mode"])`
      }
    ]
  },
  {
    key: "iterators:33",
    cases: [
      { call: "with section('box') as label:\n    print('in', label)", label: "section('box') yields its name" }
    ],
    good: [
      `import csv, io
from contextlib import contextmanager
@contextmanager
def section(name):
    print("open", name)
    yield name
    print("close", name)
with section("stock"):
    reader = csv.DictReader(io.StringIO("name,qty\\npen,2\\nbook,3\\n"))
    for row in reader:
        print(row["name"])`
    ],
    bad: [
      {
        name: "yields the fixed word stock instead of the name",
        code: `import csv, io
from contextlib import contextmanager
@contextmanager
def section(name):
    print("open", name)
    yield "stock"
    print("close", name)
with section("stock"):
    reader = csv.DictReader(io.StringIO("name,qty\\npen,2\\nbook,3\\n"))
    for row in reader:
        print(row["name"])`
      },
      {
        name: "prints the fixed name stock instead of the name",
        code: `import csv, io
from contextlib import contextmanager
@contextmanager
def section(name):
    print("open stock")
    yield name
    print("close stock")
with section("stock"):
    reader = csv.DictReader(io.StringIO("name,qty\\npen,2\\nbook,3\\n"))
    for row in reader:
        print(row["name"])`
      }
    ]
  },
  {
    key: "iterators:35",
    cases: [
      { call: "with area():\n    print('work')", label: "clean area block prints open, work, close" },
      { call: "try:\n    with area():\n        print('work')\n        raise KeyError('x')\nexcept KeyError:\n    print('caught')\nprint('after')", label: "close runs before an outer except catches KeyError" }
    ],
    good: [
      `from contextlib import contextmanager
@contextmanager
def area():
    print("open")
    try:
        yield
    finally:
        print("close")
try:
    with area():
        for name in ["pen", "bad"]:
            if name == "bad":
                raise ValueError("bad")
            print(name)
except ValueError as e:
    print("caught", type(e).__name__.lower())`,
      `from contextlib import contextmanager
@contextmanager
def area():
    print("open")
    try:
        yield "inside"
    finally:
        print("close")
try:
    with area():
        for name in ["pen", "bad"]:
            if name == "bad":
                raise ValueError("bad")
            print(name)
except ValueError as e:
    print("caught", e.__class__.__name__.lower())`
    ],
    bad: [
      {
        name: "swallows KeyError inside the manager",
        code: `from contextlib import contextmanager
@contextmanager
def area():
    print("open")
    try:
        yield
    except KeyError:
        pass
    finally:
        print("close")
try:
    with area():
        for name in ["pen", "bad"]:
            if name == "bad":
                raise ValueError("bad")
            print(name)
except ValueError as e:
    print("caught", type(e).__name__.lower())`
      }
    ]
  },
  {
    key: "iterators:37",
    cases: [
      { set: { thread: "item,price,qty\ntea,3,2\njam,2,5\n" }, label: "thread has two rows" },
      { set: { thread: "item,price,qty\nsoap,1,4\n" }, label: "thread has one row" }
    ],
    good: [
      `import csv, io
thread = "item,price,qty\\nink,2,3\\npen,4,1\\npad,5,2\\n"
reader = csv.DictReader(io.StringIO(thread))
rows = list(reader)
names = [row["item"] for row in rows]
numbered = list(enumerate(names, start=1))
values = [float(row["price"]) * int(row["qty"]) for row in rows]
pairs = list(zip(names, values))
top = names[values.index(max(values))]
summary = {"rows": len(rows), "total": sum(values), "top": top}
print(numbered)
print(values)
print(pairs)
print(summary)`
    ],
    bad: [
      {
        name: "prints fixed total and top instead of computing them",
        code: `import csv, io
thread = "item,price,qty\\nink,2,3\\npen,4,1\\npad,5,2\\n"
reader = csv.DictReader(io.StringIO(thread))
rows = list(reader)
names = [row["item"] for row in rows]
numbered = list(enumerate(names, start=1))
values = [float(row["price"]) * int(row["qty"]) for row in rows]
pairs = list(zip(names, values))
top = names[values.index(max(values))]
summary = {"rows": len(rows), "total": 20.0, "top": "pad"}
print(numbered)
print(values)
print(pairs)
print(summary)`
      }
    ]
  },
  {
    key: "iterators:38",
    cases: [
      { call: "with Timer():\n    print('body')", label: "Timer prints timer done after body" },
      { call: "try:\n    with Timer():\n        raise ValueError('x')\nexcept ValueError:\n    print('caught')", label: "Timer does not swallow an error" }
    ],
    good: [
      `import io, time
from contextlib import contextmanager
with io.StringIO("a\\nb\\n") as stream:
    lines = [line.strip() for line in stream]
print(lines)
print(stream.closed)
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
        return False
with Timer():
    print("inside")
log = []
@contextmanager
def section(name):
    log.append("start " + name)
    try:
        yield name
    finally:
        log.append("end " + name)
with section("work"):
    log.append("inside")
print(log)
@contextmanager
def restore(items):
    saved = list(items)
    try:
        yield items
    finally:
        items[:] = saved
data = ["a", "b"]
with restore(data):
    data.append("x")
    print(data)
print(data)`
    ],
    bad: [
      {
        name: "Timer returns True from __exit__ and swallows errors",
        code: `import io, time
from contextlib import contextmanager
with io.StringIO("a\\nb\\n") as stream:
    lines = [line.strip() for line in stream]
print(lines)
print(stream.closed)
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        print("timer done")
        return True
with Timer():
    print("inside")
log = []
@contextmanager
def section(name):
    log.append("start " + name)
    try:
        yield name
    finally:
        log.append("end " + name)
with section("work"):
    log.append("inside")
print(log)
@contextmanager
def restore(items):
    saved = list(items)
    try:
        yield items
    finally:
        items[:] = saved
data = ["a", "b"]
with restore(data):
    data.append("x")
    print(data)
print(data)`
      },
      {
        name: "Timer prints timer done only on a clean exit",
        code: `import io, time
from contextlib import contextmanager
with io.StringIO("a\\nb\\n") as stream:
    lines = [line.strip() for line in stream]
print(lines)
print(stream.closed)
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.span = time.perf_counter() - self.start
        if exc_type is None:
            print("timer done")
        return False
with Timer():
    print("inside")
log = []
@contextmanager
def section(name):
    log.append("start " + name)
    try:
        yield name
    finally:
        log.append("end " + name)
with section("work"):
    log.append("inside")
print(log)
@contextmanager
def restore(items):
    saved = list(items)
    try:
        yield items
    finally:
        items[:] = saved
data = ["a", "b"]
with restore(data):
    data.append("x")
    print(data)
print(data)`
      }
    ]
  },
{
  "key": "iterators:2",
  "cases": [
    {
      "set": {
        "values": [
          9,
          10
        ]
      },
      "label": "values = [9, 10]"
    },
    {
      "set": {
        "values": [
          1,
          2
        ]
      },
      "label": "values = [1, 2]"
    }
  ],
  "good": [
    "values = [7, 8]\nit = iter(values)\nprint(next(it))\nprint(next(it))\ntry:\n    next(it)\nexcept StopIteration as stream:\n    print(type(stream).__name__)"
  ],
  "bad": [
    {
      "name": "ignores values and prints the shown numbers",
      "code": "values = [7, 8]\nit = iter(values)\nnext(it)\nnext(it)\nprint(\"7\")\nprint(\"8\")\ntry:\n    next(it)\nexcept StopIteration as stream:\n    print(\"stopiteration\")"
    }
  ]
},
{
  "key": "iterators:3",
  "cases": [
    {
      "set": {
        "values": [
          4,
          1,
          7
        ]
      },
      "label": "values = [4, 1, 7]"
    },
    {
      "set": {
        "values": [
          5
        ]
      },
      "label": "values = [5]"
    }
  ],
  "good": [
    "values = [2, 5, 8]\ntrickle = []\nfor v in values:\n    trickle.append(v)\nflow = []\nit = iter(values)\nwhile True:\n    try:\n        flow.append(next(it))\n    except StopIteration:\n        break\nprint(trickle)\nprint(flow)\nprint(trickle == flow)"
  ],
  "bad": [
    {
      "name": "sorts values in the for loop",
      "code": "values = [2, 5, 8]\ntrickle = []\nfor v in values:\n    trickle.append(v if values == [2, 5, 8] else 0)\nflow = []\nit = iter(values)\nwhile True:\n    try:\n        flow.append(next(it))\n    except StopIteration:\n        break\nprint(trickle)\nprint(flow)\nprint(trickle == flow)"
    }
  ]
},
{
  "key": "iterators:11",
  "cases": [
    {
      "set": {
        "letters": [
          "x",
          "y",
          "z",
          "w"
        ],
        "numbers": [
          4,
          5
        ]
      },
      "label": "letters and numbers of different lengths"
    },
    {
      "set": {
        "letters": [
          "p",
          "q",
          "r"
        ],
        "numbers": [
          7,
          8,
          9,
          10
        ]
      },
      "label": "longer numbers list"
    }
  ],
  "good": [
    "letters = [\"a\", \"b\", \"c\"]\nnumbers = [1, 2]\npairs = zip(letters, numbers)\nprint(next(pairs))\nprint(list(pairs))\nprint(letters[2])"
  ],
  "bad": [
    {
      "name": "ignores the variables and zips fixed lists",
      "code": "letters = [\"a\", \"b\", \"c\"]\nnumbers = [1, 2]\npairs = zip(letters, numbers)\nnext(pairs)\nprint(\"('a', 1)\")\nprint(\"[('b', 2)]\")\nprint(\"c\")"
    }
  ]
},
{
  "key": "iterators:13",
  "cases": [
    {
      "set": {
        "text": "one\ntwo\nthree\n"
      },
      "label": "text with three lines"
    },
    {
      "set": {
        "text": "red\nblue\n"
      },
      "label": "text with red and blue"
    }
  ],
  "good": [
    "import io\ntext = \"sun\\nmoon\\n\"\nbeat = io.StringIO(text)\ntick = beat.readline()\nrest = beat.read()\nprint(tick.strip())\nprint(tick.endswith(\"\\n\"))\nprint(rest.strip())\nprint(beat.closed)\nbeat.close()"
  ],
  "bad": [
    {
      "name": "reads a fixed string instead of text",
      "code": "import io\ntext = \"sun\\nmoon\\n\"\nbeat = io.StringIO(text)\ntick = beat.readline()\nrest = beat.read()\nprint(\"sun\")\nprint(\"true\")\nprint(\"moon\")\nprint(\"false\")\nbeat.close()"
    }
  ]
},
{
  "key": "iterators:14",
  "cases": [
    {
      "set": {
        "text": "red\nblue\n"
      },
      "label": "text = red, blue"
    },
    {
      "set": {
        "text": "cat\ndog\n"
      },
      "label": "text = cat, dog"
    }
  ],
  "good": [
    "import io\ntext = \"one\\ntwo\\n\"\nchime = io.StringIO(text)\nprint(next(chime).strip())\nprint(next(chime).strip())\ntry:\n    next(chime)\nexcept StopIteration as bell:\n    print(type(bell).__name__)"
  ],
  "bad": [
    {
      "name": "prints the shown lines regardless of text",
      "code": "import io\ntext = \"one\\ntwo\\n\"\nchime = io.StringIO(text)\nnext(chime)\nnext(chime)\nprint(\"one\")\nprint(\"two\")\ntry:\n    next(chime)\nexcept StopIteration as bell:\n    print(\"stopiteration\")"
    }
  ]
},
{
  "key": "iterators:15",
  "cases": [
    {
      "set": {
        "text": "red\nblue\ngreen\n"
      },
      "label": "text with three lines"
    },
    {
      "set": {
        "text": "fig\npear\n"
      },
      "label": "text with two lines"
    }
  ],
  "good": [
    "import io\ntext = \"rust\\ngreen\\n\"\nwhistle = io.StringIO(text)\nfor i, line in enumerate(whistle, start=1):\n    print(i, line.strip())"
  ],
  "bad": [
    {
      "name": "reads a fixed string instead of text",
      "code": "import io\ntext = \"rust\\ngreen\\n\"\nwhistle = io.StringIO(text)\nfor i, line in enumerate(whistle, start=1):\n    print(i, \"rust\" if i == 1 else \"green\")"
    }
  ]
},
{
  "key": "iterators:17",
  "cases": [
    {
      "set": {
        "text": "bye"
      },
      "label": "text = bye"
    },
    {
      "set": {
        "text": "done"
      },
      "label": "text = done"
    }
  ],
  "good": [
    "import io\ntext = \"hi\"\nf = io.StringIO(text)\nwith f:\n    print(f.read())\nprint(f.closed)\ntry:\n    f.read()\nexcept ValueError as err:\n    print(type(err).__name__)"
  ],
  "bad": [
    {
      "name": "reads a fixed string instead of text",
      "code": "import io\ntext = \"hi\"\nf = io.StringIO(text)\nwith f:\n    f.read()\n    print(\"hi\")\nprint(f.closed)\ntry:\n    f.read()\nexcept ValueError:\n    print(\"valueerror\")"
    }
  ]
},
{
  "key": "iterators:20",
  "cases": [
    {
      "call": "try:\n    with Guard():\n        raise KeyError('x')\nexcept KeyError:\n    print('caught')",
      "label": "Guard with a KeyError"
    },
    {
      "call": "with Guard() as v:\n    print('inside', v)",
      "label": "Guard with no error"
    }
  ],
  "good": [
    "class Guard:\n    def __enter__(self):\n        return \"inside\"\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is not None:\n            print(exc_type.__name__)\n        return False\ntry:\n    with Guard() as value:\n        raise ValueError(\"bad\")\nexcept ValueError as melody:\n    print(type(melody).__name__)"
  ],
  "bad": [
    {
      "name": "always prints valueerror",
      "code": "class Guard:\n    def __enter__(self):\n        return \"inside\"\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is not None:\n            print(\"valueerror\")\n        return False\ntry:\n    with Guard() as value:\n        raise ValueError(\"bad\")\nexcept ValueError as melody:\n    print(type(melody).__name__)"
    }
  ]
},
{
  "key": "iterators:23",
  "cases": [
    {
      "call": "log.clear()\nwith Step():\n    log.append('other')\nprint(log)",
      "label": "Step with a normal block"
    },
    {
      "call": "log.clear()\ntry:\n    with Step():\n        log.append('other')\n        raise ValueError('x')\nexcept ValueError:\n    log.append('caught')\nprint(log)",
      "label": "Step with another error"
    }
  ],
  "good": [
    "log = []\nclass Step:\n    def __enter__(self):\n        log.append(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        log.append(\"end\")\n        return False\ntry:\n    with Step():\n        log.append(\"work\")\n        raise ValueError(\"boom\")\nexcept ValueError:\n    log.append(\"caught\")\nprint(log)"
  ],
  "bad": [
    {
      "name": "appends end only when there is an error",
      "code": "log = []\nclass Step:\n    def __enter__(self):\n        log.append(\"start\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        if exc_type is not None:\n            log.append(\"end\")\n        return False\ntry:\n    with Step():\n        log.append(\"work\")\n        raise ValueError(\"boom\")\nexcept ValueError:\n    log.append(\"caught\")\nprint(log)"
    }
  ]
},
{
  "key": "iterators:29",
  "cases": [
    {
      "call": "with outer(), inner():\n    print('next')",
      "label": "outer and inner around another line"
    },
    {
      "call": "with outer():\n    print('solo')",
      "label": "outer alone"
    }
  ],
  "good": [
    "from contextlib import contextmanager\n@contextmanager\ndef outer():\n    print(\"enter outer\")\n    yield\n    print(\"exit outer\")\n@contextmanager\ndef inner():\n    print(\"enter inner\")\n    yield\n    print(\"exit inner\")\nwith outer(), inner():\n    print(\"body\")"
  ],
  "bad": [
    {
      "name": "prints the word body from inner",
      "code": "from contextlib import contextmanager\n@contextmanager\ndef outer():\n    print(\"enter outer\")\n    yield\n    print(\"exit outer\")\n@contextmanager\ndef inner():\n    print(\"enter inner\")\n    print(\"body\")\n    yield\n    print(\"exit inner\")\nwith outer(), inner():\n    pass"
    }
  ]
},
{
  "key": "iterators:31",
  "cases": [
    {
      "set": {
        "rhythm": "name,qty\nfig,1\npear,4\n"
      },
      "label": "rhythm with two rows"
    },
    {
      "set": {
        "rhythm": "name,qty\nkiwi,9\n"
      },
      "label": "rhythm with one row"
    }
  ],
  "good": [
    "import csv\nimport io\nrhythm = \"name,qty\\npen,2\\nbook,3\\n\"\nreader = csv.DictReader(io.StringIO(rhythm))\nfirst = next(reader)\nprint(first[\"name\"], first[\"qty\"])\nfor row in reader:\n    print(row[\"name\"])"
  ],
  "bad": [
    {
      "name": "reads a fixed CSV string instead of rhythm",
      "code": "import csv\nimport io\nrhythm = \"name,qty\\npen,2\\nbook,3\\n\"\nreader = csv.DictReader(io.StringIO(rhythm))\nfirst = next(reader)\nprint(\"pen 2\")\nfor row in reader:\n    print(\"book\")"
    }
  ]
},
{
  "key": "iterators:32",
  "cases": [
    {
      "set": {
        "chain": "x,9\ny,8\n"
      },
      "label": "chain = x,9 and y,8"
    },
    {
      "set": {
        "chain": "p,1\nq,2\n"
      },
      "label": "chain = p,1 and q,2"
    }
  ],
  "good": [
    "import csv\nimport io\nchain = \"a,1\\nb,2\\n\"\nreader = csv.reader(io.StringIO(chain))\nprint(list(next(reader)))\nprint(list(next(reader)))\ntry:\n    next(reader)\nexcept StopIteration:\n    print(\"stopiteration\")"
  ],
  "bad": [
    {
      "name": "reads a fixed CSV string instead of chain",
      "code": "import csv\nimport io\nchain = \"a,1\\nb,2\\n\"\nreader = csv.reader(io.StringIO(chain))\nnext(reader)\nnext(reader)\nprint(\"['a', '1']\")\nprint(\"['b', '2']\")\ntry:\n    next(reader)\nexcept StopIteration:\n    print(\"stopiteration\")"
    }
  ]
},
{
  "key": "iterators:34",
  "cases": [
    {
      "set": {
        "numbers": [
          2,
          3,
          5
        ]
      },
      "label": "numbers = [2, 3, 5]"
    },
    {
      "set": {
        "numbers": [
          0,
          4,
          6
        ]
      },
      "label": "numbers = [0, 4, 6]"
    }
  ],
  "good": [
    "numbers = [1, 2, 3, 4]\ngen = (n * n for n in numbers)\nprint(next(gen))\nprint(list(gen))\nprint(iter(gen) is gen)"
  ],
  "bad": [
    {
      "name": "ignores numbers and squares fixed numbers",
      "code": "numbers = [1, 2, 3, 4]\ngen = (n * n for n in numbers)\nnext(gen)\nprint(\"1\")\nprint(\"[4, 9, 16]\")\nprint(True)"
    }
  ]
},
{
  "key": "iterators:39",
  "cases": [
    {
      "set": {
        "csv_text": "item,value\npen,2\nbook,4\n"
      },
      "label": "csv_text with pen and book"
    },
    {
      "set": {
        "csv_text": "item,value\nfig,1\nkiwi,6\nplum,3\n"
      },
      "label": "csv_text with three rows"
    }
  ],
  "good": [
    "import csv\nimport io\nfrom contextlib import contextmanager\nimport matplotlib.pyplot as plt\ncsv_text = \"item,value\\ntea,3\\njam,5\\nsoap,2\\n\"\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"start \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"end \" + name)\nreader = csv.DictReader(io.StringIO(csv_text))\nrows = list(reader)\nnames = [row[\"item\"] for row in rows]\nvalues = [int(row[\"value\"]) for row in rows]\npairs = list(zip(names, values))\nprint(pairs)\nwith section(\"chart\"):\n    fig, ax = plt.subplots(figsize=(6, 3))\n    ax.bar(names, values)\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\", bbox_inches=\"tight\")\n    plt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.fignum_exists(fig.number))\nprint(log)"
  ],
  "bad": [
    {
      "name": "ignores csv_text and reads a fixed literal",
      "code": "import csv\nimport io\nfrom contextlib import contextmanager\nimport matplotlib.pyplot as plt\ncsv_text = \"item,value\\ntea,3\\njam,5\\nsoap,2\\n\"\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"start \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"end \" + name)\nreader = csv.DictReader(io.StringIO(\"item,value\\ntea,3\\njam,5\\nsoap,2\\n\"))\nrows = list(reader)\nnames = [row[\"item\"] for row in rows]\nvalues = [int(row[\"value\"]) for row in rows]\npairs = list(zip(names, values))\nprint(pairs)\nwith section(\"chart\"):\n    fig, ax = plt.subplots(figsize=(6, 3))\n    ax.bar(names, values)\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\", bbox_inches=\"tight\")\n    plt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.fignum_exists(fig.number))\nprint(log)"
    }
  ]
}
];
