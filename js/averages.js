// Averages That Move: a number per day, simple and moving averages,
// window 3 and 5, charts, longer windows, weighted recent views,
// growth and percent change, the zero baseline, window totals,
// lags and leakage, baselines, MAE on recent days, date strings and
// week labels, and a 30-day forecast project. 33 lessons, six challenges
// and the exit last. Every demo and task stays deterministic.

export const AVERAGES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one number is not a trend",
    "ref": {
      "title": "a daily count",
      "text": "One count for one day can be high or low by chance. A trend is a direction that shows across several days.",
      "code": "counts = [10, 12, 9, 15]\nprint(\"days:\", len(counts))\nprint(\"low:\", min(counts), \"high:\", max(counts))",
      "line": "One count for one day can be high or low by chance"
    },
    "lesson": {
      "lead": "A single daily count is one point. It cannot show a trend on its own.",
      "steps": [
        "Make a list with one count per day.",
        "Print the number of days, the low and the high.",
        "Compare the first and the last count."
      ],
      "code": "counts = [10, 12, 9, 15, 11, 14, 13]\nprint(\"days:\", len(counts))\nprint(\"first:\", counts[0], \"last:\", counts[-1])\nprint(\"low:\", min(counts), \"high:\", max(counts))\nprint(\"one point is not a trend:\", counts[0] != counts[-1])",
      "tip": "One day can be the high point or the low point by chance. Read the list before you call it a trend.",
      "output": "days: 7\nfirst: 10 last: 13\nlow: 9 high: 15\none point is not a trend: True\n"
    },
    "task": "Make {{v:counts}} = {{s:\"[6, 3, 9, 5, 8]\"}}. Print {{s:\"days:\"}} with the length, {{s:\"first:\"}} and the first value, {{s:\"last:\"}} and the last value on the same line, {{s:\"low:\"}} and the minimum, {{s:\"high:\"}} and the maximum, and {{s:\"one point is not a trend:\"}} with whether the first and last counts differ.\nRequired output: {{out:days: 5\\nfirst: 6 last: 8\\nlow: 3 high: 9\\none point is not a trend: true}}",
    "expected": "days: 5\nfirst: 6 last: 8\nlow: 3 high: 9\none point is not a trend: true",
    "hint": "Use len, indexing, min, max and a comparison of the first and last items.",
    "require": {
      "re": /counts\s*=[\s\S]*print\s*\(/,
      "message": "Print the list facts and compare the first and last counts."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a simple average by hand",
    "ref": {
      "title": "simple average",
      "text": "A simple average adds the values and divides by how many there are. It turns a short window of daily counts into one typical value.",
      "code": "window = [10, 12, 9]\ntotal = 10 + 12 + 9\nprint(\"average:\", total / len(window))",
      "line": "A simple average adds the values and divides by how many there are"
    },
    "lesson": {
      "lead": "Add the values in a short window, then divide by the number of values.",
      "steps": [
        "Choose a short window of daily counts.",
        "Add the values by hand.",
        "Divide the total by len(window)."
      ],
      "code": "window = [10, 12, 9]\ntotal = 10 + 12 + 9\naverage = total / len(window)\nprint(\"total:\", total)\nprint(\"average:\", average)",
      "tip": "The average is a typical value for the window. It is not the total and it is not a forecast.",
      "output": "total: 31\naverage: 10.333333333333334\n"
    },
    "task": "Choose your own window of four positive daily counts. Add the four values by hand in one expression, set {{v:average}} to {{v:heights}} divided by {{fn:len}} of {{v:window}}, and print {{s:\"total:\"}} and {{s:\"average:\"}}.",
    "expected": "",
    "hint": "Add the four counts in one expression, then divide the total by the length of the window.",
    "require": {
      "re": /average\s*=[\s\S]*print\s*\(|print\s*\(/,
      "message": "Add your four counts by hand, divide by the length and print the total and average."
    },
    "open": true
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "your own loop average",
    "ref": {
      "title": "loop total",
      "text": "A loop adds any list of values without typing each one. Start total at zero, add each value, then divide by len(values).",
      "code": "values = [10, 12, 9, 15]\ntotal = 0\nfor value in values:\n    total += value\nprint(\"average:\", total / len(values))",
      "line": "A loop adds any list of values without typing each one"
    },
    "lesson": {
      "lead": "Use a loop to add a list of counts, then divide by the count of values.",
      "steps": [
        "Set total to zero.",
        "Loop over values and add each one.",
        "Divide total by len(values) and print it."
      ],
      "code": "values = [10, 12, 9, 15]\ntotal = 0\nfor value in values:\n    total += value\naverage = total / len(values)\nprint(\"total:\", total)\nprint(\"average:\", average)",
      "tip": "The loop gives the same sum as adding by hand. Now the same code works for a window of 3 or 5.",
      "output": "total: 46\naverage: 11.5\n"
    },
    "task": "Choose five positive daily counts of your own. Make a list called {{v:values}}. Start {{v:total}} at {{n:0}}, add each value with a for loop, set {{v:average}} to {{v:total}} divided by the length, and print {{s:\"total:\"}} and {{s:\"average:\"}} with their values.",
    "expected": "",
    "hint": "Pick five counts you like, add them with a loop into total, then print total and total / len(values).",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+values)(?=[\s\S]*len\s*\()/,
      "message": "Use a for loop over your values and divide the total by the length."
    },
    "intro": "Choose your own daily counts and average them with a loop.",
    "open": true
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a moving average window 3",
    "ref": {
      "title": "window of 3",
      "text": "A moving average slides a window over the list. With window 3, the value at day 3 averages days 1, 2 and 3.",
      "code": "def moving_average(values, window):\n    result = []\n    for i in range(len(values)):\n        if i < window - 1:\n            result.append(None)\n        else:\n            result.append(sum(values[i - window + 1:i + 1]) / window)\n    return result",
      "line": "A moving average slides a window over the list"
    },
    "lesson": {
      "lead": "Slide a window of 3 over the counts. Keep None where the window is not full yet.",
      "steps": [
        "Loop over every index.",
        "Put None when i is less than window - 1.",
        "Average the current slice and round it to two decimals."
      ],
      "code": "def moving_average(values, window):\n    result = []\n    for i in range(len(values)):\n        if i < window - 1:\n            result.append(None)\n        else:\n            chunk = values[i - window + 1:i + 1]\n            currents = 0\n            for value in chunk:\n                currents += value\n            result.append(round(currents / window, 2))\n    return result\ncounts = [10, 12, 9, 15, 11, 14, 13]\nma3 = moving_average(counts, 3)\nprint(\"ma3:\", ma3)\nprint(\"missing:\", ma3.count(None))",
      "tip": "The first two days are None because three days are needed. The last value averages the last three counts.",
      "output": "ma3: [None, None, 10.33, 12.0, 11.67, 13.33, 12.67]\nmissing: 2\n"
    },
    "task": "Make {{v:spans}} = {{s:\"[6, 9, 5, 12, 8, 10]\"}}. Write {{fn:moving_average}} for a window of {{n:3}}: keep {{s:\"None\"}} until a full window fits, else append the average of the last window rounded to two decimals. Print {{s:\"ma3:\"}} with the result and {{s:\"missing:\"}} with the count of {{s:\"None\"}} values.\nRequired output: {{out:ma3: [none, none, 6.67, 8.67, 8.33, 10.0]\\nmissing: 2}}",
    "expected": "ma3: [none, none, 6.67, 8.67, 8.33, 10.0]\nmissing: 2",
    "hint": "Loop over indices, append None before index window minus one, then average the slice ending at the current index.",
    "require": {
      "re": /def\s+moving_average[\s\S]*window[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Write moving_average and keep None for the warmup days."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a moving average window 5",
    "ref": {
      "title": "window of 5",
      "text": "A wider window needs more days before it has a full value. Window 5 gives None on the first four days.",
      "code": "ma5 = moving_average(counts, 5)\nprint(\"missing:\", ma5.count(None))",
      "line": "A wider window needs more days before it has a full value"
    },
    "lesson": {
      "lead": "Use the same helper with window 5. Watch the warmup grow.",
      "steps": [
        "Call moving_average with window 5.",
        "Print the list and the missing count.",
        "Compare the last value with the 3-day average."
      ],
      "code": "def moving_average(values, window):\n    result = []\n    for pulses in range(len(values)):\n        if pulses < window - 1:\n            result.append(None)\n        else:\n            chunk = values[pulses - window + 1:pulses + 1]\n            beams = 0\n            for value in chunk:\n                beams += value\n            result.append(round(beams / window, 2))\n    return result\nmy_heights = [10, 12, 9, 15, 11, 14, 13]\nma5 = moving_average(my_heights, 5)\nprint(\"ma5:\", ma5)\nprint(\"missing:\", ma5.count(None))",
      "tip": "Window 5 has four missing values. It starts later and gives a steadier line than window 3.",
      "output": "ma5: [None, None, None, None, 11.4, 12.2, 12.4]\nmissing: 4\n"
    },
    "task": "Make {{v:ranges}} = {{s:\"[3, 7, 5, 9, 8, 11, 6, 10]\"}}. Use {{fn:moving_average}} with a window of {{n:5}} and print {{s:\"ma5:\"}} with the result and {{s:\"missing:\"}} with the count of {{s:\"None\"}} values.\nRequired output: {{out:ma5: [none, none, none, none, 6.4, 8.0, 7.8, 8.8]\\nmissing: 4}}",
    "expected": "ma5: [none, none, none, none, 6.4, 8.0, 7.8, 8.8]\nmissing: 4",
    "hint": "Call the same helper with window five and count the None values.",
    "require": {
      "re": /def\s+moving_average[\s\S]*window[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Use moving_average with window five and print the result and missing count."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "compare two windows",
    "intro": "No new words. Pick your own numbers and compare a 3-day and a 5-day moving average.",
    "task": "Pick your own list of at least seven numbers for {{v:middles}}. Write {{fn:moving_average}} that takes a list and a window and returns one value per position, using {{s:\"None\"}} for warmup positions and rounding to two decimals. Compute {{v:ma3}} and {{v:ma5}} from the same list. Print {{s:\"ma3:\"}}, {{v:ma3}}, {{s:\"ma5:\"}}, {{v:ma5}}, {{s:\"missing:\"}} with both {{s:\"None\"}} counts, {{s:\"last:\"}} with both final values, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+moving_average\s*\()(?=[\s\S]*window)(?=[\s\S]*None)(?=[\s\S]*print\s*\()/,
      "message": "Write moving_average with a window and None warmup values, then print ma3, ma5, missing, last and the summary."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "plot the daily line",
    "ref": {
      "title": "a line chart",
      "text": "matplotlib draws a line from two lists: the x values and the y values. Use days on x and counts on y.",
      "code": "import io\nimport matplotlib.pyplot as plt\ndays = [1, 2, 3]\ncounts = [10, 12, 9]\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot(days, counts, marker=\"o\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "line": "Matplotlib draws a line from two lists: the x values and the y values"
    },
    "lesson": {
      "lead": "Import only io and pyplot. Draw the daily counts as a line on numbered days.",
      "steps": [
        "Make days and counts with the same length.",
        "Draw ax.plot(days, counts, marker=\"o\") and set the title and labels.",
        "Save the figure to io.BytesIO(), close it and print the receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ndays = [1, 2, 3, 4, 5, 6, 7]\ncounts = [10, 12, 9, 15, 11, 14, 13]\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot(days, counts, marker=\"o\")\nax.set_title(\"Daily counts\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Count\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"points:\", len(counts))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The buffer holds a PNG picture. Closing the figure frees memory after the save.",
      "output": "points: 7\nsaved in memory: True\n"
    },
    "task": "Make {{v:days}} = {{s:\"[1, 2, 3, 4, 5, 6]\"}} and {{v:spreads}} = {{s:\"[5, 3, 7, 4, 8, 6]\"}}. Use {{fn:matplotlib.pyplot}} as {{v:plt}} and import {{v:io}}. Draw a line with markers, set the title {{s:\"Daily counts\"}} and the labels {{s:\"Day\"}} and {{s:\"Count\"}}, save the figure as PNG to a {{v:buf}}, close it, then print {{s:\"points:\"}} with the count and {{s:\"saved in memory:\"}} with whether the buffer has data.\nRequired output: {{out:points: 6\\nsaved in memory: true}}",
    "expected": "points: 6\nsaved in memory: true",
    "hint": "Use fig and ax from plt.subplots, plot with marker o, savefig to a BytesIO buffer and close the figure.",
    "require": {
      "re": /(?=[\s\S]*import io)(?=[\s\S]*import matplotlib\.pyplot as plt)(?=[\s\S]*plt\.subplots\s*\()(?=[\s\S]*fig\.savefig\(buf,\s*format="png"\))(?=[\s\S]*plt\.close\(fig\))(?=[\s\S]*saved in memory:)/,
      "message": "Draw the fixed chart, save it to an in-memory PNG buffer, close it and print that it was saved in memory."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "line and average on one chart",
    "ref": {
      "title": "two lines",
      "text": "Draw the daily counts and the moving average on the same axes. Drop the None values before plotting the average, because a line needs a number.",
      "code": "ax.plot(days, counts, marker=\"o\", label=\"daily\")\nax.plot(ma_days, ma_values, marker=\"o\", label=\"3-day average\")\nax.legend()\nfig.savefig(buf, format=\"png\")",
      "line": "Draw the daily counts and the moving average on the same axes"
    },
    "lesson": {
      "lead": "Put the daily line and the 3-day average on the same chart, then add a legend.",
      "steps": [
        "Build the moving average with window 3.",
        "Keep only the days where the average is not None.",
        "Plot both lines on one figure, add labels and a legend, and save to a buffer."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ndef moving_average(values, window):\n    my_ranges = []\n    for my_middles in range(len(values)):\n        if my_middles < window - 1:\n            my_ranges.append(None)\n        else:\n            chunk = values[my_middles - window + 1:my_middles + 1]\n            my_spreads = 0\n            for my_gaps in chunk:\n                my_spreads += my_gaps\n            my_ranges.append(round(my_spreads / window, 2))\n    return my_ranges\ndays = [1, 2, 3, 4, 5, 6, 7]\ncounts = [10, 12, 9, 15, 11, 14, 13]\nma3 = moving_average(counts, 3)\nma_days = [day for day, my_gaps in zip(days, ma3) if my_gaps is not None]\nma_values = [my_gaps for my_gaps in ma3 if my_gaps is not None]\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot(days, counts, marker=\"o\", label=\"daily\")\nax.plot(ma_days, ma_values, marker=\"o\", label=\"3-day average\")\nax.set_title(\"Daily counts and average\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"average points:\", len(ma_values))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The average line starts on day 3. The two lines share the same axes and the same scale.",
      "output": "average points: 5\nsaved in memory: True\n"
    },
    "task": "Make {{v:days}} = {{s:\"[1, 2, 3, 4, 5, 6, 7]\"}} and {{v:gaps}} = {{s:\"[6, 8, 7, 10, 9, 11, 10]\"}}. Build a moving average with window {{n:3}} and keep only the non-None points. Draw the daily line and the average on one figure with labels {{s:\"daily\"}} and {{s:\"3-day average\"}}, a title, axis labels and a legend. Save the figure as PNG to {{v:buf}}, close it, and print {{s:\"average points:\"}} with the count and {{s:\"saved in memory:\"}} with whether the buffer has data.\nRequired output: {{out:average points: 5\\nsaved in memory: true}}",
    "expected": "average points: 5\nsaved in memory: true",
    "hint": "Filter days and average values with a zip loop, plot both lines before calling legend, then save and close.",
    "require": {
      "re": /(?=[\s\S]*ax\.plot)(?=[\s\S]*label=)(?=[\s\S]*import matplotlib\.pyplot as plt)(?=[\s\S]*import io)(?=[\s\S]*fig\.savefig\(buf,\s*format="png"\))(?=[\s\S]*plt\.close\(fig\))(?=[\s\S]*saved in memory:)/,
      "message": "Plot the daily line and the moving average on one figure with a legend, save it to a buffer and close it."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a longer window is smoother",
    "ref": {
      "title": "window 3 and 7",
      "text": "A longer window averages more days. It gives a smoother line, but it reacts slower to a new jump.",
      "code": "ma3 = moving_average(counts, 3)\nma7 = moving_average(counts, 7)\nprint(\"3-day last:\", ma3[-1])\nprint(\"7-day last:\", ma7[-1])",
      "line": "A longer window averages more days"
    },
    "lesson": {
      "lead": "Compare a 3-day average with a 7-day average on the same counts.",
      "steps": [
        "Compute ma3 and ma7 with moving_average.",
        "Print how many values each window misses.",
        "Compare the last value of each line."
      ],
      "code": "def moving_average(values, window):\n    my_readings = []\n    for my_levels in range(len(values)):\n        if my_levels < window - 1:\n            my_readings.append(None)\n        else:\n            chunk = values[my_levels - window + 1:my_levels + 1]\n            my_depths = 0\n            for value in chunk:\n                my_depths += value\n            my_readings.append(round(my_depths / window, 2))\n    return my_readings\ncounts = [10, 12, 9, 15, 11, 14, 13, 16, 12, 18]\nma3 = moving_average(counts, 3)\nma7 = moving_average(counts, 7)\nprint(\"missing:\", ma3.count(None), ma7.count(None))\nprint(\"3-day last:\", ma3[-1])\nprint(\"7-day last:\", ma7[-1])\nprint(\"smoother:\", ma7.count(None) > ma3.count(None))",
      "tip": "The 7-day line uses a week of history. It moves less on one noisy day.",
      "output": "missing: 2 6\n3-day last: 15.33\n7-day last: 14.14\nsmoother: True\n"
    },
    "task": "Make {{v:margins}} = {{s:\"[6, 8, 7, 10, 9, 11, 10, 13, 12, 14]\"}}. Compute {{v:ma3}} and {{v:ma7}} with {{fn:moving_average}}. Print {{s:\"missing:\"}} with both None margins, {{s:\"3-day last:\"}} with the last value of {{v:ma3}}, {{s:\"7-day last:\"}} with the last value of {{v:ma7}}, and {{s:\"smoother:\"}} with whether the seven-day list has more missing values than the three-day list.\nRequired output: {{out:missing: 2 6\\n3-day last: 13.0\\n7-day last: 11.29\\nsmoother: true}}",
    "expected": "missing: 2 6\n3-day last: 13.0\n7-day last: 11.29\nsmoother: true",
    "hint": "Build both lists with the same helper, then compare their None margins and final values.",
    "require": {
      "re": /def\s+moving_average[\s\S]*window[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Compare the three-day and seven-day moving averages and print their missing margins and last values."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a weighted average by hand",
    "ref": {
      "title": "recent days weigh more",
      "text": "A weighted average gives each day a weight. Give recent days larger weights when you want a recent-days view.",
      "code": "my_batches = [9, 10, 12]\nweights = [1, 2, 3]\nweighted = (9 * 1 + 10 * 2 + 12 * 3) / (1 + 2 + 3)\nprint(\"weighted:\", round(weighted, 2))",
      "line": "A weighted average gives each day a weight"
    },
    "lesson": {
      "lead": "Multiply each value by its weight, add the products, then divide by the weight total.",
      "steps": [
        "Pair each day with a weight.",
        "Multiply and add by hand.",
        "Divide by the sum of the weights and round."
      ],
      "code": "my_distances = [9, 10, 12]\nweights = [1, 2, 3]\nweighted = (9 * 1 + 10 * 2 + 12 * 3) / (1 + 2 + 3)\nsimple = (9 + 10 + 12) / 3\nprint(\"weighted:\", round(weighted, 2))\nprint(\"simple:\", round(simple, 2))\nprint(\"recent weighs more:\", weighted > simple)",
      "tip": "The last day has weight 3, so the balance tips toward 12. The simple average treats all three days the same.",
      "output": "weighted: 10.83\nsimple: 10.33\nrecent weighs more: True\n"
    },
    "task": "Make {{v:offsets}} = {{s:\"[6, 8, 11]\"}} and {{v:weights}} = {{s:\"[1, 2, 3]\"}}. Compute the weighted average by hand from the products and divide by the weight sum, then compute the simple average. Print {{s:\"weighted:\"}}, {{s:\"simple:\"}} and {{s:\"recent weighs more:\"}} with whether the weighted value is larger.\nRequired output: {{out:weighted: 9.17\\nsimple: 8.33\\nrecent weighs more: true}}",
    "expected": "weighted: 9.17\nsimple: 8.33\nrecent weighs more: true",
    "hint": "Multiply each value by its weight, add the three products and divide by six, then round both averages.",
    "require": {
      "re": /weights\s*=[\s\S]*round[\s\S]*print\s*\(/,
      "message": "Compute the weighted and simple averages for the fixed offsets and weights, then compare them."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a weighted average helper",
    "ref": {
      "title": "weighted_mean",
      "text": "Write weighted_mean once with zip. Zip pairs each value with its weight, so both lists move together.",
      "code": "def weighted_mean(values, weights):\n    total = 0\n    weight_total = 0\n    for value, weight in zip(values, weights):\n        total += value * weight\n        weight_total += weight\n    return round(total / weight_total, 2)",
      "line": "Write weighted_mean once with zip"
    },
    "lesson": {
      "lead": "Write weighted_mean with a loop over zip(values, weights).",
      "steps": [
        "Set total and weight_total to zero.",
        "Add value * weight and weight to the totals.",
        "Return total divided by weight_total, rounded to two decimals."
      ],
      "code": "def weighted_mean(values, weights):\n    total = 0\n    weight_total = 0\n    for value, weight in zip(values, weights):\n        total += value * weight\n        weight_total += weight\n    return round(total / weight_total, 2)\nvalues = [10, 12, 9, 15]\nweights = [1, 1, 2, 3]\nprint(\"weighted:\", weighted_mean(values, weights))\nprint(\"simple:\", round(sum(values) / len(values), 2))",
      "tip": "The helper works for any length as long as values and weights have the same length. The recent high value pulls the weighted average up.",
      "output": "weighted: 12.14\nsimple: 11.5\n"
    },
    "task": "Make {{v:readings}} = {{s:\"[5, 9, 7, 12, 6]\"}} and {{v:weights}} = {{s:\"[1, 1, 2, 2, 3]\"}}. Write {{fn:weighted_mean}} with a loop over {{fn:zip}} of readings and weights, then print {{s:\"weighted:\"}} with the result and {{s:\"simple:\"}} with the simple average rounded to two decimals.\nRequired output: {{out:weighted: 7.78\\nsimple: 7.8}}",
    "expected": "weighted: 7.78\nsimple: 7.8",
    "hint": "Add value times weight and weight to two totals, then divide the value total by the weight total.",
    "require": {
      "re": /def\s+weighted_mean[\s\S]*zip[\s\S]*print\s*\(/,
      "message": "Write weighted_mean with zip and print the weighted and simple averages."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "chart average and recent weight",
    "intro": "No new words. Pick your own daily levels and weights, chart the average and report a weighted value.",
    "task": "Pick your own list of eight daily levels for {{v:levels}} and your own four positive weights for {{v:weights}}. Write {{fn:moving_average}} and {{fn:weighted_mean}}. Compute {{v:ma5}} with a window of {{n:5}} and compute {{v:recent}} from the last four levels with {{v:weights}}. Draw the daily line and the five-day average on one figure with labels {{s:\"daily\"}} and {{s:\"5-day average\"}}, a title, axis labels and a legend, save it as PNG to an in-memory {{v:buf}}, and close it. Print {{s:\"weights sum:\"}}, {{s:\"recent weighted:\"}}, {{s:\"average points:\"}} with the non-None count, {{s:\"saved in memory:\"}} with whether the buffer has data, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+moving_average\s*\()(?=[\s\S]*def\s+weighted_mean\s*\()(?=[\s\S]*import\s+io)(?=[\s\S]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*ax\.plot\s*\()(?=[\s\S]*label=)(?=[\s\S]*fig\.savefig\s*\(\s*buf\s*,\s*format="png"\s*\))(?=[\s\S]*plt\.close\s*\(\s*fig\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write moving_average and weighted_mean, draw and save the labelled chart to buf, then print the weights sum, recent weighted, average points, saved check and summary."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "change to the next point",
    "ref": {
      "title": "point changes",
      "text": "A change is the new value minus the old value. Use zip(values, values[1:]) to put each day beside the day before it.",
      "code": "values = [10, 12, 9, 15]\nchanges = [curr - prev for prev, curr in zip(values, values[1:])]\nprint(\"changes:\", changes)",
      "line": "A change is the new value minus the old value"
    },
    "lesson": {
      "lead": "Subtract each value from the next value to get the point changes.",
      "steps": [
        "Zip values with values[1:].",
        "Subtract prev from curr for each pair.",
        "Print the list of changes."
      ],
      "code": "values = [10, 12, 9, 15, 11]\nchanges = [curr - prev for prev, curr in zip(values, values[1:])]\nprint(\"changes:\", changes)",
      "tip": "There is one change fewer than there are values. The first change compares day 2 with day 1.",
      "output": "changes: [2, -3, 6, -4]\n"
    },
    "task": "Make {{v:depths}} = {{s:\"[15, 18, 14, 20, 17]\"}}. Build {{v:changes}} with {{fn:zip}} of depths and the slice after the first item, subtracting each previous value from the next. Print {{s:\"changes:\"}} and {{v:changes}}.\nRequired output: {{out:changes: [3, -4, 6, -3]}}",
    "expected": "changes: [3, -4, 6, -3]",
    "hint": "Zip depths with depths from index one onward, then subtract the previous value from the current one.",
    "require": {
      "re": /(?=[\s\S]*depths\[1:\])(?=[\s\S]*curr\s*-\s*prev)(?=[\s\S]*print\s*\()/,
      "message": "Subtract each value from the next one and print the list of point changes."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "percent change",
    "ref": {
      "title": "percent change",
      "text": "A raw change of 2 means different things on a base of 10 and a base of 100. Percent change divides the change by the old value, then multiplies by 100.",
      "code": "values = [10, 12, 9, 15]\nchanges = [round((curr - prev) / prev * 100, 1) for prev, curr in zip(values, values[1:])]\nprint(\"percent changes:\", changes)",
      "line": "A raw change of 2 means different things on a base of 10 and a base of 100"
    },
    "lesson": {
      "lead": "Divide each change by the old value and multiply by 100.",
      "steps": [
        "Zip values with values[1:].",
        "Compute (curr - prev) / prev * 100.",
        "Round each percent to one decimal."
      ],
      "code": "values = [10, 12, 9, 15]\nchanges = [round((curr - prev) / prev * 100, 1) for prev, curr in zip(values, values[1:])]\nprint(\"percent changes:\", changes)",
      "tip": "The last change is +6 points from a base of 9, which is +66.7 percent. The old value is always the denominator.",
      "output": "percent changes: [20.0, -25.0, 66.7]\n"
    },
    "task": "Make {{v:speeds}} = {{s:\"[25, 30, 24, 36]\"}}. Build the list of percent changes from each pair of neighboring speeds, divide each change by the old value and multiply by {{n:100}}, and round each result to one decimal. Print {{s:\"percent changes:\"}} and the list.\nRequired output: {{out:percent changes: [20.0, -20.0, 50.0]}}",
    "expected": "percent changes: [20.0, -20.0, 50.0]",
    "hint": "Zip speeds with the slice after the first item, compute the change over the old value times one hundred, and round.",
    "require": {
      "re": /round[\s\S]*prev\s*\*\s*100[\s\S]*print\s*\(/,
      "message": "Compute each percent change from the previous value and print the rounded list."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "percent change from zero",
    "ref": {
      "title": "no baseline",
      "text": "If the old value is zero, there is no baseline to divide by. The percent change has no meaning, and dividing by zero stops the code.",
      "code": "def percent_change(prev, curr):\n    if prev == 0:\n        return \"no baseline\"\n    return round((curr - prev) / prev * 100, 1)",
      "line": "If the old value is zero, there is no baseline to divide by"
    },
    "lesson": {
      "lead": "Check for a zero old value before you divide. Say no baseline when it is zero.",
      "steps": [
        "Write percent_change(prev, curr).",
        "Return no baseline when prev == 0.",
        "Otherwise return the percent change rounded to one decimal."
      ],
      "code": "def percent_change(prev, curr):\n    if prev == 0:\n        return \"no baseline\"\n    return round((curr - prev) / prev * 100, 1)\npairs = [(0, 5), (4, 6)]\nprint(\"results:\", [percent_change(a, my_samples) for a, my_samples in pairs])",
      "tip": "No baseline is an honest answer. A huge percent from zero would look like growth, but it only reflects the missing base.",
      "output": "results: ['no baseline', 50.0]\n"
    },
    "task": "Write {{fn:percent_change}} to return {{s:\"no baseline\"}} when the previous value is zero, else the percent change rounded to one decimal. Make {{v:pairs}} = {{s:\"[(0, 9), (20, 16)]\"}} and print {{s:\"results:\"}} with a list comprehension over the pairs.\nRequired output: {{out:results: ['no baseline', -20.0]}}",
    "expected": "results: ['no baseline', -20.0]",
    "hint": "Check for zero before dividing, then use the same percent formula for the other pair.",
    "require": {
      "re": /==\s*0[\s\S]*no baseline[\s\S]*print\s*\(/,
      "message": "Return no baseline for a zero previous value and print the results for the fixed pairs."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "two window totals",
    "ref": {
      "title": "two window totals",
      "text": "Add a window of days and compare it with the window just before it. The slices counts[-3:] and counts[-6:-3] give two equal windows of 3 days.",
      "code": "last = sum(counts[-3:])\nbefore = sum(counts[-6:-3])\nprint(\"change:\", last - before)\nprint(\"percent:\", round((last - before) / before * 100, 1))",
      "line": "Add a window of days and compare it with the window just before it"
    },
    "lesson": {
      "lead": "Compare the sum of the last 3 days with the sum of the 3 days before them.",
      "steps": [
        "Use slices to get the last 3 days and the 3 days before them.",
        "Print both totals and their difference.",
        "Print the percent change from the earlier window."
      ],
      "code": "counts = [5, 7, 6, 10, 9, 8, 12, 11, 13]\nlast = sum(counts[-3:])\nbefore = sum(counts[-6:-3])\nprint(\"last:\", last)\nprint(\"before:\", before)\nprint(\"change:\", last - before)\nprint(\"percent:\", round((last - before) / before * 100, 1))",
      "tip": "The slices do not overlap. counts[-6:-3] stops before the last three values.",
      "output": "last: 36\nbefore: 27\nchange: 9\npercent: 33.3\n"
    },
    "task": "Make {{v:distances}} = {{s:\"[6, 4, 7, 9, 5, 8, 11, 10, 14]\"}}. Compare the last three values with the three values before them. Print {{s:\"last:\"}} with the later sum, {{s:\"before:\"}} with the earlier sum, {{s:\"change:\"}} with their difference and {{s:\"percent:\"}} with the percent change rounded to one decimal.\nRequired output: {{out:last: 35\\nbefore: 22\\nchange: 13\\npercent: 59.1}}",
    "expected": "last: 35\nbefore: 22\nchange: 13\npercent: 59.1",
    "hint": "Use the last three items and the three items just before them, then compare the two sums.",
    "require": {
      "re": /sum\(distances\[-3:\]\)[\s\S]*sum\(distances\[-6:-3\]\)[\s\S]*print\s*\(/,
      "message": "Compare the last three days with the three days before and print both sums, the change and the percent."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "rolling window totals",
    "ref": {
      "title": "rolling totals",
      "text": "A rolling total slides a window of 3 and adds each slice. Like a moving average, it needs a full window, so the first two totals are None.",
      "code": "totals = rolling_totals(counts, 3)\nprint(\"totals:\", totals)\nprint(\"last change:\", totals[-1] - totals[-2])",
      "line": "A rolling total slides a window of 3 and adds each slice"
    },
    "lesson": {
      "lead": "Build a rolling total for window 3. Keep None for the warmup and compare the last two totals.",
      "steps": [
        "Write rolling_totals(values, window).",
        "Append None while i is less than window - 1.",
        "Append sum(values[i - window + 1:i + 1]) and print the list."
      ],
      "code": "def rolling_totals(values, window):\n    my_tracks = []\n    for i in range(len(values)):\n        if i < window - 1:\n            my_tracks.append(None)\n        else:\n            my_tracks.append(sum(values[i - window + 1:i + 1]))\n    return my_tracks\nmy_runs = [5, 7, 6, 10, 9, 8, 12, 11, 13]\ntotals = rolling_totals(my_runs, 3)\nprint(\"totals:\", totals)\nprint(\"last change:\", totals[-1] - totals[-2])",
      "tip": "Each new total drops the oldest day and adds the newest day. The None values are not zero.",
      "output": "totals: [None, None, 18, 23, 25, 27, 29, 31, 36]\nlast change: 5\n"
    },
    "task": "Make {{v:batches}} = {{s:\"[6, 4, 7, 9, 5, 8, 11, 10, 14]\"}}. Write {{fn:rolling_totals}} for a window of {{n:3}}, keeping {{s:\"None\"}} before a full window fits and adding the slice sum otherwise. Print {{s:\"totals:\"}}, {{v:samples}} and {{s:\"last change:\"}} with the last total minus the one before it.\nRequired output: {{out:totals: [none, none, 17, 20, 21, 22, 24, 29, 35]\\nlast change: 6}}",
    "expected": "totals: [none, none, 17, 20, 21, 22, 24, 29, 35]\nlast change: 6",
    "hint": "Append None while the index is smaller than window minus one, then append the sum of the last window slice.",
    "require": {
      "re": /def\s+rolling_totals[\s\S]*window[\s\S]*print\s*\(/,
      "message": "Write rolling_totals and compare the last two totals."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "a growth report with zero",
    "intro": "No new words. Pick your own values from zero and report changes, percents and window totals.",
    "task": "Pick your own list of at least six numbers for {{v:values}}, starting with {{n:0}}. Build point changes from neighbouring values. Build percents from the same pairs, using {{s:\"no baseline\"}} when the previous value is zero, else the percent change rounded to one decimal. Compare the sum of the last three values with the sum of the three before them. Print {{s:\"changes:\"}}, {{s:\"percents:\"}}, {{s:\"last:\"}}, {{s:\"before:\"}}, {{s:\"change:\"}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*==\s*0)(?=[\s\S]*no baseline)(?=[\s\S]*for\s+\w+\s+in\s+range\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Handle a zero previous value with the text no baseline, build changes and percents in a loop, then print all the labels."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "yesterday as a feature",
    "ref": {
      "title": "a lag feature",
      "text": "A lag moves a value forward one day. The lag of yesterday is a feature you can pair with the value for the next day.",
      "code": "lag = [None] + values[:-1]\npairs = [(prev, my_ages) for prev, my_ages in zip(lag, values) if prev is not None]\nprint(\"pairs:\", pairs)",
      "line": "A lag moves a value forward one day"
    },
    "lesson": {
      "lead": "Build a lag list with yesterday's value beside each day, then drop the first missing pair.",
      "steps": [
        "Make lag = [None] + values[:-1].",
        "Zip the lag with values.",
        "Keep only pairs where prev is not None and print them."
      ],
      "code": "values = [10, 12, 9, 15]\nlag = [None] + values[:-1]\npairs = [(prev, my_grades) for prev, my_grades in zip(lag, values) if prev is not None]\nprint(\"pairs:\", pairs)\nprint(\"count:\", len(pairs))",
      "tip": "Each pair is (yesterday, today). The first day has no yesterday, so it is left out.",
      "output": "pairs: [(10, 12), (12, 9), (9, 15)]\ncount: 3\n"
    },
    "task": "Make {{v:values}} = {{s:\"[7, 11, 9, 14]\"}}. Build {{v:lag}} with {{s:\"None\"}} followed by all values except the last one. Make {{v:pairs}} from the lag and values, keeping only pairs where the previous value is not {{s:\"None\"}}. Print {{s:\"pairs:\"}}, {{v:pairs}} and {{s:\"count:\"}}, the length.\nRequired output: {{out:pairs: [(7, 11), (11, 9), (9, 14)]\\ncount: 3}}",
    "expected": "pairs: [(7, 11), (11, 9), (9, 14)]\ncount: 3",
    "hint": "Zip the lag list with values, filter out None, and print the pairs and their count.",
    "require": {
      "re": /None[\s\S]*zip[\s\S]*print\s*\(/,
      "message": "Build the lag pairs with None for the first day and print them with the count."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "zip versus index loops",
    "ref": {
      "title": "zip and index",
      "text": "zip(values, values[1:]) pairs each value with the next one. An index loop does the same with values[i] and values[i + 1].",
      "code": "pairs_zip = list(zip(values, values[1:]))\npairs_index = [(values[i], values[i + 1]) for i in range(len(values) - 1)]\nprint(\"same:\", pairs_zip == pairs_index)",
      "line": "Zip(values, values[1:]) pairs each value with the next one"
    },
    "lesson": {
      "lead": "Build the same day pairs with zip and with an index loop. Check that they match.",
      "steps": [
        "Make pairs_zip with zip(values, values[1:]).",
        "Make pairs_index with range(len(values) - 1).",
        "Print both and whether they are equal."
      ],
      "code": "values = [10, 12, 9, 15]\npairs_zip = list(zip(values, values[1:]))\npairs_index = [(values[i], values[i + 1]) for i in range(len(values) - 1)]\nprint(\"zip:\", pairs_zip)\nprint(\"index:\", pairs_index)\nprint(\"same:\", pairs_zip == pairs_index)",
      "tip": "The index loop must stop at len(values) - 1. If it goes one more, values[i + 1] is out of range.",
      "output": "zip: [(10, 12), (12, 9), (9, 15)]\nindex: [(10, 12), (12, 9), (9, 15)]\nsame: True\n"
    },
    "task": "Make {{v:tracks}} = {{s:\"[6, 10, 8, 13]\"}}. Print {{s:\"zip:\"}} with the neighboring pairs from {{fn:zip}} of tracks and the slice after the first item, {{s:\"index:\"}} with pairs built from range over all but the last index, and {{s:\"same:\"}} with whether the two lists are equal.\nRequired output: {{out:zip: [(6, 10), (10, 8), (8, 13)]\\nindex: [(6, 10), (10, 8), (8, 13)]\\nsame: true}}",
    "expected": "zip: [(6, 10), (10, 8), (8, 13)]\nindex: [(6, 10), (10, 8), (8, 13)]\nsame: true",
    "hint": "Stop the index loop before the last item so the next index stays in range.",
    "require": {
      "re": /zip[\s\S]*range[\s\S]*print\s*\(/,
      "message": "Build the neighbor pairs with zip and with an index loop, then print both and the equality check."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "leakage in the time direction",
    "ref": {
      "title": "do not use the target",
      "text": "To predict today, use yesterday or older days, never today. A feature that includes the target leaks the answer.",
      "code": "honest = list(zip(values[:-1], values[1:]))\nleaky = list(zip(values, values))\nprint(\"honest:\", honest)\nprint(\"leaky:\", leaky)",
      "line": "To predict today, use yesterday or older days, never today"
    },
    "lesson": {
      "lead": "Compare honest pairs from the previous day with leaky pairs that use the answer as the feature.",
      "steps": [
        "Build honest pairs with zip(values[:-1], values[1:]).",
        "Build leaky pairs with zip(values, values).",
        "Show that the leaky pairs always match."
      ],
      "code": "values = [10, 12, 9, 15]\nhonest = list(zip(values[:-1], values[1:]))\nleaky = list(zip(values, values))\nprint(\"honest:\", honest)\nprint(\"leaky:\", leaky)\nprint(\"leaky always right:\", all(a == my_rates for a, my_rates in leaky))\nprint(\"honest first right:\", honest[0][0] == honest[0][1])",
      "tip": "The leaky model looks perfect because the answer is inside the feature. In real data you will not have tomorrow's value before tomorrow.",
      "output": "honest: [(10, 12), (12, 9), (9, 15)]\nleaky: [(10, 10), (12, 12), (9, 9), (15, 15)]\nleaky always right: True\nhonest first right: False\n"
    },
    "task": "Make {{v:runs}} = {{s:\"[5, 9, 7, 12]\"}}. Build {{v:honest}} from neighboring runs with the previous value as the feature and the next value as the answer, and build {{v:leaky}} from each value paired with itself. Print {{s:\"honest:\"}}, {{v:honest}}, {{s:\"leaky:\"}}, {{v:leaky}}, {{s:\"leaky always right:\"}} with whether every leaky pair matches, and {{s:\"honest first right:\"}} with whether the first honest pair matches.\nRequired output: {{out:honest: [(5, 9), (9, 7), (7, 12)]\\nleaky: [(5, 5), (9, 9), (7, 7), (12, 12)]\\nleaky always right: true\\nhonest first right: false}}",
    "expected": "honest: [(5, 9), (9, 7), (7, 12)]\nleaky: [(5, 5), (9, 9), (7, 7), (12, 12)]\nleaky always right: true\nhonest first right: false",
    "hint": "Use the slice without the last value paired with the slice without the first value for honest pairs.",
    "require": {
      "re": /zip[\s\S]*leaky[\s\S]*print\s*\(/,
      "message": "Compare the leak-free neighbor pairs with the leaky self pairs and print both checks."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "baseline: tomorrow equals today",
    "ref": {
      "title": "last-value baseline",
      "text": "The simplest forecast says the next value will equal the last value. Build the forecast list with [None] + values[:-1]: day 2 gets day 1, day 3 gets day 2, and day 1 has no forecast.",
      "code": "forecast = [None] + values[:-1]\nprint(\"forecasts:\", forecast)\nprint(\"last forecast:\", forecast[-1], \"actual:\", values[-1])",
      "line": "The simplest forecast says the next value will equal the last value"
    },
    "lesson": {
      "lead": "Forecast each day with the value from the day before. Keep None for day 1.",
      "steps": [
        "Make forecast = [None] + values[:-1].",
        "Print the forecast list.",
        "Compare the forecast for day 2 and the last day with the actual values."
      ],
      "code": "values = [10, 12, 9, 15, 11]\nforecast = [None] + values[:-1]\nprint(\"forecasts:\", forecast)\nprint(\"first forecast:\", forecast[1], \"actual:\", values[1])\nprint(\"last forecast:\", forecast[-1], \"actual:\", values[-1])",
      "tip": "This baseline is hard to beat when values move slowly. It lags one step behind every jump.",
      "output": "forecasts: [None, 10, 12, 9, 15]\nfirst forecast: 10 actual: 12\nlast forecast: 15 actual: 11\n"
    },
    "task": "Make {{v:values}} = {{s:\"[7, 11, 9, 14, 8]\"}}. Build {{v:forecast}} with {{s:\"None\"}} followed by all values except the last one. Print {{s:\"forecasts:\"}}, {{v:forecast}}, {{s:\"first forecast:\"}} with the forecast for day two and {{s:\"actual:\"}} with the second value, then {{s:\"last forecast:\"}} with the final forecast and {{s:\"actual:\"}} with the final value.\nRequired output: {{out:forecasts: [none, 7, 11, 9, 14]\\nfirst forecast: 7 actual: 11\\nlast forecast: 14 actual: 8}}",
    "expected": "forecasts: [none, 7, 11, 9, 14]\nfirst forecast: 7 actual: 11\nlast forecast: 14 actual: 8",
    "hint": "Prepend None to the values without their last item, then compare index one and the last index.",
    "require": {
      "re": /None[\s\S]*\[:-1\][\s\S]*print\s*\(/,
      "message": "Build the last-value baseline with None for the first day and compare its forecasts with the actual values."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "baseline: prior 7-day average",
    "ref": {
      "title": "prior 7-day average",
      "text": "A second baseline forecasts tomorrow with the average of the 7 days before it. The slice values[i - window:i] stops before day i, so the day you predict is never in the average.",
      "code": "for i in range(len(values)):\n    if i < window:\n        out.append(None)\n    else:\n        out.append(round(sum(values[i - window:i]) / window, 2))",
      "line": "A second baseline forecasts tomorrow with the average of the 7 days before it"
    },
    "lesson": {
      "lead": "Forecast each day with the average of the 7 days before it, never the day itself.",
      "steps": [
        "Write baseline_average(values, window).",
        "Add None while i is less than window.",
        "Average values[i - window:i], round to two decimals and print the forecasts."
      ],
      "code": "def baseline_average(values, window):\n    out = []\n    for i in range(len(values)):\n        if i < window:\n            out.append(None)\n        else:\n            out.append(round(sum(values[i - window:i]) / window, 2))\n    return out\nmy_loads = [10, 12, 9, 15, 11, 14, 13, 16, 12, 18]\nforecast = baseline_average(my_loads, 7)\nprint(\"forecasts:\", forecast)\nprint(\"first forecast:\", forecast[7], \"actual:\", my_loads[7])",
      "tip": "The slice ends at i, not i + 1. That one missing index is what keeps the forecast honest.",
      "output": "forecasts: [None, None, None, None, None, None, None, 12.0, 12.86, 12.86]\nfirst forecast: 12.0 actual: 16\n"
    },
    "task": "Make {{v:marks}} = {{s:\"[6, 8, 7, 10, 9, 11, 10, 13, 12]\"}}. Write {{fn:baseline_average}} to keep {{s:\"None\"}} while the index is smaller than the window, then average only the values before the current index and round to two decimals. Compute {{v:forecast}} with a window of {{n:7}} and print {{s:\"forecasts:\"}}, {{v:forecast}}, {{s:\"first forecast:\"}} with the value at index {{n:7}}, and {{s:\"actual:\"}} with the count at index {{n:7}}.\nRequired output: {{out:forecasts: [none, none, none, none, none, none, none, 8.71, 9.71]\\nfirst forecast: 8.71 actual: 13}}",
    "expected": "forecasts: [none, none, none, none, none, none, none, 8.71, 9.71]\nfirst forecast: 8.71 actual: 13",
    "hint": "The slice ends at the current index, not after it, so the target day stays out of its own forecast.",
    "require": {
      "re": /def\s+baseline_average[\s\S]*None[\s\S]*window[\s\S]*print\s*\(/,
      "message": "Write baseline_average using only earlier days and print the fixed forecasts."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "two leak-free baselines",
    "intro": "No new words. Pick your own values and compare two honest baselines without peeking at the answer.",
    "task": "Pick your own list of at least eight numbers for {{v:values}}. Build {{v:last}} with {{s:\"None\"}} followed by all values except the last one. Write {{fn:baseline_average}} and compute {{v:avg}} with a window of {{n:3}}, using the average of the prior window and {{s:\"None\"}} during warmup. Make {{v:pairs_last}} and {{v:pairs_avg}} from forecast and actual pairs where the forecast is not {{s:\"None\"}}. Print {{s:\"last baseline pairs:\"}} with the count and the last two pairs, {{s:\"avg baseline pairs:\"}} with the count and the last two pairs, {{s:\"leaks:\"}} with {{s:\"False\"}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+baseline_average\s*\()(?=[\s\S]*window)(?=[\s\S]*None)(?=[\s\S]*is\s+not\s+None)(?=[\s\S]*print\s*\()/,
      "message": "Write baseline_average with None warmup values, filter pairs with is not None, then print the counts, last pairs, leaks and summary."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "score a forecast with MAE",
    "ref": {
      "title": "mean absolute error",
      "text": "To score a forecast, take the gap between each prediction and the actual value. Make every gap positive with abs, then take the mean.",
      "code": "actual = [12, 9, 15, 11]\npredicted = [10, 12, 9, 15]\nerrors = [abs(my_shifts - a) for my_shifts, a in zip(predicted, actual)]\nprint(\"mae:\", round(sum(errors) / len(errors), 2))",
      "line": "To score a forecast, take the gap between each prediction and the actual value"
    },
    "lesson": {
      "lead": "Take the absolute gap for each prediction, then average the gaps.",
      "steps": [
        "Zip predicted with actual.",
        "Make each gap positive with abs.",
        "Add the gaps, divide by how many, and round to two decimals."
      ],
      "code": "actual = [12, 9, 15, 11]\npredicted = [10, 12, 9, 15]\nerrors = [abs(my_doses - a) for my_doses, a in zip(predicted, actual)]\nprint(\"errors:\", errors)\nprint(\"mae:\", round(sum(errors) / len(errors), 2))",
      "tip": "MAE uses the same unit as the data. A MAE of 3.75 means the forecasts miss by about 3.75 counts on average.",
      "output": "errors: [2, 3, 6, 4]\nmae: 3.75\n"
    },
    "task": "Make {{v:actual}} = {{s:\"[9, 7, 12, 8]\"}} and {{v:predicted}} = {{s:\"[5, 9, 7, 12]\"}}. Build the list of absolute errors from {{fn:zip}} of predicted and actual, then print {{s:\"errors:\"}}, the list and {{s:\"mae:\"}} with the mean error rounded to two decimals.\nRequired output: {{out:errors: [4, 2, 5, 4]\\nmae: 3.75}}",
    "expected": "errors: [4, 2, 5, 4]\nmae: 3.75",
    "hint": "Make each gap positive with abs, add the gaps, and divide by how many there are.",
    "require": {
      "re": /abs\s*\([\s\S]*print\s*\(/,
      "message": "Compute the absolute errors and their mean, then print both."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "score the last few days only",
    "ref": {
      "title": "last few days",
      "text": "A moving average has warmup days with no forecast. Do not score those.",
      "code": "pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]\nerrors = [abs(p - a) for p, a in pairs]\nprint(\"mae:\", round(sum(errors) / len(errors), 2))",
      "line": "A moving average has warmup days with no forecast"
    },
    "lesson": {
      "lead": "Write mae_last and drop the None forecasts before you score the final days.",
      "steps": [
        "Filter predicted with actual to pairs where p is not None.",
        "Keep the last n pairs with [-n:].",
        "Return the MAE and the number of scored days."
      ],
      "code": "def mae_last(actual, predicted, n):\n    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]\n    errors = [abs(p - a) for p, a in pairs]\n    return round(sum(errors) / len(errors), 2), len(pairs)\nactual = [10, 12, 9, 15, 11, 14]\npredicted = [None, None, 10.33, 12.0, 11.67, 13.33]\nmae, count = mae_last(actual, predicted, 3)\nprint(\"scored days:\", count)\nprint(\"mae:\", mae)",
      "tip": "The warmup days are not errors. They are days with no forecast yet.",
      "output": "scored days: 3\nmae: 1.45\n"
    },
    "task": "Make {{v:actual}} = {{s:\"[5, 9, 7, 12, 8, 11]\"}} and {{v:predicted}} = {{s:\"[None, None, 7.0, 9.33, 9.0, 10.33]\"}}. Write {{fn:mae_last}} to drop pairs where the prediction is {{s:\"None\"}}, keep the last n pairs, and return the rounded mean error and the scored count. Call it with {{n:3}} and print {{s:\"scored days:\"}} and {{s:\"mae:\"}}.\nRequired output: {{out:scored days: 3\\nmae: 1.45}}",
    "expected": "scored days: 3\nmae: 1.45",
    "hint": "Filter the zipped pairs before slicing the last n, then average the absolute gaps.",
    "require": {
      "re": /def\s+mae_last[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Write mae_last and score only the last three forecast pairs with a value."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "compare baselines with MAE",
    "ref": {
      "title": "which baseline wins",
      "text": "Score two forecasts on the same days. Here the last-value baseline and the 3-day average baseline are both scored on the last 4 days.",
      "code": "last_mae = mae_last(counts, last_base, 4)\navg_mae = mae_last(counts, avg_base, 4)\nprint(\"last mae:\", last_mae)\nprint(\"average mae:\", avg_mae)",
      "line": "Score two forecasts on the same days"
    },
    "lesson": {
      "lead": "Build two baselines and score both on the last 4 days. Print which one is lower.",
      "steps": [
        "Build last_base = [None] + counts[:-1].",
        "Write baseline_average and build avg_base = baseline_average(counts, 3).",
        "Use mae_last on both with n = 4 and print the lower one."
      ],
      "code": "def baseline_average(my_gains, window):\n    out = []\n    for my_drops in range(len(my_gains)):\n        if my_drops < window:\n            out.append(None)\n        else:\n            out.append(round(sum(my_gains[my_drops - window:my_drops]) / window, 2))\n    return out\ndef mae_last(actual, predicted, n):\n    pairs = [(my_peaks, a) for my_peaks, a in zip(predicted, actual) if my_peaks is not None][-n:]\n    return round(sum(abs(my_peaks - a) for my_peaks, a in pairs) / len(pairs), 2)\ncounts = [10, 12, 9, 15, 11, 14, 13, 16]\nlast_base = [None] + counts[:-1]\navg_base = baseline_average(counts, 3)\nlast_mae = mae_last(counts, last_base, 4)\navg_mae = mae_last(counts, avg_base, 4)\nprint(\"last mae:\", last_mae)\nprint(\"average mae:\", avg_mae)\nprint(\"lower:\", \"average\" if avg_mae < last_mae else \"last\")",
      "tip": "The average baseline wins on these last 4 days. It is still a baseline, not a promise about future days.",
      "output": "last mae: 2.75\naverage mae: 1.75\nlower: average\n"
    },
    "task": "Make {{v:grades}} = {{s:\"[6, 8, 7, 10, 9, 11, 10, 13]\"}}. Write {{fn:baseline_average}} and {{fn:mae_last}}. Build the last-value baseline and the average baseline with a window of {{n:3}}, score both on the last {{n:4}} days, and print {{s:\"last mae:\"}}, {{s:\"average mae:\"}} and {{s:\"lower:\"}} with {{s:\"average\"}} when its error is smaller, else {{s:\"last\"}}.\nRequired output: {{out:last mae: 1.75\\naverage mae: 1.5\\nlower: average}}",
    "expected": "last mae: 1.75\naverage mae: 1.5\nlower: average",
    "hint": "Use None plus the counts without the last value for the last baseline, then score both predictions with mae_last.",
    "require": {
      "re": /def\s+mae_last[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Build and score both baselines on the last four days, then print which one is lower."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "dates as strings in order",
    "ref": {
      "title": "text sort dates",
      "text": "In a date like 2026-03-02, the year comes first, then the month, then the day. Text sorting reads left to right, so sorted(dates) puts these dates in true date order.",
      "code": "dates = [\"2026-03-04\", \"2026-03-02\", \"2026-03-03\"]\nprint(\"sorted:\", sorted(dates))\nprint(\"text order is date order:\", sorted(dates) == [\"2026-03-02\", \"2026-03-03\", \"2026-03-04\"])",
      "line": "In a date like 2026-03-02, the year comes first, then the month, then the day"
    },
    "lesson": {
      "lead": "Sort a few fixed date strings as text and check that the result is the true date order.",
      "steps": [
        "Make a list of fixed date strings in year-month-day form.",
        "Sort them with sorted(dates).",
        "Check the sorted list against the expected order."
      ],
      "code": "dates = [\"2026-03-04\", \"2026-03-02\", \"2026-03-03\"]\nsorted_dates = sorted(dates)\nprint(\"sorted:\", sorted_dates)\nprint(\"text order is date order:\", sorted_dates == [\"2026-03-02\", \"2026-03-03\", \"2026-03-04\"])\nprint(\"input was sorted:\", dates == sorted_dates)",
      "tip": "This works only when the date format is fixed as year-month-day with leading zeros. A format like 3/2/2026 would not sort the same way.",
      "output": "sorted: ['2026-03-02', '2026-03-03', '2026-03-04']\ntext order is date order: True\ninput was sorted: False\n"
    },
    "task": "Make {{v:dates}} = {{s:\"[\\\"2027-05-18\\\", \\\"2027-05-04\\\", \\\"2027-05-09\\\"]\"}}. Sort the dates as text into {{v:sorted_dates}}. Print {{s:\"sorted:\"}}, {{v:sorted_dates}}, {{s:\"text order is date order:\"}} with whether the result equals the sorted date order, and {{s:\"input was sorted:\"}} with whether the input equals the result.\nRequired output: {{out:sorted: ['2027-05-04', '2027-05-09', '2027-05-18']\\ntext order is date order: true\\ninput was sorted: false}}",
    "expected": "sorted: ['2027-05-04', '2027-05-09', '2027-05-18']\ntext order is date order: true\ninput was sorted: false",
    "hint": "Sort once into a variable, then compare that list with the expected order and with the original list.",
    "require": {
      "re": /sorted\s*\([\s\S]*print\s*\(/,
      "message": "Sort the fixed date strings as text and print both checks."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "group by a week label",
    "ref": {
      "title": "week labels and totals",
      "text": "You can build a week label from slices of a date string like 2026-03-02. date[:8] keeps the year and month, and date[8:10] is the day.",
      "code": "day = int(date[8:10])\nweek = (day - 1) // 7 + 1\nlabel = date[:8] + \"w\" + str(week)\ntotals[label] = totals.get(label, 0) + count",
      "line": "Build a week label from slices of a date string like 2026-03-02"
    },
    "lesson": {
      "lead": "Build a week label from date slices and add each count to its week total.",
      "steps": [
        "Write week_label(date) with date[:8] and date[8:10].",
        "Use a dictionary with totals.get(label, 0) + count.",
        "Print one line per label in sorted order."
      ],
      "code": "def week_label(date):\n    day = int(date[8:10])\n    week = (day - 1) // 7 + 1\n    return date[:8] + \"w\" + str(week)\nmy_tides = [(\"2026-03-02\", 4), (\"2026-03-05\", 6), (\"2026-03-09\", 8), (\"2026-03-12\", 7)]\ntotals = {}\nfor date, count in my_tides:\n    label = week_label(date)\n    totals[label] = totals.get(label, 0) + count\nfor label in sorted(totals):\n    print(label, totals[label])",
      "tip": "The label is built from string slices, so it is fixed and deterministic. Sorting the labels keeps the output in week order.",
      "output": "2026-03-w1 10\n2026-03-w2 15\n"
    },
    "task": "Make {{v:ages}} = {{s:\"[(\\\"2027-06-02\\\", 4), (\\\"2027-06-07\\\", 6), (\\\"2027-06-10\\\", 3), (\\\"2027-06-16\\\", 8)]\"}}. Write {{fn:week_label}} from the date slices at the end of the month prefix and the day characters, group counts in {{v:rates}}, and print one line per sorted label with its total.\nRequired output: {{out:2027-06-w1 10\\n2027-06-w2 3\\n2027-06-w3 8}}",
    "expected": "2027-06-w1 10\n2027-06-w2 3\n2027-06-w3 8",
    "hint": "Build the label from the first eight characters and the two day characters, then add counts under each label and loop over sorted keys.",
    "require": {
      "re": /date\[8:10\][\s\S]*date\[:8\][\s\S]*rates[\s\S]*print\s*\(/,
      "message": "Build the week label from date slices, add each count to its group and print the sorted rates."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "week totals and a score",
    "intro": "No new words. Pick your own dated rows, then total by week and score the predictions.",
    "task": "Pick your own at least four rows of (date, actual, predicted) for {{v:loads}}, with dates across at least two weeks. Write {{fn:week_label}} from the date slices and add actual values to {{v:totals}} for each label; collect absolute errors. Print {{s:\"totals:\"}}, one line per sorted label with its total, {{s:\"mae:\"}} with the rounded mean error, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+week_label\s*\()(?=[\s\S]*date\[8:10\])(?=[\s\S]*date\[:8\])(?=[\s\S]*totals)(?=[\s\S]*abs\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write week_label with date[8:10] and date[:8], build totals and absolute errors, then print totals, mae and the summary."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: thirty daily counts",
    "ref": {
      "title": "thirty days",
      "text": "The small project starts with 30 hard-coded daily counts. No file and no clock are needed.",
      "code": "counts = [12, 14, 11, 16]\nprint(\"days:\", len(counts))\nprint(\"first:\", counts[0], \"last:\", counts[-1])\nprint(\"total:\", sum(counts))",
      "line": "The small project starts with 30 hard-coded daily counts"
    },
    "lesson": {
      "lead": "Set the fixed 30 daily counts for the project and read their basic facts.",
      "steps": [
        "Type the 30 counts into a list called counts.",
        "Print the number of days, the first and last value.",
        "Print the low, the high and the total."
      ],
      "code": "counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nprint(\"days:\", len(counts))\nprint(\"first:\", counts[0], \"last:\", counts[-1])\nprint(\"low:\", min(counts), \"high:\", max(counts))\nprint(\"total:\", sum(counts))",
      "tip": "The series rises from 12 to 29 with small falls along the way. Those falls are what the moving average must smooth.",
      "output": "days: 30\nfirst: 12 last: 29\nlow: 11 high: 30\ntotal: 619\n"
    },
    "task": "Set {{v:shifts}} to the same {{n:30}} hard-coded daily shifts from the lesson. Print {{s:\"days:\"}} with the length, {{s:\"first:\"}} and the first value, {{s:\"last:\"}} and the last value on one line, {{s:\"low:\"}} and the minimum, {{s:\"high:\"}} and the maximum, {{s:\"total:\"}} with the sum, and {{s:\"last 5:\"}} with the final five shifts.\nRequired output: {{out:days: 30\\nfirst: 12 last: 29\\nlow: 11 high: 30\\ntotal: 619\\nlast 5: [28, 26, 30, 27, 29]}}",
    "expected": "days: 30\nfirst: 12 last: 29\nlow: 11 high: 30\ntotal: 619\nlast 5: [28, 26, 30, 27, 29]",
    "hint": "Type the thirty values in order, then print the length, ends, low, high, sum and the last slice.",
    "require": {
      "re": /\[12, 14, 11[\s\S]*print\s*\(/,
      "message": "Use the fixed 30 daily shifts for the project and print their facts."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: 7-day moving average",
    "ref": {
      "title": "project average",
      "text": "Run moving_average on the 30 counts with window 7. The first 6 values are None.",
      "code": "ma7 = moving_average(counts, 7)\nprint(\"missing:\", ma7.count(None))\nprint(\"first full:\", ma7[6])\nprint(\"last:\", ma7[-1])",
      "line": "Run moving_average on the 30 counts with window 7"
    },
    "lesson": {
      "lead": "Build the 7-day moving average for the project counts and print its missing count and ends.",
      "steps": [
        "Write moving_average(values, window).",
        "Call it with counts and window 7.",
        "Print the missing count, the first full value and the last value."
      ],
      "code": "def moving_average(values, window):\n    my_pulses = []\n    for my_beams in range(len(values)):\n        if my_beams < window - 1:\n            my_pulses.append(None)\n        else:\n            chunk = values[my_beams - window + 1:my_beams + 1]\n            main_heights = 0\n            for value in chunk:\n                main_heights += value\n            my_pulses.append(round(main_heights / window, 2))\n    return my_pulses\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nma7 = moving_average(counts, 7)\nprint(\"missing:\", ma7.count(None))\nprint(\"first full:\", ma7[6])\nprint(\"last:\", ma7[-1])",
      "tip": "The 7-day line starts on day 7. It ends below the last raw count of 29 because it includes the smaller days before it.",
      "output": "missing: 6\nfirst full: 14.14\nlast: 27.14\n"
    },
    "task": "Set {{v:counts}} to the same {{n:30}} counts and write {{fn:moving_average}}. Compute {{v:ma7}} with a window of {{n:7}} and print {{s:\"missing:\"}} with the None count, {{s:\"first full:\"}} with the value at index {{n:6}}, {{s:\"last:\"}} with the final value, and {{s:\"warmup is None:\"}} with whether the first six entries are all {{s:\"None\"}}.\nRequired output: {{out:missing: 6\\nfirst full: 14.14\\nlast: 27.14\\nwarmup is none: true}}",
    "expected": "missing: 6\nfirst full: 14.14\nlast: 27.14\nwarmup is none: true",
    "hint": "Call moving_average with window seven, then count the None values and read the first full and last entries.",
    "require": {
      "re": /def\s+moving_average[\s\S]*window[\s\S]*None[\s\S]*print\s*\(/,
      "message": "Build the 7-day moving average for the project counts and print its missing count and ends."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: two baselines",
    "ref": {
      "title": "project forecasts",
      "text": "Now make two forecasts for each day of the project. The last-value baseline uses the day before.",
      "code": "last_forecast = [None] + counts[:-1]\navg_forecast = baseline_average(counts, 7)\nprint(\"last forecast:\", last_forecast[-1])\nprint(\"avg forecast:\", avg_forecast[-1])",
      "line": "Now make two forecasts for each day of the project"
    },
    "lesson": {
      "lead": "Build the last-value baseline and the prior-7-day average baseline for the project series.",
      "steps": [
        "Make last_forecast = [None] + counts[:-1].",
        "Write baseline_average and make avg_forecast with window 7.",
        "Print the last forecast of each and the actual last count."
      ],
      "code": "def baseline_average(values, window):\n    out = []\n    for main_spans in range(len(values)):\n        if main_spans < window:\n            out.append(None)\n        else:\n            out.append(round(sum(values[main_spans - window:main_spans]) / window, 2))\n    return out\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nlast_forecast = [None] + counts[:-1]\navg_forecast = baseline_average(counts, 7)\nprint(\"last forecast last:\", last_forecast[-1], \"actual:\", counts[-1])\nprint(\"avg forecast last:\", avg_forecast[-1], \"actual:\", counts[-1])\nprint(\"last missing:\", last_forecast.count(None), \"avg missing:\", avg_forecast.count(None))",
      "tip": "The last-value forecast uses day 29's value 27. The 7-day forecast uses the average of days 23 to 29, which is 26.43. Both are below the actual 29.",
      "output": "last forecast last: 27 actual: 29\navg forecast last: 26.43 actual: 29\nlast missing: 1 avg missing: 7\n"
    },
    "task": "Set {{v:counts}} to the same {{n:30}} counts. Build {{v:last_forecast}} with {{s:\"None\"}} followed by all values except the last one, and write {{fn:baseline_average}} to build {{v:avg_forecast}} with a window of {{n:7}}. Print {{s:\"last forecast:\"}} with the final last-value forecast, {{s:\"avg forecast:\"}} with the final average forecast, {{s:\"actual:\"}} with the final count, {{s:\"avg missing:\"}} with the None count in the average forecast, and {{s:\"no leak:\"}} with whether the final average forecast equals the mean of the seven counts before the last one rounded to two decimals.\nRequired output: {{out:last forecast: 27\\navg forecast: 26.43\\nactual: 29\\navg missing: 7\\nno leak: true}}",
    "expected": "last forecast: 27\navg forecast: 26.43\nactual: 29\navg missing: 7\nno leak: true",
    "hint": "Use the same baseline_average helper with a slice that stops before the target day.",
    "require": {
      "re": /baseline_average[\s\S]*print\s*\(/,
      "message": "Build both baselines for the fixed 30 counts and print their final forecasts and checks."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: MAE for each baseline",
    "ref": {
      "title": "project scores",
      "text": "Score both project baselines on the last 5 days. Use mae_last so the missing warmup days are skipped.",
      "code": "last_mae = mae_last(counts, last_forecast, 5)\navg_mae = mae_last(counts, avg_forecast, 5)\nprint(\"last mae:\", last_mae)\nprint(\"avg mae:\", avg_mae)",
      "line": "Score both project baselines on the last 5 days"
    },
    "lesson": {
      "lead": "Score the last-value baseline and the 7-day average baseline on the last 5 days.",
      "steps": [
        "Write mae_last(actual, predicted, n).",
        "Call it on last_forecast and avg_forecast with n = 5.",
        "Print both MAE values and which one is lower."
      ],
      "code": "def baseline_average(values, window):\n    out = []\n    for main_ranges in range(len(values)):\n        if main_ranges < window:\n            out.append(None)\n        else:\n            out.append(round(sum(values[main_ranges - window:main_ranges]) / window, 2))\n    return out\ndef mae_last(actual, predicted, n):\n    pairs = [(main_middles, a) for main_middles, a in zip(predicted, actual) if main_middles is not None][-n:]\n    return round(sum(abs(main_middles - a) for main_middles, a in pairs) / len(pairs), 2)\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nlast_forecast = [None] + counts[:-1]\navg_forecast = baseline_average(counts, 7)\nlast_mae = mae_last(counts, last_forecast, 5)\navg_mae = mae_last(counts, avg_forecast, 5)\nprint(\"last mae:\", last_mae)\nprint(\"avg mae:\", avg_mae)\nprint(\"lower:\", \"avg\" if avg_mae < last_mae else \"last\")",
      "tip": "The 7-day average baseline wins on the last 5 days. It is smoother and reacts slower, which helps when the series has small ups and downs.",
      "output": "last mae: 3.2\navg mae: 2.57\nlower: avg\n"
    },
    "task": "Use the same {{n:30}} counts and write {{fn:baseline_average}} and {{fn:mae_last}}. Build the last-value forecast and the average forecast with a window of {{n:7}}, score both on the last {{n:5}} days, and print {{s:\"last mae:\"}}, {{s:\"avg mae:\"}}, {{s:\"difference:\"}} with the last error minus the average error rounded to two decimals, and {{s:\"avg better:\"}} with whether the average error is smaller.\nRequired output: {{out:last mae: 3.2\\navg mae: 2.57\\ndifference: 0.63\\navg better: true}}",
    "expected": "last mae: 3.2\navg mae: 2.57\ndifference: 0.63\navg better: true",
    "hint": "Filter out None predictions first, keep the last five pairs, and average the absolute gaps.",
    "require": {
      "re": /baseline_average[\s\S]*mae_last[\s\S]*\[12, 14, 11[\s\S]*print\s*\(/,
      "message": "Score both project baselines on the last five days and print the difference and comparison."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: line and both averages",
    "ref": {
      "title": "project chart",
      "text": "Draw the 30 daily counts, the 3-day average and the 7-day average on one chart. Drop the None values before plotting each average.",
      "code": "fig, ax = plt.subplots(figsize=(6, 3))\nax.plot(days, counts, marker=\"o\", label=\"daily\")\nax.plot(ma3_days, ma3_values, marker=\"o\", label=\"3-day average\")\nax.plot(ma7_days, ma7_values, marker=\"o\", label=\"7-day average\")\nax.legend()\nfig.savefig(buf, format=\"png\")",
      "line": "Draw the 30 daily counts, the 3-day average and the 7-day average on one chart"
    },
    "lesson": {
      "lead": "Plot the daily line and the two moving averages, then save the chart to a buffer.",
      "steps": [
        "Build ma3 and ma7 with moving_average.",
        "Make the x values and y values for both averages without None.",
        "Draw all three lines with labels, add a legend, save to buf and close."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ndef moving_average(values, window):\n    main_spreads = []\n    for main_gaps in range(len(values)):\n        if main_gaps < window - 1:\n            main_spreads.append(None)\n        else:\n            chunk = values[main_gaps - window + 1:main_gaps + 1]\n            main_margins = 0\n            for value in chunk:\n                main_margins += value\n            main_spreads.append(round(main_margins / window, 2))\n    return main_spreads\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\ndays = list(range(1, len(counts) + 1))\nma3 = moving_average(counts, 3)\nma7 = moving_average(counts, 7)\ndef points(values):\n    return [day for day, value in zip(days, values) if value is not None], [value for value in values if value is not None]\nma3_days, ma3_values = points(ma3)\nma7_days, ma7_values = points(ma7)\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(days, counts, marker=\"o\", label=\"daily\")\nax.plot(ma3_days, ma3_values, marker=\"o\", label=\"3-day average\")\nax.plot(ma7_days, ma7_values, marker=\"o\", label=\"7-day average\")\nax.set_title(\"Daily counts and moving averages\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"lines:\", 3)\nprint(\"7-day points:\", len(ma7_values))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "Window 7 has 24 points on 30 days. The chart has three lines and one shared legend.",
      "output": "lines: 3\n7-day points: 24\nsaved in memory: True\n"
    },
    "task": "Set {{v:counts}} to the same {{n:30}} counts. Compute {{v:ma3}} and {{v:ma7}} with {{fn:moving_average}} and draw the daily line, the {{s:\"3-day average\"}} and the {{s:\"7-day average\"}} on one figure with a title, axis labels, a legend and matching labels. Save the figure as PNG to {{v:buf}} and close it. Print {{s:\"lines:\"}}, {{n:3}}, {{s:\"3-day points:\"}} with the non-None count, {{s:\"7-day points:\"}} with the non-None count, {{s:\"last 7-day:\"}} with the final seven-day value, and {{s:\"saved in memory:\"}} with whether the buffer has data.\nRequired output: {{out:lines: 3\\n3-day points: 28\\n7-day points: 24\\nlast 7-day: 27.14\\nsaved in memory: true}}",
    "expected": "lines: 3\n3-day points: 28\n7-day points: 24\nlast 7-day: 27.14\nsaved in memory: true",
    "hint": "Filter None from each moving average before plotting, draw three lines, then save and close.",
    "require": {
      "re": /(?=[\s\S]*3-day average)(?=[\s\S]*7-day average)(?=[\s\S]*legend)(?=[\s\S]*\[12, 14, 11)(?=[\s\S]*moving_average)(?=[\s\S]*import matplotlib\.pyplot as plt)(?=[\s\S]*import io)(?=[\s\S]*fig\.savefig\(buf,\s*format="png"\))(?=[\s\S]*plt\.close\(fig\))(?=[\s\S]*saved in memory:)/,
      "message": "Use the 30 daily counts and draw the daily line, the 3-day average and the 7-day average, then print the chart facts."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "weekly totals and 3-day average",
    "intro": "No new words. Pick your own dated gains, total by week and add a 3-day moving average.",
    "task": "Pick your own at least six rows of (date, value) for {{v:gains}} across two or more weeks. Write {{fn:week_label}} from the date slices and add values to {{v:totals}}. Build {{v:values}} from the row values in order, write {{fn:moving_average}}, and compute {{v:ma3}} with a window of {{n:3}}. Print {{s:\"totals:\"}}, one line per sorted label with its total, {{s:\"ma3:\"}}, {{v:ma3}}, {{s:\"missing:\"}} with the {{s:\"None\"}} count, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+week_label\s*\()(?=[\s\S]*def\s+moving_average\s*\()(?=[\s\S]*date\[8:10\])(?=[\s\S]*date\[:8\])(?=[\s\S]*None)(?=[\s\S]*print\s*\()/,
      "message": "Write week_label from date slices and moving_average with None warmup values, then print totals, ma3, missing and the summary."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: a clear report",
    "ref": {
      "title": "project report",
      "text": "A report puts the same table beside the numbers. Show the last 5 days with the actual count, the 7-day average, the last-value forecast and the 7-day forecast.",
      "code": "for main_samples in range(len(counts) - 5, len(counts)):\n    print(f\"day {main_samples + 1}: actual {counts[main_samples]} ma7 {ma7[main_samples]} last {last_f[main_samples]} avg {avg_f[main_samples]}\")",
      "line": "A report puts the same table beside the numbers"
    },
    "lesson": {
      "lead": "Print a five-row report for the last days, then the two MAE values.",
      "steps": [
        "Build ma7, last_f and avg_f for the project counts.",
        "Loop over the last 5 indices and print the day, actual, ma7, last forecast and avg forecast.",
        "Print the last MAE and the avg MAE."
      ],
      "code": "def moving_average(values, window):\n    main_levels = []\n    for main_depths in range(len(values)):\n        if main_depths < window - 1:\n            main_levels.append(None)\n        else:\n            chunk = values[main_depths - window + 1:main_depths + 1]\n            main_speeds = 0\n            for value in chunk:\n                main_speeds += value\n            main_levels.append(round(main_speeds / window, 2))\n    return main_levels\ndef baseline_average(values, window):\n    out = []\n    for main_depths in range(len(values)):\n        if main_depths < window:\n            out.append(None)\n        else:\n            out.append(round(sum(values[main_depths - window:main_depths]) / window, 2))\n    return out\ndef mae_last(actual, predicted, n):\n    pairs = [(main_distances, a) for main_distances, a in zip(predicted, actual) if main_distances is not None][-n:]\n    return round(sum(abs(main_distances - a) for main_distances, a in pairs) / len(pairs), 2)\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nma7 = moving_average(counts, 7)\nlast_f = [None] + counts[:-1]\navg_f = baseline_average(counts, 7)\nprint(\"report\")\nfor main_depths in range(len(counts) - 5, len(counts)):\n    print(f\"day {main_depths + 1}: actual {counts[main_depths]} ma7 {ma7[main_depths]} last {last_f[main_depths]} avg {avg_f[main_depths]}\")\nprint(\"last mae:\", mae_last(counts, last_f, 5))\nprint(\"avg mae:\", mae_last(counts, avg_f, 5))",
      "tip": "The avg forecast uses earlier days only. The ma7 column is the current 7-day average, so it includes the current day. They are different tools.",
      "output": "report\nday 26: actual 28 ma7 25.0 last 23 avg 24.29\nday 27: actual 26 ma7 25.14 last 28 avg 25.0\nday 28: actual 30 ma7 26.29 last 26 avg 25.14\nday 29: actual 27 ma7 26.43 last 30 avg 26.29\nday 30: actual 29 ma7 27.14 last 27 avg 26.43\nlast mae: 3.2\navg mae: 2.57\n"
    },
    "task": "Set {{v:counts}} to the same {{n:30}} counts. Build {{v:ma7}}, {{v:last_f}} and {{v:avg_f}} with the helper functions. Print {{s:\"report\"}}, then for each index in the last four days print a line with day number, actual, {{v:ma7}}, last forecast and average forecast. Then print {{s:\"last mae:\"}} and {{s:\"avg mae:\"}} from {{fn:mae_last}} with {{v:waves}} set to {{n:4}}.\nRequired output: {{out:report\\nday 27: actual 26 ma7 25.14 last 28 avg 25.0\\nday 28: actual 30 ma7 26.29 last 26 avg 25.14\\nday 29: actual 27 ma7 26.43 last 30 avg 26.29\\nday 30: actual 29 ma7 27.14 last 27 avg 26.43\\nlast mae: 2.75\\navg mae: 2.29}}",
    "expected": "report\nday 27: actual 26 ma7 25.14 last 28 avg 25.0\nday 28: actual 30 ma7 26.29 last 26 avg 25.14\nday 29: actual 27 ma7 26.43 last 30 avg 26.29\nday 30: actual 29 ma7 27.14 last 27 avg 26.43\nlast mae: 2.75\navg mae: 2.29",
    "hint": "Loop over the last four indices and format the day number as index plus one.",
    "require": {
      "re": /moving_average[\s\S]*baseline_average[\s\S]*mae_last[\s\S]*print\s*\(/,
      "message": "Print the four-row project report and both MAE values for the last four days."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: keep the target out",
    "ref": {
      "title": "no leakage in the project",
      "text": "The last day is day 30. Its safe forecast uses the average of days 23 to 29.",
      "code": "safe_avg = round(sum(counts[-8:-1]) / 7, 2)\nleaky_avg = round(sum(counts[-7:]) / 7, 2)\nprint(\"safe error:\", round(abs(counts[-1] - safe_avg), 2))\nprint(\"leaky error:\", round(abs(counts[-1] - leaky_avg), 2))",
      "line": "The last day is day 30"
    },
    "lesson": {
      "lead": "Compare the safe prior-7 average for the last day with the leaky average that includes the last day.",
      "steps": [
        "Use counts[-8:-1] for the 7 days before the last day.",
        "Use counts[-7:] for the leaky window that includes the last day.",
        "Print both forecasts, both errors and whether the leaky error is smaller."
      ],
      "code": "counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nsafe_avg = round(sum(counts[-8:-1]) / 7, 2)\nleaky_avg = round(sum(counts[-7:]) / 7, 2)\nprint(\"safe forecast:\", safe_avg)\nprint(\"leaky forecast:\", leaky_avg)\nprint(\"actual last:\", counts[-1])\nprint(\"safe error:\", round(abs(counts[-1] - safe_avg), 2))\nprint(\"leaky error:\", round(abs(counts[-1] - leaky_avg), 2))\nprint(\"leaky looks better:\", abs(counts[-1] - leaky_avg) < abs(counts[-1] - safe_avg))",
      "tip": "The leaky forecast looks better, but it is not a forecast. At the start of day 30 you do not know the day 30 count yet.",
      "output": "safe forecast: 26.43\nleaky forecast: 27.14\nactual last: 29\nsafe error: 2.57\nleaky error: 1.86\nleaky looks better: True\n"
    },
    "task": "Use the same {{n:30}} counts. Compute {{v:safe_avg}} from the seven counts before the last one and {{v:leaky_avg}} from the final seven counts that include the last one, rounding both to two decimals. Print {{s:\"safe forecast:\"}}, {{s:\"leaky forecast:\"}}, {{s:\"actual last:\"}}, {{s:\"safe error:\"}} with the rounded absolute gap, {{s:\"leaky error:\"}} with the rounded absolute gap, {{s:\"leaky looks better:\"}} with whether the leaky error is smaller, and {{s:\"safe window:\"}} with the number of days in the safe slice.\nRequired output: {{out:safe forecast: 26.43\\nleaky forecast: 27.14\\nactual last: 29\\nsafe error: 2.57\\nleaky error: 1.86\\nleaky looks better: true\\nsafe window: 7}}",
    "expected": "safe forecast: 26.43\nleaky forecast: 27.14\nactual last: 29\nsafe error: 2.57\nleaky error: 1.86\nleaky looks better: true\nsafe window: 7",
    "hint": "The safe slice stops one item before the end, and the leaky slice includes the target day.",
    "require": {
      "re": /\[12, 14, 11[\s\S]*\[-8:-1\][\s\S]*\[-7:\][\s\S]*print\s*\(/,
      "message": "Compare the safe prior-seven forecast with the leaky window and print both errors."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project: run twice and check",
    "ref": {
      "title": "check the project",
      "text": "A deterministic project gives the same result every time. Put the summary in a function, run it twice and compare the two dictionaries.",
      "code": "first = summarize(counts)\nsecond = summarize(counts)\nprint(\"match:\", first == second)\nprint(\"keys:\", sorted(first))",
      "line": "A deterministic project gives the same result every time"
    },
    "lesson": {
      "lead": "Wrap the project summary in summarize(counts), run it twice and check that both results match.",
      "steps": [
        "Write moving_average, baseline_average, mae_last and summarize.",
        "summarize returns the ma7 last, last MAE, avg MAE and missing count.",
        "Run summarize twice on counts, compare them and print the sorted keys."
      ],
      "code": "def moving_average(main_runs, window):\n    result = []\n    for main_marks in range(len(main_runs)):\n        if main_marks < window - 1:\n            result.append(None)\n        else:\n            chunk = main_runs[main_marks - window + 1:main_marks + 1]\n            main_grades = 0\n            for main_ages in chunk:\n                main_grades += main_ages\n            result.append(round(main_grades / window, 2))\n    return result\ndef baseline_average(main_runs, window):\n    out = []\n    for main_marks in range(len(main_runs)):\n        if main_marks < window:\n            out.append(None)\n        else:\n            out.append(round(sum(main_runs[main_marks - window:main_marks]) / window, 2))\n    return out\ndef mae_last(actual, predicted, n):\n    pairs = [(main_rates, a) for main_rates, a in zip(predicted, actual) if main_rates is not None][-n:]\n    return round(sum(abs(main_rates - a) for main_rates, a in pairs) / len(pairs), 2)\ndef summarize(counts):\n    ma7 = moving_average(counts, 7)\n    last_f = [None] + counts[:-1]\n    avg_f = baseline_average(counts, 7)\n    return {\"ma7 last\": ma7[-1], \"last mae\": mae_last(counts, last_f, 5), \"avg mae\": mae_last(counts, avg_f, 5), \"missing\": ma7.count(None)}\ncounts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]\nfirst = summarize(counts)\nsecond = summarize(counts)\nprint(\"first:\", first)\nprint(\"second:\", second)\nprint(\"match:\", first == second)\nprint(\"keys:\", sorted(first))",
      "tip": "Both runs match. There is no clock, no randomness and no network in the project, so the result is stable.",
      "output": "first: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6}\nsecond: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6}\nmatch: True\nkeys: ['avg mae', 'last mae', 'ma7 last', 'missing']\n"
    },
    "task": "Set {{v:counts}} to the same {{n:30}} counts. Write {{fn:moving_average}}, {{fn:baseline_average}}, {{fn:mae_last}} and {{fn:summarize}}. The summarize function returns a dict with keys {{s:\"ma7 last\"}}, {{s:\"last mae\"}}, {{s:\"avg mae\"}}, {{s:\"missing\"}} and {{s:\"first full\"}} with the first full seven-day average. Run {{fn:summarize}} twice into {{v:first}} and {{v:tides}} and print {{s:\"first:\"}}, {{s:\"second:\"}}, {{s:\"match:\"}} with whether the two results are equal, and {{s:\"keys:\"}} with the sorted keys.\nRequired output: {{out:first: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6, 'first full': 14.14}\\nsecond: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6, 'first full': 14.14}\\nmatch: true\\nkeys: ['avg mae', 'first full', 'last mae', 'ma7 last', 'missing']}}",
    "expected": "first: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6, 'first full': 14.14}\nsecond: {'ma7 last': 27.14, 'last mae': 3.2, 'avg mae': 2.57, 'missing': 6, 'first full': 14.14}\nmatch: true\nkeys: ['avg mae', 'first full', 'last mae', 'ma7 last', 'missing']",
    "hint": "Return a dictionary from summarize using the helper results, then compare the two runs.",
    "require": {
      "re": /moving_average[\s\S]*baseline_average[\s\S]*mae_last[\s\S]*def summarize[\s\S]*first == tides[\s\S]*print\s*\(/,
      "message": "Write summarize, run it twice on the project counts and print both dicts, the match and sorted keys."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "Averages That Move exit",
    "intro": "Whole-unit task. Pick your own daily counts, build both averages and both baselines, then chart and score them.",
    "task": "Whole-unit task: pick your own list of at least twelve daily counts for {{v:counts}}, each a whole number above {{n:0}}. Write {{fn:moving_average}}, {{fn:baseline_average}} and {{fn:mae_last}}. Compute {{v:ma7}} with a window of {{n:7}} and {{v:ma3}} with a window of {{n:3}}. Build {{v:last_f}} with {{s:\"None\"}} followed by all values except the last one, and build {{v:avg_f}} with {{fn:baseline_average}} and window {{n:7}}. Score both forecasts on the last {{n:4}} days. Draw one chart with the daily line, the {{s:\"3-day average\"}} and the {{s:\"7-day average\"}} with labels, a title and a legend, save it as PNG to an in-memory {{v:buf}}, and close it. Print {{s:\"days:\"}} with the length, {{s:\"ma7 missing:\"}} and {{s:\"last:\"}} with the missing count and final value, {{s:\"last forecast:\"}}, {{s:\"avg forecast:\"}} and {{s:\"actual:\"}} with the final values, {{s:\"last mae:\"}}, {{s:\"avg mae:\"}}, {{s:\"chart lines:\"}} with {{n:3}}, {{s:\"saved in memory:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+moving_average\s*\()(?=[\s\S]*def\s+baseline_average\s*\()(?=[\s\S]*def\s+mae_last\s*\()(?=[\s\S]*moving_average\s*\([^)]*,\s*7\s*\))(?=[\s\S]*baseline_average\s*\([^)]*,\s*7\s*\))(?=[\s\S]*3-day average)(?=[\s\S]*7-day average)(?=[\s\S]*fig\.savefig\s*\(\s*buf\s*,\s*format="png"\s*\))(?=[\s\S]*plt\.close\s*\(\s*fig\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write all three helpers, use windows 7 and 3, draw and save the three labelled lines, then print the days, missing, forecasts, MAEs, chart lines, saved check and summary."
    },
    "open": true
  }
];
