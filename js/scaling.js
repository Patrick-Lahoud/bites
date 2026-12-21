// Scaling Features Fairly: comparing features on different scales with
// min-max scaling, mean, gaps, variance, standard deviation, z-scores,
// zero guards, a mean and sd helper, training stats for test rows,
// scale and shift, distance before and after scaling, z distances, a
// nearest-row loop, shares and percentages, and an eight-row house
// project that prints one clean pick line. 33 lessons, six challenges
// and the exit last.

export const SCALING_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "two features, two scales",
    "ref": {
      "title": "scale mismatch",
      "text": "A distance score adds the squared gaps of each feature. If one feature is in dollars and the other is in years, the dollar gap is much larger.",
      "code": "import math\nlifts = (1200, 4)\nfalls = (2200, 9)\ngap_dollars = falls[0] - lifts[0]\ngap_years = falls[1] - lifts[1]\ndistance = math.sqrt(gap_dollars ** 2 + gap_years ** 2)\nprint(\"gaps:\", gap_dollars, gap_years)\nprint(\"distance:\", round(distance, 2))",
      "line": "A distance score adds the squared gaps of each feature"
    },
    "lesson": {
      "lead": "Compare a dollar gap with a year gap and see which one the distance follows.",
      "steps": [
        "Store two points with dollars first and years second.",
        "Compute the two gaps and the distance with math.sqrt.",
        "Print the gaps, the distance and whether dollars dominate."
      ],
      "code": "import math\ndrifts = (1200, 4)\nswings = (2200, 9)\ngap_dollars = swings[0] - drifts[0]\ngap_years = swings[1] - drifts[1]\ndistance = math.sqrt(gap_dollars ** 2 + gap_years ** 2)\nprint(\"gaps:\", gap_dollars, gap_years)\nprint(\"distance:\", round(distance, 2))\nprint(\"dollars dominate:\", gap_dollars > gap_years)",
      "tip": "A gap of 1000 dollars is 200 times larger than a gap of 5 years. The distance is 1000.01, so it is almost all dollars. Scaling puts both features on a fair footing.",
      "output": "gaps: 1000 5\ndistance: 1000.01\ndollars dominate: True\n"
    },
    "task": "Use {{v:heights}} = ({{n:800}}, {{n:6}}) and {{v:spans}} = ({{n:1800}}, {{n:10}}). Compute {{v:gap_dollars}}, {{v:gap_years}} and {{v:distance}} with {{fn:math.sqrt}}. Print {{s:\"gaps:\"}}, {{s:\"distance:\"}} rounded to two decimals, and {{s:\"dollars dominate:\"}} from {{v:gap_dollars}} > {{v:gap_years}}. Print these lines:\n{{out:gaps: 1000 4\\ndistance: 1000.01\\ndollars dominate: true}}",
    "expected": "gaps: 1000 4\ndistance: 1000.01\ndollars dominate: true",
    "hint": "Subtract spans[0] - heights[0] for dollars and spans[1] - heights[1] for years. The distance is the square root of the sum of squares.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*gap_dollars)(?=[^]*gap_years)(?=[^]*math\.sqrt)(?=[^]*dollars dominate:)/,
      "message": "Compare the two gaps, use math.sqrt for the distance and check which gap dominates.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "min and max by hand",
    "ref": {
      "title": "min and max by hand",
      "text": "The smallest and largest values anchor many scales. To find them by hand, start both at the first value.",
      "code": "lo = values[0]\nhi = values[0]\nfor v in values:\n    if v < lo: lo = v\n    if v > hi: hi = v\nprint(\"min:\", lo)\nprint(\"max:\", hi)",
      "line": "The smallest and largest values anchor many scales"
    },
    "lesson": {
      "lead": "Find the smallest and largest values with one loop and two running numbers.",
      "steps": [
        "Set lo and hi to the first value.",
        "Loop over every value and compare it with both.",
        "Print the final min and max."
      ],
      "code": "values = [12, 7, 15, 9, 11]\nlo = values[0]\nhi = values[0]\nfor v in values:\n    if v < lo: lo = v\n    if v > hi: hi = v\nprint(\"min:\", lo)\nprint(\"max:\", hi)",
      "tip": "Starting at values[0] means every value has a fair comparison. After the loop, lo is the smallest and hi is the largest.",
      "output": "min: 7\nmax: 15\n"
    },
    "task": "Use {{v:ranges}} = [{{n:6}}, {{n:14}}, {{n:3}}, {{n:11}}, {{n:8}}]. Find {{v:lo}} and {{v:hi}} with a loop that starts both at the first value. Print {{s:\"min:\"}}, {{v:lo}} and {{s:\"max:\"}}, {{v:hi}}. Print these lines:\n{{out:min: 3\\nmax: 14}}",
    "expected": "min: 3\nmax: 14",
    "hint": "Start both at ranges[0]. Compare each v with lo and with hi inside the loop.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for v in ranges:)(?=[^]*if v < lo)(?=[^]*if v > hi)(?=[^]*min:)(?=[^]*max:)/,
      "message": "Find the min and max by hand with a loop over the values.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "min() and max()",
    "ref": {
      "title": "built-in min and max",
      "text": "Python has min() and max() built in. They return the smallest and largest values of a list.",
      "code": "print(\"min():\", min(values))\nprint(\"max():\", max(values))\nprint(\"range:\", max(values) - min(values))",
      "line": "Python has min() and max() built in"
    },
    "lesson": {
      "lead": "Use min() and max() and print the range of a list.",
      "steps": [
        "Make a list of numbers.",
        "Print min(values) and max(values).",
        "Print the difference as the range."
      ],
      "code": "values = [12, 7, 15, 9, 11]\nprint(\"min():\", min(values))\nprint(\"max():\", max(values))\nprint(\"range:\", max(values) - min(values))",
      "tip": "The range is the distance from the smallest to the largest value. A wider range means each small gap becomes a smaller share of the scaled interval.",
      "output": "min(): 7\nmax(): 15\nrange: 8\n"
    },
    "task": "Use {{v:peaks}} = [{{n:6}}, {{n:14}}, {{n:3}}, {{n:11}}, {{n:8}}]. Use {{fn:min}} and {{fn:max}} to print {{s:\"min():\"}}, {{s:\"max():\"}} and {{s:\"range:\"}} with the difference of the two results. Print these lines:\n{{out:min(): 3\\nmax(): 14\\nrange: 11}}",
    "expected": "min(): 3\nmax(): 14\nrange: 11",
    "hint": "Pass the list to min and max, then subtract the two results.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*min\(peaks\))(?=[^]*max\(peaks\))(?=[^]*range:)/,
      "message": "Use min(peaks), max(peaks) and subtract them for the range.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "your own min-max scaling",
    "ref": {
      "title": "min-max scaling",
      "text": "Scale a list to the range 0 to 1 with a list comprehension.",
      "code": "lo = min(values)\nhi = max(values)\nscaled = [(x - lo) / (hi - lo) for x in values]\nprint(\"scaled:\", [round(x, 2) for x in scaled])\nprint(\"min and max:\", min(scaled), max(scaled))",
      "line": "Scale a list to the range 0 to 1 with a list comprehension"
    },
    "lesson": {
      "lead": "Scale a list to the range 0 to 1 with a list comprehension.",
      "steps": [
        "Find lo and hi.",
        "Build scaled with (x - lo) / (hi - lo) for every x.",
        "Print the rounded list and its min and max."
      ],
      "code": "values = [12, 7, 15, 9, 11]\nlo = min(values)\nhi = max(values)\nscaled = [(x - lo) / (hi - lo) for x in values]\nprint(\"scaled:\", [round(x, 2) for x in scaled])\nprint(\"min and max:\", min(scaled), max(scaled))",
      "tip": "The scaled list has no unit. The old smallest is 0.0 and the old largest is 1.0. Every other value sits between them in order.",
      "output": "scaled: [0.62, 0.0, 1.0, 0.25, 0.5]\nmin and max: 0.0 1.0\n"
    },
    "task": "Choose your own list of at least four different numbers. Find the lowest and highest values and scale every value with {{fn:min}} and {{fn:max}} so the lowest becomes 0 and the highest becomes 1. Use the min-max rule (x - lo) / (hi - lo), round each scaled value to {{n:2}} decimals, and print the scaled list with a short label.",
    "expected": "",
    "hint": "Set values to your own numbers, find lo and hi, then print [round((x - lo) / (hi - lo), 2) for x in values].",
    "require": {
      "re": /(?=[\s\S]*min\s*\()(?=[\s\S]*max\s*\()/,
      "message": "Use min() and max() to scale the values."
    },
    "intro": "Choose your own numbers and scale them to the range 0 to 1.",
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "guard when max equals min",
    "ref": {
      "title": "constant feature guard",
      "text": "If every value is the same, max equals min and hi - lo is zero. Dividing by zero stops the code.",
      "code": "if hi == lo:\n    scaled = [0.0 for waves in values]\nelse:\n    scaled = [(waves - lo) / (hi - lo) for waves in values]\nprint(\"scaled:\", scaled)",
      "line": "If every value is the same, max equals min and hi - lo is zero"
    },
    "lesson": {
      "lead": "Guard the min-max scale when all values are equal.",
      "steps": [
        "Set values to a flat list, then find lo and hi.",
        "If hi == lo, make a list of 0.0 values.",
        "Otherwise scale as usual and print the spread and the scaled list."
      ],
      "code": "values = [5, 5, 5, 5]\nlo = min(values)\nhi = max(values)\nif hi == lo:\n    scaled = [0.0 for dips in values]\nelse:\n    scaled = [(dips - lo) / (hi - lo) for dips in values]\nprint(\"spread:\", hi - lo)\nprint(\"scaled:\", scaled)",
      "tip": "A constant feature carries no difference between rows. Returning 0.0 for each row keeps the distance finite and tells the model that the feature adds nothing here.",
      "output": "spread: 0\nscaled: [0.0, 0.0, 0.0, 0.0]\n"
    },
    "task": "Use {{v:valleys}} = [{{n:7}}, {{n:7}}, {{n:7}}, {{n:7}}]. Use the guarded min-max scale that returns {{n:0.0}} for every value when {{v:hi}} equals {{v:lo}}. Print {{s:\"spread:\"}}, {{v:hi}} - {{v:lo}}, and {{s:\"scaled:\"}}, {{v:scaled}}. Print these lines:\n{{out:spread: 0\\nscaled: [0.0, 0.0, 0.0, 0.0]}}",
    "expected": "spread: 0\nscaled: [0.0, 0.0, 0.0, 0.0]",
    "hint": "Check if hi equals lo before you divide. Build scaled = [0.0 for x in valleys] in that branch.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*if hi == lo:)(?=[^]*0\.0 for x in valleys)(?=[^]*spread:)(?=[^]*scaled:)/,
      "message": "Guard the case where hi equals lo and return 0.0 for every scaled value.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "min, max and scale",
    "intro": "No new words. Pick your own costs, find the ends with a loop and scale them to 0..1.",
    "task": "Pick your own list of at least five delivery costs as whole numbers for {{v:depths}}. Find the smallest {{v:lo}} and largest {{v:hi}} with a loop and print {{s:\"by hand:\"}}, {{v:lo}}, {{v:hi}}. Print {{s:\"built in:\"}} with {{fn:min}} and {{fn:max}}, then {{s:\"range:\"}} with their difference. Scale every value to sit between {{n:0}} and {{n:1}} with a guard for {{v:hi}} == {{v:lo}}, round each value to two decimals and print {{s:\"scaled:\"}} with the list.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+\w+\s*:)(?=[\s\S]*min\s*\()(?=[\s\S]*max\s*\()(?=[\s\S]*if\s+\w+\s*==\s*\w+\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Find the ends with a loop and min/max, keep the hi == lo guard, then print by hand, built in, range and scaled."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "one extreme value squeezes",
    "ref": {
      "title": "extreme values",
      "text": "Show how one extreme value makes the other scaled gaps very small.",
      "code": "values = [10, 11, 12, 13, 14, 100]\nlo = min(values)\nhi = max(values)\nscaled = [round((pulses - lo) / (hi - lo), 3) for pulses in values]\nprint(\"spread:\", hi - lo)\nprint(\"scaled:\", scaled)\nprint(\"smallest gap in scaled:\", round(scaled[1] - scaled[0], 3))",
      "line": "Show how one extreme value makes the other scaled gaps very small"
    },
    "lesson": {
      "lead": "Show how one extreme value makes the other scaled gaps very small.",
      "steps": [
        "Make a list with five small values and one huge value.",
        "Scale with min-max and round to three decimals.",
        "Print the spread, the scaled list and the smallest scaled gap."
      ],
      "code": "values = [10, 11, 12, 13, 14, 100]\nlo = min(values)\nhi = max(values)\nscaled = [round((tides - lo) / (hi - lo), 3) for tides in values]\nprint(\"spread:\", hi - lo)\nprint(\"scaled:\", scaled)\nprint(\"smallest gap in scaled:\", round(scaled[1] - scaled[0], 3))",
      "tip": "The first five values are packed into 0.0 to 0.044. One gap of 2 years would be tiny next to the single extreme. Look at the values before you scale them.",
      "output": "spread: 90\nscaled: [0.0, 0.011, 0.022, 0.033, 0.044, 1.0]\nsmallest gap in scaled: 0.011\n"
    },
    "task": "Use {{v:widths}} = [{{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:9}}, {{n:300}}]. Scale to three decimals. Print {{s:\"spread:\"}}, {{s:\"scaled:\"}} and {{s:\"smallest gap in scaled:\"}} with {{v:scaled}} at index {{n:1}} minus index {{n:0}}, rounded to three decimals. Print these lines:\n{{out:spread: 295\\nscaled: [0.0, 0.003, 0.007, 0.01, 0.014, 1.0]\\nsmallest gap in scaled: 0.003}}",
    "expected": "spread: 295\nscaled: [0.0, 0.003, 0.007, 0.01, 0.014, 1.0]\nsmallest gap in scaled: 0.003",
    "hint": "The spread is 295. Divide each gap by 295 and round to three decimals.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*spread:)(?=[^]*scaled:)(?=[^]*smallest gap in scaled:)/,
      "message": "Show how one extreme value makes all the other scaled gaps small.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "the mean of a list",
    "ref": {
      "title": "mean of a list",
      "text": "The mean is the balance point of a list. Add the values and divide by how many values there are.",
      "code": "values = [4, 8, 6, 10, 8]\nmean = sum(values) / len(values)\nprint(\"total:\", sum(values))\nprint(\"count:\", len(values))\nprint(\"mean:\", mean)",
      "line": "The mean is the balance point of a list"
    },
    "lesson": {
      "lead": "Compute the mean as the sum divided by the count.",
      "steps": [
        "Make a list of numbers.",
        "Print the total with sum and the count with len.",
        "Print the mean as total / count."
      ],
      "code": "values = [4, 8, 6, 10, 8]\nmean = sum(values) / len(values)\nprint(\"total:\", sum(values))\nprint(\"count:\", len(values))\nprint(\"mean:\", mean)",
      "tip": "The total is 36 and there are 5 values, so the mean is 7.2. The mean is the center that the next lesson measures gaps from.",
      "output": "total: 36\ncount: 5\nmean: 7.2\n"
    },
    "task": "Use {{v:speeds}} = [{{n:5}}, {{n:9}}, {{n:7}}, {{n:11}}, {{n:8}}]. Compute {{v:mean}} as {{fn:sum}} of {{v:speeds}} divided by {{fn:len}} of {{v:speeds}}. Print {{s:\"total:\"}}, {{s:\"count:\"}} and {{s:\"mean:\"}}. Print these lines:\n{{out:total: 40\\ncount: 5\\nmean: 8.0}}",
    "expected": "total: 40\ncount: 5\nmean: 8.0",
    "hint": "Print sum(speeds), len(speeds) and sum(speeds) / len(speeds).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sum\(speeds\) \/ len\(speeds\))(?=[^]*total:)(?=[^]*count:)(?=[^]*mean:)/,
      "message": "Compute the mean as the sum divided by the count.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "gaps from the mean",
    "ref": {
      "title": "gaps from the mean",
      "text": "A gap shows how far one value sits from the mean. Values below the mean have negative gaps and values above it have positive gaps.",
      "code": "mean = sum(values) / len(values)\ngaps = [x - mean for x in values]\nprint(\"gaps:\", [round(my_spans, 2) for my_spans in gaps])\nprint(\"sum of gaps:\", round(sum(gaps), 2) + 0.0)",
      "line": "A gap shows how far one value sits from the mean"
    },
    "lesson": {
      "lead": "List each value's gap from the mean and show that the gaps add to zero.",
      "steps": [
        "Compute the mean.",
        "Build gaps = [x - mean for x in values].",
        "Print the rounded gaps and their sum."
      ],
      "code": "values = [4, 8, 6, 10, 8]\nmean = sum(values) / len(values)\ngaps = [x - mean for x in values]\nprint(\"gaps:\", [round(my_heights, 2) for my_heights in gaps])\nprint(\"sum of gaps:\", round(sum(gaps), 2) + 0.0)",
      "tip": "The negative gaps are -3.2 and -1.2. They cancel the positive gaps 0.8, 2.8 and 0.8. That is why the sum is 0.0 and why the next step squares each gap.",
      "output": "gaps: [-3.2, 0.8, -1.2, 2.8, 0.8]\nsum of gaps: 0.0\n"
    },
    "task": "Use {{v:distances}} = [{{n:5}}, {{n:9}}, {{n:7}}, {{n:11}}, {{n:8}}]. Compute {{v:mean}}, build {{v:gaps}}, then print {{s:\"gaps:\"}} with the rounded gaps and {{s:\"sum of gaps:\"}} with their rounded sum. Print these lines:\n{{out:gaps: [-3.0, 1.0, -1.0, 3.0, 0.0]\\nsum of gaps: 0.0}}",
    "expected": "gaps: [-3.0, 1.0, -1.0, 3.0, 0.0]\nsum of gaps: 0.0",
    "hint": "Subtract the mean from each value. Round each gap to two decimals for printing.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*x - mean for x in distances)(?=[^]*gaps:)(?=[^]*sum of gaps:)/,
      "message": "List each gap from the mean and show that the gaps add to zero.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "variance from squared gaps",
    "ref": {
      "title": "mean squared gap",
      "text": "Variance measures spread. Square every gap from the mean, then take the mean of those squared gaps.",
      "code": "mean = sum(values) / len(values)\nsquared_gaps = [(x - mean) ** 2 for x in values]\nvariance = sum(squared_gaps) / len(values)\nprint(\"squared gaps:\", [round(s, 2) for s in squared_gaps])\nprint(\"variance:\", round(variance, 2))",
      "line": "Variance measures spread"
    },
    "lesson": {
      "lead": "Square each gap, average the squares and print the variance.",
      "steps": [
        "Compute the mean.",
        "Build squared_gaps with (x - mean) ** 2.",
        "Average the squared gaps and print them with the variance."
      ],
      "code": "my_ranges = [4, 8, 6, 10, 8]\nmean = sum(my_ranges) / len(my_ranges)\nsquared_gaps = [(x - mean) ** 2 for x in my_ranges]\nvariance = sum(squared_gaps) / len(my_ranges)\nprint(\"squared gaps:\", [round(s, 2) for s in squared_gaps])\nprint(\"variance:\", round(variance, 2))",
      "tip": "The squared gaps add to 20.8 and there are 5 of them, so the variance is 4.16. Variance uses squared units, which is why the next lesson takes a square root.",
      "output": "squared gaps: [10.24, 0.64, 1.44, 7.84, 0.64]\nvariance: 4.16\n"
    },
    "task": "Use {{v:margins}} = [{{n:5}}, {{n:9}}, {{n:7}}, {{n:11}}, {{n:8}}]. Compute {{v:mean}}, build {{v:squared_gaps}} with each gap squared, and take the mean of the squares. Print {{s:\"squared gaps:\"}} and {{s:\"variance:\"}}, each rounded to two decimals. Print these lines:\n{{out:squared gaps: [9.0, 1.0, 1.0, 9.0, 0.0]\\nvariance: 4.0}}",
    "expected": "squared gaps: [9.0, 1.0, 1.0, 9.0, 0.0]\nvariance: 4.0",
    "hint": "Build squared_gaps = [(x - mean) ** 2 for x in margins] and divide their sum by len(margins).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*\*\* 2 for x in margins)(?=[^]*variance:)(?=[^]*squared gaps:)/,
      "message": "Square each gap, take their mean and print the variance.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "standard deviation with sqrt",
    "ref": {
      "title": "square root of variance",
      "text": "The standard deviation is the square root of the variance. It brings the spread back into the same unit as the data.",
      "code": "import math\nmean = sum(values) / len(values)\nvariance = sum((my_depths - mean) ** 2 for my_depths in values) / len(values)\nsd = math.sqrt(variance)\nprint(\"variance:\", round(variance, 2))\nprint(\"sd:\", round(sd, 2))",
      "line": "The standard deviation is the square root of the variance"
    },
    "lesson": {
      "lead": "Take the square root of the variance to get the standard deviation.",
      "steps": [
        "Import math.",
        "Compute the variance from the squared gaps.",
        "Print the variance and math.sqrt(variance), both rounded to two decimals."
      ],
      "code": "import math\nvalues = [4, 8, 6, 10, 8]\nmean = sum(values) / len(values)\nvariance = sum((my_valleys - mean) ** 2 for my_valleys in values) / len(values)\nsd = math.sqrt(variance)\nprint(\"variance:\", round(variance, 2))\nprint(\"sd:\", round(sd, 2))",
      "tip": "The variance is 4.16. Its square root is 2.04, back in the same unit as the values. That number is the scale that z-scores divide by.",
      "output": "variance: 4.16\nsd: 2.04\n"
    },
    "task": "Use {{v:offsets}} = [{{n:5}}, {{n:9}}, {{n:7}}, {{n:11}}, {{n:8}}]. Import {{fn:math}}. Compute the variance from the squared gaps and {{v:sd}} = {{fn:math.sqrt}} of {{v:variance}}. Print {{s:\"variance:\"}} and {{s:\"sd:\"}}, both rounded to two decimals. Print these lines:\n{{out:variance: 4.0\\nsd: 2.0}}",
    "expected": "variance: 4.0\nsd: 2.0",
    "hint": "Import math, compute the variance as the mean of squared gaps, then take math.sqrt of it.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*math\.sqrt)(?=[^]*variance:)(?=[^]*sd:)/,
      "message": "Take math.sqrt of the variance and print the standard deviation.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "mean, gaps and spread",
    "intro": "No new words. Pick your own numbers and report their mean, gaps, variance and spread.",
    "task": "Pick your own list of at least five numbers for {{v:shifts}} and import {{fn:math}}. Compute the {{v:mean}}, the {{v:gaps}} from each value minus the mean, the {{v:variance}} as the mean of squared gaps and the {{v:sd}} with {{fn:math.sqrt}}. Print {{s:\"mean:\"}}, {{s:\"gaps:\"}} rounded to two decimals, {{s:\"variance:\"}} rounded to two decimals, {{s:\"sd:\"}} rounded to two decimals and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*math\.sqrt\s*\()(?=[\s\S]*mean:)(?=[\s\S]*gaps:)(?=[\s\S]*variance:)(?=[\s\S]*sd:)(?=[\s\S]*what you built:)(?=[\s\S]*print\s*\()/,
      "message": "Import math, use math.sqrt for the spread, and print the mean, gaps, variance, sd and summary labels."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "your own z-score list",
    "ref": {
      "title": "z-score list",
      "text": "A z-score says how many standard deviations a value sits from the mean. The formula is (x - mean) / sd.",
      "code": "import math\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))\nraw_z = [(x - mean) / sd for x in values]\nprint(\"z:\", [round(v, 2) for v in raw_z])\nprint(\"sum of z:\", round(sum(raw_z), 2) + 0.0)",
      "line": "A z-score says how many standard deviations a value sits from the mean"
    },
    "lesson": {
      "lead": "Turn a list into z-scores with (x - mean) / sd.",
      "steps": [
        "Import math and compute the mean and sd.",
        "Build raw_z with (x - mean) / sd for each value.",
        "Print the rounded z list and the sum of the raw z-scores."
      ],
      "code": "import math\nmy_widths = [4, 8, 6, 10, 8]\nmean = sum(my_widths) / len(my_widths)\nsd = math.sqrt(sum((x - mean) ** 2 for x in my_widths) / len(my_widths))\nraw_z = [(x - mean) / sd for x in my_widths]\nprint(\"mean:\", round(mean, 2), \"sd:\", round(sd, 2))\nprint(\"z:\", [round(v, 2) for v in raw_z])\nprint(\"sum of z:\", round(sum(raw_z), 2) + 0.0)",
      "tip": "Each z-score is centered at 0. The sum of the raw z-scores is 0.0. Unlike min-max, z-scores are not limited to 0 and 1: a value far from the mean can go past 1.37.",
      "output": "mean: 7.2 sd: 2.04\nz: [-1.57, 0.39, -0.59, 1.37, 0.39]\nsum of z: 0.0\n"
    },
    "task": "Choose your own list of at least five different numbers. Compute {{v:mean}} of your list and the standard deviation {{v:sd}} with {{fn:math.sqrt}} over the mean of the squared gaps. Build the z-scores with {{v:x}} - {{v:mean}} over {{v:sd}}, round them to {{n:2}} decimals, and print the mean and the z-score list with short labels.",
    "expected": "",
    "hint": "Set values to your own numbers, compute mean and sd, then print the mean and [round((x - mean) / sd, 2) for x in values].",
    "require": {
      "re": /(?=[\s\S]*(?:math\.sqrt|\*\*\s*0\.5))/,
      "message": "Use math.sqrt() or ** 0.5 for the standard deviation."
    },
    "intro": "Choose your own numbers and turn them into z-scores.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "guard against a zero sd",
    "ref": {
      "title": "zero sd guard",
      "text": "If every value is the same, the standard deviation is zero. Dividing by sd stops the code.",
      "code": "def z_scores(my_offsets):\n    mean = sum(my_offsets) / len(my_offsets)\n    sd = math.sqrt(sum((my_shifts - mean) ** 2 for my_shifts in my_offsets) / len(my_offsets))\n    if sd == 0:\n        return [0.0 for my_shifts in my_offsets]\n    return [(my_shifts - mean) / sd for my_shifts in my_offsets]",
      "line": "If every value is the same, the standard deviation is zero"
    },
    "lesson": {
      "lead": "Write a z_scores function with a guard for sd equal to zero.",
      "steps": [
        "Import math.",
        "Compute mean and sd inside z_scores.",
        "Return a zero list when sd == 0; otherwise return the z list."
      ],
      "code": "import math\ndef z_scores(my_distances):\n    mean = sum(my_distances) / len(my_distances)\n    sd = math.sqrt(sum((my_margins - mean) ** 2 for my_margins in my_distances) / len(my_distances))\n    if sd == 0:\n        return [0.0 for my_margins in my_distances]\n    return [(my_margins - mean) / sd for my_margins in my_distances]\nprint(\"normal:\", [round(v, 2) for v in z_scores([5, 7, 9, 11])])\nprint(\"flat:\", z_scores([3, 3, 3]))",
      "tip": "The normal list gives real z-scores. The flat list has sd 0, so the guard returns 0.0 for each row and the code keeps running.",
      "output": "normal: [-1.34, -0.45, 0.45, 1.34]\nflat: [0.0, 0.0, 0.0]\n"
    },
    "task": "Write {{fn:z_scores}} that returns zeros when {{v:sd}} equals {{n:0}} and z-scores otherwise. Use it on {{v:normal_values}} = [{{n:1}}, {{n:3}}, {{n:5}}] and {{v:flat_values}} = [{{n:4}}, {{n:4}}, {{n:4}}]. Print {{s:\"normal:\"}} with the rounded z-scores and {{s:\"flat:\"}} with the zero list. Print these lines:\n{{out:normal: [-1.22, 0.0, 1.22]\\nflat: [0.0, 0.0, 0.0]}}",
    "expected": "normal: [-1.22, 0.0, 1.22]\nflat: [0.0, 0.0, 0.0]",
    "hint": "Inside z_scores, check if sd == 0 and return [0.0 for x in values] before dividing.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def z_scores)(?=[^]*if sd == 0)(?=[^]*return \[0\.0 for x in values\])(?=[^]*normal:)(?=[^]*flat:)/,
      "message": "Return a zero list when the standard deviation is zero.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a helper for mean and sd",
    "ref": {
      "title": "mean and sd helper",
      "text": "You need the mean and standard deviation many times. Put both in one helper called mean_sd that returns mean and sd as a pair.",
      "code": "def mean_sd(values):\n    mean = sum(values) / len(values)\n    variance = sum((my_doses - mean) ** 2 for my_doses in values) / len(values)\n    return mean, math.sqrt(variance)\ndef z_scores(values):\n    mean, sd = mean_sd(values)\n    if sd == 0:\n        return [0.0 for my_doses in values]\n    return [(my_doses - mean) / sd for my_doses in values]",
      "line": "The mean and standard deviation many times"
    },
    "lesson": {
      "lead": "Write mean_sd, return both numbers and reuse it on two features.",
      "steps": [
        "Import math and define mean_sd(values) returning mean and sd.",
        "Define z_scores using mean, sd = mean_sd(values) and a zero guard.",
        "Print mean and sd for price and age, then the z list for each."
      ],
      "code": "import math\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    variance = sum((my_loads - mean) ** 2 for my_loads in values) / len(values)\n    return mean, math.sqrt(variance)\ndef z_scores(values):\n    mean, sd = mean_sd(values)\n    if sd == 0:\n        return [0.0 for my_loads in values]\n    return [(my_loads - mean) / sd for my_loads in values]\nprice = [10, 20, 30, 40]\nage = [5, 7, 9, 11]\nprint(\"price mean, sd:\", tuple(round(v, 2) for v in mean_sd(price)))\nprint(\"age mean, sd:\", tuple(round(v, 2) for v in mean_sd(age)))\nprint(\"price z:\", [round(v, 2) for v in z_scores(price)])\nprint(\"age z:\", [round(v, 2) for v in z_scores(age)])",
      "tip": "The two features have very different means and sds. After z-scoring, both lists have the same shape in standard deviation units. That is why the same helper works for any feature.",
      "output": "price mean, sd: (25.0, 11.18)\nage mean, sd: (8.0, 2.24)\nprice z: [-1.34, -0.45, 0.45, 1.34]\nage z: [-1.34, -0.45, 0.45, 1.34]\n"
    },
    "task": "Define {{fn:mean_sd}} returning mean and sd, and {{fn:z_scores}} using it with a zero guard. Use {{v:price}} = [{{n:4}}, {{n:8}}, {{n:12}}, {{n:16}}] and {{v:years}} = [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}]. Print {{s:\"price mean, sd:\"}}, {{s:\"years mean, sd:\"}}, {{s:\"price z:\"}} and {{s:\"years z:\"}}, with each number rounded to two decimals. Print these lines:\n{{out:price mean, sd: (10.0, 4.47)\\nyears mean, sd: (5.0, 2.24)\\nprice z: [-1.34, -0.45, 0.45, 1.34]\\nyears z: [-1.34, -0.45, 0.45, 1.34]}}",
    "expected": "price mean, sd: (10.0, 4.47)\nyears mean, sd: (5.0, 2.24)\nprice z: [-1.34, -0.45, 0.45, 1.34]\nyears z: [-1.34, -0.45, 0.45, 1.34]",
    "hint": "Define mean_sd returning mean, math.sqrt of variance. In z_scores, unpack mean, sd = mean_sd(values).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sd)(?=[^]*return mean, math\.sqrt)(?=[^]*def z_scores)(?=[^]*price mean, sd:)(?=[^]*years mean, sd:)(?=[^]*price z:)(?=[^]*years z:)/,
      "message": "Build mean_sd and z_scores and reuse them on both features.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "training stats for test rows",
    "ref": {
      "title": "use training stats",
      "text": "When you scale test rows, use the mean and standard deviation of the training rows. Do not compute new stats from the test rows.",
      "code": "mean = sum(train) / len(train)\nsd = math.sqrt(sum((my_readings - mean) ** 2 for my_readings in train) / len(train))\ntest_z = [(my_readings - mean) / sd for my_readings in test]\nprint(\"test z with train stats:\", [round(v, 2) for v in test_z])",
      "line": "When you scale test rows, use the mean and standard deviation of the training rows"
    },
    "lesson": {
      "lead": "Compute mean and sd on train rows, then apply those numbers to test rows.",
      "steps": [
        "Make train and test lists.",
        "Compute mean and sd from train only.",
        "Scale both train and test with those same train stats and print them."
      ],
      "code": "import math\ntrain = [10, 12, 14, 16]\ntest = [13, 17]\nmean = sum(train) / len(train)\nsd = math.sqrt(sum((my_levels - mean) ** 2 for my_levels in train) / len(train))\ntrain_z = [round((my_levels - mean) / sd, 2) for my_levels in train]\ntest_z = [round((my_levels - mean) / sd, 2) for my_levels in test]\ntest_mean = sum(test) / len(test)\nprint(\"train mean, sd:\", round(mean, 2), round(sd, 2))\nprint(\"train z:\", train_z)\nprint(\"test z with train stats:\", test_z)\nprint(\"test mean:\", test_mean)",
      "tip": "The test mean is 15.0, but it is not used. Test rows are scaled with the train mean 13.0 and train sd 2.24, so a test row at 17 gets z = 1.79. That is the honest score.",
      "output": "train mean, sd: 13.0 2.24\ntrain z: [-1.34, -0.45, 0.45, 1.34]\ntest z with train stats: [0.0, 1.79]\ntest mean: 15.0\n"
    },
    "task": "Use {{v:train}} = [{{n:5}}, {{n:7}}, {{n:9}}, {{n:11}}] and {{v:test}} = [{{n:8}}, {{n:14}}]. Compute {{v:mean}} and {{v:sd}} from {{v:train}} only. Scale both lists with those training stats to get {{v:train_z}} and {{v:test_z}}, then compute {{v:test_mean}} from {{v:test}}. Print {{s:\"train mean, sd:\"}}, {{s:\"train z:\"}}, {{s:\"test z with train stats:\"}} and {{s:\"test mean:\"}}. Print these lines:\n{{out:train mean, sd: 8.0 2.24\\ntrain z: [-1.34, -0.45, 0.45, 1.34]\\ntest z with train stats: [0.0, 2.68]\\ntest mean: 11.0}}",
    "expected": "train mean, sd: 8.0 2.24\ntrain z: [-1.34, -0.45, 0.45, 1.34]\ntest z with train stats: [0.0, 2.68]\ntest mean: 11.0",
    "hint": "Compute mean and sd from train. Use the same mean and sd for test_z. Compute test_mean only to show it is different.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train = \[)(?=[^]*test = \[)(?=[^]*test_z)(?=[^]*train mean, sd:)(?=[^]*test z with train stats:)(?=[^]*test mean:)/,
      "message": "Compute mean and sd from the training rows and use them for the test rows.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "scale and shift a*x+b",
    "ref": {
      "title": "scale and shift",
      "text": "A linear change a * x + b scales each value by a and shifts it by b. The mean follows the same rule: new mean = a * mean + b.",
      "code": "shifted = [a * x + b for x in values]\nnew_mean = sum(shifted) / len(shifted)\nprint(\"mean:\", mean, \"new mean:\", new_mean)\nprint(\"rule mean:\", a * mean + b)",
      "line": "A linear change a * x + b scales each value by a and shifts it by b"
    },
    "lesson": {
      "lead": "Apply a*x+b and check the new mean and standard deviation against the rule.",
      "steps": [
        "Import math and make values, a = 2 and b = 5.",
        "Compute mean and sd for values, then shifted = [a * x + b for x in values].",
        "Compute new_mean and new_sd and print them with the rule values."
      ],
      "code": "import math\nvalues = [4, 8, 6, 10, 8]\na = 2\nb = 5\nshifted = [a * x + b for x in values]\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))\nnew_mean = sum(shifted) / len(shifted)\nnew_sd = math.sqrt(sum((x - new_mean) ** 2 for x in shifted) / len(shifted))\nprint(\"mean:\", mean, \"new mean:\", new_mean)\nprint(\"sd:\", round(sd, 2), \"new sd:\", round(new_sd, 2))\nprint(\"rule mean:\", a * mean + b, \"rule sd:\", round(a * sd, 2))",
      "tip": "Doubling the values doubles the sd from 2.04 to 4.08. Adding 5 moves the mean from 7.2 to 19.4 but does not change the sd. A shift moves the center; a scale changes the spread.",
      "output": "mean: 7.2 new mean: 19.4\nsd: 2.04 new sd: 4.08\nrule mean: 19.4 rule sd: 4.08\n"
    },
    "task": "Use {{v:loads}} = [{{n:2}}, {{n:5}}, {{n:8}}, {{n:11}}], {{v:a}} = {{n:2}} and {{v:doses}} = {{n:3}}. Compute {{v:mean}} and {{v:sd}}, build {{v:shifted}} with {{v:a}} times {{v:levels}} plus {{v:doses}}, then compute {{v:new_mean}} and {{v:new_sd}}. Print {{s:\"mean:\"}} and {{s:\"new mean:\"}}, then {{s:\"sd:\"}} and {{s:\"new sd:\"}}, then {{s:\"rule mean:\"}} and {{s:\"rule sd:\"}}, rounding to two decimals where needed. Print these lines:\n{{out:mean: 6.5 new mean: 16.0\\nsd: 3.35 new sd: 6.71\\nrule mean: 16.0 rule sd: 6.71}}",
    "expected": "mean: 6.5 new mean: 16.0\nsd: 3.35 new sd: 6.71\nrule mean: 16.0 rule sd: 6.71",
    "hint": "The mean is 6.5 and the sd is 3.35. For a = 2 and doses = 3, the new mean is 16.0 and the new sd is 6.71.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*a \* levels \+ doses)(?=[^]*a \* mean \+ doses)(?=[^]*a \* sd)(?=[^]*rule mean:)(?=[^]*rule sd:)/,
      "message": "Apply a*levels+doses and check how the mean and standard deviation change.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "z-scores and shift",
    "intro": "No new words. Pick your own train and test numbers, then scale with train stats and shift.",
    "task": "Import {{fn:math}}. Define {{fn:mean_sd}} returning the mean and {{fn:math.sqrt}} of the variance, and {{fn:z_scores}} with a guard for {{v:sd}} == {{n:0}} that returns zeros. Pick your own four-number {{v:train}} list and two-number {{v:test}} list, and choose your own multiplier {{v:a}} and shift {{v:readings}}. Scale {{v:test}} with the training mean and sd to get {{v:test_z}}, and shift {{v:test}} as value times {{v:a}} plus {{v:readings}} into {{v:shifted}}. Print {{s:\"train mean, sd:\"}}, {{s:\"test z with train stats:\"}}, {{s:\"shifted:\"}}, {{s:\"shifted mean:\"}}, {{s:\"zero guard:\"}} for {{fn:z_scores}} on [{{n:4}}, {{n:4}}], and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_sd\s*\()(?=[\s\S]*def\s+z_scores\s*\()(?=[\s\S]*math\.sqrt\s*\()(?=[\s\S]*if\s+sd\s*==\s*0)(?=[\s\S]*print\s*\()/,
      "message": "Define mean_sd and z_scores with math.sqrt and an sd == 0 guard, then print the five labels and summary."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "distance by hand before scaling",
    "ref": {
      "title": "distance before scaling",
      "text": "sqrt(dx ** 2 + dy ** 2). Before scaling, a dollar gap of 100 is much larger than a year gap of 4, so the distance follows dollars.",
      "code": "import math\na = (1000, 2)\nb = (1100, 6)\ndx = b[0] - a[0]\ndy = b[1] - a[1]\ndistance = math.sqrt(dx ** 2 + dy ** 2)\nprint(\"dx, dy:\", dx, dy)\nprint(\"distance:\", round(distance, 2))",
      "line": "Sqrt(dx ** 2 + dy ** 2)"
    },
    "lesson": {
      "lead": "Compute the distance between two points by hand with math.sqrt.",
      "steps": [
        "Make a and b, each with dollars and years.",
        "Compute dx, dy and distance = math.sqrt(dx ** 2 + dy ** 2).",
        "Print the gaps and the rounded distance."
      ],
      "code": "import math\na = (1000, 2)\nb = (1100, 6)\ndx = b[0] - a[0]\ndy = b[1] - a[1]\ndistance = math.sqrt(dx ** 2 + dy ** 2)\nprint(\"dx, dy:\", dx, dy)\nprint(\"distance:\", round(distance, 2))",
      "tip": "The gaps are 100 dollars and 4 years. The distance is 100.08, almost the dollar gap alone. The 4-year gap has almost no effect on the score.",
      "output": "dx, dy: 100 4\ndistance: 100.08\n"
    },
    "task": "Use {{v:a}} = ({{n:3000}}, {{n:4}}) and {{v:gauges}} = ({{n:3400}}, {{n:10}}). Compute {{v:dx}}, {{v:dy}} and {{v:distance}} with {{fn:math.sqrt}}. Print {{s:\"dx, dy:\"}}, {{v:dx}}, {{v:dy}} and {{s:\"distance:\"}} rounded to two decimals. Print these lines:\n{{out:dx, dy: 400 6\\ndistance: 400.04}}",
    "expected": "dx, dy: 400 6\ndistance: 400.04",
    "hint": "dx = gauges[0] - a[0] is 400 and dy = gauges[1] - a[1] is 6. Squaring removes the minus sign.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*dx = )(?=[^]*dy = )(?=[^]*math\.sqrt)(?=[^]*dx, dy:)(?=[^]*distance:)/,
      "message": "Compute the gaps and the distance by hand with math.sqrt.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "distance after scaling",
    "ref": {
      "title": "scaled distance",
      "text": "Min-max scaling puts both features into 0 to 1, so no feature wins just because its unit is larger.",
      "code": "def scale(value, values):\n    return (value - min(values)) / (max(values) - min(values))\na = (scale(1000, prices), scale(2, years))\nb = (scale(1100, prices), scale(6, years))\ndistance = math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)",
      "line": "Min-max scaling puts both features into 0 to 1, so no feature wins just because its unit is…"
    },
    "lesson": {
      "lead": "Scale both coordinates and compute the distance after scaling.",
      "steps": [
        "Import math and define scale(value, values).",
        "Scale a and b with the price and year lists.",
        "Compute the distance and print both scaled points and the distance."
      ],
      "code": "import math\nprices = [1000, 1100, 1200]\nyears = [2, 6, 10]\ndef scale(value, values):\n    return (value - min(values)) / (max(values) - min(values))\na = (scale(1000, prices), scale(2, years))\nb = (scale(1100, prices), scale(6, years))\ndistance = math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)\nprint(\"scaled a:\", tuple(round(v, 2) for v in a))\nprint(\"scaled b:\", tuple(round(v, 2) for v in b))\nprint(\"distance:\", round(distance, 2))",
      "tip": "Now both gaps are 0.5, so each feature contributes equally to the distance 0.71. The dollar unit no longer controls the score.",
      "output": "scaled a: (0.0, 0.0)\nscaled b: (0.5, 0.5)\ndistance: 0.71\n"
    },
    "task": "Use {{v:prices}} = [{{n:100}}, {{n:200}}, {{n:300}}] and {{v:years}} = [{{n:10}}, {{n:20}}, {{n:30}}]. Write {{fn:scale}} with min-max. Scale {{v:a}} = ({{n:150}}, {{n:10}}) and {{v:dials}} = ({{n:250}}, {{n:30}}), compute {{v:distance}} with {{fn:math.sqrt}}. Print {{s:\"scaled a:\"}}, {{s:\"scaled b:\"}} and {{s:\"distance:\"}}, rounded to two decimals where needed. Print these lines:\n{{out:scaled a: (0.25, 0.0)\\nscaled b: (0.75, 1.0)\\ndistance: 1.12}}",
    "expected": "scaled a: (0.25, 0.0)\nscaled b: (0.75, 1.0)\ndistance: 1.12",
    "hint": "Price scales to 0.25 and 0.75. Years scale to 0.0 and 1.0. The distance is the square root of 1.25.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def scale)(?=[^]*\(value - min\(values\)\) \/ \(max\(values\) - min\(values\)\))(?=[^]*scaled a:)(?=[^]*scaled b:)(?=[^]*distance:)/,
      "message": "Scale both coordinates with min-max and compute the distance.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "which feature counts in z",
    "ref": {
      "title": "z distance winner",
      "text": "A z-score distance divides each gap by that feature's standard deviation before squaring. In z units, a feature with a small sd can count more than a feature with a large sd.",
      "code": "p_gap = (1120 - 1100) / p_sd\ny_gap = (8 - 2) / y_sd\ndistance = math.sqrt(p_gap ** 2 + y_gap ** 2)\nprint(\"z gaps:\", round(p_gap, 2), round(y_gap, 2))\nprint(\"bigger z gap:\", \"years\" if y_gap > p_gap else \"price\")",
      "line": "A z-score distance divides each gap by that feature's standard deviation before squaring"
    },
    "lesson": {
      "lead": "Compute a z-score distance and name the feature with the bigger z gap.",
      "steps": [
        "Import math and write mean_sd(values).",
        "Get p_sd for prices and y_sd for years.",
        "Compute p_gap and y_gap for the two points, their distance and which gap is bigger."
      ],
      "code": "import math\nprices = [1000, 1100, 1200]\nyears = [2, 6, 10]\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((my_gauges - mean) ** 2 for my_gauges in values) / len(values))\n    return mean, sd\np_mean, p_sd = mean_sd(prices)\ny_mean, y_sd = mean_sd(years)\np_gap = (1120 - 1100) / p_sd\ny_gap = (8 - 2) / y_sd\ndistance = math.sqrt(p_gap ** 2 + y_gap ** 2)\nprint(\"raw gaps: 20 6\")\nprint(\"z gaps:\", round(p_gap, 2), round(y_gap, 2))\nprint(\"z distance:\", round(distance, 2))\nprint(\"bigger z gap:\", \"years\" if y_gap > p_gap else \"price\")",
      "tip": "In raw units the dollar gap is 20 and the year gap is 6, so price looks bigger. In z units the price gap is 0.24 and the year gap is 1.84, so years counts more. The z distance is 1.85.",
      "output": "raw gaps: 20 6\nz gaps: 0.24 1.84\nz distance: 1.85\nbigger z gap: years\n"
    },
    "task": "Use {{v:prices}} = [{{n:10}}, {{n:20}}, {{n:30}}, {{n:40}}] and {{v:years}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]. Write {{fn:mean_sd}} and compare the point at {{n:20}}, {{n:1}} with {{n:25}}, {{n:4}}. Compute {{v:p_gap}} as {{n:5}} divided by {{v:p_sd}} and {{v:y_gap}} as {{n:3}} divided by {{v:y_sd}}. Print {{s:\"raw gaps: 5 3\"}}, {{s:\"z gaps:\"}} rounded, {{s:\"z distance:\"}} rounded to two decimals, and {{s:\"bigger z gap:\"}} with the feature name. Print these lines:\n{{out:raw gaps: 5 3\\nz gaps: 0.45 2.68\\nz distance: 2.72\\nbigger z gap: years}}",
    "expected": "raw gaps: 5 3\nz gaps: 0.45 2.68\nz distance: 2.72\nbigger z gap: years",
    "hint": "The price sd is 11.18 and the year sd is 1.12. The z gaps are 0.45 and 2.68, so years is bigger and the distance is 2.72.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sd)(?=[^]*p_gap)(?=[^]*y_gap)(?=[^]*z gaps:)(?=[^]*z distance:)(?=[^]*bigger z gap:)/,
      "message": "Compute the z-score gaps, the z distance and name the bigger gap.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "nearest point with a loop",
    "ref": {
      "title": "running best",
      "text": "To find the row closest to a query, scale every row and the query with the same feature stats.",
      "code": "best_i = 0\nbest_d = None\nfor my_swings, (my_lifts, my_falls) in enumerate(rows):\n    my_dips = scale(my_lifts, prices)\n    my_waves = scale(my_falls, years)\n    my_tides = math.sqrt((my_dips - q[0]) ** 2 + (my_waves - q[1]) ** 2)\n    if best_d is None or my_tides < best_d:\n        best_d = my_tides\n        best_i = my_swings",
      "line": "To find the row closest to a query, scale every row and the query with the same feature stats"
    },
    "lesson": {
      "lead": "Find the nearest row to a query with a loop and a running best distance.",
      "steps": [
        "Import math and define scale(value, values).",
        "Scale the query and each row inside a loop over rows.",
        "Keep best_i and best_d, then print the scaled query, best row and best distance."
      ],
      "code": "import math\nrows = [(1000, 2), (2000, 8), (1500, 5), (3000, 1)]\nquery = (1400, 4)\nprices = [my_dials[0] for my_dials in rows]\nyears = [my_dials[1] for my_dials in rows]\ndef scale(v, values):\n    return (v - min(values)) / (max(values) - min(values))\nmy_meters = (scale(query[0], prices), scale(query[1], years))\nbest_i = 0\nbest_d = None\nfor my_marks, (my_grades, my_ages) in enumerate(rows):\n    my_rates = scale(my_grades, prices)\n    my_gains = scale(my_ages, years)\n    my_drifts = math.sqrt((my_rates - my_meters[0]) ** 2 + (my_gains - my_meters[1]) ** 2)\n    if best_d is None or my_drifts < best_d:\n        best_d = my_drifts\n        best_i = my_marks\nprint(\"query scaled:\", tuple(round(v, 2) for v in my_meters))\nprint(\"best row:\", rows[best_i])\nprint(\"best distance:\", round(best_d, 2))",
      "tip": "Row (1500, 5) scales to (0.25, 0.57), close to the query (0.2, 0.43). Its distance is 0.15, the smallest of the four rows. best_d ends as that smallest distance.",
      "output": "query scaled: (0.2, 0.43)\nbest row: (1500, 5)\nbest distance: 0.15\n"
    },
    "task": "Use {{v:meters}} = [({{n:5}}, {{n:1}}), ({{n:10}}, {{n:5}}), ({{n:8}}, {{n:3}}), ({{n:15}}, {{n:2}})] and {{v:query}} = ({{n:7}}, {{n:3}}). Scale both features, loop over {{v:meters}} with {{v:best_i}} and {{v:best_d}}, and print {{s:\"query scaled:\"}} with the rounded query, {{s:\"best row:\"}} with {{v:meters}} at {{v:best_i}}, and {{s:\"best distance:\"}} rounded to two decimals. Print these lines:\n{{out:query scaled: (0.2, 0.5)\\nbest row: (8, 3)\\nbest distance: 0.1}}",
    "expected": "query scaled: (0.2, 0.5)\nbest row: (8, 3)\nbest distance: 0.1",
    "hint": "The query scales to (0.2, 0.5). Row (8, 3) scales to (0.3, 0.5), only 0.1 away.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for i,)(?=[^]*enumerate\(meters\))(?=[^]*best_d = None)(?=[^]*best_d = d)(?=[^]*best row:)(?=[^]*best distance:)/,
      "message": "Loop over the scaled meters with a running best distance.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "percentages and shares",
    "ref": {
      "title": "shares of a total",
      "text": "A share is one part divided by the total. A percentage is the same share multiplied by 100.",
      "code": "total = sum(parts)\nshares = [round(part / total, 2) for part in parts]\npercentages = [round(part / total * 100, 1) for part in parts]\nprint(\"total:\", total)\nprint(\"shares:\", shares)\nprint(\"percentages:\", percentages)\nprint(\"shares add to:\", round(sum(shares), 2))",
      "line": "A share is one part divided by the total"
    },
    "lesson": {
      "lead": "Turn three parts into shares and percentages of their total.",
      "steps": [
        "Make parts and compute total = sum(parts).",
        "Build shares with part / total and percentages with part / total * 100.",
        "Print total, shares, percentages and the sum of shares."
      ],
      "code": "parts = [25, 15, 10]\ntotal = sum(parts)\nshares = [round(part / total, 2) for part in parts]\npercentages = [round(part / total * 100, 1) for part in parts]\nprint(\"total:\", total)\nprint(\"shares:\", shares)\nprint(\"percentages:\", percentages)\nprint(\"shares add to:\", round(sum(shares), 2))",
      "tip": "The parts are 25, 15 and 10 out of 50. Their shares are 0.5, 0.3 and 0.2, and they add to 1.0. The percentages are 50.0, 30.0 and 20.0. A percentage has no unit because the top and bottom have the same unit and cancel.",
      "output": "total: 50\nshares: [0.5, 0.3, 0.2]\npercentages: [50.0, 30.0, 20.0]\nshares add to: 1.0\n"
    },
    "task": "Use {{v:parts}} = [{{n:20}}, {{n:15}}, {{n:10}}, {{n:5}}]. Build {{v:shares}} and {{v:percentages}} as in the demo. Print {{s:\"total:\"}}, {{s:\"shares:\"}}, {{s:\"percentages:\"}} and {{s:\"shares add to:\"}} rounded to two decimals. Print these lines:\n{{out:total: 50\\nshares: [0.4, 0.3, 0.2, 0.1]\\npercentages: [40.0, 30.0, 20.0, 10.0]\\nshares add to: 1.0}}",
    "expected": "total: 50\nshares: [0.4, 0.3, 0.2, 0.1]\npercentages: [40.0, 30.0, 20.0, 10.0]\nshares add to: 1.0",
    "hint": "The total is 50. Divide each part by 50 for a share, then multiply by 100 for a percentage.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*total = sum\(parts\))(?=[^]*part \/ total)(?=[^]*shares:)(?=[^]*percentages:)(?=[^]*shares add to:)/,
      "message": "Divide each part by the total and show shares and percentages.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "distance and shares",
    "intro": "No new words. Pick your own prices, years and parts, then measure distance and shares.",
    "task": "Import {{fn:math}}. Write {{fn:scale}} with min-max and {{fn:mean_sd}}. Pick your own three rising prices for {{v:prices}} and three rising years for {{v:years}}, and build {{v:marks}} from your rows. Use the first and last row as two points: compute the raw distance, the min-max distance and the z distance, and name which gap is bigger. Pick a query point halfway between your first two rows and find the nearest scaled row with a running best. Choose your own three parts for {{v:parts}}. Print {{s:\"raw distance:\"}}, {{s:\"min-max distance:\"}}, {{s:\"z distance:\"}} with {{s:\"bigger:\"}}, {{s:\"nearest row:\"}} with its distance, {{s:\"share of first part:\"}}, {{s:\"share add to:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*def\s+scale\s*\()(?=[\s\S]*def\s+mean_sd\s*\()(?=[\s\S]*raw distance:)(?=[\s\S]*min-max distance:)(?=[\s\S]*z distance:)(?=[\s\S]*nearest row:)(?=[\s\S]*share of first part:)(?=[\s\S]*share add to:)(?=[\s\S]*print\s*\()/,
      "message": "Define scale and mean_sd with import math, then print the distance, nearest row, share and summary labels."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project: the eight rows",
    "ref": {
      "title": "house rows",
      "text": "This project compares eight hard-coded rows. Each row is (price in dollars, area in square metres, rating out of 5).",
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprint(\"rows:\", len(rows))\nprint(\"query:\", query)\nprint(\"first row:\", rows[0])\nprint(\"last row:\", rows[-1])",
      "line": "This project compares eight hard-coded rows"
    },
    "lesson": {
      "lead": "Store eight rows and one query, then print their count and first and last rows.",
      "steps": [
        "Copy the rows list and the query.",
        "Print len(rows) as the row count.",
        "Print the query, rows[0] and rows[-1]."
      ],
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprint(\"rows:\", len(rows))\nprint(\"query:\", query)\nprint(\"first row:\", rows[0])\nprint(\"last row:\", rows[-1])",
      "tip": "All three fields are stored raw. Price is in dollars, area is in square metres and rating is out of 5. They cannot be compared directly until they are scaled.",
      "output": "rows: 8\nquery: (135000, 68, 4.5)\nfirst row: (120000, 55, 4.2)\nlast row: (170000, 85, 4.0)\n"
    },
    "task": "Create {{v:grades}} with the same eight house tuples from the demo and set {{v:query}} = ({{n:140000}}, {{n:62}}, {{n:4.1}}). Print {{s:\"rows:\"}} with {{fn:len}} of {{v:grades}}, {{s:\"query:\"}} with {{v:query}}, {{s:\"first row:\"}} with {{v:grades}} at index {{n:0}}, and {{s:\"last row:\"}} with {{v:grades}} at index {{n:-1}}. Print these lines:\n{{out:rows: 8\\nquery: (140000, 62, 4.1)\\nfirst row: (120000, 55, 4.2)\\nlast row: (170000, 85, 4.0)}}",
    "expected": "rows: 8\nquery: (140000, 62, 4.1)\nfirst row: (120000, 55, 4.2)\nlast row: (170000, 85, 4.0)",
    "hint": "Copy the eight tuples exactly. Use grades[0] and grades[-1] for the first and last rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*grades = \[)(?=[^]*query = \(140000, 62, 4\.1\))(?=[^]*rows:)(?=[^]*query:)(?=[^]*first row:)(?=[^]*last row:)/,
      "message": "Store the eight grades and the query, then print the counts and the first and last rows.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project: scale price and area",
    "ref": {
      "title": "scale two features",
      "text": "Price and area have different units, so min-max scale each one with its own min and max. The minmax helper also guards against max equal to min.",
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_spans[0] for main_spans in rows]\nareas = [main_spans[1] for main_spans in rows]\ndef minmax(value, values):\n    lo = min(values)\n    hi = max(values)\n    if hi == lo:\n        return 0.0\n    return (value - lo) / (hi - lo)\nprint(\"price range:\", min(prices), max(prices))\nprint(\"area range:\", min(areas), max(areas))\nprint(\"row 1 scaled:\", round(minmax(120000, prices), 2), round(minmax(55, areas), 2))\nprint(\"query scaled:\", round(minmax(135000, prices), 2), round(minmax(68, areas), 2))",
      "line": "Price and area have different units, so min-max scale each one with its own min and max"
    },
    "lesson": {
      "lead": "Min-max scale price and area with a guarded helper.",
      "steps": [
        "Split prices and areas out of rows.",
        "Write minmax(value, values) with the hi == lo guard.",
        "Print both ranges and the scaled price and area for row 1 and the query."
      ],
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_heights[0] for main_heights in rows]\nareas = [main_heights[1] for main_heights in rows]\ndef minmax(value, values):\n    lo = min(values)\n    hi = max(values)\n    if hi == lo:\n        return 0.0\n    return (value - lo) / (hi - lo)\nprint(\"price range:\", min(prices), max(prices))\nprint(\"area range:\", min(areas), max(areas))\nprint(\"row 1 scaled:\", round(minmax(120000, prices), 2), round(minmax(55, areas), 2))\nprint(\"query scaled:\", round(minmax(135000, prices), 2), round(minmax(68, areas), 2))",
      "tip": "Row 1 price 120000 is 0.16 of the way from 95000 to 250000, and area 55 is 0.15 of the way from 45 to 110. The query scales to 0.26 and 0.35. Both features now share the same 0 to 1 range.",
      "output": "price range: 95000 250000\narea range: 45 110\nrow 1 scaled: 0.16 0.15\nquery scaled: 0.26 0.35\n"
    },
    "task": "Use the same eight rows and the query at {{n:140000}}, {{n:62}}, {{n:4.1}}. Collect {{v:prices}} and {{v:areas}}. Write the guarded {{fn:minmax}} helper. Print {{s:\"price range:\"}} and {{s:\"area range:\"}}, then {{s:\"row 1 scaled:\"}} for {{n:120000}} and {{n:55}}, and {{s:\"query scaled:\"}} for {{n:140000}} and {{n:62}}, rounded to two decimals. Print these lines:\n{{out:price range: 95000 250000\\narea range: 45 110\\nrow 1 scaled: 0.16 0.15\\nquery scaled: 0.29 0.26}}",
    "expected": "price range: 95000 250000\narea range: 45 110\nrow 1 scaled: 0.16 0.15\nquery scaled: 0.29 0.26",
    "hint": "Compute lo and hi inside minmax. Return 0.0 if hi equals lo, otherwise divide the gap by the range.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def minmax)(?=[^]*if hi == lo)(?=[^]*minmax\(120000, prices\))(?=[^]*minmax\(140000, prices\))(?=[^]*price range:)(?=[^]*area range:)(?=[^]*row 1 scaled:)(?=[^]*query scaled:)/,
      "message": "Scale price and area with min-max and print the ranges and sample results.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project: z-score the rating",
    "ref": {
      "title": "z-score a rating",
      "text": "Ratings are out of 5, so they need a different scale. Z-scores center the rating at its mean and divide by its sd.",
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nimport math\nratings = [main_widths[2] for main_widths in rows]\ndef mean_sd(main_speeds):\n    mean = sum(main_speeds) / len(main_speeds)\n    sd = math.sqrt(sum((main_distances - mean) ** 2 for main_distances in main_speeds) / len(main_speeds))\n    return mean, sd\ndef z_score(main_margins, main_speeds):\n    mean, sd = mean_sd(main_speeds)\n    if sd == 0:\n        return 0.0\n    return (main_margins - mean) / sd\nmean, sd = mean_sd(ratings)\nprint(\"rating mean, sd:\", round(mean, 2), round(sd, 2))\nprint(\"rating z:\", [round(z_score(main_widths[2], ratings), 2) for main_widths in rows])\nprint(\"query rating z:\", round(z_score(4.5, ratings), 2))",
      "line": "Ratings are out of 5, so they need a different scale"
    },
    "lesson": {
      "lead": "Z-score the rating column with the mean_sd and z_score helpers.",
      "steps": [
        "Import math and collect ratings.",
        "Write mean_sd and z_score with a zero sd guard.",
        "Print the rating mean and sd, every rating z-score and the query rating z-score."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nratings = [main_ranges[2] for main_ranges in rows]\ndef mean_sd(main_peaks):\n    mean = sum(main_peaks) / len(main_peaks)\n    sd = math.sqrt(sum((main_valleys - mean) ** 2 for main_valleys in main_peaks) / len(main_peaks))\n    return mean, sd\ndef z_score(main_depths, main_peaks):\n    mean, sd = mean_sd(main_peaks)\n    if sd == 0:\n        return 0.0\n    return (main_depths - mean) / sd\nmean, sd = mean_sd(ratings)\nprint(\"rating mean, sd:\", round(mean, 2), round(sd, 2))\nprint(\"rating z:\", [round(z_score(main_ranges[2], ratings), 2) for main_ranges in rows])\nprint(\"query rating z:\", round(z_score(4.5, ratings), 2))",
      "tip": "The rating 4.5 sits 0.46 sd above the mean 4.34. The lowest rating 3.8 has z -1.52 and the highest 4.9 has z 1.59. All three project features are now scaled, each in its own fair way.",
      "output": "rating mean, sd: 4.34 0.35\nrating z: [-0.39, 0.74, -1.52, 1.59, 0.18, -0.67, 1.03, -0.96]\nquery rating z: 0.46\n"
    },
    "task": "Use the same rows and {{v:ratings}} = [{{n:4.2}}, {{n:4.6}}, {{n:3.8}}, {{n:4.9}}, {{n:4.4}}, {{n:4.1}}, {{n:4.7}}, {{n:4.0}}]. Import {{fn:math}}, define {{fn:mean_sd}} and {{fn:z_score}} with the zero sd guard. Print {{s:\"rating mean, sd:\"}}, {{s:\"rating z:\"}} and {{s:\"query rating z:\"}} for {{n:4.1}}, with the numbers rounded to two decimals. Print these lines:\n{{out:rating mean, sd: 4.34 0.35\\nrating z: [-0.39, 0.74, -1.52, 1.59, 0.18, -0.67, 1.03, -0.96]\\nquery rating z: -0.67}}",
    "expected": "rating mean, sd: 4.34 0.35\nrating z: [-0.39, 0.74, -1.52, 1.59, 0.18, -0.67, 1.03, -0.96]\nquery rating z: -0.67",
    "hint": "Collect ratings = [r[2] for r in rows]. In z_score, return 0.0 when sd equals 0, otherwise divide the gap by sd.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sd)(?=[^]*def z_score)(?=[^]*if sd == 0)(?=[^]*rating mean, sd:)(?=[^]*rating z:)(?=[^]*query rating z:)/,
      "message": "Use a helper to z-score the rating and the query rating.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project: scale the query",
    "ref": {
      "title": "scale the query",
      "text": "The query must be scaled with the same stats as the rows: the price min and max, the area min and max and the rating mean and sd. Never compute fresh stats from the query.",
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_doses[0] for main_doses in rows]\nareas = [main_doses[1] for main_doses in rows]\nratings = [main_doses[2] for main_doses in rows]\ndef minmax(value, main_levels):\n    lo = min(main_levels)\n    hi = max(main_levels)\n    if hi == lo:\n        return 0.0\n    return (value - lo) / (hi - lo)\ndef mean_sd(main_levels):\n    mean = sum(main_levels) / len(main_levels)\n    sd = math.sqrt(sum((main_readings - mean) ** 2 for main_readings in main_levels) / len(main_levels))\n    return mean, sd\ndef z_score(value, main_levels):\n    mean, sd = mean_sd(main_levels)\n    if sd == 0:\n        return 0.0\n    return (value - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nprint(\"scaled query:\", tuple(round(v, 2) for v in scaled_query))\nprint(\"first scaled row:\", tuple(round(v, 2) for v in scaled_rows[0]))\nprint(\"last scaled row:\", tuple(round(v, 2) for v in scaled_rows[-1]))",
      "line": "The query must be scaled with the same stats as the rows: the price min and max, the area min…"
    },
    "lesson": {
      "lead": "Scale every row and the query with the same feature stats.",
      "steps": [
        "Build prices, areas and ratings from rows.",
        "Write minmax, mean_sd and z_score.",
        "Build scaled_rows and scaled_query and print the query and the first and last scaled rows."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_offsets[0] for main_offsets in rows]\nareas = [main_offsets[1] for main_offsets in rows]\nratings = [main_offsets[2] for main_offsets in rows]\ndef minmax(value, main_shifts):\n    lo = min(main_shifts)\n    hi = max(main_shifts)\n    if hi == lo:\n        return 0.0\n    return (value - lo) / (hi - lo)\ndef mean_sd(main_shifts):\n    mean = sum(main_shifts) / len(main_shifts)\n    sd = math.sqrt(sum((main_loads - mean) ** 2 for main_loads in main_shifts) / len(main_shifts))\n    return mean, sd\ndef z_score(value, main_shifts):\n    mean, sd = mean_sd(main_shifts)\n    if sd == 0:\n        return 0.0\n    return (value - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nprint(\"scaled query:\", tuple(round(v, 2) for v in scaled_query))\nprint(\"first scaled row:\", tuple(round(v, 2) for v in scaled_rows[0]))\nprint(\"last scaled row:\", tuple(round(v, 2) for v in scaled_rows[-1]))",
      "tip": "The query scales to (0.26, 0.35, 0.46), all between 0 and 1 here. The rating z-scores can pass 1 or go below -1, as the first and last rows show. The three scaled fields are now comparable.",
      "output": "scaled query: (0.26, 0.35, 0.46)\nfirst scaled row: (0.16, 0.15, -0.39)\nlast scaled row: (0.48, 0.62, -0.96)\n"
    },
    "task": "Use the same rows and {{v:query}} = ({{n:140000}}, {{n:62}}, {{n:4.1}}). Define {{fn:minmax}}, {{fn:mean_sd}} and {{fn:z_score}} with zero guards. Build {{v:scaled_rows}} and {{v:scaled_query}}, then print {{s:\"scaled query:\"}}, {{s:\"first scaled row:\"}} and {{s:\"last scaled row:\"}} with each value rounded to two decimals. Print these lines:\n{{out:scaled query: (0.29, 0.26, -0.67)\\nfirst scaled row: (0.16, 0.15, -0.39)\\nlast scaled row: (0.48, 0.62, -0.96)}}",
    "expected": "scaled query: (0.29, 0.26, -0.67)\nfirst scaled row: (0.16, 0.15, -0.39)\nlast scaled row: (0.48, 0.62, -0.96)",
    "hint": "For each row, append minmax of price and area and z_score of rating. Scale the query with the same three lists.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scaled_rows = \[\])(?=[^]*scaled_query =)(?=[^]*scaled query:)(?=[^]*first scaled row:)(?=[^]*last scaled row:)/,
      "message": "Scale every row and the query with the same stats.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project: nearest by distance",
    "ref": {
      "title": "nearest with a loop",
      "text": "Now compare each scaled row with the scaled query. sqrt and keep a running best.",
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_rates[0] for main_rates in rows]\nareas = [main_rates[1] for main_rates in rows]\nratings = [main_rates[2] for main_rates in rows]\ndef minmax(main_gains, main_drifts):\n    lo = min(main_drifts)\n    hi = max(main_drifts)\n    if hi == lo:\n        return 0.0\n    return (main_gains - lo) / (hi - lo)\ndef mean_sd(main_drifts):\n    mean = sum(main_drifts) / len(main_drifts)\n    sd = math.sqrt(sum((main_swings - mean) ** 2 for main_swings in main_drifts) / len(main_drifts))\n    return mean, sd\ndef z_score(main_gains, main_drifts):\n    mean, sd = mean_sd(main_drifts)\n    if sd == 0:\n        return 0.0\n    return (main_gains - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor main_lifts, scaled in enumerate(scaled_rows):\n    main_falls = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or main_falls < best_d:\n        best_d = main_falls\n        best_i = main_lifts\nprint(\"best row number:\", best_i + 1)\nprint(\"best raw row:\", rows[best_i])\nprint(\"best distance:\", round(best_d, 2))",
      "line": "Now compare each scaled row with the scaled query"
    },
    "lesson": {
      "lead": "Loop over the scaled rows and keep the smallest distance to the scaled query.",
      "steps": [
        "Build scaled_rows and scaled_query.",
        "Loop with enumerate and compute the three-field distance with math.sqrt.",
        "Keep best_i and best_d and print the row number, raw row and distance."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_gauges[0] for main_gauges in rows]\nareas = [main_gauges[1] for main_gauges in rows]\nratings = [main_gauges[2] for main_gauges in rows]\ndef minmax(main_dials, main_meters):\n    lo = min(main_meters)\n    hi = max(main_meters)\n    if hi == lo:\n        return 0.0\n    return (main_dials - lo) / (hi - lo)\ndef mean_sd(main_meters):\n    mean = sum(main_meters) / len(main_meters)\n    sd = math.sqrt(sum((main_marks - mean) ** 2 for main_marks in main_meters) / len(main_meters))\n    return mean, sd\ndef z_score(main_dials, main_meters):\n    mean, sd = mean_sd(main_meters)\n    if sd == 0:\n        return 0.0\n    return (main_dials - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor main_grades, scaled in enumerate(scaled_rows):\n    main_ages = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or main_ages < best_d:\n        best_d = main_ages\n        best_i = main_grades\nprint(\"best row number:\", best_i + 1)\nprint(\"best raw row:\", rows[best_i])\nprint(\"best distance:\", round(best_d, 2))",
      "tip": "Row 5 is (150000, 70, 4.4), and its scaled triple is (0.35, 0.38, 0.18). The query is (0.26, 0.35, 0.46). The gaps are small, so the distance is 0.3 and the running best ends on row 5.",
      "output": "best row number: 5\nbest raw row: (150000, 70, 4.4)\nbest distance: 0.3\n"
    },
    "task": "Use the same project setup with {{v:query}} = ({{n:140000}}, {{n:62}}, {{n:4.1}}). Define the three helpers with zero guards and build the scaled ages and query. Find the nearest scaled row with a loop, then print {{s:\"best row number:\"}} with {{v:best_i}} + {{n:1}}, {{s:\"best raw row:\"}} with {{v:ages}} at {{v:best_i}}, and {{s:\"best distance:\"}} rounded to two decimals. Print these lines:\n{{out:best row number: 1\\nbest raw row: (120000, 55, 4.2)\\nbest distance: 0.33}}",
    "expected": "best row number: 1\nbest raw row: (120000, 55, 4.2)\nbest distance: 0.33",
    "hint": "Initialize best_i = 0 and best_d = None. Update both only when best_d is None or d is less than best_d.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_i = 0)(?=[^]*best_d = None)(?=[^]*if best_d is None or d < best_d)(?=[^]*best row number:)(?=[^]*best raw row:)(?=[^]*best distance:)/,
      "message": "Find the closest scaled row with a loop and a running best.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "a small scaled search",
    "intro": "No new words. Pick your own rates and query, scale each field fairly and find the nearest row.",
    "task": "Import {{fn:math}}. Pick your own five rates as rows of three numbers for {{v:rates}} (two plain numbers and one decimal) and choose your own query row {{v:query}}. Define {{fn:minmax}}, {{fn:mean_sd}} and {{fn:z_score}} with the zero sd guard. Min-max scale the first two fields, z-score the third and scale the query with the same stats. Find the nearest scaled row with a running best. Print {{s:\"query scaled:\"}}, {{s:\"best row:\"}}, {{s:\"best distance:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*def\s+minmax\s*\()(?=[\s\S]*def\s+mean_sd\s*\()(?=[\s\S]*def\s+z_score\s*\()(?=[\s\S]*if\s+sd\s*==\s*0)(?=[\s\S]*query scaled:)(?=[\s\S]*best row:)(?=[\s\S]*best distance:)(?=[\s\S]*print\s*\()/,
      "message": "Define minmax, mean_sd and z_score with an sd == 0 guard, then print the scaled query, best row, best distance and summary."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: the clean pick line",
    "ref": {
      "title": "clean pick line",
      "text": "A result is easier to read when it is one clean line. Print the row number, then the raw price, area and rating, then the rounded scaled distance.",
      "code": "print(f\"pick: row {best_i + 1}, price {rows[best_i][0]}, area {rows[best_i][1]}, rating {rows[best_i][2]}, distance {round(best_d, 2)}\")",
      "line": "A result is easier to read when it is one clean line"
    },
    "lesson": {
      "lead": "Print the pick in one clean line with raw numbers and the scaled distance.",
      "steps": [
        "Run the project search to get best_i and best_d.",
        "Build one f-string with the row number and the three raw fields.",
        "Print the line with the distance rounded to two decimals."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [main_dips[0] for main_dips in rows]\nareas = [main_dips[1] for main_dips in rows]\nratings = [main_dips[2] for main_dips in rows]\ndef minmax(main_waves, values):\n    lo = min(values)\n    hi = max(values)\n    if hi == lo:\n        return 0.0\n    return (main_waves - lo) / (hi - lo)\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((main_tides - mean) ** 2 for main_tides in values) / len(values))\n    return mean, sd\ndef z_score(main_waves, values):\n    mean, sd = mean_sd(values)\n    if sd == 0:\n        return 0.0\n    return (main_waves - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor main_pulses, scaled in enumerate(scaled_rows):\n    raw_heights = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or raw_heights < best_d:\n        best_d = raw_heights\n        best_i = main_pulses\nprint(f\"pick: row {best_i + 1}, price {rows[best_i][0]}, area {rows[best_i][1]}, rating {rows[best_i][2]}, distance {round(best_d, 2)}\")",
      "tip": "This already matches the label in the model's view: a clean line, raw numbers with units, and one scaled distance. No scaling values clutter the output.",
      "output": "pick: row 5, price 150000, area 70, rating 4.4, distance 0.3\n"
    },
    "task": "Run the full scaled search on the eight rows and {{v:query}} = ({{n:140000}}, {{n:62}}, {{n:4.1}}). Print one f-string line with {{s:\"pick: row\"}}, {{v:best_i}} + {{n:1}}, the pick's raw price, area and rating, and {{v:best_d}} rounded to two decimals. Print this line:\n{{out:pick: row 1, price 120000, area 55, rating 4.2, distance 0.33}}",
    "expected": "pick: row 1, price 120000, area 55, rating 4.2, distance 0.33",
    "hint": "Use an f-string with {best_i + 1}, {rows[best_i][0]}, {rows[best_i][1]}, {rows[best_i][2]} and {round(best_d, 2)}.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*pick: row)(?=[^]*rows\[best_i\]\[0\])(?=[^]*rows\[best_i\]\[1\])(?=[^]*rows\[best_i\]\[2\])(?=[^]*round\(best_d, 2\))/,
      "message": "Print one clean pick line with the raw numbers and the scaled distance.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: raw versus scaled",
    "ref": {
      "title": "why scaling changes",
      "text": "Compare the unscaled nearest row with the scaled nearest row.",
      "code": "raw_best_d = None\nfor raw_speeds, row in enumerate(rows):\n    raw_distances = math.sqrt((row[0] - query[0]) ** 2 + (row[1] - query[1]) ** 2 + (row[2] - query[2]) ** 2)\n    if raw_best_d is None or raw_distances < raw_best_d:\n        raw_best_d = raw_distances\n        raw_best_i = raw_speeds\nprint(\"pick changed:\", raw_best_i != best_i)",
      "line": "Compare the unscaled nearest row with the scaled nearest row"
    },
    "lesson": {
      "lead": "Compare the unscaled nearest row with the scaled nearest row.",
      "steps": [
        "Run the scaled project search to get best_i and best_d.",
        "Loop over raw rows with a running raw best and print its row number and distance.",
        "Print the scaled pick and whether the pick changed."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [raw_spans[0] for raw_spans in rows]\nareas = [raw_spans[1] for raw_spans in rows]\nratings = [raw_spans[2] for raw_spans in rows]\ndef minmax(raw_ranges, raw_peaks):\n    lo = min(raw_peaks)\n    hi = max(raw_peaks)\n    if hi == lo:\n        return 0.0\n    return (raw_ranges - lo) / (hi - lo)\ndef mean_sd(raw_peaks):\n    mean = sum(raw_peaks) / len(raw_peaks)\n    sd = math.sqrt(sum((raw_valleys - mean) ** 2 for raw_valleys in raw_peaks) / len(raw_peaks))\n    return mean, sd\ndef z_score(raw_ranges, raw_peaks):\n    mean, sd = mean_sd(raw_peaks)\n    if sd == 0:\n        return 0.0\n    return (raw_ranges - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor raw_depths, scaled in enumerate(scaled_rows):\n    raw_widths = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or raw_widths < best_d:\n        best_d = raw_widths\n        best_i = raw_depths\nraw_best_i = 0\nraw_best_d = None\nfor raw_depths, row in enumerate(rows):\n    raw_widths = math.sqrt((row[0] - query[0]) ** 2 + (row[1] - query[1]) ** 2 + (row[2] - query[2]) ** 2)\n    if raw_best_d is None or raw_widths < raw_best_d:\n        raw_best_d = raw_widths\n        raw_best_i = raw_depths\nprint(\"raw pick row:\", raw_best_i + 1)\nprint(\"raw distance:\", round(raw_best_d, 2))\nprint(\"scaled pick row:\", best_i + 1)\nprint(\"scaled distance:\", round(best_d, 2))\nprint(\"pick changed:\", raw_best_i != best_i)",
      "tip": "The raw distance is 5000.01 because it is almost all dollars, and it picks row 7. The scaled distance is 0.3 and picks row 5, which is also better on area and rating for the query. Scaling made the choice fair.",
      "output": "raw pick row: 7\nraw distance: 5000.01\nscaled pick row: 5\nscaled distance: 0.3\npick changed: True\n"
    },
    "task": "Run the full scaled project and a raw running-best loop over the eight rows with the query at {{n:140000}}, {{n:62}}, {{n:4.1}}. Print {{s:\"raw pick row:\"}}, {{s:\"raw distance:\"}}, {{s:\"scaled pick row:\"}}, {{s:\"scaled distance:\"}} and {{s:\"pick changed:\"}} for whether the two pick indexes differ. Print these lines:\n{{out:raw pick row: 7\\nraw distance: 10000.0\\nscaled pick row: 1\\nscaled distance: 0.33\\npick changed: true}}",
    "expected": "raw pick row: 7\nraw distance: 10000.0\nscaled pick row: 1\nscaled distance: 0.33\npick changed: true",
    "hint": "Compute the raw distance with row[0] - query[0], row[1] - query[1] and row[2] - query[2]. Keep the smallest as raw_best_d.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_best_d = None)(?=[^]*raw pick row:)(?=[^]*raw distance:)(?=[^]*scaled pick row:)(?=[^]*scaled distance:)(?=[^]*pick changed:)/,
      "message": "Compute the unscaled nearest row and compare it with the scaled pick.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: check the ranges",
    "ref": {
      "title": "check the bounds",
      "text": "Check the min and max of scaled price and area and the mean and sd of rating z-scores.",
      "code": "print(\"price scaled:\", round(min(scaled_prices), 2), round(max(scaled_prices), 2))\nprint(\"area scaled:\", round(min(scaled_areas), 2), round(max(scaled_areas), 2))\nprint(\"rating z mean, sd:\", round(r_mean, 2) + 0.0, round(r_sd, 2))",
      "line": "Check the min and max of scaled price and area and the mean and sd of rating z-scores"
    },
    "lesson": {
      "lead": "Check the min and max of scaled price and area and the mean and sd of rating z-scores.",
      "steps": [
        "Run the full project setup to build scaled_rows.",
        "Collect scaled_prices, scaled_areas and scaled_ratings.",
        "Compute the rating z mean and sd and print all three checks."
      ],
      "code": "import math\nraw_margins = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [raw_offsets[0] for raw_offsets in raw_margins]\nareas = [raw_offsets[1] for raw_offsets in raw_margins]\nratings = [raw_offsets[2] for raw_offsets in raw_margins]\ndef minmax(raw_shifts, raw_loads):\n    lo = min(raw_loads)\n    hi = max(raw_loads)\n    if hi == lo:\n        return 0.0\n    return (raw_shifts - lo) / (hi - lo)\ndef mean_sd(raw_loads):\n    mean = sum(raw_loads) / len(raw_loads)\n    sd = math.sqrt(sum((raw_doses - mean) ** 2 for raw_doses in raw_loads) / len(raw_loads))\n    return mean, sd\ndef z_score(raw_shifts, raw_loads):\n    mean, sd = mean_sd(raw_loads)\n    if sd == 0:\n        return 0.0\n    return (raw_shifts - mean) / sd\nscaled_rows = []\nfor price, area, rating in raw_margins:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor raw_levels, scaled in enumerate(scaled_rows):\n    raw_readings = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or raw_readings < best_d:\n        best_d = raw_readings\n        best_i = raw_levels\nscaled_prices = [s[0] for s in scaled_rows]\nscaled_areas = [s[1] for s in scaled_rows]\nscaled_ratings = [s[2] for s in scaled_rows]\nr_mean = sum(scaled_ratings) / len(scaled_ratings)\nr_sd = math.sqrt(sum((raw_doses - r_mean) ** 2 for raw_doses in scaled_ratings) / len(scaled_ratings))\nprint(\"price scaled:\", round(min(scaled_prices), 2), round(max(scaled_prices), 2))\nprint(\"area scaled:\", round(min(scaled_areas), 2), round(max(scaled_areas), 2))\nprint(\"rating z mean, sd:\", round(r_mean, 2) + 0.0, round(r_sd, 2))",
      "tip": "Price and area each hit 0.0 and 1.0. The rating z column has mean 0.0 and sd 1.0 by construction. Adding 0.0 turns a tiny negative rounding result into 0.0 for a clean print.",
      "output": "price scaled: 0.0 1.0\narea scaled: 0.0 1.0\nrating z mean, sd: 0.0 1.0\n"
    },
    "task": "Use the same project setup. Collect {{v:scaled_prices}}, {{v:scaled_areas}} and {{v:scaled_ratings}}. Compute {{v:r_mean}} and {{v:r_sd}} for the scaled ratings. Print {{s:\"price scaled:\"}} and {{s:\"area scaled:\"}}, each with min and max rounded to two decimals, and {{s:\"rating z mean, sd:\"}} rounded to two decimals. Print these lines:\n{{out:price scaled: 0.0 1.0\\narea scaled: 0.0 1.0\\nrating z mean, sd: 0.0 1.0}}",
    "expected": "price scaled: 0.0 1.0\narea scaled: 0.0 1.0\nrating z mean, sd: 0.0 1.0",
    "hint": "For the rating z mean use round(r_mean, 2) + 0.0. For its sd take math.sqrt of the mean squared gap of scaled_ratings.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scaled_prices)(?=[^]*scaled_areas)(?=[^]*scaled_ratings)(?=[^]*price scaled:)(?=[^]*area scaled:)(?=[^]*rating z mean, sd:)/,
      "message": "Check that the scaled price and area stay from 0 to 1 and the rating z has mean 0 and sd 1.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: nearest helper",
    "ref": {
      "title": "nearest helper",
      "text": "Put the nearest search in a helper so the project can call it more than once.",
      "code": "def nearest(scaled_rows, scaled_query):\n    best_i = 0\n    best_d = None\n    for raw_gains, scaled in enumerate(scaled_rows):\n        raw_drifts = math.sqrt(sum((a - raw_swings) ** 2 for a, raw_swings in zip(scaled, scaled_query)))\n        if best_d is None or raw_drifts < best_d:\n            best_d = raw_drifts\n            best_i = raw_gains\n    return best_i + 1, best_d",
      "line": "Put the nearest search in a helper so the project can call it more than once"
    },
    "lesson": {
      "lead": "Move the nearest-row loop into a reusable helper.",
      "steps": [
        "Run the full project setup to build scaled_rows and scaled_query.",
        "Define nearest(scaled_rows, scaled_query) with a loop and a running best.",
        "Call it, then print the row number, distance and raw row."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [raw_gauges[0] for raw_gauges in rows]\nareas = [raw_gauges[1] for raw_gauges in rows]\nratings = [raw_gauges[2] for raw_gauges in rows]\ndef minmax(raw_dials, raw_meters):\n    lo = min(raw_meters)\n    hi = max(raw_meters)\n    if hi == lo:\n        return 0.0\n    return (raw_dials - lo) / (hi - lo)\ndef mean_sd(raw_meters):\n    mean = sum(raw_meters) / len(raw_meters)\n    sd = math.sqrt(sum((raw_marks - mean) ** 2 for raw_marks in raw_meters) / len(raw_meters))\n    return mean, sd\ndef z_score(raw_dials, raw_meters):\n    mean, sd = mean_sd(raw_meters)\n    if sd == 0:\n        return 0.0\n    return (raw_dials - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor raw_grades, scaled in enumerate(scaled_rows):\n    raw_ages = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or raw_ages < best_d:\n        best_d = raw_ages\n        best_i = raw_grades\ndef nearest(scaled_rows, scaled_query):\n    best_i = 0\n    best_d = None\n    for raw_grades, scaled in enumerate(scaled_rows):\n        raw_ages = math.sqrt(sum((a - raw_rates) ** 2 for a, raw_rates in zip(scaled, scaled_query)))\n        if best_d is None or raw_ages < best_d:\n            best_d = raw_ages\n            best_i = raw_grades\n    return best_i + 1, best_d\nrow_number, distance = nearest(scaled_rows, scaled_query)\nprint(\"nearest row number:\", row_number)\nprint(\"nearest distance:\", round(distance, 2))\nprint(\"nearest raw:\", rows[row_number - 1])",
      "tip": "The helper returns 5 and 0.3. Using rows[row_number - 1] turns the 1-based row number back into the list index and gives the raw tuple (150000, 70, 4.4).",
      "output": "nearest row number: 5\nnearest distance: 0.3\nnearest raw: (150000, 70, 4.4)\n"
    },
    "task": "Define {{fn:nearest}} with parameters {{v:scaled_rows}} and {{v:scaled_query}} that returns the winning row number as {{v:best_i}} + {{n:1}} and {{v:best_d}}. Run the project search with the query at {{n:140000}}, {{n:62}}, {{n:4.1}} and call it. Print {{s:\"nearest row number:\"}}, {{s:\"nearest distance:\"}} rounded to two decimals, and {{s:\"nearest raw:\"}} with the matching raw row. Print these lines:\n{{out:nearest row number: 1\\nnearest distance: 0.33\\nnearest raw: (120000, 55, 4.2)}}",
    "expected": "nearest row number: 1\nnearest distance: 0.33\nnearest raw: (120000, 55, 4.2)",
    "hint": "Inside nearest, update best_i and best_d when best_d is None or d is less than best_d. Return best_i + 1, best_d.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def nearest)(?=[^]*return best_i \+ 1, best_d)(?=[^]*nearest row number:)(?=[^]*nearest distance:)(?=[^]*nearest raw:)/,
      "message": "Put the nearest search in a helper and print its results.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: rank by distance",
    "ref": {
      "title": "rank the rows",
      "text": "A nearest search gives one winner. Ranking every row by scaled distance shows how close the other rows are.",
      "code": "ranked = []\nfor i, scaled in enumerate(scaled_rows):\n    d = math.sqrt(sum((a - raw_pulses) ** 2 for a, raw_pulses in zip(scaled, scaled_query)))\n    ranked.append((round(d, 2), i + 1))\nranked.sort()\nprint(\"ranked:\", ranked)\nprint(\"top row:\", ranked[0][1], \"distance:\", ranked[0][0])",
      "line": "A nearest search gives one winner"
    },
    "lesson": {
      "lead": "Build a sorted list of all rows by scaled distance.",
      "steps": [
        "Run the full project setup.",
        "Append (round(d, 2), i + 1) for every scaled row.",
        "Sort the list and print the ranked list and the top row and distance."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [raw_lifts[0] for raw_lifts in rows]\nareas = [raw_lifts[1] for raw_lifts in rows]\nratings = [raw_lifts[2] for raw_lifts in rows]\ndef minmax(raw_falls, raw_dips):\n    lo = min(raw_dips)\n    hi = max(raw_dips)\n    if hi == lo:\n        return 0.0\n    return (raw_falls - lo) / (hi - lo)\ndef mean_sd(raw_dips):\n    mean = sum(raw_dips) / len(raw_dips)\n    sd = math.sqrt(sum((raw_waves - mean) ** 2 for raw_waves in raw_dips) / len(raw_dips))\n    return mean, sd\ndef z_score(raw_falls, raw_dips):\n    mean, sd = mean_sd(raw_dips)\n    if sd == 0:\n        return 0.0\n    return (raw_falls - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor i, scaled in enumerate(scaled_rows):\n    d = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or d < best_d:\n        best_d = d\n        best_i = i\nranked = []\nfor i, scaled in enumerate(scaled_rows):\n    d = math.sqrt(sum((a - raw_tides) ** 2 for a, raw_tides in zip(scaled, scaled_query)))\n    ranked.append((round(d, 2), i + 1))\nranked.sort()\nprint(\"ranked:\", ranked)\nprint(\"top row:\", ranked[0][1], \"distance:\", ranked[0][0])",
      "tip": "Row 5 wins at 0.3, then row 2 at 0.45 and row 7 at 0.58. Row 3 is last at 2.03. Sorting tuples compares the distance first, which is exactly the ranking you want.",
      "output": "ranked: [(0.3, 5), (0.45, 2), (0.58, 7), (0.88, 1), (1.3, 6), (1.46, 8), (1.5, 4), (2.03, 3)]\ntop row: 5 distance: 0.3\n"
    },
    "task": "Use the same project setup with the query at {{n:140000}}, {{n:62}}, {{n:4.1}}. Build {{v:ranked}} by appending {{fn:round}} of the distance to two decimals paired with the row number, then sort {{v:ranked}}. Print {{s:\"ranked:\"}} and {{s:\"top row:\"}} with the top row number and its distance. Print these lines:\n{{out:ranked: [(0.33, 1), (0.49, 8), (0.68, 6), (0.86, 5), (0.93, 3), (1.46, 2), (1.7, 7), (2.49, 4)]\\ntop row: 1 distance: 0.33}}",
    "expected": "ranked: [(0.33, 1), (0.49, 8), (0.68, 6), (0.86, 5), (0.93, 3), (1.46, 2), (1.7, 7), (2.49, 4)]\ntop row: 1 distance: 0.33",
    "hint": "Compute d with sum((a - b) ** 2 for a, b in zip(scaled, scaled_query)) inside math.sqrt.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*ranked = \[\])(?=[^]*ranked\.append)(?=[^]*ranked\.sort\(\))(?=[^]*ranked:)(?=[^]*top row:)/,
      "message": "Rank all rows by scaled distance with a list and sort.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "six rows, one pick",
    "intro": "No new words. Pick your own six rows and query, then print one clean pick line.",
    "task": "Import {{fn:math}}. Pick your own six rows of three numbers for {{v:rows}} (price, area and rating) and your own query triple {{v:query}}. Define {{fn:minmax}}, {{fn:mean_sd}} and {{fn:z_score}} with zero guards. Scale the first two fields with min-max and the third with z-score, using the rows' stats for the query too. Find the nearest scaled row with a running best. Print {{s:\"query scaled:\"}}, one clean f-string line like {{out:pick: row 6, price 90000, area 65, rating 4.0, distance 0.07}} with your raw numbers, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+minmax\s*\()(?=[\s\S]*def\s+mean_sd\s*\()(?=[\s\S]*def\s+z_score\s*\()(?=[\s\S]*if\s+sd\s*==\s*0)(?=[\s\S]*query scaled:)(?=[\s\S]*pick: row)(?=[\s\S]*print\s*\()/,
      "message": "Define minmax, mean_sd and z_score with an sd == 0 guard, then print the scaled query, a pick: row line and the summary."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: run twice and check",
    "ref": {
      "title": "run twice",
      "text": "The project uses only fixed values, no outside data and no clock or other changing input. Running it twice must give the same pick line.",
      "code": "def run():\n    return line, round(best_d, 2)\nfirst = run()\nsecond = run()\nprint(\"match:\", first == second)\nprint(\"line:\", first[0])",
      "line": "The project uses only fixed values, no outside data and no clock or other changing input"
    },
    "lesson": {
      "lead": "Wrap the project search in run, call it twice and check that the results match.",
      "steps": [
        "Import math and define minmax, mean_sd and z_score.",
        "Define run() to build the scaled rows and query, find best_i and best_d and return the clean line and rounded distance.",
        "Call run twice, print \"match:\", first == second and \"line:\", first[0]."
      ],
      "code": "rows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nimport math\nprices = [next_heights[0] for next_heights in rows]\nareas = [next_heights[1] for next_heights in rows]\nratings = [next_heights[2] for next_heights in rows]\ndef minmax(next_spans, values):\n    lo = min(values)\n    hi = max(values)\n    if hi == lo:\n        return 0.0\n    return (next_spans - lo) / (hi - lo)\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((next_ranges - mean) ** 2 for next_ranges in values) / len(values))\n    return mean, sd\ndef z_score(next_spans, values):\n    mean, sd = mean_sd(values)\n    if sd == 0:\n        return 0.0\n    return (next_spans - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\ndef run():\n    local_scaled = []\n    for price, area, rating in rows:\n        local_scaled.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\n    local_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\n    local_i = 0\n    local_d = None\n    for next_peaks, scaled in enumerate(local_scaled):\n        next_valleys = math.sqrt(sum((next_depths - next_widths) ** 2 for next_depths, next_widths in zip(scaled, local_query)))\n        if local_d is None or next_valleys < local_d:\n            local_d = next_valleys\n            local_i = next_peaks\n    line = f\"pick: row {local_i + 1}, price {rows[local_i][0]}, area {rows[local_i][1]}, rating {rows[local_i][2]}, distance {round(local_d, 2)}\"\n    return line, round(local_d, 2)\nfirst = run()\nsecond = run()\nprint(\"match:\", first == second)\nprint(\"line:\", first[0])",
      "tip": "Both calls return the same tuple, so match is True. The line is identical each time. Deterministic code gives the same pick on every run, which makes the result easy to check.",
      "output": "match: True\nline: pick: row 5, price 150000, area 70, rating 4.4, distance 0.3\n"
    },
    "task": "Use the same rows and the query at {{n:140000}}, {{n:62}}, {{n:4.1}}. Define the three helpers with zero guards. Write {{fn:run}} that scales the rows and query, finds the nearest row and returns the pick line and rounded distance. Call {{fn:run}} twice and print {{s:\"match:\"}} for whether the results are equal, and {{s:\"line:\"}} with the pick line. Print these lines:\n{{out:match: true\\nline: pick: row 1, price 120000, area 55, rating 4.2, distance 0.33}}",
    "expected": "match: true\nline: pick: row 1, price 120000, area 55, rating 4.2, distance 0.33",
    "hint": "Return a tuple (line, round(best_d, 2)) from run. Compare first == second before printing the line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def run\(\))(?=[^]*first == second)(?=[^]*match:)(?=[^]*line:)/,
      "message": "Wrap the project search in run, call it twice and check that the lines match.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: raw gaps of the pick",
    "ref": {
      "title": "raw gaps",
      "text": "Print the raw price, area and rating gaps between the pick and the query.",
      "code": "print(\"price gap:\", abs(rows[best_i][0] - query[0]))\nprint(\"area gap:\", abs(rows[best_i][1] - query[1]))\nprint(\"rating gap:\", round(abs(rows[best_i][2] - query[2]), 2))",
      "line": "Print the raw price, area and rating gaps between the pick and the query"
    },
    "lesson": {
      "lead": "Print the raw price, area and rating gaps between the pick and the query.",
      "steps": [
        "Run the full project search to get best_i.",
        "Take the absolute gap of each raw field between rows[best_i] and query.",
        "Print the three gaps and the raw gaps tuple."
      ],
      "code": "import math\nrows = [\n    (120000, 55, 4.2),\n    (180000, 80, 4.6),\n    (95000, 45, 3.8),\n    (250000, 110, 4.9),\n    (150000, 70, 4.4),\n    (210000, 95, 4.1),\n    (130000, 60, 4.7),\n    (170000, 85, 4.0)\n]\nquery = (135000, 68, 4.5)\nprices = [next_distances[0] for next_distances in rows]\nareas = [next_distances[1] for next_distances in rows]\nratings = [next_distances[2] for next_distances in rows]\ndef minmax(next_margins, next_offsets):\n    lo = min(next_offsets)\n    hi = max(next_offsets)\n    if hi == lo:\n        return 0.0\n    return (next_margins - lo) / (hi - lo)\ndef mean_sd(next_offsets):\n    mean = sum(next_offsets) / len(next_offsets)\n    sd = math.sqrt(sum((next_shifts - mean) ** 2 for next_shifts in next_offsets) / len(next_offsets))\n    return mean, sd\ndef z_score(next_margins, next_offsets):\n    mean, sd = mean_sd(next_offsets)\n    if sd == 0:\n        return 0.0\n    return (next_margins - mean) / sd\nscaled_rows = []\nfor price, area, rating in rows:\n    scaled_rows.append((minmax(price, prices), minmax(area, areas), z_score(rating, ratings)))\nscaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))\nbest_i = 0\nbest_d = None\nfor next_loads, scaled in enumerate(scaled_rows):\n    next_doses = math.sqrt(\n        (scaled[0] - scaled_query[0]) ** 2\n        + (scaled[1] - scaled_query[1]) ** 2\n        + (scaled[2] - scaled_query[2]) ** 2\n    )\n    if best_d is None or next_doses < best_d:\n        best_d = next_doses\n        best_i = next_loads\nprint(\"price gap:\", abs(rows[best_i][0] - query[0]))\nprint(\"area gap:\", abs(rows[best_i][1] - query[1]))\nprint(\"rating gap:\", round(abs(rows[best_i][2] - query[2]), 2))\nprint(\"raw gaps:\", (abs(rows[best_i][0] - query[0]), abs(rows[best_i][1] - query[1]), round(abs(rows[best_i][2] - query[2]), 2)))",
      "tip": "The raw gaps keep their units: dollars, square metres and rating points. They are easy to explain to a person. Keep the scaled distance for ranking and the raw numbers for the report.",
      "output": "price gap: 15000\narea gap: 2\nrating gap: 0.1\nraw gaps: (15000, 2, 0.1)\n"
    },
    "task": "Use the same project setup and search with the query at {{n:140000}}, {{n:62}}, {{n:4.1}}. Print {{s:\"price gap:\"}}, {{s:\"area gap:\"}} and {{s:\"rating gap:\"}} using absolute gaps between the pick and the query, with the rating rounded to two decimals. Then print {{s:\"raw gaps:\"}} as a tuple of the three gaps. Print these lines:\n{{out:price gap: 20000\\narea gap: 7\\nrating gap: 0.1\\nraw gaps: (20000, 7, 0.1)}}",
    "expected": "price gap: 20000\narea gap: 7\nrating gap: 0.1\nraw gaps: (20000, 7, 0.1)",
    "hint": "Subtract query[0], query[1] and query[2] from rows[best_i], then take abs for the gaps.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*price gap:)(?=[^]*area gap:)(?=[^]*rating gap:)(?=[^]*raw gaps:)/,
      "message": "Print the raw gaps between the pick and the query.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: min-max or z-score",
    "ref": {
      "title": "choose a scale",
      "text": "Both scales remove units and put features on a fair footing. Min-max always lands in 0 to 1 and is easy to read, but one extreme value can squeeze the rest.",
      "code": "mm = minmax(values)\nzz = z_scores(values)\nprint(\"minmax:\", [round(v, 2) for v in mm])\nprint(\"minmax keeps 0 to 1:\", min(mm) >= 0.0 and max(mm) <= 1.0)\nprint(\"z can pass 1:\", max(zz) > 1.0)",
      "line": "Both scales remove units and put features on a fair footing"
    },
    "lesson": {
      "lead": "Compare min-max and z-scores on the same list and check their bounds.",
      "steps": [
        "Import math and write minmax(values) and z_scores(values), both with zero guards.",
        "Compute mm and zz for values = [4, 8, 6, 10, 8].",
        "Print the rounded lists and whether mm stays in 0 to 1 and zz passes 1."
      ],
      "code": "import math\nvalues = [4, 8, 6, 10, 8]\ndef minmax(values):\n    lo = min(values)\n    hi = max(values)\n    if hi == lo:\n        return [0.0 for next_levels in values]\n    return [(next_levels - lo) / (hi - lo) for next_levels in values]\ndef z_scores(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((next_levels - mean) ** 2 for next_levels in values) / len(values))\n    if sd == 0:\n        return [0.0 for next_levels in values]\n    return [(next_levels - mean) / sd for next_levels in values]\nmm = minmax(values)\nzz = z_scores(values)\nprint(\"minmax:\", [round(v, 2) for v in mm])\nprint(\"z:\", [round(v, 2) for v in zz])\nprint(\"minmax keeps 0 to 1:\", min(mm) >= 0.0 and max(mm) <= 1.0)\nprint(\"z can pass 1:\", max(zz) > 1.0)",
      "tip": "Both lists have no unit and keep the same order. Min-max stays in 0 to 1. Z-scores go from -1.57 to 1.37, so they can pass 1. Neither scale is always better: pick the one whose shape suits the feature and the data.",
      "output": "minmax: [0.0, 0.67, 0.33, 1.0, 0.67]\nz: [-1.57, 0.39, -0.59, 1.37, 0.39]\nminmax keeps 0 to 1: True\nz can pass 1: True\n"
    },
    "task": "Write {{fn:minmax}} and {{fn:z_scores}} with zero guards. Use {{v:gains}} = [{{n:3}}, {{n:6}}, {{n:9}}, {{n:12}}]. Print {{s:\"minmax:\"}}, {{s:\"z:\"}}, {{s:\"minmax keeps 0 to 1:\"}} for whether all min-max gains stay from {{n:0}} to {{n:1}}, and {{s:\"z can pass 1:\"}} for whether the largest z-score is above {{n:1}}. Print these lines:\n{{out:minmax: [0.0, 0.33, 0.67, 1.0]\\nz: [-1.34, -0.45, 0.45, 1.34]\\nminmax keeps 0 to 1: true\\nz can pass 1: true}}",
    "expected": "minmax: [0.0, 0.33, 0.67, 1.0]\nz: [-1.34, -0.45, 0.45, 1.34]\nminmax keeps 0 to 1: true\nz can pass 1: true",
    "hint": "The range is 12 - 3 = 9. The mean is 7.5 and the sd is 3.35, so the z-scores are about -1.34, -0.45, 0.45 and 1.34.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def minmax)(?=[^]*def z_scores)(?=[^]*minmax keeps 0 to 1:)(?=[^]*z can pass 1:)/,
      "message": "Compare min-max and z-scores on the same gains.",
      "safe": {
        "re": /^(?![^]*(?:\brandom\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bnumpy\b|\bpandas\b|matplotlib|plt\.|requests|urllib|socket|subprocess|\bimport\s+(?!math\b)))/,
        "message": "Use only local data and standard Python. Do not use random, read the clock, open files, use the network or import other packages."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "Scaling Features Fairly exit",
    "intro": "Whole-unit task. Pick your own table of rows and a query, scale fairly and pick the closest row.",
    "task": "Whole-unit task: pick your own table of at least six rows of three numbers (price, area and rating) for {{v:rows}} and your own query triple {{v:query}}. Define {{fn:minmax}}, {{fn:mean_sd}} and {{fn:z_score}} with zero guards. Min-max scale price and area, z-score rating and scale the query with the same stats. Find the nearest scaled row with a running best. Print {{s:\"rows:\"}} with the count, {{s:\"scaled query:\"}} rounded to two decimals, a clean pick line like {{out:pick: row 1, price 120000, area 55, rating 4.2, distance 0.33}} with your raw numbers, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+minmax\s*\()(?=[\s\S]*def\s+mean_sd\s*\()(?=[\s\S]*def\s+z_score\s*\()(?=[\s\S]*if\s+hi\s*==\s*lo)(?=[\s\S]*if\s+sd\s*==\s*0)(?=[\s\S]*rows:)(?=[\s\S]*scaled query:)(?=[\s\S]*pick: row)(?=[\s\S]*what you built:)(?=[\s\S]*print\s*\()/,
      "message": "Define minmax, mean_sd and z_score with both zero guards, then print rows, scaled query, the pick line and the summary."
    },
    "open": true
  }
];
