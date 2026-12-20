export const SPECS = [
  {
    key: "numbers:1",
    cases: [{ set: { subtotal: 12, price: 2.5 }, label: "subtotal = 12 and price = 2.5" }],
    good: [
      `subtotal = 7
price = 3.25
print("count:", subtotal, type(subtotal).__name__)
print("price:", price, type(price).__name__)
print("sum:", subtotal + price)`
    ],
    bad: [
      {
        name: "prints the shown values",
        code: `subtotal = 7
price = 3.25
print("count:", 7, type(subtotal).__name__)
print("price:", 3.25, type(price).__name__)
print("sum:", 10.25)`
      }
    ]
  },
  {
    key: "numbers:3",
    cases: [{ set: { amount: 0.7 }, label: "amount = 0.7" }],
    good: [
      `amount = 0.3 + 0.6
print("total:", amount)
print("same as 0.9:", amount == 0.9)
print("gap:", amount - 0.9)`
    ],
    bad: [
      {
        name: "prints the shown float surprise",
        code: `amount = 0.3 + 0.6
print("total:", 0.8999999999999999)
print("same as 0.9:", False)
print("gap:", -1.1102230246251565e-16)`
      }
    ]
  },
  {
    key: "numbers:4",
    cases: [{ set: { a: 0.3, balance: 0.9 }, label: "a = 0.3 and balance = 0.9" }],
    good: [
      `a = 0.3 + 0.6
balance = 0.9
print("a:", repr(a))
print("b:", repr(balance))
print("gap:", abs(a - balance))
print("gap is small:", abs(a - balance) < 1e-12)`
    ],
    bad: [
      {
        name: "prints the shown gap",
        code: `a = 0.3 + 0.6
balance = 0.9
ra = repr(a)
rb = repr(balance)
g = abs(a - balance)
small = g < 1e-12
print("a:", "0.8999999999999999")
print("b:", "0.9")
print("gap:", 1.1102230246251565e-16)
print("gap is small:", True)`
      }
    ]
  },
  {
    key: "numbers:5",
    cases: [{ set: { charge: 0.9000001 }, label: "charge = 0.9000001" }],
    good: [
      `a = 0.3 + 0.6
charge = 0.9
gap = 1e-9
print("equal enough:", abs(a - charge) < gap)
print("too strict:", a == charge)`
    ],
    bad: [
      {
        name: "prints the shown comparison",
        code: `a = 0.3 + 0.6
charge = 0.9
gap = 1e-9
ok = abs(a - charge) < gap
same = a == charge
print("equal enough:", True)
print("too strict:", False)`
      }
    ]
  },
  {
    key: "numbers:7",
    cases: [{ set: { a: 0.5, fee: 0.9 }, label: "a = 0.5 and fee = 0.9" }],
    good: [
      `import math
a = 0.3 + 0.6
fee = 0.9
print("isclose:", math.isclose(a, fee))
print("strict:", a == fee)`
    ],
    bad: [
      {
        name: "prints the shown isclose result",
        code: `import math
a = 0.3 + 0.6
fee = 0.9
ok = math.isclose(a, fee)
same = a == fee
print("isclose:", True)
print("strict:", False)`
      }
    ]
  },
  {
    key: "numbers:17",
    cases: [{ set: { price_cents: 250, wage: 3 }, label: "price_cents = 250 and wage = 3" }],
    good: [
      `price_cents = 175
wage = 6
total = price_cents * wage
dollars = total // 100
cents = total % 100
print("cents:", total)
print("dollars:", dollars)
print("cents part:", cents)
print("text:", f"\${dollars}.{cents:02d}")`
    ],
    bad: [
      {
        name: "prints the shown dollar text",
        code: `price_cents = 175
wage = 6
total = price_cents * wage
d = total // 100
c = total % 100
fmt = f"\${d:02d}"
print("cents:", 1050)
print("dollars:", 10)
print("cents part:", 50)
print("text:", "$10.50")`
      }
    ]
  },
  {
    key: "numbers:19",
    cases: [{ set: { prices: [100, 250, 5] }, label: "prices = [100, 250, 5]" }],
    good: [
      `prices = [149, 275, 80]
stipend = sum(prices)
print("prices:", prices)
print("total cents:", stipend)
print("dollars and cents:", stipend // 100, stipend % 100)`
    ],
    bad: [
      {
        name: "prints the shown total",
        code: `prices = [149, 275, 80]
stipend = sum(prices)
d = stipend // 100
c = stipend % 100
print("prices:", prices)
print("total cents:", 504)
print("dollars and cents:", 5, 4)`
      }
    ]
  },
  {
    key: "numbers:20",
    cases: [
      { call: "print(money(7))", label: "money(7)" },
      { call: "print(money(12345))", label: "money(12345)" }
    ],
    good: [
      `def money(cents):
    dollars = cents // 100
    rem = cents % 100
    return f"\${dollars}.{rem:02d}"

print("one:", money(9))
print("two:", money(305))
print("three:", money(10050))`
    ],
    bad: [
      {
        name: "returns the shown amount for any cents",
        code: `def money(cents):
    d = cents // 100
    c = cents % 100
    tag = f"{0:02d}"
    if cents == 9:
        return "$0.09"
    if cents == 305:
        return "$3.05"
    if cents == 10050:
        return "$100.50"
    return "$0.00"

print("one:", money(9))
print("two:", money(305))
print("three:", money(10050))`
      }
    ]
  },
  {
    key: "numbers:21",
    cases: [{ set: { bonus: 100, parts: 7 }, label: "bonus = 100 and parts = 7" }],
    good: [
      `bonus = 140
parts = 8
each = bonus // parts
rebate = bonus % parts
print("each:", each)
print("left:", rebate)
print("check:", each * parts + rebate)`
    ],
    bad: [
      {
        name: "prints the shown split",
        code: `bonus = 140
parts = 8
each = bonus // parts
rebate = bonus % parts
check = each * parts + rebate
print("each:", 17)
print("left:", 4)
print("check:", 140)`
      }
    ]
  },
  {
    key: "numbers:23",
    cases: [{ set: { big: 1000 }, label: "big = 1000" }],
    good: [
      `big = 3 ** 40
print("big:", big)
print("digits:", len(str(big)))
print("plus one:", big + 1)`
    ],
    bad: [
      {
        name: "prints the shown big integer",
        code: `big = 3 ** 40
d = len(str(big))
nxt = big + 1
print("big:", 12157665459056928801)
print("digits:", 20)
print("plus one:", 12157665459056928802)`
      }
    ]
  },
  {
    key: "numbers:25",
    cases: [{ set: { a: 12, debit: 11 }, label: "a = 12 and debit = 11" }],
    good: [
      `a = 123457
debit = 654321
product = a * debit
print("product:", product)
print("digits:", len(str(product)))
print("check:", product // a == debit)`
    ],
    bad: [
      {
        name: "prints the shown product",
        code: `a = 123457
debit = 654321
product = a * debit
d = len(str(product))
ok = product // a == debit
print("product:", 80780507697)
print("digits:", 11)
print("check:", True)`
      }
    ]
  },
  {
    key: "numbers:26",
    cases: [{ set: { part: 1, whole: 8 }, label: "part = 1 and whole = 8" }],
    good: [
      `part = 28
whole = 80
share = part / whole
print("share:", share)
print("percent:", share * 100)
print("text:", f"{share:.1%}")`
    ],
    bad: [
      {
        name: "prints the shown share",
        code: `part = 28
whole = 80
share = part / whole
pct = share * 100
print("share:", 0.35)
print("percent:", 35.0)
print("text:", f"{0.35:.1%}")`
      }
    ]
  },
  {
    key: "numbers:27",
    cases: [{ set: { deposit: 100 }, label: "deposit = 100" }],
    good: [
      `deposit = 400
quota = deposit * 1.10
share = quota * 1.10
print("after two 10% raises:", share)
print("simple sum:", deposit * 1.20)
print("gap:", share - deposit * 1.20)`
    ],
    bad: [
      {
        name: "prints the shown gap",
        code: `deposit = 400
quota = deposit * 1.10
share = quota * 1.10
simple = deposit * 1.20
gap = share - simple
print("after two 10% raises:", 484.0000000000001)
print("simple sum:", 480.0)
print("gap:", 4.000000000000114)`
      }
    ]
  },
  {
    key: "numbers:28",
    cases: [{ set: { portion: 50, ration: 40 }, label: "portion = 50 and ration = 40" }],
    good: [
      `portion = 80
ration = 100
change = (ration - portion) / portion
print("change:", change)
print("percent:", change * 100)
print("text:", f"{change:+.1%}")`
    ],
    bad: [
      {
        name: "prints the shown change",
        code: `portion = 80
ration = 100
change = (ration - portion) / portion
pct = change * 100
fmt = f"{change:+.1%}"
print("change:", 0.25)
print("percent:", 25.0)
print("text:", "+25.0%")`
      }
    ]
  },
  {
    key: "numbers:29",
    cases: [{ set: { part: 1, whole: 3 }, label: "part = 1 and whole = 3" }],
    good: [
      `part = 5
whole = 9
share = part / whole
print("raw percent:", share * 100)
print("rounded once:", round(share * 100, 1))
print("text:", f"{share:.1%}")`
    ],
    bad: [
      {
        name: "prints the shown rounding",
        code: `part = 5
whole = 9
share = part / whole
r = round(share * 100, 1)
print("raw percent:", 55.55555555555556)
print("rounded once:", 55.6)
print("text:", f"{0.5556:.1%}")`
      }
    ]
  },
  {
    key: "numbers:31",
    cases: [{ set: { reserve: [2, 4, 6, 8] }, label: "reserve = [2, 4, 6, 8]" }],
    good: [
      `reserve = [6, 9, 12, 15]
fund = sum(reserve)
purse = len(reserve)
average = fund / purse
print("total:", fund)
print("count:", purse)
print("average:", average)`
    ],
    bad: [
      {
        name: "prints the shown average",
        code: `reserve = [6, 9, 12, 15]
fund = sum(reserve)
purse = len(reserve)
average = fund / purse
print("total:", 42)
print("count:", 4)
print("average:", 10.5)`
      }
    ]
  },
  {
    key: "numbers:33",
    cases: [{ set: { till: [9, 1, 5, 3, 7] }, label: "till = [9, 1, 5, 3, 7]" }],
    good: [
      `till = [15, 3, 9, 21, 7, 12, 18]
ordered = sorted(till)
middle = len(ordered) // 2
median = ordered[middle]
print("ordered:", ordered)
print("middle index:", middle)
print("median:", median)`
    ],
    bad: [
      {
        name: "prints the shown median",
        code: `till = [15, 3, 9, 21, 7, 12, 18]
ordered = sorted(till)
middle = len(ordered) // 2
median = ordered[middle]
print("ordered:", [3, 7, 9, 12, 15, 18, 21])
print("middle index:", 3)
print("median:", 12)`
      }
    ]
  },
  {
    key: "numbers:34",
    cases: [{ set: { jar: [1, 1, 1, 1, 100] }, label: "jar = [1, 1, 1, 1, 100]" }],
    good: [
      `jar = [8, 8, 8, 400]
average = sum(jar) / len(jar)
print("average:", average)
print("most values:", 8)
print("one huge value:", 400)`
    ],
    bad: [
      {
        name: "prints the shown average",
        code: `jar = [8, 8, 8, 400]
average = sum(jar) / len(jar)
print("average:", 106.0)
print("most values:", 8)
print("one huge value:", 400)`
      }
    ]
  },
  {
    key: "numbers:37",
    cases: [{ set: { prices: [100, 200] }, label: "prices = [100, 200]" }],
    good: [
      `prices = [899, 1250, 45]
subtotal = sum(prices)
dollars = subtotal // 100
cents = subtotal % 100
print("prices:", prices)
print("subtotal cents:", subtotal)
print("subtotal:", f"\${dollars}.{cents:02d}")`
    ],
    bad: [
      {
        name: "prints the shown subtotal",
        code: `prices = [899, 1250, 45]
subtotal = sum(prices)
d = subtotal // 100
c = subtotal % 100
fmt = f"\${d:02d}"
print("prices:", prices)
print("subtotal cents:", 2194)
print("subtotal:", "$21.94")`
      }
    ]
  },
  {
    key: "numbers:38",
    cases: [{ set: { subtotal: 1000, rate: 10 }, label: "subtotal = 1000 and rate = 10" }],
    good: [
      `subtotal = 2194
rate = 8
tax = round(subtotal * rate / 100)
crate = subtotal + tax
print("subtotal cents:", subtotal)
print("tax cents:", tax)
print("total cents:", crate)`
    ],
    bad: [
      {
        name: "prints the shown tax",
        code: `subtotal = 2194
rate = 8
tax = round(subtotal * rate / 100)
crate = subtotal + tax
print("subtotal cents:", 2194)
print("tax cents:", 176)
print("total cents:", 2370)`
      }
    ]
  },
  {
    key: "numbers:39",
    cases: [{ set: { prices: [100, 200, 50] }, label: "prices = [100, 200, 50]" }],
    good: [
      `prices = [899, 1250, 45]
subtotal = sum(prices)
tax = round(subtotal * 8 / 100)
my_subtotal = subtotal + tax
print("subtotal:", subtotal)
print("tax:", tax)
print("total:", my_subtotal)
print("check:", subtotal + tax == my_subtotal)`
    ],
    bad: [
      {
        name: "prints the shown receipt",
        code: `prices = [899, 1250, 45]
subtotal = sum(prices)
tax = round(subtotal * 8 / 100)
my_subtotal = subtotal + tax
check = subtotal + tax == my_subtotal
print("subtotal:", 2194)
print("tax:", 176)
print("total:", 2370)
print("check:", True)`
      }
    ]
  }
];
