// Numbers that don't lie: integers and floats, the 0.1 + 0.2 gap,
// float comparison and math.isclose, rounding and banker's rounding,
// Decimal money, integer cents, floor division and remainders, big
// integers, percentages, averages and medians, number formatting and
// a shopping receipt that adds up.
// 33 lessons, six challenges and the exit last.

export const NUMBERS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "integers and floats",
    "ref": {
      "title": "integers and floats",
      "text": "An integer is a whole number. A float is a number with a decimal point.",
      "code": "whole = 7\npart = 7.0\nprint(\"whole:\", whole, type(whole).__name__)\nprint(\"part:\", part, type(part).__name__)\nprint(\"same value:\", whole == part)",
      "line": "An integer is a whole number"
    },
    "lesson": {
      "lead": "An integer is a whole number. A float is a number with a decimal point. Python keeps them as different types, even when the value looks the same. type(...).__name__ shows which one you have.",
      "steps": [
        "Store a whole number and a decimal number.",
        "Print each value with its type name.",
        "Compare the two values."
      ],
      "code": "count = 12\nprice = 2.5\nprint(\"count:\", count, type(count).__name__)\nprint(\"price:\", price, type(price).__name__)\nprint(\"sum:\", count + price)",
      "tip": "The type is about how the number is stored, not how it looks. 7 and 7.0 compare equal but are not the same type.",
      "output": "count: 12 int\nprice: 2.5 float\nsum: 14.5\n"
    },
    "task": "Set {{v:subtotal}} to {{n:7}} and {{v:price}} to {{n:3.25}}. Print each value with its type name using {{fn:type}}, then print their sum under {{s:\"sum:\"}}. Show {{out:count: 7 int\\nprice: 3.25 float\\nsum: 10.25}}.",
    "expected": "count: 7 int\nprice: 3.25 float\nsum: 10.25",
    "hint": "Use type(value).__name__ for the type name. Adding a float to an integer gives a float.",
    "require": {
      "re": /type\s*\(\s*subtotal\s*\)\.__name__[\s\S]*type\s*\(\s*price\s*\)\.__name__[\s\S]*print\s*\(\s*"sum:"/,
      "message": "Print both values with their type names, then print their sum."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "when a float appears",
    "ref": {
      "title": "when a float appears",
      "text": "Division with / always gives a float, even when the answer is whole. Floor division with // gives an integer when both inputs are integers.",
      "code": "print(\"divide:\", 7 / 2, type(7 / 2).__name__)\nprint(\"floor:\", 7 // 2, type(7 // 2).__name__)\nprint(\"mixed:\", 2 + 0.5, type(2 + 0.5).__name__)",
      "line": "Division with / always gives a float, even when the answer is whole"
    },
    "lesson": {
      "lead": "Division with / always gives a float, even when the answer is whole. Floor division with // gives an integer when both inputs are integers. A mix with a float gives a float.",
      "steps": [
        "Use / on two integers and print the type.",
        "Use // on the same numbers and print the type.",
        "Add an integer and a float and print the type."
      ],
      "code": "print(\"half:\", 9 / 3, type(9 / 3).__name__)\nprint(\"floor:\", 9 // 3, type(9 // 3).__name__)\nprint(\"mixed:\", 4 * 0.5, type(4 * 0.5).__name__)",
      "tip": "The / operator promises a float. Use // when you want a whole number of groups.",
      "output": "half: 3.0 float\nfloor: 3 int\nmixed: 2.0 float\n"
    },
    "task": "Set {{v:a}} to {{n:8}}, {{v:b}} to {{n:2}}, {{v:c}} to {{n:8}}, {{v:d}} to {{n:2}}, {{v:e}} to {{n:3}} and {{v:f}} to {{n:0.5}}. Print {{s:\"half:\"}} with {{v:a}} / {{v:b}} and its type name, {{s:\"floor:\"}} with {{v:c}} // {{v:d}} and its type name, and {{s:\"mixed:\"}} with {{v:e}} * {{v:f}} and its type name. Show {{out:half: 4.0 float\\nfloor: 4 int\\nmixed: 1.5 float}}.",
    "expected": "half: 4.0 float\nfloor: 4 int\nmixed: 1.5 float",
    "hint": "The / operator always gives a float. The // operator gives an integer when both inputs are integers.",
    "require": {
      "re": /print\s*\(\s*"half:"[\s\S]*\/\/[\s\S]*print\s*\(\s*"mixed:"/,
      "message": "Show that / gives a float, // gives an integer and a mixed operation gives a float."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the float surprise",
    "ref": {
      "title": "the float surprise",
      "text": "A float stores an approximation, not an exact decimal. 0.1 and 0.2 cannot be stored exactly, so their sum is a tiny bit more than 0.3. The printed value shows the gap.",
      "code": "total = 0.1 + 0.2\nprint(\"total:\", total)\nprint(\"same as 0.3:\", total == 0.3)\nprint(\"gap:\", total - 0.3)",
      "line": "A float stores an approximation, not an exact decimal"
    },
    "lesson": {
      "lead": "A float stores an approximation, not an exact decimal. 0.1 and 0.2 cannot be stored exactly, so their sum is a tiny bit more than 0.3. The printed value shows the gap.",
      "steps": [
        "Add 0.1 and 0.2.",
        "Compare the sum with 0.3.",
        "Print the tiny difference."
      ],
      "code": "total = 0.1 + 0.2\nprint(\"total:\", total)\nprint(\"same as 0.3:\", total == 0.3)\nprint(\"gap:\", total - 0.3)",
      "tip": "The gap is not a Python bug. It comes from storing decimal fractions in a fixed number of binary bits.",
      "output": "total: 0.30000000000000004\nsame as 0.3: False\ngap: 5.551115123125783e-17\n"
    },
    "task": "Set {{v:amount}} to {{n:0.3}} + {{n:0.6}}. Print {{s:\"total:\"}}, the value of {{v:amount}}, {{s:\"same as 0.9:\"}} with the result of {{v:amount}} == {{n:0.9}}, and {{s:\"gap:\"}} with {{v:amount}} - {{n:0.9}}. Show {{out:total: 0.8999999999999999\\nsame as 0.9: false\\ngap: -1.1102230246251565e-16}}.",
    "expected": "total: 0.8999999999999999\nsame as 0.9: false\ngap: -1.1102230246251565e-16",
    "hint": "The printed amount looks close to 0.9, but the strict comparison is false because 0.3 and 0.6 are stored as approximations.",
    "require": {
      "re": /amount\s*=\s*0\.3\s*\+\s*0\.6[\s\S]*print\s*\(\s*"total:"[\s\S]*print\s*\(\s*"gap:"/,
      "message": "Add the two fixed floats, compare with 0.9 and print the gap."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "show the gap",
    "ref": {
      "title": "show the gap",
      "text": "repr shows the shortest text that recreates the stored float. abs gives the size of the gap without its sign.",
      "code": "a = 0.1 + 0.2\nb = 0.3\nprint(\"a:\", repr(a))\nprint(\"b:\", repr(b))\nprint(\"gap:\", abs(a - b))\nprint(\"gap is small:\", abs(a - b) < 1e-12)",
      "line": "Repr shows the shortest text that recreates the stored float"
    },
    "lesson": {
      "lead": "repr shows the shortest text that recreates the stored float. abs gives the size of the gap without its sign. A small gap is normal; a large gap is a real difference.",
      "steps": [
        "Store two floats that should be equal.",
        "Print each value with repr.",
        "Print the absolute gap and check that it is small."
      ],
      "code": "a = 0.1 + 0.2\nb = 0.3\nprint(\"a:\", repr(a))\nprint(\"b:\", repr(b))\nprint(\"gap:\", abs(a - b))\nprint(\"gap is small:\", abs(a - b) < 1e-12)",
      "tip": "repr is better than print for this check. It shows the extra digits that print may hide.",
      "output": "a: 0.30000000000000004\nb: 0.3\ngap: 5.551115123125783e-17\ngap is small: True\n"
    },
    "task": "Set {{v:a}} to {{n:0.3}} + {{n:0.6}} and {{v:balance}} to {{n:0.9}}. Print {{s:\"a:\"}} with {{fn:repr}} of {{v:a}}, {{s:\"b:\"}} with {{fn:repr}} of {{v:balance}}, {{s:\"gap:\"}} with {{fn:abs}} of {{v:a}} - {{v:balance}}, and {{s:\"gap is small:\"}} with a check below {{s:\"1e-12\"}}. Show {{out:a: 0.8999999999999999\\nb: 0.9\\ngap: 1.1102230246251565e-16\\ngap is small: true}}.",
    "expected": "a: 0.8999999999999999\nb: 0.9\ngap: 1.1102230246251565e-16\ngap is small: true",
    "hint": "Use repr to see the stored digits and abs to drop the sign of the gap.",
    "require": {
      "re": /repr\s*\(\s*a\s*\)[\s\S]*repr\s*\(\s*balance\s*\)[\s\S]*abs\s*\(\s*a\s*-\s*balance\s*\)[\s\S]*1e-12/,
      "message": "Show the stored floats with repr, print the absolute gap and check that it is small."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "compare with a gap",
    "ref": {
      "title": "compare with a gap",
      "text": "Do not use == for floats that came from calculations. Pick a small gap and check that the difference is below it.",
      "code": "a = 0.1 + 0.2\nmy_cost = 0.3\ngap = 1e-9\nprint(\"equal enough:\", abs(a - my_cost) < gap)\nprint(\"too strict:\", a == my_cost)",
      "line": "Do not use == for floats that came from calculations"
    },
    "lesson": {
      "lead": "Do not use == for floats that came from calculations. Pick a small gap and check that the difference is below it. The gap is your tolerance for rounding noise.",
      "steps": [
        "Store two floats and a small gap.",
        "Compare the absolute difference with the gap.",
        "Show that strict equality gives a different answer."
      ],
      "code": "a = 0.7 + 0.1\nmy_charge = 0.8\ngap = 1e-9\nprint(\"equal enough:\", abs(a - my_charge) < gap)\nprint(\"too strict:\", a == my_charge)",
      "tip": "The gap is a choice. Use a value that is smaller than any real difference you care about.",
      "output": "equal enough: True\ntoo strict: False\n"
    },
    "task": "Set {{v:a}} to {{n:0.3}} + {{n:0.6}}, {{v:charge}} to {{n:0.9}} and {{v:gap}} to {{s:\"1e-9\"}}. Print {{s:\"equal enough:\"}} with {{fn:abs}} of {{v:a}} - {{v:charge}} compared to {{v:gap}}, and {{s:\"too strict:\"}} with {{v:a}} == {{v:charge}}. Show {{out:equal enough: true\\ntoo strict: false}}.",
    "expected": "equal enough: true\ntoo strict: false",
    "hint": "A tolerance check accepts tiny rounding noise; strict equality does not.",
    "require": {
      "re": /gap\s*=\s*1e-9[\s\S]*abs\s*\(\s*a\s*-\s*charge\s*\)\s*<\s*gap[\s\S]*a\s*==\s*charge/,
      "message": "Compare the two floats with a small gap and show the strict equality result."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "float gap you choose",
    "intro": "Pick two decimals that almost match, then test the gap and strict equality.",
    "task": "Pick your own two decimal numbers that should add to a third number but do not compare strictly equal, such as {{n:0.2}} + {{n:0.4}} and {{n:0.6}}. Set {{v:a}} to your first sum and {{v:cost}} to your target number. Set {{v:gap}} to {{fn:abs}} of {{v:a}} - {{v:cost}}. Print {{s:\"a:\"}} with {{fn:repr}} of {{v:a}}, {{s:\"b:\"}} with {{fn:repr}} of {{v:cost}}, {{s:\"type:\"}} with the type name of {{v:a}}, {{s:\"gap:\"}} with {{v:gap}}, {{s:\"within 1e-9:\"}} with {{v:gap}} < {{s:\"1e-9\"}}, and {{s:\"strict equal:\"}} with {{v:a}} == {{v:cost}}. Pick your own decimals.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bgap\s*=\s*abs\s*\(\s*a\s*-\s*cost\s*\))(?=[\s\S]*\brepr\s*\(\s*a\s*\))(?=[\s\S]*gap\s*<\s*1e-9)(?=[\s\S]*a\s*==\s*cost)(?=[\s\S]*print\s*\()/,
      "message": "Set a and cost to close decimals, find gap with abs(a - cost), then print repr, type, tolerance and strict equality."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "math.isclose",
    "ref": {
      "title": "math.isclose",
      "text": "isclose compares two floats with a tolerance. It returns true when the values are close enough.",
      "code": "import math\na = 0.1 + 0.2\nmy_fare = 0.3\nprint(\"isclose:\", math.isclose(a, my_fare))\nprint(\"strict:\", a == my_fare)",
      "line": "Isclose compares two floats with a tolerance"
    },
    "lesson": {
      "lead": "math.isclose compares two floats with a tolerance. It returns true when the values are close enough. It is clearer than writing the gap check by hand.",
      "steps": [
        "Import math.",
        "Compare two floats that should be equal with math.isclose.",
        "Show the strict equality result next to it."
      ],
      "code": "import math\na = 0.7 + 0.1\nmy_fee = 0.8\nprint(\"isclose:\", math.isclose(a, my_fee))\nprint(\"strict:\", a == my_fee)",
      "tip": "isclose uses a relative tolerance by default. It is a good first choice for calculated floats.",
      "output": "isclose: True\nstrict: False\n"
    },
    "task": "Import {{v:math}}, set {{v:a}} to {{n:0.3}} + {{n:0.6}} and {{v:fee}} to {{n:0.9}}. Print {{s:\"isclose:\"}} with {{fn:math.isclose}} of {{v:a}} and {{v:fee}}, and {{s:\"strict:\"}} with {{v:a}} == {{v:fee}}. Show {{out:isclose: true\\nstrict: false}}.",
    "expected": "isclose: true\nstrict: false",
    "hint": "math.isclose returns a bool. It uses a small relative tolerance by default.",
    "require": {
      "re": /import\s+math[\s\S]*math\.isclose\s*\(\s*a\s*,\s*fee\s*\)[\s\S]*a\s*==\s*fee/,
      "message": "Use math.isclose on the two fixed floats and show strict equality next to it."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "isclose tolerance",
    "ref": {
      "title": "isclose tolerance",
      "text": "isclose takes rel_tol and abs_tol. rel_tol scales with the size of the numbers.",
      "code": "import math\nprint(\"default:\", math.isclose(1.0, 1.000000001))\nprint(\"tight:\", math.isclose(1.0, 1.0001, rel_tol=1e-9, abs_tol=0.0))\nprint(\"loose:\", math.isclose(1.0, 1.0001, rel_tol=1e-3))",
      "line": "Isclose takes rel_tol and abs_tol"
    },
    "lesson": {
      "lead": "isclose takes rel_tol and abs_tol. rel_tol scales with the size of the numbers. abs_tol sets a fixed floor near zero. A tight tolerance rejects a difference that a loose one accepts.",
      "steps": [
        "Compare two close values with the default tolerance.",
        "Use a tight tolerance and an absolute floor of zero.",
        "Use a loose tolerance and compare the result."
      ],
      "code": "import math\nprint(\"default:\", math.isclose(2.0, 2.000000001))\nprint(\"tight:\", math.isclose(2.0, 2.001, rel_tol=1e-9, abs_tol=0.0))\nprint(\"loose:\", math.isclose(2.0, 2.001, rel_tol=1e-3))",
      "tip": "Pick the tolerance from the problem. A money check needs a much tighter rule than a sensor reading.",
      "output": "default: True\ntight: False\nloose: True\n"
    },
    "task": "Import {{v:math}}. Set {{v:a}} to {{n:3.0}} and {{v:b}} to {{n:3.0015}}. Print {{s:\"default:\"}} with {{fn:math.isclose}} of {{v:a}} and {{v:b}}, {{s:\"tight:\"}} with {{s:\"rel_tol=1e-9\"}} and {{s:\"abs_tol=0.0\"}}, and {{s:\"loose:\"}} with {{s:\"rel_tol=1e-3\"}}. Show {{out:default: false\\ntight: false\\nloose: true}}.",
    "expected": "default: false\ntight: false\nloose: true",
    "hint": "A tight tolerance rejects a gap that a loose one accepts. The default tolerance is tight.",
    "require": {
      "re": /math\.isclose\([\s\S]*rel_tol[\s\S]*rel_tol/,
      "message": "Use math.isclose with default, tight and loose tolerances on the fixed values."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "round to a whole",
    "ref": {
      "title": "round to a whole",
      "text": "round returns the nearest whole number. A value below the half point goes down; a value above it goes up.",
      "code": "print(\"round 2.4:\", round(2.4))\nprint(\"round 2.6:\", round(2.6))\nprint(\"round -2.6:\", round(-2.6))",
      "line": "Round returns the nearest whole number"
    },
    "lesson": {
      "lead": "round returns the nearest whole number. A value below the half point goes down; a value above it goes up. The result is an integer when no second argument is given.",
      "steps": [
        "Round a value below the half point.",
        "Round a value above the half point.",
        "Round a negative value and print the result."
      ],
      "code": "print(\"round 3.2:\", round(3.2))\nprint(\"round 3.8:\", round(3.8))\nprint(\"round -3.8:\", round(-3.8))",
      "tip": "round looks at the distance to the nearest whole number. The sign does not change the rule.",
      "output": "round 3.2: 3\nround 3.8: 4\nround -3.8: -4\n"
    },
    "task": "Set {{v:a}} to {{n:5.2}}, {{v:b}} to {{n:5.8}} and {{v:c}} to {{n:-5.8}}. Print {{s:\"round 5.2:\"}} with {{fn:round}} of {{v:a}}, {{s:\"round 5.8:\"}} with {{fn:round}} of {{v:b}}, and {{s:\"round -5.8:\"}} with {{fn:round}} of {{v:c}}. Show {{out:round 5.2: 5\\nround 5.8: 6\\nround -5.8: -6}}.",
    "expected": "round 5.2: 5\nround 5.8: 6\nround -5.8: -6",
    "hint": "Without a second argument, round returns the nearest whole number as an integer.",
    "require": {
      "re": /round\s*\(\s*a\s*\)[\s\S]*round\s*\(\s*b\s*\)[\s\S]*round\s*\(\s*c\s*\)/,
      "message": "Round the fixed positive and negative values to whole numbers."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "round halves",
    "ref": {
      "title": "round halves",
      "text": "A value exactly halfway between two whole numbers is a tie. Python rounds a tie to the nearest even number.",
      "code": "print(\"round 2.5:\", round(2.5))\nprint(\"round 3.5:\", round(3.5))\nprint(\"round 4.5:\", round(4.5))\nprint(\"round 5.5:\", round(5.5))",
      "line": "A value exactly halfway between two whole numbers is a tie"
    },
    "lesson": {
      "lead": "A value exactly halfway between two whole numbers is a tie. Python rounds a tie to the nearest even number. This is called banker's rounding, and it avoids always pushing totals up.",
      "steps": [
        "Round 1.5 and 2.5.",
        "Round 3.5 and 4.5.",
        "Compare the results and find the even neighbour."
      ],
      "code": "print(\"round 1.5:\", round(1.5))\nprint(\"round 2.5:\", round(2.5))\nprint(\"round 3.5:\", round(3.5))\nprint(\"round 4.5:\", round(4.5))",
      "tip": "2.5 goes down to 2, but 3.5 goes up to 4. Both results are even. That is the tie rule.",
      "output": "round 1.5: 2\nround 2.5: 2\nround 3.5: 4\nround 4.5: 4\n"
    },
    "task": "Set {{v:a}} to {{n:6.5}}, {{v:b}} to {{n:7.5}}, {{v:c}} to {{n:8.5}} and {{v:d}} to {{n:9.5}}. Print the rounded results with these labels: {{s:\"round 6.5:\"}}, {{s:\"round 7.5:\"}}, {{s:\"round 8.5:\"}} and {{s:\"round 9.5:\"}} for {{v:a}}, {{v:b}}, {{v:c}} and {{v:d}}. Show {{out:round 6.5: 6\\nround 7.5: 8\\nround 8.5: 8\\nround 9.5: 10}}.",
    "expected": "round 6.5: 6\nround 7.5: 8\nround 8.5: 8\nround 9.5: 10",
    "hint": "A tie goes to the nearest even number, so 7.5 becomes 8 and 8.5 stays 8.",
    "require": {
      "re": /round\s*\(\s*a\s*\)[\s\S]*round\s*\(\s*b\s*\)[\s\S]*round\s*\(\s*c\s*\)[\s\S]*round\s*\(\s*d\s*\)/,
      "message": "Round the four half values and show the even-neighbour result."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "round to two places",
    "ref": {
      "title": "round to two places",
      "text": "The second argument to round is the number of decimal places. round(value, 2) keeps two places.",
      "code": "value = 2.675\nprint(\"raw:\", value)\nprint(\"2 places:\", round(value, 2))\nprint(\"1 place:\", round(2.34, 1))",
      "line": "The second argument to round is the number of decimal places"
    },
    "lesson": {
      "lead": "The second argument to round is the number of decimal places. round(value, 2) keeps two places. The stored float may still be an approximation, so the printed result can surprise you.",
      "steps": [
        "Store a value with three decimal places.",
        "Round it to two places and to one place.",
        "Print the raw value and both results."
      ],
      "code": "print(\"1.005:\", round(1.005, 2))\nprint(\"3.456:\", round(3.456, 2))\nprint(\"3.454:\", round(3.454, 2))",
      "tip": "round(2.675, 2) gives 2.67 because 2.675 is stored just below the true half. Use Decimal when exact decimal places matter.",
      "output": "1.005: 1.0\n3.456: 3.46\n3.454: 3.45\n"
    },
    "task": "Set {{v:a}} to {{n:2.675}}, {{v:b}} to {{n:4.567}} and {{v:c}} to {{n:4.564}}. Print {{s:\"2.675:\"}} with {{fn:round}} of {{v:a}} to {{n:2}} places, {{s:\"4.567:\"}} with {{fn:round}} of {{v:b}} to {{n:2}} places, and {{s:\"4.564:\"}} with {{fn:round}} of {{v:c}} to {{n:2}} places. Show {{out:2.675: 2.67\\n4.567: 4.57\\n4.564: 4.56}}.",
    "expected": "2.675: 2.67\n4.567: 4.57\n4.564: 4.56",
    "hint": "The second argument is the number of decimal places. The stored float can shift a half value down.",
    "require": {
      "re": /round\s*\(\s*a\s*,\s*2\s*\)[\s\S]*round\s*\(\s*b\s*,\s*2\s*\)[\s\S]*round\s*\(\s*c\s*,\s*2\s*\)/,
      "message": "Round the fixed values to two decimal places and print each result."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "round your own fare",
    "intro": "Pick a fare with many decimals and see how rounding early changes the next step.",
    "task": "Pick your own fare with at least three decimal places, such as {{n:12.3456}}, and a whole-number multiplier from {{n:2}} to {{n:9}}, such as {{n:3}}. Set {{v:fare}} to your fare and {{v:rounded}} to {{fn:round}} of {{v:fare}} to {{n:2}} places. Print {{s:\"raw:\"}} with {{v:fare}}, {{s:\"rounded:\"}} with {{v:rounded}}, {{s:\"next uses raw:\"}} with {{v:fare}} times your multiplier rounded to {{n:2}} places, and {{s:\"next uses rounded:\"}} with {{v:rounded}} times your multiplier rounded to {{n:2}} places. Pick your own fare and multiplier.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\brounded\s*=\s*round\s*\(\s*fare\s*,\s*2\s*\))(?=[\s\S]*round\s*\(\s*fare\s*\*\s*\w+\s*,\s*2\s*\))(?=[\s\S]*round\s*\(\s*rounded\s*\*\s*\w+\s*,\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set rounded with round(fare, 2), then print the raw fare, the rounded fare and the next step from each using round(..., 2)."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "round for display",
    "ref": {
      "title": "round for display",
      "text": "Rounding for display changes the text, not the stored number. 2f shows two places and leaves the variable alone.",
      "code": "price = 19.987\nprint(\"display:\", f\"{price:.2f}\")\nprint(\"stored:\", price)\nprint(\"stored after display:\", price)",
      "line": "Rounding for display changes the text, not the stored number"
    },
    "lesson": {
      "lead": "Rounding for display changes the text, not the stored number. An f string with .2f shows two places and leaves the variable alone. Keep the full value until the final print.",
      "steps": [
        "Store a price with three decimal places.",
        "Print it with two places using an f string.",
        "Print the stored value again to show it did not change."
      ],
      "code": "value = 4.5678\nprint(\"display:\", f\"{value:.2f}\")\nprint(\"stored:\", value)\nprint(\"stored after display:\", value)",
      "tip": "The f string formats a copy for the screen. The variable keeps its full value.",
      "output": "display: 4.57\nstored: 4.5678\nstored after display: 4.5678\n"
    },
    "task": "Pick a price you like and set {{v:toll}} to it. Print it to two places with an f string, print {{v:toll}} again to show the stored number did not change, and print a short note that says formatting only changes the text.",
    "expected": "",
    "hint": "Formatting only changes the printed text. The variable keeps its full toll.",
    "require": {
      "re": /\.2f[\s\S]*print\s*\(/,
      "message": "Format your chosen toll to two places and show that the stored toll stays the same."
    },
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "Decimal from a string",
    "ref": {
      "title": "Decimal from a string",
      "text": "Decimal stores a decimal number exactly. Make one from a string, not a float.",
      "code": "from decimal import Decimal\nprice = Decimal(\"1.10\")\nprint(\"price:\", price)\nprint(\"type:\", type(price).__name__)\nprint(\"plus 2.20:\", price + Decimal(\"2.20\"))",
      "line": "Decimal stores a decimal number exactly"
    },
    "lesson": {
      "lead": "Decimal stores a decimal number exactly. Make one from a string, not a float. The string keeps the digits you typed, so Decimal(\"1.10\") is exactly one and ten hundredths.",
      "steps": [
        "Import Decimal.",
        "Make a price from a string with two decimal places.",
        "Add another price and print the exact result."
      ],
      "code": "from decimal import Decimal\nprice = Decimal(\"0.10\")\nprint(\"price:\", price)\nprint(\"type:\", type(price).__name__)\nprint(\"plus 0.20:\", price + Decimal(\"0.20\"))",
      "tip": "The quotes matter. Decimal(\"1.10\") keeps the trailing zero; Decimal(1.10) copies the float's approximation.",
      "output": "price: 0.10\ntype: Decimal\nplus 0.20: 0.30\n"
    },
    "task": "Import {{v:Decimal}} from {{v:decimal}}. Set {{v:price_text}} to {{s:\"2.30\"}}, {{v:add_text}} to {{s:\"1.40\"}} and {{v:price}} to a Decimal made from the string {{v:price_text}}. Print {{s:\"price:\"}} and {{v:price}}, {{s:\"type:\"}} and its type name, and {{s:\"plus 1.40:\"}} and {{v:price}} plus Decimal {{v:add_text}}. Show {{out:price: 2.30\\ntype: decimal\\nplus 1.40: 3.70}}.",
    "expected": "price: 2.30\ntype: decimal\nplus 1.40: 3.70",
    "hint": "Pass a string to Decimal so the exact decimal digits are kept. Add another Decimal, not a float.",
    "require": {
      "re": /Decimal\([\s\S]*Decimal\(/,
      "message": "Make a Decimal from a fixed string, print its type and add another Decimal."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "Decimal versus float",
    "ref": {
      "title": "Decimal versus float",
      "text": "Decimal(1.10) copies the float's stored approximation, including its long tail. Decimal(\"1.10\") reads the decimal text exactly. For money, always use the string form.",
      "code": "from decimal import Decimal\nprint(\"from string:\", Decimal(\"1.10\"))\nprint(\"from float:\", Decimal(1.10))\nprint(\"float sum:\", 1.10 + 2.20)\nprint(\"decimal sum:\", Decimal(\"1.10\") + Decimal(\"2.20\"))",
      "line": "Decimal(1.10) copies the float's stored approximation, including its long tail"
    },
    "lesson": {
      "lead": "Decimal(1.10) copies the float's stored approximation, including its long tail. Decimal(\"1.10\") reads the decimal text exactly. For money, always use the string form.",
      "steps": [
        "Make one Decimal from a string and one from a float.",
        "Add two floats.",
        "Add two Decimal strings and compare the printed results."
      ],
      "code": "from decimal import Decimal\nprint(\"from string:\", Decimal(\"0.10\"))\nprint(\"from float:\", Decimal(0.10))\nprint(\"float sum:\", 0.10 + 0.20)\nprint(\"decimal sum:\", Decimal(\"0.10\") + Decimal(\"0.20\"))",
      "tip": "The float form shows a long tail because it copies the binary approximation. The string form stays short and exact.",
      "output": "from string: 0.10\nfrom float: 0.1000000000000000055511151231257827021181583404541015625\nfloat sum: 0.30000000000000004\ndecimal sum: 0.30\n"
    },
    "task": "Import {{v:Decimal}} from {{v:decimal}}. Set {{v:a_text}} to {{s:\"0.20\"}} and {{v:b_text}} to {{s:\"0.40\"}}. Print {{s:\"from string:\"}} with Decimal {{v:a_text}}, {{s:\"from float:\"}} with Decimal of {{v:a_text}} converted to float, {{s:\"float sum:\"}} with float {{v:a_text}} + float {{v:b_text}}, and {{s:\"decimal sum:\"}} with Decimal {{v:a_text}} + Decimal {{v:b_text}}. Show {{out:from string: 0.20\\nfrom float: 0.200000000000000011102230246251565404236316680908203125\\nfloat sum: 0.6000000000000001\\ndecimal sum: 0.60}}.",
    "expected": "from string: 0.20\nfrom float: 0.200000000000000011102230246251565404236316680908203125\nfloat sum: 0.6000000000000001\ndecimal sum: 0.60",
    "hint": "Decimal from a float copies the binary approximation. Decimal from a string copies the exact decimal text.",
    "require": {
      "re": /Decimal\(\s*a_text\s*\)[\s\S]*Decimal\(\s*float\(\s*a_text/,
      "message": "Compare Decimal from a string and from a float, then compare the float sum with the Decimal sum."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "add prices exactly",
    "ref": {
      "title": "add prices exactly",
      "text": "Add Decimal prices with a Decimal start value. sum(prices, Decimal(\"0.00\")) keeps the running total exact. Format the final total to two places only when you print it.",
      "code": "from decimal import Decimal\nprices = [Decimal(\"1.10\"), Decimal(\"2.35\"), Decimal(\"0.99\")]\ntotal = sum(prices, Decimal(\"0.00\"))\nprint(\"prices:\", prices)\nprint(\"total:\", total)\nprint(\"two places:\", f\"{total:.2f}\")",
      "line": "Add Decimal prices with a Decimal start value"
    },
    "lesson": {
      "lead": "Add Decimal prices with a Decimal start value. sum(prices, Decimal(\"0.00\")) keeps the running total exact. Format the final total to two places only when you print it.",
      "steps": [
        "Make a list of three Decimal prices from strings.",
        "Add them with a Decimal start value.",
        "Print the list, the exact total and the two-place text."
      ],
      "code": "from decimal import Decimal\nprices = [Decimal(\"0.99\"), Decimal(\"1.25\"), Decimal(\"2.50\")]\ntotal = sum(prices, Decimal(\"0.00\"))\nprint(\"prices:\", prices)\nprint(\"total:\", total)\nprint(\"two places:\", f\"{total:.2f}\")",
      "tip": "The start value matters. sum(prices) starts at integer 0, which works here, but an explicit Decimal start makes the intent clear.",
      "output": "prices: [Decimal('0.99'), Decimal('1.25'), Decimal('2.50')]\ntotal: 4.74\ntwo places: 4.74\n"
    },
    "task": "Import {{v:Decimal}} from {{v:decimal}}. Set {{v:price_texts}} to {{s:\"1.25\"}}, {{s:\"2.40\"}} and {{s:\"0.35\"}} and {{v:start_text}} to {{s:\"0.00\"}}. Set {{v:prices}} to a list of Decimals from {{v:price_texts}}. Set {{v:rent}} with {{fn:sum}} and a Decimal start value {{v:start_text}}. Print {{s:\"prices:\"}}, {{v:prices}}, {{s:\"total:\"}}, {{v:rent}}, and {{s:\"two places:\"}} with {{v:rent}} formatted to two places. Show {{out:prices: [decimal('1.25'), decimal('2.40'), decimal('0.35')]\\ntotal: 4.00\\ntwo places: 4.00}}.",
    "expected": "prices: [decimal('1.25'), decimal('2.40'), decimal('0.35')]\ntotal: 4.00\ntwo places: 4.00",
    "hint": "Use a Decimal start value in sum. Format the total only when you print it.",
    "require": {
      "re": /sum\s*\(\s*prices\s*,\s*Decimal/,
      "message": "Add the fixed Decimal prices from strings, print the exact rent and format it to two places."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "integer cents",
    "ref": {
      "title": "integer cents",
      "text": "Money is safer as a whole number of cents. Store 199 for $1.99, not 1.99 as a float. Add and multiply whole cents, then split the total into dollars and cents only for display.",
      "code": "price_cents = 199\ncount = 3\ntotal = price_cents * count\nprint(\"cents:\", total)\nprint(\"dollars:\", total // 100)\nprint(\"cents part:\", total % 100)\nprint(\"text:\", f\"${total // 100}.{total % 100:02d}\")",
      "line": "Money is safer as a whole number of cents"
    },
    "lesson": {
      "lead": "Money is safer as a whole number of cents. Store 199 for $1.99, not 1.99 as a float. Add and multiply whole cents, then split the total into dollars and cents only for display.",
      "steps": [
        "Store a price in cents and a count.",
        "Multiply to get the total in cents.",
        "Split the total into dollars and cents for the text."
      ],
      "code": "price_cents = 250\ncount = 4\ntotal = price_cents * count\nprint(\"cents:\", total)\nprint(\"dollars:\", total // 100)\nprint(\"cents part:\", total % 100)\nprint(\"text:\", f\"${total // 100}.{total % 100:02d}\")",
      "tip": "The cents part needs two digits. The :02d format adds a leading zero when the value is below ten.",
      "output": "cents: 1000\ndollars: 10\ncents part: 0\ntext: $10.00\n"
    },
    "task": "Set {{v:price_cents}} to {{n:175}} and {{v:wage}} to {{n:6}}. Set {{v:total}} to {{v:price_cents}} * {{v:wage}}. Print {{s:\"cents:\"}} with {{v:total}}, {{s:\"dollars:\"}} with {{v:total}} // {{n:100}}, {{s:\"cents part:\"}} with {{v:total}} % {{n:100}}, and {{s:\"text:\"}} with the total formatted as dollars and two-digit cents. Show {{out:cents: 1050\\ndollars: 10\\ncents part: 50\\ntext: $10.50}}.",
    "expected": "cents: 1050\ndollars: 10\ncents part: 50\ntext: $10.50",
    "hint": "Use floor division for the dollar part, the remainder for the cents and :02d for a leading zero.",
    "require": {
      "re": /price_cents\s*=\s*175[\s\S]*total\s*=\s*price_cents\s*\*\s*wage[\s\S]*total\s*\/\/\s*100[\s\S]*total\s*%\s*100[\s\S]*02d/,
      "message": "Multiply the fixed price in cents, split the total and format the dollar text."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "decimal fare and cents",
    "intro": "Pick your own dollar amounts and wallet, then use Decimal and a float closeness check.",
    "task": "Pick your own three dollar amounts with cents, such as {{s:\"4.15\"}}, {{s:\"2.60\"}} and {{s:\"0.85\"}}, and a wallet amount larger than their total, such as {{s:\"10.00\"}}. Import {{v:Decimal}} from {{v:decimal}} and import {{v:math}}. Set {{v:amounts}} to Decimals from your amount texts. Set {{v:total}} to their sum with {{fn:sum}} and a Decimal start {{s:\"0.00\"}}. Set {{v:change}} to your wallet Decimal minus {{v:total}} and {{v:cents}} to {{fn:int}} of {{v:total}} * {{n:100}}. Check whether the float sum of the same texts is close to {{v:total}} with {{fn:math.isclose}}. Print {{s:\"amounts:\"}} and the list, {{s:\"total:\"}} and the total, {{s:\"cents:\"}} and the cents, {{s:\"change:\"}} and the change to two places, then {{s:\"float close:\"}} and the check. Pick your own amounts and wallet.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*Decimal\s*\(\s*[\"']?)(?=[\s\S]*sum\s*\([^)]*Decimal\s*\()[\s\S]*?/,
      "message": "Use Decimal from your amount texts, sum with a Decimal start, compute change and integer cents, and check the float sum with math.isclose."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "add cents",
    "ref": {
      "title": "add cents",
      "text": "A list of integer cents adds with plain sum. The result is still cents.",
      "code": "prices = [199, 250, 35]\ntotal = sum(prices)\nprint(\"prices:\", prices)\nprint(\"total cents:\", total)\nprint(\"dollars and cents:\", total // 100, total % 100)",
      "line": "A list of integer cents adds with plain sum"
    },
    "lesson": {
      "lead": "A list of integer cents adds with plain sum. The result is still cents. Keep it as cents until the final print, then split it into dollars and cents.",
      "steps": [
        "Store three prices in cents.",
        "Add them with sum.",
        "Print the total in cents and as dollars and cents."
      ],
      "code": "prices = [99, 125, 250]\ntotal = sum(prices)\nprint(\"prices:\", prices)\nprint(\"total cents:\", total)\nprint(\"dollars and cents:\", total // 100, total % 100)",
      "tip": "The sum stays an integer. There is no float step, so there is no float gap.",
      "output": "prices: [99, 125, 250]\ntotal cents: 474\ndollars and cents: 4 74\n"
    },
    "task": "Set {{v:prices}} to a list of {{n:149}}, {{n:275}} and {{n:80}}. Set {{v:stipend}} to {{fn:sum}} of {{v:prices}}. Print {{s:\"prices:\"}}, {{v:prices}}, {{s:\"total cents:\"}}, {{v:stipend}}, and {{s:\"dollars and cents:\"}} with {{v:stipend}} // {{n:100}} and {{v:stipend}} % {{n:100}}. Show {{out:prices: [149, 275, 80]\\ntotal cents: 504\\ndollars and cents: 5 4}}.",
    "expected": "prices: [149, 275, 80]\ntotal cents: 504\ndollars and cents: 5 4",
    "hint": "Keep the prices as whole cents. Split the total only when you print it.",
    "require": {
      "re": /prices\s*=\s*\[\s*149\s*,\s*275\s*,\s*80\s*\][\s\S]*stipend\s*=\s*sum\s*\(\s*prices\s*\)[\s\S]*stipend\s*\/\/\s*100[\s\S]*stipend\s*%\s*100/,
      "message": "Add the fixed prices in cents and print the total and its dollar and cent parts."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "format cents",
    "ref": {
      "title": "format cents",
      "text": "A money function turns integer cents into text with two decimal places. Floor division gives the dollars; the remainder gives the cents.",
      "code": "def money(cents):\n    return f\"${cents // 100}.{cents % 100:02d}\"\nprint(\"one:\", money(5))\nprint(\"two:\", money(199))\nprint(\"three:\", money(1000))",
      "line": "A money function turns integer cents into text with two decimal places"
    },
    "lesson": {
      "lead": "A money function turns integer cents into text with two decimal places. Floor division gives the dollars; the remainder gives the cents. The :02d format keeps a leading zero.",
      "steps": [
        "Define money(cents) that returns a dollar string.",
        "Use // for dollars and % for cents.",
        "Print three fixed amounts, including one below a dollar."
      ],
      "code": "def money(cents):\n    return f\"${cents // 100}.{cents % 100:02d}\"\nprint(\"one:\", money(7))\nprint(\"two:\", money(250))\nprint(\"three:\", money(12345))",
      "tip": "The function returns text. It does not change the integer cents you pass in.",
      "output": "one: $0.07\ntwo: $2.50\nthree: $123.45\n"
    },
    "task": "Define {{fn:money}} that takes {{v:cents}} and returns a dollar string with two decimal places. Call it with {{n:9}}, {{n:305}} and {{n:10050}} under the labels {{s:\"one:\"}}, {{s:\"two:\"}} and {{s:\"three:\"}}. Show {{out:one: $0.09\\ntwo: $3.05\\nthree: $100.50}}.",
    "expected": "one: $0.09\ntwo: $3.05\nthree: $100.50",
    "hint": "Use // for the dollar part and % with :02d for the cents. The format string starts with a literal dollar sign.",
    "require": {
      "re": /def\s+money\s*\(\s*cents\s*\)[\s\S]*cents\s*\/\/\s*100[\s\S]*cents\s*%\s*100[\s\S]*(?:02d|\.2d)[\s\S]*print/,
      "message": "Define a money formatter from integer cents and print three fixed amounts."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "split with floor and remainder",
    "ref": {
      "title": "split with floor and remainder",
      "text": "Floor division // gives the whole part of a split. The remainder % gives what is left over.",
      "code": "total = 1000\nparts = 3\neach = total // parts\nleft = total % parts\nprint(\"each:\", each)\nprint(\"left:\", left)\nprint(\"check:\", each * parts + left)",
      "line": "Floor division // gives the whole part of a split"
    },
    "lesson": {
      "lead": "Floor division // gives the whole part of a split. The remainder % gives what is left over. Together they let you share an amount without losing a cent.",
      "steps": [
        "Split 1000 cents into 3 parts.",
        "Print the whole part and the remainder.",
        "Check that the parts plus the remainder give the total."
      ],
      "code": "total = 100\nparts = 6\neach = total // parts\nleft = total % parts\nprint(\"each:\", each)\nprint(\"left:\", left)\nprint(\"check:\", each * parts + left)",
      "tip": "The check is the important line. It proves the split did not lose or invent a cent.",
      "output": "each: 16\nleft: 4\ncheck: 100\n"
    },
    "task": "Set {{v:bonus}} to {{n:140}} and {{v:parts}} to {{n:8}}. Set {{v:each}} to {{v:bonus}} // {{v:parts}} and {{v:rebate}} to {{v:bonus}} % {{v:parts}}. Print {{s:\"each:\"}}, {{v:each}}, {{s:\"left:\"}}, {{v:rebate}}, and {{s:\"check:\"}} with {{v:each}} * {{v:parts}} + {{v:rebate}}. Show {{out:each: 17\\nleft: 4\\ncheck: 140}}.",
    "expected": "each: 17\nleft: 4\ncheck: 140",
    "hint": "Floor division gives the whole share. The remainder is the few cents rebate over.",
    "require": {
      "re": /bonus\s*=\s*140[\s\S]*parts\s*=\s*8[\s\S]*each\s*=\s*bonus\s*\/\/\s*parts[\s\S]*rebate\s*=\s*bonus\s*%\s*parts[\s\S]*each\s*\*\s*parts\s*\+\s*rebate/,
      "message": "Split the fixed bonus with // and % and check that the parts plus the remainder make the total."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "negative division",
    "ref": {
      "title": "negative division",
      "text": "With negative numbers, // rounds down toward negative infinity, not toward zero. The remainder keeps the sign of the divisor.",
      "code": "print(\"7 // 2:\", 7 // 2, \"7 % 2:\", 7 % 2)\nprint(\"-7 // 2:\", -7 // 2, \"-7 % 2:\", -7 % 2)\nprint(\"7 // -2:\", 7 // -2, \"7 % -2:\", 7 % -2)",
      "line": "With negative numbers, // rounds down toward negative infinity, not toward zero"
    },
    "lesson": {
      "lead": "With negative numbers, // rounds down toward negative infinity, not toward zero. The remainder keeps the sign of the divisor. The identity each * parts + left still holds.",
      "steps": [
        "Print floor division and remainder for two positive numbers.",
        "Repeat with a negative dividend.",
        "Repeat with a negative divisor and compare the signs."
      ],
      "code": "print(\"-9 // 4:\", -9 // 4, \"-9 % 4:\", -9 % 4)\nprint(\"9 // -4:\", 9 // -4, \"9 % -4:\", 9 % -4)\nprint(\"check:\", (-9 // 4) * 4 + (-9 % 4))",
      "tip": "Floor division goes down, so -7 // 2 is -4, not -3. The remainder then makes the identity true.",
      "output": "-9 // 4: -3 -9 % 4: 3\n9 // -4: -3 9 % -4: -3\ncheck: -9\n"
    },
    "task": "Set {{v:a}} to {{n:-11}}, {{v:b}} to {{n:5}}, {{v:c}} to {{n:11}} and {{v:d}} to {{n:-5}}. Print {{s:\"-11 // 5:\"}} with {{v:a}} // {{v:b}}, {{s:\"-11 % 5:\"}} with {{v:a}} % {{v:b}}, {{s:\"11 // -5:\"}} with {{v:c}} // {{v:d}}, and {{s:\"11 % -5:\"}} with {{v:c}} % {{v:d}}. Print {{s:\"check:\"}} with the floor quotient times {{v:b}} plus the remainder. Show {{out:-11 // 5: -3 -11 % 5: 4\\n11 // -5: -3 11 % -5: -4\\ncheck: -11}}.",
    "expected": "-11 // 5: -3 -11 % 5: 4\n11 // -5: -3 11 % -5: -4\ncheck: -11",
    "hint": "Floor division goes down to the next whole number. The remainder then keeps the identity true.",
    "require": {
      "re": /\/\/[\s\S]*%[\s\S]*check/,
      "message": "Show floor division and remainder with negative values, then check the identity."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "big integers",
    "ref": {
      "title": "big integers",
      "text": "A Python integer can grow as large as memory allows. It does not overflow at a fixed size.",
      "code": "big = 10 ** 30\nprint(\"big:\", big)\nprint(\"digits:\", len(str(big)))\nprint(\"plus one:\", big + 1)",
      "line": "A Python integer can grow as large as memory allows"
    },
    "lesson": {
      "lead": "A Python integer can grow as large as memory allows. It does not overflow at a fixed size. You can count its digits with len(str(value)) and keep adding without losing precision.",
      "steps": [
        "Make a large integer with a power of ten.",
        "Print the value and its digit count.",
        "Add one and print the exact result."
      ],
      "code": "big = 2 ** 100\nprint(\"big:\", big)\nprint(\"digits:\", len(str(big)))\nprint(\"plus one:\", big + 1)",
      "tip": "The plus one changes only the last digit. No digits are lost at the end.",
      "output": "big: 1267650600228229401496703205376\ndigits: 31\nplus one: 1267650600228229401496703205377\n"
    },
    "task": "Set {{v:big}} to {{n:3}} ** {{n:40}}. Print {{s:\"big:\"}}, {{v:big}}, {{s:\"digits:\"}} with {{fn:len}} of the string form of {{v:big}}, and {{s:\"plus one:\"}} with {{v:big}} + {{n:1}}. Show {{out:big: 12157665459056928801\\ndigits: 20\\nplus one: 12157665459056928802}}.",
    "expected": "big: 12157665459056928801\ndigits: 20\nplus one: 12157665459056928802",
    "hint": "Python integers grow as needed. Convert to a string and take its length to count the digits.",
    "require": {
      "re": /big\s*=\s*3\s*\*\*\s*40[\s\S]*len\s*\(\s*str\s*\(\s*big\s*\)\s*\)[\s\S]*big\s*\+\s*1/,
      "message": "Make the large integer, print it, count its digits and add one exactly."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "split your own bill",
    "intro": "Pick your own total in cents and number of people, then split and prove the total.",
    "task": "Pick your own total in cents (at least {{n:500}}) and your own number of people (at least {{n:3}}). Set {{v:refund}} to your total cents and {{v:people}} to your number of people. Set {{v:each}} to {{v:refund}} // {{v:people}} and {{v:left}} to {{v:refund}} % {{v:people}}. Format {{v:each}} as dollars and two-digit cents too. Print {{s:\"total cents:\"}} with {{v:refund}}, {{s:\"each:\"}} with {{v:each}}, {{s:\"left:\"}} with {{v:left}}, {{s:\"each text:\"}} with the formatted share, and {{s:\"check:\"}} with {{v:each}} * {{v:people}} + {{v:left}}. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\beach\s*=\s*refund\s*\/\/\s*people)(?=[\s\S]*\bleft\s*=\s*refund\s*%\s*people)(?=[\s\S]*\.2f)(?=[\s\S]*each\s*\*\s*people\s*\+\s*left)(?=[\s\S]*print\s*\()/,
      "message": "Use // and % to split refund among people, format each share as dollars with .2f, and print the add-up check."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "multiply big exactly",
    "ref": {
      "title": "multiply big exactly",
      "text": "Python multiplies large integers exactly. The product keeps every digit, and dividing it back by one factor returns the other factor.",
      "code": "a = 123456789\nmy_credit = 987654321\nproduct = a * my_credit\nprint(\"product:\", product)\nprint(\"digits:\", len(str(product)))\nprint(\"check:\", product // my_credit == a)",
      "line": "Python multiplies large integers exactly"
    },
    "lesson": {
      "lead": "Python multiplies large integers exactly. The product keeps every digit, and dividing it back by one factor returns the other factor. There is no rounding step.",
      "steps": [
        "Multiply two large integers.",
        "Print the product and its digit count.",
        "Divide the product back and check the original factor."
      ],
      "code": "a = 99991\nmy_refund = 100003\nproduct = a * my_refund\nprint(\"product:\", product)\nprint(\"digits:\", len(str(product)))\nprint(\"check:\", product // my_refund == a)",
      "tip": "The check uses floor division. For an exact product, the division returns the original integer with no remainder.",
      "output": "product: 9999399973\ndigits: 10\ncheck: True\n"
    },
    "task": "Set {{v:a}} to {{n:123457}} and {{v:debit}} to {{n:654321}}. Set {{v:product}} to {{v:a}} * {{v:debit}}. Print {{s:\"product:\"}}, {{v:product}}, {{s:\"digits:\"}} with {{fn:len}} of its string form, and {{s:\"check:\"}} with {{v:product}} // {{v:a}} == {{v:debit}}. Show {{out:product: 80780507697\\ndigits: 11\\ncheck: true}}.",
    "expected": "product: 80780507697\ndigits: 11\ncheck: true",
    "hint": "Integer multiplication keeps every digit. Divide the product back by one factor to check it.",
    "require": {
      "re": /a\s*=\s*123457[\s\S]*debit\s*=\s*654321[\s\S]*product\s*=\s*a\s*\*\s*debit[\s\S]*len\s*\(\s*str\s*\(\s*product\s*\)\s*\)[\s\S]*product\s*\/\/\s*a\s*==\s*debit/,
      "message": "Multiply the fixed large integers, print the product and digit count, then check the division."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "part over whole",
    "ref": {
      "title": "part over whole",
      "text": "A percentage starts as a share: part divided by whole. Multiply the share by 100 to get percent.",
      "code": "part = 25\nwhole = 200\nshare = part / whole\nprint(\"share:\", share)\nprint(\"percent:\", share * 100)\nprint(\"text:\", f\"{share:.1%}\")",
      "line": "A percentage starts as a share: part divided by whole"
    },
    "lesson": {
      "lead": "A percentage starts as a share: part divided by whole. Multiply the share by 100 to get percent. An f string with .1% does both steps and adds the percent sign.",
      "steps": [
        "Divide a part by a whole.",
        "Multiply the share by 100 for percent.",
        "Print the share, the percent and the formatted text."
      ],
      "code": "part = 45\nwhole = 300\nshare = part / whole\nprint(\"share:\", share)\nprint(\"percent:\", share * 100)\nprint(\"text:\", f\"{share:.1%}\")",
      "tip": "The share is a fraction between 0 and 1. The percent is that fraction times 100.",
      "output": "share: 0.15\npercent: 15.0\ntext: 15.0%\n"
    },
    "task": "Set {{v:part}} to {{n:28}} and {{v:whole}} to {{n:80}}. Set {{v:share}} to {{v:part}} / {{v:whole}}. Print {{s:\"share:\"}}, {{v:share}}, {{s:\"percent:\"}} with {{v:share}} * {{n:100}}, and {{s:\"text:\"}} with {{v:share}} formatted as a one-place percent. Show {{out:share: 0.35\\npercent: 35.0\\ntext: 35.0%}}.",
    "expected": "share: 0.35\npercent: 35.0\ntext: 35.0%",
    "hint": "The share is a fraction. Multiply by 100 for percent, or let the .1% format do it for you.",
    "require": {
      "re": /part\s*=\s*28[\s\S]*whole\s*=\s*80[\s\S]*share\s*=\s*part\s*\/\s*whole[\s\S]*share\s*\*\s*100[\s\S]*\.1%/,
      "message": "Compute the fixed share, print the percent and format it with one decimal place."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "adding percentages",
    "ref": {
      "title": "adding percentages",
      "text": "Two 10% raises do not equal one 20% raise. The second raise applies to the new, larger value.",
      "code": "start = 100\nmy_deposit = start * 1.10\nsecond = my_deposit * 1.10\nprint(\"after two 10% raises:\", second)\nprint(\"simple sum:\", start * 1.20)\nprint(\"gap:\", second - start * 1.20)",
      "line": "Two 10% raises do not equal one 20% raise"
    },
    "lesson": {
      "lead": "Two 10% raises do not equal one 20% raise. The second raise applies to the new, larger value. Percentages compound, so the results differ.",
      "steps": [
        "Apply a 10% raise twice to a fixed start value.",
        "Compare it with one 20% raise.",
        "Print the gap between the two results."
      ],
      "code": "start = 200\nmy_debit = start * 1.10\nsecond = my_debit * 1.10\nprint(\"after two 10% raises:\", second)\nprint(\"simple sum:\", start * 1.20)\nprint(\"gap:\", second - start * 1.20)",
      "tip": "The gap is the extra amount that comes from raising the already raised value. Do not add percentages unless the base stays the same.",
      "output": "after two 10% raises: 242.00000000000006\nsimple sum: 240.0\ngap: 2.000000000000057\n"
    },
    "task": "Set {{v:deposit}} to {{n:400}}. Set {{v:quota}} to {{v:deposit}} * {{s:\"1.10\"}} and {{v:share}} to {{v:quota}} * {{s:\"1.10\"}}. Print {{s:\"after two 10% raises:\"}} with {{v:share}}, {{s:\"simple sum:\"}} with {{v:deposit}} * {{s:\"1.20\"}}, and {{s:\"gap:\"}} with {{v:share}} - {{v:deposit}} * {{s:\"1.20\"}}. Show {{out:after two 10% raises: 484.0000000000001\\nsimple sum: 480.0\\ngap: 4.000000000000114}}.",
    "expected": "after two 10% raises: 484.0000000000001\nsimple sum: 480.0\ngap: 4.000000000000114",
    "hint": "The second raise uses the already raised value. That is why it is bigger than one 20% raise.",
    "require": {
      "re": /deposit\s*=\s*400[\s\S]*quota\s*=\s*deposit\s*\*\s*1\.10[\s\S]*share\s*=\s*quota\s*\*\s*1\.10[\s\S]*deposit\s*\*\s*1\.20[\s\S]*gap/,
      "message": "Apply two fixed 10% raises, compare with one 20% raise and print the gap."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "percentage change",
    "ref": {
      "title": "percentage change",
      "text": "Percentage change compares the difference with the old value. Subtract old from new, divide by old, then multiply by 100.",
      "code": "old = 80\nnew = 100\nchange = (new - old) / old\nprint(\"change:\", change)\nprint(\"percent:\", change * 100)\nprint(\"text:\", f\"{change:+.1%}\")",
      "line": "Percentage change compares the difference with the old value"
    },
    "lesson": {
      "lead": "Percentage change compares the difference with the old value. Subtract old from new, divide by old, then multiply by 100. A negative result means a fall.",
      "steps": [
        "Store an old value and a new value.",
        "Divide the difference by the old value.",
        "Print the change, the percent and the signed text."
      ],
      "code": "old = 50\nnew = 40\nchange = (new - old) / old\nprint(\"change:\", change)\nprint(\"percent:\", change * 100)\nprint(\"text:\", f\"{change:+.1%}\")",
      "tip": "The plus sign in :+.1% shows a rise or a fall. The old value is the base, not the new one.",
      "output": "change: -0.2\npercent: -20.0\ntext: -20.0%\n"
    },
    "task": "Set {{v:portion}} to {{n:80}} and {{v:ration}} to {{n:100}}. Set {{v:change}} to the difference {{v:ration}} - {{v:portion}} divided by {{v:portion}}. Print {{s:\"change:\"}}, {{v:change}}, {{s:\"percent:\"}} with {{v:change}} * {{n:100}}, and {{s:\"text:\"}} with {{v:change}} formatted with a sign and one decimal place as a percent. Show {{out:change: 0.25\\npercent: 25.0\\ntext: +25.0%}}.",
    "expected": "change: 0.25\npercent: 25.0\ntext: +25.0%",
    "hint": "The old value is the base. The plus flag in the percent format shows a rise with a plus sign.",
    "require": {
      "re": /portion\s*=\s*80[\s\S]*ration\s*=\s*100[\s\S]*change\s*=\s*\(\s*ration\s*-\s*portion\s*\)\s*\/\s*portion[\s\S]*\.1%/,
      "message": "Compute the fixed percentage change from the old and ration values and print the signed text."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "round once at the end",
    "ref": {
      "title": "round once at the end",
      "text": "Keep the full value through the calculation. Round only the final result you show.",
      "code": "part = 1\nwhole = 3\nshare = part / whole\nprint(\"raw percent:\", share * 100)\nprint(\"rounded once:\", round(share * 100, 1))\nprint(\"text:\", f\"{share:.1%}\")",
      "line": "Keep the full value through the calculation"
    },
    "lesson": {
      "lead": "Keep the full value through the calculation. Round only the final result you show. Rounding early can change the next step and make the report disagree with itself.",
      "steps": [
        "Divide a fixed part by a fixed whole.",
        "Print the raw percent and one rounded result.",
        "Print the formatted text and compare the two."
      ],
      "code": "part = 2\nwhole = 7\nshare = part / whole\nprint(\"raw percent:\", share * 100)\nprint(\"rounded once:\", round(share * 100, 1))\nprint(\"text:\", f\"{share:.1%}\")",
      "tip": "The raw value stays available for later work. The rounded value is only for the line you show.",
      "output": "raw percent: 28.57142857142857\nrounded once: 28.6\ntext: 28.6%\n"
    },
    "task": "Set {{v:part}} to {{n:5}} and {{v:whole}} to {{n:9}}. Set {{v:share}} to {{v:part}} / {{v:whole}}. Print {{s:\"raw percent:\"}} with {{v:share}} * {{n:100}}, {{s:\"rounded once:\"}} with that percent rounded to {{n:1}} place, and {{s:\"text:\"}} with {{v:share}} formatted as a one-place percent. Show {{out:raw percent: 55.55555555555556\\nrounded once: 55.6\\ntext: 55.6%}}.",
    "expected": "raw percent: 55.55555555555556\nrounded once: 55.6\ntext: 55.6%",
    "hint": "Keep the full share for the calculation. Round only the printed line and let the format handle display.",
    "require": {
      "re": /part\s*=\s*5[\s\S]*whole\s*=\s*9[\s\S]*share\s*=\s*part\s*\/\s*whole[\s\S]*round\s*\(\s*share\s*\*\s*100\s*,\s*1\s*\)[\s\S]*\.1%/,
      "message": "Keep the fixed share exact, print the raw percent, one rounded result and the formatted text."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your percent report",
    "intro": "Pick your own part, whole and budget change, then print formatted percentages.",
    "task": "Pick your own part and whole (whole above {{n:0}}), and your own allowance and budget (allowance above {{n:0}}). Set {{v:part}}, {{v:whole}}, {{v:allowance}} and {{v:budget}} to your numbers. Set {{v:share}} to {{v:part}} / {{v:whole}}. Set {{v:change}} to the difference between {{v:budget}} and {{v:allowance}} divided by {{v:allowance}}. Print {{s:\"share:\"}} with {{v:share}}, {{s:\"percent:\"}} with {{v:share}} as a one-place percent, {{s:\"change:\"}} with {{v:change}} as a signed one-place percent, and {{s:\"rounded once:\"}} with {{v:share}} * {{n:100}} rounded to {{n:1}} place. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bshare\s*=\s*part\s*\/\s*whole)(?=[\s\S]*\bchange\s*=\s*\(\s*budget\s*-\s*allowance\s*\)\s*\/\s*allowance)(?=[\s\S]*\.1%)(?=[\s\S]*round\s*\(\s*share\s*\*\s*100\s*,\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set share and change from your own numbers, print share, one-place percentages with % and the signed change, and round share * 100 to 1 place."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "average with sum and len",
    "ref": {
      "title": "average with sum and len",
      "text": "An average is the total divided by the count. sum gives the total; len gives the count.",
      "code": "values = [10, 20, 30, 40]\ntotal = sum(values)\ncount = len(values)\naverage = total / count\nprint(\"total:\", total)\nprint(\"count:\", count)\nprint(\"average:\", average)",
      "line": "An average is the total divided by the count"
    },
    "lesson": {
      "lead": "An average is the total divided by the count. sum gives the total; len gives the count. The division uses /, so the average is a float even when it is whole.",
      "steps": [
        "Store a fixed list of numbers.",
        "Get the total and the count.",
        "Divide the total by the count and print all three."
      ],
      "code": "values = [4, 8, 10, 14]\ntotal = sum(values)\ncount = len(values)\naverage = total / count\nprint(\"total:\", total)\nprint(\"count:\", count)\nprint(\"average:\", average)",
      "tip": "The average is a single number that stands for the list. It does not show how the values are spread.",
      "output": "total: 36\ncount: 4\naverage: 9.0\n"
    },
    "task": "Set {{v:reserve}} to a list of {{n:6}}, {{n:9}}, {{n:12}} and {{n:15}}. Set {{v:fund}} to {{fn:sum}} of {{v:reserve}}, {{v:purse}} to {{fn:len}} of {{v:reserve}}, and {{v:average}} to {{v:fund}} / {{v:purse}}. Print {{s:\"total:\"}}, {{v:fund}}, {{s:\"count:\"}}, {{v:purse}}, and {{s:\"average:\"}}, {{v:average}}. Show {{out:total: 42\\ncount: 4\\naverage: 10.5}}.",
    "expected": "total: 42\ncount: 4\naverage: 10.5",
    "hint": "sum gives the total and len gives the count. Division with / returns a float.",
    "require": {
      "re": /reserve\s*=\s*\[\s*6\s*,\s*9\s*,\s*12\s*,\s*15\s*\][\s\S]*fund\s*=\s*sum\s*\(\s*reserve\s*\)[\s\S]*purse\s*=\s*len\s*\(\s*reserve\s*\)[\s\S]*average\s*=\s*fund\s*\/\s*purse/,
      "message": "Compute the fixed average with sum and len and print the total, purse and average."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "empty average",
    "ref": {
      "title": "empty average",
      "text": "An empty list has no average. len is zero, and division by zero stops the program.",
      "code": "values = []\nif values:\n    average = sum(values) / len(values)\n    print(\"average:\", average)\nelse:\n    print(\"average: no values\")",
      "line": "An empty list has no average"
    },
    "lesson": {
      "lead": "An empty list has no average. len is zero, and division by zero stops the program. Check the list first and print a clear line instead.",
      "steps": [
        "Start with an empty list.",
        "Check the list before dividing.",
        "Print a clear line when there are no values."
      ],
      "code": "values = []\nif values:\n    average = sum(values) / len(values)\n    print(\"average:\", average)\nelse:\n    print(\"average: no values\")\nvalues = [5]\nprint(\"average with one value:\", sum(values) / len(values))",
      "tip": "An empty list is false in an if check. The guard keeps the division safe.",
      "output": "average: no values\naverage with one value: 5.0\n"
    },
    "task": "Set {{v:empty_wallet}} to an empty list and {{v:pair}} to {{n:12}} and {{n:18}}. Set {{v:wallet}} to {{v:empty_wallet}}. If it has wallet, print {{s:\"average:\"}} with {{fn:sum}} divided by {{fn:len}}; otherwise print {{s:\"average: no values\"}}. Then set {{v:wallet}} to {{v:pair}} and print {{s:\"average with two values:\"}} with its average. Show {{out:average: no values\\naverage with two values: 15.0}}.",
    "expected": "average: no values\naverage with two values: 15.0",
    "hint": "An empty list is false in an if check. Guard the division, then try a list with two values.",
    "require": {
      "re": /if\s+wallet[\s\S]*sum\s*\(\s*wallet\s*\)\s*\/\s*len\s*\(\s*wallet\s*\)/,
      "message": "Guard the empty list before dividing, then print the average of two values."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "median with sorted",
    "ref": {
      "title": "median with sorted",
      "text": "The median is the middle value after sorting. For an odd count, it is the value at len // 2.",
      "code": "values = [9, 1, 5, 3, 7]\nordered = sorted(values)\nmiddle = len(ordered) // 2\nmedian = ordered[middle]\nprint(\"ordered:\", ordered)\nprint(\"middle index:\", middle)\nprint(\"median:\", median)",
      "line": "The median is the middle value after sorting"
    },
    "lesson": {
      "lead": "The median is the middle value after sorting. For an odd count, it is the value at len // 2. Sorting first is the important step; the original list may be in any order.",
      "steps": [
        "Store a fixed list in mixed order.",
        "Sort a copy and find the middle index.",
        "Print the ordered list, the index and the median."
      ],
      "code": "values = [12, 4, 8, 2, 10, 6]\nordered = sorted(values)\nmiddle = len(ordered) // 2\nmedian = ordered[middle]\nprint(\"ordered:\", ordered)\nprint(\"middle index:\", middle)\nprint(\"median:\", median)",
      "tip": "sorted returns a new list. The original values stay in their first order.",
      "output": "ordered: [2, 4, 6, 8, 10, 12]\nmiddle index: 3\nmedian: 8\n"
    },
    "task": "Set {{v:till}} to a list of {{n:15}}, {{n:3}}, {{n:9}}, {{n:21}}, {{n:7}}, {{n:12}} and {{n:18}}. Set {{v:ordered}} to {{fn:sorted}} of {{v:till}}, {{v:middle}} to {{fn:len}} of {{v:ordered}} // {{n:2}}, and {{v:median}} to {{v:ordered}} at index {{v:middle}}. Print {{s:\"ordered:\"}}, {{v:ordered}}, {{s:\"middle index:\"}}, {{v:middle}}, and {{s:\"median:\"}}, {{v:median}}. Show {{out:ordered: [3, 7, 9, 12, 15, 18, 21]\\nmiddle index: 3\\nmedian: 12}}.",
    "expected": "ordered: [3, 7, 9, 12, 15, 18, 21]\nmiddle index: 3\nmedian: 12",
    "hint": "Sort a copy first. For an odd count, the middle index is len divided by 2 with floor division.",
    "require": {
      "re": /ordered\s*=\s*sorted\s*\(\s*till\s*\)[\s\S]*middle\s*=\s*len\s*\(\s*ordered\s*\)\s*\/\/\s*2[\s\S]*median\s*=\s*ordered\s*\[\s*middle\s*\]/,
      "message": "Sort the fixed list, find the middle index and print the ordered list and median."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "average hides a huge value",
    "ref": {
      "title": "average hides a huge value",
      "text": "One huge value can pull the average far from the rest. The average is still correct, but it no longer describes a typical value.",
      "code": "values = [10, 10, 10, 1000]\naverage = sum(values) / len(values)\nprint(\"average:\", average)\nprint(\"most values:\", 10)\nprint(\"one huge value:\", 1000)",
      "line": "One huge value can pull the average far from the rest"
    },
    "lesson": {
      "lead": "One huge value can pull the average far from the rest. The average is still correct, but it no longer describes a typical value. Print the average next to the values so the reader can see why.",
      "steps": [
        "Store three small values and one huge value.",
        "Compute the average.",
        "Print the average and the two contrasting values."
      ],
      "code": "values = [5, 5, 5, 500]\naverage = sum(values) / len(values)\nprint(\"average:\", average)\nprint(\"most values:\", 5)\nprint(\"one huge value:\", 500)",
      "tip": "The average is not wrong. It is a summary, and a summary can hide the shape of the data.",
      "output": "average: 128.75\nmost values: 5\none huge value: 500\n"
    },
    "task": "Set {{v:jar}} to a list of {{n:8}}, {{n:8}}, {{n:8}} and {{n:400}}. Set {{v:average}} to {{fn:sum}} of {{v:jar}} divided by {{fn:len}} of {{v:jar}}. Print {{s:\"average:\"}}, {{v:average}}, {{s:\"most values:\"}}, {{n:8}}, and {{s:\"one huge value:\"}}, {{n:400}}. Show {{out:average: 106.0\\nmost values: 8\\none huge value: 400}}.",
    "expected": "average: 106.0\nmost values: 8\none huge value: 400",
    "hint": "One large value pulls the average far from the common value. Show both so the reader can see why.",
    "require": {
      "re": /jar\s*=\s*\[\s*8\s*,\s*8\s*,\s*8\s*,\s*400\s*\][\s\S]*average\s*=\s*sum\s*\(\s*jar\s*\)\s*\/\s*len\s*\(\s*jar\s*\)[\s\S]*one\s+huge\s+value/,
      "message": "Show the fixed average next to the common value and the huge value that pulls it."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "format your own numbers",
    "ref": {
      "title": "thousands separators",
      "text": "An f string with a comma adds thousands separators. 2f after the comma to keep two decimal places.",
      "code": "value = 1234567.891\nprint(\"plain:\", value)\nprint(\"thousands:\", f\"{value:,.2f}\")\nprint(\"whole thousands:\", f\"{1234567:,}\")",
      "line": "An f string with a comma adds thousands separators"
    },
    "lesson": {
      "lead": "An f string with a comma adds thousands separators. Add .2f after the comma to keep two decimal places. The comma is for reading; it does not change the number.",
      "steps": [
        "Store a large value with decimals.",
        "Format it with a comma and two places.",
        "Format a whole number with a comma and no decimals."
      ],
      "code": "value = 9876543.21\nprint(\"plain:\", value)\nprint(\"thousands:\", f\"{value:,.2f}\")\nprint(\"whole thousands:\", f\"{9876543:,}\")",
      "tip": "The comma goes before the decimal part. The format string controls both the separators and the places.",
      "output": "plain: 9876543.21\nthousands: 9,876,543.21\nwhole thousands: 9,876,543\n"
    },
    "task": "Pick a large number with decimals and set {{v:value}} to it. Pick a whole number and set {{v:whole}} to it, and pick a share between {{n:0}} and {{n:1}} for {{v:share}}. Print {{s:\"commas:\"}} with {{v:value}} formatted with commas and two decimal places, {{s:\"whole:\"}} with {{v:whole}} formatted with commas and no decimals, and {{s:\"percent:\"}} with {{v:share}} as a one-place percent, using {{fn:print}} and an f-string.",
    "expected": "",
    "hint": "Set value, whole and share to your own numbers, then use format specs like ,.2f, ,d and .1%.",
    "intro": "Pick your own large value, whole number and share, then format them for display.",
    "open": true
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "format your own report numbers",
    "intro": "Pick your own large number and share, then format them with commas, percent and decimals.",
    "task": "Pick your own large number with decimals, such as {{n:12345.6789}}, and your own share between {{n:0}} and {{n:1}}, such as {{n:0.125}}. Set {{v:stack}} and {{v:share}} to your numbers. Print {{s:\"value:\"}} with {{v:stack}} using commas and {{n:2}} places, {{s:\"percent:\"}} with {{v:share}} as a one-place percent, {{s:\"fixed:\"}} with {{v:stack}} to {{n:1}} place, and {{s:\"report:\"}} with a single line that has the word value, the comma format and the percent separated by the word at. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*stack\s*=\s*\d)(?=[\s\S]*share\s*=\s*\d)(?=[\s\S]*:,\s*\.2f)(?=[\s\S]*\.1%)(?=[\s\S]*:\.1f)(?=[\s\S]*report)(?=[\s\S]*print\s*\()/,
      "message": "Set your own stack and share values, then use :,.2f, .1% and .1f in print statements and a report line."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "shopping total in cents",
    "ref": {
      "title": "shopping total in cents",
      "text": "A shopping total starts with integer cents. Add the item prices with sum, then format the subtotal for the screen.",
      "code": "prices = [199, 250, 99]\nsubtotal = sum(prices)\nprint(\"prices:\", prices)\nprint(\"subtotal cents:\", subtotal)\nprint(\"subtotal:\", f\"${subtotal // 100}.{subtotal % 100:02d}\")",
      "line": "A shopping total starts with integer cents"
    },
    "lesson": {
      "lead": "A shopping total starts with integer cents. Add the item prices with sum, then format the subtotal for the screen. No float step means no float gap.",
      "steps": [
        "Store three item prices in cents.",
        "Add them to get the subtotal.",
        "Print the prices, the cents total and the dollar text."
      ],
      "code": "prices = [1299, 450, 275]\nsubtotal = sum(prices)\nprint(\"prices:\", prices)\nprint(\"subtotal cents:\", subtotal)\nprint(\"subtotal:\", f\"${subtotal // 100}.{subtotal % 100:02d}\")",
      "tip": "The subtotal is the sum before tax. Keep it in cents for the next step.",
      "output": "prices: [1299, 450, 275]\nsubtotal cents: 2024\nsubtotal: $20.24\n"
    },
    "task": "Set {{v:prices}} to a list of {{n:899}}, {{n:1250}} and {{n:45}}. Set {{v:subtotal}} to {{fn:sum}} of {{v:prices}}. Print {{s:\"prices:\"}}, {{v:prices}}, {{s:\"subtotal cents:\"}}, {{v:subtotal}}, and {{s:\"subtotal:\"}} with {{v:subtotal}} formatted as a dollar amount. Show {{out:prices: [899, 1250, 45]\\nsubtotal cents: 2194\\nsubtotal: $21.94}}.",
    "expected": "prices: [899, 1250, 45]\nsubtotal cents: 2194\nsubtotal: $21.94",
    "hint": "Add the prices as integer cents. Build the dollar text from floor division and the two-digit remainder.",
    "require": {
      "re": /prices\s*=\s*\[\s*899\s*,\s*1250\s*,\s*45\s*\][\s\S]*subtotal\s*=\s*sum\s*\(\s*prices\s*\)[\s\S]*subtotal\s*\/\/\s*100[\s\S]*subtotal\s*%\s*100/,
      "message": "Add the fixed shopping prices in cents and print the subtotal in cents and dollars."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "tax and one rounding",
    "ref": {
      "title": "tax and one rounding",
      "text": "Tax is a percentage of the subtotal. Compute it in cents, then round once to the nearest cent.",
      "code": "subtotal = 2024\nrate = 8\ntax = round(subtotal * rate / 100)\ntotal = subtotal + tax\nprint(\"subtotal cents:\", subtotal)\nprint(\"tax cents:\", tax)\nprint(\"total cents:\", total)",
      "line": "Tax is a percentage of the subtotal"
    },
    "lesson": {
      "lead": "Tax is a percentage of the subtotal. Compute it in cents, then round once to the nearest cent. Add the rounded tax to the subtotal for the total.",
      "steps": [
        "Store a subtotal in cents and a tax rate.",
        "Compute the tax and round it once.",
        "Add the tax to the subtotal and print all three amounts."
      ],
      "code": "subtotal = 548\nrate = 7\ntax = round(subtotal * rate / 100)\ntotal = subtotal + tax\nprint(\"subtotal cents:\", subtotal)\nprint(\"tax cents:\", tax)\nprint(\"total cents:\", total)",
      "tip": "The tax is rounded before it is added. The total then uses the rounded tax, so the receipt can add up.",
      "output": "subtotal cents: 548\ntax cents: 38\ntotal cents: 586\n"
    },
    "task": "Set {{v:subtotal}} to {{n:2194}} and {{v:rate}} to {{n:8}}. Set {{v:tax}} to {{fn:round}} of {{v:subtotal}} * {{v:rate}} / {{n:100}}, and {{v:crate}} to {{v:subtotal}} + {{v:tax}}. Print {{s:\"subtotal cents:\"}}, {{v:subtotal}}, {{s:\"tax cents:\"}}, {{v:tax}}, and {{s:\"total cents:\"}}, {{v:crate}}. Show {{out:subtotal cents: 2194\\ntax cents: 176\\ntotal cents: 2370}}.",
    "expected": "subtotal cents: 2194\ntax cents: 176\ntotal cents: 2370",
    "hint": "Divide by 100 to turn the percent into a share. Round the tax once, then add it to the subtotal.",
    "require": {
      "re": /subtotal\s*=\s*2194[\s\S]*rate\s*=\s*8[\s\S]*tax\s*=\s*round\s*\(\s*subtotal\s*\*\s*rate\s*\/\s*100\s*\)[\s\S]*crate\s*=\s*subtotal\s*\+\s*tax/,
      "message": "Compute the fixed tax in cents, round it once, add it to the subtotal and print the amounts."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "receipt adds up",
    "ref": {
      "title": "receipt adds up",
      "text": "A receipt should prove its own total. Print the subtotal, the tax and the total, then check that subtotal plus tax equals the total.",
      "code": "prices = [199, 250, 99]\nsubtotal = sum(prices)\ntax = round(subtotal * 8 / 100)\ntotal = subtotal + tax\nprint(\"subtotal:\", subtotal)\nprint(\"tax:\", tax)\nprint(\"total:\", total)\nprint(\"check:\", subtotal + tax == total)",
      "line": "A receipt should prove its own total"
    },
    "lesson": {
      "lead": "A receipt should prove its own total. Print the subtotal, the tax and the total, then check that subtotal plus tax equals the total. The check is a line the reader can trust.",
      "steps": [
        "Add three fixed prices in cents.",
        "Compute the tax and the total.",
        "Print all three amounts and the check line."
      ],
      "code": "prices = [1299, 450, 275]\nsubtotal = sum(prices)\ntax = round(subtotal * 8 / 100)\ntotal = subtotal + tax\nprint(\"subtotal:\", subtotal)\nprint(\"tax:\", tax)\nprint(\"total:\", total)\nprint(\"check:\", subtotal + tax == total)",
      "tip": "The check is true because the total was built from the same subtotal and tax. That is the habit to keep.",
      "output": "subtotal: 2024\ntax: 162\ntotal: 2186\ncheck: True\n"
    },
    "task": "Set {{v:prices}} to a list of {{n:899}}, {{n:1250}} and {{n:45}}. Set {{v:subtotal}} to {{fn:sum}} of {{v:prices}}, {{v:tax}} to {{fn:round}} of {{v:subtotal}} * {{n:8}} / {{n:100}}, and {{v:my_subtotal}} to {{v:subtotal}} + {{v:tax}}. Print {{s:\"subtotal:\"}}, {{v:subtotal}}, {{s:\"tax:\"}}, {{v:tax}}, {{s:\"total:\"}}, {{v:my_subtotal}}, and {{s:\"check:\"}} with {{v:subtotal}} + {{v:tax}} == {{v:my_subtotal}}. Show {{out:subtotal: 2194\\ntax: 176\\ntotal: 2370\\ncheck: true}}.",
    "expected": "subtotal: 2194\ntax: 176\ntotal: 2370\ncheck: true",
    "hint": "The check compares the printed parts with the printed my_subtotal. It should be true when the total is built from those parts.",
    "require": {
      "re": /subtotal\s*=\s*sum\s*\(\s*prices\s*\)[\s\S]*tax\s*=\s*round\s*\(\s*subtotal\s*\*\s*8\s*\/\s*100\s*\)[\s\S]*my_subtotal\s*=\s*subtotal\s*\+\s*tax[\s\S]*subtotal\s*\+\s*tax\s*==\s*my_subtotal/,
      "message": "Build the fixed receipt in cents, print subtotal, tax and my_subtotal, and prove the check is true."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "shopping receipt with your items",
    "intro": "Pick your own items, prices and tax rate, then print a receipt and check the total.",
    "task": "Pick your own three items with names and prices in integer cents, and your own tax rate percent. Set {{v:my_amount}} to your list of item name and cents pairs. Set {{v:subtotal}} to the sum of all prices, {{v:rate}} to your tax rate, {{v:tax}} to {{fn:round}} of {{v:subtotal}} * {{v:rate}} / {{n:100}}, and {{v:my_balance}} to {{v:subtotal}} + {{v:tax}}. Print {{s:\"receipt\"}}, then each item as its name padded to eight characters followed by its price in dollars and two-digit cents. Print {{s:\"subtotal:\"}}, {{s:\"tax:\"}} and {{s:\"total:\"}} with formatted dollar amounts, then {{s:\"check:\"}} with {{v:subtotal}} + {{v:tax}} == {{v:my_balance}}. Pick your own items, prices and tax rate.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*my_amount\s*=\s*\[)(?=[\s\S]*subtotal\s*=\s*sum)(?=[\s\S]*tax\s*=\s*round\s*\(\s*subtotal\s*\*\s*rate\s*\/\s*100\s*\))(?=[\s\S]*\.2f)(?=[\s\S]*subtotal\s*\+\s*tax\s*==\s*my_balance)(?=[\s\S]*print\s*\()/,
      "message": "Build my_amount from your items in cents, sum the subtotal, round the tax once, print the receipt lines with .2f and prove subtotal + tax == my_balance."
    },
    "open": true
  }
];
