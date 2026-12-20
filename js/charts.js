// Charts: draw pictures of data with matplotlib, read them, and save them.
// 33 lessons, a challenge after each block of lessons, and one exit ticket.
// Every lesson adds one item to the Charts reference tab.
// Each demo and task saves a PNG in the browser file system and prints a
// short text receipt, so every result can be checked from the output.

export const CHARTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a picture from numbers",
    "ref": {
      "title": "matplotlib and pyplot",
      "text": "Matplotlib draws charts from numbers. pyplot is its simple drawing part.",
      "code": "import matplotlib.pyplot as plt\nplt.figure()\nplt.plot([2, 4, 3, 5])\nplt.savefig(\"first.png\")\nplt.close()\nprint(\"saved first.png\")",
      "line": "Matplotlib draws charts from numbers"
    },
    "lesson": {
      "lead": "Matplotlib turns numbers into a picture. In this app the picture is saved as a PNG file, and a short line of text shows that it worked.",
      "steps": [
        "Import pyplot with the short name plt.",
        "Make a figure with plt.figure() and draw a line with plt.plot().",
        "Save the picture with plt.savefig(), close it, and print a receipt."
      ],
      "code": "import matplotlib.pyplot as plt\nplt.figure()\nplt.plot([2, 4, 3, 5])\nplt.savefig(\"first.png\")\nplt.close()\nprint(\"saved first.png\")",
      "tip": "A PNG file is a picture file. The text output is the receipt you can check every time.",
      "output": "saved first.png"
    },
    "task": "Draw the line {{n:5}}, {{n:2}}, {{n:6}}, {{n:3}} with {{fn:plt.plot}}. Save it as {{s:\"chart-one.png\"}}, close the figure, and print {{out:saved chart-one.png}}.",
    "expected": "saved chart-one.png",
    "hint": "Import pyplot as plt, make a figure, call plt.plot([5, 2, 6, 3]), save it as chart-one.png, close, then print the receipt.",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\(\s*[\[\(]\s*5\s*,\s*2\s*,\s*6\s*,\s*3\s*[\]\)]\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']chart-one\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw with plt.plot and save with plt.savefig(\"chart-one.png\")."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a line from one list",
    "ref": {
      "title": "a line from one list",
      "text": "]) takes one list of numbers as the y values. The x values become 0, 1, 2 and so on.",
      "code": "import matplotlib.pyplot as plt\nplt.figure()\nplt.plot([4, 7, 5, 9])\nplt.savefig(\"one-list.png\")\nplt.close()\nprint(\"saved one-list.png\")",
      "line": "]) takes one list of numbers as the y values"
    },
    "lesson": {
      "lead": "Give plt.plot one list of numbers, and it becomes the y values of a line.",
      "steps": [
        "Start a new figure with plt.figure().",
        "Give one list to plt.plot(); it becomes the heights.",
        "Save the chart, close it, and print the receipt."
      ],
      "code": "import matplotlib.pyplot as plt\nplt.figure()\nplt.plot([2, 4, 3, 6])\nplt.savefig(\"one-list.png\")\nplt.close()\nprint(\"saved one-list.png\")",
      "tip": "The first point is at x = 0, the next at x = 1, and so on. You do not have to give x.",
      "output": "saved one-list.png"
    },
    "task": "Draw the list {{n:4}}, {{n:1}}, {{n:5}}, {{n:2}} as one line with {{fn:plt.plot}}. Save it as {{s:\"one-list-two.png\"}}, close the figure, and print {{out:saved one-list-two.png}}.",
    "expected": "saved one-list-two.png",
    "hint": "Make a figure, call plt.plot([4, 1, 5, 2]), then save, close and print the receipt.",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\(\s*[\[\(]\s*4\s*,\s*1\s*,\s*5\s*,\s*2\s*[\]\)]\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']one-list-two\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw the one list with plt.plot and save it as one-list-two.png."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a line from x and y",
    "ref": {
      "title": "a line from x and y",
      "text": "plot(x, y) takes two lists: x values first, then y values. Each pair (x, y) is one point on the line.",
      "code": "x = [1, 2, 3, 4]\ny = [2, 5, 3, 6]\nplt.plot(x, y)",
      "line": "Plot(x, y) takes two lists: x values first, then y values"
    },
    "lesson": {
      "lead": "To set the x values yourself, give plt.plot two lists: x first, then y.",
      "steps": [
        "Make the x list and the y list. They must be the same length.",
        "Call plt.plot(x, y) with x first.",
        "Save the chart and print the receipt."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [2, 5, 3, 6]\nplt.figure()\nplt.plot(x, y)\nplt.savefig(\"x-and-y.png\")\nplt.close()\nprint(\"saved x-and-y.png\")",
      "tip": "The first point is (x[0], y[0]). The second is (x[1], y[1]). The lists are read side by side.",
      "output": "saved x-and-y.png"
    },
    "task": "Make {{v:peaks}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}} and {{v:valleys}} as {{n:5}}, {{n:3}}, {{n:7}}, {{n:6}}. Draw {{fn:plt.plot}} with {{v:peaks}} first and {{v:valleys}} second, save it as {{s:\"xy-line.png\"}}, close the figure, and print {{out:saved xy-line.png}}.",
    "expected": "saved xy-line.png",
    "hint": "Make the two lists, call plt.plot(peaks, valleys), save as xy-line.png, close and print the receipt.",
    "require": {
      "re": /(?=[\s\S]*\bpeaks\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*\])(?=[\s\S]*\bvalleys\s*=\s*\[\s*5\s*,\s*3\s*,\s*7\s*,\s*6\s*\])(?=[\s\S]*plt\.plot\s*\(\s*peaks\s*,\s*valleys\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']xy-line\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.plot(peaks, valleys) with peaks first."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a title on the chart",
    "ref": {
      "title": "a chart title",
      "text": "title(\"text\") puts a title above the chart. savefig().",
      "code": "plt.title(\"Daily steps\")\nplt.savefig(\"title.png\")",
      "line": "Title(\"text\") puts a title above the chart"
    },
    "lesson": {
      "lead": "A title tells the reader what the chart is about. One call puts it above the plot.",
      "steps": [
        "Draw the line first.",
        "Call plt.title(\"Daily steps\").",
        "Save the figure after the title is set."
      ],
      "code": "import matplotlib.pyplot as plt\nplt.figure()\nplt.plot([1, 2, 3], [2, 4, 3])\nplt.title(\"Daily steps\")\nplt.savefig(\"title.png\")\nplt.close()\nprint(\"title: Daily steps\")",
      "tip": "Set the title before savefig. Then the words are part of the saved picture.",
      "output": "title: Daily steps"
    },
    "task": "Draw {{v:ridges}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:slopes}} as {{n:2}}, {{n:5}}, {{n:4}}. Add your own chart title with {{fn:plt.title}}, save it as {{s:\"my-title.png\"}}, close the figure, and print {{s:\"title:\"}} followed by your title.",
    "expected": "",
    "hint": "Draw the line, call plt.title with a short title you choose, save and close, then print the title line with your title.",
    "require": {
      "re": /(?=[\s\S]*\bridges\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\bslopes\s*=\s*\[\s*2\s*,\s*5\s*,\s*4\s*\])(?=[\s\S]*plt\.plot\s*\(\s*ridges\s*,\s*slopes\s*\))(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*["']my-title\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add a title with plt.title, save with plt.savefig, and print your title line."
    },
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the x axis label",
    "ref": {
      "title": "the x axis label",
      "text": "xlabel(\"text\") labels the horizontal axis. It tells the reader what the x values mean.",
      "code": "plt.xlabel(\"Day\")\nplt.savefig(\"x-label.png\")",
      "line": "Xlabel(\"text\") labels the horizontal axis"
    },
    "lesson": {
      "lead": "A label under the x axis says what the x values are. Days, years, or hours are common labels.",
      "steps": [
        "Draw the line.",
        "Call plt.xlabel(\"Day\").",
        "Save the chart with the label on it."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [3, 5, 4, 6]\nplt.figure()\nplt.plot(x, y)\nplt.xlabel(\"Day\")\nplt.savefig(\"x-label.png\")\nplt.close()\nprint(\"x label: Day\")",
      "tip": "Labels are plain text in quotes. They go on the current figure, so set them before saving.",
      "output": "x label: Day"
    },
    "task": "Draw {{v:x}} as {{n:2}}, {{n:4}}, {{n:6}} and {{v:y}} as {{n:3}}, {{n:5}}, {{n:4}}. Label the x axis with {{fn:plt.xlabel}} and the text {{s:\"Week\"}}, save it as {{s:\"x-week.png\"}}, close the figure, and print {{out:x label: week}}.",
    "expected": "x label: week",
    "hint": "Call plt.xlabel(\"Week\") after plt.plot, then save, close and print the x label line.",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\])(?=[\s\S]*\by\s*=\s*\[\s*3\s*,\s*5\s*,\s*4\s*\])(?=[\s\S]*plt\.plot\s*\(\s*x\s*,\s*y\s*\))(?=[\s\S]*plt\.xlabel\s*\(\s*["']Week["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']x-week\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add plt.xlabel(\"Week\")."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "harbour depth line chart",
    "intro": "Plot one line, add a title and an x label, then save the picture.",
    "task": "Pick your own five hours and five depths for a harbour. Put the hours in {{v:hour}} and the depths in {{v:depth}}. Draw {{fn:plt.plot}} with {{v:hour}} first and {{v:depth}} second. Add your own chart title with {{fn:plt.title}} and your own x-axis label with {{fn:plt.xlabel}}. Save the chart with {{fn:plt.savefig}} to a PNG file name you choose, close the figure with {{fn:plt.close}}, then print the title, the x label and the saved file name, each after a short label: {{s:\"title:\"}}, {{s:\"x label:\"}} and {{s:\"saved:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\(\s*hour\s*,\s*depth\s*\))(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.xlabel\s*\()(?=[\s\S]*plt\.savefig\s*\([^)]*\.png)(?=[\s\S]*plt\.close\s*\()/,
      "message": "Plot hour against depth, add a title and an x label, save a PNG file and close the figure."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the y axis label",
    "ref": {
      "title": "the y axis label",
      "text": "ylabel(\"text\") labels the vertical axis. xlabel so both axes have a name.",
      "code": "plt.ylabel(\"Steps\")\nplt.savefig(\"y-label.png\")",
      "line": "Ylabel(\"text\") labels the vertical axis"
    },
    "lesson": {
      "lead": "The y label sits beside the vertical axis. It says what the heights mean.",
      "steps": [
        "Draw the line.",
        "Call plt.ylabel(\"Steps\").",
        "Save the chart with the label on it."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [3, 5, 4, 6]\nplt.figure()\nplt.plot(x, y)\nplt.ylabel(\"Steps\")\nplt.savefig(\"y-label.png\")\nplt.close()\nprint(\"y label: Steps\")",
      "tip": "x label goes across the bottom. y label goes up the side.",
      "output": "y label: Steps"
    },
    "task": "Draw {{v:x}} as {{n:2}}, {{n:4}}, {{n:6}} and {{v:y}} as {{n:10}}, {{n:14}}, {{n:12}}. Label the y axis with {{fn:plt.ylabel}} and the text {{s:\"Metres\"}}, save it as {{s:\"y-metres.png\"}}, close the figure, and print {{out:y label: metres}}.",
    "expected": "y label: metres",
    "hint": "Call plt.ylabel(\"Metres\") after plt.plot, save as y-metres.png, close and print the y label line.",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\])(?=[\s\S]*\by\s*=\s*\[\s*10\s*,\s*14\s*,\s*12\s*\])(?=[\s\S]*plt\.plot\s*\(\s*x\s*,\s*y\s*\))(?=[\s\S]*plt\.ylabel\s*\(\s*["']Metres["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']y-metres\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add plt.ylabel(\"Metres\")."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "grid on",
    "ref": {
      "title": "grid lines",
      "text": "grid(True) draws light grid lines across the chart. They help the eye read values from the axes.",
      "code": "plt.grid(True)\nplt.savefig(\"grid.png\")",
      "line": "Grid(True) draws light grid lines across the chart"
    },
    "lesson": {
      "lead": "Grid lines make it easier to read the height of each point. One call turns them on.",
      "steps": [
        "Draw the line with a title and axis labels.",
        "Call plt.grid(True).",
        "Save the chart and print the receipt."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_slices = [1, 2, 3, 4]\nmy_arcs = [3, 5, 4, 6]\nplt.figure()\nplt.plot(my_slices, my_arcs)\nplt.title(\"Steps\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Steps\")\nplt.grid(True)\nplt.savefig(\"grid.png\")\nplt.close()\nprint(\"grid: on\")\nprint(\"saved grid.png\")",
      "tip": "True turns the grid on. Set it before savefig so the lines are in the file.",
      "output": "grid: on\nsaved grid.png"
    },
    "task": "Draw {{v:waves}} as {{n:2}}, {{n:4}}, {{n:6}} and {{v:bars}} as {{n:5}}, {{n:3}}, {{n:6}}. Turn the grid on with {{fn:plt.grid}} and {{s:\"True\"}}, save it as {{s:\"grid-on.png\"}}, close the figure, and print {{out:grid: on\nsaved grid-on.png}}.",
    "expected": "grid: on\nsaved grid-on.png",
    "hint": "Call plt.grid(True) after plt.plot, then save, close and print the two lines.",
    "require": {
      "re": /(?=[\s\S]*\bwaves\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\])(?=[\s\S]*\bbars\s*=\s*\[\s*5\s*,\s*3\s*,\s*6\s*\])(?=[\s\S]*plt\.plot\s*\(\s*waves\s*,\s*bars\s*\))(?=[\s\S]*plt\.grid\s*\(\s*True\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']grid-on\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.grid(True)."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "line colour",
    "ref": {
      "title": "line colour",
      "text": "plot to change the line colour. A colour name is plain text in quotes.",
      "code": "plt.plot(x, y, color=\"crimson\")",
      "line": "Plot to change the line colour"
    },
    "lesson": {
      "lead": "Colour helps a reader tell one line from another. Give plt.plot a colour name.",
      "steps": [
        "Draw the line as before.",
        "Add color=\"crimson\" inside plt.plot.",
        "Save the chart and print the colour line."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_dots = [1, 2, 3, 4]\nmy_marks = [3, 5, 4, 6]\nplt.figure()\nplt.plot(my_dots, my_marks, color=\"crimson\")\nplt.savefig(\"colour.png\")\nplt.close()\nprint(\"colour: crimson\")",
      "tip": "Common names are \"crimson\", \"indigo\", \"green\", \"orange\" and \"purple\". Keep the quotes around the name.",
      "output": "colour: crimson"
    },
    "task": "Draw {{v:slices}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:arcs}} as {{n:2}}, {{n:6}}, {{n:4}} with {{fn:plt.plot}}, {{s:\"color\"}} set to {{s:\"orange\"}}. Save it as {{s:\"colour-orange.png\"}}, close the figure, and print {{out:colour: orange}}.",
    "expected": "colour: orange",
    "hint": "Call plt.plot(slices, arcs, color=\"orange\"), save as colour-orange.png, close and print the colour line.",
    "require": {
      "re": /(?=[\s\S]*\bslices\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\barcs\s*=\s*\[\s*2\s*,\s*6\s*,\s*4\s*\])(?=[\s\S]*plt\.plot\s*\(\s*slices\s*,\s*arcs\s*,\s*color\s*=\s*["']orange["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']colour-orange\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use color=\"orange\" in plt.plot."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "line width",
    "ref": {
      "title": "line width",
      "text": "plot to make the line thicker. A bigger number gives a wider line.",
      "code": "plt.plot(x, y, linewidth=3)",
      "line": "Plot to make the line thicker"
    },
    "lesson": {
      "lead": "A thicker line stands out. The linewidth setting takes a number.",
      "steps": [
        "Draw the line as before.",
        "Add linewidth=3 inside plt.plot.",
        "Save the chart and print the width line."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_rings = [1, 2, 3, 4]\nmy_loops = [3, 5, 4, 6]\nplt.figure()\nplt.plot(my_rings, my_loops, linewidth=3)\nplt.savefig(\"width.png\")\nplt.close()\nprint(\"width: 3\")",
      "tip": "The default width is thin. linewidth=3 is a clear, medium line.",
      "output": "width: 3"
    },
    "task": "Draw {{v:dots}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:marks}} as {{n:3}}, {{n:5}}, {{n:2}} with {{s:\"linewidth\"}} set to {{n:4}} in {{fn:plt.plot}}. Save it as {{s:\"width-four.png\"}}, close the figure, and print {{out:width: 4}}.",
    "expected": "width: 4",
    "hint": "Call plt.plot(dots, marks, linewidth=4), save as width-four.png, close and print the width line.",
    "require": {
      "re": /(?=[\s\S]*\bdots\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\bmarks\s*=\s*\[\s*3\s*,\s*5\s*,\s*2\s*\])(?=[\s\S]*plt\.plot\s*\(\s*dots\s*,\s*marks\s*,\s*linewidth\s*=\s*4\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']width-four\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use linewidth=4 in plt.plot."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "points instead of a line",
    "ref": {
      "title": "points without a line",
      "text": "plot(x, y, \"o\") draws round points and no line between them. The \"o\" is the marker style.",
      "code": "plt.plot(x, y, \"o\")",
      "line": "Plot(x, y, \"o\") draws round points and no line between them"
    },
    "lesson": {
      "lead": "Sometimes the points matter more than the line. A short marker string draws only points.",
      "steps": [
        "Keep the x and y lists.",
        "Add \"o\" as the third argument to plt.plot.",
        "Save the chart and count the points."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [3, 5, 4, 6]\nplt.figure()\nplt.plot(x, y, \"o\")\nplt.savefig(\"points.png\")\nplt.close()\nprint(\"points:\", len(y))\nprint(\"saved points.png\")",
      "tip": "The letter \"o\" means round markers. There is no line because no line style was given.",
      "output": "points: 4\nsaved points.png"
    },
    "task": "Draw {{v:bands}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}} and {{v:strips}} as {{n:5}}, {{n:2}}, {{n:4}}, {{n:1}} as points only with the marker {{s:\"o\"}}. Save it as {{s:\"points-four.png\"}}, close the figure, and print {{out:points: 4\nsaved points-four.png}}.",
    "expected": "points: 4\nsaved points-four.png",
    "hint": "Call plt.plot(bands, strips, \"o\"), save as points-four.png, close, then print len(bands) as the point count and the saved receipt.",
    "require": {
      "re": /(?=[\s\S]*\bbands\s*=\s*\[)(?=[\s\S]*\bstrips\s*=\s*\[)(?=[\s\S]*plt\.plot\s*\(\s*bands\s*,\s*strips\s*,\s*["']o["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']points-four\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*len\s*\(\s*bands\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use plt.plot(bands, strips, \"o\") for points only."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "sensor dots with teal width",
    "intro": "Draw marked points in one colour, label both axes, add a grid and save the chart.",
    "task": "Pick your own five minutes and five sensor readings. Put them in {{v:minute}} and {{v:reading}}. Draw the readings with {{fn:plt.plot}} using a marker, a colour and a width you choose, written by name. Add your own title with {{fn:plt.title}}, your own x-axis label with {{fn:plt.xlabel}} and your own y-axis label with {{fn:plt.ylabel}}, then turn the grid on with {{fn:plt.grid}}. Save the chart to a PNG file name you choose with {{fn:plt.savefig}}, close the figure, then print the marker, the colour and the saved file name after the labels {{s:\"marker:\"}}, {{s:\"colour:\"}} and {{s:\"saved:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\([^)]*marker\s*=\s*[\"'][^\"']+[\"'])(?=[\s\S]*color\s*=\s*[\"'][^\"']+[\"'])(?=[\s\S]*linewidth\s*=\s*\d)(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.xlabel\s*\()(?=[\s\S]*plt\.ylabel\s*\()(?=[\s\S]*plt\.grid\s*\()(?=[\s\S]*plt\.savefig\s*\([^)]*\.png)(?=[\s\S]*plt\.close\s*\()/,
      "message": "Plot with a marker, colour and width, add a title, both axis labels and the grid, then save a PNG."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "dots joined by a line",
    "ref": {
      "title": "dots joined by a line",
      "text": "plot(x, y, \"o-\") draws round dots and joins them with a line. The o is the marker and the - is the line.",
      "code": "plt.plot(x, y, \"o-\")",
      "line": "Plot(x, y, \"o-\") draws round dots and joins them with a line"
    },
    "lesson": {
      "lead": "A line with dots shows every point and the path between them. One marker string does both.",
      "steps": [
        "Start a new figure.",
        "Call plt.plot(x, y, \"o-\").",
        "Save the chart and print the style line."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [3, 5, 4, 6]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"dots-line.png\")\nplt.close()\nprint(\"style: o-\")\nprint(\"saved dots-line.png\")",
      "tip": "The hyphen adds the joining line. \"o\" alone leaves the dots apart.",
      "output": "style: o-\nsaved dots-line.png"
    },
    "task": "Draw {{v:rings}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}} and {{v:loops}} as {{n:3}}, {{n:1}}, {{n:4}}, {{n:2}}, {{n:5}} with the style {{s:\"o-\"}}. Save it as {{s:\"dots-joined.png\"}}, close the figure, and print {{out:style: o-\nsaved dots-joined.png}}.",
    "expected": "style: o-\nsaved dots-joined.png",
    "hint": "Call plt.plot(rings, loops, \"o-\"), save as dots-joined.png, close and print the style line and receipt.",
    "require": {
      "re": /(?=[\s\S]*\brings\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\])(?=[\s\S]*\bloops\s*=\s*\[\s*3\s*,\s*1\s*,\s*4\s*,\s*2\s*,\s*5\s*\])(?=[\s\S]*plt\.plot\s*\(\s*rings\s*,\s*loops\s*,\s*["']o-["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']dots-joined\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use plt.plot(rings, loops, \"o-\")."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "a bar for each value",
    "ref": {
      "title": "bars from two lists",
      "text": "bar(labels, values) draws one bar for each label. The first list holds the bar names; the second list holds their heights.",
      "code": "plt.bar(labels, values)",
      "line": "Bar(labels, values) draws one bar for each label"
    },
    "lesson": {
      "lead": "A bar chart compares amounts. Give plt.bar the labels first and the values second.",
      "steps": [
        "Make a list of labels and a list of values of the same length.",
        "Call plt.bar(labels, values).",
        "Save the chart and count the bars."
      ],
      "code": "import matplotlib.pyplot as plt\nlabels = [\"Mon\", \"Tue\", \"Wed\"]\nvalues = [3, 5, 4]\nplt.figure()\nplt.bar(labels, values)\nplt.savefig(\"bars.png\")\nplt.close()\nprint(\"bars:\", len(labels))\nprint(\"saved bars.png\")",
      "tip": "Each label sits under one bar. Each value is the height of that bar.",
      "output": "bars: 3\nsaved bars.png"
    },
    "task": "Make {{v:labels}} as {{s:\"Leek\"}}, {{s:\"Fennel\"}}, {{s:\"Bake\"}} and {{v:bends}} as {{n:6}}, {{n:2}}, {{n:8}}. Draw bars with {{fn:plt.bar}}, save it as {{s:\"bars-veg.png\"}}, close the figure, and print {{out:bars: 3\nsaved bars-veg.png}}.",
    "expected": "bars: 3\nsaved bars-veg.png",
    "hint": "Make the lists, call plt.bar(labels, bends), save as bars-veg.png, close and print the bar count len(labels) and the receipt.",
    "require": {
      "re": /(?=[\s\S]*\blabels\s*=\s*\[\s*["']Leek["'])(?=[\s\S]*\bbends\s*=\s*\[)(?=[\s\S]*plt\.bar\s*\(\s*labels\s*,\s*bends\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']bars-veg\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*len\s*\(\s*labels\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.bar(labels, bends) and save it as bars-veg.png."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "totals for the bars",
    "ref": {
      "title": "totals for the bars",
      "text": "Pandas groupby gives the category totals. bar.",
      "code": "totals = df.groupby(\"category\")[\"amount\"].sum()\nprint(list(totals.index))\nprint(totals.tolist())",
      "line": "Pandas groupby gives the category totals"
    },
    "lesson": {
      "lead": "A bar chart often starts from a table. Group the rows by category, then read the labels and heights for the bars.",
      "steps": [
        "Make a table with a category column and an amount column.",
        "Group with df.groupby(\"category\")[\"amount\"].sum().",
        "Read the labels with list(totals.index) and the heights with totals.tolist()."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"category\": [\"food\", \"travel\", \"food\", \"books\"], \"amount\": [10, 4, 6, 7]})\ntotals = df.groupby(\"category\")[\"amount\"].sum()\nprint(\"labels:\", list(totals.index))\nprint(\"heights:\", totals.tolist())",
      "tip": "The group names are in the index, not in a column. list(totals.index) turns them into the plain list plt.bar wants.",
      "output": "labels: ['books', 'food', 'travel']\nheights: [7, 16, 4]"
    },
    "task": "Make {{v:tides}} from {{s:\"category\"}} {{s:\"sweet\"}}, {{s:\"drink\"}}, {{s:\"sweet\"}} and {{s:\"amount\"}} {{n:3}}, {{n:5}}, {{n:4}}. Set {{v:gusts}} to the sum of {{s:\"amount\"}} grouped by {{s:\"category\"}}. Print {{s:\"labels:\"}} with {{fn:list}} of {{v:gusts.index}}, then {{s:\"heights:\"}} with {{fn:totals.tolist}}. Output: {{out:labels: ['drink', 'sweet']\nheights: [5, 7]}}.",
    "expected": "labels: ['drink', 'sweet']\nheights: [5, 7]",
    "hint": "Make tides, set gusts = tides.groupby(\"category\")[\"amount\"].sum(), then print the labels line with list(gusts.index) and the heights line with gusts.tolist().",
    "require": {
      "re": /(?=[\s\S]*\btides\s*=\s*pd\.DataFrame)(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\)\s*\[\s*["']amount["']\s*\]\s*\.sum\s*\(\s*\))(?=[\s\S]*list\s*\(\s*gusts\.index\s*\))(?=[\s\S]*gusts\.tolist\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Group the rows, then use gusts.index and gusts.tolist()."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "bars from a groupby",
    "ref": {
      "title": "bars from a groupby",
      "text": "A groupby total is a Series. index, totals) uses the category names for the x axis and the totals for the bar heights.",
      "code": "totals = df.groupby(\"category\")[\"amount\"].sum()\nplt.bar(totals.index, totals)",
      "line": "A groupby total is a Series"
    },
    "lesson": {
      "lead": "Now draw the Pandas totals. The Series from groupby works directly in plt.bar.",
      "steps": [
        "Group the amount column by category.",
        "Call plt.bar(totals.index, totals).",
        "Save the chart and print the bar count."
      ],
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nmy_tides = pd.DataFrame({\"category\": [\"food\", \"travel\", \"food\", \"books\"], \"amount\": [10, 4, 6, 7]})\ntotals = my_tides.groupby(\"category\")[\"amount\"].sum()\nplt.figure()\nplt.bar(totals.index, totals)\nplt.title(\"Spending by category\")\nplt.savefig(\"category-bars.png\")\nplt.close()\nprint(\"bars:\", len(totals))\nprint(\"saved category-bars.png\")",
      "tip": "totals.index is the list of category names in the groupby order. The Series itself gives the heights.",
      "output": "bars: 3\nsaved category-bars.png"
    },
    "task": "Make {{v:turns}} from {{s:\"category\"}} {{s:\"tea\"}}, {{s:\"coffee\"}}, {{s:\"tea\"}}, {{s:\"coffee\"}} and {{s:\"amount\"}} {{n:2}}, {{n:5}}, {{n:4}}, {{n:2}}. Set {{v:blooms}} to the sum of {{s:\"amount\"}} grouped by {{s:\"category\"}}. Draw bars with {{fn:plt.bar}} using {{v:blooms.index}} and {{v:blooms}}, save it as {{s:\"category-bars.png\"}}, close the figure, and print {{out:bars: 2\nsaved category-bars.png}}.",
    "expected": "bars: 2\nsaved category-bars.png",
    "hint": "Group into blooms, call plt.bar(blooms.index, blooms), save as category-bars.png, close, then print the bar count and receipt.",
    "require": {
      "re": /(?=[\s\S]*\bturns\s*=\s*pd\.DataFrame)(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\)\s*\[\s*["']amount["']\s*\]\s*\.sum\s*\(\s*\))(?=[\s\S]*plt\.bar\s*\(\s*blooms\.index\s*,\s*blooms\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']category-bars\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.bar(blooms.index, blooms)."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "many random numbers",
    "ref": {
      "title": "many random numbers",
      "text": "default_rng(seed) makes a generator. normal(mean, spread, count) picks many numbers around the mean.",
      "code": "rng = np.random.default_rng(7)\nnumbers = rng.normal(50, 10, 400)",
      "line": "Default_rng(seed) makes a generator"
    },
    "lesson": {
      "lead": "A histogram needs many numbers. NumPy can make a large list of random numbers around a mean.",
      "steps": [
        "Make a generator with np.random.default_rng(seed).",
        "Call rng.normal(mean, spread, count) to make many numbers.",
        "Print the count and the mean so you can check the result."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nnumbers = rng.normal(50, 10, 400)\nprint(\"numbers:\", len(numbers))\nprint(\"mean near:\", round(numbers.mean()))",
      "tip": "The mean is the middle, the spread is how wide the numbers go, and the count is how many numbers to pick.",
      "output": "numbers: 400\nmean near: 49"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} using seed {{n:8}}. Set {{v:numbers}} to {{fn:rng.normal}} with mean {{n:30}}, spread {{n:4}} and {{n:300}} numbers. Print {{s:\"numbers:\"}} with {{fn:len}} of {{v:numbers}}, then {{s:\"mean near:\"}} with {{fn:round}} of {{fn:numbers.mean}}. Output: {{out:numbers: 300\nmean near: 30}}.",
    "expected": "numbers: 300\nmean near: 30",
    "hint": "Make rng = np.random.default_rng(8), set numbers = rng.normal(30, 4, 300), then print the count and the rounded mean.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*8\s*\))(?=[\s\S]*rng\.normal\s*\(\s*30\s*,\s*4\s*,\s*300\s*\))(?=[\s\S]*len\s*\(\s*numbers\s*\))(?=[\s\S]*round\s*\(\s*numbers\.mean\s*\(\s*\)\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make the numbers with rng.normal(...)."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "stall stock bars",
    "intro": "Group a small table, draw one bar per stall and save the chart.",
    "task": "Make your own small stock table with {{v:df}} = {{fn:pd.DataFrame}} using the columns {{s:\"stall\"}} and {{s:\"crates\"}}. Pick at least two stall names and at least four rows with your own crate counts. Group by {{s:\"stall\"}} and sum {{s:\"crates\"}} into {{v:totals}}. Print {{s:\"labels:\"}} with the stall names and {{s:\"heights:\"}} with the totals. Draw bars with {{fn:plt.bar}}, save the chart as {{s:\"stall-stock.png\"}} with {{fn:plt.savefig}}, close the figure, and print the number of bars and the saved receipt.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*[\"']stall[\"']\s*\))(?=[\s\S]*sum\s*\(\s*\))(?=[\s\S]*plt\.bar\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*[\"']stall-stock\.png[\"'])(?=[\s\S]*plt\.close\s*\()/,
      "message": "Build the table, sum crates by stall, draw the bars from the totals, then save and close."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a histogram",
    "ref": {
      "title": "a histogram",
      "text": "hist(numbers, bins=10) sorts numbers into bins and draws a bar for each bin. It returns counts, edges and patches; counts says how many numbers fell in each bin.",
      "code": "counts, edges, patches = plt.hist(numbers, bins=10)\nplt.savefig(\"hist.png\")",
      "line": "Hist(numbers, bins=10) sorts numbers into bins and draws a bar for each bin"
    },
    "lesson": {
      "lead": "A histogram shows how many numbers fall in each range. Matplotlib groups the numbers into bins and draws the bars.",
      "steps": [
        "Make the numbers with NumPy.",
        "Call plt.hist(numbers, bins=10).",
        "Save the chart and print the number of bins."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\nnumbers = rng.normal(50, 10, 400)\nplt.figure()\ncounts, edges, patches = plt.hist(numbers, bins=10)\nplt.savefig(\"hist.png\")\nplt.close()\nprint(\"bins:\", len(counts))\nprint(\"saved hist.png\")",
      "tip": "counts holds the height of each bar. edges holds the start and end of each bin.",
      "output": "bins: 10\nsaved hist.png"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} using seed {{n:5}} and set {{v:numbers}} to {{fn:rng.normal}} with mean {{n:12}}, spread {{n:3}} and {{n:160}} numbers. Draw a histogram with {{fn:plt.hist}} and {{s:\"bins\"}} set to {{n:8}}, save it as {{s:\"hist-eight.png\"}}, close the figure, and print {{out:bins: 8\nsaved hist-eight.png}}.",
    "expected": "bins: 8\nsaved hist-eight.png",
    "hint": "Make the numbers, call plt.hist(numbers, bins=8), save as hist-eight.png, close and print the bins line and receipt.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*5\s*\))(?=[\s\S]*rng\.normal\s*\(\s*12\s*,\s*3\s*,\s*160\s*\))(?=[\s\S]*plt\.hist\s*\(\s*numbers\s*,\s*bins\s*=\s*8\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']hist-eight\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.hist(numbers, bins=8)."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "choose the bins",
    "ref": {
      "title": "more bins",
      "text": "The bins argument sets how many bars a histogram has. More bins show more detail; fewer bins make the shape simpler.",
      "code": "plt.hist(numbers, bins=20)",
      "line": "The bins argument sets how many bars a histogram has"
    },
    "lesson": {
      "lead": "The bins setting changes how the histogram looks. Twenty bins show more detail than ten.",
      "steps": [
        "Make the numbers with NumPy.",
        "Call plt.hist(numbers, bins=20).",
        "Save the chart and print the bin count."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\nnumbers = rng.normal(50, 10, 400)\nplt.figure()\nmy_blooms, edges, patches = plt.hist(numbers, bins=20)\nplt.savefig(\"hist20.png\")\nplt.close()\nprint(\"bins:\", len(my_blooms))\nprint(\"saved hist20.png\")",
      "tip": "Same numbers, new bin count. The bars get thinner when you ask for more bins.",
      "output": "bins: 20\nsaved hist20.png"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} using seed {{n:4}} and set {{v:numbers}} to {{fn:rng.normal}} with mean {{n:25}}, spread {{n:5}} and {{n:240}} numbers. Draw a histogram with {{fn:plt.hist}} and {{s:\"bins\"}} set to {{n:6}}, save it as {{s:\"hist-six.png\"}}, close the figure, and print {{out:bins: 6\nsaved hist-six.png}}.",
    "expected": "bins: 6\nsaved hist-six.png",
    "hint": "Make the numbers, call plt.hist(numbers, bins=6), save as hist-six.png, close and print the bins line and receipt.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*4\s*\))(?=[\s\S]*rng\.normal\s*\(\s*25\s*,\s*5\s*,\s*240\s*\))(?=[\s\S]*plt\.hist\s*\(\s*numbers\s*,\s*bins\s*=\s*6\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']hist-six\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use bins=6 in plt.hist."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "the shape of a histogram",
    "ref": {
      "title": "the shape of a histogram",
      "text": "Read a histogram by its bars. The tallest bar is the peak.",
      "code": "peak = max(counts)\nwhere = list(counts).index(peak)",
      "line": "Read a histogram by its bars"
    },
    "lesson": {
      "lead": "The bars tell a story. A bell shape has a tall middle and short tails, so most numbers sit near the mean.",
      "steps": [
        "Draw the histogram and keep counts, edges and patches.",
        "Find the tallest bar with max(counts).",
        "Find its position with list(counts).index(peak)."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\nnumbers = rng.normal(50, 10, 400)\nplt.figure()\ncounts, edges, patches = plt.hist(numbers, bins=10)\nplt.savefig(\"shape.png\")\nplt.close()\npeak = max(counts)\nwhere = list(counts).index(peak)\nprint(\"tallest bar:\", peak)\nprint(\"peak bin:\", where)\nprint(\"saved shape.png\")",
      "tip": "A tall bar near the middle with shorter bars on both sides is a bell shape. The peak bin is where most numbers landed.",
      "output": "tallest bar: 108.0\npeak bin: 5\nsaved shape.png"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} using seed {{n:6}} and set {{v:numbers}} to {{fn:rng.normal}} with mean {{n:100}}, spread {{n:15}} and {{n:500}} numbers. Draw buds, edges and patches with {{fn:plt.hist}} and {{s:\"bins\"}} set to {{n:10}}. Save it as {{s:\"shape-check.png\"}}, close the figure, and print the tallest bar from {{fn:max}} of {{v:buds}}, the peak bin from {{fn:list}} of {{v:buds}} and {{fn:index}}, then the saved receipt. Output: {{out:tallest bar: 110.0\npeak bin: 5\nsaved shape-check.png}}.",
    "expected": "tallest bar: 110.0\npeak bin: 5\nsaved shape-check.png",
    "hint": "Draw the histogram, set peak = max(buds), then print the tallest bar, list(buds).index(peak) as the peak bin, and the receipt.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*6\s*\))(?=[\s\S]*rng\.normal\s*\(\s*100\s*,\s*15\s*,\s*500\s*\))(?=[\s\S]*plt\.hist\s*\(\s*numbers\s*,\s*bins\s*=\s*10\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']shape-check\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*max\s*\(\s*buds\s*\))(?=[\s\S]*list\s*\(\s*buds\s*\)\.index)(?=[\s\S]*print\s*\()/,
      "message": "Use max(buds) and list(buds).index(...)."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "two lines on one chart",
    "ref": {
      "title": "two lines on one chart",
      "text": "plot twice before savefig to put two lines on one figure. The first call draws one line; the second call adds another line to the same chart.",
      "code": "plt.plot(x, y1)\nplt.plot(x, y2)",
      "line": "Plot twice before savefig to put two lines on one figure"
    },
    "lesson": {
      "lead": "One chart can hold two lines. Call plt.plot twice before you save the figure.",
      "steps": [
        "Start one figure.",
        "Call plt.plot for the first line.",
        "Call plt.plot for the second line on the same figure."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_buds = [1, 2, 3, 4]\ny1 = [2, 4, 3, 5]\ny2 = [1, 3, 5, 4]\nplt.figure()\nplt.plot(my_buds, y1)\nplt.plot(my_buds, y2)\nplt.savefig(\"two-lines.png\")\nplt.close()\nprint(\"lines drawn: 2\")\nprint(\"saved two-lines.png\")",
      "tip": "Do not call plt.figure() again between the two plots. That would start a new, empty chart.",
      "output": "lines drawn: 2\nsaved two-lines.png"
    },
    "task": "Make {{v:stems}} as {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{v:y1}} as {{n:3}}, {{n:1}}, {{n:4}}, {{n:2}} and {{v:y2}} as {{n:1}}, {{n:4}}, {{n:2}}, {{n:5}}. Draw both lines on one figure with {{fn:plt.plot}}, save it as {{s:\"two-lines.png\"}}, close the figure, and print {{out:lines drawn: 2\nsaved two-lines.png}}.",
    "expected": "lines drawn: 2\nsaved two-lines.png",
    "hint": "Make one figure, call plt.plot(stems, y1) and plt.plot(stems, y2), save as two-lines.png, close, then print the count and receipt.",
    "require": {
      "re": /(?=[\s\S]*\bstems\s*=\s*\[\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\])(?=[\s\S]*\by1\s*=\s*\[\s*3\s*,\s*1\s*,\s*4\s*,\s*2\s*\])(?=[\s\S]*\by2\s*=\s*\[\s*1\s*,\s*4\s*,\s*2\s*,\s*5\s*\])(?=[\s\S]*plt\.plot\s*\(\s*stems\s*,\s*y1\s*\))(?=[\s\S]*plt\.plot\s*\(\s*stems\s*,\s*y2\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']two-lines\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Call plt.plot twice on one figure."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a name for each line",
    "ref": {
      "title": "a name for each line",
      "text": "plot call. legend() uses it later to name the line.",
      "code": "plt.plot(x, y1, label=\"A\")\nplt.plot(x, y2, label=\"B\")",
      "line": "Plot call"
    },
    "lesson": {
      "lead": "A legend needs names. Give each line a label when you draw it.",
      "steps": [
        "Add label to the first plt.plot call.",
        "Add a different label to the second plt.plot call.",
        "Save the chart and print the labels."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_roots = [1, 2, 3, 4]\ny1 = [2, 4, 3, 5]\ny2 = [1, 3, 5, 4]\nplt.figure()\nplt.plot(my_roots, y1, label=\"A\")\nplt.plot(my_roots, y2, label=\"B\")\nplt.savefig(\"labels.png\")\nplt.close()\nprint(\"labels: A, B\")\nprint(\"saved labels.png\")",
      "tip": "The labels are saved with the lines. Next lesson adds the legend box that shows them.",
      "output": "labels: A, B\nsaved labels.png"
    },
    "task": "Make {{v:roots}} as {{n:1}}, {{n:2}}, {{n:3}}, {{v:y1}} as {{n:4}}, {{n:2}}, {{n:5}} and {{v:y2}} as {{n:1}}, {{n:5}}, {{n:3}}. Draw both lines with {{s:\"label\"}} set to {{s:\"East\"}} on the first and {{s:\"West\"}} on the second, save it as {{s:\"labels-east-west.png\"}}, close the figure, and print {{out:labels: east, west\nsaved labels-east-west.png}}.",
    "expected": "labels: east, west\nsaved labels-east-west.png",
    "hint": "Add label=\"East\" to the first plt.plot call and label=\"West\" to the second, save as labels-east-west.png, close and print the labels line and receipt.",
    "require": {
      "re": /(?=[\s\S]*\broots\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\by1\s*=\s*\[\s*4\s*,\s*2\s*,\s*5\s*\])(?=[\s\S]*\by2\s*=\s*\[\s*1\s*,\s*5\s*,\s*3\s*\])(?=[\s\S]*plt\.plot\s*\([^)]*label\s*=\s*["']East["'][^)]*\))(?=[\s\S]*plt\.plot\s*\([^)]*label\s*=\s*["']West["'][^)]*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']labels-east-west\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Give the two lines labels East and West."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "greenhouse spread histogram",
    "intro": "Draw a seeded histogram, read the peak bin and save the picture.",
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} using a seed you pick, then make {{v:temps}} with {{fn:rng.normal}} using a mean, a spread and a count you pick (at least {{n:100}} numbers). Draw a histogram with {{fn:plt.hist}} and a bin count you choose (at least {{n:4}} bins), keeping {{v:counts}}, {{v:edges}} and {{v:patches}}. Find the peak bin from the counts, save the chart to a PNG file name you choose with {{fn:plt.savefig}}, close the figure, then print the tallest bar count, the peak bin, the edge range of that bin rounded to two places and the saved file name.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\()(?=[\s\S]*\.normal\s*\([^)]*\))(?=[\s\S]*plt\.hist\s*\([^)]*bins\s*=)(?=[\s\S]*plt\.savefig\s*\([^)]*\.png)(?=[\s\S]*plt\.close\s*\()/,
      "message": "Seed a generator, draw normal values, make a histogram with bins=, find the peak, then save a PNG and close."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "the legend",
    "ref": {
      "title": "the legend",
      "text": "plot and draws a small box that tells the reader which line is which.",
      "code": "plt.plot(x, y1, label=\"Scarlet\")\nplt.plot(x, y2, label=\"Teal\")\nplt.legend()",
      "line": "Plot and draws a small box that tells the reader which line is which"
    },
    "lesson": {
      "lead": "A legend puts the line names inside the chart. Labels come first; then plt.legend() shows them.",
      "steps": [
        "Give each line a label in plt.plot.",
        "Call plt.legend().",
        "Save the chart and print the legend line."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_petals = [1, 2, 3, 4]\ny1 = [2, 4, 3, 5]\ny2 = [1, 3, 5, 4]\nplt.figure()\nplt.plot(my_petals, y1, label=\"A\")\nplt.plot(my_petals, y2, label=\"B\")\nplt.legend()\nplt.savefig(\"legend.png\")\nplt.close()\nprint(\"legend: A, B\")\nprint(\"saved legend.png\")",
      "tip": "No labels means nothing to show. plt.legend() reads the labels you gave each line.",
      "output": "legend: A, B\nsaved legend.png"
    },
    "task": "Make {{v:leaves}} as {{n:1}}, {{n:2}}, {{n:3}}, {{v:y1}} as {{n:4}}, {{n:5}}, {{n:3}} and {{v:y2}} as {{n:2}}, {{n:3}}, {{n:6}}. Draw both lines with labels {{s:\"Tea\"}} and {{s:\"Coffee\"}}, add a legend with {{fn:plt.legend}}, save it as {{s:\"legend-tea.png\"}}, close the figure, and print {{out:legend: tea, coffee\nsaved legend-tea.png}}.",
    "expected": "legend: tea, coffee\nsaved legend-tea.png",
    "hint": "Add label=\"Tea\" and label=\"Coffee\" to the plot calls, call plt.legend(), save as legend-tea.png, close and print the legend line and receipt.",
    "require": {
      "re": /(?=[\s\S]*\bleaves\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\by1\s*=\s*\[\s*4\s*,\s*5\s*,\s*3\s*\])(?=[\s\S]*\by2\s*=\s*\[\s*2\s*,\s*3\s*,\s*6\s*\])(?=[\s\S]*label\s*=\s*["']Tea["'])(?=[\s\S]*label\s*=\s*["']Coffee["'])(?=[\s\S]*plt\.legend\s*\(\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']legend-tea\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Label both lines and call plt.legend()."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a scatter from two columns",
    "ref": {
      "title": "a scatter from two columns",
      "text": "scatter(df[\"x\"], df[\"y\"]) draws one dot for each row, using two columns as the dot's x and y. It shows how two numbers move together.",
      "code": "plt.scatter(df[\"height\"], df[\"score\"])",
      "line": "Scatter(df[\"x\"], df[\"y\"]) draws one dot for each row, using two columns as the dot's x and y"
    },
    "lesson": {
      "lead": "A scatter plot puts one dot for each row of a table. Pick two number columns: one for x, one for y.",
      "steps": [
        "Make a Pandas table with two number columns.",
        "Call plt.scatter(df[\"height\"], df[\"score\"]).",
        "Save the chart and print the number of points."
      ],
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"height\": [150, 160, 170, 180], \"score\": [55, 62, 70, 78]})\nplt.figure()\nplt.scatter(df[\"height\"], df[\"score\"])\nplt.savefig(\"scatter.png\")\nplt.close()\nprint(\"points:\", len(df))\nprint(\"saved scatter.png\")",
      "tip": "Each dot is one row of the table. The two columns give the dot's x and y values.",
      "output": "points: 4\nsaved scatter.png"
    },
    "task": "Make {{v:hours}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}} and {{v:score}} as {{n:3}}, {{n:6}}, {{n:5}}, {{n:8}}, {{n:7}}. Make {{v:petals}} from columns {{s:\"hours\"}} and {{s:\"score\"}} with those lists. Draw a scatter of {{s:\"hours\"}} against {{s:\"score\"}} with {{fn:plt.scatter}}, save it as {{s:\"scatter-five.png\"}}, close the figure, and print {{out:points: 5\nsaved scatter-five.png}}.",
    "expected": "points: 5\nsaved scatter-five.png",
    "hint": "Make hours and score lists, set petals = pd.DataFrame({\"hours\": hours, \"score\": score}), call plt.scatter(petals[\"hours\"], petals[\"score\"]), save as scatter-five.png, close, then print len(petals) and the receipt.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\])(?=[\s\S]*\bscore\s*=\s*\[\s*3\s*,\s*6\s*,\s*5\s*,\s*8\s*,\s*7\s*\])(?=[\s\S]*\bpetals\s*=\s*pd\.DataFrame)(?=[\s\S]*plt\.scatter\s*\(\s*petals\s*\[\s*["']hours["']\s*\]\s*,\s*petals\s*\[\s*["']score["']\s*\]\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']scatter-five\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*len\s*\(\s*petals\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw the points with plt.scatter(petals[\"hours\"], petals[\"score\"])."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "which line is higher",
    "ref": {
      "title": "the higher line",
      "text": "To read which line is higher at the right edge, compare the last y value of each line. The line with the bigger last value ends higher.",
      "code": "if y2[-1] > y1[-1]:\n    higher = \"B\"\nelse:\n    higher = \"A\"",
      "line": "To read which line is higher at the right edge, compare the last y value of each line"
    },
    "lesson": {
      "lead": "Reading a chart starts with a simple comparison. Look at the last point of each line to see which ends higher.",
      "steps": [
        "Draw two lines and keep their y lists.",
        "Compare the last values with an if.",
        "Save the chart and print which line ends higher."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_sprouts = [1, 2, 3]\ny1 = [2, 4, 5]\ny2 = [3, 4, 7]\nplt.figure()\nplt.plot(my_sprouts, y1)\nplt.plot(my_sprouts, y2)\nplt.savefig(\"higher.png\")\nplt.close()\nif y2[-1] > y1[-1]:\n    higher = \"B\"\nelse:\n    higher = \"A\"\nprint(\"higher at end:\", higher)\nprint(\"saved higher.png\")",
      "tip": "The last item of a list is y[-1]. Compare the two last items to answer the question.",
      "output": "higher at end: B\nsaved higher.png"
    },
    "task": "Draw {{v:seeds}} as {{n:1}}, {{n:2}}, {{n:3}}, {{v:y1}} as {{n:4}}, {{n:7}}, {{n:6}} and {{v:y2}} as {{n:5}}, {{n:3}}, {{n:8}} on one figure with {{fn:plt.plot}}. Save it as {{s:\"higher-end.png\"}} and close the figure. Use an {{fn:if}} statement to compare the last value of {{v:y1}} with the last value of {{v:y2}}; print {{s:\"higher at end:\"}} with {{s:\"A\"}} when {{v:y1}} is higher and {{s:\"B\"}} otherwise, then print the saved receipt. Output: {{out:higher at end: b\nsaved higher-end.png}}.",
    "expected": "higher at end: b\nsaved higher-end.png",
    "hint": "Draw both lines, save and close. Compare y1[-1] and y2[-1] with an if, print the higher at end line, then print saved higher-end.png.",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\([^)]*\)[\s\S]*plt\.plot\s*\()(?=[\s\S]*if\s+)/,
      "message": "Draw both lines and compare their last values with an if."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "where the peak is",
    "ref": {
      "title": "the peak of a line",
      "text": "The peak is the highest point on a line. index(max(y)) gives its position, counting from 0.",
      "code": "peak = max(y)\nposition = y.index(peak)",
      "line": "The peak is the highest point on a line"
    },
    "lesson": {
      "lead": "The peak is the top of the line. Find the biggest y value and its position.",
      "steps": [
        "Draw the line and keep the y list.",
        "Find the biggest value with max(y).",
        "Find its position with y.index(max(y))."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_berries = [10, 20, 30, 40, 50]\ny = [2, 5, 9, 4, 3]\nplt.figure()\nplt.plot(my_berries, y, \"o-\")\nplt.savefig(\"peak.png\")\nplt.close()\npeak = max(y)\nposition = y.index(peak)\nprint(\"peak y:\", peak)\nprint(\"position:\", position)\nprint(\"saved peak.png\")",
      "tip": "The position starts at 0. The second item in the list has position 1.",
      "output": "peak y: 9\nposition: 2\nsaved peak.png"
    },
    "task": "Draw {{v:sprouts}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}} and {{v:berries}} as {{n:4}}, {{n:8}}, {{n:6}}, {{n:9}}, {{n:5}} with the style {{s:\"o-\"}}. Save it as {{s:\"peak-y.png\"}} and close the figure. Print {{s:\"peak y:\"}} with {{fn:max}} of {{v:berries}}, then {{s:\"position:\"}} with the index of that peak from {{fn:y.index}}, then the saved receipt. Output: {{out:peak y: 9\nposition: 3\nsaved peak-y.png}}.",
    "expected": "peak y: 9\nposition: 3\nsaved peak-y.png",
    "hint": "Draw the line, save and close. Set peak = max(berries), print peak, berries.index(peak), and saved peak-y.png.",
    "require": {
      "re": /(?=[\s\S]*\bsprouts\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\])(?=[\s\S]*\bberries\s*=\s*\[\s*4\s*,\s*8\s*,\s*6\s*,\s*9\s*,\s*5\s*\])(?=[\s\S]*plt\.plot\s*\(\s*sprouts\s*,\s*berries\s*,\s*["']o-["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']peak-y\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*max\s*\(\s*berries\s*\))(?=[\s\S]*berries\.index\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use max(berries) and berries.index(peak)."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "the x value at the peak",
    "ref": {
      "title": "the x value at the peak",
      "text": "Once you know the position of the peak, read the x value at that position: x[position]. The pair (x at the peak, y at the peak) tells you where the line is highest.",
      "code": "position = y.index(max(y))\nprint(x[position], max(y))",
      "line": "Once you know the position of the peak, read the x value at that position: x[position]"
    },
    "lesson": {
      "lead": "The peak's position points to its x value as well. Use the same position in the x list.",
      "steps": [
        "Draw the line with its x and y lists.",
        "Find the peak position with y.index(max(y)).",
        "Read the x value with x[position]."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [10, 20, 30, 40, 50]\ny = [2, 5, 9, 4, 3]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"peak-x.png\")\nplt.close()\nposition = y.index(max(y))\nprint(\"peak at x:\", x[position], \"y:\", y[position])\nprint(\"saved peak-x.png\")",
      "tip": "The lists line up by position. If the peak is at y[2], then its x value is x[2].",
      "output": "peak at x: 30 y: 9\nsaved peak-x.png"
    },
    "task": "Draw {{v:x}} as {{n:5}}, {{n:10}}, {{n:15}}, {{n:20}} and {{v:y}} as {{n:1}}, {{n:4}}, {{n:2}}, {{n:6}} with the style {{s:\"o-\"}}. Save it as {{s:\"peak-x.png\"}} and close the figure. Find {{v:position}} as the index of the peak in {{v:y}}, then print {{s:\"peak at x:\"}} with the x value, {{s:\"y:\"}} with the y value, and the saved receipt. Output: {{out:peak at x: 20 y: 6\nsaved peak-x.png}}.",
    "expected": "peak at x: 20 y: 6\nsaved peak-x.png",
    "hint": "Draw the line, save and close. Set position = y.index(max(y)), then print the peak x, peak y and saved receipt.",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*\[\s*5\s*,\s*10\s*,\s*15\s*,\s*20\s*\])(?=[\s\S]*\by\s*=\s*\[\s*1\s*,\s*4\s*,\s*2\s*,\s*6\s*\])(?=[\s\S]*plt\.plot\s*\(\s*x\s*,\s*y\s*,\s*["']o-["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']peak-x\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*x\s*\[\s*position\s*\])(?=[\s\S]*y\s*\[\s*position\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Get the x value with x[position]."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "rainfall harvest scatter",
    "intro": "Plot a scatter with a label and legend, then report the peak harvest row.",
    "task": "Make {{v:df}} with {{fn:pd.DataFrame}} using columns {{s:\"rain\"}} and {{s:\"harvest\"}} with values you pick: at least four pairs of rain and harvest numbers. Draw a scatter of {{s:\"rain\"}} against {{s:\"harvest\"}} with {{fn:plt.scatter}} and a label you choose, using the {{v:df}} columns. Add your own title with {{fn:plt.title}}, your own x label with {{fn:plt.xlabel}}, your own y label with {{fn:plt.ylabel}}, a legend with {{fn:plt.legend}} and the grid with {{fn:plt.grid}}. Save the chart to a PNG file name you choose with {{fn:plt.savefig}}, close the figure, then find the row with the largest harvest and print the point count, the rain at that peak followed by {{s:\"mm\"}}, the peak harvest followed by {{s:\"kg\"}}, and the saved file name.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*plt\.scatter\s*\([^)]*label\s*=\s*[\"'][^\"']+[\"'])(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.xlabel\s*\()(?=[\s\S]*plt\.ylabel\s*\()(?=[\s\S]*plt\.legend\s*\()(?=[\s\S]*plt\.grid\s*\()(?=[\s\S]*plt\.savefig\s*\([^)]*\.png)(?=[\s\S]*plt\.close\s*\()/,
      "message": "Scatter rain against harvest with a label and legend, add titles and grid, then save a PNG and report the peak."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "what a flat line means",
    "ref": {
      "title": "a flat line",
      "text": "A flat line stays at the same y value at every point. Check it with max(y) == min(y); when True, the line is level and the level is that y value.",
      "code": "flat = max(y) == min(y)\nprint(\"flat:\", flat, \"level:\", y[0])",
      "line": "A flat line stays at the same y value at every point"
    },
    "lesson": {
      "lead": "A flat line does not rise or fall. Every point has the same y value, so the biggest and the smallest are equal.",
      "steps": [
        "Draw the horizontal line.",
        "Check max(y) == min(y) to see if it is flat.",
        "Print whether it is flat and its level."
      ],
      "code": "import matplotlib.pyplot as plt\nmy_grapes = [1, 2, 3, 4]\ny = [4, 4, 4, 4]\nplt.figure()\nplt.plot(my_grapes, y, \"o-\")\nplt.savefig(\"flat.png\")\nplt.close()\nflat = max(y) == min(y)\nprint(\"flat:\", flat)\nprint(\"level:\", y[0])\nprint(\"saved flat.png\")",
      "tip": "A flat line means the value stays the same across all the points. There is no change from start to end.",
      "output": "flat: True\nlevel: 4\nsaved flat.png"
    },
    "task": "Draw {{v:grapes}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}} and a flat line at your favourite level, using the same number repeated {{n:5}} times, with the style {{s:\"o-\"}}. Save it as {{s:\"flat-line.png\"}}, close the figure, and print {{s:\"flat:\"}} with whether the maximum equals the minimum and {{s:\"level:\"}} with your level.",
    "expected": "",
    "hint": "Choose a level, make y as that number repeated five times, draw with \"o-\", save as flat-line.png, close and print flat: and level: with your number.",
    "require": {
      "re": /(?=[\s\S]*\bgrapes\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*,\s*5\s*\])(?=[\s\S]*plt\.plot\s*\([^)]*["']o-["'])(?=[\s\S]*max\s*\([^)]*\)\s*==\s*min\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*["']flat-line\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw the flat line with plt.plot, save it with plt.savefig and print your result."
    },
    "open": true
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "the tallest bar",
    "ref": {
      "title": "the tallest bar",
      "text": "In a bar chart, the tallest bar is the biggest value. tolist().",
      "code": "totals = df.groupby(\"category\")[\"amount\"].sum()\nlabels = list(totals.index)\nheights = totals.tolist()\nmy_pears = max(heights)",
      "line": "In a bar chart, the tallest bar is the biggest value"
    },
    "lesson": {
      "lead": "Reading a bar chart is like reading a row of numbers. Find the tallest bar and its label.",
      "steps": [
        "Make the category totals with groupby.",
        "Draw the bars and keep labels and heights.",
        "Find the tallest bar with max(heights)."
      ],
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nmy_olives = pd.DataFrame({\"category\": [\"food\", \"travel\", \"food\", \"books\"], \"amount\": [10, 4, 6, 7]})\ntotals = my_olives.groupby(\"category\")[\"amount\"].sum()\nlabels = list(totals.index)\nheights = totals.tolist()\nplt.figure()\nplt.bar(labels, heights)\nplt.savefig(\"tallest.png\")\nplt.close()\nmy_figs = max(heights)\nwhere = heights.index(my_figs)\nprint(\"tallest bar:\", labels[where], my_figs)\nprint(\"saved tallest.png\")",
      "tip": "The tallest bar can be in the middle of the chart. Its label tells you which category it is.",
      "output": "tallest bar: food 16\nsaved tallest.png"
    },
    "task": "Make {{v:olives}} from {{s:\"category\"}} {{s:\"food\"}}, {{s:\"books\"}}, {{s:\"travel\"}}, {{s:\"food\"}} and {{s:\"amount\"}} {{n:10}}, {{n:7}}, {{n:4}}, {{n:6}}. Set {{v:figs}} to the sum of {{s:\"amount\"}} grouped by {{s:\"category\"}}, then make {{v:labels}} and {{v:heights}}. Draw bars with {{fn:plt.bar}}, save it as {{s:\"tallest-bar.png\"}}, close the figure, and print the tallest bar with its height, then the saved receipt. Output: {{out:tallest bar: food 16\nsaved tallest-bar.png}}.",
    "expected": "tallest bar: food 16\nsaved tallest-bar.png",
    "hint": "Group the amounts, draw the bars, save and close, then print labels[heights.index(max(heights))], max(heights) and the receipt.",
    "require": {
      "re": /(?=[\s\S]*\bolives\s*=\s*pd\.DataFrame)(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\)\s*\[\s*["']amount["']\s*\]\s*\.sum\s*\(\s*\))(?=[\s\S]*labels\s*=\s*list\s*\(\s*figs\.index\s*\))(?=[\s\S]*heights\s*=\s*figs\.tolist\s*\(\s*\))(?=[\s\S]*plt\.bar\s*\(\s*labels\s*,\s*heights\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']tallest-bar\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*max\s*\(\s*heights\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw the bars and find the tallest with max(heights)."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "the start and end of a line",
    "ref": {
      "title": "the start and end of a line",
      "text": "Read the start and the end of a line from the first and last points: (x[0], y[0]) and (x[-1], y[-1]).",
      "code": "print(\"start:\", (x[0], y[0]))\nprint(\"end:\", (x[-1], y[-1]))",
      "line": "Read the start and the end of a line from the first and last points: (x[0], y[0]) and (x[-1],…"
    },
    "lesson": {
      "lead": "The ends of a line often tell the main story. Read the first point and the last point.",
      "steps": [
        "Draw the line with its x and y lists.",
        "Read the first pair with x[0] and y[0].",
        "Read the last pair with x[-1] and y[-1]."
      ],
      "code": "import matplotlib.pyplot as plt\nx = [1, 2, 3, 4, 5]\ny = [3, 5, 7, 6, 8]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"start-end.png\")\nplt.close()\nprint(\"start:\", (x[0], y[0]))\nprint(\"end:\", (x[-1], y[-1]))\nprint(\"saved start-end.png\")",
      "tip": "The index 0 is the first item. The index -1 is the last item.",
      "output": "start: (1, 3)\nend: (5, 8)\nsaved start-end.png"
    },
    "task": "Draw {{v:x}} as {{n:3}}, {{n:6}}, {{n:9}}, {{n:12}} and {{v:y}} as {{n:4}}, {{n:7}}, {{n:5}}, {{n:10}} with the style {{s:\"o-\"}}. Save it as {{s:\"start-end-two.png\"}} and close the figure. Print the start pair from the first x and y values, the end pair from the last x and y values, then the saved receipt. Output: {{out:start: (3, 4)\nend: (12, 10)\nsaved start-end-two.png}}.",
    "expected": "start: (3, 4)\nend: (12, 10)\nsaved start-end-two.png",
    "hint": "Draw, save and close. Print the tuples (x[0], y[0]) and (x[-1], y[-1]) with their start and end labels, then the receipt.",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*\[\s*3\s*,\s*6\s*,\s*9\s*,\s*12\s*\])(?=[\s\S]*\by\s*=\s*\[\s*4\s*,\s*7\s*,\s*5\s*,\s*10\s*\])(?=[\s\S]*plt\.plot\s*\(\s*x\s*,\s*y\s*,\s*["']o-["']\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']start-end-two\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*x\s*\[\s*0\s*\])(?=[\s\S]*y\s*\[\s*-1\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Use y[-1] for the end value."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "saving a chart",
    "ref": {
      "title": "saving a chart",
      "text": "png\") writes the current figure to a PNG file. exists after saving.",
      "code": "import os\nplt.savefig(\"steps.png\")\nprint(os.path.exists(\"steps.png\"))",
      "line": "Png\") writes the current figure to a PNG file"
    },
    "lesson": {
      "lead": "Saving the figure gives you a real picture file. Use os.path.exists to check that the file is there.",
      "steps": [
        "Draw the chart.",
        "Save it with plt.savefig(\"steps.png\").",
        "Check os.path.exists and print the result."
      ],
      "code": "import os\nimport matplotlib.pyplot as plt\nplt.figure()\nplt.plot([1, 2, 3], [2, 5, 3])\nplt.savefig(\"steps.png\")\nplt.close()\nprint(\"saved steps.png\")\nprint(\"exists:\", os.path.exists(\"steps.png\"))",
      "tip": "The PNG file stays in the browser's file system while the page is open, just like the text files from the Files unit.",
      "output": "saved steps.png\nexists: True"
    },
    "task": "Draw a line with {{v:plums}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:pears}} as {{n:4}}, {{n:2}}, {{n:5}}. Save it as {{s:\"chart-saved.png\"}} with {{fn:plt.savefig}}, close the figure, and print the saved line, then {{s:\"exists:\"}} with {{fn:os.path.exists}} for that file. Output: {{out:saved chart-saved.png\nexists: true}}.",
    "expected": "saved chart-saved.png\nexists: true",
    "hint": "Draw the chart, call plt.savefig(\"chart-saved.png\"), close, then print the saved line and os.path.exists(\"chart-saved.png\").",
    "require": {
      "re": /(?=[\s\S]*\bplums\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\bpears\s*=\s*\[\s*4\s*,\s*2\s*,\s*5\s*\])(?=[\s\S]*plt\.plot\s*\(\s*plums\s*,\s*pears\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']chart-saved\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*os\.path\.exists\s*\(\s*["']chart-saved\.png["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Save the chart with plt.savefig(\"chart-saved.png\")."
    }
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "jugs by room bars",
    "intro": "Sum jugs by room, draw a titled bar chart and check the saved file.",
    "task": "Make {{v:df}} with {{fn:pd.DataFrame}} using columns {{s:\"room\"}} and {{s:\"jugs\"}}. Pick your own room names and your own jug counts, with at least two rooms and at least four rows. Sum {{s:\"jugs\"}} by {{s:\"room\"}} into {{v:totals}}, then set {{v:labels}} and {{v:heights}}. Draw bars with {{fn:plt.bar}} and your own title with {{fn:plt.title}}, save the chart as {{s:\"jug-bars.png\"}} with {{fn:plt.savefig}} and close the figure with {{fn:plt.close}}. Print the tallest bar with its room name and height, whether the file exists with {{fn:os.path.exists}}, and the saved receipt.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*[\"']room[\"']\s*\))(?=[\s\S]*plt\.bar\s*\()(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*[\"']jug-bars\.png[\"'])(?=[\s\S]*plt\.close\s*\()(?=[\s\S]*os\.path\.exists\s*\()/,
      "message": "Sum jugs by room, draw the titled bar chart, save and close it, then report the tallest bar and file check."
    },
    "open": true
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "saving inside a folder",
    "ref": {
      "title": "a chart in a folder",
      "text": "savefig. exists.",
      "code": "os.makedirs(\"charts\", exist_ok=True)\npath = os.path.join(\"charts\", \"steps.png\")\nplt.savefig(path)",
      "line": "Savefig"
    },
    "lesson": {
      "lead": "Charts stay tidy in their own folder. Build the path with the file tools, then save to it.",
      "steps": [
        "Make the folder with os.makedirs(..., exist_ok=True).",
        "Build the file path with os.path.join.",
        "Give the path to plt.savefig and check it exists."
      ],
      "code": "import os\nimport matplotlib.pyplot as plt\nos.makedirs(\"charts\", exist_ok=True)\npath = os.path.join(\"charts\", \"steps.png\")\nplt.figure()\nplt.plot([1, 2, 3], [2, 5, 3])\nplt.savefig(path)\nplt.close()\nprint(\"path:\", path)\nprint(\"exists:\", os.path.exists(path))",
      "tip": "Save and path tools work together. The folder must exist before the picture file is written.",
      "output": "path: charts/steps.png\nexists: True"
    },
    "task": "Make the folder {{s:\"charts-folder-two\"}} with {{fn:os.makedirs}} and {{s:\"exist_ok\"}} set to {{s:\"True\"}}. Build {{v:path}} with {{fn:os.path.join}} from the folder and {{s:\"line.png\"}}. Draw {{v:my_peaks}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:my_valleys}} as {{n:3}}, {{n:4}}, {{n:2}}, save the chart to {{v:path}}, close the figure, and print the path and whether the file exists with {{fn:os.path.exists}}. Output: {{out:path: charts-folder-two/line.png\nexists: true}}.",
    "expected": "path: charts-folder-two/line.png\nexists: true",
    "hint": "Create the folder, build path = os.path.join(\"charts-folder-two\", \"line.png\"), draw and save to path, then print the path line and exists line.",
    "require": {
      "re": /(?=[\s\S]*os\.makedirs\s*\([^)]*charts-folder-two[^)]*exist_ok\s*=\s*True)(?=[\s\S]*\bpath\s*=\s*os\.path\.join\s*\([^)]*["']line\.png["']\s*\))(?=[\s\S]*\bmy_peaks\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\bmy_valleys\s*=\s*\[\s*3\s*,\s*4\s*,\s*2\s*\])(?=[\s\S]*plt\.plot\s*\(\s*my_peaks\s*,\s*my_valleys\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*path\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*os\.path\.exists\s*\(\s*path\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build the file path with os.path.join(\"charts-folder-two\", \"line.png\")."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "checking the saved file",
    "ref": {
      "title": "the saved chart name",
      "text": "basename(path) gives the file name at the end of a path. splitext(path) splits it into the name and the extension.",
      "code": "print(os.path.basename(path))\nprint(os.path.splitext(path))",
      "line": "Basename(path) gives the file name at the end of a path"
    },
    "lesson": {
      "lead": "When a chart is saved, check its name and extension. The path tools split the folder, the name and the .png ending.",
      "steps": [
        "Make a folder and save a chart inside it.",
        "Read the file name with os.path.basename(path).",
        "Split the name and extension with os.path.splitext(path)."
      ],
      "code": "import os\nimport matplotlib.pyplot as plt\nos.makedirs(\"chart-check\", exist_ok=True)\npath = os.path.join(\"chart-check\", \"steps.png\")\nplt.figure()\nplt.plot([1, 2, 3], [3, 5, 4])\nplt.savefig(path)\nplt.close()\nprint(\"name:\", os.path.basename(path))\nprint(\"parts:\", os.path.splitext(path))\nprint(\"exists:\", os.path.exists(path))",
      "tip": "basename keeps the extension. splitext cuts it off into a second item.",
      "output": "name: steps.png\nparts: ('chart-check/steps', '.png')\nexists: True"
    },
    "task": "Make the folder {{s:\"chart-info-two\"}} and build {{v:path}} with {{fn:os.path.join}} from the folder and {{s:\"sales.png\"}}. Draw {{v:my_ridges}} as {{n:1}}, {{n:2}}, {{n:3}} and {{v:my_slopes}} as {{n:2}}, {{n:4}}, {{n:3}}, save the chart to {{v:path}}, close the figure. Print {{s:\"name:\"}} with {{fn:os.path.basename}}, {{s:\"parts:\"}} with {{fn:os.path.splitext}}, then {{s:\"exists:\"}} with {{fn:os.path.exists}}. Output: {{out:name: sales.png\nparts: ('chart-info-two/sales', '.png')\nexists: true}}.",
    "expected": "name: sales.png\nparts: ('chart-info-two/sales', '.png')\nexists: true",
    "hint": "Create the folder and path, save the chart, then print basename, splitext and exists.",
    "require": {
      "re": /(?=[\s\S]*os\.makedirs\s*\([^)]*chart-info-two[^)]*exist_ok\s*=\s*True)(?=[\s\S]*\bpath\s*=\s*os\.path\.join\s*\([^)]*["']sales\.png["']\s*\))(?=[\s\S]*\bmy_ridges\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\])(?=[\s\S]*\bmy_slopes\s*=\s*\[\s*2\s*,\s*4\s*,\s*3\s*\])(?=[\s\S]*plt\.plot\s*\(\s*my_ridges\s*,\s*my_slopes\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*path\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*os\.path\.basename\s*\(\s*path\s*\))(?=[\s\S]*os\.path\.splitext\s*\(\s*path\s*\))(?=[\s\S]*os\.path\.exists\s*\(\s*path\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Print the split path with os.path.splitext(path)."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "listing the saved files",
    "ref": {
      "title": "listing a chart folder",
      "text": "listdir(folder) gives the names of the files in a folder. listdir(folder)) puts them in a clear order.",
      "code": "print(sorted(os.listdir(\"charts-list\")))",
      "line": "Listdir(folder) gives the names of the files in a folder"
    },
    "lesson": {
      "lead": "A folder can hold several charts. List the folder to see the saved names, in order.",
      "steps": [
        "Make a folder for the charts.",
        "Save two charts into it with plt.savefig.",
        "Print sorted(os.listdir(folder))."
      ],
      "code": "import os\nimport matplotlib.pyplot as plt\nfolder = \"charts-list\"\nos.makedirs(folder, exist_ok=True)\nplt.figure()\nplt.plot([1, 2, 3])\nplt.savefig(os.path.join(folder, \"first.png\"))\nplt.close()\nplt.figure()\nplt.plot([3, 2, 4])\nplt.savefig(os.path.join(folder, \"second.png\"))\nplt.close()\nprint(\"files:\", sorted(os.listdir(folder)))",
      "tip": "os.listdir gives the file names only, not the folder name. sorted puts them in alphabetical order.",
      "output": "files: ['first.png', 'second.png']"
    },
    "task": "Make the folder {{s:\"pics-list-two\"}} with {{fn:os.makedirs}} and {{s:\"exist_ok\"}} set to {{s:\"True\"}}. Save one line chart to {{s:\"pics-list-two/a.png\"}} and another to {{s:\"pics-list-two/b.png\"}}, closing each figure. Print {{s:\"files:\"}} with {{fn:sorted}} and {{fn:os.listdir}} for the folder. Output: {{out:files: ['a.png', 'b.png']}}.",
    "expected": "files: ['a.png', 'b.png']",
    "hint": "Create the folder, draw and save each chart with plt.savefig(os.path.join(...)), close each figure, then print sorted(os.listdir(\"pics-list-two\")).",
    "require": {
      "re": /(?=[\s\S]*os\.makedirs\s*\([^)]*pics-list-two[^)]*exist_ok\s*=\s*True)(?=[\s\S]*plt\.savefig\s*\([^)]*a\.png[^)]*\))(?=[\s\S]*plt\.savefig\s*\([^)]*b\.png[^)]*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*sorted\s*\(\s*os\.listdir\s*\(\s*["']pics-list-two["']\s*\)\s*\))(?=[\s\S]*print\s*\()/,
      "message": "List the saved files with sorted(os.listdir(\"pics-list-two\"))."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "the saved chart report",
    "ref": {
      "title": "the saved chart report",
      "text": "A saved chart report puts the pieces together: draw a titled chart with axis labels, a grid and a colour, save it inside a folder, check its path parts and list the folder.",
      "code": "plt.title(\"Weekly steps\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Steps\")\nplt.grid(True)\nplt.savefig(path)",
      "line": "A saved chart report puts the pieces together: draw a titled chart with axis labels, a grid…"
    },
    "lesson": {
      "lead": "Put the chart pieces together. Draw, label, save into a folder, check the path, and list what the folder holds.",
      "steps": [
        "Make a folder and build the file path.",
        "Draw a line with dots, a title, axis labels, a colour and a grid.",
        "Save it, print its path parts, and list the folder."
      ],
      "code": "import os\nimport matplotlib.pyplot as plt\nfolder = \"charts-report\"\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, \"report.png\")\nplt.figure()\nplt.plot([1, 2, 3, 4], [3, 5, 4, 7], \"o-\", color=\"orange\", linewidth=3)\nplt.title(\"Weekly steps\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Steps\")\nplt.grid(True)\nplt.savefig(path)\nplt.close()\nprint(\"saved:\", path)\nprint(\"name:\", os.path.basename(path))\nprint(\"parts:\", os.path.splitext(path))\nprint(\"files:\", sorted(os.listdir(folder)))",
      "tip": "This is a finished chart file: it has a picture, labels a reader can understand, and a folder you can list.",
      "output": "saved: charts-report/report.png\nname: report.png\nparts: ('charts-report/report', '.png')\nfiles: ['report.png']"
    },
    "task": "Make the folder {{s:\"report-out-two\"}} and {{v:path}} with {{fn:os.path.join}} from the folder and {{s:\"trend.png\"}}. Draw {{v:x}} as {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}} and {{v:y}} as {{n:2}}, {{n:4}}, {{n:3}}, {{n:6}} with the style {{s:\"o-\"}}, {{s:\"color\"}} set to {{s:\"teal\"}} and {{s:\"linewidth\"}} set to {{n:2}}. Add the title {{s:\"Trend\"}}, the x label {{s:\"Day\"}}, the y label {{s:\"Value\"}} and the grid, using the matching pyplot functions. Save it to {{v:path}}, close the figure, and print the saved path, name, parts and files as shown. Output: {{out:saved: report-out-two/trend.png\nname: trend.png\nparts: ('report-out-two/trend', '.png')\nfiles: ['trend.png']}}.",
    "expected": "saved: report-out-two/trend.png\nname: trend.png\nparts: ('report-out-two/trend', '.png')\nfiles: ['trend.png']",
    "hint": "Create the folder and path, draw and label the chart, save it to path, close, then print saved, basename, splitext and sorted(os.listdir(folder)).",
    "require": {
      "re": /(?=[\s\S]*os\.makedirs\s*\([^)]*report-out-two[^)]*exist_ok\s*=\s*True)(?=[\s\S]*\bpath\s*=\s*os\.path\.join\s*\([^)]*["']trend\.png["']\s*\))(?=[\s\S]*\bx\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*,\s*4\s*\])(?=[\s\S]*\by\s*=\s*\[\s*2\s*,\s*4\s*,\s*3\s*,\s*6\s*\])(?=[\s\S]*plt\.plot\s*\([^)]*x\s*,\s*y[^)]*["']o-["'][^)]*color\s*=\s*["']teal["'][^)]*linewidth\s*=\s*2)(?=[\s\S]*plt\.title\s*\(\s*["']Trend["']\s*\))(?=[\s\S]*plt\.xlabel\s*\(\s*["']Day["']\s*\))(?=[\s\S]*plt\.ylabel\s*\(\s*["']Value["']\s*\))(?=[\s\S]*plt\.grid\s*\(\s*True\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*path\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*os\.path\.basename\s*\(\s*path\s*\))(?=[\s\S]*os\.path\.splitext\s*\(\s*path\s*\))(?=[\s\S]*os\.listdir\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Save the chart to the folder path and list the folder with os.listdir."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "market stall chart report",
    "intro": "Group baskets by stall, save a chart in a folder and print the report.",
    "task": "Build your own market stall table with {{v:df}} = {{fn:pd.DataFrame}} using columns {{s:\"stall\"}} and {{s:\"baskets\"}}: pick at least two stall names and at least five rows with your own basket counts. Sum {{s:\"baskets\"}} by {{s:\"stall\"}} into {{v:totals}}. Draw bars with {{fn:plt.bar}} and your own title with {{fn:plt.title}}, your own x label with {{fn:plt.xlabel}}, your own y label with {{fn:plt.ylabel}} and the grid on with {{fn:plt.grid}}. Make the folder {{s:\"market-out\"}} with {{fn:os.makedirs}} and {{s:\"exist_ok\"}} set to True, build {{v:path}} with {{fn:os.path.join}} for {{s:\"baskets.png\"}}, save the chart to {{v:path}} with {{fn:plt.savefig}}, and close the figure. Print the number of bars, the tallest bar, the saved path, its name with {{fn:os.path.basename}}, its parts with {{fn:os.path.splitext}}, the sorted folder listing, whether the file exists, and a final line with the total baskets.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*[\"']stall[\"']\s*\))(?=[\s\S]*plt\.bar\s*\()(?=[\s\S]*plt\.title\s*\()(?=[\s\S]*plt\.xlabel\s*\()(?=[\s\S]*plt\.ylabel\s*\()(?=[\s\S]*plt\.grid\s*\()(?=[\s\S]*os\.makedirs\s*\()(?=[\s\S]*os\.path\.join\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*path)(?=[\s\S]*plt\.close\s*\()(?=[\s\S]*os\.path\.basename\s*\()(?=[\s\S]*os\.path\.splitext\s*\()(?=[\s\S]*os\.listdir\s*\()/,
      "message": "Group baskets by stall, draw and save the titled bar chart in the folder, then print the file and report lines."
    },
    "open": true
  }
];
