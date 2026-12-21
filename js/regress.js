// A Line Through the Dots: predicting a number from a number with a
// straight line. Fixed pairs, a star scatter, slope and intercept as a
// function, a guess line with gaps, residuals and their mean, the mean
// point, slope by hand and by loop, the intercept, the line as a dict,
// squared error, two lines compared, prediction and its caution, a
// curved set where a line fits poorly, and a twelve-row project.
// 33 lessons, six challenges and the exit last.

export const REGRESS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "pairs that move together",
    "ref": {
      "title": "pairs that move together",
      "text": "Some pairs of numbers move together. When one goes up, the other tends to go up too.",
      "code": "print(\"pairs:\", len(rows))\nprint(\"first pair:\", rows[0])\nprint(\"hours and score move together\")\nprint(\"a straight line is the simplest rule to guess score from hours\")",
      "line": "Some pairs of numbers move together"
    },
    "lesson": {
      "lead": "Some pairs of numbers move together. When one goes up, the other tends to go up too. A straight line is the simplest rule that uses one number to guess the other. Here the pair is hours studied and score. More hours usually means a higher score.",
      "steps": [
        "Use the eight fixed pairs of hours and score.",
        "Print the pair count with len(rows) and the first pair with rows[0].",
        "Print the two plain lines about moving together and a straight line."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nprint(\"pairs:\", len(rows))\nprint(\"first pair:\", rows[0])\nprint(\"hours and score move together\")\nprint(\"a straight line is the simplest rule to guess score from hours\")",
      "tip": "The eight pairs are fixed. The first pair is (1, 52): one hour and a score of 52. The pairs rise together, so a straight line is a simple first rule for guessing score from hours.",
      "output": "pairs: 8\nfirst pair: (1, 52)\nhours and score move together\na straight line is the simplest rule to guess score from hours\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Print {{s:\"pairs:\"}}, {{fn:len}}({{v:dots}}); {{s:\"first pair:\"}}, {{v:dots}}[{{n:0}}]; {{s:\"hours and score move together\"}}; and {{s:\"a straight line is the simplest rule to guess score from hours\"}}.\nShow these exact output lines:\n{{out:pairs: 8\\nfirst pair: (1, 36)\\nhours and score move together\\na straight line is the simplest rule to guess score from hours}}",
    "expected": "pairs: 8\nfirst pair: (1, 36)\nhours and score move together\na straight line is the simplest rule to guess score from hours",
    "hint": "The pair count is 8 and the first pair is (1, 36). The two plain lines state the idea: the numbers move together, and a straight line is the simplest rule.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*dots = \[)(?=[^]*print\("pairs:", len\(dots\)\))(?=[^]*print\("first pair:", dots\[0\]\))(?=[^]*print\("hours and score move together"\))(?=[^]*print\("a straight line is the simplest rule to guess score from hours"\))/,
      "message": "Print the pair count, the first pair and the two plain lines about pairs moving together and a straight line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "eight pairs and a star grid",
    "ref": {
      "title": "eight pairs and a star grid",
      "text": "A table of eight pairs is easy to read, but a picture shows the trend faster. Print a simple scatter with stars on a small grid.",
      "code": "for level in range(90, 49, -5):\n    line = str(level).rjust(3) + \" |\"\n    for my_paths, my_lanes in rows:\n        if level - 4 <= my_lanes <= level:\n            line += \" *\"\n        else:\n            line += \"  \"\n    print(line)",
      "line": "A table of eight pairs is easy to read, but a picture shows the trend faster"
    },
    "lesson": {
      "lead": "A table of eight pairs is easy to read, but a picture shows the trend faster. Print a simple scatter with stars on a small grid. Each row is a score band, and each column is an hour value. No chart library is needed: plain print calls make the grid, and the stars climb from low left to high right.",
      "steps": [
        "Use the eight fixed pairs.",
        "Print the header hours score and each pair on its own line.",
        "Print score, then loop level from 90 down to 50 in steps of 5. Put a star in a column when the score is in the band level - 4 to level.",
        "Print the plus line and the hour labels 1 to 8."
      ],
      "code": "my_gardens = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nprint(\"hours score\")\nfor my_lawns, my_yards in my_gardens:\n    print(my_lawns, my_yards)\nprint(\"score\")\nfor level in range(90, 49, -5):\n    line = str(level).rjust(3) + \" |\"\n    for my_lawns, my_yards in my_gardens:\n        if level - 4 <= my_yards <= level:\n            line += \" *\"\n        else:\n            line += \"  \"\n    print(line)\nprint(\"    +----------------\")\nprint(\"     1 2 3 4 5 6 7 8  hours\")",
      "tip": "The stars sit at the low left for 52 and 53, then climb to the high right for 87. The grid is only text, but the upward trend is visible. The table gives exact values and the star grid gives the shape.",
      "output": "hours score\n1 52\n2 53\n3 61\n4 64\n5 69\n6 76\n7 78\n8 87\nscore\n 90 |               *\n 85 |                \n 80 |           * *  \n 75 |                \n 70 |         *      \n 65 |     * *        \n 60 |                \n 55 | * *            \n 50 |                \n    +----------------\n     1 2 3 4 5 6 7 8  hours\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Print {{s:\"hours score\"}} and each {{v:pair}}. Print {{s:\"score\"}}, then loop level from {{n:65}} down to {{n:30}} in {{v:steps}} of {{n:5}}. Put a star in {{v:a}} column when the score is in the band level - {{n:4}} to level. Print {{s:\" +----------------\"}} and {{s:\" 1 2 3 4 5 6 7 8 hours\"}}.\nShow these exact output lines:\n{{out:hours score\\n1 36\\n2 36\\n3 43\\n4 45\\n5 49\\n6 55\\n7 56\\n8 64\\nscore\\n65 | *\\n60 | *\\n55 | *\\n50 | *\\n45 | * *\\n40 | * *\\n35 |\\n30 |\\n+----------------\\n1 2 3 4 5 6 7 8 hours}}",
    "expected": "hours score\n1 36\n2 36\n3 43\n4 45\n5 49\n6 55\n7 56\n8 64\nscore\n65 | *\n60 | *\n55 | *\n50 | *\n45 | * *\n40 | * *\n35 |\n30 |\n+----------------\n1 2 3 4 5 6 7 8 hours",
    "hint": "The scores 36 and 36 sit at the low left, and 64 sits at the high right. The stars still climb from low left to high right.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*print\("hours score"\))(?=[^]*for x, y in rows:)(?=[^]*print\("score"\))(?=[^]*for level in range\(65, 29, -5\):)(?=[^]*if level - 4 <= y <= level:)(?=[^]*print\("    \+----------------"\))(?=[^]*print\("     1 2 3 4 5 6 7 8  hours"\))/,
      "message": "Print the pair table and a star scatter grid with score bands and hour columns.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "slope, intercept, one line",
    "ref": {
      "title": "slope, intercept, one line",
      "text": "A straight line is two numbers: slope and intercept. The slope says how much y changes when x goes up by one.",
      "code": "slope = 5.0\nintercept = 45.0\ndef line_value(slope, intercept, x):\n    return slope * x + intercept\nprint(\"slope:\", slope)\nprint(\"intercept:\", intercept)\nprint(\"x=6 -> y=\", line_value(slope, intercept, 6))",
      "line": "A straight line is two numbers: slope and intercept"
    },
    "lesson": {
      "lead": "A straight line is two numbers: slope and intercept. The slope says how much y changes when x goes up by one. The intercept is the value of y when x is zero. Write the rule as a function: y = slope * x + intercept. Feed in x and the function returns the guess for y.",
      "steps": [
        "Set slope = 4.0 and intercept = 30.0.",
        "Define line_value(slope, intercept, x) returning slope * x + intercept.",
        "Print slope, intercept, and x=6 -> y= line_value(slope, intercept, 6)."
      ],
      "code": "slope = 5.0\nintercept = 45.0\ndef line_value(slope, intercept, x):\n    return slope * x + intercept\nprint(\"slope:\", slope)\nprint(\"intercept:\", intercept)\nprint(\"x=6 -> y=\", line_value(slope, intercept, 6))",
      "tip": "The slope is 5.0 and the intercept is 45.0. At x=6 the line gives 5.0 * 6 + 45.0 = 75.0. The function takes the two line numbers and x, and returns the guess for y.",
      "output": "slope: 5.0\nintercept: 45.0\nx=6 -> y= 75.0\n"
    },
    "task": "Choose your own slope, intercept and x value. Define {{fn:line_value}} with parameters slope, {{v:intercept}}, {{v:x}} that returns slope * x + intercept. Print the slope, the intercept and the prediction at your x, each with a short label.",
    "expected": "",
    "hint": "For example, set slope to 2.5, intercept to 7.0 and x to 4 in line_value(2.5, 7.0, 4), or use your own numbers, then print each with a label.",
    "intro": "Choose your own slope, intercept and x value.",
    "open": true
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a first guess line",
    "ref": {
      "title": "a first guess line",
      "text": "Start with a fixed guess line before fitting anything. Guess slope 4 and intercept 40.",
      "code": "slope = 4\nintercept = 40\nfor x, y in rows:\n    pred = slope * x + intercept\n    gap = y - pred\n    print(x, y, pred, gap)",
      "line": "Start with a fixed guess line before fitting anything"
    },
    "lesson": {
      "lead": "Start with a fixed guess line before fitting anything. Guess slope 4 and intercept 40. Predict each score with the line, then compare it with the actual score. The gap is actual minus predicted. A positive gap means the actual score is above the line; a negative gap means it is below.",
      "steps": [
        "Use the eight fixed pairs. Set slope = 3 and intercept = 25.",
        "Print the guess line and the aligned header x, y, pred, gap.",
        "Loop over rows, compute pred = slope * x + intercept and gap = y - pred, and print the aligned row.",
        "Print the line that gaps are actual minus predicted."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nslope = 4\nintercept = 40\nprint(\"guess line: slope\", slope, \"intercept\", intercept)\nprint(\"x\".ljust(4) + \"y\".rjust(5) + \"pred\".rjust(8) + \"gap\".rjust(7))\nfor x, y in rows:\n    pred = slope * x + intercept\n    gap = y - pred\n    print(str(x).ljust(4) + str(y).rjust(5) + str(pred).rjust(8) + str(gap).rjust(7))\nprint(\"gaps are actual minus predicted\")",
      "tip": "The guess line gives 44 for x=1 and 72 for x=8. The gaps are 8, 5, 9, 8, 9, 12, 10 and 15. Every gap is positive, so every actual score sits above this guess line.",
      "output": "guess line: slope 4 intercept 40\nx       y    pred    gap\n1      52      44      8\n2      53      48      5\n3      61      52      9\n4      64      56      8\n5      69      60      9\n6      76      64     12\n7      78      68     10\n8      87      72     15\ngaps are actual minus predicted\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Set {{v:slope}} = {{n:3}} and {{v:intercept}} = {{n:25}}. Print {{s:\"guess line: slope\"}}, {{v:slope}}, {{s:\"intercept\"}}, {{v:intercept}}. Print {{s:\"x\"}}.{{fn:ljust}}({{n:4}}) + {{s:\"y\"}}.{{fn:rjust}}({{n:5}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"gap\"}}.{{fn:rjust}}({{n:7}}). Loop over rows, compute {{v:pred}} = slope * marks + intercept and gap = spots - pred, and print: {{fn:str}}({{v:marks}}).{{fn:ljust}}({{n:4}}) + {{fn:str}}({{v:spots}}).{{fn:rjust}}({{n:5}}) + {{fn:str}}({{v:pred}}).{{fn:rjust}}({{n:8}}) + {{fn:str}}(gap).{{fn:rjust}}({{n:7}}). Print {{s:\"gaps are actual minus predicted\"}}.\nShow these exact output lines:\n{{out:guess line: slope 3 intercept 25\\nx y pred gap\\n1 36 28 8\\n2 36 31 5\\n3 43 34 9\\n4 45 37 8\\n5 49 40 9\\n6 55 43 12\\n7 56 46 10\\n8 64 49 15\\ngaps are actual minus predicted}}",
    "expected": "guess line: slope 3 intercept 25\nx y pred gap\n1 36 28 8\n2 36 31 5\n3 43 34 9\n4 45 37 8\n5 49 40 9\n6 55 43 12\n7 56 46 10\n8 64 49 15\ngaps are actual minus predicted",
    "hint": "The guess line gives 28 for marks=1 and 49 for marks=8. The gaps are 8, 5, 9, 8, 9, 12, 10 and 15. Every gap is positive.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*slope = 3)(?=[^]*intercept = 25)(?=[^]*print\("guess line: slope", slope, "intercept", intercept\))(?=[^]*print\("x"\.ljust\(4\) \+ "y"\.rjust\(5\) \+ "pred"\.rjust\(8\) \+ "gap"\.rjust\(7\)\))(?=[^]*for marks, spots in rows:)(?=[^]*pred = slope \* marks \+ intercept)(?=[^]*gap = spots - pred)(?=[^]*print\(str\(marks\)\.ljust\(4\) \+ str\(spots\)\.rjust\(5\) \+ str\(pred\)\.rjust\(8\) \+ str\(gap\)\.rjust\(7\)\))(?=[^]*print\("gaps are actual minus predicted"\))/,
      "message": "Use a fixed guess line, print predicted values and gaps in an aligned table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "residuals and their mean",
    "ref": {
      "title": "residuals and their mean",
      "text": "The gap actual minus predicted is called the residual. Print each residual in an aligned table, then take the mean of the residuals.",
      "code": "total = 0.0\nfor x, y in rows:\n    pred = slope * x + intercept\n    resid = y - pred\n    total += resid\n    print(x, y, pred, resid)\nprint(\"mean residual:\", round(total / len(rows), 2))",
      "line": "The gap actual minus predicted is called the residual"
    },
    "lesson": {
      "lead": "The gap actual minus predicted is called the residual. Print each residual in an aligned table, then take the mean of the residuals. A positive mean says the line sits below the points on average. A negative mean says the line sits above them on average. A mean near zero says the line balances the points.",
      "steps": [
        "Use the eight fixed pairs. Set slope = 3 and intercept = 25 and total = 0.0.",
        "Print the aligned header x, y, pred, resid.",
        "Loop over rows, compute pred, resid = y - pred, add resid to total, and print the aligned row.",
        "Print mean residual rounded to two decimals."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nslope = 4\nintercept = 40\ntotal = 0.0\nprint(\"x\".ljust(4) + \"y\".rjust(5) + \"pred\".rjust(8) + \"resid\".rjust(8))\nfor x, y in rows:\n    pred = slope * x + intercept\n    resid = y - pred\n    total += resid\n    print(str(x).ljust(4) + str(y).rjust(5) + str(pred).rjust(8) + str(resid).rjust(8))\nprint(\"mean residual:\", round(total / len(rows), 2))",
      "tip": "The residuals are 8, 5, 9, 8, 9, 12, 10 and 15. Their sum is 76, so the mean residual is 9.5. The positive mean says the guess line sits below the points on average.",
      "output": "x       y    pred   resid\n1      52      44       8\n2      53      48       5\n3      61      52       9\n4      64      56       8\n5      69      60       9\n6      76      64      12\n7      78      68      10\n8      87      72      15\nmean residual: 9.5\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Set {{v:slope}} = {{n:3}} and {{v:intercept}} = {{n:25}} and total = {{n:0.0}}. Print {{s:\"x\"}}.{{fn:ljust}}({{n:4}}) + {{s:\"y\"}}.{{fn:rjust}}({{n:5}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"resid\"}}.{{fn:rjust}}({{n:8}}). Loop over lots, compute {{v:pred}} = slope * piers + intercept and resid = plots - pred, add resid to total, and print: {{fn:str}}({{v:piers}}).{{fn:ljust}}({{n:4}}) + {{fn:str}}({{v:plots}}).{{fn:rjust}}({{n:5}}) + {{fn:str}}({{v:pred}}).{{fn:rjust}}({{n:8}}) + {{fn:str}}(resid).{{fn:rjust}}({{n:8}}). Print {{s:\"mean residual:\"}}, {{fn:round}}(total / {{fn:len}}({{v:lots}}), {{n:2}}).\nShow these exact output lines:\n{{out:x y pred resid\\n1 36 28 8\\n2 36 31 5\\n3 43 34 9\\n4 45 37 8\\n5 49 40 9\\n6 55 43 12\\n7 56 46 10\\n8 64 49 15\\nmean residual: 9.5}}",
    "expected": "x y pred resid\n1 36 28 8\n2 36 31 5\n3 43 34 9\n4 45 37 8\n5 49 40 9\n6 55 43 12\n7 56 46 10\n8 64 49 15\nmean residual: 9.5",
    "hint": "The residuals are 8, 5, 9, 8, 9, 12, 10 and 15. Their sum is 76, so the mean residual is 9.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*lots = \[)(?=[^]*slope = 3)(?=[^]*intercept = 25)(?=[^]*total = 0\.0)(?=[^]*print\("x"\.ljust\(4\) \+ "y"\.rjust\(5\) \+ "pred"\.rjust\(8\) \+ "resid"\.rjust\(8\)\))(?=[^]*for piers, plots in lots:)(?=[^]*pred = slope \* piers \+ intercept)(?=[^]*resid = plots - pred)(?=[^]*total \+= resid)(?=[^]*print\(str\(piers\)\.ljust\(4\) \+ str\(plots\)\.rjust\(5\) \+ str\(pred\)\.rjust\(8\) \+ str\(resid\)\.rjust\(8\)\))(?=[^]*print\("mean residual:", round\(total \/ len\(lots\), 2\)\))/,
      "message": "Print an aligned residual table and the mean residual for the guess line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "first line challenge",
    "intro": "No new words. Use a fresh eight-pair table, a star scatter grid, a fixed guess line, an aligned residual table and the mean residual.",
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:25}}); ({{n:2}}, {{n:24}}); ({{n:3}}, {{n:30}}); ({{n:4}}, {{n:31}}); ({{n:5}}, {{n:34}}); ({{n:6}}, {{n:39}}); ({{n:7}}, {{n:39}}); ({{n:8}}, {{n:46}}). Print {{s:\"hours score\"}} and each {{v:pair}}. Print {{s:\"score\"}}, then loop level from {{n:50}} down to {{n:20}} in {{v:steps}} of {{n:5}}. Put a star in {{v:a}} column when the score is in the band level - {{n:4}} to level. Print {{s:\" +----------------\"}} and {{s:\" 1 2 3 4 5 6 7 8 hours\"}}. Set {{v:slope}} = {{n:2}} and {{v:intercept}} = {{n:15}}. Print {{s:\"guess line: slope\"}}, {{v:slope}}, {{s:\"intercept\"}}, {{v:intercept}}. Print {{s:\"x\"}}.{{fn:ljust}}({{n:4}}) + {{s:\"y\"}}.{{fn:rjust}}({{n:5}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"resid\"}}.{{fn:rjust}}({{n:8}}). Set total = {{n:0.0}}. Loop over houses, compute {{v:pred}} = slope * fields + intercept and resid = farms - pred, add resid to total, and print: {{fn:str}}({{v:fields}}).{{fn:ljust}}({{n:4}}) + {{fn:str}}({{v:farms}}).{{fn:rjust}}({{n:5}}) + {{fn:str}}({{v:pred}}).{{fn:rjust}}({{n:8}}) + {{fn:str}}(resid).{{fn:rjust}}({{n:8}}). Print {{s:\"mean residual:\"}}, {{fn:round}}(total / {{fn:len}}({{v:houses}}), {{n:2}}). End with: what you built: a fixed table of eight pairs, {{v:a}} star scatter, {{v:a}} line function, {{v:a}} guess line with gaps, and an aligned residual table with the mean residual.\nShow these exact output lines:\n{{out:hours score\\n1 25\\n2 24\\n3 30\\n4 31\\n5 34\\n6 39\\n7 39\\n8 46\\nscore\\n50 | *\\n45 |\\n40 | * *\\n35 | * *\\n30 | *\\n25 | * *\\n20 |\\n+----------------\\n1 2 3 4 5 6 7 8 hours\\nguess line: slope 2 intercept 15\\nx y pred resid\\n1 25 17 8\\n2 24 19 5\\n3 30 21 9\\n4 31 23 8\\n5 34 25 9\\n6 39 27 12\\n7 39 29 10\\n8 46 31 15\\nmean residual: 9.5\\nwhat you built: a fixed table of eight pairs, a star scatter, a line function, a guess line with gaps, and an aligned residual table with the mean residual.}}",
    "expected": "hours score\n1 25\n2 24\n3 30\n4 31\n5 34\n6 39\n7 39\n8 46\nscore\n50 | *\n45 |\n40 | * *\n35 | * *\n30 | *\n25 | * *\n20 |\n+----------------\n1 2 3 4 5 6 7 8 hours\nguess line: slope 2 intercept 15\nx y pred resid\n1 25 17 8\n2 24 19 5\n3 30 21 9\n4 31 23 8\n5 34 25 9\n6 39 27 12\n7 39 29 10\n8 46 31 15\nmean residual: 9.5\nwhat you built: a fixed table of eight pairs, a star scatter, a line function, a guess line with gaps, and an aligned residual table with the mean residual.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*houses = \[)(?=[^]*print\("hours score"\))(?=[^]*for level in range\(50, 19, -5\):)(?=[^]*if level - 4 <= farms <= level:)(?=[^]*print\("    \+----------------"\))(?=[^]*slope = 2)(?=[^]*intercept = 15)(?=[^]*print\("guess line: slope", slope, "intercept", intercept\))(?=[^]*print\("x"\.ljust\(4\) \+ "y"\.rjust\(5\) \+ "pred"\.rjust\(8\) \+ "resid"\.rjust\(8\)\))(?=[^]*for fields, farms in houses:)(?=[^]*pred = slope \* fields \+ intercept)(?=[^]*resid = farms - pred)(?=[^]*total \+= resid)(?=[^]*print\("mean residual:", round\(total \/ len\(houses\), 2\)\))(?=[^]*print\("what you built: a fixed table of eight pairs, a star scatter, a line function, a guess line with gaps, and an aligned residual table with the mean residual\."\))/,
      "message": "Print a fresh star scatter, a guess line residual table and the mean residual.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the mean point",
    "ref": {
      "title": "the mean point",
      "text": "The mean point is the pair (mean x, mean y). It is the balance point of the table.",
      "code": "mean_x, mean_y = mean_point(rows)\nprint(\"mean x:\", mean_x)\nprint(\"mean y:\", mean_y)\nprint(\"mean point:\", (mean_x, mean_y))",
      "line": "The mean point is the pair (mean x, mean y)"
    },
    "lesson": {
      "lead": "The mean point is the pair (mean x, mean y). It is the balance point of the table. Some points sit above it and some sit below it, and their pulls cancel. So a fitted line passes through the mean point.",
      "steps": [
        "Use the eight fixed pairs.",
        "Define mean_point(rows) returning the mean x and mean y.",
        "Set mean_x, mean_y = mean_point(rows).",
        "Print mean x, mean y, the mean point, and the plain balance line."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nprint(\"mean x:\", mean_x)\nprint(\"mean y:\", mean_y)\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"the line balances points above and below, so it passes through the mean point\")",
      "tip": "The mean x is 4.5 and the mean y is 67.5. The mean point is (4.5, 67.5). It sits in the middle of the hours and in the middle of the scores, so a fitted line should pass through it.",
      "output": "mean x: 4.5\nmean y: 67.5\nmean point: (4.5, 67.5)\nthe line balances points above and below, so it passes through the mean point\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Define {{fn:mean_point}} with parameters flats returning the mean x and mean {{v:y}}. Set {{v:mean_x}}, {{v:mean_y}} = {{fn:mean_point}}({{v:flats}}). Print {{s:\"mean x:\"}}, {{v:mean_x}}; {{s:\"mean y:\"}}, {{v:mean_y}}; {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); and {{s:\"the line balances points above and below, so it passes through the mean point\"}}.\nShow these exact output lines:\n{{out:mean x: 4.5\\nmean y: 48.0\\nmean point: (4.5, 48.0)\\nthe line balances points above and below, so it passes through the mean point}}",
    "expected": "mean x: 4.5\nmean y: 48.0\nmean point: (4.5, 48.0)\nthe line balances points above and below, so it passes through the mean point",
    "hint": "The mean x is 4.5 and the mean y is 48.0. The mean point is (4.5, 48.0).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*flats = \[)(?=[^]*def mean_point\(flats\):)(?=[^]*mean_x, mean_y = mean_point\(flats\))(?=[^]*print\("mean x:", mean_x\))(?=[^]*print\("mean y:", mean_y\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("the line balances points above and below, so it passes through the mean point"\))/,
      "message": "Compute and print the mean point and the plain reason the line passes through it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "slope from the mean point",
    "ref": {
      "title": "slope from the mean point",
      "text": "You can estimate the slope by hand from the mean point and one data point. Use the rise over run: (y - mean_y) / (x - mean_x).",
      "code": "slope_hand = (y1 - mean_y) / (x1 - mean_x)\nintercept_hand = mean_y - slope_hand * mean_x\nprint(\"slope by hand:\", round(slope_hand, 2))",
      "line": "Estimate the slope by hand from the mean point and one data point"
    },
    "lesson": {
      "lead": "You can estimate the slope by hand from the mean point and one data point. Use the rise over run: (y - mean_y) / (x - mean_x). Then draw the line through the mean point with that slope. This is a rough slope, not the best one, but it shows how two points fix a line.",
      "steps": [
        "Use the eight fixed pairs and compute mean_x, mean_y.",
        "Set x1 = 8 and y1 = 64. Set slope_hand = (y1 - mean_y) / (x1 - mean_x).",
        "Set intercept_hand = mean_y - slope_hand * mean_x.",
        "Print the point used, slope by hand rounded to two decimals, and the line through the mean point rounded to two decimals."
      ],
      "code": "my_drives = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef mean_point(my_drives):\n    mean_x = sum(x for x, y in my_drives) / len(my_drives)\n    mean_y = sum(y for x, y in my_drives) / len(my_drives)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(my_drives)\nx1 = 8\ny1 = 87\nslope_hand = (y1 - mean_y) / (x1 - mean_x)\nintercept_hand = mean_y - slope_hand * mean_x\nprint(\"point used:\", (x1, y1))\nprint(\"slope by hand:\", round(slope_hand, 2))\nprint(\"line through mean point: y =\", round(slope_hand, 2), \"* x +\", round(intercept_hand, 2))",
      "tip": "The mean point is (4.5, 67.5) and the point used is (8, 87). The rise is 19.5 and the run is 3.5, so the slope by hand is 5.57. The line through the mean point is y = 5.57 * x + 42.43. This is a rough slope; the loop in the next lesson gives the proper one.",
      "output": "point used: (8, 87)\nslope by hand: 5.57\nline through mean point: y = 5.57 * x + 42.43\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:x1}} = {{n:8}} and {{v:y1}} = {{n:64}}. Set {{v:slope_hand}} = ({{v:y1}} - {{v:mean_y}}) / ({{v:x1}} - {{v:mean_x}}) and {{v:intercept_hand}} = {{v:mean_y}} - {{v:slope_hand}} * {{v:mean_x}}. Print {{s:\"point used:\"}}, ({{v:x1}}, {{v:y1}}); {{s:\"slope by hand:\"}}, {{fn:round}}({{v:slope_hand}}, {{n:2}}); and {{s:\"line through mean point: y =\"}}, {{fn:round}}({{v:slope_hand}}, {{n:2}}), {{s:\"* x +\"}}, {{fn:round}}({{v:intercept_hand}}, {{n:2}}).\nShow these exact output lines:\n{{out:point used: (8, 64)\\nslope by hand: 4.57\\nline through mean point: y = 4.57 * x + 27.43}}",
    "expected": "point used: (8, 64)\nslope by hand: 4.57\nline through mean point: y = 4.57 * x + 27.43",
    "hint": "The mean point is (4.5, 48.0) and the point used is (8, 64). The rise is 16 and the run is 3.5, so the slope by hand is 4.57. The line through the mean point is y = 4.57 * x + 27.43.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*def mean_point\(rows\):)(?=[^]*mean_x, mean_y = mean_point\(rows\))(?=[^]*x1 = 8)(?=[^]*y1 = 64)(?=[^]*slope_hand = \(y1 - mean_y\) \/ \(x1 - mean_x\))(?=[^]*intercept_hand = mean_y - slope_hand \* mean_x)(?=[^]*print\("point used:", \(x1, y1\)\))(?=[^]*print\("slope by hand:", round\(slope_hand, 2\)\))(?=[^]*print\("line through mean point: y =", round\(slope_hand, 2\), "\* x \+", round\(intercept_hand, 2\)\))/,
      "message": "Estimate the slope by hand from the mean point and one point, then print the line through the mean point.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "slope with a loop",
    "ref": {
      "title": "slope with a loop",
      "text": "The proper slope uses every point. For each row, take dx = x - mean_x and dy = y - mean_y.",
      "code": "for x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nslope = sum_xy / sum_xx",
      "line": "The proper slope uses every point"
    },
    "lesson": {
      "lead": "The proper slope uses every point. For each row, take dx = x - mean_x and dy = y - mean_y. Multiply dx by dy and add it to a running total. Square dx and add it to a second total. The slope is the first total divided by the second. Print each step and the totals so the arithmetic is visible.",
      "steps": [
        "Use the eight fixed pairs and compute mean_x, mean_y. Set sum_xy = 0.0 and sum_xx = 0.0.",
        "Print the aligned header x, dx, dy, dx*dy, dx^2.",
        "Loop over rows, compute dx and dy, update sum_xy and sum_xx, and print the aligned row.",
        "Print sum dx*dy, sum dx^2 and slope."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nsum_xy = 0.0\nsum_xx = 0.0\nprint(\"x\".ljust(4) + \"dx\".rjust(7) + \"dy\".rjust(7) + \"dx*dy\".rjust(9) + \"dx^2\".rjust(8))\nfor x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\n    print(str(x).ljust(4) + str(round(dx, 2)).rjust(7) + str(round(dy, 2)).rjust(7) + str(round(dx * dy, 2)).rjust(9) + str(round(dx ** 2, 2)).rjust(8))\nprint(\"sum dx*dy:\", sum_xy)\nprint(\"sum dx^2:\", sum_xx)\nprint(\"slope:\", sum_xy / sum_xx)",
      "tip": "The sum of dx*dy is 210.0 and the sum of dx^2 is 42.0. The slope is 210.0 / 42.0 = 5.0. Every point took part in the two totals, so this slope uses all eight pairs.",
      "output": "x        dx     dy    dx*dy    dx^2\n1      -3.5  -15.5    54.25   12.25\n2      -2.5  -14.5    36.25    6.25\n3      -1.5   -6.5     9.75    2.25\n4      -0.5   -3.5     1.75    0.25\n5       0.5    1.5     0.75    0.25\n6       1.5    8.5    12.75    2.25\n7       2.5   10.5    26.25    6.25\n8       3.5   19.5    68.25   12.25\nsum dx*dy: 210.0\nsum dx^2: 42.0\nslope: 5.0\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:sum_xy}} = {{n:0.0}} and {{v:sum_xx}} = {{n:0.0}}. Print {{s:\"x\"}}.{{fn:ljust}}({{n:4}}) + {{s:\"dx\"}}.{{fn:rjust}}({{n:7}}) + {{s:\"dy\"}}.{{fn:rjust}}({{n:7}}) + {{s:\"dx*dy\"}}.{{fn:rjust}}({{n:9}}) + {{s:\"dx^2\"}}.{{fn:rjust}}({{n:8}}). Loop over rows, compute dx = rooms - {{v:mean_x}} and dy = y - {{v:mean_y}}, update {{v:sum_xy}} += dx * dy and {{v:sum_xx}} += dx ** {{n:2}}, and print: {{fn:str}}({{v:rooms}}).{{fn:ljust}}({{n:4}}) + {{fn:str}}({{fn:round}}(dx, {{n:2}})).{{fn:rjust}}({{n:7}}) + {{fn:str}}({{fn:round}}(dy, {{n:2}})).{{fn:rjust}}({{n:7}}) + {{fn:str}}({{fn:round}}(dx * dy, {{n:2}})).{{fn:rjust}}({{n:9}}) + {{fn:str}}({{fn:round}}(dx ** {{n:2}}, {{n:2}})).{{fn:rjust}}({{n:8}}). Print {{s:\"sum dx*dy:\"}}, {{v:sum_xy}}; {{s:\"sum dx^2:\"}}, {{v:sum_xx}}; and {{s:\"slope:\"}}, {{v:sum_xy}} / {{v:sum_xx}}.\nShow these exact output lines:\n{{out:x dx dy dx*dy dx^2\\n1 -3.5 -12.0 42.0 12.25\\n2 -2.5 -12.0 30.0 6.25\\n3 -1.5 -5.0 7.5 2.25\\n4 -0.5 -3.0 1.5 0.25\\n5 0.5 1.0 0.5 0.25\\n6 1.5 7.0 10.5 2.25\\n7 2.5 8.0 20.0 6.25\\n8 3.5 16.0 56.0 12.25\\nsum dx*dy: 168.0\\nsum dx^2: 42.0\\nslope: 4.0}}",
    "expected": "x dx dy dx*dy dx^2\n1 -3.5 -12.0 42.0 12.25\n2 -2.5 -12.0 30.0 6.25\n3 -1.5 -5.0 7.5 2.25\n4 -0.5 -3.0 1.5 0.25\n5 0.5 1.0 0.5 0.25\n6 1.5 7.0 10.5 2.25\n7 2.5 8.0 20.0 6.25\n8 3.5 16.0 56.0 12.25\nsum dx*dy: 168.0\nsum dx^2: 42.0\nslope: 4.0",
    "hint": "The sum of dx*dy is 168.0 and the sum of dx^2 is 42.0. The slope is 168.0 / 42.0 = 4.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*def mean_point\(rows\):)(?=[^]*mean_x, mean_y = mean_point\(rows\))(?=[^]*sum_xy = 0\.0)(?=[^]*sum_xx = 0\.0)(?=[^]*print\("x"\.ljust\(4\) \+ "dx"\.rjust\(7\) \+ "dy"\.rjust\(7\) \+ "dx\*dy"\.rjust\(9\) \+ "dx\^2"\.rjust\(8\)\))(?=[^]*for rooms, y in rows:)(?=[^]*dx = rooms - mean_x)(?=[^]*dy = y - mean_y)(?=[^]*sum_xy \+= dx \* dy)(?=[^]*sum_xx \+= dx \*\* 2)(?=[^]*print\("sum dx\*dy:", sum_xy\))(?=[^]*print\("sum dx\^2:", sum_xx\))(?=[^]*print\("slope:", sum_xy \/ sum_xx\))/,
      "message": "Compute the proper slope with a loop, print each step and the two totals, then print the slope.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "intercept from the mean point",
    "ref": {
      "title": "intercept from the mean point",
      "text": "Once you have the slope, the intercept follows from the mean point. The line must pass through (mean_x, mean_y), so mean_y = slope * mean_x + intercept.",
      "code": "intercept = mean_y - slope * mean_x\nprint(\"intercept:\", intercept)\nprint(\"line: y =\", slope, \"* x +\", intercept)",
      "line": "Once you have the slope, the intercept follows from the mean point"
    },
    "lesson": {
      "lead": "Once you have the slope, the intercept follows from the mean point. The line must pass through (mean_x, mean_y), so mean_y = slope * mean_x + intercept. Rearrange it: intercept = mean_y - slope * mean_x. This keeps the line through the balance point.",
      "steps": [
        "Use the eight fixed pairs and compute mean_x, mean_y.",
        "Set slope = 4.0 and intercept = mean_y - slope * mean_x.",
        "Print the mean point, slope, intercept and the line."
      ],
      "code": "my_spans = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef mean_point(my_spans):\n    mean_x = sum(x for x, y in my_spans) / len(my_spans)\n    mean_y = sum(y for x, y in my_spans) / len(my_spans)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(my_spans)\nslope = 5.0\nintercept = mean_y - slope * mean_x\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"slope:\", slope)\nprint(\"intercept:\", intercept)\nprint(\"line: y =\", slope, \"* x +\", intercept)",
      "tip": "The mean point is (4.5, 67.5) and the slope is 5.0. The intercept is 67.5 - 5.0 * 4.5 = 45.0. The line is y = 5.0 * x + 45.0, and at x = 4.5 it gives 67.5, the mean y.",
      "output": "mean point: (4.5, 67.5)\nslope: 5.0\nintercept: 45.0\nline: y = 5.0 * x + 45.0\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:slope}} = {{n:4.0}} and {{v:intercept}} = {{v:mean_y}} - slope * {{v:mean_x}}. Print {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); {{s:\"slope:\"}}, {{v:slope}}; {{s:\"intercept:\"}}, {{v:intercept}}; and {{s:\"line: y =\"}}, {{v:slope}}, {{s:\"* x +\"}}, {{v:intercept}}.\nShow these exact output lines:\n{{out:mean point: (4.5, 48.0)\\nslope: 4.0\\nintercept: 30.0\\nline: y = 4.0 * x + 30.0}}",
    "expected": "mean point: (4.5, 48.0)\nslope: 4.0\nintercept: 30.0\nline: y = 4.0 * x + 30.0",
    "hint": "The mean point is (4.5, 48.0) and the slope is 4.0. The intercept is 48.0 - 4.0 * 4.5 = 30.0. The line is y = 4.0 * x + 30.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*def mean_point\(rows\):)(?=[^]*mean_x, mean_y = mean_point\(rows\))(?=[^]*slope = 4\.0)(?=[^]*intercept = mean_y - slope \* mean_x)(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("slope:", slope\))(?=[^]*print\("intercept:", intercept\))(?=[^]*print\("line: y =", slope, "\* x \+", intercept\))/,
      "message": "Compute the intercept from the mean point and the slope, then print the line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "the line as a dict",
    "ref": {
      "title": "the line as a dict",
      "text": "Keep the finished line in a small dict, like the saved models in unit 72. Store the kind, slope, intercept and the number of training pairs.",
      "code": "line = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}\nprint(\"line:\", line)\nprint(\"prediction at mean x:\", predict_line(line, mean_x))",
      "line": "Keep the finished line in a small dict, like the saved models in unit 72"
    },
    "lesson": {
      "lead": "Keep the finished line in a small dict, like the saved models in unit 72. Store the kind, slope, intercept and the number of training pairs. Then predict_line(line, x) reads the dict and returns slope * x + intercept. Check that the line gives the mean y when x is the mean x.",
      "steps": [
        "Use the eight fixed pairs and compute mean_x, mean_y.",
        "Set slope = 4.0 and intercept = 30.0. Build the line dict with kind, slope, intercept and trained_on.",
        "Define predict_line(line, x) returning line[\"slope\"] * x + line[\"intercept\"].",
        "Print the line, predict_line(line, mean_x), and predict_line(line, mean_x) == mean_y."
      ],
      "code": "my_gaps = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef mean_point(my_gaps):\n    mean_x = sum(x for x, y in my_gaps) / len(my_gaps)\n    mean_y = sum(y for x, y in my_gaps) / len(my_gaps)\n    return mean_x, mean_y\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nmean_x, mean_y = mean_point(my_gaps)\nslope = 5.0\nintercept = 45.0\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(my_gaps)}\nprint(\"line:\", line)\nprint(\"prediction at mean x:\", predict_line(line, mean_x))\nprint(\"line passes through mean point:\", predict_line(line, mean_x) == mean_y)",
      "tip": "The line dict holds kind line, slope 5.0, intercept 45.0 and trained_on 8. At mean x 4.5 the line gives 67.5, which equals mean y. The check prints True. The dict can be saved or passed around like the model dict from unit 72.",
      "output": "line: {'kind': 'line', 'slope': 5.0, 'intercept': 45.0, 'trained_on': 8}\nprediction at mean x: 67.5\nline passes through mean point: True\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:slope}} = {{n:4.0}} and {{v:intercept}} = {{n:30.0}}. Build {{v:floors}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: slope, {{s:\"intercept\"}}: intercept, {{s:\"trained_on\"}}: {{fn:len}}({{v:sheds}})}. Define {{fn:predict_line}} with parameters floors, {{v:x}} returning {{v:floors}}[{{s:\"slope\"}}] * x + {{v:floors}}[{{s:\"intercept\"}}]. Print {{s:\"line:\"}}, {{v:floors}}; {{s:\"prediction at mean x:\"}}, {{fn:predict_line}}({{v:floors}}, {{v:mean_x}}); and {{s:\"line passes through mean point:\"}}, {{fn:predict_line}}({{v:floors}}, {{v:mean_x}}) == {{v:mean_y}}.\nShow these exact output lines:\n{{out:line: {'kind': 'line', 'slope': 4.0, 'intercept': 30.0, 'trained_on': 8}\\nprediction at mean x: 48.0\\nline passes through mean point: true}}",
    "expected": "line: {'kind': 'line', 'slope': 4.0, 'intercept': 30.0, 'trained_on': 8}\nprediction at mean x: 48.0\nline passes through mean point: true",
    "hint": "The line dict holds slope 4.0, intercept 30.0 and trained_on 8. At mean x 4.5 the line gives 48.0, which equals mean y, so the check prints True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sheds = \[)(?=[^]*def mean_point\(sheds\):)(?=[^]*def predict_line\(floors, x\):)(?=[^]*mean_x, mean_y = mean_point\(sheds\))(?=[^]*slope = 4\.0)(?=[^]*intercept = 30\.0)(?=[^]*floors = \{"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len\(sheds\)\})(?=[^]*print\("line:", floors\))(?=[^]*print\("prediction at mean x:", predict_line\(floors, mean_x\)\))(?=[^]*print\("line passes through mean point:", predict_line\(floors, mean_x\) == mean_y\))/,
      "message": "Store the finished floors in a small dict, predict at the mean x and check that it equals the mean y.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "six pairs, one clean fit",
    "intro": "No new words. Fit a line to pairs you pick and predict a new x.",
    "task": "Pick your own six pairs (x, y) with different x values. Define {{fn:mean_point}}(rows) and {{fn:predict_line}}(line, x). Print the mean point as (mean_x, mean_y) after the label {{s:\"mean point:\"}}. Loop over rows with dx = x - mean_x and dy = y - mean_y, add dx * dy to sum_xy and dx ** 2 to sum_xx, then compute slope = sum_xy / sum_xx and intercept = mean_y - slope * mean_x. Print the slope, the intercept and a line dict with kind, slope, intercept and trained_on. Finally print the prediction from predict_line for x = {{n:9}} after the label {{s:\"prediction at 9:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_point\s*\(\s*\w+\s*\))(?=[\s\S]*def\s+predict_line\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*sum_xy\s*\+=)(?=[\s\S]*sum_xx\s*\+=)(?=[\s\S]*trained_on)(?=[\s\S]*print\s*\()/,
      "message": "Define mean_point and predict_line, sum dx*dy and dx**2 in a loop, build the line dict and print."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "squared error by hand",
    "ref": {
      "title": "squared error by hand",
      "text": "A line can be scored by squared error. For each pair, find the gap actual minus predicted, then square the gap.",
      "code": "total = 0.0\nfor x, y in rows:\n    pred = slope * x + intercept\n    gap = y - pred\n    total += gap ** 2\nprint(\"squared error:\", total)",
      "line": "A line can be scored by squared error"
    },
    "lesson": {
      "lead": "A line can be scored by squared error. For each pair, find the gap actual minus predicted, then square the gap. Add all the squares. Squaring makes every gap positive and makes a big miss cost much more than a small one. A lower total means a better line on these pairs.",
      "steps": [
        "Use the eight fixed pairs. Set slope = 5.0, intercept = 45.0 and total = 0.0.",
        "Loop over rows, compute pred = slope * x + intercept, gap = y - pred, and add gap ** 2 to total.",
        "Print x, gap and gap squared for each row.",
        "Print squared error and mean squared error rounded to two decimals."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nslope = 5.0\nintercept = 45.0\ntotal = 0.0\nfor x, y in rows:\n    pred = slope * x + intercept\n    gap = y - pred\n    total += gap ** 2\n    print(x, \"gap:\", gap, \"square:\", gap ** 2)\nprint(\"squared error:\", total)\nprint(\"mean squared error:\", round(total / len(rows), 2))",
      "tip": "The gaps are 2, -2, 1, -1, -1, 1, -2 and 2. Their squares are 4, 4, 1, 1, 1, 1, 4 and 4. The total is 20.0 and the mean squared error is 2.5. The big gaps cost the most.",
      "output": "1 gap: 2.0 square: 4.0\n2 gap: -2.0 square: 4.0\n3 gap: 1.0 square: 1.0\n4 gap: -1.0 square: 1.0\n5 gap: -1.0 square: 1.0\n6 gap: 1.0 square: 1.0\n7 gap: -2.0 square: 4.0\n8 gap: 2.0 square: 4.0\nsquared error: 20.0\nmean squared error: 2.5\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Set {{v:slope}} = {{n:4.0}}, {{v:intercept}} = {{n:30.0}} and total = {{n:0.0}}. Loop over barns, compute {{v:pred}} = slope * x + intercept, gap = y - pred, add gap ** {{n:2}} to total, and print x, {{s:\"gap:\"}}, gap, {{s:\"square:\"}}, gap ** {{n:2}}. Print {{s:\"squared error:\"}}, total and {{s:\"mean squared error:\"}}, {{fn:round}}(total / {{fn:len}}({{v:barns}}), {{n:2}}).\nShow these exact output lines:\n{{out:1 gap: 2.0 square: 4.0\\n2 gap: -2.0 square: 4.0\\n3 gap: 1.0 square: 1.0\\n4 gap: -1.0 square: 1.0\\n5 gap: -1.0 square: 1.0\\n6 gap: 1.0 square: 1.0\\n7 gap: -2.0 square: 4.0\\n8 gap: 2.0 square: 4.0\\nsquared error: 20.0\\nmean squared error: 2.5}}",
    "expected": "1 gap: 2.0 square: 4.0\n2 gap: -2.0 square: 4.0\n3 gap: 1.0 square: 1.0\n4 gap: -1.0 square: 1.0\n5 gap: -1.0 square: 1.0\n6 gap: 1.0 square: 1.0\n7 gap: -2.0 square: 4.0\n8 gap: 2.0 square: 4.0\nsquared error: 20.0\nmean squared error: 2.5",
    "hint": "The gaps are 2, -2, 1, -1, -1, 1, -2 and 2. The total is 20.0 and the mean squared error is 2.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*barns = \[)(?=[^]*slope = 4\.0)(?=[^]*intercept = 30\.0)(?=[^]*total = 0\.0)(?=[^]*for x, y in barns:)(?=[^]*pred = slope \* x \+ intercept)(?=[^]*gap = y - pred)(?=[^]*total \+= gap \*\* 2)(?=[^]*print\(x, "gap:", gap, "square:", gap \*\* 2\))(?=[^]*print\("squared error:", total\))(?=[^]*print\("mean squared error:", round\(total \/ len\(barns\), 2\)\))/,
      "message": "Score the fitted line by squared error with a loop and print the total and mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "two lines, lower score",
    "ref": {
      "title": "two lines, lower score",
      "text": "Compare two candidate lines on the same pairs. Score each one by squared error with a loop.",
      "code": "guess = squared_error(rows, 4, 40)\nfitted = squared_error(rows, 5.0, 45.0)\nif fitted < guess:\n    print(\"better line: slope 5.0 intercept 45.0\")",
      "line": "Compare two candidate lines on the same pairs"
    },
    "lesson": {
      "lead": "Compare two candidate lines on the same pairs. Score each one by squared error with a loop. The line with the lower score is the better line for these pairs. Do not pick by how the line looks; pick by the score.",
      "steps": [
        "Use the eight fixed pairs.",
        "Define squared_error(rows, slope, intercept) with a loop over rows.",
        "Set guess = squared_error(rows, 4, 40) and fitted = squared_error(rows, 5.0, 45.0).",
        "Print both scores. Pick the lower one and print the better line and that the lower score was picked."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef squared_error(rows, slope, intercept):\n    my_shifts = 0.0\n    for my_peaks, my_ridges in rows:\n        pred = slope * my_peaks + intercept\n        gap = my_ridges - pred\n        my_shifts += gap ** 2\n    return my_shifts\nguess = squared_error(rows, 4, 40)\nfitted = squared_error(rows, 5.0, 45.0)\nprint(\"guess squared error:\", guess)\nprint(\"fitted squared error:\", fitted)\nif fitted < guess:\n    print(\"better line: slope 5.0 intercept 45.0\")\nelse:\n    print(\"better line: slope 4 intercept 40\")\nprint(\"lower score picked: True\")",
      "tip": "The guess line scores 784.0 and the fitted line scores 20.0. The fitted line has the lower score, so it is the better line. The score compares the lines on the same eight pairs.",
      "output": "guess squared error: 784.0\nfitted squared error: 20.0\nbetter line: slope 5.0 intercept 45.0\nlower score picked: True\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Define {{fn:squared_error}} with parameters garages, {{v:slope}}, {{v:intercept}}. Set {{v:guess}} = {{fn:squared_error}}({{v:garages}}, {{n:3}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:garages}}, {{n:4.0}}, {{n:30.0}}). Print {{s:\"guess squared error:\"}}, {{v:guess}}; {{s:\"fitted squared error:\"}}, {{v:fitted}}. If fitted < guess, print {{s:\"better line: slope 4.0 intercept 30.0\"}}; else print {{s:\"better line: slope 3 intercept 25\"}}. Print {{s:\"lower score picked: True\"}}.\nShow these exact output lines:\n{{out:guess squared error: 784.0\\nfitted squared error: 20.0\\nbetter line: slope 4.0 intercept 30.0\\nlower score picked: true}}",
    "expected": "guess squared error: 784.0\nfitted squared error: 20.0\nbetter line: slope 4.0 intercept 30.0\nlower score picked: true",
    "hint": "The guess line scores 784.0 and the fitted line scores 20.0. The fitted line has the lower score, so it is the better line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*garages = \[)(?=[^]*def squared_error\(garages, slope, intercept\):)(?=[^]*guess = squared_error\(garages, 3, 25\))(?=[^]*fitted = squared_error\(garages, 4\.0, 30\.0\))(?=[^]*print\("guess squared error:", guess\))(?=[^]*print\("fitted squared error:", fitted\))(?=[^]*if fitted < guess:)(?=[^]*print\("better line: slope 4\.0 intercept 30\.0"\))(?=[^]*print\("lower score picked: True"\))/,
      "message": "Score two candidate lines by squared error and pick the lower score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "predict a new x",
    "ref": {
      "title": "predict a new x",
      "text": "Use the fitted line dict to predict a new x. predict_line(line, x) reads the slope and intercept from the dict and returns slope * x + intercept.",
      "code": "line = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 45.0, \"trained_on\": 8}\nnew_x = 6.5\nprint(\"prediction:\", predict_line(line, new_x))",
      "line": "Use the fitted line dict to predict a new x"
    },
    "lesson": {
      "lead": "Use the fitted line dict to predict a new x. predict_line(line, x) reads the slope and intercept from the dict and returns slope * x + intercept. Pick a new x inside the range of x values you trained on, so the guess sits between known points.",
      "steps": [
        "Use the eight fixed pairs.",
        "Build line = {\"kind\": \"line\", \"slope\": 4.0, \"intercept\": 30.0, \"trained_on\": len(rows)}.",
        "Define predict_line(line, x) returning line[\"slope\"] * x + line[\"intercept\"].",
        "Set new_x = 6.5 and print new x and prediction."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 45.0, \"trained_on\": len(rows)}\nnew_x = 6.5\nprint(\"new x:\", new_x)\nprint(\"prediction:\", predict_line(line, new_x))",
      "tip": "The new x is 6.5, inside the training range 1 to 8. The line gives 5.0 * 6.5 + 45.0 = 77.5. The prediction sits between the known x values, so it is an interpolation.",
      "output": "new x: 6.5\nprediction: 77.5\n"
    },
    "task": "Build your own {{v:line}} dict with {{s:\"kind\"}} set to {{s:\"line\"}}, your own slope, your own intercept and {{s:\"trained_on\"}} set to a count you choose. Define {{fn:predict_line}} with parameters line, {{v:x}} that returns the prediction. Pick one new x value and print the line, the new x and the prediction.",
    "expected": "",
    "hint": "For example, set slope to 2.0, intercept to 5.0 and trained_on to 8, then predict at x=3.0.",
    "intro": "Choose your own line dict and new x value.",
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "far outside the x range",
    "ref": {
      "title": "far outside the x range",
      "text": "A line can give a number for any x, but that does not make the number a good guess. Far outside the x values you trained on, the line is only guessing.",
      "code": "new_x = 20\nprint(\"training x range: 1 to 8\")\nprint(\"prediction:\", predict_line(line, new_x))\nprint(\"a line is only a good guess inside the x values you trained on.\")",
      "line": "A line can give a number for any x, but that does not make the number a good guess"
    },
    "lesson": {
      "lead": "A line can give a number for any x, but that does not make the number a good guess. Far outside the x values you trained on, the line is only guessing. The trend may bend, flatten or change. Keep predictions inside the range you have. Remember: a line is only a good guess inside the x values you trained on.",
      "steps": [
        "Use the eight fixed pairs.",
        "Build the line dict with slope 4.0, intercept 30.0 and trained_on len(rows).",
        "Define predict_line(line, x). Set new_x = 20.",
        "Print the training x range, new x, prediction, and the exact caution sentence."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 45.0, \"trained_on\": len(rows)}\nnew_x = 20\nprint(\"training x range: 1 to 8\")\nprint(\"new x:\", new_x)\nprint(\"prediction:\", predict_line(line, new_x))\nprint(\"a line is only a good guess inside the x values you trained on.\")",
      "tip": "The line gives 145.0 at x=20. The number is easy to compute, but x=20 is far outside the training range 1 to 8. The line has no evidence there, so the guess is not reliable. The caution says to keep guesses inside the trained x values.",
      "output": "training x range: 1 to 8\nnew x: 20\nprediction: 145.0\na line is only a good guess inside the x values you trained on.\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Build {{v:line}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:4.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:gardens}})}. Define {{fn:predict_line}} with parameters line, {{v:x}}. Set {{v:new_x}} = {{n:20}}. Print {{s:\"training x range: 1 to 8\"}}; {{s:\"new x:\"}}, {{v:new_x}}; {{s:\"prediction:\"}}, {{fn:predict_line}}({{v:line}}, {{v:new_x}}); and the exact caution sentence: a line is only a good guess inside the x values you trained on.\nShow these exact output lines:\n{{out:training x range: 1 to 8\\nnew x: 20\\nprediction: 110.0\\na line is only a good guess inside the x values you trained on.}}",
    "expected": "training x range: 1 to 8\nnew x: 20\nprediction: 110.0\na line is only a good guess inside the x values you trained on.",
    "hint": "The line gives 110.0 at x=20. That x is far outside the training range 1 to 8, so the guess is not reliable.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*gardens = \[)(?=[^]*def predict_line\(line, x\):)(?=[^]*line = \{"kind": "line", "slope": 4\.0, "intercept": 30\.0, "trained_on": len\(gardens\)\})(?=[^]*new_x = 20)(?=[^]*print\("training x range: 1 to 8"\))(?=[^]*print\("new x:", new_x\))(?=[^]*print\("prediction:", predict_line\(line, new_x\)\))(?=[^]*print\("a line is only a good guess inside the x values you trained on\."\))/,
      "message": "Predict far outside the training x range and print the plain caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "fitted residuals mean zero",
    "ref": {
      "title": "fitted residuals mean zero",
      "text": "For the fitted line, the residuals balance. Some are positive and some are negative, and their mean is zero.",
      "code": "res = residuals(rows, 5.0, 45.0)\nprint(\"residuals:\", res)\nprint(\"mean residual:\", round(sum(res) / len(res), 2))",
      "line": "For the fitted line, the residuals balance"
    },
    "lesson": {
      "lead": "For the fitted line, the residuals balance. Some are positive and some are negative, and their mean is zero. That happens because the line passes through the mean point. Print the residuals and their mean to check the balance.",
      "steps": [
        "Use the eight fixed pairs.",
        "Define residuals(rows, slope, intercept) returning y - (slope * x + intercept) for each row.",
        "Set res = residuals(rows, 4.0, 30.0).",
        "Print residuals, mean residual rounded to two decimals, and the plain balance line."
      ],
      "code": "rows = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\ndef residuals(rows, slope, intercept):\n    out = []\n    for x, y in rows:\n        out.append(y - (slope * x + intercept))\n    return out\nres = residuals(rows, 5.0, 45.0)\nprint(\"residuals:\", res)\nprint(\"mean residual:\", round(sum(res) / len(res), 2))\nprint(\"the fitted line balances the gaps\")",
      "tip": "The residuals are 2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0 and 2.0. Their sum is 0.0, so the mean residual is 0.0. The positive and negative gaps cancel, which is what a fitted line through the mean point does.",
      "output": "residuals: [2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0, 2.0]\nmean residual: 0.0\nthe fitted line balances the gaps\n"
    },
    "task": "Use these eight fixed pairs: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Define {{fn:residuals}} with parameters yards, {{v:slope}}, {{v:intercept}} returning y - ({{v:slope}} * x + intercept) for each {{v:lawns}}. Set res = {{fn:residuals}}({{v:yards}}, {{n:4.0}}, {{n:30.0}}). Print {{s:\"residuals:\"}}, res; {{s:\"mean residual:\"}}, {{fn:round}}({{fn:sum}}(res) / {{fn:len}}(res), {{n:2}}); and {{s:\"the fitted line balances the gaps\"}}.\nShow these exact output lines:\n{{out:residuals: [2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0, 2.0]\\nmean residual: 0.0\\nthe fitted line balances the gaps}}",
    "expected": "residuals: [2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0, 2.0]\nmean residual: 0.0\nthe fitted line balances the gaps",
    "hint": "The residuals are 2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0 and 2.0. Their mean is 0.0, so the fitted line balances the gaps.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*yards = \[)(?=[^]*def residuals\(yards, slope, intercept\):)(?=[^]*res = residuals\(yards, 4\.0, 30\.0\))(?=[^]*print\("residuals:", res\))(?=[^]*print\("mean residual:", round\(sum\(res\) \/ len\(res\), 2\)\))(?=[^]*print\("the fitted line balances the gaps"\))/,
      "message": "Print the fitted residuals and their mean to show that the gaps balance at zero.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your pairs, two lines",
    "intro": "No new words. Score two lines you choose on your own pairs.",
    "task": "Pick your own eight pairs (x, y). Define {{fn:squared_error}}(rows, slope, intercept) to add each squared gap from slope * x + intercept, and {{fn:predict_line}}(line, x). Choose two candidate lines, each with its own slope and intercept. Print each line's squared error after the label {{s:\"line 1 error:\"}} or {{s:\"line 2 error:\"}}, then print {{s:\"better line:\"}} and the slope and intercept of the lower score. Build a line dict for that winner with kind, slope, intercept and trained_on, pick a new x, and print {{s:\"prediction:\"}} with predict_line. Add one short caution sentence about guessing outside your training x values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+squared_error\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*def\s+predict_line\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define squared_error and predict_line, loop over your rows to score both lines, and print the results."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a curved set",
    "ref": {
      "title": "a curved set",
      "text": "Not every pair of numbers follows a straight line. Some sets bend.",
      "code": "mean_x, mean_y = mean_point(rows)\nprint(\"curved rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"the points bend upward, so a straight line may miss\")",
      "line": "Not every pair of numbers follows a straight line"
    },
    "lesson": {
      "lead": "Not every pair of numbers follows a straight line. Some sets bend. Here the score grows faster and faster as x rises, so the points curve upward. A straight line is still the simplest rule, but you must check whether it fits the shape. Print the rows and the mean point first.",
      "steps": [
        "Use the eight fixed curved pairs.",
        "Define mean_point(rows) returning mean x and mean y.",
        "Print curved rows, the mean point, and the plain line about the upward bend."
      ],
      "code": "rows = [\n    (1, 1),\n    (2, 4),\n    (3, 9),\n    (4, 16),\n    (5, 25),\n    (6, 36),\n    (7, 49),\n    (8, 64)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nprint(\"curved rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"the points bend upward, so a straight line may miss\")",
      "tip": "The eight pairs are 1, 4, 9, 16, 25, 36, 49 and 64. The mean point is (4.5, 25.5). The gaps between y values grow, so the points bend upward. A straight line may not follow that bend well.",
      "output": "curved rows: 8\nmean point: (4.5, 25.5)\nthe points bend upward, so a straight line may miss\n"
    },
    "task": "Use these eight fixed curved pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:18}}); ({{n:4}}, {{n:32}}); ({{n:5}}, {{n:50}}); ({{n:6}}, {{n:72}}); ({{n:7}}, {{n:98}}); ({{n:8}}, {{n:128}}). Define {{fn:mean_point}} with parameters {{v:lanes}}. Print {{s:\"curved rows:\"}}, {{fn:len}}({{v:lanes}}); {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); and {{s:\"the points bend upward, so a straight line may miss\"}}.\nShow these exact output lines:\n{{out:curved rows: 8\\nmean point: (4.5, 51.0)\\nthe points bend upward, so a straight line may miss}}",
    "expected": "curved rows: 8\nmean point: (4.5, 51.0)\nthe points bend upward, so a straight line may miss",
    "hint": "The eight pairs are 2, 8, 18, 32, 50, 72, 98 and 128. The mean point is (4.5, 51.0). The points bend upward.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*lanes = \[)(?=[^]*def mean_point\(lanes\):)(?=[^]*mean_x, mean_y = mean_point\(lanes\))(?=[^]*print\("curved rows:", len\(lanes\)\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("the points bend upward, so a straight line may miss"\))/,
      "message": "Print the curved set size, mean point and the plain note that the points bend upward.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "a straight line on a curve",
    "ref": {
      "title": "a straight line on a curve",
      "text": "Fit the best straight line to the curved set by hand. Use the same loop: sum dx*dy over sum dx^2 for the slope, then the intercept from the mean point.",
      "code": "for x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nslope = sum_xy / sum_xx\nintercept = mean_y - slope * mean_x",
      "line": "Fit the best straight line to the curved set by hand"
    },
    "lesson": {
      "lead": "Fit the best straight line to the curved set by hand. Use the same loop: sum dx*dy over sum dx^2 for the slope, then the intercept from the mean point. The line is still the best straight line for these pairs, even though the pairs bend. Keep it in a small dict.",
      "steps": [
        "Use the eight fixed curved pairs and compute mean_x, mean_y.",
        "Set sum_xy = 0.0 and sum_xx = 0.0. Loop over rows, compute dx and dy, and update the totals.",
        "Set slope = sum_xy / sum_xx and intercept = mean_y - slope * mean_x.",
        "Build the line dict and print the two totals, slope, intercept and the line."
      ],
      "code": "rows = [\n    (1, 1),\n    (2, 4),\n    (3, 9),\n    (4, 16),\n    (5, 25),\n    (6, 36),\n    (7, 49),\n    (8, 64)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nsum_xy = 0.0\nsum_xx = 0.0\nfor x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nslope = sum_xy / sum_xx\nintercept = mean_y - slope * mean_x\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}\nprint(\"sum dx*dy:\", sum_xy)\nprint(\"sum dx^2:\", sum_xx)\nprint(\"slope:\", slope)\nprint(\"intercept:\", intercept)\nprint(\"line:\", line)",
      "tip": "The sum of dx*dy is 378.0 and the sum of dx^2 is 42.0, so the slope is 9.0. The intercept is 25.5 - 9.0 * 4.5 = -15.0. The line is y = 9.0 * x - 15.0. It is the best straight line for this curved set, but that does not mean it fits well.",
      "output": "sum dx*dy: 378.0\nsum dx^2: 42.0\nslope: 9.0\nintercept: -15.0\nline: {'kind': 'line', 'slope': 9.0, 'intercept': -15.0, 'trained_on': 8}\n"
    },
    "task": "Use these eight fixed curved pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:18}}); ({{n:4}}, {{n:32}}); ({{n:5}}, {{n:50}}); ({{n:6}}, {{n:72}}); ({{n:7}}, {{n:98}}); ({{n:8}}, {{n:128}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:sum_xy}} = {{n:0.0}} and {{v:sum_xx}} = {{n:0.0}}. Loop over drives, compute dx = x - {{v:mean_x}} and dy = y - {{v:mean_y}}, and update {{v:sum_xy}} += dx * dy and {{v:sum_xx}} += dx ** {{n:2}}. Set {{v:slope}} = {{v:sum_xy}} / {{v:sum_xx}} and {{v:intercept}} = {{v:mean_y}} - slope * {{v:mean_x}}. Build {{v:streets}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: slope, {{s:\"intercept\"}}: intercept, {{s:\"trained_on\"}}: {{fn:len}}({{v:drives}})}. Print {{s:\"sum dx*dy:\"}}, {{v:sum_xy}}; {{s:\"sum dx^2:\"}}, {{v:sum_xx}}; {{s:\"slope:\"}}, {{v:slope}}; {{s:\"intercept:\"}}, {{v:intercept}}; and {{s:\"line:\"}}, {{v:streets}}.\nShow these exact output lines:\n{{out:sum dx*dy: 756.0\\nsum dx^2: 42.0\\nslope: 18.0\\nintercept: -30.0\\nline: {'kind': 'line', 'slope': 18.0, 'intercept': -30.0, 'trained_on': 8} }}",
    "expected": "sum dx*dy: 756.0\nsum dx^2: 42.0\nslope: 18.0\nintercept: -30.0\nline: {'kind': 'line', 'slope': 18.0, 'intercept': -30.0, 'trained_on': 8}",
    "hint": "The sum of dx*dy is 756.0 and the sum of dx^2 is 42.0, so the slope is 18.0. The intercept is 51.0 - 18.0 * 4.5 = -30.0. The line is y = 18.0 * x - 30.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*drives = \[)(?=[^]*def mean_point\(drives\):)(?=[^]*mean_x, mean_y = mean_point\(drives\))(?=[^]*sum_xy = 0\.0)(?=[^]*sum_xx = 0\.0)(?=[^]*for x, y in drives:)(?=[^]*dx = x - mean_x)(?=[^]*dy = y - mean_y)(?=[^]*sum_xy \+= dx \* dy)(?=[^]*sum_xx \+= dx \*\* 2)(?=[^]*slope = sum_xy \/ sum_xx)(?=[^]*intercept = mean_y - slope \* mean_x)(?=[^]*streets = \{"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len\(drives\)\})(?=[^]*print\("sum dx\*dy:", sum_xy\))(?=[^]*print\("sum dx\^2:", sum_xx\))(?=[^]*print\("slope:", slope\))(?=[^]*print\("intercept:", intercept\))(?=[^]*print\("line:", streets\))/,
      "message": "Fit the best straight streets to the curved set by hand and print the totals, slope, intercept and streets dict.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "curved error beside straight",
    "ref": {
      "title": "curved error beside straight",
      "text": "Put the squared error of the curved set beside the squared error of the first straight set. Both lines are the best straight lines for their own pairs.",
      "code": "straight_error = squared_error(rows_straight, 5.0, 45.0)\ncurved_error = squared_error(rows_curved, 9.0, -15.0)\nprint(\"straight set squared error:\", straight_error)\nprint(\"curved set squared error:\", curved_error)",
      "line": "Put the squared error of the curved set beside the squared error of the first straight set"
    },
    "lesson": {
      "lead": "Put the squared error of the curved set beside the squared error of the first straight set. Both lines are the best straight lines for their own pairs. The curved set has a much larger error, so the straight line fits it poorly. The comparison shows why you must check the shape.",
      "steps": [
        "Use the eight straight pairs as rows_straight and the eight curved pairs as rows_curved.",
        "Define squared_error(rows, slope, intercept).",
        "Set straight_error = squared_error(rows_straight, 5.0, 45.0) and curved_error = squared_error(rows_curved, 9.0, -15.0).",
        "Print both squared errors, both mean squared errors, and whether the curved error is larger."
      ],
      "code": "rows_straight = [\n    (1, 52),\n    (2, 53),\n    (3, 61),\n    (4, 64),\n    (5, 69),\n    (6, 76),\n    (7, 78),\n    (8, 87)\n]\nrows_curved = [\n    (1, 1),\n    (2, 4),\n    (3, 9),\n    (4, 16),\n    (5, 25),\n    (6, 36),\n    (7, 49),\n    (8, 64)\n]\ndef squared_error(rows, slope, intercept):\n    my_hills = 0.0\n    for my_dunes, my_waves in rows:\n        pred = slope * my_dunes + intercept\n        gap = my_waves - pred\n        my_hills += gap ** 2\n    return my_hills\nstraight_error = squared_error(rows_straight, 5.0, 45.0)\ncurved_error = squared_error(rows_curved, 9.0, -15.0)\nprint(\"straight set squared error:\", straight_error)\nprint(\"curved set squared error:\", curved_error)\nprint(\"straight set mean squared error:\", round(straight_error / len(rows_straight), 2))\nprint(\"curved set mean squared error:\", round(curved_error / len(rows_curved), 2))\nprint(\"curved set error is larger:\", curved_error > straight_error)",
      "tip": "The straight set scores 20.0 and the curved set scores 168.0. The mean squared errors are 2.5 and 21.0. The curved error is much larger, so the straight line fits the curved set poorly even though it is the best straight line for those pairs.",
      "output": "straight set squared error: 20.0\ncurved set squared error: 168.0\nstraight set mean squared error: 2.5\ncurved set mean squared error: 21.0\ncurved set error is larger: True\n"
    },
    "task": "Use these eight straight pairs as {{v:rows_straight}}: ({{n:1}}, {{n:36}}); ({{n:2}}, {{n:36}}); ({{n:3}}, {{n:43}}); ({{n:4}}, {{n:45}}); ({{n:5}}, {{n:49}}); ({{n:6}}, {{n:55}}); ({{n:7}}, {{n:56}}); ({{n:8}}, {{n:64}}). Use these eight curved pairs as {{v:rows_curved}}: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:18}}); ({{n:4}}, {{n:32}}); ({{n:5}}, {{n:50}}); ({{n:6}}, {{n:72}}); ({{n:7}}, {{n:98}}); ({{n:8}}, {{n:128}}). Define {{fn:squared_error}} with parameters rows, {{v:slope}}, {{v:intercept}}. Set {{v:straight_error}} = {{fn:squared_error}}({{v:rows_straight}}, {{n:4.0}}, {{n:30.0}}) and {{v:curved_error}} = {{fn:squared_error}}({{v:rows_curved}}, {{n:18.0}}, {{n:-30.0}}). Print {{s:\"straight set squared error:\"}}, {{v:straight_error}}; {{s:\"curved set squared error:\"}}, {{v:curved_error}}; {{s:\"straight set mean squared error:\"}}, {{fn:round}}({{v:straight_error}} / {{fn:len}}({{v:rows_straight}}), {{n:2}}); {{s:\"curved set mean squared error:\"}}, {{fn:round}}({{v:curved_error}} / {{fn:len}}({{v:rows_curved}}), {{n:2}}); and {{s:\"curved set error is larger:\"}}, {{v:curved_error}} > {{v:straight_error}}.\nShow these exact output lines:\n{{out:straight set squared error: 20.0\\ncurved set squared error: 672.0\\nstraight set mean squared error: 2.5\\ncurved set mean squared error: 84.0\\ncurved set error is larger: true}}",
    "expected": "straight set squared error: 20.0\ncurved set squared error: 672.0\nstraight set mean squared error: 2.5\ncurved set mean squared error: 84.0\ncurved set error is larger: true",
    "hint": "The straight set scores 20.0 and the curved set scores 672.0. The mean squared errors are 2.5 and 84.0. The curved error is much larger.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows_straight = \[)(?=[^]*rows_curved = \[)(?=[^]*def squared_error\(rows, slope, intercept\):)(?=[^]*straight_error = squared_error\(rows_straight, 4\.0, 30\.0\))(?=[^]*curved_error = squared_error\(rows_curved, 18\.0, -30\.0\))(?=[^]*print\("straight set squared error:", straight_error\))(?=[^]*print\("curved set squared error:", curved_error\))(?=[^]*print\("straight set mean squared error:", round\(straight_error \/ len\(rows_straight\), 2\)\))(?=[^]*print\("curved set mean squared error:", round\(curved_error \/ len\(rows_curved\), 2\)\))(?=[^]*print\("curved set error is larger:", curved_error > straight_error\))/,
      "message": "Compare the squared error of the curved set with the first straight set and print both.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "residuals show the bend",
    "ref": {
      "title": "residuals show the bend",
      "text": "The residuals show where a straight line misses a curved set. On this curved set the residuals are positive at both ends and negative in the middle.",
      "code": "res = residuals(rows, 9.0, -15.0)\nprint(\"residuals:\", res)\nprint(\"positive at both ends:\", res[0] > 0 and res[-1] > 0)\nprint(\"negative in the middle:\", res[3] < 0 and res[4] < 0)",
      "line": "The residuals show where a straight line misses a curved set"
    },
    "lesson": {
      "lead": "The residuals show where a straight line misses a curved set. On this curved set the residuals are positive at both ends and negative in the middle. The line sits below the ends and above the middle. A pattern like that is a plain sign that the points bend.",
      "steps": [
        "Use the eight fixed curved pairs.",
        "Define residuals(rows, slope, intercept).",
        "Set res = residuals(rows, 18.0, -30.0).",
        "Print residuals, positive at both ends, negative in the middle, and the plain line about missing the bend."
      ],
      "code": "rows = [\n    (1, 1),\n    (2, 4),\n    (3, 9),\n    (4, 16),\n    (5, 25),\n    (6, 36),\n    (7, 49),\n    (8, 64)\n]\ndef residuals(rows, slope, intercept):\n    out = []\n    for my_benches, main_dots in rows:\n        out.append(main_dots - (slope * my_benches + intercept))\n    return out\nres = residuals(rows, 9.0, -15.0)\nprint(\"residuals:\", res)\nprint(\"positive at both ends:\", res[0] > 0 and res[-1] > 0)\nprint(\"negative in the middle:\", res[3] < 0 and res[4] < 0)\nprint(\"a straight line misses the bend\")",
      "tip": "The residuals are 7.0, 1.0, -3.0, -5.0, -5.0, -3.0, 1.0 and 7.0. They are positive at both ends and negative in the middle. The pattern shows the line misses the upward bend.",
      "output": "residuals: [7.0, 1.0, -3.0, -5.0, -5.0, -3.0, 1.0, 7.0]\npositive at both ends: True\nnegative in the middle: True\na straight line misses the bend\n"
    },
    "task": "Use these eight fixed curved pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:18}}); ({{n:4}}, {{n:32}}); ({{n:5}}, {{n:50}}); ({{n:6}}, {{n:72}}); ({{n:7}}, {{n:98}}); ({{n:8}}, {{n:128}}). Define {{fn:residuals}} with parameters spans, {{v:slope}}, {{v:intercept}}. Set res = {{fn:residuals}}({{v:spans}}, {{n:18.0}}, {{n:-30.0}}). Print {{s:\"residuals:\"}}, res; {{s:\"positive at both ends:\"}}, res[{{n:0}}] > {{n:0}} and res[{{n:-1}}] > {{n:0}}; {{s:\"negative in the middle:\"}}, res[{{n:3}}] < {{n:0}} and res[{{n:4}}] < {{n:0}}; and {{s:\"a straight line misses the bend\"}}.\nShow these exact output lines:\n{{out:residuals: [14.0, 2.0, -6.0, -10.0, -10.0, -6.0, 2.0, 14.0]\\npositive at both ends: true\\nnegative in the middle: true\\na straight line misses the bend}}",
    "expected": "residuals: [14.0, 2.0, -6.0, -10.0, -10.0, -6.0, 2.0, 14.0]\npositive at both ends: true\nnegative in the middle: true\na straight line misses the bend",
    "hint": "The residuals are 14.0, 2.0, -6.0, -10.0, -10.0, -6.0, 2.0 and 14.0. They are positive at both ends and negative in the middle.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*spans = \[)(?=[^]*def residuals\(spans, slope, intercept\):)(?=[^]*res = residuals\(spans, 18\.0, -30\.0\))(?=[^]*print\("residuals:", res\))(?=[^]*print\("positive at both ends:", res\[0\] > 0 and res\[-1\] > 0\))(?=[^]*print\("negative in the middle:", res\[3\] < 0 and res\[4\] < 0\))(?=[^]*print\("a straight line misses the bend"\))/,
      "message": "Print the curved-set residuals and show the positive ends and negative middle pattern.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a line can still fit poorly",
    "ref": {
      "title": "a line can still fit poorly",
      "text": "A line can be the best straight line and still be a poor fit. The curved set proves it: the line is fitted by the proper loop, yet its squared error is much larger than the straight set's.",
      "code": "error = squared_error(rows, 9.0, -15.0)\nprint(\"best straight line: slope 9.0 intercept -15.0\")\nprint(\"squared error:\", error)\nprint(\"a line can be the best straight line and still be a poor fit.\")",
      "line": "A line can be the best straight line and still be a poor fit"
    },
    "lesson": {
      "lead": "A line can be the best straight line and still be a poor fit. The curved set proves it: the line is fitted by the proper loop, yet its squared error is much larger than the straight set's. Look at the residuals and the shape, not just the line. A straight line is a choice, not a promise.",
      "steps": [
        "Use the eight fixed curved pairs.",
        "Define squared_error(rows, slope, intercept).",
        "Set error = squared_error(rows, 18.0, -30.0).",
        "Print the best straight line, squared error, mean squared error, the exact caution sentence, and the line about residuals and shape."
      ],
      "code": "rows = [\n    (1, 1),\n    (2, 4),\n    (3, 9),\n    (4, 16),\n    (5, 25),\n    (6, 36),\n    (7, 49),\n    (8, 64)\n]\ndef squared_error(rows, slope, intercept):\n    main_marks = 0.0\n    for x, y in rows:\n        pred = slope * x + intercept\n        gap = y - pred\n        main_marks += gap ** 2\n    return main_marks\nerror = squared_error(rows, 9.0, -15.0)\nprint(\"best straight line: slope 9.0 intercept -15.0\")\nprint(\"squared error:\", error)\nprint(\"mean squared error:\", round(error / len(rows), 2))\nprint(\"a line can be the best straight line and still be a poor fit.\")\nprint(\"look at the residuals and the shape, not just the line\")",
      "tip": "The best straight line is y = 9.0 * x - 15.0, with squared error 168.0 and mean squared error 21.0. It is still a poor fit for the curved set. The caution says a line can be the best straight line and still be a poor fit, so check the residuals and the shape.",
      "output": "best straight line: slope 9.0 intercept -15.0\nsquared error: 168.0\nmean squared error: 21.0\na line can be the best straight line and still be a poor fit.\nlook at the residuals and the shape, not just the line\n"
    },
    "task": "Use these eight fixed curved pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:18}}); ({{n:4}}, {{n:32}}); ({{n:5}}, {{n:50}}); ({{n:6}}, {{n:72}}); ({{n:7}}, {{n:98}}); ({{n:8}}, {{n:128}}). Define {{fn:squared_error}} with parameters gaps, {{v:slope}}, {{v:intercept}}. Set {{v:error}} = {{fn:squared_error}}({{v:gaps}}, {{n:18.0}}, {{n:-30.0}}). Print {{s:\"best straight line: slope 18.0 intercept -30.0\"}}; {{s:\"squared error:\"}}, {{v:error}}; {{s:\"mean squared error:\"}}, {{fn:round}}({{v:error}} / {{fn:len}}({{v:gaps}}), {{n:2}}); the exact caution sentence: a line can be the best straight line and still be a poor fit.; and {{s:\"look at the residuals and the shape, not just the line\"}}.\nShow these exact output lines:\n{{out:best straight line: slope 18.0 intercept -30.0\\nsquared error: 672.0\\nmean squared error: 84.0\\na line can be the best straight line and still be a poor fit.\\nlook at the residuals and the shape, not just the line}}",
    "expected": "best straight line: slope 18.0 intercept -30.0\nsquared error: 672.0\nmean squared error: 84.0\na line can be the best straight line and still be a poor fit.\nlook at the residuals and the shape, not just the line",
    "hint": "The best straight line is y = 18.0 * x - 30.0, with squared error 672.0 and mean squared error 84.0. It is still a poor fit for the curved set.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*gaps = \[)(?=[^]*def squared_error\(gaps, slope, intercept\):)(?=[^]*error = squared_error\(gaps, 18\.0, -30\.0\))(?=[^]*print\("best straight line: slope 18\.0 intercept -30\.0"\))(?=[^]*print\("squared error:", error\))(?=[^]*print\("mean squared error:", round\(error \/ len\(gaps\), 2\)\))(?=[^]*print\("a line can be the best straight line and still be a poor fit\."\))(?=[^]*print\("look at the residuals and the shape, not just the line"\))/,
      "message": "Print the curved-set line, its squared error and the caution that a best straight line can still fit poorly.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "curve caution challenge",
    "intro": "No new words. Use a fresh curved eight-pair table, fit the best straight line by hand, score it by squared error, print the residual pattern, and print the caution about a line that fits.",
    "task": "Use these eight fixed curved pairs: ({{n:1}}, {{n:3}}); ({{n:2}}, {{n:12}}); ({{n:3}}, {{n:27}}); ({{n:4}}, {{n:48}}); ({{n:5}}, {{n:75}}); ({{n:6}}, {{n:108}}); ({{n:7}}, {{n:147}}); ({{n:8}}, {{n:192}}). Define {{fn:mean_point}} with parameters offsets, {{fn:squared_error}} with parameters offsets, {{v:slope}}, {{v:intercept}} and {{fn:residuals}} with parameters offsets, {{v:slope}}, {{v:intercept}}. Compute {{v:mean_x}}, {{v:mean_y}} and print {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}). Set {{v:sum_xy}} = {{n:0.0}} and {{v:sum_xx}} = {{n:0.0}}. Loop over offsets, compute dx = x - {{v:mean_x}} and dy = y - {{v:mean_y}}, update {{v:sum_xy}} += dx * dy and {{v:sum_xx}} += dx ** {{n:2}}. Set {{v:slope}} = {{v:sum_xy}} / {{v:sum_xx}} and {{v:intercept}} = {{v:mean_y}} - slope * {{v:mean_x}}. Print {{s:\"slope:\"}}, {{v:slope}} and {{s:\"intercept:\"}}, {{v:intercept}}. Set {{v:error}} = {{fn:squared_error}}({{v:offsets}}, {{v:slope}}, {{v:intercept}}). Print {{s:\"squared error:\"}}, {{v:error}} and {{s:\"mean squared error:\"}}, {{fn:round}}({{v:error}} / {{fn:len}}({{v:offsets}}), {{n:2}}). Set res = {{fn:residuals}}({{v:offsets}}, {{v:slope}}, {{v:intercept}}). Print {{s:\"residuals:\"}}, res; {{s:\"positive at both ends:\"}}, res[{{n:0}}] > {{n:0}} and res[{{n:-1}}] > {{n:0}}; and {{s:\"negative in the middle:\"}}, res[{{n:3}}] < {{n:0}} and res[{{n:4}}] < {{n:0}}. Print the exact caution sentence: a line can be the best straight line and still be a poor fit. End with: what you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly.\nShow these exact output lines:\n{{out:mean point: (4.5, 76.5)\\nslope: 27.0\\nintercept: -45.0\\nsquared error: 1512.0\\nmean squared error: 189.0\\nresiduals: [21.0, 3.0, -9.0, -15.0, -15.0, -9.0, 3.0, 21.0]\\npositive at both ends: true\\nnegative in the middle: true\\na line can be the best straight line and still be a poor fit.\\nwhat you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly.}}",
    "expected": "mean point: (4.5, 76.5)\nslope: 27.0\nintercept: -45.0\nsquared error: 1512.0\nmean squared error: 189.0\nresiduals: [21.0, 3.0, -9.0, -15.0, -15.0, -9.0, 3.0, 21.0]\npositive at both ends: true\nnegative in the middle: true\na line can be the best straight line and still be a poor fit.\nwhat you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*offsets = \[)(?=[^]*def mean_point\(offsets\):)(?=[^]*def squared_error\(offsets, slope, intercept\):)(?=[^]*def residuals\(offsets, slope, intercept\):)(?=[^]*mean_x, mean_y = mean_point\(offsets\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*sum_xy = 0\.0)(?=[^]*sum_xx = 0\.0)(?=[^]*for x, y in offsets:)(?=[^]*sum_xy \+= dx \* dy)(?=[^]*sum_xx \+= dx \*\* 2)(?=[^]*slope = sum_xy \/ sum_xx)(?=[^]*intercept = mean_y - slope \* mean_x)(?=[^]*print\("slope:", slope\))(?=[^]*print\("intercept:", intercept\))(?=[^]*error = squared_error\(offsets, slope, intercept\))(?=[^]*print\("squared error:", error\))(?=[^]*print\("mean squared error:", round\(error \/ len\(offsets\), 2\)\))(?=[^]*res = residuals\(offsets, slope, intercept\))(?=[^]*print\("residuals:", res\))(?=[^]*print\("positive at both ends:", res\[0\] > 0 and res\[-1\] > 0\))(?=[^]*print\("negative in the middle:", res\[3\] < 0 and res\[4\] < 0\))(?=[^]*print\("a line can be the best straight line and still be a poor fit\."\))(?=[^]*print\("what you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly\."\))/,
      "message": "Fit a fresh curved set by hand, score it, show the residual pattern and print the caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project: twelve rows",
    "ref": {
      "title": "project: twelve rows",
      "text": "Now build a small project from start to finish. Start with twelve fixed pairs of x and y.",
      "code": "print(\"project rows:\", len(rows))\nprint(\"first row:\", rows[0])\nprint(\"last row:\", rows[-1])\nprint(\"x runs from 1 to 12\")",
      "line": "Now build a small project from start to finish"
    },
    "lesson": {
      "lead": "Now build a small project from start to finish. Start with twelve fixed pairs of x and y. Print the row count, the first row, the last row and the x range. The project will take the mean point, fit the line by hand, score two lines, keep the better one and predict three new x values.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Print project rows with len(rows).",
        "Print the first row and the last row.",
        "Print the line that x runs from 1 to 12."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\nprint(\"project rows:\", len(rows))\nprint(\"first row:\", rows[0])\nprint(\"last row:\", rows[-1])\nprint(\"x runs from 1 to 12\")",
      "tip": "There are 12 rows. The first is (1, 49) and the last is (12, 115). The x values run from 1 to 12, so any new x inside that range is an interpolation.",
      "output": "project rows: 12\nfirst row: (1, 49)\nlast row: (12, 115)\nx runs from 1 to 12\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Print {{s:\"project rows:\"}}, {{fn:len}}({{v:shifts}}); {{s:\"first row:\"}}, {{v:shifts}}[{{n:0}}]; {{s:\"last row:\"}}, {{v:shifts}}[{{n:-1}}]; and {{s:\"x runs from 1 to 12\"}}.\nShow these exact output lines:\n{{out:project rows: 12\\nfirst row: (1, 38)\\nlast row: (12, 93)\\nx runs from 1 to 12}}",
    "expected": "project rows: 12\nfirst row: (1, 38)\nlast row: (12, 93)\nx runs from 1 to 12",
    "hint": "There are 12 shifts. The first is (1, 38) and the last is (12, 93). The x values run from 1 to 12.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*shifts = \[)(?=[^]*print\("project rows:", len\(shifts\)\))(?=[^]*print\("first row:", shifts\[0\]\))(?=[^]*print\("last row:", shifts\[-1\]\))(?=[^]*print\("x runs from 1 to 12"\))/,
      "message": "Print the twelve project shifts count, first row, last row and x range.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project: mean point",
    "ref": {
      "title": "project: mean point",
      "text": "Find the mean point of the twelve project rows. Add all x values and divide by the count, then add all y values and divide by the count.",
      "code": "mean_x, mean_y = mean_point(rows)\nprint(\"mean x:\", mean_x)\nprint(\"mean y:\", mean_y)\nprint(\"mean point:\", (mean_x, mean_y))",
      "line": "Find the mean point of the twelve project rows"
    },
    "lesson": {
      "lead": "Find the mean point of the twelve project rows. Add all x values and divide by the count, then add all y values and divide by the count. The mean point is the balance point the fitted line must pass through.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Define mean_point(rows) returning mean x and mean y.",
        "Print mean x, mean y and the mean point."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nprint(\"mean x:\", mean_x)\nprint(\"mean y:\", mean_y)\nprint(\"mean point:\", (mean_x, mean_y))",
      "tip": "The mean x is 6.5 and the mean y is 79.0. The mean point is (6.5, 79.0). It sits in the middle of the twelve rows.",
      "output": "mean x: 6.5\nmean y: 79.0\nmean point: (6.5, 79.0)\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Define {{fn:mean_point}} with parameters {{v:peaks}}. Print {{s:\"mean x:\"}}, {{v:mean_x}}; {{s:\"mean y:\"}}, {{v:mean_y}}; and {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}).\nShow these exact output lines:\n{{out:mean x: 6.5\\nmean y: 62.5\\nmean point: (6.5, 62.5)}}",
    "expected": "mean x: 6.5\nmean y: 62.5\nmean point: (6.5, 62.5)",
    "hint": "The mean x is 6.5 and the mean y is 62.5. The mean point is (6.5, 62.5).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*peaks = \[)(?=[^]*def mean_point\(peaks\):)(?=[^]*mean_x, mean_y = mean_point\(peaks\))(?=[^]*print\("mean x:", mean_x\))(?=[^]*print\("mean y:", mean_y\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))/,
      "message": "Compute and print the mean point of the twelve project peaks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project: slope loop",
    "ref": {
      "title": "project: slope loop",
      "text": "Fit the slope of the project line with the proper loop. For each of the twelve rows, take dx and dy from the mean point.",
      "code": "for x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nprint(\"slope:\", sum_xy / sum_xx)",
      "line": "Fit the slope of the project line with the proper loop"
    },
    "lesson": {
      "lead": "Fit the slope of the project line with the proper loop. For each of the twelve rows, take dx and dy from the mean point. Add dx*dy to one total and dx**2 to the other. The slope is the first total over the second.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Set sum_xy = 0.0 and sum_xx = 0.0.",
        "Loop over rows, compute dx = x - mean_x and dy = y - mean_y, and update sum_xy and sum_xx.",
        "Print sum dx*dy, sum dx^2 and slope."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nsum_xy = 0.0\nsum_xx = 0.0\nfor x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nprint(\"sum dx*dy:\", sum_xy)\nprint(\"sum dx^2:\", sum_xx)\nprint(\"slope:\", sum_xy / sum_xx)",
      "tip": "The sum of dx*dy is 858.0 and the sum of dx^2 is 143.0. The slope is 858.0 / 143.0 = 6.0. All twelve rows took part in the totals.",
      "output": "sum dx*dy: 858.0\nsum dx^2: 143.0\nslope: 6.0\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:sum_xy}} = {{n:0.0}} and {{v:sum_xx}} = {{n:0.0}}. Loop over rows, compute dx = x - {{v:mean_x}} and dy = y - {{v:mean_y}}, and update {{v:sum_xy}} += dx * dy and {{v:sum_xx}} += dx ** {{n:2}}. Print {{s:\"sum dx*dy:\"}}, {{v:sum_xy}}; {{s:\"sum dx^2:\"}}, {{v:sum_xx}}; and {{s:\"slope:\"}}, {{v:sum_xy}} / {{v:sum_xx}}.\nShow these exact output lines:\n{{out:sum dx*dy: 715.0\\nsum dx^2: 143.0\\nslope: 5.0}}",
    "expected": "sum dx*dy: 715.0\nsum dx^2: 143.0\nslope: 5.0",
    "hint": "The sum of dx*dy is 715.0 and the sum of dx^2 is 143.0. The slope is 715.0 / 143.0 = 5.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*def mean_point\(rows\):)(?=[^]*mean_x, mean_y = mean_point\(rows\))(?=[^]*sum_xy = 0\.0)(?=[^]*sum_xx = 0\.0)(?=[^]*for x, y in rows:)(?=[^]*dx = x - mean_x)(?=[^]*dy = y - mean_y)(?=[^]*sum_xy \+= dx \* dy)(?=[^]*sum_xx \+= dx \*\* 2)(?=[^]*print\("sum dx\*dy:", sum_xy\))(?=[^]*print\("sum dx\^2:", sum_xx\))(?=[^]*print\("slope:", sum_xy \/ sum_xx\))/,
      "message": "Fit the project slope with the proper loop and print the totals and slope.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project: intercept, line dict",
    "ref": {
      "title": "project: intercept, line dict",
      "text": "Get the project intercept from the mean point and the slope: intercept = mean_y - slope * mean_x. Then keep the finished line in a small dict with kind, slope, intercept and trained_on.",
      "code": "intercept = mean_y - slope * mean_x\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}\nprint(\"intercept:\", intercept)\nprint(\"line:\", line)",
      "line": "Get the project intercept from the mean point and the slope: intercept = mean_y - slope * mean_x"
    },
    "lesson": {
      "lead": "Get the project intercept from the mean point and the slope: intercept = mean_y - slope * mean_x. Then keep the finished line in a small dict with kind, slope, intercept and trained_on. Print the intercept, the line dict, and the value of the line at the mean x.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Set slope = 5.0 and intercept = mean_y - slope * mean_x.",
        "Build the line dict with kind, slope, intercept and trained_on.",
        "Print intercept, line, and slope * mean_x + intercept."
      ],
      "code": "main_spots = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(main_spots):\n    mean_x = sum(x for x, y in main_spots) / len(main_spots)\n    mean_y = sum(y for x, y in main_spots) / len(main_spots)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(main_spots)\nslope = 6.0\nintercept = mean_y - slope * mean_x\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(main_spots)}\nprint(\"intercept:\", intercept)\nprint(\"line:\", line)\nprint(\"line at mean x:\", slope * mean_x + intercept)",
      "tip": "The intercept is 79.0 - 6.0 * 6.5 = 40.0. The line dict holds kind line, slope 6.0, intercept 40.0 and trained_on 12. At mean x 6.5 the line gives 79.0, the mean y.",
      "output": "intercept: 40.0\nline: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nline at mean x: 79.0\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Set {{v:slope}} = {{n:5.0}} and {{v:intercept}} = {{v:mean_y}} - slope * {{v:mean_x}}. Build {{v:ridges}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: slope, {{s:\"intercept\"}}: intercept, {{s:\"trained_on\"}}: {{fn:len}}({{v:hills}})}. Print {{s:\"intercept:\"}}, {{v:intercept}}; {{s:\"line:\"}}, {{v:ridges}}; and {{s:\"line at mean x:\"}}, {{v:slope}} * {{v:mean_x}} + {{v:intercept}}.\nShow these exact output lines:\n{{out:intercept: 30.0\\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nline at mean x: 62.5}}",
    "expected": "intercept: 30.0\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nline at mean x: 62.5",
    "hint": "The intercept is 62.5 - 5.0 * 6.5 = 30.0. The line dict holds slope 5.0, intercept 30.0 and trained_on 12. At mean x 6.5 the line gives 62.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*hills = \[)(?=[^]*def mean_point\(hills\):)(?=[^]*mean_x, mean_y = mean_point\(hills\))(?=[^]*slope = 5\.0)(?=[^]*intercept = mean_y - slope \* mean_x)(?=[^]*ridges = \{"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len\(hills\)\})(?=[^]*print\("intercept:", intercept\))(?=[^]*print\("line:", ridges\))(?=[^]*print\("line at mean x:", slope \* mean_x \+ intercept\))/,
      "message": "Compute the project intercept from the mean point, store the line in a dict and print it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project: balance check",
    "ref": {
      "title": "project: balance check",
      "text": "Check the project line against the mean point and the residuals. The line at mean x should equal mean y, so the check prints True.",
      "code": "res = residuals(rows, 6.0, 40.0)\nprint(\"line at mean x:\", 6.0 * mean_x + 40.0)\nprint(\"passes through mean point:\", 6.0 * mean_x + 40.0 == mean_y)\nprint(\"mean residual:\", round(sum(res) / len(res), 2))",
      "line": "Check the project line against the mean point and the residuals"
    },
    "lesson": {
      "lead": "Check the project line against the mean point and the residuals. The line at mean x should equal mean y, so the check prints True. The residuals should sum to zero, so their mean is 0.0. This is the same balance you saw on the eight-pair set, now on twelve rows.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Define residuals(rows, slope, intercept).",
        "Set res = residuals(rows, 5.0, 30.0).",
        "Print the mean point, line at mean x, whether it passes through the mean point, residuals, and mean residual rounded to two decimals."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\ndef residuals(rows, slope, intercept):\n    out = []\n    for x, y in rows:\n        out.append(y - (slope * x + intercept))\n    return out\nmean_x, mean_y = mean_point(rows)\nres = residuals(rows, 6.0, 40.0)\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line at mean x:\", 6.0 * mean_x + 40.0)\nprint(\"passes through mean point:\", 6.0 * mean_x + 40.0 == mean_y)\nprint(\"residuals:\", res)\nprint(\"mean residual:\", round(sum(res) / len(res), 2))",
      "tip": "The mean point is (6.5, 79.0). The line at mean x is 79.0, so the check prints True. The residuals are 3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0 and 3.0. Their mean is 0.0.",
      "output": "mean point: (6.5, 79.0)\nline at mean x: 79.0\npasses through mean point: True\nresiduals: [3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0, 3.0]\nmean residual: 0.0\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Define {{fn:residuals}} with parameters dunes, {{v:slope}}, {{v:intercept}}. Set res = {{fn:residuals}}({{v:dunes}}, {{n:5.0}}, {{n:30.0}}). Print {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); {{s:\"line at mean x:\"}}, {{n:5.0}} * {{v:mean_x}} + {{n:30.0}}; {{s:\"passes through mean point:\"}}, {{n:5.0}} * {{v:mean_x}} + {{n:30.0}} == {{v:mean_y}}; {{s:\"residuals:\"}}, res; and {{s:\"mean residual:\"}}, {{fn:round}}({{fn:sum}}(res) / {{fn:len}}(res), {{n:2}}).\nShow these exact output lines:\n{{out:mean point: (6.5, 62.5)\\nline at mean x: 62.5\\npasses through mean point: true\\nresiduals: [3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0, 3.0]\\nmean residual: 0.0}}",
    "expected": "mean point: (6.5, 62.5)\nline at mean x: 62.5\npasses through mean point: true\nresiduals: [3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0, 3.0]\nmean residual: 0.0",
    "hint": "The mean point is (6.5, 62.5). The line at mean x is 62.5, so the check prints True. The residuals are 3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0 and 3.0. Their mean is 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*dunes = \[)(?=[^]*def mean_point\(dunes\):)(?=[^]*def residuals\(dunes, slope, intercept\):)(?=[^]*mean_x, mean_y = mean_point\(dunes\))(?=[^]*res = residuals\(dunes, 5\.0, 30\.0\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("line at mean x:", 5\.0 \* mean_x \+ 30\.0\))(?=[^]*print\("passes through mean point:", 5\.0 \* mean_x \+ 30\.0 == mean_y\))(?=[^]*print\("residuals:", res\))(?=[^]*print\("mean residual:", round\(sum\(res\) \/ len\(res\), 2\)\))/,
      "message": "Check that the project line passes through the mean point and that the residuals balance at zero.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "fitted line beats a guess",
    "intro": "No new words. Fit fresh rows and compare the fit with a rough guess line.",
    "task": "Use eight fresh rows: ({{n:1}}, {{n:8}}); ({{n:2}}, {{n:8}}); ({{n:3}}, {{n:14}}); ({{n:4}}, {{n:16}}); ({{n:5}}, {{n:19}}); ({{n:6}}, {{n:23}}); ({{n:7}}, {{n:23}}); ({{n:8}}, {{n:29}}). Define {{fn:mean_point}}(rows), {{fn:predict_line}}(line, x) and {{fn:squared_error}}(rows, slope, intercept). Fit the line with a slope loop and the mean point. Build line = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}; print it after {{s:\"line:\"}}. Score the fitted line and a guess line with slope {{n:2.0}} and intercept {{n:5.0}}; print {{s:\"fitted error:\"}} and {{s:\"guess error:\"}}. Print {{s:\"lower score: fitted\"}} when fitted < guess, else {{s:\"lower score: guess\"}}. Print predictions at x={{n:9}} and x={{n:10}} after {{s:\"prediction x=9:\"}} and {{s:\"prediction x=10:\"}}. Show exactly: {{out:line: {'kind': 'line', 'slope': 3.0, 'intercept': 4.0, 'trained_on': 8}\\nfitted error: 12.0\\nguess error: 152.0\\nlower score: fitted\\nprediction x=9: 31.0\\nprediction x=10: 34.0}}.",
    "expected": "line: {'kind': 'line', 'slope': 3.0, 'intercept': 4.0, 'trained_on': 8}\nfitted error: 12.0\nguess error: 152.0\nlower score: fitted\nprediction x=9: 31.0\nprediction x=10: 34.0",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_point\s*\()(?=[\s\S]*def\s+predict_line\s*\()(?=[\s\S]*def\s+squared_error\s*\()(?=[\s\S]*trained_on)(?=[\s\S]*print\s*\()/,
      "message": "Define the three helpers, fit with a loop, score both lines and print the predictions."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: score two lines",
    "ref": {
      "title": "project: score two lines",
      "text": "Score two candidate lines on the twelve project rows. The guess line has slope 5 and intercept 35.",
      "code": "guess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nprint(\"guess squared error:\", guess)\nprint(\"fitted squared error:\", fitted)",
      "line": "Score two candidate lines on the twelve project rows"
    },
    "lesson": {
      "lead": "Score two candidate lines on the twelve project rows. The guess line has slope 5 and intercept 35. The fitted line has slope 6.0 and intercept 40.0. Use the squared error loop on each line and print both totals and both mean squared errors.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Define squared_error(rows, slope, intercept).",
        "Set guess = squared_error(rows, 4, 25) and fitted = squared_error(rows, 5.0, 30.0).",
        "Print both squared errors and both mean squared errors rounded to two decimals."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef squared_error(rows, slope, intercept):\n    main_plots = 0.0\n    for main_lots, main_fields in rows:\n        pred = slope * main_lots + intercept\n        gap = main_fields - pred\n        main_plots += gap ** 2\n    return main_plots\nguess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nprint(\"guess squared error:\", guess)\nprint(\"fitted squared error:\", fitted)\nprint(\"guess mean squared error:\", round(guess / len(rows), 2))\nprint(\"fitted mean squared error:\", round(fitted / len(rows), 2))",
      "tip": "The guess line scores 1786.0 and the fitted line scores 56.0. Their mean squared errors are 148.83 and 4.67. The fitted line is much better on these twelve rows.",
      "output": "guess squared error: 1786.0\nfitted squared error: 56.0\nguess mean squared error: 148.83\nfitted mean squared error: 4.67\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Define {{fn:squared_error}} with parameters waves, {{v:slope}}, {{v:intercept}}. Set {{v:guess}} = {{fn:squared_error}}({{v:waves}}, {{n:4}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:waves}}, {{n:5.0}}, {{n:30.0}}). Print {{s:\"guess squared error:\"}}, {{v:guess}}; {{s:\"fitted squared error:\"}}, {{v:fitted}}; {{s:\"guess mean squared error:\"}}, {{fn:round}}({{v:guess}} / {{fn:len}}({{v:waves}}), {{n:2}}); and {{s:\"fitted mean squared error:\"}}, {{fn:round}}({{v:fitted}} / {{fn:len}}({{v:waves}}), {{n:2}}).\nShow these exact output lines:\n{{out:guess squared error: 1786.0\\nfitted squared error: 56.0\\nguess mean squared error: 148.83\\nfitted mean squared error: 4.67}}",
    "expected": "guess squared error: 1786.0\nfitted squared error: 56.0\nguess mean squared error: 148.83\nfitted mean squared error: 4.67",
    "hint": "The guess line scores 1786.0 and the fitted line scores 56.0. Their mean squared errors are 148.83 and 4.67.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*waves = \[)(?=[^]*def squared_error\(waves, slope, intercept\):)(?=[^]*guess = squared_error\(waves, 4, 25\))(?=[^]*fitted = squared_error\(waves, 5\.0, 30\.0\))(?=[^]*print\("guess squared error:", guess\))(?=[^]*print\("fitted squared error:", fitted\))(?=[^]*print\("guess mean squared error:", round\(guess \/ len\(waves\), 2\)\))(?=[^]*print\("fitted mean squared error:", round\(fitted \/ len\(waves\), 2\)\))/,
      "message": "Score the guess line and the fitted line on the twelve project waves and print both errors.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: keep the better line",
    "ref": {
      "title": "project: keep the better line",
      "text": "Compare the two project scores and keep the line with the lower squared error. Store the kept line in a small dict with kind, slope, intercept and trained_on.",
      "code": "if fitted < guess:\n    line = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\n    print(\"better line: slope 6.0 intercept 40.0\")\nprint(\"line:\", line)",
      "line": "Compare the two project scores and keep the line with the lower squared error"
    },
    "lesson": {
      "lead": "Compare the two project scores and keep the line with the lower squared error. Store the kept line in a small dict with kind, slope, intercept and trained_on. Print the better line, the dict and the check that the lower score was kept.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Define squared_error(rows, slope, intercept).",
        "Score the guess line 4, 25 and the fitted line 5.0, 30.0.",
        "If fitted < guess, build the line dict and print the better line. Print the line and the lower-score check."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef squared_error(rows, slope, intercept):\n    main_farms = 0.0\n    for main_houses, main_flats in rows:\n        pred = slope * main_houses + intercept\n        gap = main_flats - pred\n        main_farms += gap ** 2\n    return main_farms\nguess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nif fitted < guess:\n    line = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\n    print(\"better line: slope 6.0 intercept 40.0\")\nelse:\n    line = {\"kind\": \"line\", \"slope\": 5, \"intercept\": 35, \"trained_on\": len(rows)}\n    print(\"better line: slope 5 intercept 35\")\nprint(\"line:\", line)\nprint(\"kept lower score:\", fitted < guess)",
      "tip": "The fitted line has the lower score, so the project keeps it. The line dict holds kind line, slope 6.0, intercept 40.0 and trained_on 12. The lower-score check prints True.",
      "output": "better line: slope 6.0 intercept 40.0\nline: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nkept lower score: True\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Define {{fn:squared_error}} with parameters benches, {{v:slope}}, {{v:intercept}}. Set {{v:guess}} = {{fn:squared_error}}({{v:benches}}, {{n:4}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:benches}}, {{n:5.0}}, {{n:30.0}}). If fitted < guess, set {{v:my_dots}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:benches}})} and print {{s:\"better line: slope 5.0 intercept 30.0\"}}; else set my_dots with slope {{n:4}} and intercept {{n:25}} and print {{s:\"better line: slope 4 intercept 25\"}}. Print {{s:\"line:\"}}, {{v:my_dots}} and {{s:\"kept lower score:\"}}, {{v:fitted}} < {{v:guess}}.\nShow these exact output lines:\n{{out:better line: slope 5.0 intercept 30.0\\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nkept lower score: true}}",
    "expected": "better line: slope 5.0 intercept 30.0\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nkept lower score: true",
    "hint": "The fitted my_dots has the lower score, so the project keeps it. The line dict holds slope 5.0, intercept 30.0 and trained_on 12. The lower-score check prints True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*benches = \[)(?=[^]*def squared_error\(benches, slope, intercept\):)(?=[^]*guess = squared_error\(benches, 4, 25\))(?=[^]*fitted = squared_error\(benches, 5\.0, 30\.0\))(?=[^]*if fitted < guess:)(?=[^]*my_dots = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(benches\)\})(?=[^]*print\("better line: slope 5\.0 intercept 30\.0"\))(?=[^]*print\("line:", my_dots\))(?=[^]*print\("kept lower score:", fitted < guess\))/,
      "message": "Compare the two project scores, keep the lower-scoring my_dots in a dict and print it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: three predictions",
    "ref": {
      "title": "project: three predictions",
      "text": "Use the kept project line to predict three new x values: 7.5, 9.5 and 10.5. All three sit inside the training range 1 to 12. Print the new x values and the list of predictions.",
      "code": "new_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(line, x) for x in new_xs]\nprint(\"new x values:\", new_xs)\nprint(\"predictions:\", preds)",
      "line": "Use the kept project line to predict three new x values: 7.5, 9.5 and 10.5"
    },
    "lesson": {
      "lead": "Use the kept project line to predict three new x values: 7.5, 9.5 and 10.5. All three sit inside the training range 1 to 12. Print the new x values and the list of predictions.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Build the line dict with slope 5.0, intercept 30.0 and trained_on len(rows).",
        "Define predict_line(line, x). Set new_xs = [7.5, 9.5, 10.5] and compute preds.",
        "Print the new x values and the predictions."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nnew_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(line, x) for x in new_xs]\nprint(\"new x values:\", new_xs)\nprint(\"predictions:\", preds)",
      "tip": "The new x values are 7.5, 9.5 and 10.5. The line gives 85.0, 97.0 and 103.0. All three are inside the training range 1 to 12.",
      "output": "new x values: [7.5, 9.5, 10.5]\npredictions: [85.0, 97.0, 103.0]\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Build {{v:my_marks}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_spots}})}. Define {{fn:predict_line}} with parameters my_marks, {{v:x}}. Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}] and {{v:preds}} = [{{fn:predict_line}}({{v:my_marks}}, {{v:x}}) for {{v:x}} in {{v:new_xs}}]. Print {{s:\"new x values:\"}}, {{v:new_xs}} and {{s:\"predictions:\"}}, {{v:preds}}.\nShow these exact output lines:\n{{out:new x values: [7.5, 9.5, 10.5]\\npredictions: [67.5, 77.5, 82.5]}}",
    "expected": "new x values: [7.5, 9.5, 10.5]\npredictions: [67.5, 77.5, 82.5]",
    "hint": "The new x values are 7.5, 9.5 and 10.5. The line gives 67.5, 77.5 and 82.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_spots = \[)(?=[^]*def predict_line\(my_marks, x\):)(?=[^]*my_marks = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_spots\)\})(?=[^]*new_xs = \[7\.5, 9\.5, 10\.5\])(?=[^]*preds = \[predict_line\(my_marks, x\) for x in new_xs\])(?=[^]*print\("new x values:", new_xs\))(?=[^]*print\("predictions:", preds\))/,
      "message": "Predict three new x values inside the training range with the kept project my_marks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: three aligned rows",
    "ref": {
      "title": "project: three aligned rows",
      "text": "Show the three project predictions in an aligned table. Print the header x and pred, then one row for each new x.",
      "code": "print(\"x\".ljust(6) + \"pred\".rjust(8))\nfor i, x in enumerate(new_xs):\n    if i < 3:\n        print(str(x).ljust(6) + str(round(predict_line(line, x), 2)).rjust(8))",
      "line": "Show the three project predictions in an aligned table"
    },
    "lesson": {
      "lead": "Show the three project predictions in an aligned table. Print the header x and pred, then one row for each new x. The columns line up so the numbers are easy to compare. Only the first three rows are shown.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Build the line dict with slope 5.0, intercept 30.0 and trained_on len(rows), and define predict_line(line, x).",
        "Set new_xs = [7.5, 9.5, 10.5]. Print the aligned header x and pred.",
        "Loop with enumerate, print the first three aligned rows, then print rows shown: 3."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nnew_xs = [7.5, 9.5, 10.5]\nprint(\"x\".ljust(6) + \"pred\".rjust(8))\nfor i, x in enumerate(new_xs):\n    if i < 3:\n        print(str(x).ljust(6) + str(round(predict_line(line, x), 2)).rjust(8))\nprint(\"rows shown:\", 3)",
      "tip": "The header is x and pred. The three aligned rows show 7.5 with 85.0, 9.5 with 97.0, and 10.5 with 103.0. The columns line up and the report shows three rows.",
      "output": "x         pred\n7.5       85.0\n9.5       97.0\n10.5     103.0\nrows shown: 3\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Build {{v:my_piers}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_plots}})}. Define {{fn:predict_line}} with parameters my_piers, {{v:my_lots}}. Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}]. Print {{s:\"x\"}}.{{fn:ljust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:8}}). Loop with enumerate over {{v:new_xs}}, and if i < {{n:3}} print: {{fn:str}}({{v:my_lots}}).{{fn:ljust}}({{n:6}}) + {{fn:str}}({{fn:round}}({{fn:predict_line}}({{v:my_piers}}, {{v:my_lots}}), {{n:2}})).{{fn:rjust}}({{n:8}}). Print {{s:\"rows shown:\"}}, {{n:3}}.\nShow these exact output lines:\n{{out:x pred\\n7.5 67.5\\n9.5 77.5\\n10.5 82.5\\nrows shown: 3}}",
    "expected": "x pred\n7.5 67.5\n9.5 77.5\n10.5 82.5\nrows shown: 3",
    "hint": "The three aligned my_plots show 7.5 with 67.5, 9.5 with 77.5, and 10.5 with 82.5. The report shows three rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_plots = \[)(?=[^]*def predict_line\(my_piers, my_lots\):)(?=[^]*my_piers = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_plots\)\})(?=[^]*new_xs = \[7\.5, 9\.5, 10\.5\])(?=[^]*print\("x"\.ljust\(6\) \+ "pred"\.rjust\(8\)\))(?=[^]*for i, my_lots in enumerate\(new_xs\):)(?=[^]*if i < 3:)(?=[^]*print\(str\(my_lots\)\.ljust\(6\) \+ str\(round\(predict_line\(my_piers, my_lots\), 2\)\)\.rjust\(8\)\))(?=[^]*print\("rows shown:", 3\))/,
      "message": "Print the three project predictions as aligned my_plots under an my_lots and pred header.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: compact report",
    "ref": {
      "title": "project: compact report",
      "text": "Put the project results into one compact report. Print the row count, the mean point, the line dict, the two squared errors, the predictions, the mean residual and the mean-point check.",
      "code": "print(\"rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", line)\nprint(\"squared error:\", fitted, \"guess:\", guess)\nprint(\"predictions:\", preds)",
      "line": "Put the project results into one compact report"
    },
    "lesson": {
      "lead": "Put the project results into one compact report. Print the row count, the mean point, the line dict, the two squared errors, the predictions, the mean residual and the mean-point check. Each line has one clear label so the report is easy to read.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Build the line dict and define predict_line, squared_error and residuals.",
        "Score the guess line 4, 25 and the fitted line 5.0, 30.0. Compute preds for new_xs.",
        "Print rows, mean point, line, squared error and guess, predictions, mean residual and the mean-point check."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(main_rooms for main_rooms, main_floors in rows) / len(rows)\n    mean_y = sum(main_floors for main_rooms, main_floors in rows) / len(rows)\n    return mean_x, mean_y\ndef predict_line(line, main_rooms):\n    return line[\"slope\"] * main_rooms + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    main_sheds = 0.0\n    for main_rooms, main_floors in rows:\n        pred = slope * main_rooms + intercept\n        gap = main_floors - pred\n        main_sheds += gap ** 2\n    return main_sheds\ndef residuals(rows, slope, intercept):\n    out = []\n    for main_rooms, main_floors in rows:\n        out.append(main_floors - (slope * main_rooms + intercept))\n    return out\nmean_x, mean_y = mean_point(rows)\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nguess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nnew_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(line, main_rooms) for main_rooms in new_xs]\nprint(\"rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", line)\nprint(\"squared error:\", fitted, \"guess:\", guess)\nprint(\"predictions:\", preds)\nprint(\"mean residual:\", round(sum(residuals(rows, 6.0, 40.0)) / len(rows), 2))\nprint(\"passes through mean point:\", predict_line(line, mean_x) == mean_y)",
      "tip": "The report shows 12 rows, mean point (6.5, 79.0), the line dict with slope 6.0 and intercept 40.0, fitted error 56.0 against guess 1786.0, predictions 85.0, 97.0 and 103.0, mean residual 0.0, and the mean-point check True.",
      "output": "rows: 12\nmean point: (6.5, 79.0)\nline: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nsquared error: 56.0 guess: 1786.0\npredictions: [85.0, 97.0, 103.0]\nmean residual: 0.0\npasses through mean point: True\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Build {{v:my_fields}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_farms}})}. Define {{fn:predict_line}} with parameters my_fields, {{v:my_houses}}, {{fn:squared_error}} with parameters my_farms, {{v:slope}}, {{v:intercept}} and {{fn:residuals}} with parameters my_farms, {{v:slope}}, {{v:intercept}}. Set {{v:guess}} = {{fn:squared_error}}({{v:my_farms}}, {{n:4}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:my_farms}}, {{n:5.0}}, {{n:30.0}}). Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}] and {{v:preds}} = [{{fn:predict_line}}({{v:my_fields}}, {{v:my_houses}}) for {{v:my_houses}} in {{v:new_xs}}]. Print {{s:\"rows:\"}}, {{fn:len}}({{v:my_farms}}); {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); {{s:\"line:\"}}, {{v:my_fields}}; {{s:\"squared error:\"}}, {{v:fitted}}, {{s:\"guess:\"}}, {{v:guess}}; {{s:\"predictions:\"}}, {{v:preds}}; {{s:\"mean residual:\"}}, {{fn:round}}({{fn:sum}}({{fn:residuals}}({{v:my_farms}}, {{n:5.0}}, {{n:30.0}})) / {{fn:len}}({{v:my_farms}}), {{n:2}}); and {{s:\"passes through mean point:\"}}, {{fn:predict_line}}({{v:my_fields}}, {{v:mean_x}}) == {{v:mean_y}}.\nShow these exact output lines:\n{{out:rows: 12\\nmean point: (6.5, 62.5)\\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nsquared error: 56.0 guess: 1786.0\\npredictions: [67.5, 77.5, 82.5]\\nmean residual: 0.0\\npasses through mean point: true}}",
    "expected": "rows: 12\nmean point: (6.5, 62.5)\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nsquared error: 56.0 guess: 1786.0\npredictions: [67.5, 77.5, 82.5]\nmean residual: 0.0\npasses through mean point: true",
    "hint": "The report shows 12 my_farms, mean point (6.5, 62.5), the line dict with slope 5.0 and intercept 30.0, fitted error 56.0 against guess 1786.0, predictions 67.5, 77.5 and 82.5, mean residual 0.0, and the mean-point check True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_farms = \[)(?=[^]*def mean_point\(my_farms\):)(?=[^]*def predict_line\(my_fields, my_houses\):)(?=[^]*def squared_error\(my_farms, slope, intercept\):)(?=[^]*def residuals\(my_farms, slope, intercept\):)(?=[^]*my_fields = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_farms\)\})(?=[^]*print\("rows:", len\(my_farms\)\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("line:", my_fields\))(?=[^]*print\("squared error:", fitted, "guess:", guess\))(?=[^]*print\("predictions:", preds\))(?=[^]*print\("mean residual:", round\(sum\(residuals\(my_farms, 5\.0, 30\.0\)\) \/ len\(my_farms\), 2\)\))(?=[^]*print\("passes through mean point:", predict_line\(my_fields, mean_x\) == mean_y\))/,
      "message": "Print one compact project report with the mean point, my_fields, errors, predictions and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "rival line on ten rows",
    "intro": "No new words. Fit fresh ten-row data, score a rival line and review three rows.",
    "task": "Use ten fresh pairs: (1, 6); (2, 6); (3, 10); (4, 10); (5, 9); (6, 19); (7, 18); (8, 18); (9, 22); (10, 22). Define {{fn:mean_point}}(rows), {{fn:predict_line}}(line, x), {{fn:squared_error}}(rows, slope, intercept) and {{fn:residuals}}(rows, slope, intercept). Fit the line with the mean point and a slope loop; build line = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}. Score line and a rival line with slope 1.5 and intercept 7.0. Print the mean point, line, both errors, the winner line and the mean residual rounded to 2 places. For x = 3, 6, 9 print lines like row 3: y 10 pred 9.0 with rounded predictions; print the rounded prediction at 15 and a caution that 15 is outside 1 to 10. Show exactly: {{out:mean point: (5.5, 14.0)\\nline: {'kind': 'line', 'slope': 2.0, 'intercept': 3.0, 'trained_on': 10}\\nfitted error: 40.0\\nrival error: 76.25\\nkept: fitted\\nmean residual: 0.0\\nrow 3: y 10 pred 9.0\\nrow 6: y 19 pred 15.0\\nrow 9: y 22 pred 21.0\\nprediction at 15: 33.0\\ncaution: 15 is outside 1 to 10}}.",
    "expected": "mean point: (5.5, 14.0)\nline: {'kind': 'line', 'slope': 2.0, 'intercept': 3.0, 'trained_on': 10}\nfitted error: 40.0\nrival error: 76.25\nkept: fitted\nmean residual: 0.0\nrow 3: y 10 pred 9.0\nrow 6: y 19 pred 15.0\nrow 9: y 22 pred 21.0\nprediction at 15: 33.0\ncaution: 15 is outside 1 to 10",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_point\s*\()(?=[\s\S]*def\s+predict_line\s*\()(?=[\s\S]*def\s+squared_error\s*\()(?=[\s\S]*def\s+residuals\s*\()(?=[\s\S]*trained_on)(?=[\s\S]*rival)(?=[\s\S]*print\s*\()/,
      "message": "Use the four helpers, compare the fitted line with a rival score, and print the review rows and caution."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "full project report",
    "ref": {
      "title": "full project report",
      "text": "Print the full project report on one screen.",
      "code": "print(\"rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", line)\nprint(\"guess squared error:\", guess)\nprint(\"fitted squared error:\", fitted)",
      "line": "Print the full project report on one screen"
    },
    "lesson": {
      "lead": "Print the full project report on one screen. Include the row count, the mean point, the line dict, both squared errors, the better line, the three predictions, the mean residual and the mean-point check. This is the whole hand-fit workflow in one place.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Build the line dict and define predict_line, squared_error and residuals.",
        "Score the guess line 4, 25 and the fitted line 5.0, 30.0. Compute preds for new_xs.",
        "Print the full report: rows, mean point, line, both errors, better line, predictions, mean residual and mean-point check."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(main_barns for main_barns, main_garages in rows) / len(rows)\n    mean_y = sum(main_garages for main_barns, main_garages in rows) / len(rows)\n    return mean_x, mean_y\ndef predict_line(line, main_barns):\n    return line[\"slope\"] * main_barns + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    main_gardens = 0.0\n    for main_barns, main_garages in rows:\n        pred = slope * main_barns + intercept\n        gap = main_garages - pred\n        main_gardens += gap ** 2\n    return main_gardens\ndef residuals(rows, slope, intercept):\n    out = []\n    for main_barns, main_garages in rows:\n        out.append(main_garages - (slope * main_barns + intercept))\n    return out\nmean_x, mean_y = mean_point(rows)\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nguess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nnew_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(line, main_barns) for main_barns in new_xs]\nprint(\"rows:\", len(rows))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", line)\nprint(\"guess squared error:\", guess)\nprint(\"fitted squared error:\", fitted)\nprint(\"better line: slope 6.0 intercept 40.0\")\nprint(\"predictions:\", preds)\nprint(\"mean residual:\", round(sum(residuals(rows, 6.0, 40.0)) / len(rows), 2))\nprint(\"passes through mean point:\", predict_line(line, mean_x) == mean_y)",
      "tip": "The report shows 12 rows, mean point (6.5, 79.0), the line dict, guess error 1786.0, fitted error 56.0, the better line, predictions 85.0, 97.0 and 103.0, mean residual 0.0 and the mean-point check True.",
      "output": "rows: 12\nmean point: (6.5, 79.0)\nline: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nguess squared error: 1786.0\nfitted squared error: 56.0\nbetter line: slope 6.0 intercept 40.0\npredictions: [85.0, 97.0, 103.0]\nmean residual: 0.0\npasses through mean point: True\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Build {{v:my_flats}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_rooms}})}. Define {{fn:predict_line}}, {{fn:squared_error}} and {{fn:residuals}}. Set {{v:guess}} = {{fn:squared_error}}({{v:my_rooms}}, {{n:4}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:my_rooms}}, {{n:5.0}}, {{n:30.0}}). Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}] and {{v:preds}} = [{{fn:predict_line}}({{v:my_flats}}, {{v:my_floors}}) for {{v:my_floors}} in {{v:new_xs}}]. Print {{s:\"rows:\"}}, {{fn:len}}({{v:my_rooms}}); {{s:\"mean point:\"}}, ({{v:mean_x}}, {{v:mean_y}}); {{s:\"line:\"}}, {{v:my_flats}}; {{s:\"guess squared error:\"}}, {{v:guess}}; {{s:\"fitted squared error:\"}}, {{v:fitted}}; {{s:\"better line: slope 5.0 intercept 30.0\"}}; {{s:\"predictions:\"}}, {{v:preds}}; {{s:\"mean residual:\"}}, {{fn:round}}({{fn:sum}}({{fn:residuals}}({{v:my_rooms}}, {{n:5.0}}, {{n:30.0}})) / {{fn:len}}({{v:my_rooms}}), {{n:2}}); and {{s:\"passes through mean point:\"}}, {{fn:predict_line}}({{v:my_flats}}, {{v:mean_x}}) == {{v:mean_y}}.\nShow these exact output lines:\n{{out:rows: 12\\nmean point: (6.5, 62.5)\\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nguess squared error: 1786.0\\nfitted squared error: 56.0\\nbetter line: slope 5.0 intercept 30.0\\npredictions: [67.5, 77.5, 82.5]\\nmean residual: 0.0\\npasses through mean point: true}}",
    "expected": "rows: 12\nmean point: (6.5, 62.5)\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nguess squared error: 1786.0\nfitted squared error: 56.0\nbetter line: slope 5.0 intercept 30.0\npredictions: [67.5, 77.5, 82.5]\nmean residual: 0.0\npasses through mean point: true",
    "hint": "The report shows 12 my_rooms, mean point (6.5, 62.5), the line dict, guess error 1786.0, fitted error 56.0, the better my_flats, predictions 67.5, 77.5 and 82.5, mean residual 0.0 and the mean-point check True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_rooms = \[)(?=[^]*def mean_point\(my_rooms\):)(?=[^]*def predict_line\(my_flats, my_floors\):)(?=[^]*def squared_error\(my_rooms, slope, intercept\):)(?=[^]*def residuals\(my_rooms, slope, intercept\):)(?=[^]*my_flats = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_rooms\)\})(?=[^]*print\("rows:", len\(my_rooms\)\))(?=[^]*print\("mean point:", \(mean_x, mean_y\)\))(?=[^]*print\("line:", my_flats\))(?=[^]*print\("guess squared error:", guess\))(?=[^]*print\("fitted squared error:", fitted\))(?=[^]*print\("better line: slope 5\.0 intercept 30\.0"\))(?=[^]*print\("predictions:", preds\))(?=[^]*print\("mean residual:", round\(sum\(residuals\(my_rooms, 5\.0, 30\.0\)\) \/ len\(my_rooms\), 2\)\))(?=[^]*print\("passes through mean point:", predict_line\(my_flats, mean_x\) == mean_y\))/,
      "message": "Print the full project report with the mean point, my_flats, errors, better my_flats, predictions and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "aligned rows report",
    "ref": {
      "title": "aligned rows report",
      "text": "Print the project line and the three aligned prediction rows together. The header x and pred sits above the rows, and each row lines up under it.",
      "code": "print(\"line:\", line)\nprint(\"x\".ljust(6) + \"pred\".rjust(8))\nfor i, x in enumerate(new_xs):\n    if i < 3:\n        print(str(x).ljust(6) + str(round(predict_line(line, x), 2)).rjust(8))",
      "line": "Print the project line and the three aligned prediction rows together"
    },
    "lesson": {
      "lead": "Print the project line and the three aligned prediction rows together. The header x and pred sits above the rows, and each row lines up under it. This is the compact table to show beside the line dict.",
      "steps": [
        "Use the twelve fixed project pairs.",
        "Build the line dict with slope 5.0, intercept 30.0 and trained_on len(rows), and define predict_line(line, x).",
        "Set new_xs = [7.5, 9.5, 10.5]. Print the line and the aligned header x and pred.",
        "Loop with enumerate, print the first three aligned rows, and print rows shown: 3."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nnew_xs = [7.5, 9.5, 10.5]\nprint(\"line:\", line)\nprint(\"x\".ljust(6) + \"pred\".rjust(8))\nfor i, x in enumerate(new_xs):\n    if i < 3:\n        print(str(x).ljust(6) + str(round(predict_line(line, x), 2)).rjust(8))\nprint(\"rows shown:\", 3)",
      "tip": "The line dict prints first. Then the header x and pred sits above three aligned rows: 7.5 with 85.0, 9.5 with 97.0, and 10.5 with 103.0. The report shows three rows.",
      "output": "line: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nx         pred\n7.5       85.0\n9.5       97.0\n10.5     103.0\nrows shown: 3\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Build {{v:my_sheds}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_barns}})}. Define {{fn:predict_line}} with parameters my_sheds, {{v:x}}. Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}]. Print {{s:\"line:\"}}, {{v:my_sheds}} and {{s:\"x\"}}.{{fn:ljust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:8}}). Loop with enumerate over {{v:new_xs}}, and if i < {{n:3}} print: {{fn:str}}({{v:x}}).{{fn:ljust}}({{n:6}}) + {{fn:str}}({{fn:round}}({{fn:predict_line}}({{v:my_sheds}}, {{v:x}}), {{n:2}})).{{fn:rjust}}({{n:8}}). Print {{s:\"rows shown:\"}}, {{n:3}}.\nShow these exact output lines:\n{{out:line: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nx pred\\n7.5 67.5\\n9.5 77.5\\n10.5 82.5\\nrows shown: 3}}",
    "expected": "line: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nx pred\n7.5 67.5\n9.5 77.5\n10.5 82.5\nrows shown: 3",
    "hint": "The line dict prints first. Then the header x and pred sits above three aligned my_barns: 7.5 with 67.5, 9.5 with 77.5, and 10.5 with 82.5. The report shows three rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_barns = \[)(?=[^]*def predict_line\(my_sheds, x\):)(?=[^]*my_sheds = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_barns\)\})(?=[^]*new_xs = \[7\.5, 9\.5, 10\.5\])(?=[^]*print\("line:", my_sheds\))(?=[^]*print\("x"\.ljust\(6\) \+ "pred"\.rjust\(8\)\))(?=[^]*for i, x in enumerate\(new_xs\):)(?=[^]*if i < 3:)(?=[^]*print\(str\(x\)\.ljust\(6\) \+ str\(round\(predict_line\(my_sheds, x\), 2\)\)\.rjust\(8\)\))(?=[^]*print\("rows shown:", 3\))/,
      "message": "Print the project my_sheds and the three aligned prediction my_barns under an x and pred header.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "final report with checks",
    "ref": {
      "title": "final report with checks",
      "text": "Finish the project with a report that includes the checks. Print the line, the errors, the predictions, the mean residual, the mean-point check, the lower-score check and the all-checks line.",
      "code": "print(\"passes through mean point:\", predict_line(line, mean_x) == mean_y)\nprint(\"better line kept:\", fitted < guess)\nprint(\"all checks ok:\", predict_line(line, mean_x) == mean_y and fitted < guess)",
      "line": "Finish the project with a report that includes the checks"
    },
    "lesson": {
      "lead": "Finish the project with a report that includes the checks. Print the line, the errors, the predictions, the mean residual, the mean-point check, the lower-score check and the all-checks line. Then print the caution about guessing far outside the trained x values.",
      "steps": [
        "Use the twelve fixed project pairs and compute mean_x, mean_y.",
        "Build the line dict and define predict_line, squared_error and residuals.",
        "Score the guess line 4, 25 and the fitted line 5.0, 30.0. Compute preds for new_xs.",
        "Print the report with the checks and the exact caution sentence."
      ],
      "code": "rows = [\n    (1, 49),\n    (2, 50),\n    (3, 59),\n    (4, 63),\n    (5, 72),\n    (6, 73),\n    (7, 79),\n    (8, 90),\n    (9, 93),\n    (10, 101),\n    (11, 104),\n    (12, 115)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, main_lawns in rows) / len(rows)\n    mean_y = sum(main_lawns for x, main_lawns in rows) / len(rows)\n    return mean_x, mean_y\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    main_yards = 0.0\n    for x, main_lawns in rows:\n        pred = slope * x + intercept\n        gap = main_lawns - pred\n        main_yards += gap ** 2\n    return main_yards\ndef residuals(rows, slope, intercept):\n    out = []\n    for x, main_lawns in rows:\n        out.append(main_lawns - (slope * x + intercept))\n    return out\nmean_x, mean_y = mean_point(rows)\nline = {\"kind\": \"line\", \"slope\": 6.0, \"intercept\": 40.0, \"trained_on\": len(rows)}\nguess = squared_error(rows, 5, 35)\nfitted = squared_error(rows, 6.0, 40.0)\nnew_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(line, x) for x in new_xs]\nprint(\"rows:\", len(rows))\nprint(\"line:\", line)\nprint(\"squared error:\", fitted, \"guess:\", guess)\nprint(\"predictions:\", preds)\nprint(\"mean residual:\", round(sum(residuals(rows, 6.0, 40.0)) / len(rows), 2))\nprint(\"passes through mean point:\", predict_line(line, mean_x) == mean_y)\nprint(\"better line kept:\", fitted < guess)\nprint(\"all checks ok:\", predict_line(line, mean_x) == mean_y and fitted < guess and abs(sum(residuals(rows, 6.0, 40.0))) < 1e-9)\nprint(\"a line is only a good guess inside the x values you trained on.\")",
      "tip": "The report shows 12 rows, the line dict, fitted error 56.0 against guess 1786.0, predictions 85.0, 97.0 and 103.0, mean residual 0.0, and True for the mean-point check, the lower-score check and all checks. The caution reminds the reader to keep guesses inside the trained x values.",
      "output": "rows: 12\nline: {'kind': 'line', 'slope': 6.0, 'intercept': 40.0, 'trained_on': 12}\nsquared error: 56.0 guess: 1786.0\npredictions: [85.0, 97.0, 103.0]\nmean residual: 0.0\npasses through mean point: True\nbetter line kept: True\nall checks ok: True\na line is only a good guess inside the x values you trained on.\n"
    },
    "task": "Use these twelve fixed project pairs: ({{n:1}}, {{n:38}}); ({{n:2}}, {{n:38}}); ({{n:3}}, {{n:46}}); ({{n:4}}, {{n:49}}); ({{n:5}}, {{n:57}}); ({{n:6}}, {{n:57}}); ({{n:7}}, {{n:62}}); ({{n:8}}, {{n:72}}); ({{n:9}}, {{n:74}}); ({{n:10}}, {{n:81}}); ({{n:11}}, {{n:83}}); ({{n:12}}, {{n:93}}). Compute {{v:mean_x}}, {{v:mean_y}}. Build {{v:line}} = {{{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:5.0}}, {{s:\"intercept\"}}: {{n:30.0}}, {{s:\"trained_on\"}}: {{fn:len}}({{v:my_garages}})}. Define {{fn:predict_line}}, {{fn:squared_error}} and {{fn:residuals}}. Set {{v:guess}} = {{fn:squared_error}}({{v:my_garages}}, {{n:4}}, {{n:25}}) and {{v:fitted}} = {{fn:squared_error}}({{v:my_garages}}, {{n:5.0}}, {{n:30.0}}). Set {{v:new_xs}} = [{{n:7.5}}, {{n:9.5}}, {{n:10.5}}] and {{v:preds}} = [{{fn:predict_line}}({{v:line}}, {{v:x}}) for {{v:x}} in {{v:new_xs}}]. Print {{s:\"rows:\"}}, {{fn:len}}({{v:my_garages}}); {{s:\"line:\"}}, {{v:line}}; {{s:\"squared error:\"}}, {{v:fitted}}, {{s:\"guess:\"}}, {{v:guess}}; {{s:\"predictions:\"}}, {{v:preds}}; {{s:\"mean residual:\"}}, {{fn:round}}({{fn:sum}}({{fn:residuals}}({{v:my_garages}}, {{n:5.0}}, {{n:30.0}})) / {{fn:len}}({{v:my_garages}}), {{n:2}}); {{s:\"passes through mean point:\"}}, {{fn:predict_line}}({{v:line}}, {{v:mean_x}}) == {{v:mean_y}}; {{s:\"better line kept:\"}}, {{v:fitted}} < guess; {{s:\"all checks ok:\"}}, {{fn:predict_line}}({{v:line}}, {{v:mean_x}}) == {{v:mean_y}} and fitted < guess , {{fn:abs}}({{fn:sum}}({{fn:residuals}}({{v:my_garages}}, {{n:5.0}}, {{n:30.0}}))) < {{n:0.000000001}}; and the exact caution sentence: a line is only a good guess inside the x values you trained on.\nShow these exact output lines:\n{{out:rows: 12\\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\\nsquared error: 56.0 guess: 1786.0\\npredictions: [67.5, 77.5, 82.5]\\nmean residual: 0.0\\npasses through mean point: true\\nbetter line kept: true\\nall checks ok: true\\na line is only a good guess inside the x values you trained on.}}",
    "expected": "rows: 12\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nsquared error: 56.0 guess: 1786.0\npredictions: [67.5, 77.5, 82.5]\nmean residual: 0.0\npasses through mean point: true\nbetter line kept: true\nall checks ok: true\na line is only a good guess inside the x values you trained on.",
    "hint": "The report shows 12 my_garages, the line dict, fitted error 56.0 against guess 1786.0, predictions 67.5, 77.5 and 82.5, mean residual 0.0, and True for the mean-point check, the lower-score check and all checks. The caution is printed last.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_garages = \[)(?=[^]*def mean_point\(my_garages\):)(?=[^]*def predict_line\(line, x\):)(?=[^]*def squared_error\(my_garages, slope, intercept\):)(?=[^]*def residuals\(my_garages, slope, intercept\):)(?=[^]*line = \{"kind": "line", "slope": 5\.0, "intercept": 30\.0, "trained_on": len\(my_garages\)\})(?=[^]*print\("rows:", len\(my_garages\)\))(?=[^]*print\("line:", line\))(?=[^]*print\("squared error:", fitted, "guess:", guess\))(?=[^]*print\("predictions:", preds\))(?=[^]*print\("mean residual:", round\(sum\(residuals\(my_garages, 5\.0, 30\.0\)\) \/ len\(my_garages\), 2\)\))(?=[^]*print\("passes through mean point:", predict_line\(line, mean_x\) == mean_y\))(?=[^]*print\("better line kept:", fitted < guess\))(?=[^]*print\("all checks ok:", predict_line\(line, mean_x\) == mean_y and fitted < guess and abs\(sum\(residuals\(my_garages, 5\.0, 30\.0\)\)\) < 1e-9\))(?=[^]*print\("a line is only a good guess inside the x values you trained on\."\))/,
      "message": "Print the final project report with the mean-point check, lower-score check, all-checks line and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "loud rows move the line",
    "intro": "No new words. Fit your own clean rows and your own loud rows.",
    "steps": [
      "Use the twelve fixed exit pairs. Define mean_point, predict_line, squared_error and residuals.",
      "Compute the mean point and print it. Fit the slope with the loop totals, compute the intercept, build the line dict, and print slope, intercept and line.",
      "Score the guess line 2, 5 and the fitted line. Print both errors and the better line. Predict new_xs [7.5, 9.5, 10.5] and print the aligned header and first three rows.",
      "Print the predictions, mean residual, mean-point check, lower-score check, all-checks line, exact caution sentence and the closing sentence."
    ],
    "task": "Make your own ten clean rows {{v:rows}} of (x, y) and add two loud rows that sit far from the pattern. Define {{fn:mean_point}}(rows), {{fn:predict_line}}(line, x) and {{fn:squared_error}}(rows, slope, intercept). Fit each table (full and clean) with the mean point and a slope loop, and build a line dict with kind, slope, intercept and trained_on for each. Print each table's mean point, line and squared error after labels that start with {{s:\"full\"}} or {{s:\"clean\"}}. Print which slope is steeper after the label {{s:\"steeper slope:\"}}. Pick a new x outside your rows and print both predictions after labels that start with {{s:\"prediction\"}}, then print a short caution line that the new x is outside the range you trained on.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_point\s*\(\s*\w+\s*\))(?=[\s\S]*def\s+predict_line\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*def\s+squared_error\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*trained_on)(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+)?\s+in\s+\w+\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Use mean_point, predict_line and squared_error on your clean and full tables, then print the comparison."
    },
    "open": true
  }
];
