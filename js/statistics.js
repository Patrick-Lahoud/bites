// Statistics: describe data with center, spread, outliers and correlation.
// 33 lessons, a challenge after each block of lessons, and one exit ticket.
// Every lesson adds one item to the Statistics reference tab.
// Each demo and task prints a short report, and chart lessons save PNG files,
// so every result can be checked from the output.

export const STATS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one number for many",
    "ref": {
      "title": "what statistics is for",
      "text": "Statistics turns a long list into a short description. One number stands for the group as a whole, and another number shows how spread out the values are.",
      "code": "import numpy as np\nnumbers = np.array([4, 6, 5, 7, 3])\nprint(\"numbers:\", numbers)\nprint(\"many values -> one typical value\")\nprint(\"many values -> one spread value\")",
      "line": "Statistics turns a long list into a short description"
    },
    "lesson": {
      "lead": "Statistics is a short description of many numbers. One number says what is typical; one number says how far apart the values are.",
      "steps": [
        "Keep the numbers together in one array.",
        "A typical value stands for the whole group.",
        "A spread value says how far apart the numbers sit."
      ],
      "code": "import numpy as np\nnumbers = np.array([4, 6, 5, 7, 3])\nprint(\"numbers:\", numbers)\nprint(\"many values -> one typical value\")\nprint(\"many values -> one spread value\")",
      "tip": "Every summary in this unit answers one of two questions: what is typical, or how spread out is the data.",
      "output": "numbers: [4 6 5 7 3]\nmany values -> one typical value\nmany values -> one spread value"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}]. Print the array with the label {{s:\"numbers:\"}}, then print the two summary lines:\n{{out:numbers: [3 5 7 9]\\nmany values -> one typical value\\nmany values -> one spread value}}.",
    "expected": "numbers: [3 5 7 9]\nmany values -> one typical value\nmany values -> one spread value",
    "hint": "Use import numpy as np, make numbers = np.array([3, 5, 7, 9]), then print the array and the two summary lines.",
    "require": {
      "re": /np\.array\s*\(/,
      "message": "Make the numbers with np.array([...])."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "mean by hand",
    "ref": {
      "title": "mean by hand",
      "text": "Add all the numbers, then divide by how many there are. total / len(numbers) is the mean, also called the average.",
      "code": "numbers = [4, 6, 5, 7, 3]\ntotal = sum(numbers)\nmean = total / len(numbers)\nprint(total, mean)",
      "line": "Add all the numbers, then divide by how many there are"
    },
    "lesson": {
      "lead": "The mean is the first typical value. Add the numbers, then share the total equally among the count.",
      "steps": [
        "Add the list with sum(numbers).",
        "Count the items with len(numbers).",
        "Divide the total by the count."
      ],
      "code": "numbers = [6, 8, 4, 10]\ntotal = sum(numbers)\nmean = total / len(numbers)\nprint(\"total:\", total)\nprint(\"mean:\", mean)",
      "tip": "The mean does not have to be a value in the list. With [6, 8, 4, 10] it is 7.0, which is not one of the numbers.",
      "output": "total: 28\nmean: 7.0"
    },
    "task": "Make {{v:numbers}} as [{{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}]. Add the list with {{fn:sum}} and divide by its length with {{fn:len}} to get the mean. Print the total and mean with their labels:\n{{out:total: 28\\nmean: 7.0}}.",
    "expected": "total: 28\nmean: 7.0",
    "hint": "Set total = sum(numbers) and mean = total / len(numbers), then print each with its label.",
    "require": {
      "re": /(?=[\s\S]*sum\s*\()(?=[\s\S]*len\s*\()/,
      "message": "Use sum(numbers) and len(numbers) to find the mean by hand."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "mean with NumPy",
    "ref": {
      "title": "mean with NumPy",
      "text": "NumPy does the same mean in one call. Make the array, then ask it for its mean.",
      "code": "import numpy as np\nnumbers = np.array([4, 6, 5, 7, 3])\nprint(numbers.mean())",
      "line": "NumPy does the same mean in one call"
    },
    "lesson": {
      "lead": "NumPy does the same mean in one call. Make the array, then ask it for its mean.",
      "steps": [
        "Make the array with np.array([...]).",
        "Call numbers.mean().",
        "Print the result."
      ],
      "code": "import numpy as np\nnumbers = np.array([2, 4, 6, 8])\nprint(\"mean:\", numbers.mean())",
      "tip": "mean() returns a float. With whole numbers it often ends in .0, like 5.0.",
      "output": "mean: 5.0"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:5}}, {{n:15}}, {{n:25}}, {{n:35}}]. Print its mean using {{fn:numbers.mean}} with the label {{s:\"mean:\"}} so the output is:\n{{out:mean: 20.0}}.",
    "expected": "mean: 20.0",
    "hint": "Make the array with NumPy, call numbers.mean(), and print it after the label.",
    "require": {
      "re": /\.mean\s*\(/,
      "message": "Use numbers.mean() to find the mean."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "mean of a column",
    "ref": {
      "title": "mean of a Pandas column",
      "text": "A Pandas column holds numbers down the rows. mean() adds the column and divides by the number of rows.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"score\": [4, 8, 6, 10]})\nprint(df[\"score\"].mean())",
      "line": "A Pandas column holds numbers down the rows"
    },
    "lesson": {
      "lead": "Tables are where real data lives. Pick one number column and ask it for the mean.",
      "steps": [
        "Make a DataFrame with a number column.",
        "Pick the column with df[\"score\"].",
        "Call .mean() on that column."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"score\": [4, 8, 6, 10]})\nprint(\"mean score:\", df[\"score\"].mean())",
      "tip": "Pandas ignores empty cells when it takes a column mean. The result is still one typical number for the rows.",
      "output": "mean score: 7.0"
    },
    "task": "Set {{v:scores}} to [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}]. Make a DataFrame {{v:heights}} with the column {{s:\"score\"}} holding {{v:scores}}. Pick the column with {{fn:df}} and call {{fn:mean}} on it. Print the label {{s:\"mean score:\"}} and the result:\n{{out:mean score: 9.0}}.",
    "expected": "mean score: 9.0",
    "hint": "Use pandas as pd and heights = pd.DataFrame({\"score\": [6, 8, 10, 12]}), then print(\"mean score:\", heights[\"score\"].mean()).",
    "require": {
      "re": /(?=[\s\S]*\bscores\b)(?=[\s\S]*heights\[["\']score["\']\]\.mean\s*\()/,
      "message": "Use heights[\"score\"].mean() on the score column."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "what the mean hides",
    "ref": {
      "title": "what the mean hides",
      "text": "Two groups can have the same mean and look very different. The mean gives the middle but hides how far apart the numbers are.",
      "code": "group_a = [5, 5, 5, 5, 5]\ngroup_b = [1, 3, 5, 7, 9]\nprint(sum(group_a) / len(group_a))\nprint(sum(group_b) / len(group_b))",
      "line": "Two groups can have the same mean and look very different"
    },
    "lesson": {
      "lead": "A mean is useful, but it is not the whole story. Two groups can share the same mean while their numbers sit very differently.",
      "steps": [
        "Find the mean of the first group.",
        "Find the mean of the second group.",
        "Compare the means and then look at the actual numbers."
      ],
      "code": "group_a = [5, 5, 5, 5, 5]\ngroup_b = [1, 3, 5, 7, 9]\nmean_a = sum(group_a) / len(group_a)\nmean_b = sum(group_b) / len(group_b)\nprint(\"mean A:\", mean_a)\nprint(\"mean B:\", mean_b)\nprint(\"same mean:\", mean_a == mean_b)\nprint(\"A:\", group_a)\nprint(\"B:\", group_b)",
      "tip": "The mean alone cannot tell you whether the numbers are clustered or far apart. Spread needs its own measure.",
      "output": "mean A: 5.0\nmean B: 5.0\nsame mean: True\nA: [5, 5, 5, 5, 5]\nB: [1, 3, 5, 7, 9]"
    },
    "task": "Make {{v:group_a}} as [{{n:4}}, {{n:4}}, {{n:4}}] and {{v:group_b}} as [{{n:2}}, {{n:4}}, {{n:6}}]. Print each mean, whether the means are equal, and both lists:\n{{out:mean a: 4.0\\nmean b: 4.0\\nsame mean: true\\na: [4, 4, 4]\\nb: [2, 4, 6]}}.",
    "expected": "mean a: 4.0\nmean b: 4.0\nsame mean: true\na: [4, 4, 4]\nb: [2, 4, 6]",
    "hint": "Compute each mean with sum and len, compare them with ==, then print the means, the comparison and the lists.",
    "require": {
      "re": /same mean/,
      "message": "Print whether the two means are the same."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "wait time means compared",
    "intro": "Pick your own waits and compare three ways to find the mean together with the mean of the first four.",
    "task": "Set {{v:waits}} = [{{n:4}}, {{n:9}}, {{n:6}}, {{n:11}}, {{n:30}}]. Store {{v:waits}} in {{v:df}} as the column {{s:\"wait\"}} and in {{v:arr}} with {{fn:np.array}}. Print the mean by hand with {{fn:sum}} and {{fn:len}} after {{s:\"by hand:\"}}, the NumPy mean with {{fn:arr.mean}} after {{s:\"numpy:\"}}, the pandas column mean after {{s:\"pandas:\"}}, then the mean of the first four values rounded to {{n:2}} places after {{s:\"first four mean:\"}}: {{out:by hand: 12.0\\nnumpy: 12.0\\npandas: 12.0\\nfirst four mean: 7.5}}.",
    "expected": "by hand: 12.0\nnumpy: 12.0\npandas: 12.0\nfirst four mean: 7.5",
    "require": {
      "re": /(?=[\s\S]*\bwaits\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*np\.array\s*\(\s*waits\s*\))(?=[\s\S]*sum\s*\(\s*waits\s*\))(?=[\s\S]*len\s*\(\s*waits\s*\))(?=[\s\S]*arr\.mean\s*\(\s*\))(?=[\s\S]*df\s*\[\s*["']wait["']\s*\]\.mean\s*\(\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build the DataFrame and array from waits, use sum and len, .mean() for both means, and round the first four mean."
    },
    "hint": "Set waits, build df and arr, then print sum(waits) / len(waits), arr.mean(), df[\"wait\"].mean() and the rounded mean of waits[:4]."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the middle value",
    "ref": {
      "title": "the median with an odd count",
      "text": "Sort the numbers. With an odd count, the middle value is the median: ordered[len(ordered) // 2].",
      "code": "numbers = [7, 3, 5]\nordered = sorted(numbers)\nprint(ordered[len(ordered) // 2])",
      "line": "Sort the numbers"
    },
    "lesson": {
      "lead": "The median is the middle value after sorting. With an odd count, one value sits right in the middle.",
      "steps": [
        "Sort the numbers with sorted(numbers).",
        "Find the middle position with len(ordered) // 2.",
        "Read the median at that position."
      ],
      "code": "numbers = [9, 1, 5, 3, 7]\nordered = sorted(numbers)\nmedian = ordered[len(ordered) // 2]\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)",
      "tip": "Sorting comes first. In [9, 1, 5, 3, 7] the middle of the unsorted list is 5 by luck; after sorting it is still 5, but the position is what matters.",
      "output": "ordered: [1, 3, 5, 7, 9]\nmedian: 5"
    },
    "task": "Make {{v:numbers}} as [{{n:11}}, {{n:3}}, {{n:7}}, {{n:9}}, {{n:5}}]. Sort it with {{fn:sorted}}, take the middle value with integer division, and print the sorted list and median:\n{{out:ordered: [3, 5, 7, 9, 11]\\nmedian: 7}}.",
    "expected": "ordered: [3, 5, 7, 9, 11]\nmedian: 7",
    "hint": "Set ordered = sorted(numbers), take ordered[len(ordered) // 2], then print both lines.",
    "require": {
      "re": /sorted\s*\(/,
      "message": "Sort the numbers with sorted(numbers) first."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "the two middle values",
    "ref": {
      "title": "the median with an even count",
      "text": "With an even count, there are two middle values. Add them and divide by 2: (ordered[mid - 1] + ordered[mid]) / 2 where mid = len(ordered) // 2.",
      "code": "numbers = [10, 2, 4, 6]\nordered = sorted(numbers)\nmid = len(ordered) // 2\nprint((ordered[mid - 1] + ordered[mid]) / 2)",
      "line": "With an even count, there are two middle values"
    },
    "lesson": {
      "lead": "With an even count there is no single middle item. The median is halfway between the two middle values.",
      "steps": [
        "Sort the numbers.",
        "Find the second middle position with len(ordered) // 2.",
        "Average ordered[mid - 1] and ordered[mid]."
      ],
      "code": "numbers = [10, 2, 4, 6]\nordered = sorted(numbers)\nmid = len(ordered) // 2\nmedian = (ordered[mid - 1] + ordered[mid]) / 2\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)",
      "tip": "The median can be a value that is not in the list. For [2, 4, 6, 10] it is 5.0.",
      "output": "ordered: [2, 4, 6, 10]\nmedian: 5.0"
    },
    "task": "Make {{v:numbers}} as [{{n:12}}, {{n:4}}, {{n:8}}, {{n:2}}]. Sort it, average the two middle values, and print the sorted list and median:\n{{out:ordered: [2, 4, 8, 12]\\nmedian: 6.0}}.",
    "expected": "ordered: [2, 4, 8, 12]\nmedian: 6.0",
    "hint": "Sort the list, set mid = len(ordered) // 2, average ordered[mid - 1] and ordered[mid], then print.",
    "require": {
      "re": /\/\s*2/,
      "message": "Average the two middle values by dividing their sum by 2."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "when median is better",
    "ref": {
      "title": "when the median is better",
      "text": "An unusually large or small value pulls the mean. Salaries and house prices are often skewed like this.",
      "code": "salaries = [30, 32, 35, 38, 200]\nordered = sorted(salaries)\nprint(sum(salaries) / len(salaries))\nprint(ordered[len(ordered) // 2])",
      "line": "An unusually large or small value pulls the mean"
    },
    "lesson": {
      "lead": "One very big value can pull the mean far from most of the group. Salaries and house prices often look like this. The median is usually the better typical value there.",
      "steps": [
        "Find the mean of the list.",
        "Sort the list and find the median.",
        "Compare them: the mean sits higher because of the big value."
      ],
      "code": "salaries = [30, 32, 35, 38, 200]\nmean = sum(salaries) / len(salaries)\nordered = sorted(salaries)\nmedian = ordered[len(ordered) // 2]\nprint(\"mean:\", mean)\nprint(\"median:\", median)",
      "tip": "The mean is 67.0, but four of the five salaries are below 40. The median, 35, describes the normal pay better.",
      "output": "mean: 67.0\nmedian: 35"
    },
    "task": "Make {{v:house_prices}} as [{{n:150}}, {{n:160}}, {{n:170}}, {{n:180}}, {{n:900}}]. Print the mean and the sorted middle value:\n{{out:mean: 312.0\\nmedian: 170}}.",
    "expected": "mean: 312.0\nmedian: 170",
    "hint": "Compute mean = sum(house_prices) / len(house_prices), sort the list, take the middle value, and print both.",
    "require": {
      "re": /sorted\s*\(/,
      "message": "Sort the prices to find the median."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "the most common value",
    "ref": {
      "title": "the mode from a list",
      "text": "The mode is the value that appears most often. value_counts() counts each value and puts the biggest count first.",
      "code": "import pandas as pd\nnumbers = [2, 3, 3, 5, 3]\ncounts = pd.Series(numbers).value_counts()\nprint(counts.index[0], counts.iloc[0])",
      "line": "The mode is the value that appears most often"
    },
    "lesson": {
      "lead": "The mode is the value that turns up most often. For labels, or for repeated whole numbers, it is the typical value that occurs in real life.",
      "steps": [
        "Put the numbers in a Pandas Series.",
        "Call value_counts() to count each value, biggest first.",
        "Read the top value with .index[0] and its count with .iloc[0]."
      ],
      "code": "import pandas as pd\nnumbers = [1, 4, 4, 2, 4, 1]\ncounts = pd.Series(numbers).value_counts()\nprint(\"mode:\", counts.index[0])\nprint(\"count:\", counts.iloc[0])",
      "tip": "value_counts sorts from the most common to the least common, so the first row is the mode.",
      "output": "mode: 4\ncount: 3"
    },
    "task": "Make {{v:numbers}} as [{{n:7}}, {{n:7}}, {{n:4}}, {{n:7}}, {{n:4}}, {{n:9}}]. Put them in a Pandas Series, count each value with {{fn:value_counts}}, and print the most common value and its count:\n{{out:mode: 7\\ncount: 3}}.",
    "expected": "mode: 7\ncount: 3",
    "hint": "Use pd.Series(numbers).value_counts(), then print counts.index[0] and counts.iloc[0] with their labels.",
    "require": {
      "re": /value_counts\s*\(/,
      "message": "Count the values with value_counts()."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "the mode from a table",
    "ref": {
      "title": "the mode from a table",
      "text": "On a Pandas table, pick the column and call value_counts(). iloc[0] is how many times it appears.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"apricot\", \"nectarine\", \"apricot\"]})\ncounts = df[\"fruit\"].value_counts()\nprint(counts.index[0], counts.iloc[0])",
      "line": "On a Pandas table, pick the column and call value_counts()"
    },
    "lesson": {
      "lead": "For text labels in a table, the mode is the most common label. A table column gives you the counts in one call.",
      "steps": [
        "Make a DataFrame with a text column.",
        "Pick the column and call value_counts().",
        "Read the most common label and its count."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"apricot\", \"nectarine\", \"apricot\", \"quince\", \"apricot\"]})\ncounts = df[\"fruit\"].value_counts()\nprint(\"mode:\", counts.index[0])\nprint(\"count:\", counts.iloc[0])",
      "tip": "The mode works for words too. It tells you the most common category in the table.",
      "output": "mode: apricot\ncount: 3"
    },
    "task": "Set {{v:labels}} = [{{s:\"apricot\"}}, {{s:\"nectarine\"}}, {{s:\"apricot\"}}, {{s:\"quince\"}}, {{s:\"apricot\"}}]. Make {{v:df}} with {{fn:pd.DataFrame}} and the column {{s:\"fruit\"}} holding {{v:labels}}. Use {{fn:value_counts}} on that column and print the most common label after {{s:\"mode:\"}} and its count after {{s:\"count:\"}}: {{out:mode: apricot\\ncount: 3}}.",
    "expected": "mode: apricot\ncount: 3",
    "require": {
      "re": /(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use value_counts on the fruit column and print the top label and count."
    },
    "hint": "Set labels, make df with the fruit column, run value_counts, then print the top label and its count.",
    "intro": "Free choice. Pick your own labels for a table column and print the most common one."
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "ticket medians and zone mode",
    "intro": "Pick your own tickets, times and zones to compare mean, median and the most common zone.",
    "task": "Set {{v:tickets}} = [{{n:12}}, {{n:8}}, {{n:20}}, {{n:14}}, {{n:16}}], {{v:times}} = [{{n:5}}, {{n:9}}, {{n:11}}, {{n:15}}] and {{v:zones}} = [{{s:\"north\"}}, {{s:\"south\"}}, {{s:\"north\"}}, {{s:\"east\"}}, {{s:\"north\"}}, {{s:\"west\"}}]. Print the mean of {{v:tickets}} after {{s:\"mean:\"}} and its sorted median after {{s:\"median:\"}}, the sorted even-count median of {{v:times}} after {{s:\"even median:\"}}. Make {{v:df}} with the column {{s:\"zone\"}} holding {{v:zones}}, use {{fn:value_counts}} and print its most common zone after {{s:\"mode:\"}} and its count after {{s:\"count:\"}}: {{out:mean: 14.0\\nmedian: 14\\neven median: 10.0\\nmode: north\\ncount: 3}}.",
    "expected": "mean: 14.0\nmedian: 14\neven median: 10.0\nmode: north\ncount: 3",
    "require": {
      "re": /(?=[\s\S]*\btickets\s*=\s*\[)(?=[\s\S]*\btimes\s*=\s*\[)(?=[\s\S]*\bzones\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*len\s*\()(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use sorted() for both medians, value_counts() for the mode and a DataFrame for the zones."
    },
    "hint": "Set tickets, times and zones, sort for both medians, make df, use value_counts, then print the mean, medians, mode and count."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "the smallest and largest",
    "ref": {
      "title": "min and max",
      "text": "max() is the largest. max() do the same.",
      "code": "import numpy as np\nnumbers = np.array([4, 9, 2, 7])\nprint(numbers.min(), numbers.max())",
      "line": "Max() is the largest"
    },
    "lesson": {
      "lead": "The smallest and largest values show the ends of the data. NumPy arrays and Pandas columns both have min() and max().",
      "steps": [
        "Make an array or pick a column.",
        "Call .min() for the smallest value.",
        "Call .max() for the largest value."
      ],
      "code": "import numpy as np\nnumbers = np.array([4, 9, 2, 7])\nprint(\"min:\", numbers.min())\nprint(\"max:\", numbers.max())",
      "tip": "The minimum and maximum are the two ends. They are the first pieces of a spread description.",
      "output": "min: 2\nmax: 9"
    },
    "task": "Set {{v:prices}} to [{{n:9}}, {{n:14}}, {{n:6}}, {{n:21}}]. Make {{v:spans}} with the column {{s:\"price\"}} holding {{v:prices}}. Set {{v:ranges}} to that column and print its smallest and largest values:\n{{out:min: 6\\nmax: 21}}.",
    "expected": "min: 6\nmax: 21",
    "hint": "Pick ranges = spans[\"price\"], then print ranges.min() and ranges.max() with labels.",
    "require": {
      "re": /(?=[\s\S]*\bprices\b)(?=[\s\S]*\.min\s*\()(?=[\s\S]*\.max\s*\()/,
      "message": "Use .min() and .max() on the price column."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "from low to high",
    "ref": {
      "title": "the range",
      "text": "The range is max minus min. It is one number for the whole distance from the lowest value to the highest.",
      "code": "import numpy as np\nnumbers = np.array([4, 9, 2, 7])\nprint(numbers.max() - numbers.min())",
      "line": "The range is max minus min"
    },
    "lesson": {
      "lead": "The range turns the two ends into one number. Subtract the smallest from the largest.",
      "steps": [
        "Find the maximum value.",
        "Find the minimum value.",
        "Subtract min from max."
      ],
      "code": "import numpy as np\nnumbers = np.array([4, 9, 2, 7])\nprint(\"range:\", numbers.max() - numbers.min())",
      "tip": "The range is easy to find, but it uses only two values: the smallest and the largest.",
      "output": "range: 7"
    },
    "task": "Set {{v:prices}} to [{{n:5}}, {{n:19}}, {{n:11}}, {{n:27}}]. Make {{v:middles}} with the column {{s:\"price\"}} holding {{v:prices}}. Set {{v:spreads}} to that column and print its range by subtracting the minimum from the maximum:\n{{out:range: 22}}.",
    "expected": "range: 22",
    "hint": "Set spreads = middles[\"price\"], then print(\"range:\", spreads.max() - spreads.min()).",
    "require": {
      "re": /(?=[\s\S]*\bprices\b)(?=[\s\S]*\.max\s*\()(?=[\s\S]*\.min\s*\()/,
      "message": "Subtract .min() from .max()."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "why range is weak",
    "ref": {
      "title": "why the range is weak",
      "text": "The range uses only the smallest and largest values. One extreme value can make the range huge, even when all the other numbers are close together.",
      "code": "a = [1, 2, 3, 4, 5]\nb = [1, 1, 1, 1, 5]\nprint(max(a) - min(a), max(b) - min(b))",
      "line": "The range uses only the smallest and largest values"
    },
    "lesson": {
      "lead": "The range can hide a big difference in the middle. Two lists can have the same range while their values are very different.",
      "steps": [
        "Find the range of the first list.",
        "Find the range of the second list.",
        "Compare them and look at how the values sit between the ends."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3, 4, 5])\nb = np.array([1, 1, 1, 1, 5])\nprint(\"range A:\", a.max() - a.min())\nprint(\"range B:\", b.max() - b.min())\nprint(\"same range:\", (a.max() - a.min()) == (b.max() - b.min()))\nprint(\"A:\", a)\nprint(\"B:\", b)",
      "tip": "In list B, four of the five values are 1, yet the range is 4 because of the single 5. The range is weak when one extreme value pulls it.",
      "output": "range A: 4\nrange B: 4\nsame range: True\nA: [1 2 3 4 5]\nB: [1 1 1 1 5]"
    },
    "task": "Make {{v:group_a}} with {{fn:np.array}} from [{{n:2}}, {{n:2}}, {{n:2}}, {{n:2}}, {{n:9}}] and {{v:group_b}} from [{{n:2}}, {{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}]. Print both ranges, whether they are equal, and both arrays:\n{{out:range a: 7\\nrange b: 7\\nsame range: true\\na: [2 2 2 2 9]\\nb: [2 3 5 7 9]}}.",
    "expected": "range a: 7\nrange b: 7\nsame range: true\na: [2 2 2 2 9]\nb: [2 3 5 7 9]",
    "hint": "Print each range with max minus min, compare the two ranges, then print the arrays.",
    "require": {
      "re": /(?=[\s\S]*\.max\s*\()(?=[\s\S]*\.min\s*\()/,
      "message": "Find each range with .max() - .min()."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "variance in simple words",
    "ref": {
      "title": "variance by hand",
      "text": "Variance measures spread in squared units. Subtract the mean from each number, square each distance, then take the average of those squares.",
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nmean = numbers.mean()\nsquared = (numbers - mean) ** 2\nprint(squared.mean())",
      "line": "Variance measures spread in squared units"
    },
    "lesson": {
      "lead": "The range only looks at the ends. Variance looks at every number by asking how far it sits from the mean, then squaring that distance.",
      "steps": [
        "Find the mean of the numbers.",
        "Subtract the mean from every number and square each distance.",
        "Take the mean of the squared distances."
      ],
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nmean = numbers.mean()\ndeviations = numbers - mean\nsquared = deviations ** 2\nvariance = squared.mean()\nprint(\"mean:\", mean)\nprint(\"variance:\", variance)",
      "tip": "Squaring makes every distance positive, so values below the mean and above the mean do not cancel out.",
      "output": "mean: 5.0\nvariance: 4.0"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}]. Find its mean, square each distance from the mean with {{n:2}} as the power, and take the mean of those squares. Print the mean and variance:\n{{out:mean: 6.0\\nvariance: 8.0}}.",
    "expected": "mean: 6.0\nvariance: 8.0",
    "hint": "Set mean = numbers.mean(), squared = (numbers - mean) ** 2, variance = squared.mean(), then print mean and variance.",
    "require": {
      "re": /\*\*\s*2/,
      "message": "Square each distance with ** 2."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "standard deviation in simple words",
    "ref": {
      "title": "standard deviation by hand",
      "text": "Standard deviation is the square root of variance. It puts the spread back in the same units as the numbers.",
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nvariance = ((numbers - numbers.mean()) ** 2).mean()\nprint(np.sqrt(variance))",
      "line": "Standard deviation is the square root of variance"
    },
    "lesson": {
      "lead": "Variance is in squared units. The standard deviation takes its square root, so the spread is in the same units as the original numbers.",
      "steps": [
        "Find the variance first.",
        "Take its square root with np.sqrt(variance).",
        "Read it as a typical distance from the mean."
      ],
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nvariance = ((numbers - numbers.mean()) ** 2).mean()\nstd = np.sqrt(variance)\nprint(\"variance:\", variance)\nprint(\"std:\", std)",
      "tip": "If the numbers are measured in pounds, the variance is in pounds squared, but the standard deviation is back in pounds.",
      "output": "variance: 4.0\nstd: 2.0"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}, {{n:11}}]. Compute the variance from squared distances, take its square root with {{fn:np.sqrt}}, and print the variance and rounded standard deviation:\n{{out:variance: 8.0\\nstd: 2.83}}.",
    "expected": "variance: 8.0\nstd: 2.83",
    "hint": "Compute variance from (numbers - numbers.mean()) ** 2, then print it and round(np.sqrt(variance), 2).",
    "require": {
      "re": /sqrt\s*\(/,
      "message": "Take the square root with np.sqrt(variance)."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "loads spread versus calm spread",
    "intro": "Pick two sets of numbers with the same range but different spread and compare variance and standard deviation.",
    "task": "Set {{v:loads}} with {{fn:np.array}} from [{{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}, {{n:20}}] and {{v:calm}} from [{{n:10}}, {{n:14}}, {{n:15}}, {{n:16}}, {{n:20}}]. Print the min, max, range and mean of {{v:loads}}, its variance from squared distances, and its standard deviation rounded to {{n:2}} decimals. Print whether both arrays have the same range, then print the calm standard deviation rounded to {{n:2}} decimals: {{out:min: 10\\nmax: 20\\nrange: 10\\nmean: 14.4\\nvariance: 11.84\\nstd: 3.44\\nsame range: true\\ncalm std: 3.22}}.",
    "expected": "min: 10\nmax: 20\nrange: 10\nmean: 14.4\nvariance: 11.84\nstd: 3.44\nsame range: true\ncalm std: 3.22",
    "require": {
      "re": /(?=[\s\S]*\bloads\s*=\s*np\.array)(?=[\s\S]*\bcalm\s*=\s*np\.array)(?=[\s\S]*\.min\s*\(\s*\))(?=[\s\S]*\.max\s*\(\s*\))(?=[\s\S]*\*\*\s*2)(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use min(), max(), squared distances with np.sqrt(), and .std()."
    },
    "hint": "Make loads and calm arrays, print min, max, range and mean of loads, compute variance from squared distances, take np.sqrt for std, compare the ranges, then print calm.std() rounded to two decimals."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "var and std in one call",
    "ref": {
      "title": "variance and std functions",
      "text": "std() for the same numbers you worked out by hand. std(); by default Pandas divides by n - 1, so its values can differ a little from NumPy.",
      "code": "import numpy as np\nnumbers = np.array([1, 2, 3, 4, 5])\nprint(numbers.var(), numbers.std())",
      "line": "Std() for the same numbers you worked out by hand"
    },
    "lesson": {
      "lead": "Now let the array do the work. .var() and .std() give the same spread numbers you built step by step.",
      "steps": [
        "Make the NumPy array.",
        "Call .var() for the variance.",
        "Call .std() for the standard deviation."
      ],
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nprint(\"var:\", numbers.var())\nprint(\"std:\", round(numbers.std(), 2))",
      "tip": "NumPy uses the same divisor as the by-hand version. Pandas uses a sample version by default, so check which one you are using.",
      "output": "var: 4.0\nstd: 2.0"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}]. Use the array variance and standard deviation methods directly. Print the variance and the standard deviation rounded to {{n:2}} decimals:\n{{out:var: 8.0\\nstd: 2.83}}.",
    "expected": "var: 8.0\nstd: 2.83",
    "hint": "Make the array, then print numbers.var() and round(numbers.std(), 2) with labels.",
    "require": {
      "re": /(?=[\s\S]*\.var\s*\()(?=[\s\S]*\.std\s*\()/,
      "message": "Use .var() and .std() on the array."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "what one std means",
    "ref": {
      "title": "one standard deviation",
      "text": "One standard deviation is a typical distance from the mean. A good share of the numbers usually sits between mean - std and mean + std.",
      "code": "mean = numbers.mean()\nstd = numbers.std()\ninside = numbers[(numbers >= mean - std) & (numbers <= mean + std)]",
      "line": "One standard deviation is a typical distance from the mean"
    },
    "lesson": {
      "lead": "Standard deviation is easier to read as a distance. Values within one standard deviation of the mean sit in the usual middle band.",
      "steps": [
        "Find the mean and the standard deviation.",
        "Build the band from mean - std to mean + std.",
        "Count how many numbers fall inside the band."
      ],
      "code": "import numpy as np\nnumbers = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nmean = numbers.mean()\nstd = numbers.std()\nstacks = mean - std\nlots = mean + std\ninside = numbers[(numbers >= stacks) & (numbers <= lots)]\nprint(\"mean:\", mean)\nprint(\"std:\", std)\nprint(\"low:\", stacks)\nprint(\"high:\", lots)\nprint(\"within one std:\", len(inside))\nprint(\"of:\", len(numbers))",
      "tip": "In this list, 6 of the 8 values sit between 3.0 and 7.0. The two values outside the band are 2 and 9.",
      "output": "mean: 5.0\nstd: 2.0\nlow: 3.0\nhigh: 7.0\nwithin one std: 6\nof: 8"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}]. Find its mean and standard deviation, build {{v:gaps}} as the mean minus the standard deviation and {{v:margins}} as the mean plus the standard deviation, then count values inside that band. Print mean, rounded std, count inside, and total count:\n{{out:mean: 6.0\\nstd: 2.83\\nwithin one std: 3\\nof: 5}}.",
    "expected": "mean: 6.0\nstd: 2.83\nwithin one std: 3\nof: 5",
    "hint": "Find mean and std, set gaps = mean - std and margins = mean + std, count numbers between them, and print the four lines.",
    "require": {
      "re": /mean\s*-\s*std/,
      "message": "Build the band from mean - std to mean + std."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "percentiles",
    "ref": {
      "title": "percentiles",
      "text": "A percentile tells you the value at a given share of the ordered data. percentile(numbers, 25) is the value below which about 25% of the numbers fall.",
      "code": "import numpy as np\nnumbers = np.array([10, 20, 30, 40, 50])\nprint(np.percentile(numbers, 25))\nprint(np.percentile(numbers, 50))",
      "line": "A percentile tells you the value at a given share of the ordered data"
    },
    "lesson": {
      "lead": "Percentiles describe position in the ordered data. The 25th percentile cuts off the lowest quarter; the 50th percentile is the middle.",
      "steps": [
        "Make a NumPy array.",
        "Call np.percentile(numbers, 25) for the lower quarter cut.",
        "Call np.percentile(numbers, 50) and 75 for the middle and upper cuts."
      ],
      "code": "import numpy as np\nnumbers = np.array([10, 20, 30, 40, 50])\nprint(\"p25:\", np.percentile(numbers, 25))\nprint(\"p50:\", np.percentile(numbers, 50))\nprint(\"p75:\", np.percentile(numbers, 75))",
      "tip": "For a short list, the percentile can land between two values. NumPy puts it on a straight line between them.",
      "output": "p25: 20.0\np50: 30.0\np75: 40.0"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:4}}, {{n:8}}, {{n:12}}, {{n:16}}, {{n:20}}]. Print percentiles at {{n:25}}, {{n:50}} and {{n:75}} with {{fn:np.percentile}}:\n{{out:p25: 8.0\\np50: 12.0\\np75: 16.0}}.",
    "expected": "p25: 8.0\np50: 12.0\np75: 16.0",
    "hint": "Make the array, then print np.percentile(numbers, 25), 50 and 75 with labels.",
    "require": {
      "re": /percentile\s*\(/,
      "message": "Use np.percentile(numbers, ...)."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "quartiles with quantile",
    "ref": {
      "title": "quartiles with quantile",
      "text": "Quartiles cut the ordered data into four quarters: Q1 is the 25th percentile, Q2 is the 50th percentile and Q3 is the 75th percentile. 75; Q2 equals the median.",
      "code": "import pandas as pd\nranks = pd.DataFrame({\"score\": [10, 20, 30, 40, 50]})\ncol = ranks[\"score\"]\nprint(col.quantile(0.25), col.quantile(0.50), col.quantile(0.75))",
      "line": "Quartiles cut the ordered data into four quarters: Q1 is the 25th percentile, Q2 is the 50th…"
    },
    "lesson": {
      "lead": "Quartiles are the three cut points that split the data into four equal parts. Q2 is the same value as the median.",
      "steps": [
        "Pick the column in a Pandas DataFrame.",
        "Call quantile(0.25) for Q1, 0.50 for Q2 and 0.75 for Q3.",
        "Check that Q2 equals col.median()."
      ],
      "code": "import pandas as pd\nbunches = pd.DataFrame({\"score\": [10, 20, 30, 40, 50]})\ncol = bunches[\"score\"]\nq1 = col.quantile(0.25)\nq2 = col.quantile(0.50)\nq3 = col.quantile(0.75)\nprint(\"q1:\", q1)\nprint(\"q2:\", q2)\nprint(\"q3:\", q3)\nprint(\"q2 is median:\", q2 == col.median())",
      "tip": "quantile takes a fraction from 0 to 1, while percentile takes a number from 0 to 100. 0.25 and 25 mean the same cut.",
      "output": "q1: 20.0\nq2: 30.0\nq3: 40.0\nq2 is median: True"
    },
    "task": "Set {{v:scores}} to [{{n:4}}, {{n:8}}, {{n:12}}, {{n:16}}, {{n:20}}]. Make {{v:offsets}} with the column {{s:\"score\"}} holding {{v:scores}}. Set {{v:streaks}} to the column and print its quartiles using {{fn:col.quantile}} at {{n:0.25}}, {{n:0.5}} and {{n:0.75}}, then print whether the middle quartile equals the median:\n{{out:q1: 8.0\\nq2: 12.0\\nq3: 16.0\\nq2 is median: true}}.",
    "expected": "q1: 8.0\nq2: 12.0\nq3: 16.0\nq2 is median: true",
    "hint": "Pick streaks, take the three quantiles, then print them with the check against streaks.median().",
    "require": {
      "re": /(?=[\s\S]*\bscores\b)(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*\.median\s*\()/,
      "message": "Use .quantile() for the three quartiles."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "the five numbers",
    "ref": {
      "title": "the five-number summary",
      "text": "The five-number summary is min, Q1, median, Q3 and max. It gives the ends, the middle and the two quarter cuts in five numbers.",
      "code": "my_heights = df[\"score\"]\nprint(my_heights.min(), my_heights.quantile(0.25), my_heights.median(), my_heights.quantile(0.75), my_heights.max())",
      "line": "The five-number summary is min, Q1, median, Q3 and max"
    },
    "lesson": {
      "lead": "Five numbers describe the center and spread together. Read them in order: min, Q1, median, Q3, max.",
      "steps": [
        "Find min and max with .min() and .max().",
        "Find Q1 and Q3 with .quantile(0.25) and .quantile(0.75).",
        "Find the median with .median()."
      ],
      "code": "import pandas as pd\ntiers = pd.DataFrame({\"score\": [2, 4, 4, 4, 5, 5, 7, 9]})\ngrades = tiers[\"score\"]\nprint(\"min:\", grades.min())\nprint(\"q1:\", grades.quantile(0.25))\nprint(\"median:\", grades.median())\nprint(\"q3:\", grades.quantile(0.75))\nprint(\"max:\", grades.max())",
      "tip": "Q1 sits halfway through the lower half and Q3 halfway through the upper half. The box in a box plot runs from Q1 to Q3.",
      "output": "min: 2\nq1: 4.0\nmedian: 4.5\nq3: 5.5\nmax: 9"
    },
    "task": "Set {{v:scores}} to [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}]. Make {{v:swings}} with the column {{s:\"score\"}} holding {{v:scores}}. Set {{v:drifts}} to the column and print its five-number summary from smallest to largest:\n{{out:min: 2\\nq1: 4.0\\nmedian: 6.0\\nq3: 8.0\\nmax: 10}}.",
    "expected": "min: 2\nq1: 4.0\nmedian: 6.0\nq3: 8.0\nmax: 10",
    "hint": "Pick drifts and print its min, q1, median, q3 and max in order.",
    "require": {
      "re": /(?=[\s\S]*\bscores\b)(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*\.median\s*\()/,
      "message": "Use .quantile() and .median() for the five-number summary."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "run spread and trimmed mean",
    "intro": "Pick your own six run times and compare spread, five-number summary and a trimmed mean.",
    "task": "Set {{v:runs}} = [{{n:8}}, {{n:9}}, {{n:10}}, {{n:12}}, {{n:15}}, {{n:40}}]. Store {{v:runs}} in {{v:df}} as the column {{s:\"run\"}} and in {{v:arr}} with {{fn:np.array}}. Print the rounded variance and standard deviation of {{v:arr}} to {{n:2}} decimals, the count of values within one standard deviation of its mean and the total count. Print the five-number summary of the {{v:df}} column using {{fn:min}}, {{fn:quantile}} at {{n:0.25}}, the median, {{fn:quantile}} at {{n:0.75}} and {{fn:max}}, then the rounded mean of the middle four values after dropping the lowest and highest: {{out:var: 123.56\\nstd: 11.12\\nwithin one std: 5\\nof: 6\\nmin: 8\\nq1: 9.25\\nmedian: 11.0\\nq3: 14.25\\nmax: 40\\ntrimmed mean: 11.5}}.",
    "expected": "var: 123.56\nstd: 11.12\nwithin one std: 5\nof: 6\nmin: 8\nq1: 9.25\nmedian: 11.0\nq3: 14.25\nmax: 40\ntrimmed mean: 11.5",
    "require": {
      "re": /(?=[\s\S]*\bruns\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*np\.array\s*\(\s*runs\s*\))(?=[\s\S]*\.var\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use .var(), .std() and .quantile() in this task."
    },
    "hint": "Make df and arr from runs, print arr.var() and arr.std() rounded to two decimals, count values within one std, print the five-number summary with col.quantile, then print the rounded mean of the middle four sorted runs."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a box-shaped summary",
    "ref": {
      "title": "a text box plot",
      "text": "A box plot shows the five-number summary as a box. The box runs from Q1 to Q3 with a line at the median.",
      "code": "my_spreads = df[\"score\"]\nprint(\"[\", \"q1\", my_spreads.quantile(0.25), \"| median\", my_spreads.median(), \"| q3\", my_spreads.quantile(0.75), \"]\")",
      "line": "A box plot shows the five-number summary as a box"
    },
    "lesson": {
      "lead": "A box plot turns the five numbers into a simple shape. The box holds the middle half of the data, from Q1 to Q3, with the median inside.",
      "steps": [
        "Find the five-number summary of the column.",
        "Print min and max above and below the box.",
        "Print Q1, median and Q3 inside brackets as the box."
      ],
      "code": "import pandas as pd\nmy_ranges = pd.DataFrame({\"score\": [2, 4, 4, 4, 5, 5, 7, 9]})\nmy_middles = my_ranges[\"score\"]\nq1 = my_middles.quantile(0.25)\nmedian = my_middles.median()\nq3 = my_middles.quantile(0.75)\nprint(\"min:\", my_middles.min())\nprint(\"[ q1\", q1, \"| median\", median, \"| q3\", q3, \"]\")\nprint(\"max:\", my_middles.max())",
      "tip": "The box is the middle half of the data. The median line inside it shows where the middle value sits.",
      "output": "min: 2\n[ q1 4.0 | median 4.5 | q3 5.5 ]\nmax: 9"
    },
    "task": "Set {{v:scores}} to [{{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}, {{n:11}}]. Make {{v:shifts}} with the column {{s:\"score\"}} holding {{v:scores}}. Set {{v:lifts}} to the column. Print its minimum, a bracketed box line with the lower quartile, median and upper quartile, then its maximum:\n{{out:min: 3\\n[ q1 5.0 | median 7.0 | q3 9.0 ]\\nmax: 11}}.",
    "expected": "min: 3\n[ q1 5.0 | median 7.0 | q3 9.0 ]\nmax: 11",
    "hint": "Find q1, median and q3 of lifts, then print the min, the bracketed box line and the max.",
    "require": {
      "re": /(?=[\s\S]*\bscores\b)(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*\.median\s*\()/,
      "message": "Use .quantile() and .median() to build the text box."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "the box and the histogram",
    "ref": {
      "title": "a box plot and a histogram",
      "text": "subplots(1, 2) makes two charts side by side. hist(numbers, bins=4) draws the histogram on the right.",
      "code": "fig, axes = plt.subplots(1, 2)\naxes[0].boxplot(numbers)\naxes[1].hist(numbers, bins=4)\nfig.savefig(\"box-hist.png\")\nplt.close(fig)",
      "line": "Subplots(1, 2) makes two charts side by side"
    },
    "lesson": {
      "lead": "Put the box plot beside a histogram. The box shows the five-number summary; the histogram shows where all the values sit.",
      "steps": [
        "Make one figure with two charts side by side.",
        "Draw the box plot on the first chart and the histogram on the second.",
        "Save the figure and print the five-number summary."
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_margins = pd.DataFrame({\"score\": [2, 4, 4, 4, 5, 5, 7, 9]})\nmy_offsets = my_margins[\"score\"]\nq1 = my_offsets.quantile(0.25)\nmedian = my_offsets.median()\nq3 = my_offsets.quantile(0.75)\nprint(\"five:\", my_offsets.min(), q1, median, q3, my_offsets.max())\nfig, axes = plt.subplots(1, 2)\naxes[0].boxplot(my_offsets)\naxes[1].hist(my_offsets, bins=4)\nfig.savefig(\"box-hist.png\")\nplt.close(fig)\nprint(\"saved box-hist.png\")",
      "tip": "The box plot is compact and the histogram shows the shape. Side by side, they tell you both the summary and the full picture.",
      "output": "five: 2 4.0 4.5 5.5 9\nsaved box-hist.png"
    },
    "task": "Set {{v:scores}} to [{{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}]. Make {{v:drops}} with the column {{s:\"score\"}} holding {{v:scores}}. Set {{v:gains}} to the column and print its five-number summary on one line labeled {{s:\"five:\"}}. Make {{v:fig}} and {{v:axes}} with {{fn:plt.subplots}} for {{n:1}} row and {{n:2}} columns. Draw a box plot of {{v:gains}} on the first axis and a histogram with {{n:4}} bins on the second, save it as {{s:\"box-hist.png\"}}, close it, and print the saved receipt:\n{{out:five: 4 6.0 8.0 10.0 12\\nsaved box-hist.png}}.",
    "expected": "five: 4 6.0 8.0 10.0 12\nsaved box-hist.png",
    "hint": "Use plt.subplots(1, 2), draw boxplot on axes[0] and hist on axes[1] with bins=4, save the figure, close it, then print the five numbers and receipt.",
    "require": {
      "re": /(?=[\s\S]*\bscores\b)(?=[\s\S]*\.boxplot\s*\()(?=[\s\S]*\.hist\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw the box plot and the histogram side by side with subplots."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "outliers with the IQR rule",
    "ref": {
      "title": "outliers with the 1.5 IQR rule",
      "text": "An outlier is a value far from the rest. The 1.5 times IQR rule gives a clear line for what counts as far.",
      "code": "q1, q3 = np.percentile(numbers, [25, 75])\niqr = q3 - q1\nmy_drifts = q1 - 1.5 * iqr\nmy_shifts = q3 + 1.5 * iqr\noutliers = numbers[(numbers < my_drifts) | (numbers > my_shifts)]",
      "line": "An outlier is a value far from the rest"
    },
    "lesson": {
      "lead": "An outlier is a value far from the rest. The 1.5 times IQR rule gives a clear line for what counts as far.",
      "steps": [
        "Find Q1 and Q3, then IQR = Q3 - Q1.",
        "Find the fences: Q1 - 1.5 * IQR and Q3 + 1.5 * IQR.",
        "Keep the values outside the fences with a mask."
      ],
      "code": "import numpy as np\nnumbers = np.array([10, 12, 13, 14, 15, 16, 40])\nq1, q3 = np.percentile(numbers, [25, 75])\niqr = q3 - q1\nmy_streaks = q1 - 1.5 * iqr\nmy_swings = q3 + 1.5 * iqr\noutliers = numbers[(numbers < my_streaks) | (numbers > my_swings)]\nprint(\"q1:\", q1)\nprint(\"q3:\", q3)\nprint(\"iqr:\", iqr)\nprint(\"low:\", my_streaks)\nprint(\"high:\", my_swings)\nprint(\"outliers:\", outliers)",
      "tip": "The fences are not data values. They are limits; any value beyond them is marked as an outlier.",
      "output": "q1: 12.5\nq3: 15.5\niqr: 3.0\nlow: 8.0\nhigh: 20.0\noutliers: [40]"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:10}}, {{n:11}}, {{n:12}}, {{n:13}}, {{n:14}}, {{n:15}}, {{n:60}}]. Find the lower and upper quartiles with {{fn:np.percentile}}, compute the IQR, then the {{n:1.5}} times IQR fences. Collect values outside the fences and print all six summary lines:\n{{out:q1: 11.5\\nq3: 14.5\\niqr: 3.0\\nlow: 7.0\\nhigh: 19.0\\noutliers: [60]}}.",
    "expected": "q1: 11.5\nq3: 14.5\niqr: 3.0\nlow: 7.0\nhigh: 19.0\noutliers: [60]",
    "hint": "Find Q1 and Q3, compute iqr, low = q1 - 1.5 * iqr and high = q3 + 1.5 * iqr, then filter the array and print all six lines.",
    "require": {
      "re": /1\.5/,
      "message": "Use the 1.5 * IQR fences."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "mean with and without the outlier",
    "ref": {
      "title": "mean with and without an outlier",
      "text": "One outlier can pull the mean. Compare the mean of all the numbers with the mean after removing the outlier with a mask.",
      "code": "clean = numbers[(numbers >= low) & (numbers <= high)]\nprint(round(numbers.mean(), 2))\nprint(round(clean.mean(), 2))",
      "line": "One outlier can pull the mean"
    },
    "lesson": {
      "lead": "See how much one outlier changes the mean. Remove it with the fences, then compare the two means.",
      "steps": [
        "Find the outlier fences with the 1.5 * IQR rule.",
        "Keep the values inside the fences as clean.",
        "Print the mean of all the numbers and the mean of clean."
      ],
      "code": "import numpy as np\nnumbers = np.array([10, 12, 13, 14, 15, 16, 40])\nq1, q3 = np.percentile(numbers, [25, 75])\niqr = q3 - q1\nmy_lifts = q1 - 1.5 * iqr\nmy_drops = q3 + 1.5 * iqr\nclean = numbers[(numbers >= my_lifts) & (numbers <= my_drops)]\nprint(\"mean all:\", round(numbers.mean(), 2))\nprint(\"mean without:\", round(clean.mean(), 2))",
      "tip": "The outlier 40 moves the mean from 13.33 to 17.14. That is why the median is often safer for skewed data.",
      "output": "mean all: 17.14\nmean without: 13.33"
    },
    "task": "Make {{v:numbers}} with {{fn:np.array}} from [{{n:10}}, {{n:11}}, {{n:12}}, {{n:13}}, {{n:14}}, {{n:15}}, {{n:60}}]. Find the {{n:1.5}} times IQR fences, keep only values inside the fences as {{v:clean}}, and print both means rounded to {{n:2}} decimals:\n{{out:mean all: 19.29\\nmean without: 12.5}}.",
    "expected": "mean all: 19.29\nmean without: 12.5",
    "hint": "Compute Q1, Q3 and the IQR, make low and high fences, filter to clean values, and print the two rounded means.",
    "require": {
      "re": /(?=[\s\S]*1\.5)(?=[\s\S]*\.mean\s*\()/,
      "message": "Use the 1.5 * IQR fences, then compare both means."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "two groups side by side",
    "ref": {
      "title": "two groups side by side",
      "text": "Compare groups with a table of their mean and standard deviation. One line per group, with the same columns, makes the comparison easy to read.",
      "code": "print(\"group   mean    std\")\nprint(f\"{'A':<7}{group_a.mean():>6.2f}{group_a.std():>7.2f}\")\nprint(f\"{'B':<7}{group_b.mean():>6.2f}{group_b.std():>7.2f}\")",
      "line": "Compare groups with a table of their mean and standard deviation"
    },
    "lesson": {
      "lead": "One group is hard to judge alone. Put two groups side by side with the same two summary numbers: mean and standard deviation.",
      "steps": [
        "Make one array for each group.",
        "Find the mean and standard deviation of each group.",
        "Print a small table with the groups as rows."
      ],
      "code": "import numpy as np\ngroup_a = np.array([10, 12, 14, 16, 18])\ngroup_b = np.array([5, 12, 14, 16, 25])\nprint(\"group   mean    std\")\nprint(f\"{'A':<7}{group_a.mean():>6.2f}{group_a.std():>7.2f}\")\nprint(f\"{'B':<7}{group_b.mean():>6.2f}{group_b.std():>7.2f}\")",
      "tip": "Use the same columns and the same rounding for both rows, so the reader can compare them at a glance.",
      "output": "group   mean    std\nA       14.00   2.83\nB       14.40   6.47"
    },
    "task": "Set {{v:group_x}} with {{fn:np.array}} from [{{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}, {{n:18}}] and {{v:group_y}} from [{{n:5}}, {{n:12}}, {{n:14}}, {{n:16}}, {{n:25}}]. Print each group mean and standard deviation rounded to {{n:2}} decimals on one line per group, using the labels {{s:\"x mean:\"}}, {{s:\"y mean:\"}} and {{s:\"std:\"}}: {{out:x mean: 14.0 std: 2.83\\ny mean: 14.4 std: 6.47}}.",
    "expected": "x mean: 14.0 std: 2.83\ny mean: 14.4 std: 6.47",
    "hint": "Make both arrays with np.array, then print each mean and rounded std with round and the labels.",
    "require": {
      "re": /(?=[\s\S]*\bgroup_x\s*=\s*np\.array)(?=[\s\S]*\bgroup_y\s*=\s*np\.array)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Show the mean and std of both groups with print()."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "delay box and trimmed mean",
    "intro": "Pick seven delays with one clear outlier, then build a five-number summary, a box plot and a histogram.",
    "task": "Set {{v:delays}} with {{fn:np.array}} to [{{n:10}}, {{n:11}}, {{n:12}}, {{n:13}}, {{n:14}}, {{n:15}}, {{n:60}}]. Print the five-number summary with labels {{s:\"min:\"}}, {{s:\"q1:\"}}, {{s:\"median:\"}}, {{s:\"q3:\"}} and {{s:\"max:\"}}, the bracketed box line with {{fn:np.percentile}}, the outliers from the {{n:1.5}} times IQR rule, and the mean of all values and the mean without outliers rounded to {{n:2}} decimals. Draw a box plot and a histogram with {{n:5}} bins on two subplots, save it as {{s:\"delay-box.png\"}}, close it, and print the saved receipt: {{out:min: 10\\nq1: 11.5\\nmedian: 13.0\\nq3: 14.5\\nmax: 60\\n[ q1 11.5 | median 13.0 | q3 14.5 ]\\noutliers: [60]\\nmean all: 19.29\\nmean without: 12.5\\nsaved delay-box.png}}.",
    "expected": "min: 10\nq1: 11.5\nmedian: 13.0\nq3: 14.5\nmax: 60\n[ q1 11.5 | median 13.0 | q3 14.5 ]\noutliers: [60]\nmean all: 19.29\nmean without: 12.5\nsaved delay-box.png",
    "require": {
      "re": /(?=[\s\S]*\bdelays\s*=\s*np\.array)(?=[\s\S]*1\.5)(?=[\s\S]*np\.percentile\s*\()(?=[\s\S]*plt\.subplots\s*\()(?=[\s\S]*\.boxplot\s*\()(?=[\s\S]*\.hist\s*\()(?=[\s\S]*savefig\s*\(\s*["']delay-box\.png["']\s*\))(?=[\s\S]*plt\.close\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use the 1.5 * IQR rule, a box plot, a histogram and savefig() in this task."
    },
    "hint": "Set delays, find Q1 and Q3 with np.percentile, build the IQR fences, print the summary and box lines, outliers and both means, then draw boxplot and hist on subplots, save delay-box.png and close."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "which group is steadier",
    "ref": {
      "title": "which group is more consistent",
      "text": "A group with a smaller standard deviation is more consistent: its numbers sit closer to its mean. If the means are similar, compare the standard deviations to choose the steadier group.",
      "code": "if group_a.std() < group_b.std():\n    more = \"A\"\nelse:\n    more = \"B\"",
      "line": "A group with a smaller standard deviation is more consistent: its numbers sit closer to its mean"
    },
    "lesson": {
      "lead": "Consistency means the numbers stay close to the mean. The standard deviation puts a number on that closeness. The smaller std is the more consistent group.",
      "steps": [
        "Find the mean and standard deviation of each group.",
        "Compare the two standard deviations with an if.",
        "Name the group with the smaller standard deviation."
      ],
      "code": "import numpy as np\ngroup_a = np.array([48, 50, 52, 50, 50])\ngroup_b = np.array([35, 45, 50, 55, 65])\nprint(\"A mean:\", round(group_a.mean(), 2), \"std:\", round(group_a.std(), 2))\nprint(\"B mean:\", round(group_b.mean(), 2), \"std:\", round(group_b.std(), 2))\nif group_a.std() < group_b.std():\n    more = \"A\"\nelse:\n    more = \"B\"\nprint(\"more consistent:\", more)",
      "tip": "Both groups have mean 50. Group A stays within 2 of its mean; group B spreads from 35 to 65, so A is more consistent.",
      "output": "A mean: 50.0 std: 1.26\nB mean: 50.0 std: 10.0\nmore consistent: A"
    },
    "task": "Make {{v:group_x}} with {{fn:np.array}} from [{{n:10}}, {{n:12}}, {{n:14}}, {{n:12}}, {{n:12}}] and {{v:group_y}} from [{{n:4}}, {{n:9}}, {{n:14}}, {{n:19}}, {{n:24}}]. Print each group mean and rounded standard deviation, then compare the standard deviations with an if and print the more consistent group:\n{{out:x mean: 12.0 std: 1.26\\ny mean: 14.0 std: 7.07\\nmore consistent: x}}.",
    "expected": "x mean: 12.0 std: 1.26\ny mean: 14.0 std: 7.07\nmore consistent: x",
    "hint": "Find mean and std of each group, print them rounded to two decimals, then use an if to pick the smaller std.",
    "require": {
      "re": /if\s+/,
      "message": "Compare the standard deviations with an if."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "correlation between two columns",
    "ref": {
      "title": "correlation with corr",
      "text": "corr(df[\"y\"]) gives one number from -1 to 1.",
      "code": "corr = df[\"x\"].corr(df[\"y\"])\nprint(corr)",
      "line": "Corr(df[\"y\"]) gives one number from -1 to 1"
    },
    "lesson": {
      "lead": "Correlation measures how strongly two number columns move together in a straight line. The answer is one number between -1 and 1.",
      "steps": [
        "Put the two columns in a DataFrame.",
        "Call df[\"hours\"].corr(df[\"score\"]).",
        "Read the sign: positive means both rise together."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"hours\": [1, 2, 3, 4, 5], \"score\": [2, 4, 5, 4, 6]})\ncorr = df[\"hours\"].corr(df[\"score\"])\nprint(\"corr:\", round(corr, 2))",
      "tip": "A correlation of 1 is a perfect rising line and -1 is a perfect falling line. Zero means no straight-line trend.",
      "output": "corr: 0.85"
    },
    "task": "Set {{v:ad}} to [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}] and {{v:sales}} to [{{n:10}}, {{n:14}}, {{n:15}}, {{n:19}}, {{n:23}}]. Make {{v:jumps}} with the columns {{s:\"ad\"}} and {{s:\"sales\"}} holding {{v:ad}} and {{v:sales}}. Find the correlation between the two columns with {{fn:df}} and print it rounded to {{n:2}} decimals:\n{{out:corr: 0.99}}.",
    "expected": "corr: 0.99",
    "hint": "Make the DataFrame, call corr on the ad column with the sales column, and print round(corr, 2).",
    "require": {
      "re": /(?=[\s\S]*\bad\b)(?=[\s\S]*\bsales\b)(?=[\s\S]*\.corr\s*\()/,
      "message": "Use .corr() on the two columns."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "reading correlation on a scatter",
    "ref": {
      "title": "correlation on a scatter plot",
      "text": "A scatter plot shows each row as a dot. If the dots rise from left to right, the correlation is positive; if they fall, it is negative; if they are spread with no trend, it is near zero.",
      "code": "plt.scatter(df[\"x\"], df[\"y\"])\nplt.savefig(\"scatter-corr.png\")",
      "line": "A scatter plot shows each row as a dot"
    },
    "lesson": {
      "lead": "A scatter plot lets you see the correlation. Rising dots go with a positive number; falling dots go with a negative number.",
      "steps": [
        "Find the correlation with .corr().",
        "Draw a scatter plot of the two columns.",
        "Choose the trend word from the sign of the correlation."
      ],
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"ice_cream\": [2, 4, 5, 7, 9], \"sales\": [15, 25, 30, 40, 55]})\ncorr = df[\"ice_cream\"].corr(df[\"sales\"])\nplt.figure()\nplt.scatter(df[\"ice_cream\"], df[\"sales\"])\nplt.savefig(\"scatter-corr.png\")\nplt.close()\nif corr > 0.3:\n    trend = \"up\"\nelif corr < -0.3:\n    trend = \"down\"\nelse:\n    trend = \"none\"\nprint(\"corr:\", round(corr, 2))\nprint(\"trend:\", trend)\nprint(\"saved scatter-corr.png\")",
      "tip": "The sign of the correlation matches the slope of the dots. The closer the number is to 1 or -1, the tighter the dots follow a line.",
      "output": "corr: 1.0\ntrend: up\nsaved scatter-corr.png"
    },
    "task": "Set {{v:speed}} to [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}] and {{v:time}} to [{{n:50}}, {{n:42}}, {{n:35}}, {{n:28}}, {{n:20}}]. Make {{v:dips}} with the columns {{s:\"speed\"}} and {{s:\"time\"}} holding {{v:speed}} and {{v:time}}. Find the correlation with {{fn:df}}. Draw a scatter plot with {{fn:plt.scatter}}, save it as {{s:\"scatter-corr.png\"}}, and close it. Set the trend to up above {{n:0.3}}, down below {{n:-0.3}}, or none otherwise. Print the rounded correlation, trend, and saved receipt:\n{{out:corr: -1.0\\ntrend: down\\nsaved scatter-corr.png}}.",
    "expected": "corr: -1.0\ntrend: down\nsaved scatter-corr.png",
    "hint": "Find the correlation, draw and save the scatter plot, choose the trend with if and elif, and print the three lines.",
    "require": {
      "re": /(?=[\s\S]*\bspeed\b)(?=[\s\S]*\btime\b)(?=[\s\S]*\.corr\s*\()(?=[\s\S]*scatter\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw the dots with plt.scatter()."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "correlation is not cause",
    "ref": {
      "title": "correlation is not cause",
      "text": "A high correlation does not prove one column causes the other. A third thing can move both, or the link can be a coincidence.",
      "code": "print(\"corr:\", round(corr, 2))\nprint(\"cause: not proven\")",
      "line": "A high correlation does not prove one column causes the other"
    },
    "lesson": {
      "lead": "Two columns can move together without one causing the other. Look for a third thing that could explain both before you claim cause.",
      "steps": [
        "Measure the correlation between the two columns.",
        "Ask what else could change both columns.",
        "Report the link as a clue, not as proof of cause."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"shoes\": [1, 2, 3, 4, 5], \"reading\": [10, 15, 22, 28, 35]})\ncorr = df[\"shoes\"].corr(df[\"reading\"])\nprint(\"corr:\", round(corr, 2))\nprint(\"cause: not proven\")\nprint(\"third thing: age\")",
      "tip": "Older children have bigger shoes and read better. Age moves both columns, so shoes do not cause reading skill.",
      "output": "corr: 1.0\ncause: not proven\nthird thing: age"
    },
    "task": "Set {{v:coffee}} to [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}] and {{v:talk}} to [{{n:3}}, {{n:5}}, {{n:8}}, {{n:10}}]. Make {{v:rises}} with the columns {{s:\"coffee\"}} and {{s:\"talk\"}} holding {{v:coffee}} and {{v:talk}}. Find the correlation with {{fn:df}} and print it rounded to {{n:2}} decimals, then state that cause is not proven and name one third thing that could move both:\n{{out:corr: 1.0\\ncause: not proven\\nthird thing: time of day}}.",
    "expected": "corr: 1.0\ncause: not proven\nthird thing: time of day",
    "hint": "Find the correlation with .corr(), then print it with the cause line and a third thing that could explain both columns.",
    "require": {
      "re": /(?=[\s\S]*\bcoffee\b)(?=[\s\S]*\btalk\b)(?=[\s\S]*\.corr\s*\()/,
      "message": "Measure the correlation with .corr() first."
    }
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "team spread and study link",
    "intro": "Pick two teams and a study table, compare spread and correlation, and save a scatter plot.",
    "task": "Set {{v:team_a}} with {{fn:np.array}} from [{{n:48}}, {{n:50}}, {{n:52}}, {{n:50}}, {{n:50}}], {{v:team_b}} from [{{n:35}}, {{n:45}}, {{n:50}}, {{n:55}}, {{n:65}}], {{v:hours}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}] and {{v:quiz}} = [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}]. Print each team mean and rounded standard deviation to {{n:2}} decimals, then print the steadier team after {{s:\"steadier:\"}}. Make {{v:df}} with columns {{s:\"hours\"}} and {{s:\"quiz\"}}. Find the correlation, draw a scatter of {{s:\"quiz\"}} against {{s:\"hours\"}}, save it as {{s:\"study-link.png\"}}, close it, then print the rounded correlation, the trend ({{s:\"up\"}} or {{s:\"down\"}}), {{s:\"cause: not proven\"}} and the saved receipt: {{out:a mean: 50.0 std: 1.26\\nb mean: 50.0 std: 10.0\\nsteadier: a\\ncorr: 1.0\\ntrend: up\\ncause: not proven\\nsaved study-link.png}}.",
    "expected": "a mean: 50.0 std: 1.26\nb mean: 50.0 std: 10.0\nsteadier: a\ncorr: 1.0\ntrend: up\ncause: not proven\nsaved study-link.png",
    "require": {
      "re": /(?=[\s\S]*\bteam_a\s*=\s*np\.array)(?=[\s\S]*\bteam_b\s*=\s*np\.array)(?=[\s\S]*\bhours\s*=\s*\[)(?=[\s\S]*\bquiz\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*\.corr\s*\()(?=[\s\S]*scatter\s*\()(?=[\s\S]*savefig\s*\(\s*["']study-link\.png["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use .corr(), plt.scatter() and plt.savefig() in this task."
    },
    "hint": "Make both team arrays and the study table, print each mean and rounded std, pick the smaller std, find corr, scatter quiz against hours, save study-link.png, then print the correlation, trend, cause line and receipt."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "choosing mean or median",
    "ref": {
      "title": "choosing mean or median",
      "text": "Use mean and standard deviation when the data is fairly symmetric with no big outliers.",
      "code": "print(\"symmetric -> mean and std\")\nprint(\"skewed -> median and IQR\")",
      "line": "Use mean and standard deviation when the data is fairly symmetric with no big outliers"
    },
    "lesson": {
      "lead": "Now choose the right summary. Shape decides: a symmetric list suits mean and standard deviation; a skewed list with a far-off value suits median and IQR.",
      "steps": [
        "Look at the values and ask whether one end is pulled far away.",
        "For a symmetric list, report mean and standard deviation.",
        "For a skewed list, report median and IQR."
      ],
      "code": "import numpy as np\nsymmetric = np.array([10, 12, 14, 16, 18])\nskewed = np.array([10, 12, 14, 16, 200])\nprint(\"symmetric -> mean:\", round(symmetric.mean(), 2), \"std:\", round(symmetric.std(), 2))\niqr = np.percentile(skewed, 75) - np.percentile(skewed, 25)\nprint(\"skewed -> median:\", np.median(skewed), \"iqr:\", iqr)",
      "tip": "The skewed list has one value at 200. The mean would be pulled up to 50.4, so the median and IQR describe the normal values better.",
      "output": "symmetric -> mean: 14.0 std: 2.83\nskewed -> median: 14.0 iqr: 4.0"
    },
    "task": "Make {{v:symmetric}} with {{fn:np.array}} from [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}] and {{v:skewed}} from [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:70}}]. For the symmetric array print the rounded mean and standard deviation. For the skewed array compute the IQR from percentile {{n:75}} minus percentile {{n:25}} and print the median with the IQR:\n{{out:symmetric -> mean: 10.0 std: 2.83\\nskewed -> median: 10.0 iqr: 4.0}}.",
    "expected": "symmetric -> mean: 10.0 std: 2.83\nskewed -> median: 10.0 iqr: 4.0",
    "hint": "Take mean and std for symmetric, percentile 75 minus percentile 25 for skewed, and print the two summary lines.",
    "require": {
      "re": /(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.median\s*\()/,
      "message": "Use the mean for the symmetric list and the median for the skewed list."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "choosing from a table",
    "ref": {
      "title": "choosing from a table",
      "text": "Look at a column before you choose. Compare mean and median: if they differ a lot, a few big values are pulling the mean.",
      "code": "mean = col.mean()\nmedian = col.median()\niqr = col.quantile(0.75) - col.quantile(0.25)",
      "line": "Look at a column before you choose"
    },
    "lesson": {
      "lead": "A quick comparison tells you when the mean is being pulled. If the mean and median are far apart, choose the median and IQR for the report.",
      "steps": [
        "Find the mean and median of the column.",
        "Find Q1 and Q3, then IQR = Q3 - Q1.",
        "If mean and median differ a lot, choose median and IQR."
      ],
      "code": "import pandas as pd\nmy_pools = pd.DataFrame({\"price\": [200, 210, 220, 230, 900]})\nmy_bands = my_pools[\"price\"]\nmean = my_bands.mean()\nmedian = my_bands.median()\niqr = my_bands.quantile(0.75) - my_bands.quantile(0.25)\nchoice = \"median and IQR\" if abs(mean - median) > 20 else \"mean and std\"\nprint(\"mean:\", mean)\nprint(\"median:\", median)\nprint(\"iqr:\", iqr)\nprint(\"choice:\", choice)",
      "tip": "The mean price is 352.0 and the median is 220. The gap is large because one price is 900, so median and IQR describe the normal houses better.",
      "output": "mean: 352.0\nmedian: 220.0\niqr: 20.0\nchoice: median and IQR"
    },
    "task": "Set {{v:salaries}} to [{{n:25}}, {{n:26}}, {{n:28}}, {{n:30}}, {{n:180}}]. Make {{v:falls}} with the column {{s:\"salary\"}} holding {{v:salaries}}. Set {{v:surges}} to the column, find its mean, median and IQR, then choose {{s:\"median and IQR\"}} when the absolute gap between mean and median is above {{n:20}}, otherwise choose {{s:\"mean and std\"}}. Print mean, median, IQR and choice:\n{{out:mean: 57.8\\nmedian: 28.0\\niqr: 4.0\\nchoice: median and iqr}}.",
    "expected": "mean: 57.8\nmedian: 28.0\niqr: 4.0\nchoice: median and iqr",
    "hint": "Find mean, median and iqr with quantile, choose with abs(mean - median) > 20, and print the four lines.",
    "require": {
      "re": /(?=[\s\S]*\bsalaries\b)(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*abs\s*\()/,
      "message": "Find the IQR with .quantile() before choosing."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "the unit recap",
    "ref": {
      "title": "the statistics recap",
      "text": "A short recap: center can be mean or median; spread can be range, standard deviation or IQR. The five-number summary gives min, Q1, median, Q3 and max.",
      "code": "print(\"center: mean or median\")\nprint(\"spread: std or IQR\")\nprint(\"link: correlation, not cause\")",
      "line": "A short recap: center can be mean or median; spread can be range, standard deviation or IQR"
    },
    "lesson": {
      "lead": "Put the unit together. One program can print the center, the spread and the outliers for a column.",
      "steps": [
        "Find the mean, median and standard deviation.",
        "Find Q1, Q3 and the IQR, then the outlier fences.",
        "Print the recap numbers in a clear order."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_piles = pd.DataFrame({\"score\": [12, 14, 15, 16, 18, 45]})\nmy_heaps = my_piles[\"score\"]\nmy_stacks = np.array(my_heaps)\nq1 = my_heaps.quantile(0.25)\nq3 = my_heaps.quantile(0.75)\niqr = q3 - q1\nmy_lots = q1 - 1.5 * iqr\nmy_bunches = q3 + 1.5 * iqr\noutliers = my_stacks[(my_stacks < my_lots) | (my_stacks > my_bunches)]\nprint(\"mean:\", round(my_stacks.mean(), 2))\nprint(\"median:\", my_heaps.median())\nprint(\"std:\", round(my_stacks.std(), 2))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)",
      "tip": "The recap program prints the same key numbers you learned one at a time: center, spread and outliers.",
      "output": "mean: 20.0\nmedian: 15.5\nstd: 11.33\niqr: 3.25\noutliers: [45]"
    },
    "task": "Set {{v:salaries}} to [{{n:20}}, {{n:22}}, {{n:24}}, {{n:26}}, {{n:150}}]. Make {{v:wells}} with the column {{s:\"salary\"}} holding {{v:salaries}}, and set {{v:pools}} to the column and {{v:bands}} to a NumPy array of it. Find the lower quartile, upper quartile, IQR and the outlier fences, collect the outliers, and print the rounded mean, median, rounded standard deviation, IQR and outliers:\n{{out:mean: 48.4\\nmedian: 24.0\\nstd: 50.84\\niqr: 4.0\\noutliers: [150]}}.",
    "expected": "mean: 48.4\nmedian: 24.0\nstd: 50.84\niqr: 4.0\noutliers: [150]",
    "hint": "Find the center and spread of the salary column, filter outliers with the 1.5 * IQR fences, and print all five lines.",
    "require": {
      "re": /(?=[\s\S]*\bsalaries\b)(?=[\s\S]*\.std\s*\()(?=[\s\S]*\.quantile\s*\()/,
      "message": "Use .std() and .quantile() in the recap."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "a recap with a picture",
    "ref": {
      "title": "a recap with a picture",
      "text": "A full statistics report can print the summary numbers and save a histogram of the same values. The histogram shows the shape behind the numbers.",
      "code": "plt.figure()\nplt.hist(col, bins=4)\nplt.savefig(\"stats-hist.png\")\nplt.close()",
      "line": "A full statistics report can print the summary numbers and save a histogram of the same values"
    },
    "lesson": {
      "lead": "Finish with a picture. Print the recap numbers, then draw a histogram so a reader can see the shape.",
      "steps": [
        "Find the mean, median, standard deviation and IQR.",
        "Find the outliers with the 1.5 * IQR rule.",
        "Draw a histogram, save it, close it, and print the receipt."
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_ranks = pd.DataFrame({\"value\": [10, 12, 12, 13, 14, 15, 40]})\nmy_tiers = my_ranks[\"value\"]\nmy_grades = np.array(my_tiers)\nq1 = my_tiers.quantile(0.25)\nq3 = my_tiers.quantile(0.75)\niqr = q3 - q1\nmain_heights = q1 - 1.5 * iqr\nmain_spans = q3 + 1.5 * iqr\noutliers = my_grades[(my_grades < main_heights) | (my_grades > main_spans)]\nplt.figure()\nplt.hist(my_tiers, bins=4)\nplt.savefig(\"stats-hist.png\")\nplt.close()\nprint(\"mean:\", round(my_grades.mean(), 2))\nprint(\"median:\", my_tiers.median())\nprint(\"std:\", round(my_grades.std(), 2))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)\nprint(\"saved stats-hist.png\")",
      "tip": "The histogram shows the cluster near 12 and the far-off 40 on the right. That picture explains why the outlier needs attention.",
      "output": "mean: 16.57\nmedian: 13.0\nstd: 9.68\niqr: 2.5\noutliers: [40]\nsaved stats-hist.png"
    },
    "task": "Set {{v:values}} to [{{n:6}}, {{n:7}}, {{n:8}}, {{n:8}}, {{n:9}}, {{n:10}}, {{n:28}}]. Make {{v:sets}} with the column {{s:\"value\"}} holding {{v:values}}, and set {{v:piles}} to the column and {{v:heaps}} to a NumPy array of it. Find the lower quartile, upper quartile, IQR and the outlier fences, then collect the outliers. Draw a histogram of {{v:piles}} with {{n:4}} bins, save it as {{s:\"stats-recap.png\"}}, and close it. Print the rounded mean, median, rounded standard deviation, IQR, outliers, and the saved receipt:\n{{out:mean: 10.86\\nmedian: 8.0\\nstd: 7.1\\niqr: 2.0\\noutliers: [28]\\nsaved stats-recap.png}}.",
    "expected": "mean: 10.86\nmedian: 8.0\nstd: 7.1\niqr: 2.0\noutliers: [28]\nsaved stats-recap.png",
    "hint": "Compute the summary and outliers, draw and save the histogram, close it, then print the five numbers and receipt.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\b)(?=[\s\S]*\.hist\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw the histogram with plt.hist() and save it with plt.savefig()."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "parcel report and side choice",
    "intro": "One last program for the unit: pick your own parcel list, build a report, check outliers and choose a report side.",
    "task": "Set {{v:parcels}} = [{{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}, {{n:18}}, {{n:20}}, {{n:22}}, {{n:80}}] and make {{v:df}} with the columns {{s:\"day\"}} ({{n:1}} to {{n:8}}) and {{s:\"parcel\"}} holding {{v:parcels}}. Set {{v:col}} to the parcel column and {{v:arr}} to a NumPy array of it. Find the quartiles with {{fn:col.quantile}}, the IQR, the outlier fences and outliers, and the correlation between day and parcel. Choose {{s:\"median and IQR\"}} when the absolute gap between mean and median is above {{n:5}}, else choose {{s:\"mean and std\"}}. Draw a histogram of {{v:col}} with {{n:5}} bins, save it as {{s:\"parcel-exit.png\"}}, close it, and print the rounded mean, median, rounded standard deviation, lower quartile, upper quartile, IQR, outliers, rounded correlation, choice and saved receipt: {{out:mean: 24.0\\nmedian: 17.0\\nstd: 21.49\\nq1: 13.5\\nq3: 20.5\\niqr: 7.0\\noutliers: [80]\\ncorr: 0.71\\nchoice: median and iqr\\nsaved parcel-exit.png}}.",
    "expected": "mean: 24.0\nmedian: 17.0\nstd: 21.49\nq1: 13.5\nq3: 20.5\niqr: 7.0\noutliers: [80]\ncorr: 0.71\nchoice: median and iqr\nsaved parcel-exit.png",
    "require": {
      "re": /(?=[\s\S]*\bparcels\s*=\s*\[)(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*\bcol\s*=\s*df\s*\[\s*["']parcel["']\s*\])(?=[\s\S]*\.quantile\s*\()(?=[\s\S]*1\.5)(?=[\s\S]*\.corr\s*\()(?=[\s\S]*abs\s*\()(?=[\s\S]*hist\s*\()(?=[\s\S]*savefig\s*\(\s*["']parcel-exit\.png["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Find the quartiles with .quantile(), the correlation with .corr() and save the histogram with savefig()."
    },
    "hint": "Set parcels and day, build the table, find quartiles, IQR fences and outliers, compute the correlation, choose based on abs(mean - median) > 5, draw and save the histogram, then print the report lines and receipt."
  }
];
