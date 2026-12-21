// Outliers That Break the Average: one strange row can ruin a summary.
// Mean and median, sorted middles, quartiles, IQR, fences, outlier counts,
// labelled column reports, drop and cap fixes side by side, named rows,
// rule of thumb and caution, helpers and a 12-row named project.
// 33 lessons, six challenges and the exit last. All rows are fixed.

export const OUTLIERS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one strange row",
    "ref": {
      "title": "one row moves the mean",
      "text": "A mean adds every value and divides by the count. One very large or very small value adds or removes a lot, so the mean can sit far from the values most rows share.",
      "code": "close = [10, 11, 12, 11, 10, 12, 11, 10, 12]\nvalues = close + [900]\nprint(len(values), round(sum(close) / 9, 2), round(sum(values) / 10, 2))",
      "line": "A mean adds every value and divides by the count"
    },
    "lesson": {
      "lead": "A single very large or very small row can pull an average away from what most rows say. Start with nine close numbers and one huge number. Print the count and the mean of the nine close values beside the mean of all ten.",
      "steps": [
        "Store nine close numbers in close.",
        "Add one huge value to make values with ten numbers.",
        "Print the count, the mean of close and the mean of values."
      ],
      "code": "close = [10, 11, 12, 11, 10, 12, 11, 10, 12]\nvalues = close + [900]\nprint(\"count:\", len(values))\nprint(\"mean of nine:\", round(sum(close) / len(close), 2))\nprint(\"mean of ten:\", round(sum(values) / len(values), 2))",
      "tip": "The nine close values have mean 11.0. Adding 900 moves the mean of all ten to 99.9. The extra 900 is only one row out of ten, but it adds 88.9 to the mean.",
      "output": "count: 10\nmean of nine: 11.0\nmean of ten: 99.9\n"
    },
    "task": "Start from these ten fixed {{v:readings}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:readings}}. Show {{s:\"count:\"}}, {{fn:len}}({{v:readings}}); {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:readings}}) / {{fn:len}}({{v:readings}}), {{n:2}}); and {{s:\"largest value:\"}}, {{fn:max}}({{v:readings}}). Show exactly:\n{{out:count: 10\\nmean: 17.7\\nlargest value: 120}}",
    "expected": "count: 10\nmean: 17.7\nlargest value: 120",
    "hint": "Add the ten numbers with sum(readings), divide by len(readings) and round to two places. max(readings) finds the huge row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*readings = \[)(?=[^]*print\("count:", len\(readings\)\))(?=[^]*print\("mean:", round\(sum\(readings\) \/ len\(readings\), 2\)\))(?=[^]*print\("largest value:", max\(readings\)\))/,
      "message": "Print the count, the mean and the largest value of the ten fixed numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "median holds steady",
    "ref": {
      "title": "the median barely moves",
      "text": "The median is the middle value after sorting. One huge value sits at an end, so the middle stays on the close values.",
      "code": "ordered = sorted(values)\nprint(ordered)\nprint(ordered[len(ordered) // 2])",
      "line": "The median is the middle value after sorting"
    },
    "lesson": {
      "lead": "Sort the same ten numbers and find the median. Print the mean, the sorted list and the median. Notice that a huge value at the end does not pull the median toward it.",
      "steps": [
        "Store the ten fixed values and compute the mean rounded to two places.",
        "Sort the list into ordered and set n = len(ordered) and mid = n // 2.",
        "Print the mean, the sorted list and the median from the two middle values."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\nordered = sorted(values)\nn = len(ordered)\nmid = n // 2\nmedian = (ordered[mid - 1] + ordered[mid]) / 2\nprint(\"mean:\", round(sum(values) / len(values), 2))\nprint(\"sorted:\", ordered)\nprint(\"median:\", median)",
      "tip": "The mean is 99.9 but the median is 11.0. The single 900 is at the far right of the sorted list. The middle two values are 11 and 11, so the median stays with the nine close rows.",
      "output": "mean: 99.9\nsorted: [10, 10, 10, 11, 11, 11, 12, 12, 12, 900]\nmedian: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:levels}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:levels}}. Show {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:levels}}) / {{fn:len}}({{v:levels}}), {{n:2}}); {{s:\"sorted:\"}}, {{fn:sorted}}({{v:levels}}); and {{s:\"median:\"}} with the average of the two middle {{v:levels}} after: {{fn:sorted}}({{v:levels}}). Show exactly:\n{{out:mean: 17.7\\nsorted: [5, 5, 6, 6, 6, 7, 7, 7, 8, 120]\\nmedian: 6.5}}",
    "expected": "mean: 17.7\nsorted: [5, 5, 6, 6, 6, 7, 7, 7, 8, 120]\nmedian: 6.5",
    "hint": "For an even count, mid = n // 2 points at the upper middle. The two middle levels are ordered[mid - 1] and ordered[mid]. Their average is the median.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*levels = \[)(?=[^]*ordered = sorted\(levels\))(?=[^]*mid = n \/\/ 2)(?=[^]*median = \(ordered\[mid - 1\] \+ ordered\[mid\]\) \/ 2)(?=[^]*print\("mean:", round\(sum\(levels\) \/ len\(levels\), 2\)\))(?=[^]*print\("sorted:", ordered\))(?=[^]*print\("median:", median\))/,
      "message": "Print the mean, the sorted list and the median of the ten task levels.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "sorted middle index",
    "ref": {
      "title": "sorted order and middle",
      "text": "Sorting turns the median into an index problem. For an odd count, the middle index is n // 2 and the value there is the median.",
      "code": "values = [9, 4, 5, 6, 4, 5, 5, 6, 4]\nordered = sorted(values)\nprint(ordered[len(ordered) // 2])",
      "line": "Sorting turns the median into an index problem"
    },
    "lesson": {
      "lead": "Practice both counts. For the odd list, print the sorted order, the middle index n // 2 and the value at that index. For the even list, print the sorted order, mid, the two values at mid - 1 and mid, and their average.",
      "steps": [
        "Sort the odd list and take ordered[n // 2] as its median.",
        "Sort the even list and compute mid = n // 2.",
        "Average ordered[mid - 1] and ordered[mid] for the even median."
      ],
      "code": "odd = [9, 4, 5, 6, 4, 5, 5, 6, 4]\nordered = sorted(odd)\nn = len(ordered)\nmid = n // 2\nprint(\"odd sorted:\", ordered)\nprint(\"odd mid:\", mid, \"median:\", ordered[mid])\neven = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\nordered = sorted(even)\nn = len(ordered)\nmid = n // 2\nprint(\"even sorted:\", ordered)\nprint(\"even mid:\", mid, \"two middles:\", ordered[mid - 1], ordered[mid])\nprint(\"even median:\", (ordered[mid - 1] + ordered[mid]) / 2)",
      "tip": "The odd list has nine values, so n // 2 is 4 and ordered[4] is 5. The even list has ten values, so mid is 5 and the two middles are 11 and 11. Their average is 11.0. The index rule works for both counts without guessing.",
      "output": "odd sorted: [4, 4, 4, 5, 5, 5, 6, 6, 9]\nodd mid: 4 median: 5\neven sorted: [10, 10, 10, 11, 11, 11, 12, 12, 12, 900]\neven mid: 5 two middles: 11 11\neven median: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:depths}}: {{n:3}}, {{n:4}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:4}}, {{n:5}}, {{n:3}}, {{n:5}}, {{n:80}}. Save them as {{v:depths}}. Make {{v:ordered}} = {{fn:sorted}}({{v:depths}}), {{v:heights}} = {{fn:len}}({{v:ordered}}) and {{v:widths}} = {{v:heights}} // {{n:2}}. Show {{s:\"sorted:\"}}, {{v:ordered}}; {{s:\"mid:\"}}, {{v:widths}}; {{s:\"two middles:\"}}, {{v:ordered}}[{{v:widths}} - {{n:1}}], {{v:ordered}}[{{v:widths}}]; and {{s:\"median:\"}}, ({{v:ordered}}[{{v:widths}} - {{n:1}}] + {{v:ordered}}[{{v:widths}}]) / {{n:2}}. Show exactly:\n{{out:sorted: [3, 3, 4, 4, 4, 5, 5, 5, 6, 80]\\nmid: 5 two middles: 4 5\\nmedian: 4.5}}",
    "expected": "sorted: [3, 3, 4, 4, 4, 5, 5, 5, 6, 80]\nmid: 5 two middles: 4 5\nmedian: 4.5",
    "hint": "sorted(depths) gives a new list from small to large. mid = len(ordered) // 2. For an even count, the two middle positions are widths - 1 and widths.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*depths = \[)(?=[^]*ordered = sorted\(depths\))(?=[^]*widths = heights \/\/ 2)(?=[^]*print\("sorted:", ordered\))(?=[^]*print\("mid:", widths, "two middles:", ordered\[widths - 1\], ordered\[widths\]\))(?=[^]*print\("median:", \(ordered\[widths - 1\] \+ ordered\[widths\]\) \/ 2\))/,
      "message": "Print the sorted order, widths index, two middles and median of the ten task depths.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "quartiles by position",
    "ref": {
      "title": "quartiles and IQR",
      "text": "Quartiles use positions on the sorted list. Split the sorted list into a lower half and an upper half, then take the median of each half.",
      "code": "ordered = sorted([4, 1, 3, 2, 5, 1, 4])\nq1 = ordered[1]\nq3 = ordered[5]\nprint(q1, q3, q3 - q1)",
      "line": "Quartiles use positions on the sorted list"
    },
    "lesson": {
      "lead": "Write a small median helper and a quartiles helper. Split the sorted list into the first half and the last half, take the median of each half, and print the sorted list, q1, q3 and iqr = q3 - q1.",
      "steps": [
        "Write median(values) that sorts and handles odd and even counts.",
        "Write quartiles(values) that splits sorted values into two halves of length n // 2.",
        "Print the sorted list, q1, q3 and iqr = q3 - q1."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_valleys = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_valleys - 1] + ordered[raw_valleys]) / 2\n    return ordered[raw_valleys]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nordered = sorted(values)\nq1, q3 = quartiles(values)\niqr = q3 - q1\nprint(\"sorted:\", ordered)\nprint(\"q1:\", q1, \"q3:\", q3)\nprint(\"iqr:\", iqr)",
      "tip": "On the demo list, q1 is 10 and q3 is 12, so the interquartile range is 2. The lower half has the five smallest values and the upper half has the five largest. The huge 900 sits in the upper half but does not move q3 far.",
      "output": "sorted: [10, 10, 10, 11, 11, 11, 12, 12, 12, 900]\nq1: 10 q3: 12\niqr: 2\n"
    },
    "task": "Start from these ten fixed {{v:speeds}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:speeds}}. Define this helper: {{fn:median}}({{v:speeds}}) and also: {{fn:quartiles}}({{v:speeds}}) as in the example. Show {{s:\"sorted:\"}}, {{fn:sorted}}({{v:speeds}}); {{s:\"q1:\"}}, {{v:q1}}, {{s:\"q3:\"}}, {{v:q3}}; and {{s:\"iqr:\"}}, {{v:q3}} - {{v:q1}}. Show exactly:\n{{out:sorted: [5, 5, 6, 6, 6, 7, 7, 7, 8, 120]\\nq1: 6 q3: 7\\niqr: 1}}",
    "expected": "sorted: [5, 5, 6, 6, 6, 7, 7, 7, 8, 120]\nq1: 6 q3: 7\niqr: 1",
    "hint": "median(speeds) returns ordered[mid] for odd n and (ordered[mid - 1] + ordered[mid]) / 2 for even n. quartiles splits ordered into ordered[:half] and ordered[n - half:]. Then q1 = median(ordered[:half]) and q3 = median(ordered[n - half:]).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*speeds = \[)(?=[^]*def median\(speeds\):)(?=[^]*def quartiles\(speeds\):)(?=[^]*half = n \/\/ 2)(?=[^]*q1 = median\(ordered\[:half\]\))(?=[^]*q3 = median\(ordered\[n - half:\]\))(?=[^]*q1, q3 = quartiles\(speeds\))(?=[^]*iqr = q3 - q1)(?=[^]*print\("sorted:", ordered\))(?=[^]*print\("q1:", q1, "q3:", q3\))(?=[^]*print\("iqr:", iqr\))/,
      "message": "Print the sorted list, q1, q3 and interquartile range of the ten task speeds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "fences find outliers",
    "ref": {
      "title": "the fence rule",
      "text": "Use the same median and quartile helpers. Compute the low fence and the high fence, then print the fences and the values that fall below the low fence or above the high fence.",
      "code": "q1, q3, iqr = 10, 12, 2\nprint(q1 - 1.5 * iqr, q3 + 1.5 * iqr)",
      "line": "Use the same median and quartile helpers"
    },
    "lesson": {
      "lead": "Use the same median and quartile helpers. Compute the low fence and the high fence, then print the fences and the values that fall below the low fence or above the high fence.",
      "steps": [
        "Compute q1, q3 and iqr = q3 - q1 from the ten fixed values.",
        "Set low = q1 - 1.5 * iqr and high = q3 + 1.5 * iqr, rounded to two places.",
        "Build outside from the values below low or above high and print both fences and outside."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_dips = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_dips - 1] + ordered[raw_dips]) / 2\n    return ordered[raw_dips]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nq1, q3 = quartiles(values)\niqr = q3 - q1\nlow = round(q1 - 1.5 * iqr, 2)\nhigh = round(q3 + 1.5 * iqr, 2)\noutside = [v for v in values if v < low or v > high]\nprint(\"q1:\", q1, \"q3:\", q3, \"iqr:\", iqr)\nprint(\"low fence:\", low, \"high fence:\", high)\nprint(\"outside:\", outside)",
      "tip": "The demo list has q1 10, q3 12 and iqr 2. The low fence is 7.0 and the high fence is 15.0. Only 900 is outside, because it is far above 15.0. The other nine values all sit inside the fences.",
      "output": "q1: 10 q3: 12 iqr: 2\nlow fence: 7.0 high fence: 15.0\noutside: [900]\n"
    },
    "task": "Start from these ten fixed {{v:distances}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:distances}}. Define this helper: {{fn:median}}({{v:distances}}) and also: {{fn:quartiles}}({{v:distances}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:spans}} = {{fn:round}}({{v:q1}} - {{n:1.5}} * {{v:iqr}}, {{n:2}}) and {{v:ranges}} = {{fn:round}}({{v:q3}} + {{n:1.5}} * {{v:iqr}}, {{n:2}}). Set {{v:outside}} = [{{v:v}} {{v:for}} {{v:v}} {{v:in}} {{v:distances}} {{v:if}} {{v:v}} < {{v:spans}} {{v:or}} {{v:v}} > {{v:ranges}}]. Show {{s:\"q1:\"}}, {{v:q1}}, {{s:\"q3:\"}}, {{v:q3}}, {{s:\"iqr:\"}}, {{v:iqr}}; {{s:\"low fence:\"}}, {{v:spans}}, {{s:\"high fence:\"}}, {{v:ranges}}; and {{s:\"outside:\"}}, {{v:outside}}. Show exactly:\n{{out:q1: 6 q3: 7 iqr: 1\\nlow fence: 4.5 high fence: 8.5\\noutside: [120]}}",
    "expected": "q1: 6 q3: 7 iqr: 1\nlow fence: 4.5 high fence: 8.5\noutside: [120]",
    "hint": "Use 1.5 * iqr, not 1.5 * q3. A value is outside when v < spans or v > ranges. The value equal to a fence stays inside.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*distances = \[)(?=[^]*def median\(distances\):)(?=[^]*def quartiles\(distances\):)(?=[^]*spans = round\(q1 - 1\.5 \* iqr, 2\))(?=[^]*ranges = round\(q3 \+ 1\.5 \* iqr, 2\))(?=[^]*outside = \[v for v in distances if v < spans or v > ranges\])(?=[^]*print\("q1:", q1, "q3:", q3, "iqr:", iqr\))(?=[^]*print\("low fence:", spans, "high fence:", ranges\))(?=[^]*print\("outside:", outside\))/,
      "message": "Compute the lower and upper fences on the ten task distances and print the values outside them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "short list fence check",
    "intro": "No new words. Pick nine numbers, build fences and list the values outside.",
    "task": "Pick {{n:9}} numbers of your own and save them in a list called {{v:values}}. Include at least one very small or very large number if you like. Define {{fn:median}} and {{fn:quartiles}} helpers as in the lesson. Set {{v:q1}}, {{v:q3}} = {{fn:quartiles}}({{v:values}}), {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:low}} = {{fn:round}}({{v:q1}} - {{n:1.5}} * {{v:iqr}}, {{n:2}}) and {{v:high}} = {{fn:round}}({{v:q3}} + {{n:1.5}} * {{v:iqr}}, {{n:2}}). Set {{v:outside}} to the values below {{v:low}} or above {{v:high}}. Print the sorted list, the mean rounded to {{n:2}} places, the median, q1, q3 and iqr, the two fences, and the outside list with its count. Print labels like sorted:, mean:, median:, q1: q3: iqr:, low fence:, high fence:, outside: and count:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+median\s*\()(?=[\s\S]*def\s+quartiles\s*\()(?=[\s\S]*1\.5\s*\*\s*iqr)(?=[\s\S]*\bprint\s*\()/,
      "message": "Write median and quartiles helpers, use 1.5 * iqr for both fences, then print the full labelled report."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "count the outliers",
    "ref": {
      "title": "count outliers",
      "text": "A list comprehension can pick out every value outside the fences. Print the list of outlier values and the count.",
      "code": "outside = [v for v in [1, 2, 3, 20] if v < 0 or v > 10]\nprint(outside, len(outside))",
      "line": "A list comprehension can pick out every value outside the fences"
    },
    "lesson": {
      "lead": "Use the fence rule on a fresh ten-number list. Build a list of values below the low fence or above the high fence, then print the outlier values and the count.",
      "steps": [
        "Write median and quartiles helpers, then compute q1, q3, iqr, low and high.",
        "Build outside = [v for v in values if v < low or v > high].",
        "Print outside and its length as the outlier count."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_spikes = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_spikes - 1] + ordered[raw_spikes]) / 2\n    return ordered[raw_spikes]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nq1, q3 = quartiles(values)\niqr = q3 - q1\nlow = round(q1 - 1.5 * iqr, 2)\nhigh = round(q3 + 1.5 * iqr, 2)\noutside = [v for v in values if v < low or v > high]\nprint(\"fences:\", low, high)\nprint(\"outliers:\", outside)\nprint(\"count:\", len(outside))",
      "tip": "The fences are 7.0 and 15.0. Only 900 is outside, so the outlier list is [900] and the count is 1. The count alone would not tell you which row to check, so print the values too.",
      "output": "fences: 7.0 15.0\noutliers: [900]\ncount: 1\n"
    },
    "task": "Start from these ten fixed {{v:marks}}: {{n:1}}, {{n:20}}, {{n:21}}, {{n:22}}, {{n:20}}, {{n:21}}, {{n:22}}, {{n:20}}, {{n:21}}, {{n:900}}. Save them as {{v:marks}}. Define this helper: {{fn:median}}({{v:marks}}) and also: {{fn:quartiles}}({{v:marks}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:grades}} = {{fn:round}}({{v:q1}} - {{n:1.5}} * {{v:iqr}}, {{n:2}}) and {{v:ages}} = {{fn:round}}({{v:q3}} + {{n:1.5}} * {{v:iqr}}, {{n:2}}). Set {{v:outside}} = [{{v:v}} {{v:for}} {{v:v}} {{v:in}} {{v:marks}} {{v:if}} {{v:v}} < {{v:grades}} {{v:or}} {{v:v}} > {{v:ages}}]. Show {{s:\"fences:\"}}, {{v:grades}}, {{v:ages}}; {{s:\"outliers:\"}}, {{v:outside}}; and {{s:\"count:\"}}, {{fn:len}}({{v:outside}}). Show exactly:\n{{out:fences: 17.0 25.0\\noutliers: [1, 900]\\ncount: 2}}",
    "expected": "fences: 17.0 25.0\noutliers: [1, 900]\ncount: 2",
    "hint": "This task list has one tiny value and one huge value. Both can be outside the fences. Check v < grades first and v > ages second in the same condition.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*marks = \[)(?=[^]*def median\(marks\):)(?=[^]*def quartiles\(marks\):)(?=[^]*grades = round\(q1 - 1\.5 \* iqr, 2\))(?=[^]*ages = round\(q3 \+ 1\.5 \* iqr, 2\))(?=[^]*outside = \[v for v in marks if v < grades or v > ages\])(?=[^]*print\("fences:", grades, ages\))(?=[^]*print\("outliers:", outside\))(?=[^]*print\("count:", len\(outside\)\))/,
      "message": "Print the fences, outlier marks and outlier count for the ten task marks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "your own column report",
    "ref": {
      "title": "labelled column report",
      "text": "A short report puts the facts in labelled lines. One loop can find the smallest value, the largest value and the total.",
      "code": "values = [2, 4, 4, 5]\nprint(\"min:\", min(values), \"max:\", max(values))",
      "line": "A short report puts the facts in labelled lines"
    },
    "lesson": {
      "lead": "Write one report for a hard-coded column. Use one loop over the values to track the smallest value, the largest value and the total. Then print labelled lines for min, max, mean, median, q1, q3, iqr and both fences.",
      "steps": [
        "Set smallest = values[0], largest = values[0] and total = 0.",
        "Use one for loop over values to update smallest, largest and total.",
        "Print min, max, mean, median, q1, q3, iqr and both fences as labelled lines."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    raw_surges = len(ordered)\n    raw_drifts = raw_surges // 2\n    if raw_surges % 2 == 0:\n        return (ordered[raw_drifts - 1] + ordered[raw_drifts]) / 2\n    return ordered[raw_drifts]\ndef quartiles(values):\n    ordered = sorted(values)\n    raw_surges = len(ordered)\n    half = raw_surges // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[raw_surges - half:])\n    return q1, q3\nsmallest = values[0]\nlargest = values[0]\ntotal = 0\nfor v in values:\n    if v < smallest:\n        smallest = v\n    if v > largest:\n        largest = v\n    total = total + v\nq1, q3 = quartiles(values)\niqr = q3 - q1\nraw_swings = round(q1 - 1.5 * iqr, 2)\nraw_waves = round(q3 + 1.5 * iqr, 2)\nprint(\"min:\", smallest)\nprint(\"max:\", largest)\nprint(\"mean:\", round(total / len(values), 2))\nprint(\"median:\", median(values))\nprint(\"q1:\", q1, \"q3:\", q3)\nprint(\"iqr:\", iqr)\nprint(\"low fence:\", raw_swings, \"high fence:\", raw_waves)",
      "tip": "The demo report prints min 10, max 900, mean 99.9, median 11, q1 10, q3 12, iqr 2 and fences 7.0 and 15.0. One loop collects min, max and total, while the sorted helpers give the median and quartiles.",
      "output": "min: 10\nmax: 900\nmean: 99.9\nmedian: 11.0\nq1: 10 q3: 12\niqr: 2\nlow fence: 7.0 high fence: 15.0\n"
    },
    "task": "Pick at least six numbers you like, including one unusual value, and set {{v:values}} to your list. Use one loop to find the smallest, largest and total. Then print your sorted list, the smallest, the largest, the mean rounded to two places and the median, each with your own label using {{fn:print}}.",
    "expected": "",
    "hint": "Set values to your own numbers, loop once for smallest, largest and total, then print the sorted list, mean and median.",
    "intro": "Choose your own list of numbers and report its spread with one loop.",
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "drop outlier rows",
    "ref": {
      "title": "the drop fix",
      "text": "One honest fix is to drop the outlier rows. Keep only values inside the fences and compute the mean again.",
      "code": "kept = [v for v in [1, 2, 2, 3, 20] if v <= 10]\nprint(sum(kept) / len(kept))",
      "line": "One honest fix is to drop the outlier rows"
    },
    "lesson": {
      "lead": "Compute the fences on the fixed column. Drop every value below the low fence or above the high fence, then print the original mean, the number of rows left and the mean after dropping.",
      "steps": [
        "Compute q1, q3, iqr, low and high from the ten fixed values.",
        "Set dropped = [v for v in values if not (v < low or v > high)].",
        "Print the original mean, len(dropped) and the mean of dropped rounded to two places."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_tides = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_tides - 1] + ordered[raw_tides]) / 2\n    return ordered[raw_tides]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nq1, q3 = quartiles(values)\niqr = q3 - q1\nlow = round(q1 - 1.5 * iqr, 2)\nhigh = round(q3 + 1.5 * iqr, 2)\ndropped = [v for v in values if not (v < low or v > high)]\nmean_before = round(sum(values) / len(values), 2)\nmean_after = round(sum(dropped) / len(dropped), 2)\nprint(\"mean before:\", mean_before)\nprint(\"rows left:\", len(dropped))\nprint(\"mean after drop:\", mean_after)",
      "tip": "Dropping the single 900 leaves the nine close values. The mean moves from 99.9 to 11.0, and 9 rows remain. Dropping changes the row count, so report that count beside the new mean.",
      "output": "mean before: 99.9\nrows left: 9\nmean after drop: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:rates}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:rates}}. Define this helper: {{fn:median}}({{v:rates}}) and also: {{fn:quartiles}}({{v:rates}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}}, {{v:loads}} and {{v:doses}}. Set {{v:dropped}} = [{{v:v}} {{v:for}} {{v:v}} {{v:in}} {{v:rates}} {{v:if}} {{v:not}} ({{v:v}} < {{v:loads}} {{v:or}} {{v:v}} > {{v:doses}})]. Show {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:rates}}) / {{fn:len}}({{v:rates}}), {{n:2}}); {{s:\"rows left:\"}}, {{fn:len}}({{v:dropped}}); and {{s:\"mean after drop:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped}}) / {{fn:len}}({{v:dropped}}), {{n:2}}). Show exactly:\n{{out:mean before: 17.7\\nrows left: 9\\nmean after drop: 6.33}}",
    "expected": "mean before: 17.7\nrows left: 9\nmean after drop: 6.33",
    "hint": "The condition not (v < loads or v > doses) keeps rates from loads to doses inclusive. Compute the mean of dropped with sum(dropped) / len(dropped).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rates = \[)(?=[^]*def median\(rates\):)(?=[^]*def quartiles\(rates\):)(?=[^]*loads = round\(q1 - 1\.5 \* iqr, 2\))(?=[^]*doses = round\(q3 \+ 1\.5 \* iqr, 2\))(?=[^]*dropped = \[v for v in rates if not \(v < loads or v > doses\)\])(?=[^]*mean_before = round\(sum\(rates\) \/ len\(rates\), 2\))(?=[^]*mean_after = round\(sum\(dropped\) \/ len\(dropped\), 2\))(?=[^]*print\("mean before:", mean_before\))(?=[^]*print\("rows left:", len\(dropped\)\))(?=[^]*print\("mean after drop:", mean_after\))/,
      "message": "Drop rates outside the fences and print the mean before, rows left and mean after the drop.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "cap at the fence",
    "ref": {
      "title": "the cap fix",
      "text": "The other honest fix is to cap an outlier at the nearest fence. Keep the row and replace a value above the high fence with the high fence, or a value below the low fence with the low fence.",
      "code": "low, high = 0, 10\ncapped = [min(max(v, low), high) for v in [1, 2, 3, 20]]\nprint(capped)",
      "line": "The other honest fix is to cap an outlier at the nearest fence"
    },
    "lesson": {
      "lead": "Cap every value at the fences without removing any row. Count how many values changed, then print the mean before, the number capped and the mean after capping.",
      "steps": [
        "Compute the fences from the ten fixed values.",
        "Set capped = [min(max(v, low), high) for v in values].",
        "Count changed values and print the mean before, the capped count and the mean after cap."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_currents = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_currents - 1] + ordered[raw_currents]) / 2\n    return ordered[raw_currents]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nq1, q3 = quartiles(values)\niqr = q3 - q1\nlow = round(q1 - 1.5 * iqr, 2)\nhigh = round(q3 + 1.5 * iqr, 2)\ncapped = [min(max(v, low), high) for v in values]\nchanged = sum(1 for v in values if v < low or v > high)\nprint(\"mean before:\", round(sum(values) / len(values), 2))\nprint(\"values capped:\", changed)\nprint(\"mean after cap:\", round(sum(capped) / len(capped), 2))",
      "tip": "Only 900 changes: it becomes 15.0. All 10 rows stay, and the mean moves from 99.9 to 11.4. Capping keeps the row and limits how far one value can pull the mean.",
      "output": "mean before: 99.9\nvalues capped: 1\nmean after cap: 11.4\n"
    },
    "task": "Start from these ten fixed {{v:offsets}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:offsets}}. Define this helper: {{fn:median}}({{v:offsets}}) and also: {{fn:quartiles}}({{v:offsets}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}}, {{v:shifts}} and {{v:gains}}. Set {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:drops}}, {{v:shifts}}), {{v:gains}}) {{v:for}} {{v:drops}} {{v:in}} {{v:offsets}}]. Count {{v:changed}} = {{fn:sum}}({{n:1}} for {{v:drops}} in {{v:offsets}} if {{v:drops}} < {{v:shifts}} or {{v:drops}} > {{v:gains}}). Show {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:offsets}}) / {{fn:len}}({{v:offsets}}), {{n:2}}); {{s:\"values capped:\"}}, {{v:changed}}; and {{s:\"mean after cap:\"}}, {{fn:round}}({{fn:sum}}({{v:capped}}) / {{fn:len}}({{v:capped}}), {{n:2}}). Show exactly:\n{{out:mean before: 17.7\\nvalues capped: 1\\nmean after cap: 6.55}}",
    "expected": "mean before: 17.7\nvalues capped: 1\nmean after cap: 6.55",
    "hint": "min(max(drops, shifts), gains) pushes a value up to shifts when it is too small and down to gains when it is too large. Every other value stays the same.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*offsets = \[)(?=[^]*def median\(offsets\):)(?=[^]*def quartiles\(offsets\):)(?=[^]*shifts = round\(q1 - 1\.5 \* iqr, 2\))(?=[^]*gains = round\(q3 \+ 1\.5 \* iqr, 2\))(?=[^]*capped = \[min\(max\(drops, shifts\), gains\) for drops in offsets\])(?=[^]*changed = sum\(1 for drops in offsets if drops < shifts or drops > gains\))(?=[^]*print\("mean before:", round\(sum\(offsets\) \/ len\(offsets\), 2\)\))(?=[^]*print\("values capped:", changed\))(?=[^]*print\("mean after cap:", round\(sum\(capped\) \/ len\(capped\), 2\)\))/,
      "message": "Cap the values at the fences and print the mean before, number capped and mean after capping.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "two fixes side by side",
    "ref": {
      "title": "drop and cap side by side",
      "text": "Drop and cap answer different questions. Drop asks what the remaining rows say.",
      "code": "print(\"drop mean:\", 11.0, \"cap mean:\", 11.4)",
      "line": "Drop and cap answer different questions"
    },
    "lesson": {
      "lead": "Use the same ten fixed values and compute both fixes. Print the original mean first, then print the drop mean and the cap mean on one line side by side.",
      "steps": [
        "Compute the fences and build dropped and capped.",
        "Compute the mean of the original values, dropped and capped.",
        "Print original mean, then print the drop mean and cap mean on the same line."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    raw_pulses = n // 2\n    if n % 2 == 0:\n        return (ordered[raw_pulses - 1] + ordered[raw_pulses]) / 2\n    return ordered[raw_pulses]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\nq1, q3 = quartiles(values)\niqr = q3 - q1\nraw_beams = round(q1 - 1.5 * iqr, 2)\nraw_flares = round(q3 + 1.5 * iqr, 2)\ndropped = [v for v in values if not (v < raw_beams or v > raw_flares)]\ncapped = [min(max(v, raw_beams), raw_flares) for v in values]\nprint(\"original mean:\", round(sum(values) / len(values), 2))\nprint(\"drop mean:\", round(sum(dropped) / len(dropped), 2), \"cap mean:\", round(sum(capped) / len(capped), 2))",
      "tip": "The original mean is 99.9. On the next line the drop mean is 11.0 and the cap mean is 11.4. The gap shows that capping leaves the capped value in the calculation while dropping removes it.",
      "output": "original mean: 99.9\ndrop mean: 11.0 cap mean: 11.4\n"
    },
    "task": "Start from these ten fixed {{v:peaks}}: {{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:6}}, {{n:7}}, {{n:5}}, {{n:7}}, {{n:120}}. Save them as {{v:peaks}}. Define this helper: {{fn:median}}({{v:peaks}}) and also: {{fn:quartiles}}({{v:peaks}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}}, {{v:valleys}} and {{v:dips}}. Create {{v:dropped}} = [{{v:spikes}} {{v:for}} {{v:spikes}} {{v:in}} {{v:peaks}} {{v:if}} {{v:not}} ({{v:spikes}} < {{v:valleys}} {{v:or}} {{v:spikes}} > {{v:dips}})] and {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:spikes}}, {{v:valleys}}), {{v:dips}}) {{v:for}} {{v:spikes}} {{v:in}} {{v:peaks}}]. Show {{s:\"original mean:\"}}, {{fn:round}}({{fn:sum}}({{v:peaks}}) / {{fn:len}}({{v:peaks}}), {{n:2}}) and then show {{s:\"drop mean:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped}}) / {{fn:len}}({{v:dropped}}), {{n:2}}), {{s:\"cap mean:\"}}, {{fn:round}}({{fn:sum}}({{v:capped}}) / {{fn:len}}({{v:capped}}), {{n:2}}) on one line {{v:side}} by {{v:side}}. Show exactly:\n{{out:original mean: 17.7\\ndrop mean: 6.33 cap mean: 6.55}}",
    "expected": "original mean: 17.7\ndrop mean: 6.33 cap mean: 6.55",
    "hint": "Keep dropped and capped as two separate lists. Round each mean to two places and print both values after the same print call so they sit side by side.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*peaks = \[)(?=[^]*def median\(peaks\):)(?=[^]*def quartiles\(peaks\):)(?=[^]*dropped = \[spikes for spikes in peaks if not \(spikes < valleys or spikes > dips\)\])(?=[^]*capped = \[min\(max\(spikes, valleys\), dips\) for spikes in peaks\])(?=[^]*print\("original mean:", round\(sum\(peaks\) \/ len\(peaks\), 2\)\))(?=[^]*print\("drop mean:", round\(sum\(dropped\) \/ len\(dropped\), 2\), "cap mean:", round\(sum\(capped\) \/ len\(capped\), 2\)\))/,
      "message": "Print the original mean and the drop and cap means side by side.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "loop column and two fixes",
    "intro": "No new words. Pick ten numbers, loop for the ends and compare drop with cap.",
    "task": "Pick {{n:10}} numbers of your own and save them in a list called {{v:values}}. Define {{fn:median}} and {{fn:quartiles}} helpers as in the lesson. Use one loop over {{v:values}} to set {{v:smallest}} and {{v:largest}}, both starting at {{v:values}}[{{n:0}}], and {{v:total}} starting at {{n:0}}. Set {{v:q1}}, {{v:q3}} = {{fn:quartiles}}({{v:values}}), {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:low}} = {{fn:round}}({{v:q1}} - {{n:1.5}} * {{v:iqr}}, {{n:2}}) and {{v:high}} = {{fn:round}}({{v:q3}} + {{n:1.5}} * {{v:iqr}}, {{n:2}}). Set {{v:outside}} to values outside the fences, {{v:dropped}} to values inside them and {{v:capped}} to each value pushed into the fences with {{fn:min}} and {{fn:max}}. Print smallest and largest, mean, median, the fences, outside and its count, then the drop mean and cap mean rounded to two places. Print labels like smallest:, mean:, low fence:, outside: and drop mean:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+median\s*\()(?=[\s\S]*for\s+\w+\s+in\s+values\s*:)(?=[\s\S]*min\s*\(\s*max\s*\()(?=[\s\S]*not\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Loop once over values for smallest, largest and total, then build the dropped and capped lists and print both means."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "named rows of data",
    "ref": {
      "title": "named rows",
      "text": "Real tables keep a name beside each amount. Store each row as a pair (name, amount).",
      "code": "rows = [(\"Ada\", 10), (\"Ben\", 11)]\nprint(rows[0][0], rows[0][1])",
      "line": "Real tables keep a name beside each amount"
    },
    "lesson": {
      "lead": "Store ten named rows as (name, amount) pairs. Build a names list and an amounts list with list comprehensions. Print the row count, first row, last row, names and amounts.",
      "steps": [
        "Store the ten rows as a list of (name, amount) pairs.",
        "Set names = [row[0] for row in rows] and amounts = [row[1] for row in rows].",
        "Print rows count, first row, last row, names and amounts."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\nnames = [row[0] for row in rows]\namounts = [row[1] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"first:\", rows[0])\nprint(\"last:\", rows[-1])\nprint(\"names:\", names)\nprint(\"amounts:\", amounts)",
      "tip": "The rows keep the name and amount together. names holds the labels and amounts holds the numbers. The huge value belongs to Jon, and the last row is (\"Jon\", 900). Splitting the columns makes the fence steps easy to apply.",
      "output": "rows: 10\nfirst: ('Ada', 10)\nlast: ('Jon', 900)\nnames: ['Ada', 'Ben', 'Cara', 'Dan', 'Eli', 'Fay', 'Gus', 'Hana', 'Ivy', 'Jon']\namounts: [10, 11, 12, 10, 12, 11, 10, 12, 11, 900]\n"
    },
    "task": "Start from these ten fixed {{v:surges}} with a {{v:drifts}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:surges}}. Set {{v:swings}} = [{{v:waves}}[{{n:0}}] {{v:for}} {{v:waves}} {{v:in}} {{v:surges}}] and {{v:amounts}} = [{{v:waves}}[{{n:1}}] {{v:for}} {{v:waves}} {{v:in}} {{v:surges}}]. Show {{s:\"rows:\"}}, {{fn:len}}({{v:surges}}); {{s:\"first:\"}}, {{v:surges}}[{{n:0}}]; {{s:\"last:\"}}, {{v:surges}}[{{n:-1}}]; {{s:\"names:\"}}, {{v:swings}}; and {{s:\"amounts:\"}}, {{v:amounts}}. Show exactly:\n{{out:rows: 10\\nfirst: ('ann', 5)\\nlast: ('jo', 120)\\nnames: ['ann', 'bo', 'cy', 'di', 'ed', 'fi', 'gu', 'hal', 'ivy', 'jo']\\namounts: [5, 6, 6, 7, 8, 6, 7, 5, 7, 120]}}",
    "expected": "rows: 10\nfirst: ('ann', 5)\nlast: ('jo', 120)\nnames: ['ann', 'bo', 'cy', 'di', 'ed', 'fi', 'gu', 'hal', 'ivy', 'jo']\namounts: [5, 6, 6, 7, 8, 6, 7, 5, 7, 120]",
    "hint": "waves[0] is the name and waves[1] is the amount. Build the two lists with one comprehension each. Print surges[0] and surges[-1] to see the pair form.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*surges = \[)(?=[^]*swings = \[waves\[0\] for waves in surges\])(?=[^]*amounts = \[waves\[1\] for waves in surges\])(?=[^]*print\("rows:", len\(surges\)\))(?=[^]*print\("first:", surges\[0\]\))(?=[^]*print\("last:", surges\[-1\]\))(?=[^]*print\("names:", swings\))(?=[^]*print\("amounts:", amounts\))/,
      "message": "Store ten named surges, split swings and amounts, and print the count, first row, last row and both lists.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "find the largest row",
    "ref": {
      "title": "find the huge row",
      "text": "A loop can find which named row carries the largest amount. Keep the whole row as the best row, then print its name and amount.",
      "code": "rows = [(\"Ada\", 10), (\"Jon\", 900)]\nbiggest = rows[0]\nfor row in rows:\n    if row[1] > biggest[1]:\n        biggest = row\nprint(biggest)",
      "line": "A loop can find which named row carries the largest amount"
    },
    "lesson": {
      "lead": "Loop through the named rows and keep the row with the largest amount. Print its name and amount and the mean of all amounts.",
      "steps": [
        "Start biggest = rows[0] and set amounts = [row[1] for row in rows].",
        "Loop through rows and replace biggest when row[1] > biggest[1].",
        "Print the largest row name and amount and the mean of amounts."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\namounts = [row[1] for row in rows]\nbiggest = rows[0]\nfor row in rows:\n    if row[1] > biggest[1]:\n        biggest = row\nprint(\"largest row:\", biggest[0], biggest[1])\nprint(\"mean with it:\", round(sum(amounts) / len(amounts), 2))",
      "tip": "The largest row is Jon with 900. The mean of all ten amounts is 99.9. The loop keeps the whole pair, so the name comes with the amount and you can go and check that row.",
      "output": "largest row: Jon 900\nmean with it: 99.9\n"
    },
    "task": "Start from these ten fixed {{v:tides}} with a {{v:currents}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:tides}}. Set {{v:amounts}} = [{{v:pulses}}[{{n:1}}] {{v:for}} {{v:pulses}} {{v:in}} {{v:tides}}]. Start {{v:biggest}} = {{v:tides}}[{{n:0}}], loop over {{v:tides}}, and replace {{v:biggest}} when {{v:pulses}}[{{n:1}}] > {{v:biggest}}[{{n:1}}]. Show {{s:\"largest row:\"}}, {{v:biggest}}[{{n:0}}], {{v:biggest}}[{{n:1}}] and {{s:\"mean with it:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}). Show exactly:\n{{out:largest row: jo 120\\nmean with it: 17.7}}",
    "expected": "largest row: jo 120\nmean with it: 17.7",
    "hint": "Compare against biggest[1], not against a separate number. When pulses[1] is larger, biggest = pulses keeps both the name and the amount.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*tides = \[)(?=[^]*amounts = \[pulses\[1\] for pulses in tides\])(?=[^]*biggest = tides\[0\])(?=[^]*for pulses in tides:)(?=[^]*if pulses\[1\] > biggest\[1\]:)(?=[^]*biggest = pulses)(?=[^]*print\("largest row:", biggest\[0\], biggest\[1\]\))(?=[^]*print\("mean with it:", round\(sum\(amounts\) \/ len\(amounts\), 2\)\))/,
      "message": "Find the largest named pulses with a loop and print its name, amount and the column mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a tiny row pulls too",
    "ref": {
      "title": "very small outliers",
      "text": "A very small value pulls the mean down just as a huge value pulls it up. The median still sits with the middle of the close values.",
      "code": "values = [1, 20, 21]\nprint(sum(values) / len(values), sorted(values)[1])",
      "line": "A very small value pulls the mean down just as a huge value pulls it up"
    },
    "lesson": {
      "lead": "Use a list where nine numbers sit close and one number is very small. Sort the list, compute the median from the two middle values and print the sorted list, the mean and the median.",
      "steps": [
        "Store the ten fixed values and sort them into ordered.",
        "Compute the mean rounded to two places and the median from the two middle values.",
        "Print the sorted list, the mean and the median."
      ],
      "code": "values = [1, 20, 21, 22, 20, 21, 22, 20, 21, 22]\n\nordered = sorted(values)\nn = len(ordered)\nnext_readings = n // 2\nmedian = (ordered[next_readings - 1] + ordered[next_readings]) / 2\nprint(\"sorted:\", ordered)\nprint(\"mean:\", round(sum(values) / len(values), 2))\nprint(\"median:\", median)",
      "tip": "The median is 21.0, where most of the close values sit. The mean is 19.0, pulled down by the single 1. A tiny value is an outlier too, so check it with the same fence rule.",
      "output": "sorted: [1, 20, 20, 20, 21, 21, 21, 22, 22, 22]\nmean: 19.0\nmedian: 21.0\n"
    },
    "task": "Start from these ten fixed {{v:beams}}: {{n:2}}, {{n:40}}, {{n:41}}, {{n:42}}, {{n:40}}, {{n:41}}, {{n:42}}, {{n:40}}, {{n:41}}, {{n:42}}. Save them as {{v:beams}}. Sort them into {{v:ordered}} and compute the {{fn:median}} from the two middle {{v:beams}}. Show {{s:\"sorted:\"}}, {{v:ordered}}; {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:beams}}) / {{fn:len}}({{v:beams}}), {{n:2}}); and {{s:\"median:\"}}, {{fn:median}}. Show exactly:\n{{out:sorted: [2, 40, 40, 40, 41, 41, 41, 42, 42, 42]\\nmean: 37.1\\nmedian: 41.0}}",
    "expected": "sorted: [2, 40, 40, 40, 41, 41, 41, 42, 42, 42]\nmean: 37.1\nmedian: 41.0",
    "hint": "The tiny value sits at the left end after sorting. The median still uses ordered[mid - 1] and ordered[mid]. Round the mean to two places.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*beams = \[)(?=[^]*ordered = sorted\(beams\))(?=[^]*mid = n \/\/ 2)(?=[^]*median = \(ordered\[mid - 1\] \+ ordered\[mid\]\) \/ 2)(?=[^]*print\("sorted:", ordered\))(?=[^]*print\("mean:", round\(sum\(beams\) \/ len\(beams\), 2\)\))(?=[^]*print\("median:", median\))/,
      "message": "Print the sorted list, mean and median for ten beams with one tiny outlier.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "median helper function",
    "ref": {
      "title": "a median helper",
      "text": "Turn the middle rule into a helper function.",
      "code": "def median(values):\n    ordered = sorted(values)\n    return ordered[len(ordered) // 2]\nprint(median([3, 1, 2]))",
      "line": "Turn the middle rule into a helper function"
    },
    "lesson": {
      "lead": "Write a reusable median(values) function that works for odd and even counts. Test it on one odd list and one even list, and print the sorted list and median for each.",
      "steps": [
        "Inside median(values), set ordered = sorted(values), n = len(ordered) and mid = n // 2.",
        "If n % 2 == 0, return the average of ordered[mid - 1] and ordered[mid]; otherwise return ordered[mid].",
        "Print the sorted list and median for an odd test list and an even test list."
      ],
      "code": "odd = [9, 4, 5, 6, 4, 5, 5, 6, 4]\neven = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    mid = n // 2\n    if n % 2 == 0:\n        return (ordered[mid - 1] + ordered[mid]) / 2\n    return ordered[mid]\nprint(\"odd sorted:\", sorted(odd))\nprint(\"odd median:\", median(odd))\nprint(\"even sorted:\", sorted(even))\nprint(\"even median:\", median(even))",
      "tip": "The odd list returns 5, the value at index 4 after sorting. The even list returns 11.0, the average of the two middle values 11 and 11. The same helper now works in every outlier report.",
      "output": "odd sorted: [4, 4, 4, 5, 5, 5, 6, 6, 9]\nodd median: 5\neven sorted: [10, 10, 10, 11, 11, 11, 12, 12, 12, 900]\neven median: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:flares}}: {{n:12}}, {{n:15}}, {{n:14}}, {{n:13}}, {{n:15}}, {{n:14}}, {{n:13}}, {{n:12}}, {{n:15}}, {{n:400}}. Save them as {{v:amounts}}. Define this helper: {{fn:median}}({{v:flares}}): sort into {{v:ordered}}, set {{v:my_readings}} = {{fn:len}}({{v:ordered}}) and {{v:my_levels}} = {{v:my_readings}} // {{n:2}}, return the average of {{v:ordered}}[{{v:my_levels}} - {{n:1}}] and {{v:ordered}}[{{v:my_levels}}] when {{v:my_readings}} % {{n:2}} == {{n:0}}, otherwise return {{v:ordered}}[{{v:my_levels}}]. Show {{s:\"even median:\"}}, {{fn:median}}({{v:amounts}}) and {{s:\"odd median:\"}}, {{fn:median}}([{{n:7}}, {{n:2}}, {{n:3}}, {{n:9}}, {{n:4}}]). Show exactly:\n{{out:even median: 14.0\\nodd median: 4}}",
    "expected": "even median: 14.0\nodd median: 4",
    "hint": "Check the even case before returning the single middle. The odd test list [7, 2, 3, 9, 4] sorts to [2, 3, 4, 7, 9], so its median is 4.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*amounts = \[)(?=[^]*def median\(flares\):)(?=[^]*ordered = sorted\(flares\))(?=[^]*my_levels = my_readings \/\/ 2)(?=[^]*if my_readings % 2 == 0:)(?=[^]*return \(ordered\[my_levels - 1\] \+ ordered\[my_levels\]\) \/ 2)(?=[^]*return ordered\[my_levels\])(?=[^]*print\("even median:", median\(amounts\)\))(?=[^]*print\("odd median:", median\(\[7, 2, 3, 9, 4\]\)\))/,
      "message": "Write a median helper for odd and even counts and test it on two lists.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "fence helper function",
    "ref": {
      "title": "a fence helper",
      "text": "Write median, quartiles and fences helpers. Call fences(values) to get the low and high fences, build the outside list, and print the fences and the outside values.",
      "code": "q1, q3 = 10, 12\niqr = q3 - q1\nprint(q1 - 1.5 * iqr, q3 + 1.5 * iqr)",
      "line": "Write median, quartiles and fences helpers"
    },
    "lesson": {
      "lead": "Write median, quartiles and fences helpers. Call fences(values) to get the low and high fences, build the outside list, and print the fences and the outside values.",
      "steps": [
        "Write median(values) and quartiles(values).",
        "Write fences(values) that computes iqr and returns round(q1 - 1.5 * iqr, 2), round(q3 + 1.5 * iqr, 2).",
        "Call low, high = fences(values), build outside and print both fences and outside."
      ],
      "code": "values = [10, 11, 12, 11, 10, 12, 11, 10, 12, 900]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    next_levels = n // 2\n    if n % 2 == 0:\n        return (ordered[next_levels - 1] + ordered[next_levels]) / 2\n    return ordered[next_levels]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\nlow, high = fences(values)\noutside = [v for v in values if v < low or v > high]\nprint(\"low fence:\", low, \"high fence:\", high)\nprint(\"outside:\", outside)",
      "tip": "The helper returns 7.0 and 15.0 on the demo list. outside prints [900]. Once fences is written, the report step is one call, and every later table uses the same rule.",
      "output": "low fence: 7.0 high fence: 15.0\noutside: [900]\n"
    },
    "task": "Start from these ten fixed {{v:my_depths}}: {{n:20}}, {{n:21}}, {{n:22}}, {{n:21}}, {{n:20}}, {{n:22}}, {{n:21}}, {{n:20}}, {{n:22}}, {{n:700}}. Save them as {{v:my_depths}}. Define this helper: {{fn:median}}({{v:my_depths}}), {{fn:quartiles}}({{v:my_depths}}) and also: {{fn:fences}}({{v:my_depths}}), where {{fn:fences}} computes {{v:iqr}} = {{v:q3}} - {{v:q1}} and returns the value: {{fn:round}}({{v:q1}} - {{n:1.5}} * {{v:iqr}}, {{n:2}}), {{fn:round}}({{v:q3}} + {{n:1.5}} * {{v:iqr}}, {{n:2}}). Set {{v:my_heights}}, {{v:my_widths}} = {{fn:fences}}({{v:my_depths}}) and {{v:outside}} = [{{v:my_speeds}} {{v:for}} {{v:my_speeds}} {{v:in}} {{v:my_depths}} {{v:if}} {{v:my_speeds}} < {{v:my_heights}} {{v:or}} {{v:my_speeds}} > {{v:my_widths}}]. Show {{s:\"low fence:\"}}, {{v:my_heights}}, {{s:\"high fence:\"}}, {{v:my_widths}} and {{s:\"outside:\"}}, {{v:outside}}. Show exactly:\n{{out:low fence: 17.0 high fence: 25.0\\noutside: [700]}}",
    "expected": "low fence: 17.0 high fence: 25.0\noutside: [700]",
    "hint": "Keep the return order my_heights, my_widths. Call fences(my_depths) once and unpack both values. Build outside after the call.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_depths = \[)(?=[^]*def median\(my_depths\):)(?=[^]*def quartiles\(my_depths\):)(?=[^]*def fences\(my_depths\):)(?=[^]*my_heights = round\(q1 - 1\.5 \* iqr, 2\))(?=[^]*my_widths = round\(q3 \+ 1\.5 \* iqr, 2\))(?=[^]*return my_heights, my_widths)(?=[^]*my_heights, my_widths = fences\(my_depths\))(?=[^]*outside = \[my_speeds for my_speeds in my_depths if my_speeds < my_heights or my_speeds > my_widths\])(?=[^]*print\("low fence:", my_heights, "high fence:", my_widths\))(?=[^]*print\("outside:", outside\))/,
      "message": "Write median, quartiles and fences helpers and print the fences and my_depths outside them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "named rows largest and fences",
    "intro": "No new words. Pick twelve named rows, find the largest and list the outside rows.",
    "task": "Make {{n:12}} rows of your own, each with a name and an amount, and save them as a list of tuples called {{v:rows}}. Include one amount much larger or smaller than the rest if you like. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers as in the lesson. Build {{v:amounts}} from the second value of each row, then set {{v:low}}, {{v:high}} = {{fn:fences}}({{v:amounts}}). Find the largest row with a loop that compares {{v:row}}[{{n:1}}] with {{v:biggest}}[{{n:1}}]. Set {{v:outside}} to the rows whose amount is below {{v:low}} or above {{v:high}}. Print rows:, largest row:, low fence: high fence:, outside rows:, mean: and median: with your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+fences\s*\()(?=[\s\S]*if\s+\w+\[1\]\s*>\s*\w+\[1\])(?=[\s\S]*for\s+\w+\s+in\s+rows)(?=[\s\S]*print\s*\()/,
      "message": "Define fences, find the largest row with a loop over rows, then print the outlier rows and the mean and median."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "outlier rows by name",
    "ref": {
      "title": "outlier rows by name",
      "text": "With named rows, a fence test should name the suspicious row. Build amounts from the rows, find the fences, then loop over the pairs and print every row whose amount is outside the fences.",
      "code": "rows = [(\"Ada\", 10), (\"Jon\", 900)]\nprint([row[0] for row in rows if row[1] > 20])",
      "line": "With named rows, a fence test should name the suspicious row"
    },
    "lesson": {
      "lead": "Use the named rows and fence helpers. Build the amounts list, find the low and high fences, collect every row outside the fences and print the count and each outlier row with its name and amount.",
      "steps": [
        "Build amounts from the named rows and call fences(amounts).",
        "Collect outliers = [row for row in rows if row[1] < low or row[1] > high].",
        "Print the count and loop over outliers to print each name and amount."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\ndef median(next_depths):\n    ordered = sorted(next_depths)\n    n = len(ordered)\n    next_heights = n // 2\n    if n % 2 == 0:\n        return (ordered[next_heights - 1] + ordered[next_heights]) / 2\n    return ordered[next_heights]\ndef quartiles(next_depths):\n    ordered = sorted(next_depths)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_depths):\n    q1, q3 = quartiles(next_depths)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\noutliers = [row for row in rows if row[1] < low or row[1] > high]\nprint(\"outlier count:\", len(outliers))\nfor row in outliers:\n    print(\"outlier:\", row[0], row[1])",
      "tip": "The demo rows have fences 7.0 and 15.0. The only outlier row is Jon with 900, so the count is 1 and the loop prints Jon 900. The name tells you which row to check in the source data.",
      "output": "outlier count: 1\noutlier: Jon 900\n"
    },
    "task": "Start from these ten fixed {{v:my_distances}} with a {{v:my_spans}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:my_distances}}. Define this helper: {{fn:median}}({{v:my_ranges}}), {{fn:quartiles}}({{v:my_ranges}}) and also: {{fn:fences}}({{v:my_ranges}}). Set {{v:amounts}} = [{{v:my_marks}}[{{n:1}}] {{v:for}} {{v:my_marks}} {{v:in}} {{v:my_distances}}] and {{v:my_grades}}, {{v:my_ages}} = {{fn:fences}}({{v:amounts}}). Set {{v:outliers}} = [{{v:my_marks}} {{v:for}} {{v:my_marks}} {{v:in}} {{v:my_distances}} {{v:if}} {{v:my_marks}}[{{n:1}}] < {{v:my_grades}} {{v:or}} {{v:my_marks}}[{{n:1}}] > {{v:my_ages}}]. Show {{s:\"outlier count:\"}}, {{fn:len}}({{v:outliers}}) and, for each {{v:my_marks}} in {{v:outliers}}, show {{s:\"outlier:\"}}, {{v:my_marks}}[{{n:0}}], {{v:my_marks}}[{{n:1}}]. Show exactly:\n{{out:outlier count: 1\\noutlier: jo 120}}",
    "expected": "outlier count: 1\noutlier: jo 120",
    "hint": "Filter the rows with a list comprehension, not the amounts. Keep the whole pair in outliers so my_marks[0] is the name and my_marks[1] is the amount.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_distances = \[)(?=[^]*def median\(my_ranges\):)(?=[^]*def quartiles\(my_ranges\):)(?=[^]*def fences\(my_ranges\):)(?=[^]*amounts = \[my_marks\[1\] for my_marks in my_distances\])(?=[^]*my_grades, my_ages = fences\(amounts\))(?=[^]*outliers = \[my_marks for my_marks in my_distances if my_marks\[1\] < my_grades or my_marks\[1\] > my_ages\])(?=[^]*print\("outlier count:", len\(outliers\)\))(?=[^]*for my_marks in outliers:)(?=[^]*print\("outlier:", my_marks\[0\], my_marks\[1\]\))/,
      "message": "Find outlier my_distances by my_spans from the ten task my_distances and print the count and each row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "drop rows fix",
    "ref": {
      "title": "drop rows from the table",
      "text": "Dropping outlier rows on a table means keeping only the pairs whose amount sits inside the fences.",
      "code": "rows = [(\"Ada\", 10), (\"Jon\", 900)]\nkept = [row for row in rows if row[1] <= 15]\nprint(kept)",
      "line": "Dropping outlier rows on a table means keeping only the pairs whose amount sits inside the…"
    },
    "lesson": {
      "lead": "Drop the rows whose amount is outside the fences. Print the mean before, the number of rows left and the mean after the drop. Keep the named pairs in the kept list.",
      "steps": [
        "Compute amounts and fences, then set dropped_rows = [row for row in rows if not (row[1] < low or row[1] > high)].",
        "Set dropped_amounts = [row[1] for row in dropped_rows].",
        "Print the original mean, rows left and mean after drop."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\ndef median(next_widths):\n    ordered = sorted(next_widths)\n    n = len(ordered)\n    next_speeds = n // 2\n    if n % 2 == 0:\n        return (ordered[next_speeds - 1] + ordered[next_speeds]) / 2\n    return ordered[next_speeds]\ndef quartiles(next_widths):\n    ordered = sorted(next_widths)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_widths):\n    q1, q3 = quartiles(next_widths)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\ndropped_rows = [row for row in rows if not (row[1] < low or row[1] > high)]\ndropped_amounts = [row[1] for row in dropped_rows]\nprint(\"mean before:\", round(sum(amounts) / len(amounts), 2))\nprint(\"rows left:\", len(dropped_rows))\nprint(\"mean after drop:\", round(sum(dropped_amounts) / len(dropped_amounts), 2))",
      "tip": "Jon and 900 leave the table, leaving nine named rows. The mean moves from 99.9 to 11.0. The dropped_rows list keeps the names of the rows that stay, so the remaining table can still be read.",
      "output": "mean before: 99.9\nrows left: 9\nmean after drop: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:my_rates}} with a {{v:my_loads}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:my_rates}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:amounts}} = [{{v:my_doses}}[{{n:1}}] {{v:for}} {{v:my_doses}} {{v:in}} {{v:my_rates}}] and {{v:my_offsets}}, {{v:my_shifts}} = {{fn:fences}}({{v:amounts}}). Set {{v:dropped_rows}} = [{{v:my_doses}} {{v:for}} {{v:my_doses}} {{v:in}} {{v:my_rates}} {{v:if}} {{v:not}} ({{v:my_doses}}[{{n:1}}] < {{v:my_offsets}} {{v:or}} {{v:my_doses}}[{{n:1}}] > {{v:my_shifts}})] and {{v:dropped_amounts}} = [{{v:my_doses}}[{{n:1}}] {{v:for}} {{v:my_doses}} {{v:in}} {{v:dropped_rows}}]. Show {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}); {{s:\"rows left:\"}}, {{fn:len}}({{v:dropped_rows}}); and {{s:\"mean after drop:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped_amounts}}) / {{fn:len}}({{v:dropped_amounts}}), {{n:2}}). Show exactly:\n{{out:mean before: 17.7\\nrows left: 9\\nmean after drop: 6.33}}",
    "expected": "mean before: 17.7\nrows left: 9\nmean after drop: 6.33",
    "hint": "The condition checks my_doses[1], the amount. The kept my_rates stay as (my_loads, amount) pairs. Take the mean from dropped_amounts, not from my_rates.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_rates = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*amounts = \[my_doses\[1\] for my_doses in my_rates\])(?=[^]*my_offsets, my_shifts = fences\(amounts\))(?=[^]*dropped_rows = \[my_doses for my_doses in my_rates if not \(my_doses\[1\] < my_offsets or my_doses\[1\] > my_shifts\)\])(?=[^]*dropped_amounts = \[my_doses\[1\] for my_doses in dropped_rows\])(?=[^]*print\("mean before:", round\(sum\(amounts\) \/ len\(amounts\), 2\)\))(?=[^]*print\("rows left:", len\(dropped_rows\)\))(?=[^]*print\("mean after drop:", round\(sum\(dropped_amounts\) \/ len\(dropped_amounts\), 2\)\))/,
      "message": "Drop outlier my_rates from the named task my_rates and print the mean before, my_rates left and mean after drop.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "cap amounts fix",
    "ref": {
      "title": "cap amounts in the table",
      "text": "Capping keeps every named row and limits an amount to the nearest fence. Build new (name, capped amount) pairs.",
      "code": "rows = [(\"Ada\", 10), (\"Jon\", 900)]\nprint([(name, 15) for name, amount in rows if amount > 15])",
      "line": "Capping keeps every named row and limits an amount to the nearest fence"
    },
    "lesson": {
      "lead": "Cap each amount at the low or high fence while keeping all named rows. Build capped_rows as (name, amount) pairs, list the names that changed, and print the mean after capping.",
      "steps": [
        "Compute amounts, fences and capped_rows with a list comprehension that keeps row[0].",
        "Build capped_amounts from capped_rows and capped_names from rows outside the fences.",
        "Print capped names and the mean after cap."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\ndef median(next_distances):\n    ordered = sorted(next_distances)\n    n = len(ordered)\n    next_spans = n // 2\n    if n % 2 == 0:\n        return (ordered[next_spans - 1] + ordered[next_spans]) / 2\n    return ordered[next_spans]\ndef quartiles(next_distances):\n    ordered = sorted(next_distances)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_distances):\n    q1, q3 = quartiles(next_distances)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\ncapped_rows = [(row[0], min(max(row[1], low), high)) for row in rows]\ncapped_amounts = [row[1] for row in capped_rows]\ncapped_names = [row[0] for row in rows if row[1] < low or row[1] > high]\nprint(\"capped names:\", capped_names)\nprint(\"mean after cap:\", round(sum(capped_amounts) / len(capped_amounts), 2))",
      "tip": "Only Jon changes: 900 becomes 15.0. All ten named rows stay, capped_names prints [\"Jon\"] and the mean is 11.4. Capping keeps the row and its name, so the table does not lose a record.",
      "output": "capped names: ['Jon']\nmean after cap: 11.4\n"
    },
    "task": "Start from these ten fixed {{v:my_gains}} with a {{v:my_drops}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:my_gains}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:amounts}} = [{{v:my_peaks}}[{{n:1}}] {{v:for}} {{v:my_peaks}} {{v:in}} {{v:my_gains}}], {{v:my_valleys}}, {{v:my_dips}} = {{fn:fences}}({{v:amounts}}), {{v:capped_rows}} = [({{v:my_peaks}}[{{n:0}}], {{fn:min}}({{fn:max}}({{v:my_peaks}}[{{n:1}}], {{v:my_valleys}}), {{v:my_dips}})) {{v:for}} {{v:my_peaks}} {{v:in}} {{v:my_gains}}], {{v:capped_amounts}} = [{{v:my_peaks}}[{{n:1}}] {{v:for}} {{v:my_peaks}} {{v:in}} {{v:capped_rows}}] and {{v:capped_names}} = [{{v:my_peaks}}[{{n:0}}] {{v:for}} {{v:my_peaks}} {{v:in}} {{v:my_gains}} {{v:if}} {{v:my_peaks}}[{{n:1}}] < {{v:my_valleys}} {{v:or}} {{v:my_peaks}}[{{n:1}}] > {{v:my_dips}}]. Show {{s:\"capped names:\"}}, {{v:capped_names}} and {{s:\"mean after cap:\"}}, {{fn:round}}({{fn:sum}}({{v:capped_amounts}}) / {{fn:len}}({{v:capped_amounts}}), {{n:2}}). Show exactly:\n{{out:capped names: ['jo']\\nmean after cap: 6.55}}",
    "expected": "capped names: ['jo']\nmean after cap: 6.55",
    "hint": "The comprehension keeps my_peaks[0] as the name and applies min(max(my_peaks[1], my_valleys), my_dips) to the amount. Take the mean from capped_amounts.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_gains = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*my_valleys, my_dips = fences\(amounts\))(?=[^]*capped_rows = \[\(my_peaks\[0\], min\(max\(my_peaks\[1\], my_valleys\), my_dips\)\) for my_peaks in my_gains\])(?=[^]*capped_amounts = \[my_peaks\[1\] for my_peaks in capped_rows\])(?=[^]*capped_names = \[my_peaks\[0\] for my_peaks in my_gains if my_peaks\[1\] < my_valleys or my_peaks\[1\] > my_dips\])(?=[^]*print\("capped names:", capped_names\))(?=[^]*print\("mean after cap:", round\(sum\(capped_amounts\) \/ len\(capped_amounts\), 2\)\))/,
      "message": "Cap outlier amounts in the named task my_gains, list changed names and print the mean after capping.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "compare drop and cap",
    "ref": {
      "title": "compare named fixes",
      "text": "On named rows, compare the two fixes by row count and mean. Dropping removes a row; capping keeps the row.",
      "code": "print(\"drop rows:\", 9, \"cap rows:\", 10)",
      "line": "On named rows, compare the two fixes by row count and mean"
    },
    "lesson": {
      "lead": "Build the dropped rows and the capped rows for the named table. Print one line with the drop row count, drop mean, cap row count and cap mean.",
      "steps": [
        "Build dropped_rows and capped_rows using the fences.",
        "Build dropped_amounts and capped_amounts from those row lists.",
        "Print drop rows, drop mean, cap rows and cap mean on one line."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    next_ranges = n // 2\n    if n % 2 == 0:\n        return (ordered[next_ranges - 1] + ordered[next_ranges]) / 2\n    return ordered[next_ranges]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    next_marks = round(q1 - 1.5 * iqr, 2)\n    next_grades = round(q3 + 1.5 * iqr, 2)\n    return next_marks, next_grades\namounts = [row[1] for row in rows]\nnext_marks, next_grades = fences(amounts)\ndropped_rows = [row for row in rows if not (row[1] < next_marks or row[1] > next_grades)]\ncapped_rows = [(row[0], min(max(row[1], next_marks), next_grades)) for row in rows]\ndropped_amounts = [row[1] for row in dropped_rows]\ncapped_amounts = [row[1] for row in capped_rows]\nprint(\"drop rows:\", len(dropped_rows), \"drop mean:\", round(sum(dropped_amounts) / len(dropped_amounts), 2), \"cap rows:\", len(capped_rows), \"cap mean:\", round(sum(capped_amounts) / len(capped_amounts), 2))",
      "tip": "On the demo rows, drop keeps 9 rows with mean 11.0 and cap keeps 10 rows with mean 11.4. Both lines sit together, so a reader can see that only the row count differs while both means stay close to the nine close values.",
      "output": "drop rows: 9 drop mean: 11.0 cap rows: 10 cap mean: 11.4\n"
    },
    "task": "Start from these ten fixed {{v:my_spikes}} with a {{v:my_surges}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:my_spikes}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:amounts}} = [{{v:my_drifts}}[{{n:1}}] {{v:for}} {{v:my_drifts}} {{v:in}} {{v:my_spikes}}], {{v:my_swings}}, {{v:my_waves}} = {{fn:fences}}({{v:amounts}}), {{v:dropped_rows}} = [{{v:my_drifts}} {{v:for}} {{v:my_drifts}} {{v:in}} {{v:my_spikes}} {{v:if}} {{v:not}} ({{v:my_drifts}}[{{n:1}}] < {{v:my_swings}} {{v:or}} {{v:my_drifts}}[{{n:1}}] > {{v:my_waves}})] and {{v:capped_rows}} = [({{v:my_drifts}}[{{n:0}}], {{fn:min}}({{fn:max}}({{v:my_drifts}}[{{n:1}}], {{v:my_swings}}), {{v:my_waves}})) {{v:for}} {{v:my_drifts}} {{v:in}} {{v:my_spikes}}]. Create {{v:dropped_amounts}} and {{v:capped_amounts}}. Show {{s:\"drop rows:\"}}, {{fn:len}}({{v:dropped_rows}}), {{s:\"drop mean:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped_amounts}}) / {{fn:len}}({{v:dropped_amounts}}), {{n:2}}), {{s:\"cap rows:\"}}, {{fn:len}}({{v:capped_rows}}), {{s:\"cap mean:\"}}, {{fn:round}}({{fn:sum}}({{v:capped_amounts}}) / {{fn:len}}({{v:capped_amounts}}), {{n:2}}). Show exactly:\n{{out:drop rows: 9 drop mean: 6.33 cap rows: 10 cap mean: 6.55}}",
    "expected": "drop rows: 9 drop mean: 6.33 cap rows: 10 cap mean: 6.55",
    "hint": "Use dropped_rows for the drop count and dropped_amounts for the drop mean. Use capped_rows and capped_amounts for the cap side. Print all four items in one print call.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_spikes = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*dropped_rows = \[my_drifts for my_drifts in my_spikes if not \(my_drifts\[1\] < my_swings or my_drifts\[1\] > my_waves\)\])(?=[^]*capped_rows = \[\(my_drifts\[0\], min\(max\(my_drifts\[1\], my_swings\), my_waves\)\) for my_drifts in my_spikes\])(?=[^]*dropped_amounts = \[my_drifts\[1\] for my_drifts in dropped_rows\])(?=[^]*capped_amounts = \[my_drifts\[1\] for my_drifts in capped_rows\])(?=[^]*print\("drop rows:", len\(dropped_rows\), "drop mean:", round\(sum\(dropped_amounts\) \/ len\(dropped_amounts\), 2\), "cap rows:", len\(capped_rows\), "cap mean:", round\(sum\(capped_amounts\) \/ len\(capped_amounts\), 2\)\))/,
      "message": "Compare drop and cap on the named task my_spikes with my_drifts counts and means on one line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "median after each fix",
    "ref": {
      "title": "median after a fix",
      "text": "The mean moves when you drop or cap, but the median should stay near the middle of the close rows.",
      "code": "print(\"median original:\", 11.0, \"median drop:\", 11, \"median cap:\", 11.0)",
      "line": "The mean moves when you drop or cap, but the median should stay near the middle of the close…"
    },
    "lesson": {
      "lead": "Compute the original median, the median after dropping outliers and the median after capping. Print all three on one line and check that the median barely moves.",
      "steps": [
        "Build dropped_amounts and capped_amounts using the fences.",
        "Call median(amounts), median(dropped_amounts) and median(capped_amounts).",
        "Print the original median, drop median and cap median on one line."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 12),\n    (\"Fay\", 11),\n    (\"Gus\", 10),\n    (\"Hana\", 12),\n    (\"Ivy\", 11),\n    (\"Jon\", 900)\n]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    next_ages = n // 2\n    if n % 2 == 0:\n        return (ordered[next_ages - 1] + ordered[next_ages]) / 2\n    return ordered[next_ages]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    next_rates = round(q1 - 1.5 * iqr, 2)\n    next_loads = round(q3 + 1.5 * iqr, 2)\n    return next_rates, next_loads\namounts = [row[1] for row in rows]\nnext_rates, next_loads = fences(amounts)\ndropped_rows = [row for row in rows if not (row[1] < next_rates or row[1] > next_loads)]\ncapped_rows = [(row[0], min(max(row[1], next_rates), next_loads)) for row in rows]\ndropped_amounts = [row[1] for row in dropped_rows]\ncapped_amounts = [row[1] for row in capped_rows]\nprint(\"median original:\", median(amounts), \"median drop:\", median(dropped_amounts), \"median cap:\", median(capped_amounts))",
      "tip": "The demo original median is 11.0. After dropping it stays 11 and after capping it stays 11.0. The mean depended on the huge row; the median stayed with the middle values in every version.",
      "output": "median original: 11.0 median drop: 11 median cap: 11.0\n"
    },
    "task": "Start from these ten fixed {{v:my_tides}} with a {{v:my_currents}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:120}}). Save them as {{v:my_tides}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:amounts}}, {{v:my_pulses}}, {{v:my_beams}}, {{v:dropped_rows}}, {{v:capped_rows}}, {{v:dropped_amounts}} and {{v:capped_amounts}} as in the example. Show {{s:\"median original:\"}}, {{fn:median}}({{v:amounts}}), {{s:\"median drop:\"}}, {{fn:median}}({{v:dropped_amounts}}), {{s:\"median cap:\"}}, {{fn:median}}({{v:capped_amounts}}). Show exactly:\n{{out:median original: 6.5 median drop: 6 median cap: 6.5}}",
    "expected": "median original: 6.5 median drop: 6 median cap: 6.5",
    "hint": "The drop median can be a whole number like 6 while the even-count medians are floats like 6.5. Do not round the median; let median return its normal value.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_tides = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*dropped_rows = \[row for row in my_tides if not \(row\[1\] < my_pulses or row\[1\] > my_beams\)\])(?=[^]*capped_rows = \[\(row\[0\], min\(max\(row\[1\], my_pulses\), my_beams\)\) for row in my_tides\])(?=[^]*dropped_amounts = \[row\[1\] for row in dropped_rows\])(?=[^]*capped_amounts = \[row\[1\] for row in capped_rows\])(?=[^]*print\("median original:", median\(amounts\), "median drop:", median\(dropped_amounts\), "median cap:", median\(capped_amounts\)\))/,
      "message": "Print the original, drop and cap medians for the named task my_tides on one line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "named rows challenge",
    "intro": "No new words. Use ten fresh named my_flares with one tiny amount and one huge amount. Report the fences, outlier my_flares by main_readings, and the drop and cap main_depths counts, means and medians.",
    "task": "Start from these ten fixed {{v:my_flares}} with a {{v:main_readings}} and an {{v:amount}}: (Mia, {{n:2}}); (Noa, {{n:30}}); (Oli, {{n:31}}); (Pia, {{n:32}}); (Quin, {{n:30}}); (Rex, {{n:31}}); (Sam, {{n:32}}); (Tia, {{n:30}}); (Uma, {{n:31}}); (Vic, {{n:500}}). Save them as {{v:my_flares}}. Define this helper: {{fn:median}}({{v:main_levels}}), {{fn:quartiles}}({{v:main_levels}}) and also: {{fn:fences}}({{v:main_levels}}). Set {{v:amounts}} = [{{v:main_depths}}[{{n:1}}] {{v:for}} {{v:main_depths}} {{v:in}} {{v:my_flares}}] and {{v:main_heights}}, {{v:main_widths}} = {{fn:fences}}({{v:amounts}}). Set {{v:outliers}} = [{{v:main_depths}} {{v:for}} {{v:main_depths}} {{v:in}} {{v:my_flares}} {{v:if}} {{v:main_depths}}[{{n:1}}] < {{v:main_heights}} {{v:or}} {{v:main_depths}}[{{n:1}}] > {{v:main_widths}}], {{v:dropped_rows}} = [{{v:main_depths}} {{v:for}} {{v:main_depths}} {{v:in}} {{v:my_flares}} {{v:if}} {{v:not}} ({{v:main_depths}}[{{n:1}}] < {{v:main_heights}} {{v:or}} {{v:main_depths}}[{{n:1}}] > {{v:main_widths}})] and {{v:capped_rows}} = [({{v:main_depths}}[{{n:0}}], {{fn:min}}({{fn:max}}({{v:main_depths}}[{{n:1}}], {{v:main_heights}}), {{v:main_widths}})) {{v:for}} {{v:main_depths}} {{v:in}} {{v:my_flares}}]. Create {{v:dropped_amounts}} and {{v:capped_amounts}} from those {{v:main_depths}} lists. Show {{s:\"low fence:\"}}, {{v:main_heights}}, {{s:\"high fence:\"}}, {{v:main_widths}}; {{s:\"outlier count:\"}}, {{fn:len}}({{v:outliers}}); and for each {{v:main_depths}} in {{v:outliers}} show {{s:\"outlier row:\"}}, {{v:main_depths}}[{{n:0}}], {{v:main_depths}}[{{n:1}}]. Then show {{s:\"original mean:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}), {{s:\"median:\"}}, {{fn:median}}({{v:amounts}}); {{s:\"drop rows:\"}}, {{fn:len}}({{v:dropped_rows}}), {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped_amounts}}) / {{fn:len}}({{v:dropped_amounts}}), {{n:2}}), {{s:\"median:\"}}, {{fn:median}}({{v:dropped_amounts}}); and {{s:\"cap rows:\"}}, {{fn:len}}({{v:capped_rows}}), {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:capped_amounts}}) / {{fn:len}}({{v:capped_amounts}}), {{n:2}}), {{s:\"median:\"}}, {{fn:median}}({{v:capped_amounts}}). End with: what you built: named {{v:my_flares}}, outlier {{v:my_flares}} by {{v:main_readings}}, drop and cap {{v:main_depths}} counts, means and medians, and an honest comparison of both fixes. Show exactly:\n{{out:low fence: 27.0 high fence: 35.0\\noutlier count: 2\\noutlier row: mia 2\\noutlier row: vic 500\\noriginal mean: 74.9 median: 31.0\\ndrop rows: 8 mean: 30.88 median: 31.0\\ncap rows: 10 mean: 30.9 median: 31.0\\nwhat you built: named rows, outlier rows by name, drop and cap row counts, means and medians, and an honest comparison of both fixes.}}",
    "expected": "low fence: 27.0 high fence: 35.0\noutlier count: 2\noutlier row: mia 2\noutlier row: vic 500\noriginal mean: 74.9 median: 31.0\ndrop rows: 8 mean: 30.88 median: 31.0\ncap rows: 10 mean: 30.9 median: 31.0\nwhat you built: named rows, outlier rows by name, drop and cap row counts, means and medians, and an honest comparison of both fixes.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_flares = \[)(?=[^]*def median\(main_levels\):)(?=[^]*def quartiles\(main_levels\):)(?=[^]*def fences\(main_levels\):)(?=[^]*main_heights, main_widths = fences\(amounts\))(?=[^]*outliers = \[main_depths for main_depths in my_flares if main_depths\[1\] < main_heights or main_depths\[1\] > main_widths\])(?=[^]*dropped_rows = \[main_depths for main_depths in my_flares if not \(main_depths\[1\] < main_heights or main_depths\[1\] > main_widths\)\])(?=[^]*capped_rows = \[\(main_depths\[0\], min\(max\(main_depths\[1\], main_heights\), main_widths\)\) for main_depths in my_flares\])(?=[^]*dropped_amounts = \[main_depths\[1\] for main_depths in dropped_rows\])(?=[^]*capped_amounts = \[main_depths\[1\] for main_depths in capped_rows\])(?=[^]*print\("low fence:", main_heights, "high fence:", main_widths\))(?=[^]*print\("outlier count:", len\(outliers\)\))(?=[^]*for main_depths in outliers:)(?=[^]*print\("outlier row:", main_depths\[0\], main_depths\[1\]\))(?=[^]*print\("original mean:", round\(sum\(amounts\) \/ len\(amounts\), 2\), "median:", median\(amounts\)\))(?=[^]*print\("drop rows:", len\(dropped_rows\), "mean:", round\(sum\(dropped_amounts\) \/ len\(dropped_amounts\), 2\), "median:", median\(dropped_amounts\)\))(?=[^]*print\("cap rows:", len\(capped_rows\), "mean:", round\(sum\(capped_amounts\) \/ len\(capped_amounts\), 2\), "median:", median\(capped_amounts\)\))(?=[^]*print\("what you built: named rows, outlier rows by name, drop and cap row counts, means and medians, and an honest comparison of both fixes\."\))/,
      "message": "Report fences, outlier my_flares by main_readings, and drop and cap main_depths counts, means and medians for ten fresh named my_flares.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "cap real, drop typo",
    "ref": {
      "title": "when to cap or drop",
      "text": "Use a plain rule of thumb. If the large value is real, keep the row and cap it at the fence.",
      "code": "print(\"rule: cap when real, drop when likely a typo\")",
      "line": "Use a plain rule of thumb"
    },
    "lesson": {
      "lead": "Read two fixed cases and print the choice for each one. Then print the plain rule of thumb: cap when the value is real, drop when it is likely a typo.",
      "steps": [
        "Store two (case, choice) pairs in cases.",
        "Loop over cases and print the case and its choice.",
        "Print the plain rule of thumb as a full sentence."
      ],
      "code": "cases = [(\"real large bill\", \"cap at the fence\"), (\"typed 900 instead of 90\", \"drop the row after checking\")]\nfor case in cases:\n    print(case[0], \"->\", case[1])\nprint(\"rule: cap when the value is real, drop when it is likely a typo.\")",
      "tip": "A real bill is kept and capped at the high fence. A typed 900 instead of 90 is checked and dropped. The value is real in one case and a typo in the other, so the fix is different.",
      "output": "real large bill -> cap at the fence\ntyped 900 instead of 90 -> drop the row after checking\nrule: cap when the value is real, drop when it is likely a typo.\n"
    },
    "task": "Start from these two fixed {{v:cases}}: {{s:\"real record rainfall\"}} goes with {{s:\"cap at the fence\"}}, and {{s:\"extra zero typed by mistake\"}} goes with {{s:\"drop the row after checking\"}}. Save the two case and {{v:choice}} tuples in {{v:cases}}. Follow this rule of thumb: cap when the {{v:main_speeds}} is real, drop when it is likely a typo. Go through {{v:cases}} and show case[{{n:0}}], the label {{s:\"->\"}}, and case[{{n:1}}], one line per case. Then show {{s:\"rule: cap when the value is real, drop when it is likely a typo.\"}}. Show exactly:\n{{out:real record rainfall -> cap at the fence\\nextra zero typed by mistake -> drop the row after checking\\nrule: cap when the value is real, drop when it is likely a typo.}}",
    "expected": "real record rainfall -> cap at the fence\nextra zero typed by mistake -> drop the row after checking\nrule: cap when the value is real, drop when it is likely a typo.",
    "hint": "Put each case and choice in a tuple. The loop prints both parts with an arrow between them. The rule sentence is the same in both cases.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cases = \[)(?=[^]*for case in cases:)(?=[^]*print\(case\[0\], "->", case\[1\]\))(?=[^]*print\("rule: cap when the value is real, drop when it is likely a typo\."\))/,
      "message": "Print the choice for two fixed cases and the cap-or-drop rule of thumb.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "write your own reason",
    "ref": {
      "title": "write the choice down",
      "text": "A fix that is not written down cannot be checked later. Record what you chose, why you chose it and which row or rule led to it.",
      "code": "print(\"choice:\", \"cap at the high fence\")\nprint(\"reason:\", \"the large bill is real\")",
      "line": "A fix that is not written down cannot be checked later"
    },
    "lesson": {
      "lead": "Store a choice and a reason for one suspicious row. Print both as labelled lines, print that the decision is written down, and print why the reason must stay with the report.",
      "steps": [
        "Set choice to the cap fix and reason to the fact that the bill is real.",
        "Print choice and reason as labelled lines.",
        "Print written down True and a line that says a report without the reason cannot be checked later."
      ],
      "code": "choice = \"cap at the high fence\"\nreason = \"the large bill is a real payment\"\nprint(\"choice:\", choice)\nprint(\"reason:\", reason)\nprint(\"written down:\", True)\nprint(\"write the choice and reason beside the summary.\")",
      "tip": "The report names the fix and the fact behind it. A later reader can see that the row was not capped to make the numbers look nicer. The written reason turns a private choice into a checkable step.",
      "output": "choice: cap at the high fence\nreason: the large bill is a real payment\nwritten down: True\nwrite the choice and reason beside the summary.\n"
    },
    "task": "Think of one suspicious row you have seen, for example a typo in a total. Set {{v:row}} to your row, set {{v:choice}} to what you would do (for example {{s:\"drop the row\"}} or {{s:\"cap the amount\"}}) and set {{v:reason}} to one sentence that explains why. Print {{s:\"row:\"}} and {{v:row}}, {{s:\"choice:\"}} and {{v:choice}}, {{s:\"reason:\"}} and {{v:reason}}, and {{s:\"written down:\"}} and {{v:True}}. Then print a short sentence about why the reason belongs in the report.",
    "expected": "",
    "hint": "Set row, choice and reason to your own values, print each one with a label, then print True after written down.",
    "intro": "Choose a suspicious row and write down what you would do and why.",
    "open": true
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "check the row first",
    "ref": {
      "title": "check before delete",
      "text": "A suspicious row is a question, not a verdict. Check the row against its receipt, source table or a second record before you delete it.",
      "code": "row = (\"Jon\", 900, \"receipt checked\")\nprint(row[2] == \"receipt checked\")",
      "line": "A suspicious row is a question, not a verdict"
    },
    "lesson": {
      "lead": "Unpack one suspicious row into name, amount and status. Print the name and amount, print whether the row was checked before any delete, and print the caution sentence about checking first.",
      "steps": [
        "Set row to the tuple with a name, an amount and the status receipt checked.",
        "Unpack name, amount, status = row and print the name and amount.",
        "Print checked before delete as status == \"receipt checked\", then print the caution sentence."
      ],
      "code": "row = (\"Jon\", 900, \"receipt checked\")\nname, amount, status = row\nprint(\"row:\", name, amount)\nprint(\"checked before delete:\", status == \"receipt checked\")\nprint(\"check the row before you delete it.\")",
      "tip": "The status line prints True, so the row was checked first. The amount 900 may be real, so it should be kept or capped rather than dropped at once. The caution is a step in the report, not a slogan.",
      "output": "row: Jon 900\nchecked before delete: True\ncheck the row before you delete it.\n"
    },
    "task": "Start from one suspicious {{v:main_distances}}. Set {{v:main_distances}} = ({{s:\"Jo\"}}, {{n:120}}, {{s:\"source table checked\"}}) and unpack {{v:main_spans}}, {{v:amount}}, {{v:status}} = {{v:main_distances}}. Show {{s:\"row:\"}}, {{v:main_spans}}, {{v:amount}}; {{s:\"checked before delete:\"}}, {{v:status}} == {{s:\"source table checked\"}}; and {{s:\"check the row before you delete it.\"}}. Show exactly:\n{{out:row: jo 120\\nchecked before delete: true\\ncheck the row before you delete it.}}",
    "expected": "row: jo 120\nchecked before delete: true\ncheck the row before you delete it.",
    "hint": "Unpack the tuple on one line. Compare status to the exact text \"source table checked\"; that comparison prints True or False.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_distances = \("Jo", 120, "source table checked"\))(?=[^]*main_spans, amount, status = main_distances)(?=[^]*print\("row:", main_spans, amount\))(?=[^]*print\("checked before delete:", status == "source table checked"\))(?=[^]*print\("check the row before you delete it\."\))/,
      "message": "Unpack one suspicious main_distances, print whether it was checked before delete and print the caution sentence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "do not hide bad rows",
    "ref": {
      "title": "never delete for looks",
      "text": "A row can leave only for a reason about that row, such as a typo or a duplicate. A smaller mean is not a reason.",
      "code": "print(\"never remove rows only because they make the numbers look nicer.\")",
      "line": "A row can leave only for a reason about that row, such as a typo or a duplicate"
    },
    "lesson": {
      "lead": "Store two lists: safe reasons to change a row and unsafe reasons. Print both lists, then print the caution sentence about never removing rows only because they make the numbers look nicer.",
      "steps": [
        "Set safe_reasons to a typo and a duplicate.",
        "Set unsafe_reasons to the mean looking smaller.",
        "Print both labels and the caution sentence."
      ],
      "code": "safe_reasons = [\"the value is a typo\", \"the row is a duplicate\"]\nunsafe_reasons = [\"the mean looks smaller\"]\nprint(\"safe reasons:\", safe_reasons)\nprint(\"unsafe reasons:\", unsafe_reasons)\nprint(\"never remove rows only because they make the numbers look nicer.\")",
      "tip": "A typo and a duplicate are facts about the row. A smaller mean is a fact about the summary, not a fault in the row. Keeping the two lists apart makes the caution easy to apply.",
      "output": "safe reasons: ['the value is a typo', 'the row is a duplicate']\nunsafe reasons: ['the mean looks smaller']\nnever remove rows only because they make the numbers look nicer.\n"
    },
    "task": "Start from these safe and unsafe {{v:reasons}}. Set {{v:safe_reasons}} = [{{s:\"the receipt disagrees\"}}, {{s:\"the row is a copy\"}}] and {{v:unsafe_reasons}} = [{{s:\"the chart looks cleaner\"}}]. Show {{s:\"safe reasons:\"}}, {{v:safe_reasons}}; {{s:\"unsafe reasons:\"}}, {{v:unsafe_reasons}}; and {{s:\"never remove rows only because they make the numbers look nicer.\"}}. Show exactly:\n{{out:safe reasons: ['the receipt disagrees', 'the row is a copy']\\nunsafe reasons: ['the chart looks cleaner']\\nnever remove rows only because they make the numbers look nicer.}}",
    "expected": "safe reasons: ['the receipt disagrees', 'the row is a copy']\nunsafe reasons: ['the chart looks cleaner']\nnever remove rows only because they make the numbers look nicer.",
    "hint": "Write the reasons as plain strings in two lists. The caution sentence must appear exactly, with a full stop at the end.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*safe_reasons = \[)(?=[^]*unsafe_reasons = \[)(?=[^]*print\("safe reasons:", safe_reasons\))(?=[^]*print\("unsafe reasons:", unsafe_reasons\))(?=[^]*print\("never remove rows only because they make the numbers look nicer\."\))/,
      "message": "Print safe and unsafe reasons for changing rows and the caution about deleting only for looks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "one honest report",
    "ref": {
      "title": "one honest fix report",
      "text": "An honest report states the rows, the fences, the outliers, the means and medians before and after the chosen fix, plus the choice, the reason, the check and the caution.",
      "code": "print(\"choice:\", \"cap at the high fence\")\nprint(\"row checked:\", True)",
      "line": "An honest report states the rows, the fences, the outliers, the means and medians before and…"
    },
    "lesson": {
      "lead": "Use the fixed column and its helpers. Cap the outliers at the fences, then print a labelled report: rows, outliers, mean and median before, mean and median after cap, choice, reason, row check and the caution line.",
      "steps": [
        "Compute the fences, outliers, capped values, means and medians from the fixed column.",
        "Print rows, outliers, mean and median before cap, then mean and median after cap.",
        "Print the cap choice, the reason, the checked flag and the caution sentence."
      ],
      "code": "values = [8, 9, 9, 10, 11, 9, 10, 8, 10, 140]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    next_gains = n // 2\n    if n % 2 == 0:\n        return (ordered[next_gains - 1] + ordered[next_gains]) / 2\n    return ordered[next_gains]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    next_drops = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return next_drops, high\nnext_drops, high = fences(values)\noutside = [v for v in values if v < next_drops or v > high]\ncapped = [min(max(v, next_drops), high) for v in values]\nprint(\"rows:\", len(values))\nprint(\"outliers:\", outside)\nprint(\"mean before:\", round(sum(values) / len(values), 2), \"median before:\", median(values))\nprint(\"mean after cap:\", round(sum(capped) / len(capped), 2), \"median after cap:\", median(capped))\nprint(\"choice: cap at the high fence\")\nprint(\"reason: the large value is a real payment\")\nprint(\"row checked:\", True)\nprint(\"never remove rows only because they make the numbers look nicer.\")",
      "tip": "The demo report shows one outlier, 140, before the cap. The mean before is 22.4 and the median before is 9.5. After capping the mean is 9.55 and the median is still 9.5. The choice, reason, check and caution explain the action.",
      "output": "rows: 10\noutliers: [140]\nmean before: 22.4 median before: 9.5\nmean after cap: 9.55 median after cap: 9.5\nchoice: cap at the high fence\nreason: the large value is a real payment\nrow checked: True\nnever remove rows only because they make the numbers look nicer.\n"
    },
    "task": "Start from these ten fixed {{v:main_ranges}}: {{n:11}}, {{n:12}}, {{n:12}}, {{n:13}}, {{n:14}}, {{n:12}}, {{n:13}}, {{n:11}}, {{n:13}}, {{n:180}}. Save them as {{v:main_ranges}}. Define this helper: {{fn:median}}({{v:main_ranges}}), {{fn:quartiles}}({{v:main_ranges}}) and also: {{fn:fences}}({{v:main_ranges}}). Set {{v:main_marks}}, {{v:main_grades}} = {{fn:fences}}({{v:main_ranges}}), {{v:outside}} = [{{v:main_ages}} {{v:for}} {{v:main_ages}} {{v:in}} {{v:main_ranges}} {{v:if}} {{v:main_ages}} < {{v:main_marks}} {{v:or}} {{v:main_ages}} > {{v:main_grades}}] and {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:main_ages}}, {{v:main_marks}}), {{v:main_grades}}) {{v:for}} {{v:main_ages}} {{v:in}} {{v:main_ranges}}]. Show {{s:\"rows:\"}}, {{fn:len}}({{v:main_ranges}}); {{s:\"outliers:\"}}, {{v:outside}}; {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:main_ranges}}) / {{fn:len}}({{v:main_ranges}}), {{n:2}}), {{s:\"median before:\"}}, {{fn:median}}({{v:main_ranges}}); {{s:\"mean after cap:\"}}, {{fn:round}}({{fn:sum}}({{v:capped}}) / {{fn:len}}({{v:capped}}), {{n:2}}), {{s:\"median after cap:\"}}, {{fn:median}}({{v:capped}}); {{s:\"choice: cap at the high fence\"}}; {{s:\"reason: the large value is a real payment\"}}; {{s:\"row checked:\"}}, {{v:True}}; and {{s:\"never remove rows only because they make the numbers look nicer.\"}}. Show exactly:\n{{out:rows: 10\\noutliers: [180]\\nmean before: 29.1 median before: 12.5\\nmean after cap: 12.55 median after cap: 12.5\\nchoice: cap at the high fence\\nreason: the large value is a real payment\\nrow checked: true\\nnever remove rows only because they make the numbers look nicer.}}",
    "expected": "rows: 10\noutliers: [180]\nmean before: 29.1 median before: 12.5\nmean after cap: 12.55 median after cap: 12.5\nchoice: cap at the high fence\nreason: the large value is a real payment\nrow checked: true\nnever remove rows only because they make the numbers look nicer.",
    "hint": "Use the same helpers from the fences and cap lessons. Compute capped from main_ranges, not from outside. Keep the labelled lines in the same order as the example.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_ranges = \[)(?=[^]*def median\(main_ranges\):)(?=[^]*def quartiles\(main_ranges\):)(?=[^]*def fences\(main_ranges\):)(?=[^]*main_marks, main_grades = fences\(main_ranges\))(?=[^]*outside = \[main_ages for main_ages in main_ranges if main_ages < main_marks or main_ages > main_grades\])(?=[^]*capped = \[min\(max\(main_ages, main_marks\), main_grades\) for main_ages in main_ranges\])(?=[^]*print\("rows:", len\(main_ranges\)\))(?=[^]*print\("outliers:", outside\))(?=[^]*print\("mean before:", round\(sum\(main_ranges\) \/ len\(main_ranges\), 2\), "median before:", median\(main_ranges\)\))(?=[^]*print\("mean after cap:", round\(sum\(capped\) \/ len\(capped\), 2\), "median after cap:", median\(capped\)\))(?=[^]*print\("choice: cap at the high fence"\))(?=[^]*print\("reason: the large value is a real payment"\))(?=[^]*print\("row checked:", True\))(?=[^]*print\("never remove rows only because they make the numbers look nicer\."\))/,
      "message": "Print one labelled honest report with outliers, before and after cap means and medians, choice, reason, check and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "honest cap report",
    "intro": "Report one large sale honestly: show the outlier row, compare drop and cap, then cap it and write the reason.",
    "task": "Use ten fixed {{v:rows}}: (Mina, 30); (Ned, 31); (Ola, 32); (Pim, 30); (Rhea, 31); (Sol, 32); (Tess, 30); (Ugo, 31); (Vera, 32); (Walt, 600). Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Build amounts from row[1], find outliers outside {{fn:fences}}(amounts), and print sorted amounts, mean before, median before, fences, each outlier as {{s:\"outlier:\"}} name amount and count. Build dropped amounts inside the fences and capped amounts with {{fn:min}} and {{fn:max}}, then print rounded drop mean, cap mean and median after cap. Set {{v:choice}} = {{s:\"cap at the fences\"}} and {{v:reason}} = {{s:\"walt is a real sale; cap keeps the row.\"}}. Print choice and reason, then {{s:\"row checked:\"}} and check whether Walt's amount is over the high fence. Show exactly: {{out:sorted: [30, 30, 30, 31, 31, 31, 32, 32, 32, 600]\\nmean before: 87.9\\nmedian before: 31.0\\nlow fence: 27.0 high fence: 35.0\\noutlier: Walt 600\\ncount: 1\\ndrop mean: 31.0 cap mean: 31.4\\nmedian after cap: 31.0\\nchoice: cap at the fences\\nreason: walt is a real sale; cap keeps the row.\\nrow checked: true}}",
    "expected": "sorted: [30, 30, 30, 31, 31, 31, 32, 32, 32, 600]\nmean before: 87.9\nmedian before: 31.0\nlow fence: 27.0 high fence: 35.0\noutlier: Walt 600\ncount: 1\ndrop mean: 31.0 cap mean: 31.4\nmedian after cap: 31.0\nchoice: cap at the fences\nreason: walt is a real sale; cap keeps the row.\nrow checked: true",
    "require": {
      "re": /(?=[\s\S]*def\s+fences\s*\()(?=[\s\S]*min\s*\(\s*max\s*\()(?=[\s\S]*not\s*\()(?=[\s\S]*for\s+\w+\s+in\s+rows)/,
      "message": "Use the fences helper, print the outlier row, compare drop and cap with min and max, then print the choice and reason."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project named rows",
    "ref": {
      "title": "twelve named rows",
      "text": "The small project starts with 12 hard-coded rows of (name, amount). Store the pairs and pull the amounts into their own list.",
      "code": "rows = [(\"Ada\", 10), (\"Ben\", 11)]\namounts = [row[1] for row in rows]\nprint(len(rows), amounts)",
      "line": "The small project starts with 12 hard-coded rows of (name, amount)"
    },
    "lesson": {
      "lead": "Store the 12 project rows as (name, amount) pairs. Build amounts from the pairs and print the row count, first row, last row and amounts.",
      "steps": [
        "Store the 12 fixed (name, amount) rows as rows.",
        "Set amounts = [row[1] for row in rows].",
        "Print rows count, first row, last row and amounts."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\namounts = [row[1] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"first:\", rows[0])\nprint(\"last:\", rows[-1])\nprint(\"amounts:\", amounts)",
      "tip": "The project has 12 rows. Ada 10 is first and Lea 900 is last. The amounts list has eleven close values and one huge value. Keeping names and amounts together lets the report point to the row behind an outlier.",
      "output": "rows: 12\nfirst: ('Ada', 10)\nlast: ('Lea', 900)\namounts: [10, 11, 12, 10, 11, 12, 13, 11, 10, 12, 11, 900]\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:main_rates}} with a {{v:main_loads}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:main_rates}}. Set {{v:amounts}} = [{{v:main_doses}}[{{n:1}}] {{v:for}} {{v:main_doses}} {{v:in}} {{v:main_rates}}]. Show {{s:\"rows:\"}}, {{fn:len}}({{v:main_rates}}); {{s:\"first:\"}}, {{v:main_rates}}[{{n:0}}]; {{s:\"last:\"}}, {{v:main_rates}}[{{n:-1}}]; and {{s:\"amounts:\"}}, {{v:amounts}}. Show exactly:\n{{out:rows: 12\\nfirst: ('ann', 5)\\nlast: ('lu', 150)\\namounts: [5, 6, 6, 7, 8, 6, 7, 5, 7, 8, 6, 150]}}",
    "expected": "rows: 12\nfirst: ('ann', 5)\nlast: ('lu', 150)\namounts: [5, 6, 6, 7, 8, 6, 7, 5, 7, 8, 6, 150]",
    "hint": "Keep each row as a pair. row[0] is the name and main_doses[1] is the amount. The comprehension amounts = [main_doses[1] for main_doses in main_rates] gives the numeric column.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_rates = \[)(?=[^]*amounts = \[main_doses\[1\] for main_doses in main_rates\])(?=[^]*print\("rows:", len\(main_rates\)\))(?=[^]*print\("first:", main_rates\[0\]\))(?=[^]*print\("last:", main_rates\[-1\]\))(?=[^]*print\("amounts:", amounts\))/,
      "message": "Store the 12 project main_rates, build the amounts list and print count, first row, last row and amounts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project fence report",
    "ref": {
      "title": "twelve-row fence report",
      "text": "Turn the 12 amounts into a labelled fence report. Print the row count, min, max, mean, median, q1, q3, iqr and both fences.",
      "code": "next_dips = [10, 11, 12]\nprint(\"rows:\", len(next_dips), \"median:\", 11)",
      "line": "Turn the 12 amounts into a labelled fence report"
    },
    "lesson": {
      "lead": "Compute the full fence report on the 12 project rows. Print labelled lines for rows, min and max, mean, median, q1, q3, iqr, low fence and high fence.",
      "steps": [
        "Build amounts and write median, quartiles and fences helpers.",
        "Compute q1, q3, iqr = q3 - q1 and low, high = fences(amounts).",
        "Print rows, min and max, mean, median, q1 and q3, iqr, and both fences."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(next_peaks):\n    ordered = sorted(next_peaks)\n    n = len(ordered)\n    next_valleys = n // 2\n    if n % 2 == 0:\n        return (ordered[next_valleys - 1] + ordered[next_valleys]) / 2\n    return ordered[next_valleys]\ndef quartiles(next_peaks):\n    ordered = sorted(next_peaks)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_peaks):\n    q1, q3 = quartiles(next_peaks)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nq1, q3 = quartiles(amounts)\niqr = q3 - q1\nlow, high = fences(amounts)\nprint(\"rows:\", len(rows))\nprint(\"min:\", min(amounts), \"max:\", max(amounts))\nprint(\"mean:\", round(sum(amounts) / len(amounts), 2))\nprint(\"median:\", median(amounts))\nprint(\"q1:\", q1, \"q3:\", q3, \"iqr:\", iqr)\nprint(\"low fence:\", low, \"high fence:\", high)",
      "tip": "The demo project prints 12 rows, min 10, max 900, mean 85.25 and median 11.0. The quartiles are q1 10.5 and q3 12.0, so iqr is 1.5. The fences are 8.25 and 14.25.",
      "output": "rows: 12\nmin: 10 max: 900\nmean: 85.25\nmedian: 11.0\nq1: 10.5 q3: 12.0 iqr: 1.5\nlow fence: 8.25 high fence: 14.25\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:main_offsets}} with a {{v:main_shifts}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:main_offsets}} and build {{v:amounts}}. Define this helper: {{fn:median}}({{v:main_gains}}), {{fn:quartiles}}({{v:main_gains}}) and also: {{fn:fences}}({{v:main_gains}}). Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}} = {{v:q3}} - {{v:q1}} and {{v:main_drops}}, {{v:main_peaks}} = {{fn:fences}}({{v:amounts}}). Show {{s:\"rows:\"}}, {{fn:len}}({{v:main_offsets}}); {{s:\"min:\"}}, {{fn:min}}({{v:amounts}}), {{s:\"max:\"}}, {{fn:max}}({{v:amounts}}); {{s:\"mean:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}); {{s:\"median:\"}}, {{fn:median}}({{v:amounts}}); {{s:\"q1:\"}}, {{v:q1}}, {{s:\"q3:\"}}, {{v:q3}}, {{s:\"iqr:\"}}, {{v:iqr}}; and {{s:\"low fence:\"}}, {{v:main_drops}}, {{s:\"high fence:\"}}, {{v:main_peaks}}. Show exactly:\n{{out:rows: 12\\nmin: 5 max: 150\\nmean: 18.42\\nmedian: 6.5\\nq1: 6.0 q3: 7.5 iqr: 1.5\\nlow fence: 3.75 high fence: 9.75}}",
    "expected": "rows: 12\nmin: 5 max: 150\nmean: 18.42\nmedian: 6.5\nq1: 6.0 q3: 7.5 iqr: 1.5\nlow fence: 3.75 high fence: 9.75",
    "hint": "For 12 main_gains each half has 6 main_gains, so quartiles averages the two middle main_gains of each half. Keep q1, q3 and iqr from the same call that gives the fences.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_offsets = \[)(?=[^]*def median\(main_gains\):)(?=[^]*def quartiles\(main_gains\):)(?=[^]*def fences\(main_gains\):)(?=[^]*amounts = \[row\[1\] for row in main_offsets\])(?=[^]*q1, q3 = quartiles\(amounts\))(?=[^]*iqr = q3 - q1)(?=[^]*main_drops, main_peaks = fences\(amounts\))(?=[^]*print\("rows:", len\(main_offsets\)\))(?=[^]*print\("min:", min\(amounts\), "max:", max\(amounts\)\))(?=[^]*print\("mean:", round\(sum\(amounts\) \/ len\(amounts\), 2\)\))(?=[^]*print\("median:", median\(amounts\)\))(?=[^]*print\("q1:", q1, "q3:", q3, "iqr:", iqr\))(?=[^]*print\("low fence:", main_drops, "high fence:", main_peaks\))/,
      "message": "Print the full labelled fence report for the 12 project task main_offsets.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project outlier rows",
    "ref": {
      "title": "project outlier rows",
      "text": "Use the project fences to find the outlier rows. Keep the whole (name, amount) pair so the report can name the row.",
      "code": "rows = [(\"Ada\", 10), (\"Lea\", 900)]\nprint([row[0] for row in rows if row[1] > 20])",
      "line": "Use the project fences to find the outlier rows"
    },
    "lesson": {
      "lead": "Find the outlier rows in the 12-row project. Print the outlier count and then each outlier row with its name and amount. The huge row needs a name so it can be checked.",
      "steps": [
        "Build amounts and call fences(amounts) for low and high.",
        "Set outliers = [row for row in rows if row[1] < low or row[1] > high].",
        "Print the outlier count and loop over outliers to print name and amount."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(next_spikes):\n    ordered = sorted(next_spikes)\n    n = len(ordered)\n    next_surges = n // 2\n    if n % 2 == 0:\n        return (ordered[next_surges - 1] + ordered[next_surges]) / 2\n    return ordered[next_surges]\ndef quartiles(next_spikes):\n    ordered = sorted(next_spikes)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_spikes):\n    q1, q3 = quartiles(next_spikes)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\noutliers = [row for row in rows if row[1] < low or row[1] > high]\nprint(\"outlier count:\", len(outliers))\nfor row in outliers:\n    print(\"outlier:\", row[0], row[1])",
      "tip": "On the demo rows, only Lea with 900 sits above the high fence 14.25. The report prints an outlier count of 1 and the line Lea 900. On the task rows, Lu with 150 is the single outlier.",
      "output": "outlier count: 1\noutlier: Lea 900\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:main_valleys}} with a {{v:main_dips}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:main_valleys}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:amounts}} = [{{v:main_spikes}}[{{n:1}}] {{v:for}} {{v:main_spikes}} {{v:in}} {{v:main_valleys}}], {{v:main_surges}}, {{v:main_drifts}} = {{fn:fences}}({{v:amounts}}) and {{v:outliers}} = [{{v:main_spikes}} {{v:for}} {{v:main_spikes}} {{v:in}} {{v:main_valleys}} {{v:if}} {{v:main_spikes}}[{{n:1}}] < {{v:main_surges}} {{v:or}} {{v:main_spikes}}[{{n:1}}] > {{v:main_drifts}}]. Show {{s:\"outlier count:\"}}, {{fn:len}}({{v:outliers}}) and for each {{v:main_spikes}} in {{v:outliers}} show {{s:\"outlier:\"}}, {{v:main_spikes}}[{{n:0}}], {{v:main_spikes}}[{{n:1}}]. Show exactly:\n{{out:outlier count: 1\\noutlier: lu 150}}",
    "expected": "outlier count: 1\noutlier: lu 150",
    "hint": "Check main_spikes[1] against both fences. Keep the pair in outliers so the loop can print main_spikes[0] as the name and main_spikes[1] as the amount.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_valleys = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*amounts = \[main_spikes\[1\] for main_spikes in main_valleys\])(?=[^]*main_surges, main_drifts = fences\(amounts\))(?=[^]*outliers = \[main_spikes for main_spikes in main_valleys if main_spikes\[1\] < main_surges or main_spikes\[1\] > main_drifts\])(?=[^]*print\("outlier count:", len\(outliers\)\))(?=[^]*for main_spikes in outliers:)(?=[^]*print\("outlier:", main_spikes\[0\], main_spikes\[1\]\))/,
      "message": "Find and print the outlier main_valleys in the 12 project task main_valleys.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project drop and cap",
    "ref": {
      "title": "mean and median fixes",
      "text": "Cap the project amounts at the fences and compare the summary before and after. Print the mean and median before, then the mean and median after cap.",
      "code": "print(\"mean before:\", 85.25, \"median before:\", 11.0)\nprint(\"mean after cap:\", 11.44, \"median after cap:\", 11.0)",
      "line": "Cap the project amounts at the fences and compare the summary before and after"
    },
    "lesson": {
      "lead": "Cap the 12 project amounts at the fences. Print the mean and median before capping, then print the mean and median after capping, using the same labelled order.",
      "steps": [
        "Build amounts, call fences(amounts) and set capped = [min(max(v, low), high) for v in amounts].",
        "Compute mean and median of amounts and capped.",
        "Print mean before and median before, then mean after cap and median after cap."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(next_drifts):\n    ordered = sorted(next_drifts)\n    n = len(ordered)\n    next_swings = n // 2\n    if n % 2 == 0:\n        return (ordered[next_swings - 1] + ordered[next_swings]) / 2\n    return ordered[next_swings]\ndef quartiles(next_drifts):\n    ordered = sorted(next_drifts)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_drifts):\n    q1, q3 = quartiles(next_drifts)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\ncapped = [min(max(v, low), high) for v in amounts]\nprint(\"mean before:\", round(sum(amounts) / len(amounts), 2), \"median before:\", median(amounts))\nprint(\"mean after cap:\", round(sum(capped) / len(capped), 2), \"median after cap:\", median(capped))",
      "tip": "The demo mean drops from 85.25 to 11.44 after capping 900 at 14.25. The median stays 11.0 before and after. The capped column still has 12 rows, so the report changes the value without hiding the row.",
      "output": "mean before: 85.25 median before: 11.0\nmean after cap: 11.44 median after cap: 11.0\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:main_swings}} with a {{v:main_waves}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:main_swings}}, build {{v:amounts}} and write {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:main_tides}}, {{v:main_currents}} = {{fn:fences}}({{v:amounts}}) and {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:main_pulses}}, {{v:main_tides}}), {{v:main_currents}}) {{v:for}} {{v:main_pulses}} {{v:in}} {{v:amounts}}]. Show {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}), {{s:\"median before:\"}}, {{fn:median}}({{v:amounts}}) and {{s:\"mean after cap:\"}}, {{fn:round}}({{fn:sum}}({{v:capped}}) / {{fn:len}}({{v:capped}}), {{n:2}}), {{s:\"median after cap:\"}}, {{fn:median}}({{v:capped}}). Show exactly:\n{{out:mean before: 18.42 median before: 6.5\\nmean after cap: 6.73 median after cap: 6.5}}",
    "expected": "mean before: 18.42 median before: 6.5\nmean after cap: 6.73 median after cap: 6.5",
    "hint": "Keep amounts and capped as two lists. Use round for each mean and leave each median unrounded.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_swings = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*amounts = \[row\[1\] for row in main_swings\])(?=[^]*main_tides, main_currents = fences\(amounts\))(?=[^]*capped = \[min\(max\(main_pulses, main_tides\), main_currents\) for main_pulses in amounts\])(?=[^]*print\("mean before:", round\(sum\(amounts\) \/ len\(amounts\), 2\), "median before:", median\(amounts\)\))(?=[^]*print\("mean after cap:", round\(sum\(capped\) \/ len\(capped\), 2\), "median after cap:", median\(capped\)\))/,
      "message": "Cap the 12 project task amounts and print mean and median before and after capping.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project aligned rows",
    "ref": {
      "title": "three aligned project rows",
      "text": "Show the first 3 project rows in an aligned table with three columns: name, amount and capped amount. Use widths 12, 8 and 8, with ljust for the name and rjust for the two numbers.",
      "code": "print(\"name\".ljust(12) + \"amount\".rjust(8) + \"capped\".rjust(8))",
      "line": "Show the first 3 project rows in an aligned table with three columns: name, amount and capped…"
    },
    "lesson": {
      "lead": "Build the aligned header and print the first 3 project rows with name, original amount and capped amount. Capped means min(max(amount, low), high) rounded to two places.",
      "steps": [
        "Compute low and high from fences(amounts).",
        "Build header = \"name\".ljust(12) + \"amount\".rjust(8) + \"capped\".rjust(8) and print it.",
        "For i in range(3), print rows[i][0] with ljust 12 and the amount and capped value with rjust 8."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(next_waves):\n    ordered = sorted(next_waves)\n    n = len(ordered)\n    next_tides = n // 2\n    if n % 2 == 0:\n        return (ordered[next_tides - 1] + ordered[next_tides]) / 2\n    return ordered[next_tides]\ndef quartiles(next_waves):\n    ordered = sorted(next_waves)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_waves):\n    q1, q3 = quartiles(next_waves)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [next_currents[1] for next_currents in rows]\nlow, high = fences(amounts)\nheader = \"name\".ljust(12) + \"amount\".rjust(8) + \"capped\".rjust(8)\nprint(header)\nfor i in range(3):\n    name, amount = rows[i]\n    capped = round(min(max(amount, low), high), 2)\n    print(str(name).ljust(12) + str(amount).rjust(8) + str(capped).rjust(8))",
      "tip": "The header labels the three columns. The first three rows are Ada, Ben and Cara, with amounts 10, 11 and 12, all inside the fences so amount and capped match. On the task rows the first three names are Ann, Bo and Cy.",
      "output": "name          amount  capped\nAda               10      10\nBen               11      11\nCara              12      12\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:main_beams}} with a {{v:main_flares}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:main_beams}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers, build {{v:amounts}} and set {{v:raw_readings}}, {{v:raw_levels}} = {{fn:fences}}({{v:amounts}}). Show {{v:header}} = {{s:\"name\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"amount\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"capped\"}}.{{fn:rjust}}({{n:8}}). For {{v:i}} over this range: {{fn:range}}({{n:3}}), unpack {{v:main_flares}}, {{v:amount}} = {{v:main_beams}}[{{v:i}}], compute {{v:capped}} = {{fn:round}}({{fn:min}}({{fn:max}}({{v:amount}}, {{v:raw_readings}}), {{v:raw_levels}}), {{n:2}}) and show: {{fn:str}}({{v:main_flares}}).{{fn:ljust}}({{n:12}}) + {{fn:str}}({{v:amount}}).{{fn:rjust}}({{n:8}}) + {{fn:str}}({{v:capped}}).{{fn:rjust}}({{n:8}}). Show exactly:\n{{out:name amount capped\\nann 5 5\\nbo 6 6\\ncy 6 6}}",
    "expected": "name amount capped\nann 5 5\nbo 6 6\ncy 6 6",
    "hint": "Turn each value into text before using ljust or rjust. Use range(3) so the table shows exactly three rows. The capped value uses the same fences as the report.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_beams = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*raw_readings, raw_levels = fences\(amounts\))(?=[^]*header = "name"\.ljust\(12\) \+ "amount"\.rjust\(8\) \+ "capped"\.rjust\(8\))(?=[^]*print\(header\))(?=[^]*for i in range\(3\):)(?=[^]*main_flares, amount = main_beams\[i\])(?=[^]*capped = round\(min\(max\(amount, raw_readings\), raw_levels\), 2\))(?=[^]*print\(str\(main_flares\)\.ljust\(12\) \+ str\(amount\)\.rjust\(8\) \+ str\(capped\)\.rjust\(8\)\))/,
      "message": "Print an aligned header and the first three project task main_beams with main_flares, amount and capped amount.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "twelve row cap report",
    "intro": "Run a compact named-row project: fence report, one outlier, cap mean and median, and three aligned rows.",
    "task": "Use twelve fixed {{v:rows}}: (Alma, 52); (Bram, 54); (Cora, 53); (Dale, 55); (Elin, 52); (Finn, 54); (Gina, 53); (Hugo, 55); (Ines, 54); (Jude, 53); (Kira, 54); (Lars, 520). Save them as {{v:rows}} and build amounts from row[1]. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers, set {{v:low}}, {{v:high}} = {{fn:fences}}(amounts). Print rows, min and max, mean before, median before, fences, each outlier as {{s:\"outlier:\"}} name amount, and the count. Cap each amount with {{fn:round}}({{fn:min}}({{fn:max}}(amount, {{v:low}}), {{v:high}}), {{n:2}}) and print mean after cap and median after cap. Print the header of {{s:\"name\"}}.{{fn:ljust}}({{n:10}}) + {{s:\"amount\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"capped\"}}.{{fn:rjust}}({{n:8}}), then the first three rows in those columns with {{fn:str}}, {{fn:ljust}} and {{fn:rjust}}. Show exactly: {{out:rows: 12\\nmin: 52 max: 520\\nmean before: 92.42 median before: 54.0\\nlow fence: 50.75 high fence: 56.75\\noutlier: Lars 520\\ncount: 1\\nmean after cap: 53.81 median after cap: 54.0\\nname amount capped\\nAlma 52 52\\nBram 54 54\\nCora 53 53}}",
    "expected": "rows: 12\nmin: 52 max: 520\nmean before: 92.42 median before: 54.0\nlow fence: 50.75 high fence: 56.75\noutlier: Lars 520\ncount: 1\nmean after cap: 53.81 median after cap: 54.0\nname amount capped\nAlma 52 52\nBram 54 54\nCora 53 53",
    "require": {
      "re": /(?=[\s\S]*def\s+median\s*\()(?=[\s\S]*def\s+quartiles\s*\()(?=[\s\S]*def\s+fences\s*\()(?=[\s\S]*min\s*\(\s*max\s*\()(?=[\s\S]*ljust\s*\()(?=[\s\S]*rjust\s*\()/,
      "message": "Write the three helpers, cap with min and max, then print the fence report and aligned rows with ljust and rjust."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project checks",
    "ref": {
      "title": "check the report",
      "text": "A short check stops a silent mistake.",
      "code": "print(12 == 12, 8.25 < 14.25)",
      "line": "A short check stops a silent mistake"
    },
    "lesson": {
      "lead": "Run four checks on the 12-row project after computing the fences, outliers and capped values. Print one labelled line for each check: row count, capped values inside fences, outlier count match and fence order.",
      "steps": [
        "Build amounts, fences, outliers and capped from the 12 rows.",
        "Check len(rows) == 12 and all(low <= v <= high for v in capped).",
        "Check the outlier count with a second count loop and check low < high."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    next_pulses = n // 2\n    if n % 2 == 0:\n        return (ordered[next_pulses - 1] + ordered[next_pulses]) / 2\n    return ordered[next_pulses]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nlow, high = fences(amounts)\noutliers = [row for row in rows if row[1] < low or row[1] > high]\ncapped = [min(max(v, low), high) for v in amounts]\nsecond_count = sum(1 for row in rows if row[1] < low or row[1] > high)\nprint(\"rows are 12:\", len(rows) == 12)\nprint(\"all capped inside fence:\", all(low <= v <= high for v in capped))\nprint(\"outlier count matches:\", len(outliers) == second_count)\nprint(\"fences order ok:\", low < high)",
      "tip": "All four checks print True. Twelve rows were stored, every capped amount sits inside the fences, the outlier count matches a second count, and the low fence is below the high fence. Checks do not prove the data is clean, but they catch bookkeeping slips.",
      "output": "rows are 12: True\nall capped inside fence: True\noutlier count matches: True\nfences order ok: True\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:raw_depths}} with a {{v:raw_heights}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:raw_depths}} and build {{v:amounts}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Calculate {{v:raw_widths}}, {{v:raw_speeds}} = {{fn:fences}}({{v:amounts}}), {{v:outliers}} = [{{v:raw_distances}} {{v:for}} {{v:raw_distances}} {{v:in}} {{v:raw_depths}} {{v:if}} {{v:raw_distances}}[{{n:1}}] < {{v:raw_widths}} {{v:or}} {{v:raw_distances}}[{{n:1}}] > {{v:raw_speeds}}] and {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:raw_spans}}, {{v:raw_widths}}), {{v:raw_speeds}}) {{v:for}} {{v:raw_spans}} {{v:in}} {{v:amounts}}]. Set {{v:second_count}} = {{fn:sum}}({{n:1}} for {{v:raw_distances}} in {{v:raw_depths}} if {{v:raw_distances}}[{{n:1}}] < {{v:raw_widths}} or {{v:raw_distances}}[{{n:1}}] > {{v:raw_speeds}}). Show {{s:\"rows are 12:\"}}, {{fn:len}}({{v:raw_depths}}) == {{n:12}}; {{s:\"all capped inside fence:\"}}, {{fn:all}}({{v:raw_widths}} <= {{v:raw_spans}} <= {{v:raw_speeds}} for {{v:raw_spans}} in {{v:capped}}); {{s:\"outlier count matches:\"}}, {{fn:len}}({{v:outliers}}) == {{v:second_count}}; and {{s:\"fences order ok:\"}}, {{v:raw_widths}} < {{v:raw_speeds}}. Show exactly:\n{{out:rows are 12: true\\nall capped inside fence: true\\noutlier count matches: true\\nfences order ok: true}}",
    "expected": "rows are 12: true\nall capped inside fence: true\noutlier count matches: true\nfences order ok: true",
    "hint": "The generator inside all returns True when every capped value is between raw_widths and raw_speeds. second_count repeats the outlier test so the two counts can be compared.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_depths = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*raw_widths, raw_speeds = fences\(amounts\))(?=[^]*outliers = \[raw_distances for raw_distances in raw_depths if raw_distances\[1\] < raw_widths or raw_distances\[1\] > raw_speeds\])(?=[^]*capped = \[min\(max\(raw_spans, raw_widths\), raw_speeds\) for raw_spans in amounts\])(?=[^]*second_count = sum\(1 for raw_distances in raw_depths if raw_distances\[1\] < raw_widths or raw_distances\[1\] > raw_speeds\))(?=[^]*print\("rows are 12:", len\(raw_depths\) == 12\))(?=[^]*print\("all capped inside fence:", all\(raw_widths <= raw_spans <= raw_speeds for raw_spans in capped\)\))(?=[^]*print\("outlier count matches:", len\(outliers\) == second_count\))(?=[^]*print\("fences order ok:", raw_widths < raw_speeds\))/,
      "message": "Run and print four checks on the 12-raw_distances project: raw_distances count, capped values inside fences, outlier count match and fence order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project drop check",
    "ref": {
      "title": "project drop check",
      "text": "Capping keeps all 12 rows. Dropping removes the outlier rows.",
      "code": "print(\"drop rows:\", 11, \"cap rows:\", 12)",
      "line": "Capping keeps all 12 rows"
    },
    "lesson": {
      "lead": "Compare drop and cap on the 12-row project. Print one line for the dropped table with row count, mean and median, and one line for the capped table with row count, mean and median.",
      "steps": [
        "Build dropped_rows and capped_amounts from the project fences.",
        "Set dropped_amounts = [row[1] for row in dropped_rows].",
        "Print drop rows, drop mean, drop median, then cap rows, cap mean, cap median."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(next_beams):\n    ordered = sorted(next_beams)\n    n = len(ordered)\n    next_flares = n // 2\n    if n % 2 == 0:\n        return (ordered[next_flares - 1] + ordered[next_flares]) / 2\n    return ordered[next_flares]\ndef quartiles(next_beams):\n    ordered = sorted(next_beams)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(next_beams):\n    q1, q3 = quartiles(next_beams)\n    iqr = q3 - q1\n    top_readings = round(q1 - 1.5 * iqr, 2)\n    top_levels = round(q3 + 1.5 * iqr, 2)\n    return top_readings, top_levels\namounts = [row[1] for row in rows]\ntop_readings, top_levels = fences(amounts)\ndropped_rows = [row for row in rows if not (row[1] < top_readings or row[1] > top_levels)]\ndropped_amounts = [row[1] for row in dropped_rows]\ncapped_amounts = [min(max(v, top_readings), top_levels) for v in amounts]\nprint(\"drop rows:\", len(dropped_rows), \"drop mean:\", round(sum(dropped_amounts) / len(dropped_amounts), 2), \"drop median:\", median(dropped_amounts))\nprint(\"cap rows:\", len(rows), \"cap mean:\", round(sum(capped_amounts) / len(capped_amounts), 2), \"cap median:\", median(capped_amounts))",
      "tip": "On the demo project, drop keeps 11 rows with mean 11.18 and median 11, while cap keeps 12 rows with mean 11.44 and median 11.0. The medians stay close, and the row counts show the real difference between the two fixes.",
      "output": "drop rows: 11 drop mean: 11.18 drop median: 11\ncap rows: 12 cap mean: 11.44 cap median: 11.0\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:raw_ranges}} with a {{v:raw_marks}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:raw_ranges}} and build {{v:amounts}}. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Set {{v:raw_grades}}, {{v:raw_ages}} = {{fn:fences}}({{v:amounts}}), {{v:dropped_rows}} = [{{v:raw_rates}} {{v:for}} {{v:raw_rates}} {{v:in}} {{v:raw_ranges}} {{v:if}} {{v:not}} ({{v:raw_rates}}[{{n:1}}] < {{v:raw_grades}} {{v:or}} {{v:raw_rates}}[{{n:1}}] > {{v:raw_ages}})], {{v:dropped_amounts}} = [{{v:raw_rates}}[{{n:1}}] {{v:for}} {{v:raw_rates}} {{v:in}} {{v:dropped_rows}}] and {{v:capped_amounts}} = [{{fn:min}}({{fn:max}}({{v:raw_loads}}, {{v:raw_grades}}), {{v:raw_ages}}) {{v:for}} {{v:raw_loads}} {{v:in}} {{v:amounts}}]. Show {{s:\"drop rows:\"}}, {{fn:len}}({{v:dropped_rows}}), {{s:\"drop mean:\"}}, {{fn:round}}({{fn:sum}}({{v:dropped_amounts}}) / {{fn:len}}({{v:dropped_amounts}}), {{n:2}}), {{s:\"drop median:\"}}, {{fn:median}}({{v:dropped_amounts}}). Then show {{s:\"cap rows:\"}}, {{fn:len}}({{v:raw_ranges}}), {{s:\"cap mean:\"}}, {{fn:round}}({{fn:sum}}({{v:capped_amounts}}) / {{fn:len}}({{v:capped_amounts}}), {{n:2}}), {{s:\"cap median:\"}}, {{fn:median}}({{v:capped_amounts}}). Show exactly:\n{{out:drop rows: 11 drop mean: 6.45 drop median: 6\\ncap rows: 12 cap mean: 6.73 cap median: 6.5}}",
    "expected": "drop rows: 11 drop mean: 6.45 drop median: 6\ncap rows: 12 cap mean: 6.73 cap median: 6.5",
    "hint": "The drop median uses dropped_amounts with 11 values; the cap median uses capped_amounts with 12 values. Keep both rows counts in the lines so a reader sees how many raw_ranges each fix keeps.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_ranges = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*raw_grades, raw_ages = fences\(amounts\))(?=[^]*dropped_rows = \[raw_rates for raw_rates in raw_ranges if not \(raw_rates\[1\] < raw_grades or raw_rates\[1\] > raw_ages\)\])(?=[^]*dropped_amounts = \[raw_rates\[1\] for raw_rates in dropped_rows\])(?=[^]*capped_amounts = \[min\(max\(raw_loads, raw_grades\), raw_ages\) for raw_loads in amounts\])(?=[^]*print\("drop rows:", len\(dropped_rows\), "drop mean:", round\(sum\(dropped_amounts\) \/ len\(dropped_amounts\), 2\), "drop median:", median\(dropped_amounts\)\))(?=[^]*print\("cap rows:", len\(raw_ranges\), "cap mean:", round\(sum\(capped_amounts\) \/ len\(capped_amounts\), 2\), "cap median:", median\(capped_amounts\)\))/,
      "message": "Print the drop and cap raw_rates counts, means and medians for the 12 project task raw_ranges.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "final project report",
    "ref": {
      "title": "full project report",
      "text": "The full project report brings every step together: row count, min, max, mean and median before, quartiles, fences, outlier rows, mean and median after capping, the written choice and reason, the row check,…",
      "code": "print(\"rows:\", 12, \"outlier count:\", 1)",
      "line": "The full project report brings every step together: row count, min, max, mean and median…"
    },
    "lesson": {
      "lead": "Print the full project report for the 12 fixed rows. Include the fence report, outlier count and outlier row lines, mean and median before and after capping, the chosen cap fix with its reason, the row check, the caution line, the aligned header and the first 3 aligned rows.",
      "steps": [
        "Build amounts, fences, outliers, capped values and the before and after means and medians.",
        "Print rows, min and max, mean and median before, q1 and q3 and iqr, fences, outlier count and each outlier row, mean and median after cap.",
        "Print choice, reason, row check, caution, aligned header and the first 3 rows with name, amount and capped amount."
      ],
      "code": "rows = [\n    (\"Ada\", 10),\n    (\"Ben\", 11),\n    (\"Cara\", 12),\n    (\"Dan\", 10),\n    (\"Eli\", 11),\n    (\"Fay\", 12),\n    (\"Gus\", 13),\n    (\"Hana\", 11),\n    (\"Ivy\", 10),\n    (\"Jon\", 12),\n    (\"Kim\", 11),\n    (\"Lea\", 900)\n]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    top_depths = n // 2\n    if n % 2 == 0:\n        return (ordered[top_depths - 1] + ordered[top_depths]) / 2\n    return ordered[top_depths]\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    q1 = median(ordered[:half])\n    q3 = median(ordered[n - half:])\n    return q1, q3\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\namounts = [row[1] for row in rows]\nq1, q3 = quartiles(amounts)\niqr = q3 - q1\nlow, high = fences(amounts)\noutliers = [row for row in rows if row[1] < low or row[1] > high]\ncapped = [min(max(v, low), high) for v in amounts]\nprint(\"rows:\", len(rows))\nprint(\"min:\", min(amounts), \"max:\", max(amounts))\nprint(\"mean before:\", round(sum(amounts) / len(amounts), 2), \"median before:\", median(amounts))\nprint(\"q1:\", q1, \"q3:\", q3, \"iqr:\", iqr)\nprint(\"low fence:\", low, \"high fence:\", high)\nprint(\"outlier count:\", len(outliers))\nfor row in outliers:\n    print(\"outlier:\", row[0], row[1])\nprint(\"mean after cap:\", round(sum(capped) / len(capped), 2), \"median after cap:\", median(capped))\nprint(\"choice: cap at the fences\")\nprint(\"reason: the large amount is a real value; cap keeps the row.\")\nprint(\"row check: suspicious row checked before any change\")\nprint(\"caution: never remove rows only because they make the numbers look nicer.\")\nheader = \"name\".ljust(12) + \"amount\".rjust(8) + \"capped\".rjust(8)\nprint(header)\nfor i in range(3):\n    name, amount = rows[i]\n    capped_value = round(min(max(amount, low), high), 2)\n    print(str(name).ljust(12) + str(amount).rjust(8) + str(capped_value).rjust(8))",
      "tip": "On the demo project the report shows 12 rows, min 10, max 900, mean 85.25 and median 11.0 before capping. The fences are 8.25 and 14.25, the outlier is Lea 900, and after capping the mean is 11.44 and the median is 11.0. The first three aligned rows are Ada 10 10, Ben 11 11 and Cara 12 12.",
      "output": "rows: 12\nmin: 10 max: 900\nmean before: 85.25 median before: 11.0\nq1: 10.5 q3: 12.0 iqr: 1.5\nlow fence: 8.25 high fence: 14.25\noutlier count: 1\noutlier: Lea 900\nmean after cap: 11.44 median after cap: 11.0\nchoice: cap at the fences\nreason: the large amount is a real value; cap keeps the row.\nrow check: suspicious row checked before any change\ncaution: never remove rows only because they make the numbers look nicer.\nname          amount  capped\nAda               10      10\nBen               11      11\nCara              12      12\n"
    },
    "task": "Start from these {{n:12}} fixed {{v:raw_doses}} with a {{v:raw_offsets}} and an {{v:amount}}: (Ann, {{n:5}}); (Bo, {{n:6}}); (Cy, {{n:6}}); (Di, {{n:7}}); (Ed, {{n:8}}); (Fi, {{n:6}}); (Gu, {{n:7}}); (Hal, {{n:5}}); (Ivy, {{n:7}}); (Jo, {{n:8}}); (Kit, {{n:6}}); (Lu, {{n:150}}). Save them as {{v:raw_doses}}, build {{v:amounts}} and write {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers. Calculate {{v:q1}}, {{v:q3}}, {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:raw_shifts}}, {{v:raw_gains}} = {{fn:fences}}({{v:amounts}}), {{v:outliers}} = [{{v:raw_drops}} {{v:for}} {{v:raw_drops}} {{v:in}} {{v:raw_doses}} {{v:if}} {{v:raw_drops}}[{{n:1}}] < {{v:raw_shifts}} {{v:or}} {{v:raw_drops}}[{{n:1}}] > {{v:raw_gains}}] and {{v:capped}} = [{{fn:min}}({{fn:max}}({{v:raw_peaks}}, {{v:raw_shifts}}), {{v:raw_gains}}) {{v:for}} {{v:raw_peaks}} {{v:in}} {{v:amounts}}]. Show {{s:\"rows:\"}}, {{fn:len}}({{v:raw_doses}}); {{s:\"min:\"}}, {{fn:min}}({{v:amounts}}), {{s:\"max:\"}}, {{fn:max}}({{v:amounts}}); {{s:\"mean before:\"}}, {{fn:round}}({{fn:sum}}({{v:amounts}}) / {{fn:len}}({{v:amounts}}), {{n:2}}), {{s:\"median before:\"}}, {{fn:median}}({{v:amounts}}); {{s:\"q1:\"}}, {{v:q1}}, {{s:\"q3:\"}}, {{v:q3}}, {{s:\"iqr:\"}}, {{v:iqr}}; {{s:\"low fence:\"}}, {{v:raw_shifts}}, {{s:\"high fence:\"}}, {{v:raw_gains}}; {{s:\"outlier count:\"}}, {{fn:len}}({{v:outliers}}); and for each {{v:raw_drops}} in {{v:outliers}} show {{s:\"outlier:\"}}, {{v:raw_drops}}[{{n:0}}], {{v:raw_drops}}[{{n:1}}]. Show {{s:\"mean after cap:\"}}, {{fn:round}}({{fn:sum}}({{v:capped}}) / {{fn:len}}({{v:capped}}), {{n:2}}), {{s:\"median after cap:\"}}, {{fn:median}}({{v:capped}}); {{s:\"choice: cap at the fences\"}}; {{s:\"reason: the large amount is a real value; cap keeps the row.\"}}; {{s:\"row check: suspicious row checked before any change\"}}; and {{s:\"caution: never remove rows only because they make the numbers look nicer.\"}} Create {{v:header}} = {{s:\"name\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"amount\"}}.{{fn:rjust}}({{n:8}}) + {{s:\"capped\"}}.{{fn:rjust}}({{n:8}}) and show it. For {{v:i}} over this range: {{fn:range}}({{n:3}}), show: {{fn:str}}({{v:raw_offsets}}).{{fn:ljust}}({{n:12}}) + {{fn:str}}({{v:amount}}).{{fn:rjust}}({{n:8}}) + {{fn:str}}({{v:capped_value}}).{{fn:rjust}}({{n:8}}) with {{v:capped_value}} = {{fn:round}}({{fn:min}}({{fn:max}}({{v:amount}}, {{v:raw_shifts}}), {{v:raw_gains}}), {{n:2}}). Show exactly:\n{{out:rows: 12\\nmin: 5 max: 150\\nmean before: 18.42 median before: 6.5\\nq1: 6.0 q3: 7.5 iqr: 1.5\\nlow fence: 3.75 high fence: 9.75\\noutlier count: 1\\noutlier: lu 150\\nmean after cap: 6.73 median after cap: 6.5\\nchoice: cap at the fences\\nreason: the large amount is a real value; cap keeps the row.\\nrow check: suspicious row checked before any change\\ncaution: never remove rows only because they make the numbers look nicer.\\nname amount capped\\nann 5 5\\nbo 6 6\\ncy 6 6}}",
    "expected": "rows: 12\nmin: 5 max: 150\nmean before: 18.42 median before: 6.5\nq1: 6.0 q3: 7.5 iqr: 1.5\nlow fence: 3.75 high fence: 9.75\noutlier count: 1\noutlier: lu 150\nmean after cap: 6.73 median after cap: 6.5\nchoice: cap at the fences\nreason: the large amount is a real value; cap keeps the row.\nrow check: suspicious row checked before any change\ncaution: never remove rows only because they make the numbers look nicer.\nname amount capped\nann 5 5\nbo 6 6\ncy 6 6",
    "hint": "Keep the report order fixed. The aligned loop uses a separate variable capped_value so the capped list stays intact. Use raw_gains and raw_shifts for the capped table just as in the before and after lines.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_doses = \[)(?=[^]*def median\(values\):)(?=[^]*def quartiles\(values\):)(?=[^]*def fences\(values\):)(?=[^]*q1, q3 = quartiles\(amounts\))(?=[^]*iqr = q3 - q1)(?=[^]*raw_shifts, raw_gains = fences\(amounts\))(?=[^]*outliers = \[raw_drops for raw_drops in raw_doses if raw_drops\[1\] < raw_shifts or raw_drops\[1\] > raw_gains\])(?=[^]*capped = \[min\(max\(raw_peaks, raw_shifts\), raw_gains\) for raw_peaks in amounts\])(?=[^]*print\("rows:", len\(raw_doses\)\))(?=[^]*print\("min:", min\(amounts\), "max:", max\(amounts\)\))(?=[^]*print\("mean before:", round\(sum\(amounts\) \/ len\(amounts\), 2\), "median before:", median\(amounts\)\))(?=[^]*print\("q1:", q1, "q3:", q3, "iqr:", iqr\))(?=[^]*print\("low fence:", raw_shifts, "high fence:", raw_gains\))(?=[^]*print\("outlier count:", len\(outliers\)\))(?=[^]*for raw_drops in outliers:)(?=[^]*print\("outlier:", raw_drops\[0\], raw_drops\[1\]\))(?=[^]*print\("mean after cap:", round\(sum\(capped\) \/ len\(capped\), 2\), "median after cap:", median\(capped\)\))(?=[^]*print\("choice: cap at the fences"\))(?=[^]*print\("reason: the large amount is a real value; cap keeps the row\."\))(?=[^]*print\("row check: suspicious row checked before any change"\))(?=[^]*print\("caution: never remove rows only because they make the numbers look nicer\."\))(?=[^]*header = "name"\.ljust\(12\) \+ "amount"\.rjust\(8\) \+ "capped"\.rjust\(8\))(?=[^]*print\(header\))(?=[^]*for i in range\(3\):)(?=[^]*raw_offsets, amount = raw_doses\[i\])(?=[^]*capped_value = round\(min\(max\(amount, raw_shifts\), raw_gains\), 2\))(?=[^]*print\(str\(raw_offsets\)\.ljust\(12\) \+ str\(amount\)\.rjust\(8\) \+ str\(capped_value\)\.rjust\(8\)\))/,
      "message": "Print the full 12-raw_drops project report with fence report, outlier raw_doses, before and after cap mean and median, choice, reason, check, caution and three aligned raw_doses.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "two outlier project exit",
    "intro": "Finish with a named-row project that has one tiny and one huge value, both fixes, a written reason and aligned rows.",
    "steps": [
      "Store the 12 fixed (name, amount) rows and build the amounts list.",
      "Write median, quartiles and fences helpers, then compute q1, q3, iqr and both fences.",
      "Find the outlier rows with the fences, cap the amounts and compute mean and median before and after capping.",
      "Print the labelled report lines, each outlier row, the choice, reason, row check and caution.",
      "Print the aligned header and the first 3 rows with name, amount and capped amount.",
      "End with the closing sentence."
    ],
    "task": "Use twelve fixed {{v:rows}}: (Nora, 3); (Otis, 70); (Pia, 71); (Quin, 72); (Remy, 70); (Sara, 71); (Timo, 72); (Una, 70); (Vito, 71); (Wren, 72); (Yuki, 71); (Zane, 880). Build amounts from row[1]. Define {{fn:median}}, {{fn:quartiles}} and {{fn:fences}} helpers, set {{v:low}}, {{v:high}} = {{fn:fences}}(amounts). Print rows, min and max, mean before, median before, fences, each outlier as {{s:\"outlier:\"}} name amount, drop mean, cap mean (pushed with {{fn:min}} and {{fn:max}}) and median after cap. Set {{v:choice}} = {{s:\"cap at the fences\"}} and {{v:reason}} = {{s:\"both are real sales; cap keeps all rows.\"}}. Print choice, reason, then the aligned header and first three rows with {{fn:ljust}}, {{fn:rjust}} and {{fn:str}}. Show exactly: {{out:rows: 12\\nmin: 3 max: 880\\nmean before: 132.75 median before: 71.0\\nlow fence: 67.0 high fence: 75.0\\noutlier: Nora 3\\noutlier: Zane 880\\ndrop mean: 71.0 cap mean: 71.0\\nmedian after cap: 71.0\\nchoice: cap at the fences\\nreason: both are real sales; cap keeps all rows.\\nname amount capped\\nNora 3 67.0\\nOtis 70 70\\nPia 71 71}}",
    "expected": "rows: 12\nmin: 3 max: 880\nmean before: 132.75 median before: 71.0\nlow fence: 67.0 high fence: 75.0\noutlier: Nora 3\noutlier: Zane 880\ndrop mean: 71.0 cap mean: 71.0\nmedian after cap: 71.0\nchoice: cap at the fences\nreason: both are real sales; cap keeps all rows.\nname amount capped\nNora 3 67.0\nOtis 70 70\nPia 71 71",
    "require": {
      "re": /(?=[\s\S]*def\s+median\s*\()(?=[\s\S]*def\s+quartiles\s*\()(?=[\s\S]*def\s+fences\s*\()(?=[\s\S]*min\s*\(\s*max\s*\()(?=[\s\S]*ljust\s*\()(?=[\s\S]*rjust\s*\()/,
      "message": "Use the median, quartiles and fences helpers, compare drop and cap, then print the report and three aligned rows."
    }
  }
];
