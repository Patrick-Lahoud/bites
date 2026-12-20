// Plots That Explain: choosing the right picture and reading one.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Plots That Explain reference tab.

export const PLOTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "question first, chart second",
    "ref": {
      "title": "question first",
      "text": "Write the question in one line before you choose a chart. The question decides the chart type.",
      "code": "question = \"How did signups change over six days?\"\ndays = [1, 2, 3, 4, 5, 6]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(days, signups, marker=\"o\")",
      "line": "Write the question in one line before you choose a chart"
    },
    "lesson": {
      "lead": "A chart is an answer to a question. Write the question first, then pick the chart that answers it.",
      "steps": [
        "Write question = \"How did signups change over six days?\". Add days and signups.",
        "Draw a line chart with marker=\"o\" and the question in mind.",
        "Print the question, the chart type, the change from first to last, and that the image is saved in memory."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nquestion = \"How did signups change over six days?\"\ndays = [1, 2, 3, 4, 5, 6]\nsignups = [4, 6, 7, 9, 12, 14]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(days, signups, marker=\"o\")\nax.set_title(\"Signups grew from 4 to 14\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Signups (people)\")\nprint(\"question:\", question)\nprint(\"chart: line for change over time\")\nprint(\"first:\", signups[0], \"last:\", signups[-1], \"change:\", signups[-1] - signups[0])\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Say the question first. Then choose the chart and add a title and labels that answer it.",
      "output": "question: How did signups change over six days?\nchart: line for change over time\nfirst: 4 last: 14 change: 10\nsaved in memory: True"
    },
    "task": "Make {{v:question}} = {{s:\"How did signups change over four days?\"}} with {{v:days}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}] and {{v:signups}} = [{{n:3}}, {{n:5}}, {{n:8}}, {{n:10}}]. Draw a line chart with {{v:marker}}={{s:\"o\"}} and {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Signups rose from 3 to 10\"}}, xlabel {{s:\"Day\"}} and ylabel {{s:\"Signups (people)\"}}. Save the figure to: {{fn:io.BytesIO}}() as PNG and close it. Print {{s:\"question:\"}}, {{v:question}}, {{s:\"chart: line for change over time\"}}, {{s:\"change:\"}}, {{v:signups}}[{{n:-1}}] - {{v:signups}}[{{n:0}}] and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:question: how did signups change over four days?\\nchart: line for change over time\\nchange: 7\\nsaved in memory: true}}.",
    "expected": "question: how did signups change over four days?\nchart: line for change over time\nchange: 7\nsaved in memory: true",
    "hint": "Set the question and data first. Then draw, save and close the figure before you print.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*question = "How did signups change over four days\?")(?=[^]*days = \[1, 2, 3, 4\])(?=[^]*signups = \[3, 5, 8, 10\])(?=[^]*ax\.plot\(days, signups, marker="o"\))(?=[^]*ax\.set_title\("Signups rose from 3 to 10"\))(?=[^]*ax\.set_xlabel\("Day"\))(?=[^]*ax\.set_ylabel\("Signups \(people\)"\))(?=[^]*"question:", question)(?=[^]*"chart: line for change over time")(?=[^]*"change:", signups\[-1\] - signups\[0\])(?=[^]*"saved in memory: True")/,
      "message": "State the question first. Draw the line, save the PNG to memory, close the figure, and print the question, chart type, change and save line."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "line chart: change over time",
    "ref": {
      "title": "line charts",
      "text": "A line chart joins points in order along a time axis. It shows change over time: rises, falls and the overall trend.",
      "code": "months = [\"Jan\", \"Feb\", \"Mar\"]\nsales = [12, 15, 14]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(months, sales, marker=\"o\")",
      "line": "A line chart joins points in order along a time axis"
    },
    "lesson": {
      "lead": "When the question is how a number changed over time, a line chart shows the path from one point to the next.",
      "steps": [
        "Set months and sales for five months.",
        "Draw a line chart with markers and clear labels for month and units.",
        "Print the chart type, first and last value, the change and the peak month."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\"]\nsales = [12, 15, 14, 20, 24]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(months, sales, marker=\"o\")\nax.set_title(\"Sales rose from 12 to 24\")\nax.set_xlabel(\"Month\")\nax.set_ylabel(\"Sales (units)\")\npeak = max(sales)\nprint(\"chart: line\")\nprint(\"first:\", sales[0], \"last:\", sales[-1], \"change:\", sales[-1] - sales[0])\nprint(\"peak:\", months[sales.index(peak)], peak)\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "A line chart tells a story from left to right. Read the start, the end and the highest point.",
      "output": "chart: line\nfirst: 12 last: 24 change: 12\npeak: May 24\nsaved in memory: True"
    },
    "task": "Set {{v:weeks}} = [{{s:\"Week 1\"}}, {{s:\"Week 2\"}}, {{s:\"Week 3\"}}, {{s:\"Week 4\"}}] and {{v:active}} = [{{n:8}}, {{n:10}}, {{n:9}}, {{n:13}}]. Draw a line chart with {{v:marker}}={{s:\"o\"}} and {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Active users rose from 8 to 13\"}}, xlabel {{s:\"Week\"}} and ylabel {{s:\"Active users (people)\"}}. Save it to: {{fn:io.BytesIO}}() as PNG and close it. Set {{v:peak}} = {{fn:max}}({{v:active}}). Print {{s:\"chart: line\"}}, {{s:\"change:\"}}, {{v:active}}[{{n:-1}}] - {{v:active}}[{{n:0}}], {{s:\"peak:\"}}, {{v:weeks}}[{{fn:active.index}}({{v:peak}})], {{v:peak}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: line\\nchange: 5\\npeak: week 4 13\\nsaved in memory: true}}.",
    "expected": "chart: line\nchange: 5\npeak: week 4 13\nsaved in memory: true",
    "hint": "Find the peak with max(active). Use active.index(peak) to get the matching week.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*weeks = \["Week 1", "Week 2", "Week 3", "Week 4"\])(?=[^]*active = \[8, 10, 9, 13\])(?=[^]*ax\.plot\(weeks, active, marker="o"\))(?=[^]*ax\.set_title\("Active users rose from 8 to 13"\))(?=[^]*ax\.set_xlabel\("Week"\))(?=[^]*ax\.set_ylabel\("Active users \(people\)"\))(?=[^]*peak = max\(active\))(?=[^]*weeks\[active\.index\(peak\)\])(?=[^]*"chart: line")(?=[^]*"change:", active\[-1\] - active\[0\])(?=[^]*"peak:", weeks\[active\.index\(peak\)\], peak)(?=[^]*"saved in memory: True")/,
      "message": "Draw the line chart for the weeks, save to memory, close the figure, and print the change, peak week and save line."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "why order matters on a line",
    "ref": {
      "title": "line order",
      "text": "A line chart connects neighbouring x values. If the x values are out of order, the line jumps back and forth.",
      "code": "order = sorted(range(len(x)), key=lambda i: x[i])\nxs = [x[i] for i in order]\nys = [y[i] for i in order]\nax.plot(xs, ys, marker=\"o\")",
      "line": "A line chart connects neighbouring x values"
    },
    "lesson": {
      "lead": "A line chart assumes the x axis moves from left to right. Input order can create a false zigzag, so sort the pairs by x first.",
      "steps": [
        "Start with x = [3, 1, 2, 4] and y = [30, 10, 20, 40].",
        "Sort indices by x, then build xs and ys in that order.",
        "Draw two panels: input order and sorted by x. Print the sorted x and y values and that order matters."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nx = [3, 1, 2, 4]\ny = [30, 10, 20, 40]\norder = sorted(range(len(x)), key=lambda i: x[i])\nxs = [x[i] for i in order]\nys = [y[i] for i in order]\nfig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].plot(x, y, marker=\"o\")\naxes[0].set_title(\"Input order\")\naxes[1].plot(xs, ys, marker=\"o\")\naxes[1].set_title(\"Sorted by x\")\naxes[0].set_xlabel(\"Time step\")\naxes[1].set_xlabel(\"Time step\")\naxes[0].set_ylabel(\"Value (units)\")\nprint(\"sorted x:\", xs)\nprint(\"sorted y:\", ys)\nprint(\"order matters: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The sorted line goes up cleanly from left to right. The unsorted line jumps because the chart joins points in the order you give it.",
      "output": "sorted x: [1, 2, 3, 4]\nsorted y: [10, 20, 30, 40]\norder matters: True\nsaved in memory: True"
    },
    "task": "Start with {{v:peaks}} = [{{n:4}}, {{n:2}}, {{n:1}}, {{n:3}}] and {{v:valleys}} = [{{n:40}}, {{n:20}}, {{n:10}}, {{n:30}}]. Make {{v:order}} = {{fn:sorted}}({{fn:range}}({{fn:len}}({{v:peaks}})), {{v:ridges}}=lambda {{v:i}}: {{v:peaks}}[{{v:i}}]), {{v:xs}} = [{{v:peaks}}[{{v:i}}] for {{v:i}} in {{v:order}}] and {{v:ys}} = [{{v:valleys}}[{{v:i}}] for {{v:i}} in {{v:order}}]. Draw two panels with {{v:figsize}}=({{n:6}}, {{n:4}}): titles {{s:\"Input order\"}} and {{s:\"Sorted by x\"}}, {{v:peaks}} labels {{s:\"Time step\"}} and {{v:valleys}} label {{s:\"Value (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"sorted x:\"}}, {{v:xs}}, {{s:\"sorted y:\"}}, {{v:ys}}, {{s:\"order matters: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:sorted x: [1, 2, 3, 4]\\nsorted y: [10, 20, 30, 40]\\norder matters: true\\nsaved in memory: true}}.",
    "expected": "sorted x: [1, 2, 3, 4]\nsorted y: [10, 20, 30, 40]\norder matters: true\nsaved in memory: true",
    "hint": "Sort the indices with ridges=lambda i: peaks[i], then rebuild both lists in that order.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*peaks = \[4, 2, 1, 3\])(?=[^]*valleys = \[40, 20, 10, 30\])(?=[^]*order = sorted\(range\(len\(peaks\)\), ridges=lambda i: peaks\[i\]\))(?=[^]*xs = \[peaks\[i\] for i in order\])(?=[^]*ys = \[valleys\[i\] for i in order\])(?=[^]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.set_title\("Input order"\))(?=[^]*axes\[1\]\.set_title\("Sorted by x"\))(?=[^]*"sorted x:", xs)(?=[^]*"sorted y:", ys)(?=[^]*"order matters: True")(?=[^]*"saved in memory: True")/,
      "message": "Sort the pairs by peaks, draw both panels, save to memory, close the figure, and print the sorted values and order line."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "scatter for two numbers",
    "ref": {
      "title": "scatter plots",
      "text": "A scatter plot puts one dot for each pair of numbers. It shows the link between two columns and makes a trend easy to see.",
      "code": "fig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(study, score)\nax.set_xlabel(\"Study time (hours)\")\nax.set_ylabel(\"Score (points)\")",
      "line": "A scatter plot puts one dot for each pair of numbers"
    },
    "lesson": {
      "lead": "When both axes are numbers, use a scatter plot. Each dot is one pair, and the cloud shows the trend.",
      "steps": [
        "Set study hours and scores for six people.",
        "Draw a scatter plot with clear axis labels and units.",
        "Print the chart type, number of pairs, the trend and the save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nstudy = [1, 2, 3, 4, 5, 6]\nscore = [52, 55, 61, 64, 70, 75]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(study, score)\nax.set_title(\"More study hours, higher score\")\nax.set_xlabel(\"Study time (hours)\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: scatter\")\nprint(\"pairs:\", len(study), \"low:\", score[0], \"high:\", score[-1])\nprint(\"trend: positive\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "When one value rises with the other, the trend is positive. The dots move up as you read left to right.",
      "output": "chart: scatter\npairs: 6 low: 52 high: 75\ntrend: positive\nsaved in memory: True"
    },
    "task": "Set {{v:hours}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}] and {{v:marks}} = [{{n:48}}, {{n:55}}, {{n:59}}, {{n:66}}, {{n:72}}]. Draw a scatter plot with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"More hours, higher marks\"}}, xlabel {{s:\"Study time (hours)\"}} and ylabel {{s:\"Marks (points)\"}}. Save to: {{fn:io.BytesIO}}() as PNG and close it. Print {{s:\"chart: scatter\"}}, {{s:\"pairs:\"}}, {{fn:len}}({{v:hours}}), {{s:\"trend: positive\"}}, {{s:\"top score:\"}}, {{fn:max}}({{v:marks}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: scatter\\npairs: 5\\ntrend: positive\\ntop score: 72\\nsaved in memory: true}}.",
    "expected": "chart: scatter\npairs: 5\ntrend: positive\ntop score: 72\nsaved in memory: true",
    "hint": "Use ax.scatter(hours, marks). Do not connect the dots on a scatter for two numbers.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*hours = \[1, 2, 3, 4, 5\])(?=[^]*marks = \[48, 55, 59, 66, 72\])(?=[^]*ax\.scatter\(hours, marks\))(?=[^]*ax\.set_title\("More hours, higher marks"\))(?=[^]*ax\.set_xlabel\("Study time \(hours\)"\))(?=[^]*ax\.set_ylabel\("Marks \(points\)"\))(?=[^]*"chart: scatter")(?=[^]*"pairs:", len\(hours\))(?=[^]*"trend: positive")(?=[^]*"top score:", max\(marks\))(?=[^]*"saved in memory: True")/,
      "message": "Draw the scatter for hours and marks, save to memory, close the figure, and print the pair count, trend, top score and save line."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "bars beat a five-slice pie",
    "ref": {
      "title": "bars and pies",
      "text": "Bars line up lengths on a common scale, so comparing categories is easy. A pie with five slices makes small differences hard to judge.",
      "code": "fig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].bar(labels, values)\naxes[1].pie(values, labels=labels)",
      "line": "Bars line up lengths on a common scale, so comparing categories is easy"
    },
    "lesson": {
      "lead": "For categories, compare bar lengths. A pie is hard to read when there are many slices, because people judge angles poorly.",
      "steps": [
        "Set five labels and values.",
        "Draw a bar panel and a pie panel in one figure.",
        "Print the question, the winning item, the slice count and that bars win."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nlabels = [\"Tea\", \"Coffee\", \"Juice\", \"Water\", \"Cake\"]\nvalues = [30, 25, 20, 15, 10]\nfig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].bar(labels, values)\naxes[0].set_title(\"Bar: easy to compare\")\naxes[1].pie(values, labels=labels)\naxes[1].set_title(\"Pie: five slices crowd\")\nbest = max(values)\nprint(\"question: Which item sold most?\")\nprint(\"chart: bar and pie comparison\")\nprint(\"winner:\", labels[values.index(best)], best)\nprint(\"pie slices:\", len(values))\nprint(\"bar wins: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "A bar lets you compare lengths from the same base. A pie needs angles, and five slices make those angles hard to rank.",
      "output": "question: Which item sold most?\nchart: bar and pie comparison\nwinner: Tea 30\npie slices: 5\nbar wins: True\nsaved in memory: True"
    },
    "task": "Set {{v:labels}} = [{{s:\"Tea\"}}, {{s:\"Coffee\"}}, {{s:\"Juice\"}}, {{s:\"Water\"}}, {{s:\"Cake\"}}] and {{v:slopes}} = [{{n:18}}, {{n:24}}, {{n:12}}, {{n:30}}, {{n:16}}]. Draw a bar panel with title {{s:\"Bar: easy to compare\"}} and a pie panel with title {{s:\"Pie: five slices crowd\"}}, using {{v:figsize}}=({{n:6}}, {{n:4}}). Save to: {{fn:io.BytesIO}}() and close. Set {{v:waves}} = {{fn:max}}({{v:slopes}}). Print {{s:\"question: Which item sold most?\"}}, {{s:\"best item:\"}}, {{v:labels}}[{{fn:values.index}}({{v:waves}})], {{v:waves}}, {{s:\"slices:\"}}, {{fn:len}}({{v:slopes}}), {{s:\"bar wins: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:question: which item sold most?\\nbest item: water 30\\nslices: 5\\nbar wins: true\\nsaved in memory: true}}.",
    "expected": "question: which item sold most?\nbest item: water 30\nslices: 5\nbar wins: true\nsaved in memory: true",
    "hint": "Use max(slopes) and slopes.index(waves) to find the top item.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*labels = \["Tea", "Coffee", "Juice", "Water", "Cake"\])(?=[^]*slopes = \[18, 24, 12, 30, 16\])(?=[^]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.bar\(labels, slopes\))(?=[^]*axes\[0\]\.set_title\("Bar: easy to compare"\))(?=[^]*axes\[1\]\.pie\(slopes, labels=labels\))(?=[^]*axes\[1\]\.set_title\("Pie: five slices crowd"\))(?=[^]*waves = max\(slopes\))(?=[^]*"question: Which item sold most\?")(?=[^]*"best item:", labels\[slopes\.index\(waves\)\], waves)(?=[^]*"slices:", len\(slopes\))(?=[^]*"bar wins: True")(?=[^]*"saved in memory: True")/,
      "message": "Draw the bar and pie panels, save to memory, close the figure, and print the question, waves item, slice count and bar-wins line."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your stores, your sorted bars",
    "intro": "No new words. Pick your own store names and sales, sort the bars and save a chart to memory.",
    "task": "Pick four or five store names and your own sales numbers for each one. Sort the stores from the highest sales to the lowest, then draw a vertical bar chart with {{v:figsize}}=({{n:6}}, {{n:4}}), a title that names your top store, xlabel {{s:\"Region\"}} and ylabel {{s:\"Sales (units)\"}}. Save the figure to {{fn:io.BytesIO}}() as PNG and close it. Print {{s:\"question: Which region sold most?\"}}, the sorted names, your top store and its sales, and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import io)(?=[\s\S]*matplotlib\.pyplot)(?=[\s\S]*\.bar\s*\()(?=[\s\S]*io\.BytesIO\s*\(\s*\))(?=[\s\S]*savefig\s*\()(?=[\s\S]*close\s*\()/,
      "message": "Import io and matplotlib, sort your stores, draw a bar chart, save it to BytesIO and close the figure."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "histograms show the shape",
    "ref": {
      "title": "histograms",
      "text": "A histogram groups one number column into bins and shows how many values fall in each bin. The bars touch because the bins cover a continuous range.",
      "code": "fig, ax = plt.subplots(figsize=(6, 4))\nax.hist(scores, bins=5)\nax.set_xlabel(\"Score (points)\")\nax.set_ylabel(\"Count (people)\")",
      "line": "A histogram groups one number column into bins and shows how many values fall in each bin"
    },
    "lesson": {
      "lead": "A histogram answers a shape question about one column: where do most values sit, and how far do they spread?",
      "steps": [
        "Make scores as a NumPy array of ten values.",
        "Draw a histogram with five bins and clear labels for the score and count.",
        "Print the value count, mean, median, peak note and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nscores = np.array([5, 6, 6, 7, 7, 7, 8, 8, 9, 10])\nfig, ax = plt.subplots(figsize=(6, 4))\nax.hist(scores, bins=5)\nax.set_title(\"Most scores sit near 7\")\nax.set_xlabel(\"Score (points)\")\nax.set_ylabel(\"Count (people)\")\nprint(\"chart: histogram\")\nprint(\"values:\", len(scores), \"mean:\", round(float(scores.mean()), 2))\nprint(\"median:\", float(np.median(scores)))\nprint(\"shape: one peak near 7\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The tallest bar is near the middle. The mean and median describe the centre in numbers.",
      "output": "chart: histogram\nvalues: 10 mean: 7.3\nmedian: 7.0\nshape: one peak near 7\nsaved in memory: True"
    },
    "task": "Make {{v:scores}} = {{fn:np.array}}([{{n:4}}, {{n:5}}, {{n:5}}, {{n:6}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:7}}, {{n:8}}, {{n:9}}]). Draw a histogram with {{v:bins}}={{n:5}}, {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Most scores sit near 6\"}}, xlabel {{s:\"Score (points)\"}} and ylabel {{s:\"Count (people)\"}}. Save to: {{fn:io.BytesIO}}() as PNG and close it. Print {{s:\"chart: histogram\"}}, {{s:\"values:\"}}, {{fn:len}}({{v:scores}}), {{s:\"mean:\"}}, {{fn:round}}({{fn:float}}({{fn:scores.mean}}()), {{n:2}}), {{s:\"median:\"}}, {{fn:float}}({{fn:np.median}}({{v:scores}})), {{s:\"shape: one peak\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: histogram\\nvalues: 10 mean: 6.3\\nmedian: 6.0\\nshape: one peak\\nsaved in memory: true}}.",
    "expected": "chart: histogram\nvalues: 10 mean: 6.3\nmedian: 6.0\nshape: one peak\nsaved in memory: true",
    "hint": "Use ax.hist(scores, bins=5). Print the mean with round(float(scores.mean()), 2) and the median with float(np.median(scores)).",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*scores = np\.array\(\[4, 5, 5, 6, 6, 6, 7, 7, 8, 9\]\))(?=[^]*ax\.hist\(scores, bins=5\))(?=[^]*ax\.set_title\("Most scores sit near 6"\))(?=[^]*ax\.set_xlabel\("Score \(points\)"\))(?=[^]*ax\.set_ylabel\("Count \(people\)"\))(?=[^]*"chart: histogram")(?=[^]*"values:", len\(scores\), "mean:", round\(float\(scores\.mean\(\)\), 2\))(?=[^]*"median:", float\(np\.median\(scores\)\))(?=[^]*"shape: one peak")(?=[^]*"saved in memory: True")/,
      "message": "Draw the histogram with five bins, save to memory, close the figure, and print the values count, mean, median, shape and save line."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "what bin width changes",
    "ref": {
      "title": "bin width",
      "text": "The same values look smooth with narrow bins and blocky with wide bins. Always check whether the bin width hides or creates a peak.",
      "code": "fig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].hist(values, bins=3)\naxes[1].hist(values, bins=12)",
      "line": "The same values look smooth with narrow bins and blocky with wide bins"
    },
    "lesson": {
      "lead": "Bin width is a choice. Two histograms of the same column can tell different stories if the bins are too wide or too narrow.",
      "steps": [
        "Make values as a NumPy array with a long right tail.",
        "Draw two histograms side by side: three wide bins and twelve narrow bins.",
        "Print the chart type, bin counts, the message about bin width and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nvalues = np.array([12, 13, 14, 14, 15, 15, 16, 17, 18, 19, 20, 22, 24, 26, 29, 33])\nfig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].hist(values, bins=3)\naxes[0].set_title(\"3 wide bins\")\naxes[1].hist(values, bins=12)\naxes[1].set_title(\"12 narrow bins\")\naxes[0].set_xlabel(\"Value (units)\")\naxes[1].set_xlabel(\"Value (units)\")\naxes[0].set_ylabel(\"Count (people)\")\nprint(\"chart: two histograms\")\nprint(\"same values:\", len(values))\nprint(\"wide bins: 3\", \"narrow bins: 12\")\nprint(\"message: bin width changes the shape\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Wide bins hide detail. Narrow bins show more bumps. Pick a width that shows the shape without noise.",
      "output": "chart: two histograms\nsame values: 16\nwide bins: 3 narrow bins: 12\nmessage: bin width changes the shape\nsaved in memory: True"
    },
    "task": "Make {{v:bars}} = {{fn:np.array}}([{{n:5}}, {{n:6}}, {{n:6}}, {{n:7}}, {{n:7}}, {{n:8}}, {{n:8}}, {{n:9}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:18}}, {{n:22}}, {{n:28}}]). Draw two histogram panels with {{v:figsize}}=({{n:6}}, {{n:4}}): {{v:bins}}={{n:4}} title {{s:\"4 wide bins\"}} and {{v:bins}}={{n:14}} title {{s:\"14 narrow bins\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: two histograms\"}}, {{s:\"wide bins: 4\"}}, {{s:\"narrow bins: 14\"}}, {{s:\"message: bin width changes the shape\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: two histograms\\nwide bins: 4 narrow bins: 14\\nmessage: bin width changes the shape\\nsaved in memory: true}}.",
    "expected": "chart: two histograms\nwide bins: 4 narrow bins: 14\nmessage: bin width changes the shape\nsaved in memory: true",
    "hint": "Pass bins=4 to the first histogram and bins=14 to the second.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*bars = np\.array\(\[5, 6, 6, 7, 7, 8, 8, 9, 10, 12, 14, 18, 22, 28\]\))(?=[^]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.hist\(bars, bins=4\))(?=[^]*axes\[0\]\.set_title\("4 wide bins"\))(?=[^]*axes\[1\]\.hist\(bars, bins=14\))(?=[^]*axes\[1\]\.set_title\("14 narrow bins"\))(?=[^]*"chart: two histograms")(?=[^]*"wide bins: 4", "narrow bins: 14")(?=[^]*"message: bin width changes the shape")(?=[^]*"saved in memory: True")/,
      "message": "Draw both histogram panels with bins 4 and 14, save to memory, close the figure, and print the bin-width message and save line."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "box plots show the spread",
    "ref": {
      "title": "box plots",
      "text": "A box plot shows the middle half of the data as a box. The line inside is the median.",
      "code": "q1, med, q3 = np.percentile(values, [25, 50, 75])\niqr = q3 - q1\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot(values)",
      "line": "A box plot shows the middle half of the data as a box"
    },
    "lesson": {
      "lead": "A box plot gives a quick summary of centre and spread: median, middle half and full range.",
      "steps": [
        "Make values as a NumPy array of ten scores.",
        "Draw a box plot with a clear title and y label.",
        "Compute q1, median and q3 with np.percentile, then print the five-number summary and IQR."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nvalues = np.array([12, 14, 15, 16, 18, 19, 21, 22, 26, 31])\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot(values)\nax.set_title(\"Scores spread from 12 to 31\")\nax.set_ylabel(\"Score (points)\")\nq1, med, q3 = np.percentile(values, [25, 50, 75])\niqr = q3 - q1\nprint(\"chart: box plot\")\nprint(\"q1:\", round(float(q1), 2), \"median:\", round(float(med), 2), \"q3:\", round(float(q3), 2))\nprint(\"min:\", int(values.min()), \"max:\", int(values.max()), \"iqr:\", round(float(iqr), 2))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The box holds the middle half of the values. q3 minus q1 is the IQR, a simple measure of spread.",
      "output": "chart: box plot\nq1: 15.25 median: 18.5 q3: 21.75\nmin: 12 max: 31 iqr: 6.5\nsaved in memory: True"
    },
    "task": "Make {{v:slices}} = {{fn:np.array}}([{{n:10}}, {{n:12}}, {{n:13}}, {{n:15}}, {{n:16}}, {{n:18}}, {{n:20}}, {{n:22}}, {{n:24}}, {{n:38}}]). Draw a box plot with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"One high score stretches the box plot\"}} and ylabel {{s:\"Score (points)\"}}. Save to: {{fn:io.BytesIO}}() and close it. Set {{v:q1}}, {{v:med}}, {{v:q3}} = {{fn:np.percentile}}({{v:slices}}, [{{n:25}}, {{n:50}}, {{n:75}}]) and {{v:iqr}} = {{v:q3}} - {{v:q1}}. Print {{s:\"chart: box plot\"}}, {{s:\"q1:\"}}, {{fn:round}}({{fn:float}}({{v:q1}}), {{n:2}}), {{s:\"median:\"}}, {{fn:round}}({{fn:float}}({{v:med}}), {{n:2}}), {{s:\"q3:\"}}, {{fn:round}}({{fn:float}}({{v:q3}}), {{n:2}}), {{s:\"iqr:\"}}, {{fn:round}}({{fn:float}}({{v:iqr}}), {{n:2}}), {{s:\"max:\"}}, {{fn:int}}({{fn:values.max}}()) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: box plot\\nq1: 13.5 median: 17.0 q3: 21.5\\niqr: 8.0 max: 38\\nsaved in memory: true}}.",
    "expected": "chart: box plot\nq1: 13.5 median: 17.0 q3: 21.5\niqr: 8.0 max: 38\nsaved in memory: true",
    "hint": "Use np.percentile(slices, [25, 50, 75]) to get q1, median and q3. IQR is q3 - q1.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*slices = np\.array\(\[10, 12, 13, 15, 16, 18, 20, 22, 24, 38\]\))(?=[^]*ax\.boxplot\(slices\))(?=[^]*ax\.set_title\("One high score stretches the box plot"\))(?=[^]*ax\.set_ylabel\("Score \(points\)"\))(?=[^]*q1, med, q3 = np\.percentile\(slices, \[25, 50, 75\]\))(?=[^]*iqr = q3 - q1)(?=[^]*"chart: box plot")(?=[^]*"q1:", round\(float\(q1\), 2\), "median:", round\(float\(med\), 2\), "q3:", round\(float\(q3\), 2\))(?=[^]*"iqr:", round\(float\(iqr\), 2\), "max:", int\(slices\.max\(\)\))(?=[^]*"saved in memory: True")/,
      "message": "Draw the box plot, save to memory, close the figure, and print q1, median, q3, IQR and max."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "read whiskers and outliers",
    "ref": {
      "title": "whiskers and outliers",
      "text": "Read a box plot from the fences out. The box shows the middle half, the whiskers show the normal range, and dots past the whiskers are outliers.",
      "code": "low = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = values[(values < low) | (values > high)]\ninside = values[(values >= low) & (values <= high)]",
      "line": "Read a box plot from the fences out"
    },
    "lesson": {
      "lead": "Read a box plot from the fences out. The box shows the middle half, the whiskers show the normal range, and dots past the whiskers are outliers.",
      "steps": [
        "Make values with one high value of 40.",
        "Compute q1, q3, IQR and the low and high fences.",
        "Find outliers and the whisker ends, draw the box plot, and print the fences, whiskers and outlier list."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nvalues = np.array([10, 11, 11, 12, 12, 13, 13, 14, 15, 40])\nq1, med, q3 = np.percentile(values, [25, 50, 75])\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = values[(values < low) | (values > high)]\ninside = values[(values >= low) & (values <= high)]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot(values)\nax.set_title(\"One outlier sits past the whisker\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: box plot\")\nprint(\"low fence:\", round(float(low), 2), \"high fence:\", round(float(high), 2))\nprint(\"whiskers:\", int(inside.min()), int(inside.max()))\nprint(\"outliers:\", outliers.tolist())\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "40 sits above the high fence, so the box plot shows it as a dot. The top whisker stops at 15, the largest value inside the fence.",
      "output": "chart: box plot\nlow fence: 7.5 high fence: 17.5\nwhiskers: 10 15\noutliers: [40]\nsaved in memory: True"
    },
    "task": "Make {{v:arcs}} = {{fn:np.array}}([{{n:8}}, {{n:9}}, {{n:10}}, {{n:10}}, {{n:11}}, {{n:12}}, {{n:12}}, {{n:13}}, {{n:14}}, {{n:35}}]). Set {{v:q1}}, {{v:med}}, {{v:q3}} = {{fn:np.percentile}}({{v:arcs}}, [{{n:25}}, {{n:50}}, {{n:75}}]), {{v:iqr}} = {{v:q3}} - {{v:q1}}, {{v:marks}} = {{v:q1}} - {{n:1.5}} * {{v:iqr}} and {{v:bands}} = {{v:q3}} + {{n:1.5}} * {{v:iqr}}. Set {{v:outliers}} = {{v:arcs}}[({{v:arcs}} < {{v:marks}}) | ({{v:arcs}} > {{v:bands}})] and {{v:inside}} = {{v:arcs}}[({{v:arcs}} >= {{v:marks}}) & ({{v:arcs}} <= {{v:bands}})]. Draw a box plot with {{v:figsize}}=({{n:6}}, {{n:4}}) and title {{s:\"One outlier sits past the whisker\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: box plot\"}}, {{s:\"low fence:\"}}, {{fn:round}}({{fn:float}}({{v:marks}}), {{n:2}}), {{s:\"high fence:\"}}, {{fn:round}}({{fn:float}}({{v:bands}}), {{n:2}}), {{s:\"whiskers:\"}}, {{fn:int}}({{fn:inside.min}}()), {{fn:int}}({{fn:inside.max}}()), {{s:\"outliers:\"}}, {{fn:outliers.tolist}}(), {{s:\"count:\"}}, {{fn:len}}({{v:outliers}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: box plot\\nlow fence: 5.88 high fence: 16.88\\nwhiskers: 8 14\\noutliers: [35] count: 1\\nsaved in memory: true}}.",
    "expected": "chart: box plot\nlow fence: 5.88 high fence: 16.88\nwhiskers: 8 14\noutliers: [35] count: 1\nsaved in memory: true",
    "hint": "Use arcs[(arcs < marks) | (arcs > bands)] for outliers and arcs[(arcs >= marks) & (arcs <= bands)] for the whisker ends.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*arcs = np\.array\(\[8, 9, 10, 10, 11, 12, 12, 13, 14, 35\]\))(?=[^]*q1, med, q3 = np\.percentile\(arcs, \[25, 50, 75\]\))(?=[^]*iqr = q3 - q1)(?=[^]*marks = q1 - 1\.5 \* iqr)(?=[^]*bands = q3 \+ 1\.5 \* iqr)(?=[^]*outliers = arcs\[\(arcs < marks\) \| \(arcs > bands\)\])(?=[^]*inside = arcs\[\(arcs >= marks\) & \(arcs <= bands\)\])(?=[^]*ax\.boxplot\(arcs\))(?=[^]*"low fence:", round\(float\(marks\), 2\), "high fence:", round\(float\(bands\), 2\))(?=[^]*"whiskers:", int\(inside\.min\(\)\), int\(inside\.max\(\)\))(?=[^]*"outliers:", outliers\.tolist\(\), "count:", len\(outliers\))(?=[^]*"saved in memory: True")/,
      "message": "Compute the fences and outliers, draw the box plot, save to memory, close it, and print the fences, whiskers, outlier list and count."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "compare groups with box plots",
    "ref": {
      "title": "compare groups",
      "text": "Put two box plots side by side on the same y scale. Compare their medians and their spreads, not just their tops.",
      "code": "fig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot([group_a, group_b])\nax.set_xticks([1, 2])\nax.set_xticklabels([\"A\", \"B\"])",
      "line": "Put two box plots side by side on the same y scale"
    },
    "lesson": {
      "lead": "Side-by-side box plots show whether one group sits higher and whether one group is more spread out.",
      "steps": [
        "Set group_a and group_b as two arrays of six values.",
        "Draw two box plots with the group names listed on the x axis.",
        "Print the medians, the gap and the spread of each group."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ngroup_a = np.array([12, 14, 15, 17, 18, 20])\ngroup_b = np.array([16, 18, 20, 22, 24, 26])\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot([group_a, group_b])\nax.set_xticks([1, 2])\nax.set_xticklabels([\"A\", \"B\"])\nax.set_title(\"Group B sits higher\")\nax.set_ylabel(\"Score (points)\")\nmed_a = float(np.median(group_a))\nmed_b = float(np.median(group_b))\nprint(\"chart: two box plots\")\nprint(\"median A:\", med_a, \"median B:\", med_b)\nprint(\"B higher by:\", med_b - med_a)\nprint(\"spread A:\", int(np.ptp(group_a)), \"spread B:\", int(np.ptp(group_b)))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "np.ptp gives the range, max minus min. Compare medians for level and ranges for spread.",
      "output": "chart: two box plots\nmedian A: 16.0 median B: 21.0\nB higher by: 5.0\nspread A: 8 spread B: 10\nsaved in memory: True"
    },
    "task": "Set {{v:group_a}} = [{{n:10}}, {{n:12}}, {{n:13}}, {{n:15}}, {{n:16}}, {{n:18}}] and {{v:group_b}} = [{{n:14}}, {{n:17}}, {{n:19}}, {{n:21}}, {{n:24}}, {{n:27}}]. Draw two box plots with {{v:figsize}}=({{n:6}}, {{n:4}}), xticks [{{n:1}}, {{n:2}}] labelled {{s:\"A\"}} and {{s:\"B\"}}, title {{s:\"Group B sits higher\"}} and ylabel {{s:\"Score (points)\"}}. Save to: {{fn:io.BytesIO}}() and close. Set {{v:med_a}} = {{fn:float}}({{fn:np.median}}({{v:group_a}})), {{v:med_b}} = {{fn:float}}({{fn:np.median}}({{v:group_b}})). Print {{s:\"chart: two box plots\"}}, {{s:\"median A:\"}}, {{v:med_a}}, {{s:\"median B:\"}}, {{v:med_b}}, {{s:\"B higher by:\"}}, {{v:med_b}} - {{v:med_a}}, {{s:\"spread A:\"}}, {{fn:int}}({{fn:np.ptp}}({{v:group_a}})), {{s:\"spread B:\"}}, {{fn:int}}({{fn:np.ptp}}({{v:group_b}})) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: two box plots\\nmedian a: 14.0 median b: 20.0\\nb higher by: 6.0\\nspread a: 8 spread b: 13\\nsaved in memory: true}}.",
    "expected": "chart: two box plots\nmedian a: 14.0 median b: 20.0\nb higher by: 6.0\nspread a: 8 spread b: 13\nsaved in memory: true",
    "hint": "Use np.median for each group and np.ptp for the range. Set xticks to [1, 2] and xticklabels to A and B.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*group_a = \[10, 12, 13, 15, 16, 18\])(?=[^]*group_b = \[14, 17, 19, 21, 24, 27\])(?=[^]*ax\.boxplot\(\[group_a, group_b\]\))(?=[^]*ax\.set_xticks\(\[1, 2\]\))(?=[^]*ax\.set_xticklabels\(\["A", "B"\]\))(?=[^]*ax\.set_title\("Group B sits higher"\))(?=[^]*ax\.set_ylabel\("Score \(points\)"\))(?=[^]*med_a = float\(np\.median\(group_a\)\))(?=[^]*med_b = float\(np\.median\(group_b\)\))(?=[^]*"chart: two box plots")(?=[^]*"median A:", med_a, "median B:", med_b)(?=[^]*"B higher by:", med_b - med_a)(?=[^]*"spread A:", int\(np\.ptp\(group_a\)\), "spread B:", int\(np\.ptp\(group_b\)\))(?=[^]*"saved in memory: True")/,
      "message": "Draw both box plots with A and B labels, save to memory, close the figure, and print the medians, gap and spreads."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your dots, bins and fences",
    "intro": "No new words. Pick your own numbers, find quartiles and outliers, and draw two charts.",
    "task": "Pick eleven numbers for {{v:dots}} = {{fn:np.array}}([...]), including an optional outlier. Set {{v:q1}}, {{v:med}}, {{v:q3}} = {{fn:np.percentile}}({{v:dots}}, [{{n:25}}, {{n:50}}, {{n:75}}]), {{v:iqr}} = {{v:q3}} - {{v:q1}}, the fences {{n:1.5}} * {{v:iqr}} below Q1 and above Q3, and collect the outliers. Draw a two-panel figure with {{v:figsize}}=({{n:6}}, {{n:4}}): a histogram of {{v:dots}} with {{v:bins}}={{n:5}} on the first axis and a box plot on the second, each with a title. Save to {{fn:io.BytesIO}}() as PNG and close it. Print the value count, median, IQR rounded to two places, outliers and {{s:\"saved in memory: True\"}}, each with a short label.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.percentile\s*\()(?=[\s\S]*\.hist\s*\()(?=[\s\S]*\.boxplot\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Find quartiles with np.percentile, draw a histogram and a box plot, then save the figure to BytesIO."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "your own leading bar",
    "ref": {
      "title": "one message",
      "text": "A chart should make one point easy to see. Write that point as the title, then highlight the mark that proves it.",
      "code": "best = max(sales)\ncolors = [\"#d97706\" if s == best else \"#9ca3af\" for s in sales]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(regions, sales, color=colors)\nax.set_title(\"North led sales with 42\")",
      "line": "A chart should make one point easy to see"
    },
    "lesson": {
      "lead": "A chart with one clear message is easier to read than a chart with no point. Put the message in the title.",
      "steps": [
        "Set four regions and their sales.",
        "Find the best value and colour that bar orange, with the others grey.",
        "Draw the bar chart with a message title and print the message, the highlighted region and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nregions = [\"North\", \"South\", \"East\", \"West\"]\nsales = [42, 28, 31, 25]\nbest = max(sales)\ncolors = [\"#d97706\" if s == best else \"#9ca3af\" for s in sales]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(regions, sales, color=colors)\nax.set_title(\"North led sales with 42\")\nax.set_xlabel(\"Region\")\nax.set_ylabel(\"Sales (units)\")\nprint(\"message: North led sales with 42\")\nprint(\"chart: bar\")\nprint(\"highlighted:\", regions[sales.index(best)])\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The title says the message, not just the column names. The orange bar points to the proof.",
      "output": "message: North led sales with 42\nchart: bar\nhighlighted: North\nsaved in memory: True"
    },
    "task": "Choose your own four labels and four sales numbers. Find your best value with {{fn:max}}, colour that bar {{s:\"#d97706\"}} and the others {{s:\"#9ca3af\"}}. Draw a bar chart with {{fn:plt.subplots}}, add a title and axis labels that state your own message, save the figure to {{fn:io.BytesIO}} as PNG and close it. Print your own message line, the highlighted label and whether the buffer is not empty.",
    "expected": "",
    "hint": "Pick four labels and numbers you like, colour the largest bar differently, then save with fig.savefig(buf, format=\"png\").",
    "require": {
      "re": /(?=[^]*import\s+io)(?=[^]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[^]*\.bar\s*\()(?=[^]*io\.BytesIO\s*\(\s*\))(?=[^]*savefig\s*\()/,
      "message": "Use max() to pick the best bar, .bar() with two colours, then save the figure to io.BytesIO."
    },
    "intro": "Pick your own bars, highlight your best one with colour and save the chart in memory.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "clear titles and axis labels",
    "ref": {
      "title": "titles and labels",
      "text": "The title states the message in one line. The x label names the horizontal quantity.",
      "code": "ax.set_title(\"Revenue rose from 1200 to 1720\")\nax.set_xlabel(\"Month\")\nax.set_ylabel(\"Revenue (USD)\")",
      "line": "The title states the message in one line"
    },
    "lesson": {
      "lead": "A reader should know what the chart says and what both axes measure without guessing.",
      "steps": [
        "Set months and revenue in USD.",
        "Draw a line chart with a title that states the change and labels with units.",
        "Print the title, both labels, the chart type and the save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonth = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\nrevenue = [1200, 1350, 1500, 1720]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(month, revenue, marker=\"o\")\nax.set_title(\"Revenue rose from 1200 to 1720\")\nax.set_xlabel(\"Month\")\nax.set_ylabel(\"Revenue (USD)\")\nprint(\"title says: Revenue rose from 1200 to 1720\")\nprint(\"x label: Month\")\nprint(\"y label: Revenue (USD)\")\nprint(\"chart: line\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Put the unit in the y label. Put the time unit in the x label. Make the title a full sentence about the change.",
      "output": "title says: Revenue rose from 1200 to 1720\nx label: Month\ny label: Revenue (USD)\nchart: line\nsaved in memory: True"
    },
    "task": "Set {{v:week}} = [{{s:\"W1\"}}, {{s:\"W2\"}}, {{s:\"W3\"}}, {{s:\"W4\"}}] and {{v:hours}} = [{{n:6}}, {{n:7}}, {{n:8}}, {{n:10}}]. Draw a line chart with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Study hours rose from 6 to 10\"}}, xlabel {{s:\"Week\"}} and ylabel {{s:\"Study time (hours)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"title says: Study hours rose from 6 to 10\"}}, {{s:\"x label: Week\"}}, {{s:\"y label: Study time (hours)\"}}, {{s:\"chart: line\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:title says: study hours rose from 6 to 10\\nx label: week\\ny label: study time (hours)\\nchart: line\\nsaved in memory: true}}.",
    "expected": "title says: study hours rose from 6 to 10\nx label: week\ny label: study time (hours)\nchart: line\nsaved in memory: true",
    "hint": "Use ax.set_title, ax.set_xlabel and ax.set_ylabel with the exact text from the task.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*week = \["W1", "W2", "W3", "W4"\])(?=[^]*hours = \[6, 7, 8, 10\])(?=[^]*ax\.plot\(week, hours, marker="o"\))(?=[^]*ax\.set_title\("Study hours rose from 6 to 10"\))(?=[^]*ax\.set_xlabel\("Week"\))(?=[^]*ax\.set_ylabel\("Study time \(hours\)"\))(?=[^]*"title says: Study hours rose from 6 to 10")(?=[^]*"x label: Week")(?=[^]*"y label: Study time \(hours\)")(?=[^]*"chart: line")(?=[^]*"saved in memory: True")/,
      "message": "Add the message title and both axis labels, save to memory, close the figure, and print the title, labels and save line."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "units and dates on the axes",
    "ref": {
      "title": "units and dates",
      "text": "Dates on the x axis tell the reader when each point happened. Units on the y axis tell the reader what number is being counted or measured.",
      "code": "ax.set_xticks(range(len(dates)))\nax.set_xticklabels(dates)\nax.set_xlabel(\"Date (week start)\")\nax.set_ylabel(\"Temperature (C)\")",
      "line": "Dates on the x axis tell the reader when each point happened"
    },
    "lesson": {
      "lead": "A number without a date or a unit is hard to trust. Label the axis with the date format and the unit.",
      "steps": [
        "Set dates as ISO strings and temperatures in Celsius.",
        "Draw a line chart and set the x tick labels to the dates.",
        "Print the axis labels, first and last date, peak date and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ndates = [\"2026-01-05\", \"2026-01-12\", \"2026-01-19\", \"2026-01-26\"]\nmy_marks = [4.0, 5.5, 7.0, 6.0]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(range(len(dates)), my_marks, marker=\"o\")\nax.set_xticks(range(len(dates)))\nax.set_xticklabels(dates)\nax.set_title(\"Temperature rose to 7 C on 19 Jan\")\nax.set_xlabel(\"Date (week start)\")\nax.set_ylabel(\"Temperature (C)\")\npeak = max(my_marks)\nprint(\"x label: Date (week start)\")\nprint(\"y label: Temperature (C)\")\nprint(\"first date:\", dates[0], \"last date:\", dates[-1])\nprint(\"peak:\", dates[my_marks.index(peak)], peak)\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "ISO dates like 2026-01-19 sort and read clearly. Keep the unit in brackets on the y label.",
      "output": "x label: Date (week start)\ny label: Temperature (C)\nfirst date: 2026-01-05 last date: 2026-01-26\npeak: 2026-01-19 7.0\nsaved in memory: True"
    },
    "task": "Set {{v:dates}} = [{{s:\"2026-02-02\"}}, {{s:\"2026-02-09\"}}, {{s:\"2026-02-16\"}}, {{s:\"2026-02-23\"}}] and {{v:orders}} = [{{n:12}}, {{n:15}}, {{n:18}}, {{n:17}}]. Draw a line chart with: {{fn:range}}({{fn:len}}({{v:dates}})) on x and {{v:orders}} on {{v:loops}}, {{v:figsize}}=({{n:6}}, {{n:4}}), xticks: {{fn:range}}({{fn:len}}({{v:dates}})) with xticklabels {{v:dates}}, title {{s:\"Orders rose from 12 to 17\"}}, xlabel {{s:\"Date (week start)\"}} and ylabel {{s:\"Orders (count)\"}}. Save to: {{fn:io.BytesIO}}() and close. Set {{v:bends}} = {{fn:max}}({{v:orders}}). Print {{s:\"x label: Date (week start)\"}}, {{s:\"y label: Orders (count)\"}}, {{s:\"first:\"}}, {{v:dates}}[{{n:0}}], {{s:\"last:\"}}, {{v:dates}}[{{n:-1}}], {{s:\"peak:\"}}, {{v:dates}}[{{fn:orders.index}}({{v:bends}})], {{v:bends}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:x label: date (week start)\\ny label: orders (count)\\nfirst: 2026-02-02 last: 2026-02-23\\npeak: 2026-02-16 18\\nsaved in memory: true}}.",
    "expected": "x label: date (week start)\ny label: orders (count)\nfirst: 2026-02-02 last: 2026-02-23\npeak: 2026-02-16 18\nsaved in memory: true",
    "hint": "Plot range(len(dates)) on x, then call set_xticks and set_xticklabels(dates) so each tick shows its date.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*dates = \["2026-02-02", "2026-02-09", "2026-02-16", "2026-02-23"\])(?=[^]*orders = \[12, 15, 18, 17\])(?=[^]*ax\.plot\(range\(len\(dates\)\), orders, marker="o"\))(?=[^]*ax\.set_xticks\(range\(len\(dates\)\)\))(?=[^]*ax\.set_xticklabels\(dates\))(?=[^]*ax\.set_title\("Orders rose from 12 to 17"\))(?=[^]*ax\.set_xlabel\("Date \(week start\)"\))(?=[^]*ax\.set_ylabel\("Orders \(count\)"\))(?=[^]*bends = max\(orders\))(?=[^]*"x label: Date \(week start\)")(?=[^]*"y label: Orders \(count\)")(?=[^]*"first:", dates\[0\], "last:", dates\[-1\])(?=[^]*"peak:", dates\[orders\.index\(bends\)\], bends)(?=[^]*"saved in memory: True")/,
      "message": "Plot by index, set date tick labels, label both axes with dates and units, save to memory, close, and print the peak date."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "honest axes start at zero",
    "ref": {
      "title": "zero baseline",
      "text": "For bars, the length of the bar encodes the value. Start the y axis at zero so a bar twice as tall means twice the value.",
      "code": "ax.bar(plan, sales)\nax.set_ylim(0, 20)\nax.set_ylabel(\"Sales (units)\")",
      "line": "For bars, the length of the bar encodes the value"
    },
    "lesson": {
      "lead": "Bars compare lengths from a common zero line. If the axis starts above zero, the visual difference is no longer honest.",
      "steps": [
        "Set three plans and their sales.",
        "Draw a bar chart and set the y limit from 0 to 20.",
        "Print the chart type, axis start and top, tallest value and that the chart is honest."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nplan = [\"Basic\", \"Plus\", \"Pro\"]\nsales = [12, 15, 18]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(plan, sales)\nax.set_ylim(0, 20)\nax.set_title(\"Sales start at zero\")\nax.set_xlabel(\"Plan\")\nax.set_ylabel(\"Sales (units)\")\nprint(\"chart: bar\")\nprint(\"y start:\", 0, \"y top:\", 20)\nprint(\"tallest:\", max(sales), \"honest: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The bar for 18 reaches 90 percent of the axis top of 20. A bar for 12 reaches 60 percent, so the ratio is true.",
      "output": "chart: bar\ny start: 0 y top: 20\ntallest: 18 honest: True\nsaved in memory: True"
    },
    "task": "Set {{v:plan}} = [{{s:\"Basic\"}}, {{s:\"Plus\"}}, {{s:\"Pro\"}}] and {{v:sales}} = [{{n:20}}, {{n:23}}, {{n:26}}]. Draw a bar chart with {{v:figsize}}=({{n:6}}, {{n:4}}), ylim from {{n:0}} to {{n:30}}, title {{s:\"Plans differ by 6 sales\"}}, xlabel {{s:\"Plan\"}} and ylabel {{s:\"Sales (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: bar\"}}, {{s:\"y start:\"}}, {{n:0}}, {{s:\"y top:\"}}, {{n:30}}, {{s:\"top plan sales:\"}}, {{fn:max}}({{v:sales}}), {{s:\"honest: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: bar\\ny start: 0 y top: 30\\ntop plan sales: 26 honest: true\\nsaved in memory: true}}.",
    "expected": "chart: bar\ny start: 0 y top: 30\ntop plan sales: 26 honest: true\nsaved in memory: true",
    "hint": "Use ax.set_ylim(0, 30). A bar chart must start at zero so lengths keep their meaning.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*plan = \["Basic", "Plus", "Pro"\])(?=[^]*sales = \[20, 23, 26\])(?=[^]*ax\.bar\(plan, sales\))(?=[^]*ax\.set_ylim\(0, 30\))(?=[^]*ax\.set_title\("Plans differ by 6 sales"\))(?=[^]*ax\.set_xlabel\("Plan"\))(?=[^]*ax\.set_ylabel\("Sales \(units\)"\))(?=[^]*"chart: bar")(?=[^]*"y start:", 0, "y top:", 30)(?=[^]*"top plan sales:", max\(sales\), "honest: True")(?=[^]*"saved in memory: True")/,
      "message": "Draw the bar chart with y limit 0 to 30, label the axes, save to memory, close it, and print the axis start, top and honest line."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a cropped axis can lie",
    "ref": {
      "title": "cropped axes",
      "text": "A cropped bar axis starts close to the values. A 2 percent rise can look like a huge leap when the axis starts at 96 instead of 0.",
      "code": "fig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].bar(labels, sales)\naxes[0].set_ylim(0, 120)\naxes[1].bar(labels, sales)\naxes[1].set_ylim(96, 110)",
      "line": "A cropped bar axis starts close to the values"
    },
    "lesson": {
      "lead": "Changing the axis start changes the picture. Show the honest axis and the cropped axis together to see how the same numbers can lie.",
      "steps": [
        "Set two months and sales of 100 and 108.",
        "Draw two bar panels: one from 0 to 120 and one cropped from 96 to 110.",
        "Print the real change, both axis starts and the message about a cropped axis."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nlabels = [\"Jan\", \"Feb\"]\nsales = [100, 108]\nfig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].bar(labels, sales)\naxes[0].set_ylim(0, 120)\naxes[0].set_title(\"Start at zero: small rise\")\naxes[1].bar(labels, sales)\naxes[1].set_ylim(96, 110)\naxes[1].set_title(\"Cropped: looks huge\")\naxes[0].set_ylabel(\"Sales (units)\")\nprint(\"chart: two bar panels\")\nprint(\"real change:\", sales[1] - sales[0])\nprint(\"honest bottom:\", 0, \"cropped bottom:\", 96)\nprint(\"message: cropped axis exaggerates the rise\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The real rise is 8 units, only 8 percent. The cropped panel starts at 96, so the bars look very different.",
      "output": "chart: two bar panels\nreal change: 8\nhonest bottom: 0 cropped bottom: 96\nmessage: cropped axis exaggerates the rise\nsaved in memory: True"
    },
    "task": "Set {{v:labels}} = [{{s:\"Mar\"}}, {{s:\"Apr\"}}] and {{v:sales}} = [{{n:200}}, {{n:212}}]. Draw two bar panels with {{v:figsize}}=({{n:6}}, {{n:4}}): left {{v:axes}}[{{n:0}}] ylim {{n:0}} to {{n:240}} title {{s:\"Start at zero: small rise\"}}; right {{v:axes}}[{{n:1}}] ylim {{n:192}} to {{n:220}} title {{s:\"Cropped: looks huge\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: two bar panels\"}}, {{s:\"real change:\"}}, {{v:sales}}[{{n:1}}] - {{v:sales}}[{{n:0}}], {{s:\"honest bottom:\"}}, {{n:0}}, {{s:\"cropped bottom:\"}}, {{n:192}}, {{s:\"message: cropped axis exaggerates the rise\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: two bar panels\\nreal change: 12\\nhonest bottom: 0 cropped bottom: 192\\nmessage: cropped axis exaggerates the rise\\nsaved in memory: true}}.",
    "expected": "chart: two bar panels\nreal change: 12\nhonest bottom: 0 cropped bottom: 192\nmessage: cropped axis exaggerates the rise\nsaved in memory: true",
    "hint": "Set axes[0] ylim to (0, 240) and axes[1] ylim to (192, 220). Both panels use the same sales values.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*labels = \["Mar", "Apr"\])(?=[^]*sales = \[200, 212\])(?=[^]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.bar\(labels, sales\))(?=[^]*axes\[0\]\.set_ylim\(0, 240\))(?=[^]*axes\[0\]\.set_title\("Start at zero: small rise"\))(?=[^]*axes\[1\]\.bar\(labels, sales\))(?=[^]*axes\[1\]\.set_ylim\(192, 220\))(?=[^]*axes\[1\]\.set_title\("Cropped: looks huge"\))(?=[^]*"chart: two bar panels")(?=[^]*"real change:", sales\[1\] - sales\[0\])(?=[^]*"honest bottom:", 0, "cropped bottom:", 192)(?=[^]*"message: cropped axis exaggerates the rise")(?=[^]*"saved in memory: True")/,
      "message": "Draw both bar panels with their different y limits, save to memory, close the figure, and print the real change, both starts and the cropped-axis message."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your labelled bars and honest axis",
    "intro": "No new words. Pick your own date labels and sales, label every axis and start the y-axis at zero.",
    "task": "Pick four date labels and four sales numbers of your own. Draw a bar chart with {{fn:range}}({{fn:len}}(...)) on the x-axis, a figure size you choose, the date labels as ticks with {{fn:set_xticklabels}}, an xlabel, a ylabel, a title and a y-axis that starts at {{n:0}}. Save the figure to {{fn:io.BytesIO}}() as PNG and close it. Print a line that says what your chart shows, the tick labels and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.bar\s*\()(?=[\s\S]*set_xticks\s*\()(?=[\s\S]*set_xticklabels\s*\()(?=[\s\S]*set_xlabel\s*\()(?=[\s\S]*set_ylabel\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw a bar chart with set_xticks, set_xticklabels, xlabel, ylabel and title, then save it to BytesIO."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "colour needs one meaning",
    "ref": {
      "title": "colour meaning",
      "text": "Use colour to encode one thing, such as the top group or a category. If a colour has no meaning, remove it so the chart stays calm.",
      "code": "my_rings = max(sales)\ncolors = [\"#d97706\" if s == my_rings else \"#9ca3af\" for s in sales]\nax.bar(regions, sales, color=colors)\nax.set_title(\"North is the top region\")",
      "line": "Use colour to encode one thing, such as the top group or a category"
    },
    "lesson": {
      "lead": "Colour is a tool, not decoration. Give each colour one clear meaning and tell the reader what that meaning is.",
      "steps": [
        "Set four regions and their sales.",
        "Colour the top bar orange and the rest grey.",
        "Draw the bar chart and print the colour meaning, highlighted region and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nregions = [\"North\", \"South\", \"East\", \"West\"]\nsales = [42, 28, 31, 25]\nmy_strips = max(sales)\ncolors = [\"#d97706\" if s == my_strips else \"#9ca3af\" for s in sales]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(regions, sales, color=colors)\nax.set_title(\"North is the top region\")\nax.set_xlabel(\"Region\")\nax.set_ylabel(\"Sales (units)\")\nprint(\"colour meaning: orange = top region, grey = the rest\")\nprint(\"highlighted:\", regions[sales.index(my_strips)])\nprint(\"chart: bar\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Orange marks the top region. Grey means the rest. The summary tells the reader that mapping in plain words.",
      "output": "colour meaning: orange = top region, grey = the rest\nhighlighted: North\nchart: bar\nsaved in memory: True"
    },
    "task": "Set {{v:regions}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"D\"}}] and {{v:sales}} = [{{n:14}}, {{n:22}}, {{n:18}}, {{n:9}}]. Set {{v:tides}} = {{fn:max}}({{v:sales}}) and {{v:colors}} = [{{s:\"#d97706\"}} if {{v:gusts}} == {{v:tides}} else {{s:\"#9ca3af\"}} for {{v:gusts}} in {{v:sales}}]. Draw a bar chart with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"B is the top region\"}}, xlabel {{s:\"Region\"}} and ylabel {{s:\"Sales (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"colour meaning: orange = top region, grey = the rest\"}}, {{s:\"highlighted:\"}}, {{v:regions}}[{{fn:sales.index}}({{v:tides}})], {{s:\"top value:\"}}, {{v:tides}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:colour meaning: orange = top region, grey = the rest\\nhighlighted: b\\ntop value: 22\\nsaved in memory: true}}.",
    "expected": "colour meaning: orange = top region, grey = the rest\nhighlighted: b\ntop value: 22\nsaved in memory: true",
    "hint": "Use one colour for the top bar and grey for the rest. Print the meaning so the colour is not a secret.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*regions = \["A", "B", "C", "D"\])(?=[^]*sales = \[14, 22, 18, 9\])(?=[^]*tides = max\(sales\))(?=[^]*colors = \["#d97706" if gusts == tides else "#9ca3af" for gusts in sales\])(?=[^]*ax\.bar\(regions, sales, color=colors\))(?=[^]*ax\.set_title\("B is the top region"\))(?=[^]*ax\.set_xlabel\("Region"\))(?=[^]*ax\.set_ylabel\("Sales \(units\)"\))(?=[^]*"colour meaning: orange = top region, grey = the rest")(?=[^]*"highlighted:", regions\[sales\.index\(tides\)\])(?=[^]*"top value:", tides)(?=[^]*"saved in memory: True")/,
      "message": "Colour only the top bar orange, label the meaning in the output, and save and close the figure."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "never colour alone",
    "ref": {
      "title": "never colour alone",
      "text": "Some readers cannot tell two colours apart. Add a marker shape, a line style and a legend so the lines differ in more than one way.",
      "code": "ax.plot(days, plan_a, color=\"#d97706\", marker=\"o\", linestyle=\"-\", label=\"Plan A\")\nax.plot(days, plan_b, color=\"#2563eb\", marker=\"s\", linestyle=\"--\", label=\"Plan B\")\nax.legend()",
      "line": "Some readers cannot tell two colours apart"
    },
    "lesson": {
      "lead": "Do not let colour carry the whole message. Use colour plus a marker plus a line style, and name every line in a legend.",
      "steps": [
        "Set four days and two plans.",
        "Draw two lines with different colours, markers and line styles, then add a legend.",
        "Print the style keys, the last values, the gap and that colour alone is false."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ndays = [1, 2, 3, 4]\nplan_a = [10, 12, 14, 16]\nplan_b = [8, 9, 12, 13]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(days, plan_a, color=\"#d97706\", marker=\"o\", linestyle=\"-\", label=\"Plan A\")\nax.plot(days, plan_b, color=\"#2563eb\", marker=\"s\", linestyle=\"--\", label=\"Plan B\")\nax.legend()\nax.set_title(\"Plan A stays above Plan B\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Orders (count)\")\nprint(\"chart: two lines\")\nprint(\"style keys: colour, marker and line style\")\nprint(\"labels: Plan A and Plan B\")\nprint(\"last gap:\", plan_a[-1] - plan_b[-1])\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Plan A uses circles and a solid line. Plan B uses squares and a dashed line. The legend names both.",
      "output": "chart: two lines\nstyle keys: colour, marker and line style\nlabels: Plan A and Plan B\nlast gap: 3\nsaved in memory: True"
    },
    "task": "Set {{v:days}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}], {{v:plan_a}} = [{{n:12}}, {{n:15}}, {{n:17}}, {{n:20}}] and {{v:plan_b}} = [{{n:9}}, {{n:11}}, {{n:13}}, {{n:14}}]. Draw two lines with {{v:figsize}}=({{n:6}}, {{n:4}}): Plan A uses color {{s:\"#d97706\"}}, marker {{s:\"o\"}}, linestyle {{s:\"-\"}}, label {{s:\"Plan A\"}}; Plan B uses color {{s:\"#2563eb\"}}, marker {{s:\"s\"}}, linestyle {{s:\"--\"}}, label {{s:\"Plan B\"}}. Add: {{fn:ax.legend}}(), title {{s:\"Plan A stays above Plan B\"}}, xlabel {{s:\"Day\"}} and ylabel {{s:\"Orders (count)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"style keys: colour, marker and line style\"}}, {{s:\"Plan A last:\"}}, {{v:plan_a}}[{{n:-1}}], {{s:\"Plan B last:\"}}, {{v:plan_b}}[{{n:-1}}], {{s:\"gap:\"}}, {{v:plan_a}}[{{n:-1}}] - {{v:plan_b}}[{{n:-1}}], {{s:\"colour alone: False\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:style keys: colour, marker and line style\\nplan a last: 20 plan b last: 14\\ngap: 6 colour alone: false\\nsaved in memory: true}}.",
    "expected": "style keys: colour, marker and line style\nplan a last: 20 plan b last: 14\ngap: 6 colour alone: false\nsaved in memory: true",
    "hint": "Pass marker, linestyle and label to each plot call, then call ax.legend().",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*days = \[1, 2, 3, 4\])(?=[^]*plan_a = \[12, 15, 17, 20\])(?=[^]*plan_b = \[9, 11, 13, 14\])(?=[^]*ax\.plot\(days, plan_a, color="#d97706", marker="o", linestyle="-", label="Plan A"\))(?=[^]*ax\.plot\(days, plan_b, color="#2563eb", marker="s", linestyle="--", label="Plan B"\))(?=[^]*ax\.legend\(\))(?=[^]*ax\.set_title\("Plan A stays above Plan B"\))(?=[^]*ax\.set_xlabel\("Day"\))(?=[^]*ax\.set_ylabel\("Orders \(count\)"\))(?=[^]*"style keys: colour, marker and line style")(?=[^]*"Plan A last:", plan_a\[-1\], "Plan B last:", plan_b\[-1\])(?=[^]*"gap:", plan_a\[-1\] - plan_b\[-1\], "colour alone: False")(?=[^]*"saved in memory: True")/,
      "message": "Give each line a marker, a line style and a label, show the legend, save to memory, close the figure, and print the gap and colour-alone line."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "highlight one bar, grey rest",
    "ref": {
      "title": "highlight a bar",
      "text": "When every bar is bright, none stands out. Colour the one bar that carries the message and make the rest grey.",
      "code": "top_idx = scores.index(max(scores))\ncolors = [\"#d97706\" if i == top_idx else \"#9ca3af\" for i in range(len(teams))]\nax.bar(teams, scores, color=colors)",
      "line": "When every bar is bright, none stands out"
    },
    "lesson": {
      "lead": "A highlight tells the eye where to look first. Keep the grey bars visible for context, but let one bar carry the point.",
      "steps": [
        "Set five teams and their scores.",
        "Find the top index and colour that bar orange, all other bars grey.",
        "Draw the bar chart and print the top team, top score, grey bar count and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nteams = [\"Crimson\", \"Indigo\", \"Gold\", \"Green\", \"Grey\"]\nscores = [18, 25, 21, 16, 19]\ntop_idx = scores.index(max(scores))\ncolors = [\"#d97706\" if i == top_idx else \"#9ca3af\" for i in range(len(teams))]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(teams, scores, color=colors)\nax.set_title(\"Indigo led with 25\")\nax.set_xlabel(\"Team\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: highlighted bar\")\nprint(\"top team:\", teams[top_idx], \"top score:\", scores[top_idx])\nprint(\"grey bars:\", len(teams) - 1)\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Indigo is the only orange bar. The other four stay grey so the top score is easy to find.",
      "output": "chart: highlighted bar\ntop team: Indigo top score: 25\ngrey bars: 4\nsaved in memory: True"
    },
    "task": "Set {{v:products}} = [{{s:\"Pen\"}}, {{s:\"Book\"}}, {{s:\"Bag\"}}, {{s:\"Cup\"}}] and {{v:sales}} = [{{n:30}}, {{n:45}}, {{n:38}}, {{n:22}}]. Set {{v:top_idx}} = {{fn:sales.index}}({{fn:max}}({{v:sales}})) and {{v:colors}} = [{{s:\"#d97706\"}} if {{v:i}} == {{v:top_idx}} else {{s:\"#9ca3af\"}} for {{v:i}} in: {{fn:range}}({{fn:len}}({{v:products}}))]. Draw a bar chart with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Book led with 45\"}}, xlabel {{s:\"Product\"}} and ylabel {{s:\"Sales (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: highlighted bar\"}}, {{s:\"top product:\"}}, {{v:products}}[{{v:top_idx}}], {{s:\"top sales:\"}}, {{v:sales}}[{{v:top_idx}}], {{s:\"grey bars:\"}}, {{fn:len}}({{v:products}}) - {{n:1}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: highlighted bar\\ntop product: book top sales: 45\\ngrey bars: 3\\nsaved in memory: true}}.",
    "expected": "chart: highlighted bar\ntop product: book top sales: 45\ngrey bars: 3\nsaved in memory: true",
    "hint": "Find the top index with sales.index(max(sales)), then use an index check in the colour list.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*products = \["Pen", "Book", "Bag", "Cup"\])(?=[^]*sales = \[30, 45, 38, 22\])(?=[^]*top_idx = sales\.index\(max\(sales\)\))(?=[^]*colors = \["#d97706" if i == top_idx else "#9ca3af" for i in range\(len\(products\)\)\])(?=[^]*ax\.bar\(products, sales, color=colors\))(?=[^]*ax\.set_title\("Book led with 45"\))(?=[^]*ax\.set_xlabel\("Product"\))(?=[^]*ax\.set_ylabel\("Sales \(units\)"\))(?=[^]*"chart: highlighted bar")(?=[^]*"top product:", products\[top_idx\], "top sales:", sales\[top_idx\])(?=[^]*"grey bars:", len\(products\) - 1)(?=[^]*"saved in memory: True")/,
      "message": "Highlight the top product bar and grey the rest, draw the chart, save to memory, close it, and print the top product and grey count."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "small multiples beat a crowd",
    "ref": {
      "title": "small multiples",
      "text": "Small multiples repeat the same chart for each group in a grid. Each panel is simple, and the reader compares panels instead of tracing many lines.",
      "code": "fig, axes = plt.subplots(2, 2, figsize=(6, 4))\nfor ax, (my_turns, my_tides) in zip(axes.flat, panels):\n    ax.bar(months, my_tides)\n    ax.set_title(my_turns)\n    ax.set_ylim(0, 20)",
      "line": "Small multiples repeat the same chart for each group in a grid"
    },
    "lesson": {
      "lead": "One crowded chart with many lines is hard to read. A grid of small multiples gives each group its own panel and the same scale.",
      "steps": [
        "Set months and four regions with sales lists.",
        "Make a 2 by 2 grid of bar panels with one region in each panel and a shared y top of 20.",
        "Print the chart type, panel names, shared y top and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\npanels = [(\"North\", [12, 14, 15, 18]), (\"South\", [9, 11, 13, 12]), (\"East\", [7, 8, 10, 11]), (\"West\", [5, 6, 8, 9])]\nfig, axes = plt.subplots(2, 2, figsize=(6, 4))\nfor ax, (my_loops, my_bends) in zip(axes.flat, panels):\n    ax.bar(months, my_bends)\n    ax.set_title(my_loops)\n    ax.set_ylim(0, 20)\nfig.suptitle(\"Sales by region\")\nprint(\"chart: 2 by 2 small multiples\")\nprint(\"panels:\", \", \".join(my_loops for my_loops, my_bends in panels))\nprint(\"shared y top: 20\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Four panels, one per region. The same y top of 20 lets you compare heights across panels.",
      "output": "chart: 2 by 2 small multiples\npanels: North, South, East, West\nshared y top: 20\nsaved in memory: True"
    },
    "task": "Set {{v:months}} = [{{s:\"Jan\"}}, {{s:\"Feb\"}}, {{s:\"Mar\"}}, {{s:\"Apr\"}}] and {{v:panels}} = [({{s:\"A\"}}, [{{n:5}}, {{n:7}}, {{n:8}}, {{n:10}}]), ({{s:\"B\"}}, [{{n:8}}, {{n:9}}, {{n:12}}, {{n:14}}]), ({{s:\"C\"}}, [{{n:6}}, {{n:8}}, {{n:9}}, {{n:11}}]), ({{s:\"D\"}}, [{{n:4}}, {{n:6}}, {{n:7}}, {{n:9}}])]. Make a {{n:2}} by {{n:2}} figure with {{v:figsize}}=({{n:6}}, {{n:4}}). Loop with: {{fn:zip}}(axes.flat, {{v:panels}}) over each {{v:ax}}, {{v:blooms}} and {{v:buds}}. Draw: {{fn:ax.bar}}({{v:months}}, {{v:buds}}), set the title: {{fn:ax.set_title}}({{v:blooms}}) and set the y limit: {{fn:ax.set_ylim}}({{n:0}}, {{n:25}}). Add a figure title: {{fn:fig.suptitle}}({{s:\"Sales by group\"}}), save it: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: 2 by 2 small multiples\"}}, {{s:\"panels:\"}}, join the names with {{s:\", \"}}.{{fn:join}}({{v:blooms}} for {{v:blooms}}, {{v:buds}} in {{v:panels}}), {{s:\"shared y top: 25\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: 2 by 2 small multiples\\npanels: a, b, c, d\\nshared y top: 25\\nsaved in memory: true}}.",
    "expected": "chart: 2 by 2 small multiples\npanels: a, b, c, d\nshared y top: 25\nsaved in memory: true",
    "hint": "Use plt.subplots(2, 2, figsize=(6, 4)) and loop over zip(axes.flat, panels). Set the same ylim in every loop.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*months = \["Jan", "Feb", "Mar", "Apr"\])(?=[^]*panels = \[\("A", \[5, 7, 8, 10\]\), \("B", \[8, 9, 12, 14\]\), \("C", \[6, 8, 9, 11\]\), \("D", \[4, 6, 7, 9\]\)\])(?=[^]*fig, axes = plt\.subplots\(2, 2, figsize=\(6, 4\)\))(?=[^]*for ax, \(blooms, buds\) in zip\(axes\.flat, panels\):)(?=[^]*    ax\.bar\(months, buds\))(?=[^]*    ax\.set_title\(blooms\))(?=[^]*    ax\.set_ylim\(0, 25\))(?=[^]*fig\.suptitle\("Sales by group"\))(?=[^]*"chart: 2 by 2 small multiples")(?=[^]*"panels:", ", "\.join\(blooms for blooms, buds in panels\))(?=[^]*"shared y top: 25")(?=[^]*"saved in memory: True")/,
      "message": "Draw the 2 by 2 grid with one group per panel, set the same y limit on every panel, save to memory, close the figure, and print the panels and shared scale."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "share one scale across panels",
    "ref": {
      "title": "shared scales",
      "text": "Two panels on different y scales can make a small group look as tall as a big group. Give both panels the same y limit to compare fairly.",
      "code": "fig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].plot([1, 2, 3, 4], a, marker=\"o\")\naxes[0].set_ylim(0, 30)\naxes[1].plot([1, 2, 3, 4], b, marker=\"o\")\naxes[1].set_ylim(0, 30)",
      "line": "Two panels on different y scales can make a small group look as tall as a big group"
    },
    "lesson": {
      "lead": "Sharing one scale across panels lets the reader compare heights directly. Different scales can mislead even when both panels are the same size.",
      "steps": [
        "Set two groups of four values.",
        "Draw two line panels and give both the same y limit from 0 to 30.",
        "Print the shared scale, both ranges and that the comparison is fair."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\na = [10, 12, 14, 16]\nb = [18, 20, 22, 24]\nfig, axes = plt.subplots(1, 2, figsize=(6, 4))\naxes[0].plot([1, 2, 3, 4], a, marker=\"o\")\naxes[0].set_ylim(0, 30)\naxes[0].set_title(\"Group A\")\naxes[1].plot([1, 2, 3, 4], b, marker=\"o\")\naxes[1].set_ylim(0, 30)\naxes[1].set_title(\"Group B\")\nprint(\"chart: two panels\")\nprint(\"shared y scale: 0 to 30\")\nprint(\"A range:\", min(a), max(a), \"B range:\", min(b), max(b))\nprint(\"fair comparison: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Both panels use the same y scale from 0 to 30, so Group B looks higher because it is higher.",
      "output": "chart: two panels\nshared y scale: 0 to 30\nA range: 10 16 B range: 18 24\nfair comparison: True\nsaved in memory: True"
    },
    "task": "Set {{v:a}} = [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}] and {{v:stems}} = [{{n:14}}, {{n:16}}, {{n:18}}, {{n:20}}]. Draw {{v:a}} two-panel figure with {{v:figsize}}=({{n:6}}, {{n:4}}): both panels plot [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}] with {{v:marker}}={{s:\"o\"}}, both: {{fn:set_ylim}}({{n:0}}, {{n:25}}), titles {{s:\"Group A\"}} and {{s:\"Group B\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: two panels\"}}, {{s:\"shared y scale: 0 to 25\"}}, {{s:\"A range:\"}}, {{fn:min}}({{v:a}}), {{fn:max}}({{v:a}}), {{s:\"B range:\"}}, {{fn:min}}({{v:stems}}), {{fn:max}}({{v:stems}}), {{s:\"fair comparison: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: two panels\\nshared y scale: 0 to 25\\na range: 6 12 b range: 14 20\\nfair comparison: true\\nsaved in memory: true}}.",
    "expected": "chart: two panels\nshared y scale: 0 to 25\na range: 6 12 b range: 14 20\nfair comparison: true\nsaved in memory: true",
    "hint": "Call set_ylim(0, 25) on both axes. That one shared scale is what makes the panels comparable.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*a = \[6, 8, 10, 12\])(?=[^]*stems = \[14, 16, 18, 20\])(?=[^]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.plot\(\[1, 2, 3, 4\], a, marker="o"\))(?=[^]*axes\[0\]\.set_ylim\(0, 25\))(?=[^]*axes\[0\]\.set_title\("Group A"\))(?=[^]*axes\[1\]\.plot\(\[1, 2, 3, 4\], stems, marker="o"\))(?=[^]*axes\[1\]\.set_ylim\(0, 25\))(?=[^]*axes\[1\]\.set_title\("Group B"\))(?=[^]*"chart: two panels")(?=[^]*"shared y scale: 0 to 25")(?=[^]*"A range:", min\(a\), max\(a\), "B range:", min\(stems\), max\(stems\))(?=[^]*"fair comparison: True")(?=[^]*"saved in memory: True")/,
      "message": "Set the same y limit on both line panels, save to memory, close the figure, and print the shared scale, both ranges and fair comparison line."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your four-group panel story",
    "intro": "No new words. Pick four groups and their weekly numbers, then compare them in four labelled panels.",
    "task": "Pick four group names and four weeks of numbers for each group. Make a figure with four small panels (one per group) using {{fn:plt.subplots}}, plot each group's numbers over the weeks, give each panel a title with the group name, label the axes of each panel with xlabel {{s:\"Week\"}} and ylabel {{s:\"Sales\"}}, and add a figure title with {{fn:fig.suptitle}}. Save to {{fn:io.BytesIO}}() as PNG and close it. Print the group names, which group has the highest average, and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*subplots\s*\()(?=[\s\S]*\.plot\s*\()(?=[\s\S]*suptitle\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Use plt.subplots for four panels, plot each group, add a suptitle, and save the figure to BytesIO."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "fit a straight line to points",
    "ref": {
      "title": "fitted line",
      "text": "polyfit(x, y, 1) finds the straight line closest to the points. It returns the slope and the intercept.",
      "code": "slope, intercept = np.polyfit(x, y, 1)\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(x, y)\nax.plot(x, slope * x + intercept)",
      "line": "Polyfit(x, y, 1) finds the straight line closest to the points"
    },
    "lesson": {
      "lead": "A fitted line turns a cloud of points into a simple summary: how much y changes when x rises by one.",
      "steps": [
        "Make x and y as float NumPy arrays for five points.",
        "Fit a line with np.polyfit(x, y, 1), then draw the scatter and the fitted line.",
        "Print the chart type, slope, intercept and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nx = np.array([1, 2, 3, 4, 5], dtype=float)\ny = np.array([3, 5, 7, 8, 11], dtype=float)\nslope, intercept = np.polyfit(x, y, 1)\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(x, y)\nax.plot(x, slope * x + intercept)\nax.set_title(\"Hours and score follow a line\")\nax.set_xlabel(\"Study time (hours)\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: scatter with fitted line\")\nprint(\"slope:\", round(float(slope), 2), \"intercept:\", round(float(intercept), 2))\nprint(\"points:\", len(x))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The slope tells how much y changes per one unit of x. The intercept is where the line meets x = 0.",
      "output": "chart: scatter with fitted line\nslope: 1.9 intercept: 1.1\npoints: 5\nsaved in memory: True"
    },
    "task": "Make {{v:petals}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}], {{v:dtype}}=float) and {{v:seeds}} = {{fn:np.array}}([{{n:4}}, {{n:6}}, {{n:9}}, {{n:10}}, {{n:13}}], {{v:dtype}}=float). Set {{v:slope}}, {{v:intercept}} = {{fn:np.polyfit}}({{v:petals}}, {{v:seeds}}, {{n:1}}). Draw a scatter of {{v:petals}} and {{v:seeds}} plus: {{fn:ax.plot}}({{v:petals}}, {{v:slope}} * {{v:petals}} + {{v:intercept}}) with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Practice and score follow a line\"}}, xlabel {{s:\"Practice time (hours)\"}} and ylabel {{s:\"Score (points)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: scatter with fitted line\"}}, {{s:\"slope:\"}}, {{fn:round}}({{fn:float}}({{v:slope}}), {{n:2}}), {{s:\"intercept:\"}}, {{fn:round}}({{fn:float}}({{v:intercept}}), {{n:2}}), {{s:\"fitted line: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: scatter with fitted line\\nslope: 2.2 intercept: 1.8\\nfitted line: true\\nsaved in memory: true}}.",
    "expected": "chart: scatter with fitted line\nslope: 2.2 intercept: 1.8\nfitted line: true\nsaved in memory: true",
    "hint": "Use slope, intercept = np.polyfit(petals, seeds, 1), then plot slope * petals + intercept against petals.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*petals = np\.array\(\[1, 2, 3, 4, 5\], dtype=float\))(?=[^]*seeds = np\.array\(\[4, 6, 9, 10, 13\], dtype=float\))(?=[^]*slope, intercept = np\.polyfit\(petals, seeds, 1\))(?=[^]*ax\.scatter\(petals, seeds\))(?=[^]*ax\.plot\(petals, slope \* petals \+ intercept\))(?=[^]*ax\.set_title\("Practice and score follow a line"\))(?=[^]*ax\.set_xlabel\("Practice time \(hours\)"\))(?=[^]*ax\.set_ylabel\("Score \(points\)"\))(?=[^]*"chart: scatter with fitted line")(?=[^]*"slope:", round\(float\(slope\), 2\), "intercept:", round\(float\(intercept\), 2\))(?=[^]*"fitted line: True")(?=[^]*"saved in memory: True")/,
      "message": "Fit the line with np.polyfit, draw scatter and fitted line, save to memory, close it, and print slope, intercept and fitted-line line."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "read the slope in plain words",
    "ref": {
      "title": "read the slope",
      "text": "A slope of 3 means y rises by 3 when x rises by 1. Say that in plain words and use the line to predict a new value.",
      "code": "slope, intercept = np.polyfit(x, y, 1)\nx_line = np.array([0, 6])\nax.plot(x_line, slope * x_line + intercept)\nprint(\"each extra hour adds\", round(float(slope), 2), \"points\")",
      "line": "A slope of 3 means y rises by 3 when x rises by 1"
    },
    "lesson": {
      "lead": "A number slope becomes useful when you say what it means per unit. Then you can predict a value at a new x.",
      "steps": [
        "Set study hours and scores as float arrays.",
        "Fit the line and draw the scatter with the line extended to 6 hours.",
        "Print the slope, a plain-words sentence and the prediction at 6 hours."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nx = np.array([0, 1, 2, 3, 4], dtype=float)\ny = np.array([20, 23, 26, 29, 32], dtype=float)\nslope, intercept = np.polyfit(x, y, 1)\nx_line = np.array([0, 6])\npred = slope * 6 + intercept\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(x, y)\nax.plot(x_line, slope * x_line + intercept)\nax.set_title(\"Each extra hour adds 3 points\")\nax.set_xlabel(\"Study hours\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: scatter with fitted line\")\nprint(\"slope:\", round(float(slope), 2))\nprint(\"plain words: each extra hour adds\", round(float(slope), 2), \"points\")\nprint(\"prediction at 6 hours:\", round(float(pred), 2))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The slope is 3. So each extra hour adds 3 points, and at 6 hours the line predicts 38 points.",
      "output": "chart: scatter with fitted line\nslope: 3.0\nplain words: each extra hour adds 3.0 points\nprediction at 6 hours: 38.0\nsaved in memory: True"
    },
    "task": "Set {{v:sprouts}} = {{fn:np.array}}([{{n:0}}, {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}], {{v:dtype}}=float) and {{v:berries}} = {{fn:np.array}}([{{n:30}}, {{n:34}}, {{n:38}}, {{n:42}}, {{n:46}}], {{v:dtype}}=float). Set {{v:slope}}, {{v:intercept}} = {{fn:np.polyfit}}({{v:sprouts}}, {{v:berries}}, {{n:1}}), {{v:x_line}} = {{fn:np.array}}([{{n:0}}, {{n:5}}]) and {{v:pred}} = {{v:slope}} * {{n:5}} + {{v:intercept}}. Draw a scatter plus the line, with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Each extra hour adds 4 points\"}}, xlabel {{s:\"Study hours\"}} and ylabel {{s:\"Score (points)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: scatter with fitted line\"}}, {{s:\"slope:\"}}, {{fn:round}}({{fn:float}}({{v:slope}}), {{n:2}}), {{s:\"plain words: each extra hour adds\"}}, {{fn:round}}({{fn:float}}({{v:slope}}), {{n:2}}), {{s:\"points\"}}, {{s:\"prediction at 5 hours:\"}}, {{fn:round}}({{fn:float}}({{v:pred}}), {{n:2}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: scatter with fitted line\\nslope: 4.0\\nplain words: each extra hour adds 4.0 points\\nprediction at 5 hours: 50.0\\nsaved in memory: true}}.",
    "expected": "chart: scatter with fitted line\nslope: 4.0\nplain words: each extra hour adds 4.0 points\nprediction at 5 hours: 50.0\nsaved in memory: true",
    "hint": "Read the slope from np.polyfit, then compute pred = slope * 5 + intercept for the prediction.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*sprouts = np\.array\(\[0, 1, 2, 3, 4\], dtype=float\))(?=[^]*berries = np\.array\(\[30, 34, 38, 42, 46\], dtype=float\))(?=[^]*slope, intercept = np\.polyfit\(sprouts, berries, 1\))(?=[^]*x_line = np\.array\(\[0, 5\]\))(?=[^]*pred = slope \* 5 \+ intercept)(?=[^]*ax\.scatter\(sprouts, berries\))(?=[^]*ax\.plot\(x_line, slope \* x_line \+ intercept\))(?=[^]*ax\.set_title\("Each extra hour adds 4 points"\))(?=[^]*ax\.set_xlabel\("Study hours"\))(?=[^]*ax\.set_ylabel\("Score \(points\)"\))(?=[^]*"slope:", round\(float\(slope\), 2\))(?=[^]*"plain words: each extra hour adds", round\(float\(slope\), 2\), "points")(?=[^]*"prediction at 5 hours:", round\(float\(pred\), 2\))(?=[^]*"saved in memory: True")/,
      "message": "Fit the line, draw the scatter and line, save to memory, close it, and print the slope, plain-words sentence and prediction."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "actual against predicted",
    "ref": {
      "title": "actual vs predicted",
      "text": "Plot the actual value on x and the predicted value on y. The dashed 45 degree line shows perfect predictions.",
      "code": "ax.scatter(actual, predicted)\nax.plot([8, 22], [8, 22], linestyle=\"--\")\nax.set_xlabel(\"Actual value (units)\")\nax.set_ylabel(\"Predicted value (units)\")",
      "line": "Plot the actual value on x and the predicted value on y"
    },
    "lesson": {
      "lead": "Actual against predicted puts every case on one chart. Points above the line are over-predictions; points below are under-predictions.",
      "steps": [
        "Set actual and predicted arrays for six cases.",
        "Draw a scatter of actual against predicted and add the 45 degree reference line.",
        "Print the pair count, mean error, mean absolute error and that points sit near the line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nactual = np.array([10, 12, 15, 14, 18, 20], dtype=float)\npredicted = np.array([11, 12, 14, 15, 17, 21], dtype=float)\nerrors = actual - predicted\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(actual, predicted)\nax.plot([8, 22], [8, 22], linestyle=\"--\")\nax.set_title(\"Predicted values sit near actual values\")\nax.set_xlabel(\"Actual value (units)\")\nax.set_ylabel(\"Predicted value (units)\")\nprint(\"chart: actual against predicted\")\nprint(\"pairs:\", len(actual))\nprint(\"mean error:\", round(float(errors.mean()), 2))\nprint(\"mean absolute error:\", round(float(np.abs(errors).mean()), 2))\nprint(\"near the line: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Points near the dashed line mean the prediction is close to the actual value. Mean absolute error averages the size of the misses.",
      "output": "chart: actual against predicted\npairs: 6\nmean error: -0.17\nmean absolute error: 0.83\nnear the line: True\nsaved in memory: True"
    },
    "task": "Set {{v:actual}} = [{{n:20}}, {{n:24}}, {{n:25}}, {{n:30}}, {{n:33}}, {{n:35}}] and {{v:predicted}} = [{{n:19}}, {{n:25}}, {{n:27}}, {{n:29}}, {{n:32}}, {{n:37}}]. Make them NumPy float arrays, set {{v:errors}} = {{v:actual}} - {{v:predicted}}, draw a scatter with {{v:figsize}}=({{n:6}}, {{n:4}}), add: {{fn:ax.plot}}([{{n:18}}, {{n:38}}], [{{n:18}}, {{n:38}}], {{v:linestyle}}={{s:\"--\"}}), title {{s:\"Actual and predicted sit near the line\"}}, xlabel {{s:\"Actual value (units)\"}} and ylabel {{s:\"Predicted value (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: actual against predicted\"}}, {{s:\"pairs:\"}}, {{fn:len}}({{v:actual}}), {{s:\"mean error:\"}}, {{fn:round}}({{fn:float}}({{fn:errors.mean}}()), {{n:2}}), {{s:\"mean absolute error:\"}}, {{fn:round}}({{fn:float}}({{fn:np.abs}}({{v:errors}}).{{fn:mean}}()), {{n:2}}), {{s:\"worst error:\"}}, {{fn:round}}({{fn:float}}({{fn:np.abs}}({{v:errors}}).{{fn:max}}()), {{n:2}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: actual against predicted\\npairs: 6\\nmean error: -0.33\\nmean absolute error: 1.33\\nworst error: 2.0\\nsaved in memory: true}}.",
    "expected": "chart: actual against predicted\npairs: 6\nmean error: -0.33\nmean absolute error: 1.33\nworst error: 2.0\nsaved in memory: true",
    "hint": "Convert both lists with np.array(..., dtype=float), then compute errors = actual - predicted.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*actual = np\.array\(\[20, 24, 25, 30, 33, 35\], dtype=float\))(?=[^]*predicted = np\.array\(\[19, 25, 27, 29, 32, 37\], dtype=float\))(?=[^]*errors = actual - predicted)(?=[^]*ax\.scatter\(actual, predicted\))(?=[^]*ax\.plot\(\[18, 38\], \[18, 38\], linestyle="--"\))(?=[^]*ax\.set_title\("Actual and predicted sit near the line"\))(?=[^]*ax\.set_xlabel\("Actual value \(units\)"\))(?=[^]*ax\.set_ylabel\("Predicted value \(units\)"\))(?=[^]*"chart: actual against predicted")(?=[^]*"pairs:", len\(actual\))(?=[^]*"mean error:", round\(float\(errors\.mean\(\)\), 2\))(?=[^]*"mean absolute error:", round\(float\(np\.abs\(errors\)\.mean\(\)\), 2\))(?=[^]*"worst error:", round\(float\(np\.abs\(errors\)\.max\(\)\), 2\))(?=[^]*"saved in memory: True")/,
      "message": "Draw actual against predicted with the reference line, save to memory, close the figure, and print the error summaries."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "plot the leftover errors",
    "ref": {
      "title": "residual plots",
      "text": "A residual is actual minus predicted. A residual scatter puts predicted on x and residual on y.",
      "code": "residuals = actual - predicted\nax.scatter(predicted, residuals)\nax.axhline(0, color=\"#9ca3af\", linestyle=\"--\")\nax.set_ylabel(\"Error: actual - predicted (units)\")",
      "line": "A residual is actual minus predicted"
    },
    "lesson": {
      "lead": "The residual plot shows what the model left behind. If the errors scatter around zero with no clear pattern, the model is doing a fair job.",
      "steps": [
        "Set predicted and actual arrays.",
        "Compute residuals = actual - predicted and draw a scatter with a zero line.",
        "Print the residual list, mean error, largest absolute error and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nactual = np.array([11, 11, 15, 15, 19, 21], dtype=float)\npredicted = np.array([10, 12, 14, 16, 18, 20], dtype=float)\nresiduals = actual - predicted\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(predicted, residuals)\nax.axhline(0, color=\"#9ca3af\", linestyle=\"--\")\nax.set_title(\"Errors sit around the zero line\")\nax.set_xlabel(\"Predicted value (units)\")\nax.set_ylabel(\"Error: actual - predicted (units)\")\nprint(\"chart: residual scatter\")\nprint(\"residuals:\", residuals.tolist())\nprint(\"mean error:\", round(float(residuals.mean()), 2))\nprint(\"largest absolute error:\", round(float(np.abs(residuals).max()), 2))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Residuals above zero mean the actual value was higher than predicted. Below zero means it was lower.",
      "output": "chart: residual scatter\nresiduals: [1.0, -1.0, 1.0, -1.0, 1.0, 1.0]\nmean error: 0.33\nlargest absolute error: 1.0\nsaved in memory: True"
    },
    "task": "Set {{v:predicted}} = [{{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}] and {{v:actual}} = [{{n:9}}, {{n:9}}, {{n:13}}, {{n:13}}, {{n:17}}]; make them float NumPy arrays and set {{v:residuals}} = {{v:actual}} - {{v:predicted}}. Draw a scatter of {{v:predicted}} against {{v:residuals}} with {{v:figsize}}=({{n:6}}, {{n:4}}), add: {{fn:ax.axhline}}({{n:0}}, {{v:color}}={{s:\"#9ca3af\"}}, {{v:linestyle}}={{s:\"--\"}}), title {{s:\"Errors sit around the zero line\"}}, xlabel {{s:\"Predicted value (units)\"}} and ylabel {{s:\"Error: actual - predicted (units)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: residual scatter\"}}, {{s:\"residuals:\"}}, {{fn:residuals.tolist}}(), {{s:\"mean error:\"}}, {{fn:round}}({{fn:float}}({{fn:residuals.mean}}()), {{n:2}}), {{s:\"largest absolute error:\"}}, {{fn:round}}({{fn:float}}({{fn:np.abs}}({{v:residuals}}).{{fn:max}}()), {{n:2}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: residual scatter\\nresiduals: [1.0, -1.0, 1.0, -1.0, 1.0]\\nmean error: 0.2\\nlargest absolute error: 1.0\\nsaved in memory: true}}.",
    "expected": "chart: residual scatter\nresiduals: [1.0, -1.0, 1.0, -1.0, 1.0]\nmean error: 0.2\nlargest absolute error: 1.0\nsaved in memory: true",
    "hint": "Use residuals = actual - predicted. Plot predicted on x and residuals on y, with axhline at zero.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*predicted = np\.array\(\[8, 10, 12, 14, 16\], dtype=float\))(?=[^]*actual = np\.array\(\[9, 9, 13, 13, 17\], dtype=float\))(?=[^]*residuals = actual - predicted)(?=[^]*ax\.scatter\(predicted, residuals\))(?=[^]*ax\.axhline\(0, color="#9ca3af", linestyle="--"\))(?=[^]*ax\.set_title\("Errors sit around the zero line"\))(?=[^]*ax\.set_xlabel\("Predicted value \(units\)"\))(?=[^]*ax\.set_ylabel\("Error: actual - predicted \(units\)"\))(?=[^]*"chart: residual scatter")(?=[^]*"residuals:", residuals\.tolist\(\))(?=[^]*"mean error:", round\(float\(residuals\.mean\(\)\), 2\))(?=[^]*"largest absolute error:", round\(float\(np\.abs\(residuals\)\.max\(\)\), 2\))(?=[^]*"saved in memory: True")/,
      "message": "Plot predicted against residuals with a zero line, save to memory, close the figure, and print the residuals and error summaries."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "residuals under the scatter",
    "ref": {
      "title": "stacked residual plot",
      "text": "Put the scatter and fitted line on top, and the residual plot underneath. The two panels share the same x alignment, so you can match a point to its error.",
      "code": "fig, axes = plt.subplots(2, 1, figsize=(6, 4))\naxes[0].scatter(x, y)\naxes[0].plot(x, pred)\naxes[1].scatter(pred, resid)\naxes[1].axhline(0, color=\"#9ca3af\", linestyle=\"--\")",
      "line": "Put the scatter and fitted line on top, and the residual plot underneath"
    },
    "lesson": {
      "lead": "A stacked figure pairs the main relationship with its errors. The top panel shows the fit, and the bottom panel shows what is left over.",
      "steps": [
        "Set x and y for six points and fit a line with np.polyfit.",
        "Compute pred and resid, then draw two stacked panels: scatter with line, and residual scatter with zero line.",
        "Print the chart type, slope, mean residual, panel count and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ny = np.array([5, 7, 8, 11, 12, 15], dtype=float)\nslope, intercept = np.polyfit(x, y, 1)\npred = slope * x + intercept\nresid = y - pred\nfig, axes = plt.subplots(2, 1, figsize=(6, 4))\naxes[0].scatter(x, y)\naxes[0].plot(x, pred)\naxes[0].set_title(\"Actual points and fitted line\")\naxes[0].set_ylabel(\"Score (points)\")\naxes[1].scatter(pred, resid)\naxes[1].axhline(0, color=\"#9ca3af\", linestyle=\"--\")\naxes[1].set_title(\"Residuals under the scatter\")\naxes[1].set_xlabel(\"Predicted value (units)\")\naxes[1].set_ylabel(\"Error (units)\")\nprint(\"chart: scatter and residuals stacked\")\nprint(\"slope:\", round(float(slope), 2))\nprint(\"mean residual:\", round(float(resid.mean()), 2))\nprint(\"stacked panels: 2\", \"line-up: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The top panel shows the trend. The bottom panel shows each point's distance from the line, centred around zero.",
      "output": "chart: scatter and residuals stacked\nslope: 1.94\nmean residual: -0.0\nstacked panels: 2 line-up: True\nsaved in memory: True"
    },
    "task": "Set {{v:grapes}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}], {{v:dtype}}=float) and {{v:olives}} = {{fn:np.array}}([{{n:4}}, {{n:6}}, {{n:9}}, {{n:10}}, {{n:13}}, {{n:14}}], {{v:dtype}}=float). Set {{v:slope}}, {{v:intercept}} = {{fn:np.polyfit}}({{v:grapes}}, {{v:olives}}, {{n:1}}), {{v:pred}} = {{v:slope}} * {{v:grapes}} + {{v:intercept}} and {{v:resid}} = {{v:olives}} - {{v:pred}}. Draw two stacked panels with {{v:figsize}}=({{n:6}}, {{n:4}}): top scatter and line title {{s:\"Actual points and fitted line\"}}; bottom scatter of {{v:pred}} and {{v:resid}} with: {{fn:axhline}}({{n:0}}, {{v:color}}={{s:\"#9ca3af\"}}, {{v:linestyle}}={{s:\"--\"}}) and title {{s:\"Residuals under the scatter\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: scatter and residuals stacked\"}}, {{s:\"slope:\"}}, {{fn:round}}({{fn:float}}({{v:slope}}), {{n:2}}), {{s:\"mean residual:\"}}, {{fn:round}}({{fn:float}}({{fn:resid.mean}}()), {{n:2}}), {{s:\"largest absolute residual:\"}}, {{fn:round}}({{fn:float}}({{fn:np.abs}}({{v:resid}}).{{fn:max}}()), {{n:2}}), {{s:\"stacked panels: 2\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: scatter and residuals stacked\\nslope: 2.06\\nmean residual: -0.0\\nlargest absolute residual: 0.7\\nstacked panels: 2\\nsaved in memory: true}}.",
    "expected": "chart: scatter and residuals stacked\nslope: 2.06\nmean residual: -0.0\nlargest absolute residual: 0.7\nstacked panels: 2\nsaved in memory: true",
    "hint": "Use plt.subplots(2, 1, figsize=(6, 4)). The first axes holds scatter and line; the second holds residuals with axhline at zero.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*grapes = np\.array\(\[1, 2, 3, 4, 5, 6\], dtype=float\))(?=[^]*olives = np\.array\(\[4, 6, 9, 10, 13, 14\], dtype=float\))(?=[^]*slope, intercept = np\.polyfit\(grapes, olives, 1\))(?=[^]*pred = slope \* grapes \+ intercept)(?=[^]*resid = olives - pred)(?=[^]*fig, axes = plt\.subplots\(2, 1, figsize=\(6, 4\)\))(?=[^]*axes\[0\]\.scatter\(grapes, olives\))(?=[^]*axes\[0\]\.plot\(grapes, pred\))(?=[^]*axes\[0\]\.set_title\("Actual points and fitted line"\))(?=[^]*axes\[1\]\.scatter\(pred, resid\))(?=[^]*axes\[1\]\.axhline\(0, color="#9ca3af", linestyle="--"\))(?=[^]*axes\[1\]\.set_title\("Residuals under the scatter"\))(?=[^]*"chart: scatter and residuals stacked")(?=[^]*"slope:", round\(float\(slope\), 2\))(?=[^]*"mean residual:", round\(float\(resid\.mean\(\)\), 2\))(?=[^]*"largest absolute residual:", round\(float\(np\.abs\(resid\)\.max\(\)\), 2\))(?=[^]*"stacked panels: 2")(?=[^]*"saved in memory: True")/,
      "message": "Draw the two stacked panels with the line and residual zero line, save to memory, close the figure, and print the slope, residuals summary and panel count."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your line fit and error panel",
    "intro": "No new words. Fit a line to your own six pairs and show the fit and the errors side by side.",
    "task": "Pick six x values and six y values that rise roughly in a line. Fit {{v:slope}}, {{v:intercept}} with {{fn:np.polyfit}} of {{v:x}} and {{v:y}}, degree {{n:1}}. Set {{v:pred}} = {{v:slope}} * {{v:x}} + {{v:intercept}} and the errors to {{v:y}} - {{v:pred}}. Make a two-panel figure with a figure size you choose: plot the points and the fitted line on the first panel with a title and legend, and plot the errors on the second panel with a title. Save to {{fn:io.BytesIO}}() as PNG and close it. Print the slope and intercept rounded to two places, the mean absolute error rounded to two places and {{s:\"saved in memory: True\"}}, with short labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*polyfit\s*\()(?=[\s\S]*subplots\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Fit a line with np.polyfit, draw the fit and errors in two panels, and save the figure to BytesIO."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "sort bars before you compare",
    "ref": {
      "title": "sorted bars",
      "text": "Sort bars by value before you draw them. A sorted chart lets the reader see the order at a glance, especially with horizontal bars.",
      "code": "order = sorted(range(len(stores)), key=lambda i: sales[i])\nsorted_names = [stores[i] for i in order]\nsorted_sales = [sales[i] for i in order]\nax.barh(sorted_names, sorted_sales)",
      "line": "Sort bars by value before you draw them"
    },
    "lesson": {
      "lead": "When the question is about rank, sort the bars. The eye follows the order and finds the top and bottom quickly.",
      "steps": [
        "Set five regions and their sales in mixed order.",
        "Sort the indices by sales from low to high and draw a horizontal bar chart.",
        "Print the chart type, sorted order, lowest and highest items and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nregions = [\"South\", \"North\", \"East\", \"West\", \"Centre\"]\nsales = [28, 42, 31, 25, 22]\norder = sorted(range(len(regions)), key=lambda i: sales[i])\nsorted_names = [regions[i] for i in order]\nsorted_sales = [sales[i] for i in order]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.barh(sorted_names, sorted_sales)\nax.set_title(\"Sales from low to high\")\nax.set_xlabel(\"Sales (units)\")\nax.set_ylabel(\"Region\")\nprint(\"chart: sorted horizontal bar\")\nprint(\"order:\", \", \".join(sorted_names))\nprint(\"lowest:\", sorted_names[0], sorted_sales[0])\nprint(\"highest:\", sorted_names[-1], sorted_sales[-1])\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "A horizontal bar chart gives long category names room. Sorting low to high puts the highest bar at the top.",
      "output": "chart: sorted horizontal bar\norder: Centre, West, South, East, North\nlowest: Centre 22\nhighest: North 42\nsaved in memory: True"
    },
    "task": "Set {{v:stores}} = [{{s:\"East\"}}, {{s:\"North\"}}, {{s:\"West\"}}, {{s:\"South\"}}] and {{v:sales}} = [{{n:27}}, {{n:42}}, {{n:35}}, {{n:18}}]. Set {{v:order}} = {{fn:sorted}}({{fn:range}}({{fn:len}}({{v:stores}})), {{v:figs}}=lambda {{v:i}}: {{v:sales}}[{{v:i}}]), {{v:sorted_names}} = [{{v:stores}}[{{v:i}}] for {{v:i}} in {{v:order}}] and {{v:sorted_sales}} = [{{v:sales}}[{{v:i}}] for {{v:i}} in {{v:order}}]. Draw: {{fn:ax.barh}}({{v:sorted_names}}, {{v:sorted_sales}}) with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"Sales from low to high\"}}, xlabel {{s:\"Sales (units)\"}} and ylabel {{s:\"Store\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: sorted horizontal bar\"}}, {{s:\"order:\"}}, {{s:\", \"}}.{{fn:join}}({{v:sorted_names}}), {{s:\"highest:\"}}, {{v:sorted_names}}[{{n:-1}}], {{v:sorted_sales}}[{{n:-1}}] and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: sorted horizontal bar\\norder: south, east, west, north\\nhighest: north 42\\nsaved in memory: true}}.",
    "expected": "chart: sorted horizontal bar\norder: south, east, west, north\nhighest: north 42\nsaved in memory: true",
    "hint": "Use sorted(range(len(stores)), figs=lambda i: sales[i]) with no reverse, then draw ax.barh with the sorted names and values.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*stores = \["East", "North", "West", "South"\])(?=[^]*sales = \[27, 42, 35, 18\])(?=[^]*order = sorted\(range\(len\(stores\)\), figs=lambda i: sales\[i\]\))(?=[^]*sorted_names = \[stores\[i\] for i in order\])(?=[^]*sorted_sales = \[sales\[i\] for i in order\])(?=[^]*ax\.barh\(sorted_names, sorted_sales\))(?=[^]*ax\.set_title\("Sales from low to high"\))(?=[^]*ax\.set_xlabel\("Sales \(units\)"\))(?=[^]*ax\.set_ylabel\("Store"\))(?=[^]*"chart: sorted horizontal bar")(?=[^]*"order:", ", "\.join\(sorted_names\))(?=[^]*"highest:", sorted_names\[-1\], sorted_sales\[-1\])(?=[^]*"saved in memory: True")/,
      "message": "Sort the stores by sales and draw a horizontal bar chart, save to memory, close it, and print the order and highest item."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "show the count behind bars",
    "ref": {
      "title": "counts on bars",
      "text": "A bar average can hide a tiny group. Put the sample count on or above each bar so the reader sees how many people or items stand behind it.",
      "code": "bars = ax.bar(plans, avg)\nfor bar, n in zip(bars, counts):\n    ax.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 0.4, \"n=\" + str(n), ha=\"center\")",
      "line": "A bar average can hide a tiny group"
    },
    "lesson": {
      "lead": "An average from 5 people is less certain than an average from 25. Show the count so the reader can judge the evidence.",
      "steps": [
        "Set three plans, average scores and sample counts.",
        "Draw a bar chart and add an n= label above every bar.",
        "Print the chart type, counts, largest sample and top average."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nplans = [\"Basic\", \"Plus\", \"Pro\"]\navg = [12.0, 15.5, 18.0]\ncounts = [4, 12, 5]\nfig, ax = plt.subplots(figsize=(6, 4))\nbars = ax.bar(plans, avg)\nfor bar, n in zip(bars, counts):\n    ax.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 0.4, \"n=\" + str(n), ha=\"center\")\nax.set_ylim(0, 24)\nax.set_title(\"Pro scores highest, but on 5 people\")\nax.set_xlabel(\"Plan\")\nax.set_ylabel(\"Average score (points)\")\nprint(\"chart: bar with counts\")\nprint(\"counts:\", counts, \"largest sample:\", plans[counts.index(max(counts))], max(counts))\nprint(\"top average:\", max(avg))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The small label n=5 above Pro warns the reader that the top bar rests on only five people.",
      "output": "chart: bar with counts\ncounts: [4, 12, 5] largest sample: Plus 12\ntop average: 18.0\nsaved in memory: True"
    },
    "task": "Set {{v:product}} = [{{s:\"Tea\"}}, {{s:\"Coffee\"}}, {{s:\"Cake\"}}], {{v:avg}} = [{{n:4.2}}, {{n:5.1}}, {{n:6.0}}] and {{v:plums}} = [{{n:25}}, {{n:18}}, {{n:7}}]. Draw {{v:bars}} = {{fn:ax.bar}}({{v:product}}, {{v:avg}}) with {{v:figsize}}=({{n:6}}, {{n:4}}), then for each bar and {{v:pears}} in: {{fn:zip}}({{v:bars}}, {{v:plums}}) add {{v:ax.text}} at: {{fn:bar.get_x}}() + {{fn:bar.get_width}}() / {{n:2}} and: {{fn:bar.get_height}}() + {{n:0.3}} with {{s:\"n=\"}} + {{fn:str}}({{v:pears}}), {{v:ha}}={{s:\"center\"}}. Set ylim {{n:0}} to {{n:8}}, title {{s:\"Cake scores highest, but on 7 people\"}}, xlabel {{s:\"Product\"}} and ylabel {{s:\"Average rating (points)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: bar with counts\"}}, {{s:\"counts:\"}}, {{v:plums}}, {{s:\"largest sample:\"}}, {{v:product}}[{{fn:counts.index}}({{fn:max}}({{v:plums}}))], {{fn:max}}({{v:plums}}), {{s:\"top average:\"}}, {{fn:max}}({{v:avg}}) and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: bar with counts\\ncounts: [25, 18, 7] largest sample: tea 25\\ntop average: 6.0\\nsaved in memory: true}}.",
    "expected": "chart: bar with counts\ncounts: [25, 18, 7] largest sample: tea 25\ntop average: 6.0\nsaved in memory: true",
    "hint": "Save the bars from ax.bar in bars, then loop over zip(bars, plums) and call ax.text with ha=\"center\".",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*product = \["Tea", "Coffee", "Cake"\])(?=[^]*avg = \[4\.2, 5\.1, 6\.0\])(?=[^]*plums = \[25, 18, 7\])(?=[^]*bars = ax\.bar\(product, avg\))(?=[^]*for bar, pears in zip\(bars, plums\):)(?=[^]*    ax\.text\(bar\.get_x\(\) \+ bar\.get_width\(\) \/ 2, bar\.get_height\(\) \+ 0\.3, "n=" \+ str\(pears\), ha="center"\))(?=[^]*ax\.set_ylim\(0, 8\))(?=[^]*ax\.set_title\("Cake scores highest, but on 7 people"\))(?=[^]*ax\.set_xlabel\("Product"\))(?=[^]*ax\.set_ylabel\("Average rating \(points\)"\))(?=[^]*"chart: bar with counts")(?=[^]*"counts:", plums, "largest sample:", product\[plums\.index\(max\(plums\)\)\], max\(plums\))(?=[^]*"top average:", max\(avg\))(?=[^]*"saved in memory: True")/,
      "message": "Add an pears= label above each bar with ax.text, set the y limit, save to memory, close the figure, and print the counts and top average."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "add a legend that names lines",
    "ref": {
      "title": "legends",
      "text": "When a chart has two or more lines, add a legend. legend() shows the names.",
      "code": "ax.plot(weeks, basic, marker=\"o\", label=\"Basic\")\nax.plot(weeks, plus, marker=\"s\", label=\"Plus\")\nax.legend()",
      "line": "When a chart has two or more lines, add a legend"
    },
    "lesson": {
      "lead": "A legend turns coloured lines into named groups. Without it, the reader has to guess what each line means.",
      "steps": [
        "Set four weeks and two groups of active users.",
        "Draw both lines with markers and labels, then call ax.legend().",
        "Print the chart type, series names, last values, gap and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nweeks = [1, 2, 3, 4]\nbasic = [10, 12, 13, 15]\nplus = [14, 17, 19, 22]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(weeks, basic, marker=\"o\", label=\"Basic\")\nax.plot(weeks, plus, marker=\"s\", label=\"Plus\")\nax.legend()\nax.set_title(\"Plus stays above Basic\")\nax.set_xlabel(\"Week\")\nax.set_ylabel(\"Active users (people)\")\nprint(\"chart: two lines with legend\")\nprint(\"series: Basic, Plus\")\nprint(\"last Basic:\", basic[-1], \"last Plus:\", plus[-1], \"gap:\", plus[-1] - basic[-1])\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The legend names the two lines. The marker shapes also help a reader who cannot separate the colours.",
      "output": "chart: two lines with legend\nseries: Basic, Plus\nlast Basic: 15 last Plus: 22 gap: 7\nsaved in memory: True"
    },
    "task": "Set {{v:weeks}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}], {{v:free}} = [{{n:8}}, {{n:10}}, {{n:11}}, {{n:12}}] and {{v:paid}} = [{{n:12}}, {{n:15}}, {{n:17}}, {{n:20}}]. Draw a line for {{v:free}} with {{v:marker}}={{s:\"o\"}}, {{v:label}}={{s:\"Free\"}} and a line for {{v:paid}} with {{v:marker}}={{s:\"s\"}}, {{v:label}}={{s:\"Paid\"}}, both on {{v:figsize}}=({{n:6}}, {{n:4}}). Add: {{fn:ax.legend}}(), title {{s:\"Paid stays above Free\"}}, xlabel {{s:\"Week\"}} and ylabel {{s:\"Active users (people)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: two lines with legend\"}}, {{s:\"series: Free, Paid\"}}, {{s:\"last gap:\"}}, {{v:paid}}[{{n:-1}}] - {{v:free}}[{{n:-1}}] and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: two lines with legend\\nseries: free, paid\\nlast gap: 8\\nsaved in memory: true}}.",
    "expected": "chart: two lines with legend\nseries: free, paid\nlast gap: 8\nsaved in memory: true",
    "hint": "Pass label=\"Free\" and label=\"Paid\" to the plot calls, then call ax.legend().",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*weeks = \[1, 2, 3, 4\])(?=[^]*free = \[8, 10, 11, 12\])(?=[^]*paid = \[12, 15, 17, 20\])(?=[^]*ax\.plot\(weeks, free, marker="o", label="Free"\))(?=[^]*ax\.plot\(weeks, paid, marker="s", label="Paid"\))(?=[^]*ax\.legend\(\))(?=[^]*ax\.set_title\("Paid stays above Free"\))(?=[^]*ax\.set_xlabel\("Week"\))(?=[^]*ax\.set_ylabel\("Active users \(people\)"\))(?=[^]*"chart: two lines with legend")(?=[^]*"series: Free, Paid")(?=[^]*"last gap:", paid\[-1\] - free\[-1\])(?=[^]*"saved in memory: True")/,
      "message": "Label each line, call ax.legend, save to memory, close the figure, and print the series names and last gap."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "mark one point with a note",
    "ref": {
      "title": "annotate a point",
      "text": "annotate to point at one key value. The arrow connects a short note to the exact xy position.",
      "code": "ax.annotate(\"peak: 35\", xy=(peak_idx, peak), xytext=(peak_idx - 0.6, peak + 3), arrowprops=dict(arrowstyle=\"->\"))",
      "line": "Annotate to point at one key value"
    },
    "lesson": {
      "lead": "A short note on the chart tells the reader what to notice. Point to one key value, not every point.",
      "steps": [
        "Set five days and visits with a peak on Friday.",
        "Draw a line chart and annotate the peak with an arrow and a short note.",
        "Print the chart type, peak day, peak value and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ndays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"]\nvisits = [20, 24, 31, 28, 35]\npeak = max(visits)\npeak_idx = visits.index(peak)\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(days, visits, marker=\"o\")\nax.annotate(\"peak: \" + str(peak), xy=(peak_idx, peak), xytext=(peak_idx - 0.6, peak + 3), arrowprops=dict(arrowstyle=\"->\"))\nax.set_ylim(0, 45)\nax.set_title(\"Friday peaked at 35 visits\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Visits (people)\")\nprint(\"chart: line with one annotation\")\nprint(\"peak day:\", days[peak_idx], \"peak visits:\", peak)\nprint(\"note points to peak: True\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The arrow points to Friday, the highest point. The y limit leaves room for the note above the line.",
      "output": "chart: line with one annotation\npeak day: Fri peak visits: 35\nnote points to peak: True\nsaved in memory: True"
    },
    "task": "Set {{v:days}} = [{{s:\"Mon\"}}, {{s:\"Tue\"}}, {{s:\"Wed\"}}, {{s:\"Thu\"}}, {{s:\"Fri\"}}] and {{v:visits}} = [{{n:12}}, {{n:15}}, {{n:22}}, {{n:19}}, {{n:17}}]. Set {{v:peak}} = {{fn:max}}({{v:visits}}) and {{v:peak_idx}} = {{fn:visits.index}}({{v:peak}}). Draw a line chart with {{v:marker}}={{s:\"o\"}} and {{v:figsize}}=({{n:6}}, {{n:4}}). Add: {{fn:ax.annotate}}({{s:\"peak: \"}} + {{fn:str}}({{v:peak}}), {{v:xy}}=({{v:peak_idx}}, {{v:peak}}), {{v:xytext}}=({{v:peak_idx}} - {{n:0.8}}, {{v:peak}} + {{n:5}}), {{v:arrowprops}}={{fn:dict}}({{v:arrowstyle}}={{s:\"->\"}})). Set ylim {{n:0}} to {{n:30}}, title {{s:\"Wednesday peaked at 22 visits\"}}, xlabel {{s:\"Day\"}} and ylabel {{s:\"Visits (people)\"}}. Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"chart: line with one annotation\"}}, {{s:\"peak day:\"}}, {{v:days}}[{{v:peak_idx}}], {{s:\"peak visits:\"}}, {{v:peak}}, {{s:\"note points to peak: True\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:chart: line with one annotation\\npeak day: wed peak visits: 22\\nnote points to peak: true\\nsaved in memory: true}}.",
    "expected": "chart: line with one annotation\npeak day: wed peak visits: 22\nnote points to peak: true\nsaved in memory: true",
    "hint": "Find peak = max(visits) and peak_idx = visits.index(peak), then pass xy=(peak_idx, peak) to ax.annotate.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*days = \["Mon", "Tue", "Wed", "Thu", "Fri"\])(?=[^]*visits = \[12, 15, 22, 19, 17\])(?=[^]*peak = max\(visits\))(?=[^]*peak_idx = visits\.index\(peak\))(?=[^]*ax\.plot\(days, visits, marker="o"\))(?=[^]*ax\.annotate\("peak: " \+ str\(peak\), xy=\(peak_idx, peak\), xytext=\(peak_idx - 0\.8, peak \+ 5\), arrowprops=dict\(arrowstyle="->"\)\))(?=[^]*ax\.set_ylim\(0, 30\))(?=[^]*ax\.set_title\("Wednesday peaked at 22 visits"\))(?=[^]*ax\.set_xlabel\("Day"\))(?=[^]*ax\.set_ylabel\("Visits \(people\)"\))(?=[^]*"chart: line with one annotation")(?=[^]*"peak day:", days\[peak_idx\], "peak visits:", peak)(?=[^]*"note points to peak: True")(?=[^]*"saved in memory: True")/,
      "message": "Annotate the peak point with an arrow, label the chart, save to memory, close it, and print the peak day and value."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "check the chart before sharing",
    "ref": {
      "title": "chart checklist",
      "text": "Before sharing a chart, check six things: question, clear title, axis labels, units, zero baseline and colour meaning. Fix what is missing.",
      "code": "checks = [\"question stated\", \"clear title\", \"axis labels\", \"units on y\", \"zero baseline\", \"colour explained\"]\nprint(\"checklist complete: True\", \"checks:\", len(checks))",
      "line": "Before sharing a chart, check six things: question, clear title, axis labels, units, zero…"
    },
    "lesson": {
      "lead": "A quick checklist catches the common faults: a missing unit, a cut axis, a title that says nothing, or colour with no meaning.",
      "steps": [
        "Set four regions and sales with a top region.",
        "Draw a clean bar chart with title, axis labels, zero baseline, highlight colour and an arrow note.",
        "Print the question, checklist result, check count, top region and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nregions = [\"North\", \"South\", \"East\", \"West\"]\nsales = [42, 28, 31, 25]\nmy_roots = max(sales)\ncolors = [\"#d97706\" if s == my_roots else \"#9ca3af\" for s in sales]\nchecks = [\"question stated\", \"clear title\", \"axis labels\", \"units on y\", \"zero baseline\", \"colour explained\"]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.bar(regions, sales, color=colors)\nax.set_title(\"North led sales with 42\")\nax.set_xlabel(\"Region\")\nax.set_ylabel(\"Sales (units)\")\nax.set_ylim(0, 50)\nax.annotate(\"top: 42\", xy=(0, 42), xytext=(0.4, 46), arrowprops=dict(arrowstyle=\"->\"))\nprint(\"question: Which region sold most?\")\nprint(\"checklist complete: True\", \"checks:\", len(checks))\nprint(\"top:\", regions[sales.index(my_roots)], my_roots)\nprint(\"chart: bar\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The title says the message, both axes have labels and units, the y axis starts at zero, and orange has a stated meaning.",
      "output": "question: Which region sold most?\nchecklist complete: True checks: 6\ntop: North 42\nchart: bar\nsaved in memory: True"
    },
    "task": "Set {{v:stores}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"D\"}}], {{v:sales}} = [{{n:15}}, {{n:28}}, {{n:20}}, {{n:12}}] and {{v:my_peaks}} = {{n:28}}. Set {{v:colors}} = [{{s:\"#d97706\"}} if {{v:my_valleys}} == {{v:my_peaks}} else {{s:\"#9ca3af\"}} for {{v:my_valleys}} in {{v:sales}}] and {{v:checks}} = [{{s:\"question stated\"}}, {{s:\"clear title\"}}, {{s:\"axis labels\"}}, {{s:\"units on y\"}}, {{s:\"zero baseline\"}}, {{s:\"colour explained\"}}]. Draw a bar chart with {{v:figsize}}=({{n:6}}, {{n:4}}), title {{s:\"B led sales with 28\"}}, xlabel {{s:\"Store\"}}, ylabel {{s:\"Sales (units)\"}} and ylim {{n:0}} to {{n:35}}. Add: {{fn:ax.annotate}}({{s:\"top: 28\"}}, {{v:xy}}=({{n:1}}, {{n:28}}), {{v:xytext}}=({{n:1.3}}, {{n:32}}), {{v:arrowprops}}={{fn:dict}}({{v:arrowstyle}}={{s:\"->\"}})). Save to: {{fn:io.BytesIO}}() and close. Print {{s:\"question: Which store sold most?\"}}, {{s:\"checklist complete: True\"}}, {{s:\"checks:\"}}, {{fn:len}}({{v:checks}}), {{s:\"top:\"}}, {{v:stores}}[{{fn:sales.index}}({{v:my_peaks}})], {{v:my_peaks}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:question: which store sold most?\\nchecklist complete: true checks: 6\\ntop: b 28\\nsaved in memory: true}}.",
    "expected": "question: which store sold most?\nchecklist complete: true checks: 6\ntop: b 28\nsaved in memory: true",
    "hint": "Set the title, both axis labels, ylim(0, 35), the highlight colours and the annotation. Then print the six-check summary.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*stores = \["A", "B", "C", "D"\])(?=[^]*sales = \[15, 28, 20, 12\])(?=[^]*my_peaks = 28)(?=[^]*colors = \["#d97706" if my_valleys == my_peaks else "#9ca3af" for my_valleys in sales\])(?=[^]*checks = \["question stated", "clear title", "axis labels", "units on y", "zero baseline", "colour explained"\])(?=[^]*ax\.bar\(stores, sales, color=colors\))(?=[^]*ax\.set_title\("B led sales with 28"\))(?=[^]*ax\.set_xlabel\("Store"\))(?=[^]*ax\.set_ylabel\("Sales \(units\)"\))(?=[^]*ax\.set_ylim\(0, 35\))(?=[^]*ax\.annotate\("top: 28", xy=\(1, 28\), xytext=\(1\.3, 32\), arrowprops=dict\(arrowstyle="->"\)\))(?=[^]*"question: Which store sold most\?")(?=[^]*"checklist complete: True", "checks:", len\(checks\))(?=[^]*"top:", stores\[sales\.index\(my_peaks\)\], my_peaks)(?=[^]*"saved in memory: True")/,
      "message": "Draw the checked bar chart with title, labels, zero baseline, highlight and arrow note, save to memory, close it, and print the checklist summary."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your two lines with a message",
    "intro": "No new words. Pick your own weeks and two series, then draw a clear labelled line chart.",
    "task": "Pick four week labels and two lists of numbers for an online line and a shop line. Draw a line chart with a figure size you choose: give each line its own colour, marker and legend label, add a title that says what the chart shows, label both axes, and mark or annotate the best week. Save the figure to {{fn:io.BytesIO}}() as PNG and close it. Print the week labels, which line won the last week, and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.plot\s*\()(?=[\s\S]*legend\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw both lines with markers, add a legend and labels, and save the figure to BytesIO."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "one dataset, four questions",
    "ref": {
      "title": "four questions",
      "text": "One dataset can answer several questions. A line chart shows change, a histogram shows shape, a bar chart compares categories, and a scatter shows a link between two numbers.",
      "code": "fig, axes = plt.subplots(2, 2, figsize=(6, 4))\naxes[0, 0].plot(months, monthly_sales, marker=\"o\")\naxes[0, 1].hist(basket_sizes, bins=5)\naxes[1, 0].bar(stores, store_sales)\naxes[1, 1].scatter(visitors, monthly_sales)",
      "line": "One dataset can answer several questions"
    },
    "lesson": {
      "lead": "Start the end piece with one shop dataset. Ask four different questions, then choose a chart type for each question.",
      "steps": [
        "Set months, monthly sales, basket sizes, stores, store sales and visitors.",
        "Draw a 2 by 2 grid: line, histogram, bar and scatter, one for each question.",
        "Print the four questions and the save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\"]\nmonthly_sales = [120, 128, 135, 150, 162, 178]\nbasket_sizes = np.array([12, 14, 15, 16, 18, 20, 22, 25, 28, 34])\nstores = [\"North\", \"South\", \"East\", \"West\"]\nstore_sales = [320, 260, 290, 210]\nvisitors = [300, 320, 340, 390, 430, 470]\nfig, axes = plt.subplots(2, 2, figsize=(6, 4))\naxes[0, 0].plot(months, monthly_sales, marker=\"o\")\naxes[0, 0].set_title(\"Monthly sales\")\naxes[0, 1].hist(basket_sizes, bins=5)\naxes[0, 1].set_title(\"Basket sizes\")\naxes[1, 0].bar(stores, store_sales)\naxes[1, 0].set_title(\"Store sales\")\naxes[1, 1].scatter(visitors, monthly_sales)\naxes[1, 1].set_title(\"Visitors and sales\")\nfig.suptitle(\"One shop dataset, four questions\")\nprint(\"question 1: How did monthly sales change?\")\nprint(\"question 2: What shape do basket sizes have?\")\nprint(\"question 3: Which store sold most?\")\nprint(\"question 4: Do more visitors go with more sales?\")\nprint(\"chart: 2 by 2 four questions\", \"panels: 4\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Each panel answers one question. Line for time, histogram for shape, bar for categories, scatter for two numbers.",
      "output": "question 1: How did monthly sales change?\nquestion 2: What shape do basket sizes have?\nquestion 3: Which store sold most?\nquestion 4: Do more visitors go with more sales?\nchart: 2 by 2 four questions panels: 4\nsaved in memory: True"
    },
    "task": "Set {{v:days}} = [{{s:\"W1\"}}, {{s:\"W2\"}}, {{s:\"W3\"}}, {{s:\"W4\"}}], {{v:sales}} = [{{n:50}}, {{n:55}}, {{n:60}}, {{n:68}}], {{v:basket}} = {{fn:np.array}}([{{n:10}}, {{n:12}}, {{n:13}}, {{n:15}}, {{n:18}}, {{n:20}}, {{n:24}}, {{n:30}}]), {{v:stores}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}], {{v:store_sales}} = [{{n:120}}, {{n:90}}, {{n:105}}] and {{v:visitors}} = [{{n:200}}, {{n:220}}, {{n:240}}, {{n:260}}]. Draw a {{n:2}} by {{n:2}} figure with {{v:figsize}}=({{n:6}}, {{n:4}}): {{v:axes}}[{{n:0}}, {{n:0}}].{{fn:plot}}({{v:days}}, {{v:sales}}, {{v:marker}}={{s:\"o\"}}) title {{s:\"Sales\"}}; {{v:axes}}[{{n:0}}, {{n:1}}].{{fn:hist}}({{v:basket}}, {{v:bins}}={{n:5}}) title {{s:\"Baskets\"}}; {{v:axes}}[{{n:1}}, {{n:0}}].{{fn:bar}}({{v:stores}}, {{v:store_sales}}) title {{s:\"Stores\"}}; {{v:axes}}[{{n:1}}, {{n:1}}].{{fn:scatter}}({{v:visitors}}, {{v:sales}}) title {{s:\"Visitors and sales\"}}. Add: {{fn:fig.suptitle}}({{s:\"One dataset, four questions\"}}). Save to: {{fn:io.BytesIO}}() as PNG and close. Print {{s:\"question 1: How did sales change?\"}}, {{s:\"question 2: What shape do baskets have?\"}}, {{s:\"question 3: Which store sold most?\"}}, {{s:\"question 4: Do visitors go with sales?\"}}, {{s:\"chart: 2 by 2 four questions\"}}, {{s:\"panels: 4\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:question 1: how did sales change?\\nquestion 2: what shape do baskets have?\\nquestion 3: which store sold most?\\nquestion 4: do visitors go with sales?\\nchart: 2 by 2 four questions panels: 4\\nsaved in memory: true}}.",
    "expected": "question 1: how did sales change?\nquestion 2: what shape do baskets have?\nquestion 3: which store sold most?\nquestion 4: do visitors go with sales?\nchart: 2 by 2 four questions panels: 4\nsaved in memory: true",
    "hint": "Use plt.subplots(2, 2, figsize=(6, 4)). Put plot, hist, bar and scatter in axes[0, 0], axes[0, 1], axes[1, 0] and axes[1, 1].",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*days = \["W1", "W2", "W3", "W4"\])(?=[^]*sales = \[50, 55, 60, 68\])(?=[^]*basket = np\.array\(\[10, 12, 13, 15, 18, 20, 24, 30\]\))(?=[^]*stores = \["A", "B", "C"\])(?=[^]*store_sales = \[120, 90, 105\])(?=[^]*visitors = \[200, 220, 240, 260\])(?=[^]*fig, axes = plt\.subplots\(2, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0, 0\]\.plot\(days, sales, marker="o"\))(?=[^]*axes\[0, 1\]\.hist\(basket, bins=5\))(?=[^]*axes\[1, 0\]\.bar\(stores, store_sales\))(?=[^]*axes\[1, 1\]\.scatter\(visitors, sales\))(?=[^]*fig\.suptitle\("One dataset, four questions"\))(?=[^]*"question 1: How did sales change\?")(?=[^]*"question 2: What shape do baskets have\?")(?=[^]*"question 3: Which store sold most\?")(?=[^]*"question 4: Do visitors go with sales\?")(?=[^]*"chart: 2 by 2 four questions", "panels: 4")(?=[^]*"saved in memory: True")/,
      "message": "Draw the four panels on one 2 by 2 figure, save to memory, close it, and print the four questions and save line."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "four questions, four charts",
    "ref": {
      "title": "answers in titles",
      "text": "Give each panel a title that states its answer. The title turns a chart from a picture into a sentence the reader can use.",
      "code": "axes[0, 0].set_title(\"Sales rose from 120 to 178\")\naxes[0, 1].set_title(\"Basket sizes peak near 18\")\naxes[1, 0].set_title(\"North led with 320\")\naxes[1, 1].set_title(\"Visitors and sales move together\")",
      "line": "Give each panel a title that states its answer"
    },
    "lesson": {
      "lead": "Use the same dataset again, but now make every panel answer its question in the title and label its axes.",
      "steps": [
        "Use the shop dataset from the last lesson.",
        "Draw the four panels with answer titles, clear labels and a fitted line on the visitors scatter.",
        "Print each answer and the save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\"]\nmonthly_sales = [120, 128, 135, 150, 162, 178]\nbasket_sizes = np.array([12, 14, 15, 16, 18, 20, 22, 25, 28, 34])\nstores = [\"North\", \"South\", \"East\", \"West\"]\nstore_sales = [320, 260, 290, 210]\nvisitors = [300, 320, 340, 390, 430, 470]\nslope, intercept = np.polyfit(visitors, monthly_sales, 1)\nfig, axes = plt.subplots(2, 2, figsize=(6, 4))\naxes[0, 0].plot(months, monthly_sales, marker=\"o\")\naxes[0, 0].set_title(\"Sales rose from 120 to 178\")\naxes[0, 0].set_xlabel(\"Month\")\naxes[0, 0].set_ylabel(\"Sales (USD)\")\naxes[0, 1].hist(basket_sizes, bins=5)\naxes[0, 1].set_title(\"Basket sizes peak near 18\")\naxes[0, 1].set_xlabel(\"Basket size (USD)\")\naxes[0, 1].set_ylabel(\"Count (baskets)\")\naxes[1, 0].bar(stores, store_sales)\naxes[1, 0].set_title(\"North led store sales with 320\")\naxes[1, 0].set_xlabel(\"Store\")\naxes[1, 0].set_ylabel(\"Sales (USD)\")\naxes[1, 1].scatter(visitors, monthly_sales)\naxes[1, 1].plot(visitors, slope * np.array(visitors) + intercept)\naxes[1, 1].set_title(\"Visitors and sales move together\")\naxes[1, 1].set_xlabel(\"Visitors (people)\")\naxes[1, 1].set_ylabel(\"Sales (USD)\")\nfig.suptitle(\"Four charts answer four questions\")\nprint(\"q1: Sales rose from 120 to 178\")\nprint(\"q2: Basket sizes peak near 18\")\nprint(\"q3: North led with 320\")\nprint(\"q4: Visitors and sales move together\")\nprint(\"chart: four charts with messages\", \"panels: 4\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "Each title states the answer. Each axis label names the quantity and its unit, so the panel can stand alone.",
      "output": "q1: Sales rose from 120 to 178\nq2: Basket sizes peak near 18\nq3: North led with 320\nq4: Visitors and sales move together\nchart: four charts with messages panels: 4\nsaved in memory: True"
    },
    "task": "Set {{v:days}} = [{{s:\"W1\"}}, {{s:\"W2\"}}, {{s:\"W3\"}}, {{s:\"W4\"}}], {{v:sales}} = [{{n:50}}, {{n:55}}, {{n:60}}, {{n:68}}], {{v:basket}} = {{fn:np.array}}([{{n:10}}, {{n:12}}, {{n:13}}, {{n:15}}, {{n:18}}, {{n:20}}, {{n:24}}, {{n:30}}]), {{v:stores}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}], {{v:store_sales}} = [{{n:120}}, {{n:90}}, {{n:105}}] and {{v:visitors}} = [{{n:200}}, {{n:220}}, {{n:240}}, {{n:260}}]. Draw a {{n:2}} by {{n:2}} figure with {{v:figsize}}=({{n:6}}, {{n:4}}). Top left: {{fn:ax.plot}}({{v:days}}, {{v:sales}}) with title {{s:\"Sales rose from 50 to 68\"}}. Top right: {{fn:ax.hist}}({{v:basket}}, bins={{n:5}}) with title {{s:\"Baskets peak near 15\"}}. Bottom left: {{fn:ax.bar}}({{v:stores}}, {{v:store_sales}}) with title {{s:\"A led with 120\"}}. Bottom right: {{fn:ax.scatter}}({{v:visitors}}, {{v:sales}}) with title {{s:\"Visitors and sales move together\"}}. Add clear x and y labels with units to each panel and add a figure title: {{fn:fig.suptitle}}({{s:\"Four charts answer four questions\"}}). Save it: {{fn:io.BytesIO}}() and close. Print {{s:\"q1: Sales rose from 50 to 68\"}}, {{s:\"q2: Baskets peak near 15\"}}, {{s:\"q3: A led with 120\"}}, {{s:\"q4: Visitors and sales move together\"}}, {{s:\"chart: four charts with messages\"}}, {{s:\"panels: 4\"}} and {{s:\"saved in memory: True\"}}.\nShow these exact output lines:\n{{out:q1: sales rose from 50 to 68\\nq2: baskets peak near 15\\nq3: a led with 120\\nq4: visitors and sales move together\\nchart: four charts with messages panels: 4\\nsaved in memory: true}}.",
    "expected": "q1: sales rose from 50 to 68\nq2: baskets peak near 15\nq3: a led with 120\nq4: visitors and sales move together\nchart: four charts with messages panels: 4\nsaved in memory: true",
    "hint": "Give every panel set_title, set_xlabel and set_ylabel. Print the same answer text from the titles.",
    "require": {
      "re": /(?=[^]*import io)(?=[^]*import numpy as np)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*figsize=\(6, 4\))(?=[^]*io\.BytesIO\(\))(?=[^]*savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*days = \["W1", "W2", "W3", "W4"\])(?=[^]*sales = \[50, 55, 60, 68\])(?=[^]*basket = np\.array\(\[10, 12, 13, 15, 18, 20, 24, 30\]\))(?=[^]*stores = \["A", "B", "C"\])(?=[^]*store_sales = \[120, 90, 105\])(?=[^]*visitors = \[200, 220, 240, 260\])(?=[^]*fig, axes = plt\.subplots\(2, 2, figsize=\(6, 4\)\))(?=[^]*axes\[0, 0\]\.set_title\("Sales rose from 50 to 68"\))(?=[^]*axes\[0, 1\]\.set_title\("Baskets peak near 15"\))(?=[^]*axes\[1, 0\]\.set_title\("A led with 120"\))(?=[^]*axes\[1, 1\]\.set_title\("Visitors and sales move together"\))(?=[^]*axes\[0, 0\]\.set_ylabel\("Sales \(USD\)"\))(?=[^]*axes\[0, 1\]\.set_ylabel\("Count \(baskets\)"\))(?=[^]*axes\[1, 0\]\.set_ylabel\("Sales \(USD\)"\))(?=[^]*axes\[1, 1\]\.set_ylabel\("Sales \(USD\)"\))(?=[^]*"q1: Sales rose from 50 to 68")(?=[^]*"q2: Baskets peak near 15")(?=[^]*"q3: A led with 120")(?=[^]*"q4: Visitors and sales move together")(?=[^]*"chart: four charts with messages", "panels: 4")(?=[^]*"saved in memory: True")/,
      "message": "Draw all four panels with answer titles and unit labels, save to memory, close the figure, and print the four answers."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "choose one chart for a friend",
    "ref": {
      "title": "choose one chart",
      "text": "When someone asks for one chart, pick the one that answers the clearest question. Make the title a one-line reason and say why in the summary.",
      "code": "fig, ax = plt.subplots(figsize=(6, 4))\nax.plot(months, monthly_sales, marker=\"o\")\nax.set_title(\"I would show the monthly sales line\")",
      "line": "When someone asks for one chart, pick the one that answers the clearest question"
    },
    "lesson": {
      "lead": "Having four charts does not mean showing four charts. Choose one that tells the main story to a friend.",
      "steps": [
        "Use the shop monthly sales data.",
        "Draw the monthly sales line with a title that states your choice.",
        "Print the question, the chosen chart, the one-line reason and save line."
      ],
      "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\"]\nmonthly_sales = [120, 128, 135, 150, 162, 178]\nbasket_sizes = np.array([12, 14, 15, 16, 18, 20, 22, 25, 28, 34])\nstores = [\"North\", \"South\", \"East\", \"West\"]\nstore_sales = [320, 260, 290, 210]\nvisitors = [300, 320, 340, 390, 430, 470]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(months, monthly_sales, marker=\"o\")\nax.set_title(\"I would show the monthly sales line\")\nax.set_xlabel(\"Month\")\nax.set_ylabel(\"Sales (USD)\")\nprint(\"question: How did sales change over six months?\")\nprint(\"best chart for a friend: monthly sales line\")\nprint(\"why: it shows a clear rise from 120 to 178 in one picture\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "tip": "The monthly sales line answers the main question at a glance. The one-line reason makes the choice easy to repeat.",
      "output": "question: How did sales change over six months?\nbest chart for a friend: monthly sales line\nwhy: it shows a clear rise from 120 to 178 in one picture\nsaved in memory: True"
    },
    "task": "Choose one small dataset of your own and draw one chart that helps a friend answer a question. Make {{v:fig}} and {{v:ax}} with {{fn:plt.subplots}}, add a title and labels, save it to {{fn:io.BytesIO}} as a PNG, close it, then {{fn:print}} one short sentence about why this chart helps.",
    "expected": "",
    "hint": "Pick a chart you know, add a clear title and axis labels, save it to memory, then print why it is the right picture for your question.",
    "require": {
      "re": /(?=[\s\S]*plt\.subplots\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Draw one chart, save it to memory, and print one sentence about why it helps."
    },
    "open": true
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "your data, four chart answers",
    "intro": "No new words. Pick your own shop numbers, draw four charts and print what each chart says.",
    "task": "Pick six month labels, six monthly sales numbers, ten basket sizes, four store names with sales, and six visitor numbers. Draw a 2 by 2 figure with {{fn:plt.subplots}} and a figure size you choose: a line of monthly sales with markers, a histogram of basket sizes, a bar chart of store sales, and a scatter of visitors against monthly sales. Give every panel a title, add a figure title, save to {{fn:io.BytesIO}}() as PNG and close it. Print four short question-and-answer lines about your own data, the panel count, and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*subplots\s*\([^)]*2\s*,\s*2)(?=[\s\S]*\.plot\s*\()(?=[\s\S]*\.hist\s*\()(?=[\s\S]*\.bar\s*\()(?=[\s\S]*\.scatter\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Use a 2 by 2 subplots figure with a line, histogram, bar and scatter, titles, and savefig to BytesIO."
    },
    "open": true
  }
];
