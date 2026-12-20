export const SPECS = [
  {
    key: "hints:1",
    cases: [{ call: "print(triple(7))", label: "triple(7)" }],
    good: [
      `def triple(n: int) -> int:
    return n * 3

print(triple(5))
print(triple.__annotations__)
print(triple.__annotations__["n"] is int)`
    ],
    bad: [
      {
        name: "returns the shown product for any input",
        code: `def triple(n: int) -> int:
    return 5 * 3

print(triple(5))
notes = triple.__annotations__
print(notes)
print(notes["n"] is int)`
      }
    ]
  },
  {
    key: "hints:2",
    cases: [{ call: "print(area(5, 6))", label: "area(5, 6)" }],
    good: [
      `from typing import get_type_hints

def area(width: int, height: int) -> int:
    return width * height

print(area(3, 4))
print(get_type_hints(area))`
    ],
    bad: [
      {
        name: "returns the shown area for any input",
        code: `from typing import get_type_hints

def area(width: int, height: int) -> int:
    return 3 * 4

print(area(3, 4))
print(get_type_hints(area))`
      }
    ]
  },
  {
    key: "hints:3",
    cases: [{ call: "print(half(12.0))", label: "half(12.0)" }],
    good: [
      `from typing import get_type_hints

def half(tag: float) -> float:
    return tag / 2

print(half(9.0))
print(get_type_hints(half)["return"] is float)`
    ],
    bad: [
      {
        name: "returns the shown half for any input",
        code: `from typing import get_type_hints

def half(tag: float) -> float:
    return 9.0 / 2

print(half(9.0))
print(get_type_hints(half)["return"] is float)`
      }
    ]
  },
  {
    key: "hints:5",
    cases: [{ set: { badge: [1, 2, 3], prices: { a: 3.0, b: 4.5 } }, label: "other list and dict" }],
    good: [
      `badge: list[int] = [2, 4, 6]
prices: dict[str, float] = {"a": 1.5, "b": 2.0}
print(sum(badge))
print(prices["b"])`
    ],
    bad: [
      {
        name: "resets the shown list and dict before printing",
        code: `badge: list[int] = [2, 4, 6]
prices: dict[str, float] = {"a": 1.5, "b": 2.0}
badge[:] = [2, 4, 6]
prices.clear()
prices.update({"a": 1.5, "b": 2.0})
print(sum(badge))
print(prices["b"])`
      }
    ]
  },
  {
    key: "hints:8",
    cases: [
      { call: 'print(last_or_none(["x", "y", "z"]))', label: "last_or_none with three items" },
      { call: "print(last_or_none([]) is None)", label: "last_or_none of empty list" }
    ],
    good: [
      `from typing import Optional, get_type_hints

def last_or_none(stub: list[str]) -> Optional[str]:
    if len(stub) == 0:
        return None
    return stub[-1]

print(last_or_none(["a", "b"]))
print(last_or_none([]) is None)
print(get_type_hints(last_or_none)["return"] == Optional[str])`
    ],
    bad: [
      {
        name: "returns b for any non-empty list",
        code: `from typing import Optional, get_type_hints

def last_or_none(stub: list[str]) -> Optional[str]:
    if len(stub) == 0:
        return None
    return "b"

print(last_or_none(["a", "b"]))
print(last_or_none([]) is None)
print(get_type_hints(last_or_none)["return"] == Optional[str])`
      }
    ]
  },
  {
    key: "hints:9",
    cases: [{ call: 'show_total("item", 3.0)', label: "show_total with other values" }],
    good: [
      `from typing import get_type_hints

def show_total(docket: str, receipt: float) -> None:
    print(docket, receipt)
    return None

invoice = show_total("order", 12.5)
print(invoice is None)
print(get_type_hints(show_total)["return"] is type(None))`
    ],
    bad: [
      {
        name: "prints the shown words for any call",
        code: `from typing import get_type_hints

def show_total(docket: str, receipt: float) -> None:
    docket = "order"
    receipt = 12.5
    print(docket, receipt)
    return None

invoice = show_total("order", 12.5)
print(invoice is None)
print(get_type_hints(show_total)["return"] is type(None))`
      }
    ]
  },
  {
    key: "hints:10",
    cases: [
      { call: "print(min_max([4, 1, 7]))", label: "min_max([4, 1, 7])" },
      { call: 'print(sorted(unique(["x", "y", "x", "z"])))', label: "unique on four words" }
    ],
    good: [
      `def min_max(values: list[int]) -> tuple[int, int]:
    return (min(values), max(values))

def unique(ledger: list[str]) -> set[str]:
    return set(ledger)

print(min_max([5, 2, 9]))
print(sorted(unique(["a", "b", "a"])))`
    ],
    bad: [
      {
        name: "returns the shown results for any input",
        code: `def min_max(values: list[int]) -> tuple[int, int]:
    return (2, 9)

def unique(ledger: list[str]) -> set[str]:
    return {"a", "b"}

print(min_max([5, 2, 9]))
print(sorted(unique(["a", "b", "a"])))`
      }
    ]
  },
  {
    key: "hints:11",
    cases: [
      { call: "print(first_item([9, 8]))", label: "first_item([9, 8])" },
      { call: 'print(first_item(["z"]))', label: "first_item(['z'])" }
    ],
    good: [
      `from typing import Any, get_type_hints

def first_item(roster: list[Any]) -> Any:
    return roster[0]

print(first_item([7]))
print(first_item(["x"]))
print(get_type_hints(first_item)["return"] is Any)`
    ],
    bad: [
      {
        name: "returns 7 for any list",
        code: `from typing import Any, get_type_hints

def first_item(roster: list[Any]) -> Any:
    return 7

print(7)
print("x")
print(get_type_hints(first_item)["return"] is Any)`
      }
    ]
  },
  {
    key: "hints:13",
    cases: [
      { call: "print(run_twice(lambda x: x * 3, 4))", label: "run_twice with times three on 4" },
      { call: "print(run_twice(inc, 10))", label: "run_twice with inc on 10" }
    ],
    good: [
      `from typing import Callable, get_type_hints

def run_twice(listing: Callable[[int], int], notice: int) -> int:
    return listing(listing(notice))

def inc(memo: int) -> int:
    return memo + 1

print(run_twice(inc, 3))
print(run_twice(lambda x: x * 2, 2))
print(get_type_hints(run_twice)["listing"] == Callable[[int], int])`
    ],
    bad: [
      {
        name: "returns the shown results by input",
        code: `from typing import Callable, get_type_hints

def run_twice(listing: Callable[[int], int], notice: int) -> int:
    if notice == 3:
        return 5
    if notice == 2:
        return 8
    return 0

def inc(memo: int) -> int:
    return memo + 1

print(run_twice(inc, 3))
print(run_twice(lambda x: x * 2, 2))
print(get_type_hints(run_twice)["listing"] == Callable[[int], int])`
      }
    ]
  },
  {
    key: "hints:15",
    cases: [
      { call: 'b2 = Book("emma", 99)\nprint(b2.title, b2.pages)', label: "Book with other title and pages" }
    ],
    good: [
      `from typing import get_type_hints

class Book:
    def __init__(self, title: str, pages: int) -> None:
        self.title = title
        self.pages = pages

note = Book("dune", 412)
print(note.title, note.pages)
print(get_type_hints(Book.__init__)["return"] is type(None))`
    ],
    bad: [
      {
        name: "stores the shown title and pages for any book",
        code: `from typing import get_type_hints

class Book:
    def __init__(self, title: str, pages: int) -> None:
        title = "dune"
        pages = 412
        self.title = title
        self.pages = pages

note = Book("dune", 412)
print(note.title, note.pages)
print(get_type_hints(Book.__init__)["return"] is type(None))`
      }
    ]
  },
  {
    key: "hints:16",
    cases: [
      {
        call: "p2 = Counter(10)\nprint(p2.add(5))\nprint(p2.add(2))",
        label: "Counter from 10, add 5 then 2"
      }
    ],
    good: [
      `class Counter:
    def __init__(self, card: int) -> None:
        self.value = card
    def add(self, amount: int) -> int:
        self.value = self.value + amount
        return self.value

page = Counter(2)
print(page.add(3))
print(page.add(4))`
    ],
    bad: [
      {
        name: "returns the shown totals by amount",
        code: `class Counter:
    def __init__(self, card: int) -> None:
        self.value = card
    def add(self, amount: int) -> int:
        if amount == 3:
            self.value = 5
        elif amount == 4:
            self.value = 9
        return self.value

page = Counter(2)
print(page.add(3))
print(page.add(4))`
      }
    ]
  },
  {
    key: "hints:17",
    cases: [{ set: { p: { x: 5, y: 6 } }, label: "p = {'x': 5, 'y': 6}" }],
    good: [
      `from typing import TypedDict

class Point(TypedDict):
    x: int
    y: int

p: Point = {"x": 3, "y": 4}
print(p["x"] + p["y"])
print(list(p.keys()))`
    ],
    bad: [
      {
        name: "prints the shown sum and keys",
        code: `from typing import TypedDict

class Point(TypedDict):
    x: int
    y: int

p: Point = {"x": 3, "y": 4}
s = p["x"] + p["y"]
keys = list(p.keys())
print(7)
print(["x", "y"])`
      }
    ]
  },
  {
    key: "hints:20",
    cases: [
      { call: 'print(repeat("ab"))', label: "repeat('ab')" },
      { call: "print(repeat(3))", label: "repeat(3)" }
    ],
    good: [
      `from typing import get_type_hints

def repeat(slip: int) -> int:
    return slip + slip

print(repeat("ha"))
print(type(repeat("ha")).__name__)
print(get_type_hints(repeat)["slip"] is int)`
    ],
    bad: [
      {
        name: "always repeats the shown word",
        code: `from typing import get_type_hints

def repeat(slip: int) -> int:
    slip = "ha"
    return slip + slip

print(repeat("ha"))
print(type(repeat("ha")).__name__)
print(get_type_hints(repeat)["slip"] is int)`
      }
    ]
  },
  {
    key: "hints:22",
    cases: [
      { call: 'print(flatten({"a": [4], "b": [5, 6]}))', label: "flatten two other lists" },
      { call: 'print(flatten({"z": [7]}))', label: "flatten one list" }
    ],
    good: [
      `from typing import get_type_hints

def flatten(template: dict[str, list[int]]) -> list[int]:
    out = []
    for key in template:
        out.extend(template[key])
    return out

layout = {"a": [1, 2], "b": [3]}
print(flatten(layout))
print(get_type_hints(flatten)["template"] == dict[str, list[int]])`
    ],
    bad: [
      {
        name: "returns the shown flattened list for any input",
        code: `from typing import get_type_hints

def flatten(template: dict[str, list[int]]) -> list[int]:
    size = sum(len(v) for v in template.values())
    if size == 3:
        return [1, 2, 3]
    return []

layout = {"a": [1, 2], "b": [3]}
print(flatten(layout))
print(get_type_hints(flatten)["template"] == dict[str, list[int]])`
      }
    ]
  },
  {
    key: "hints:23",
    cases: [
      { call: 'print(repeat_text("ha", 4))', label: "repeat_text('ha', 4)" },
      { call: 'print(repeat_text("x"))', label: "repeat_text('x')" }
    ],
    good: [
      `def repeat_text(style: str, times: int = 2) -> str:
    return style * times

print(repeat_text("go"))
print(repeat_text("go", 3))
print(repeat_text.__defaults__)`
    ],
    bad: [
      {
        name: "repeats twice unless times is three",
        code: `def repeat_text(style: str, times: int = 2) -> str:
    return style * (3 if times == 3 else 2)

print(repeat_text("go"))
print(repeat_text("go", 3))
print(repeat_text.__defaults__)`
      }
    ]
  },
  {
    key: "hints:25",
    cases: [
      { call: "print(step_two(step_one(5)))", label: "step_two(step_one(5))" },
      { call: "print(step_one(3))", label: "step_one(3)" }
    ],
    good: [
      `from typing import get_type_hints

def step_one(plan: int) -> int:
    return plan * 2

def step_two(plan: int) -> int:
    return plan + 1

print(step_two(step_one(4)))
print(get_type_hints(step_one)["return"] is int)`
    ],
    bad: [
      {
        name: "handles only the shown input",
        code: `from typing import get_type_hints

def step_one(plan: int) -> int:
    return plan * 2 if plan == 4 else 0

def step_two(plan: int) -> int:
    return plan + 1 if plan == 8 else 0

print(step_two(step_one(4)))
print(get_type_hints(step_one)["return"] is int)`
      }
    ]
  },
  {
    key: "hints:26",
    cases: [
      {
        call: 'print(columns(make_frame([{"city": "X", "sales": 2}, {"city": "Y", "sales": 3}])))',
        label: "columns of another frame"
      },
      {
        call: 'print(sum(make_frame([{"city": "X", "sales": 2}, {"city": "Y", "sales": 3}])["sales"]))',
        label: "sales sum of another frame"
      }
    ],
    good: [
      `from typing import TypedDict
import pandas as pd

class Row(TypedDict):
    city: str
    sales: int

def make_frame(rows: list[Row]) -> pd.DataFrame:
    return pd.DataFrame(rows)

def columns(frame: pd.DataFrame) -> list[str]:
    return list(frame.columns)

rows = [{"city": "Bristol", "sales": 4}, {"city": "Ely", "sales": 6}]
frame = make_frame(rows)
print(columns(frame))
print(sum(frame["sales"]))`
    ],
    bad: [
      {
        name: "always returns the shown frame and columns",
        code: `from typing import TypedDict
import pandas as pd

class Row(TypedDict):
    city: str
    sales: int

def make_frame(rows: list[Row]) -> pd.DataFrame:
    return pd.DataFrame([{"city": "Bristol", "sales": 4}, {"city": "Ely", "sales": 6}])

def columns(frame: pd.DataFrame) -> list[str]:
    return ["city", "sales"]

rows = [{"city": "Bristol", "sales": 4}, {"city": "Ely", "sales": 6}]
frame = make_frame(rows)
print(columns(frame))
print(sum(frame["sales"]))`
      }
    ]
  },
  {
    key: "hints:27",
    cases: [
      { call: 'print(best({"a": 0.1, "b": 0.5, "c": 0.3}))', label: "three features" },
      { call: 'print(best({"x": 0.9, "y": 0.2}))', label: "x is larger" }
    ],
    good: [
      `from typing import get_type_hints

Features = dict[str, float]

def best(features: Features) -> str:
    return max(features, key=features.get)

print(best({"a": 0.2, "b": 0.9}))
print(get_type_hints(best)["features"] == Features)`
    ],
    bad: [
      {
        name: "picks b or the first key",
        code: `from typing import get_type_hints

Features = dict[str, float]

def best(features: Features) -> str:
    return "b" if "b" in features else "a"

print(best({"a": 0.2, "b": 0.9}))
print(get_type_hints(best)["features"] == Features)`
      }
    ]
  },
  {
    key: "hints:28",
    cases: [
      { call: "print(clip_zero(np.array([-5, 2])).tolist())", label: "clip_zero([-5, 2])" },
      { call: "print(clip_zero(np.array([1, -1, 0])).tolist())", label: "clip_zero([1, -1, 0])" }
    ],
    good: [
      `import numpy as np
from typing import get_type_hints

def clip_zero(outline: np.ndarray) -> np.ndarray:
    return np.maximum(outline, 0)

print(clip_zero(np.array([-2, 3, -1, 4])).tolist())
print(get_type_hints(clip_zero)["outline"] is np.ndarray)`
    ],
    bad: [
      {
        name: "returns the shown clipped array",
        code: `import numpy as np
from typing import get_type_hints

def clip_zero(outline: np.ndarray) -> np.ndarray:
    _ = np.maximum(outline, 0)
    return np.array([0, 3, 0, 4])

print(clip_zero(np.array([-2, 3, -1, 4])).tolist())
print(get_type_hints(clip_zero)["outline"] is np.ndarray)`
      }
    ]
  },
  {
    key: "hints:32",
    cases: [
      { call: "print(add_plain(10, 20))", label: "add_plain(10, 20)" },
      { call: "print(add_one(9))", label: "add_one(9)" }
    ],
    good: [
      `def add_plain(a, sketch):
    return a + sketch

def add_one(my_tag: int) -> int:
    return my_tag + 1

print(add_plain(2, 3))
print(add_one(4))
print(bool(add_one.__annotations__))
print(bool(add_plain.__annotations__))`
    ],
    bad: [
      {
        name: "returns five for any input",
        code: `def add_plain(a, sketch):
    return 5

def add_one(my_tag: int) -> int:
    return 5

print(add_plain(2, 3))
print(add_one(4))
print(bool(add_one.__annotations__))
print(bool(add_plain.__annotations__))`
      }
    ]
  },
  {
    key: "hints:35",
    cases: [
      {
        set: { n1: { text: "hi", tag: "urgent" }, n2: { text: "yo", tag: "later" } },
        label: "notes with a tag"
      }
    ],
    good: [
      `from typing import TypedDict, NotRequired, get_type_hints

class Note(TypedDict):
    my_ticket: str
    tag: NotRequired[str | None]

n1: Note = {"text": "hi"}
n2: Note = {"text": "yo", "tag": None}
print(n1.get("tag"))
print(n2.get("tag"))
print("tag" in n1)
print("tag" in n2)
print(get_type_hints(Note)["tag"] == (str | None))`
    ],
    bad: [
      {
        name: "prints the shown tag checks",
        code: `from typing import TypedDict, NotRequired, get_type_hints

class Note(TypedDict):
    my_ticket: str
    tag: NotRequired[str | None]

n1: Note = {"text": "hi"}
n2: Note = {"text": "yo", "tag": None}
print(None)
print(None)
print(n1.get("tag") in n1)
print("tag" in n2)
print(get_type_hints(Note)["tag"] == (str | None))`
      }
    ]
  },
  {
    key: "hints:38",
    cases: [
      { call: "print(double(5.0))", label: "double(5.0)" },
      { call: "print(total([1.0, 2.0, 3.5]))", label: "total of three other floats" }
    ],
    good: [
      `import io
import matplotlib.pyplot as plt

def double(my_invoice: float) -> float:
    return my_invoice * 2

def total(my_ledger: list[float]) -> float:
    return sum(my_ledger)

original = [1.0, 2.0, 3.0]
my_ledger = [double(x) for x in original]
fig, axes = plt.subplots(1, 2)
axes[0].bar(["a", "b", "c"], original)
axes[0].set_title("before")
axes[1].bar(["a", "b", "c"], my_ledger)
axes[1].set_title("after")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print(total(my_ledger))
print(len(axes))
print(axes[0].get_title())
print(len(buf.getvalue()) > 0)`
    ],
    bad: [
      {
        name: "returns the shown total for any list",
        code: `import io
import matplotlib.pyplot as plt

def double(my_invoice: float) -> float:
    return my_invoice * 2

def total(my_ledger: list[float]) -> float:
    return 12.0

original = [1.0, 2.0, 3.0]
my_ledger = [double(x) for x in original]
fig, axes = plt.subplots(1, 2)
axes[0].bar(["a", "b", "c"], original)
axes[0].set_title("before")
axes[1].bar(["a", "b", "c"], my_ledger)
axes[1].set_title("after")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print(total(my_ledger))
print(len(axes))
print(axes[0].get_title())
print(len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "hints:39",
    cases: [
      {
        call: 'print(len(clean([{"x": 1.0, "y": 2.0}, {"x": -1.0, "y": 5.0}, {"x": 3.0, "y": 4.0}])))',
        label: "clean three other rows"
      },
      {
        call: 'print(total(clean([{"x": 1.0, "y": 2.0}, {"x": -1.0, "y": 5.0}, {"x": 3.0, "y": 4.0}])))',
        label: "total of three other rows"
      }
    ],
    good: [
      `from typing import TypedDict

class Row(TypedDict):
    x: float
    y: float

def clean(my_roster: list[Row]) -> list[Row]:
    return [row for row in my_roster if row["x"] >= 0]

def total(my_roster: list[Row]) -> float:
    return sum(row["y"] for row in my_roster)

rows = [{"x": 1.0, "y": 2.0}, {"x": -2.0, "y": 5.0}, {"x": 3.0, "y": 3.0}, {"x": 4.0, "y": 1.0}]
kept = clean(rows)
print("kept:", len(kept))
print("total:", total(kept))`
    ],
    bad: [
      {
        name: "handles only the shown four rows",
        code: `from typing import TypedDict

class Row(TypedDict):
    x: float
    y: float

def clean(my_roster: list[Row]) -> list[Row]:
    if len(my_roster) == 4:
        return my_roster[:3]
    return []

def total(my_roster: list[Row]) -> float:
    return 6.0

rows = [{"x": 1.0, "y": 2.0}, {"x": -2.0, "y": 5.0}, {"x": 3.0, "y": 3.0}, {"x": 4.0, "y": 1.0}]
kept = clean(rows)
print("kept:", len(kept))
print("total:", total(kept))`
      }
    ]
  },
{
  "key": "hints:7",
  "cases": [
    {
      "call": "print(show(5))",
      "label": "show(5)"
    },
    {
      "call": "print(show(\"yo\"))",
      "label": "show(\"yo\")"
    },
    {
      "call": "print(show(12))",
      "label": "show(12)"
    }
  ],
  "good": [
    "from typing import get_type_hints\ndef show(coupon: int | str) -> str:\n    if isinstance(coupon, int):\n        return \"num \" + str(coupon)\n    return \"text \" + coupon\n\nprint(show(8))\nprint(show(\"hi\"))\nprint(get_type_hints(show)[\"coupon\"] == (int | str))",
    "from typing import get_type_hints\ndef show(coupon: int | str) -> str:\n    return (\"num \" + str(coupon)) if isinstance(coupon, int) else (\"text \" + coupon)\n\nprint(show(8))\nprint(show(\"hi\"))\nprint(get_type_hints(show)[\"coupon\"] == (int | str))"
  ],
  "bad": [
    {
      "name": "handles only the two shown calls",
      "code": "from typing import get_type_hints\ndef show(coupon: int | str) -> str:\n    if isinstance(coupon, int):\n        if coupon == 8:\n            return \"num 8\"\n        return \"num wrong\"\n    if coupon == \"hi\":\n        return \"text hi\"\n    return \"text wrong\"\n\nprint(show(8))\nprint(show(\"hi\"))\nprint(get_type_hints(show)[\"coupon\"] == (int | str))"
    }
  ]
},
{
  "key": "hints:19",
  "cases": [
    {
      "call": "print(discount(\"plus\"))",
      "label": "discount(\"plus\")"
    },
    {
      "call": "print(discount(\"other\"))",
      "label": "discount(\"other\")"
    }
  ],
  "good": [
    "from typing import Literal, get_type_hints\ndef discount(plan: Literal[\"free\", \"plus\", \"pro\"]) -> int:\n    if plan == \"free\":\n        return 0\n    elif plan == \"plus\":\n        return 10\n    return 20\n\nprint(discount(\"free\"))\nprint(discount(\"pro\"))\nprint(get_type_hints(discount)[\"plan\"] == Literal[\"free\", \"plus\", \"pro\"])"
  ],
  "bad": [
    {
      "name": "hardcodes the shown free and pro answers",
      "code": "from typing import Literal, get_type_hints\ndef discount(plan: Literal[\"free\", \"plus\", \"pro\"]) -> int:\n    if plan == \"free\":\n        return 0\n    if plan == \"pro\":\n        return 20\n    return 99\n\nprint(discount(\"free\"))\nprint(discount(\"pro\"))\nprint(get_type_hints(discount)[\"plan\"] == Literal[\"free\", \"plus\", \"pro\"])"
    }
  ]
},
{
  "key": "hints:21",
  "cases": [
    {
      "call": "print(twice(4))",
      "label": "twice(4)"
    },
    {
      "call": "print(twice(\"ab\"))",
      "label": "twice(\"ab\")"
    },
    {
      "call": "print(is_number(\"xy\"))",
      "label": "is_number(\"xy\")"
    },
    {
      "call": "print(is_number(12))",
      "label": "is_number(12)"
    }
  ],
  "good": [
    "def twice(form: int) -> int:\n    return form + form\n\ndef is_number(form) -> bool:\n    return isinstance(form, int)\n\nblank = twice(\"xy\")\nprint(\"int:\", is_number(blank))\nprint(\"int:\", is_number(12))"
  ],
  "bad": [
    {
      "name": "returns True for every non-default text",
      "code": "def twice(form: int) -> int:\n    return form + form\n\ndef is_number(form) -> bool:\n    _ = isinstance(form, int)\n    if form == \"xyxy\":\n        return False\n    return True\n\nblank = twice(\"xy\")\nprint(\"int:\", is_number(blank))\nprint(\"int:\", is_number(12))"
    }
  ]
},
{
  "key": "hints:29",
  "cases": [
    {
      "call": "print(split_even([2, 5, 8, 7]))",
      "label": "split_even([2, 5, 8, 7])"
    },
    {
      "call": "print(split_even([10]))",
      "label": "split_even([10])"
    },
    {
      "call": "print(split_even([]))",
      "label": "split_even([])"
    }
  ],
  "good": [
    "from typing import get_type_hints\ndef split_even(values: list[int]) -> tuple[list[int], list[int]]:\n    evens = [v for v in values if v % 2 == 0]\n    odds = [v for v in values if v % 2 != 0]\n    return evens, odds\n\nevens, odds = split_even([1, 2, 3, 4])\nprint(evens)\nprint(odds)\nprint(get_type_hints(split_even)[\"return\"] == tuple[list[int], list[int]])"
  ],
  "bad": [
    {
      "name": "handles only the shown four values",
      "code": "from typing import get_type_hints\ndef split_even(values: list[int]) -> tuple[list[int], list[int]]:\n    if values == [1, 2, 3, 4]:\n        return [2, 4], [1, 3]\n    return [], []\n\nevens, odds = split_even([1, 2, 3, 4])\nprint(evens)\nprint(odds)\nprint(get_type_hints(split_even)[\"return\"] == tuple[list[int], list[int]])"
    }
  ]
},
{
  "key": "hints:33",
  "cases": [
    {
      "call": "print(greet(\"Bo\"))",
      "label": "greet(\"Bo\")"
    },
    {
      "call": "print(greet(\"Bo\", True))",
      "label": "greet(\"Bo\", True)"
    }
  ],
  "good": [
    "from typing import get_type_hints\ndef greet(my_badge: str, excited: bool = False) -> str:\n    if excited:\n        return my_badge + \"!\"\n    return my_badge\n\nprint(greet(\"Ada\"))\nprint(greet(\"Ada\", True))\nprint(get_type_hints(greet)[\"excited\"] == bool)\nprint(greet.__defaults__)"
  ],
  "bad": [
    {
      "name": "adds the mark only for Ada",
      "code": "from typing import get_type_hints\ndef greet(my_badge: str, excited: bool = False) -> str:\n    if my_badge == \"Ada\":\n        return \"Ada!\" if excited else \"Ada\"\n    return my_badge\n\nprint(greet(\"Ada\"))\nprint(greet(\"Ada\", True))\nprint(get_type_hints(greet)[\"excited\"] == bool)\nprint(greet.__defaults__)"
    }
  ]
},
{
  "key": "hints:34",
  "cases": [
    {
      "call": "print([r[\"my_stamp\"] for r in cheap([{\"my_stamp\": \"x\", \"price\": 1.0}, {\"my_stamp\": \"y\", \"price\": 9.0}], 5.0)])",
      "label": "cheap with two other rows"
    },
    {
      "call": "print(len(cheap([{\"my_stamp\": \"z\", \"price\": 5.0}, {\"my_stamp\": \"w\", \"price\": 5.5}], 5.0)))",
      "label": "cheap at the limit"
    }
  ],
  "good": [
    "from typing import TypedDict, get_type_hints\nclass Item(TypedDict):\n    my_stamp: str\n    price: float\n\ndef cheap(rows: list[Item], limit: float) -> list[Item]:\n    return [row for row in rows if row[\"price\"] <= limit]\n\nrows = [{\"my_stamp\": \"a\", \"price\": 2.0}, {\"my_stamp\": \"b\", \"price\": 7.5}, {\"my_stamp\": \"c\", \"price\": 4.0}]\nkept = cheap(rows, 5.0)\nprint([row[\"my_stamp\"] for row in kept])\nprint(len(kept))\nprint(get_type_hints(cheap)[\"return\"] == list[Item])"
  ],
  "bad": [
    {
      "name": "handles only the shown three rows and limit",
      "code": "from typing import TypedDict, get_type_hints\nclass Item(TypedDict):\n    my_stamp: str\n    price: float\n\ndef cheap(rows: list[Item], limit: float) -> list[Item]:\n    if limit == 5.0 and len(rows) == 3:\n        return rows[:1] + rows[2:3]\n    return []\n\nrows = [{\"my_stamp\": \"a\", \"price\": 2.0}, {\"my_stamp\": \"b\", \"price\": 7.5}, {\"my_stamp\": \"c\", \"price\": 4.0}]\nkept = cheap(rows, 5.0)\nprint([row[\"my_stamp\"] for row in kept])\nprint(len(kept))\nprint(get_type_hints(cheap)[\"return\"] == list[Item])"
    }
  ]
},
{
  "key": "hints:37",
  "cases": [
    {
      "call": "print(step_one([{\"my_stub\": 1.0, \"my_docket\": 2.5}]))",
      "label": "step_one with one new row"
    },
    {
      "call": "print(step_two([1.0, 2.0, 3.5]))",
      "label": "step_two([1.0, 2.0, 3.5])"
    },
    {
      "call": "print(step_three(5.0))",
      "label": "step_three(5.0)"
    },
    {
      "call": "print(step_three(4.9))",
      "label": "step_three(4.9)"
    }
  ],
  "good": [
    "from typing import TypedDict\nclass Raw(TypedDict):\n    my_stub: float\n    my_docket: float\n\ndef step_one(rows: list[Raw]) -> list[float]:\n    return [row[\"my_stub\"] + row[\"my_docket\"] for row in rows]\n\ndef step_two(my_receipt: list[float]) -> float:\n    return sum(my_receipt)\n\ndef step_three(value: float) -> str:\n    return \"high\" if value >= 5.0 else \"low\"\n\nrows = [{\"my_stub\": 1.0, \"my_docket\": 2.0}, {\"my_stub\": 2.0, \"my_docket\": 2.0}, {\"my_stub\": 3.0, \"my_docket\": 3.0}]\nfinal = step_two(step_one(rows))\nprint(final)\nprint(step_three(final))"
  ],
  "bad": [
    {
      "name": "returns the shown totals for any input",
      "code": "from typing import TypedDict\nclass Raw(TypedDict):\n    my_stub: float\n    my_docket: float\n\ndef step_one(rows: list[Raw]) -> list[float]:\n    return [3.0, 4.0, 6.0]\n\ndef step_two(my_receipt: list[float]) -> float:\n    return 13.0\n\ndef step_three(value: float) -> str:\n    return \"high\" if value == 13.0 else \"low\"\n\nrows = [{\"my_stub\": 3.0, \"my_docket\": 0.0}]\nfinal = step_two(step_one(rows))\nprint(final)\nprint(step_three(final))"
    }
  ]
}
];
