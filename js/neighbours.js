// Counting Neighbours to Predict: fixed labelled tables, math.sqrt distances,
// sorted nearest rows, first k slices, plain dict majority votes and ties,
// z-score scaling, three-feature loops, 200-point cost, held-out accuracy,
// matplotlib scatter charts and a 15-row hours and score project.
// 33 lessons, six challenges and the exit last. All tables are fixed.

export const NEIGHBOURS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "nearest answer",
    "ref": {
      "title": "nearest examples",
      "text": "A new point takes the answer of the points closest to it. Look at the labelled examples, find the nearest one, and copy its label to the new point.",
      "code": "points = [{\"x\": 1, \"label\": \"low\"}, {\"x\": 2, \"label\": \"low\"}, {\"x\": 8, \"label\": \"high\"}, {\"x\": 9, \"label\": \"high\"}]\nquery_x = 2.4\nnearest = min(points, key=lambda p: abs(p[\"x\"] - query_x))\nprint(nearest[\"label\"])",
      "line": "A new point takes the answer of the points closest to it"
    },
    "lesson": {
      "lead": "A new point takes the answer of the points closest to it. Look at the labelled examples, find the nearest one, and copy its label to the new point.",
      "steps": [
        "Store 4 one-number points: 1 and 2 are low, 8 and 9 are high.",
        "Set query_x = 2.4. Loop over points, compute gap = abs(p[\"x\"] - query_x), and keep the smallest gap and its point.",
        "Print the query, the nearest point and its label as the answer."
      ],
      "code": "points = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 8, \"label\": \"high\"},\n    {\"x\": 9, \"label\": \"high\"}\n]\nquery_x = 2.4\nnearest = None\npath = None\nfor p in points:\n    gap = abs(p[\"x\"] - query_x)\n    if path is None or gap < path:\n        path = gap\n        nearest = p\nprint(\"query x:\", query_x)\nprint(\"nearest point:\", nearest)\nprint(\"answer:\", nearest[\"label\"])",
      "tip": "The new point at 2.4 is closest to 2, which is labelled low. So the new point gets the answer low. The distance from 2.4 to 2 is 0.4, smaller than 0.6 to 1 or 5.6 to 8.",
      "output": "query x: 2.4\nnearest point: {'x': 2, 'label': 'low'}\nanswer: low\n"
    },
    "task": "Use the four points from the lesson: x {{n:1}} and {{n:2}} are low, and x {{n:8}} and {{n:9}} are high. Set {{v:query_x}} to {{n:5.4}}. Loop over {{v:points}} and keep the point with the smallest {{v:gap}}, where {{v:gap}} is the absolute x gap from {{v:query_x}}. Print the query x, the nearest x and its label. {{out:query x: 5.4\\nnearest x: 8\\nanswer: high}}",
    "expected": "query x: 5.4\nnearest x: 8\nanswer: high",
    "hint": "Start best = None and nearest = None. Replace both when gap is smaller than best.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*query_x = 5\.4)(?=[^]*gap = abs\(p\["x"\] - query_x\))(?=[^]*nearest = p)(?=[^]*print\("answer:", nearest\["label"\]\))/,
      "message": "Find the nearest one-number point with a loop over absolute gaps and print its label.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "distance by hand",
    "ref": {
      "title": "distance with math.sqrt",
      "text": "For two rows of two numbers, subtract each coordinate, square the gaps, add them and take the square root with math.sqrt. From (1, 2) to (4, 6): dx = -3, dy = -4, 9 + 16 = 25, and the square root is 5.0.",
      "code": "import math\nax, ay = 1, 2\nbx, by = 4, 6\ndx = bx - ax\ndy = by - ay\nsquared = dx ** 2 + dy ** 2\nd = math.sqrt(squared)\nprint(dx, dy, squared, d)",
      "line": "For two rows of two numbers, subtract each coordinate, square the gaps, add them and take the square root with math.sqrt"
    },
    "lesson": {
      "lead": "For two rows of two numbers, subtract each coordinate, square the gaps, add them and take the square root with math.sqrt. From (1, 2) to (4, 6): dx = -3, dy = -4, 9 + 16 = 25, and the square root is 5.0.",
      "steps": [
        "Import math and store ax, ay = 1, 2 and bx, by = 4, 6.",
        "Compute dx = bx - ax and dy = by - ay.",
        "Compute squared = dx ** 2 + dy ** 2 and d = math.sqrt(squared), then print dx, dy, squared and d."
      ],
      "code": "import math\nax, ay = 1, 2\nbx, by = 4, 6\ndx = bx - ax\ndy = by - ay\nsquared = dx ** 2 + dy ** 2\nd = math.sqrt(squared)\nprint(\"dx:\", dx)\nprint(\"dy:\", dy)\nprint(\"squared:\", squared)\nprint(\"distance:\", d)",
      "tip": "dx is -3 and dy is -4. Their squares are 9 and 16, so squared is 25 and the distance is 5.0. Both gaps are squared, so the order of the two points does not matter.",
      "output": "dx: 3\ndy: 4\nsquared: 25\ndistance: 5.0\n"
    },
    "task": "Use the points with x {{n:0}}, y {{n:1}} and x {{n:5}}, y {{n:13}}. Compute {{v:dx}}, {{v:dy}}, {{v:squared}} and {{v:probe}} with {{fn:math.sqrt}}. Print both gaps, the squared total and the distance. {{out:dx: 5\\ndy: 12\\nsquared: 169\\ndistance: 13.0}}",
    "expected": "dx: 5\ndy: 12\nsquared: 169\ndistance: 13.0",
    "hint": "dx = bx - ax and dy = by - ay. The squares are 25 and 144, so squared is 169.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*ax, ay = 0, 1)(?=[^]*bx, by = 5, 13)(?=[^]*squared = dx \*\* 2 \+ dy \*\* 2)(?=[^]*probe = math\.sqrt\(squared\))/,
      "message": "Compute a two-number distance by hand with gaps, squares, the sum and math.sqrt.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "distance function",
    "ref": {
      "title": "distance function",
      "text": "Write distance(a, b) once and reuse it. sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2).",
      "code": "def distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\nprint(round(distance({\"x\": 2, \"y\": 1}, {\"x\": 5, \"y\": 5}), 2))",
      "line": "Write distance(a, b) once and reuse it"
    },
    "lesson": {
      "lead": "Write distance(a, b) once and reuse it. Each row is a dict with x and y; the function returns math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2).",
      "steps": [
        "Import math and write def distance(a, b): that returns the square root of the two squared gaps.",
        "Make a row a = {\"x\": 2, \"y\": 1} and a query q = {\"x\": 5, \"y\": 5}.",
        "Print round(distance(a, q), 2) and round(distance({\"x\": 6, \"y\": 3}, q), 2)."
      ],
      "code": "import math\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\na = {\"x\": 2, \"y\": 1}\nq = {\"x\": 5, \"y\": 5}\nprint(\"distance a to q:\", round(distance(a, q), 2))\nprint(\"distance (6, 3) to q:\", round(distance({\"x\": 6, \"y\": 3}, q), 2))",
      "tip": "From (2, 1) to (5, 5): 3 squared plus 4 squared is 25, so the distance is 5.0. From (6, 3) to (5, 5): 1 plus 4 is 5, so the distance is 2.24. One function works for every row.",
      "output": "distance a to q: 5.0\ndistance (6, 3) to q: 2.24\n"
    },
    "task": "Keep the {{fn:distance}} function for dict rows with x and y. Use a at x {{n:2}}, y {{n:2}}; b at x {{n:7}}, y {{n:14}}; and c at x {{n:5}}, y {{n:2}}. Print the rounded distances a to b and a to c. {{out:a to b: 13.0\\na to c: 3.0}}",
    "expected": "a to b: 13.0\na to c: 3.0",
    "hint": "The two keys inside the function are x and y. Return the square root of the sum of the two squared gaps.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def distance\(a, b\):)(?=[^]*math\.sqrt\(\(a\["x"\] - b\["x"\]\) \*\* 2 \+ \(a\["y"\] - b\["y"\]\) \*\* 2\))(?=[^]*a = \{"x": 2, "y": 2\})(?=[^]*b = \{"x": 7, "y": 14\})(?=[^]*c = \{"x": 5, "y": 2\})/,
      "message": "Write a reusable distance function for dict rows and print two distances.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "table and distances",
    "ref": {
      "title": "points table distances",
      "text": "A labelled table is a list of dicts with x, y and label. A query point is one more dict.",
      "code": "rows = []\nfor p in points:\n    rows.append({\"x\": p[\"x\"], \"y\": p[\"y\"], \"label\": p[\"label\"], \"dist\": round(distance(p, q), 2)})\nprint(rows)",
      "line": "A labelled table is a list of dicts with x, y and label"
    },
    "lesson": {
      "lead": "A labelled table is a list of dicts with x, y and label. A query point is one more dict. Loop over the table, call distance(row, query) and store the rounded distance with each row.",
      "steps": [
        "Store the 6 labelled points (3 low and 3 high) and the query q = {\"x\": 4, \"y\": 4}.",
        "Define distance(a, b). Loop over points and build rows with x, y, label and dist = round(distance(p, q), 2).",
        "Print the query and one line for each row with its label and distance."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nq = {\"x\": 4, \"y\": 4}\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\nrows = []\nfor p in points:\n    rows.append({\"x\": p[\"x\"], \"y\": p[\"y\"], \"label\": p[\"label\"], \"dist\": round(distance(p, q), 2)})\nprint(\"query:\", (q[\"x\"], q[\"y\"]))\nfor block in rows:\n    print(block[\"label\"], block[\"x\"], block[\"y\"], block[\"dist\"])",
      "tip": "The distances are 4.24, 2.24, 3.16, 2.24, 4.24 and 4.0 in table order. The low row at (2, 3) and the high row at (6, 5) tie at 2.24, the smallest distance.",
      "output": "query: (4, 4)\nlow 1 1 4.24\nlow 2 3 2.24\nlow 3 1 3.16\nhigh 6 5 2.24\nhigh 7 7 4.24\nhigh 8 4 4.0\n"
    },
    "task": "Keep the six points from the lesson and set {{v:cue}} to x {{n:4.1}}, y {{n:3.9}}. Build {{v:clue}} with x, y, label and a rounded {{v:dist}} using {{fn:distance}}. Print the row count, the distance list, and the closest label with its distance. {{out:rows: 6\\ndistances: [4.24, 2.28, 3.1, 2.2, 4.24, 3.9]\\nclosest: high 2.2}}",
    "expected": "rows: 6\ndistances: [4.24, 2.28, 3.1, 2.2, 4.24, 3.9]\nclosest: high 2.2",
    "hint": "Use round(distance(p, cue), 2) for each row. The minimum distance is 2.2 for the high row at (6, 5).",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*cue = \{"x": 4\.1, "y": 3\.9\})(?=[^]*def distance\(a, b\):)(?=[^]*"dist": round\(distance\(p, cue\), 2\))(?=[^]*min\(clue, key=lambda r: r\["dist"\]\))/,
      "message": "Add a rounded distance from a query to a labelled points table and print the distances and closest row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "sort by distance",
    "ref": {
      "title": "sort by distance",
      "text": "sorted(rows, key=lambda r: distance(r, q)) returns a new list from closest to farthest. The key function calls distance once per row; stable ties keep table order.",
      "code": "ordered = sorted(rows, key=lambda r: distance(r, q))\nprint([r[\"label\"] for r in ordered])\nprint(ordered[0])",
      "line": "Sorted(rows, key=lambda r: distance(r, q)) returns a new list from closest to farthest"
    },
    "lesson": {
      "lead": "sorted(rows, key=lambda r: distance(r, q)) returns a new list from closest to farthest. The key function calls distance once per row; stable ties keep table order.",
      "steps": [
        "Build the 6 labelled rows and define distance(a, b).",
        "Set ordered = sorted(rows, key=lambda r: distance(r, q)).",
        "Print the labels in order, the closest row and the farthest row."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nq = {\"x\": 4, \"y\": 4}\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\nrows = []\nfor corner in points:\n    rows.append({\"x\": corner[\"x\"], \"y\": corner[\"y\"], \"label\": corner[\"label\"], \"dist\": round(distance(corner, q), 2)})\nordered = sorted(rows, key=lambda r: distance(r, q))\nprint(\"labels in order:\", [r[\"label\"] for r in ordered])\nprint(\"closest:\", ordered[0])\nprint(\"farthest:\", ordered[-1])",
      "tip": "The labels in order are low, high, low, high, low, high. The closest row is (2, 3) low at 2.24. Sorting by distance is the heart of nearest-neighbour prediction.",
      "output": "labels in order: ['low', 'high', 'low', 'high', 'low', 'high']\nclosest: {'x': 2, 'y': 3, 'label': 'low', 'dist': 2.24}\nfarthest: {'x': 7, 'y': 7, 'label': 'high', 'dist': 4.24}\n"
    },
    "task": "Use the same six points from the lesson and {{v:beacon}} at x {{n:4.1}}, y {{n:3.9}}. Build the rows with rounded distances and set {{v:ordered}} with {{fn:sorted}} and a lambda key that calls {{fn:distance}}. Print the closest label and distance, the farthest label and distance, and all labels in order. {{out:closest: high 2.2\\nfarthest: high 4.24\\nlabels: ['high', 'low', 'low', 'high', 'low', 'high']}}",
    "expected": "closest: high 2.2\nfarthest: high 4.24\nlabels: ['high', 'low', 'low', 'high', 'low', 'high']",
    "hint": "Build rows in table order before sorting. The key lambda calls distance(r, beacon) and does not use the rounded dist field.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*beacon = \{"x": 4\.1, "y": 3\.9\})(?=[^]*"dist": round\(distance\(p, beacon\), 2\))(?=[^]*ordered = sorted\(rows, key=lambda r: distance\(r, beacon\)\))(?=[^]*print\("labels:", \[r\["label"\] for r in ordered\]\))/,
      "message": "Sort labelled rows from closest to farthest with sorted and a lambda key, then print both ends and the label order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your nearest-point tool",
    "intro": "No new words. Pick your own labelled points and a query, then sort them by distance.",
    "task": "Pick your own five points with two labels (for example low and high), each a dict with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}. Pick your own query point {{v:signal}} with {{s:\"x\"}} and {{s:\"y\"}}. Write {{fn:distance}} with {{fn:math.sqrt}}, build {{v:marker}} rows with a {{s:\"dist\"}} rounded to {{n:2}} decimals, and sort them into {{v:ordered}}. Print the closest label and distance after {{s:\"closest:\"}}, the farthest label and distance after {{s:\"farthest:\"}}, the label order, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bpoints\s*=\s*\[)(?=[\s\S]*\bsignal\s*=\s*\{)(?=[\s\S]*def\s+distance\s*\()(?=[\s\S]*math\.sqrt)(?=[\s\S]*["']dist["']\s*\]\s*=\s*round\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a distance function with math.sqrt, add rounded distances to your points, sort them and print the result."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "first k rows",
    "ref": {
      "title": "first k rows slice",
      "text": "The sorted list runs from closest to farthest. A slice nearest[:k] takes the first k rows: k = 1 takes one neighbour, k = 3 takes three and k = 5 takes five.",
      "code": "nearest = ordered[:3]\nprint([flag[\"label\"] for flag in nearest])",
      "line": "The sorted list runs from closest to farthest"
    },
    "lesson": {
      "lead": "The sorted list runs from closest to farthest. A slice nearest[:k] takes the first k rows: k = 1 takes one neighbour, k = 3 takes three and k = 5 takes five.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Make the slices ordered[:1], ordered[:3] and ordered[:5].",
        "Print the labels and the rounded distances for k = 1, k = 3 and k = 5."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\npost = {\"x\": 4, \"y\": 4}\ndef distance(a, station):\n    return math.sqrt((a[\"x\"] - station[\"x\"]) ** 2 + (a[\"y\"] - station[\"y\"]) ** 2)\nrows = []\nfor stop in points:\n    rows.append({\"x\": stop[\"x\"], \"y\": stop[\"y\"], \"label\": stop[\"label\"], \"dist\": round(distance(stop, post), 2)})\nordered = sorted(rows, key=lambda pin: distance(pin, post))\nfor k in [1, 3, 5]:\n    nearest = ordered[:k]\n    print(\"k =\", k, \"labels:\", [pin[\"label\"] for pin in nearest])\n    print(\"k =\", k, \"distances:\", [pin[\"dist\"] for pin in nearest])",
      "tip": "k = 1 takes only the low row at (2, 3). k = 3 takes low, high, low. k = 5 takes low, high, low, high, low. Each slice is still in closest-first order.",
      "output": "k = 1 labels: ['low']\nk = 1 distances: [2.24]\nk = 3 labels: ['low', 'high', 'low']\nk = 3 distances: [2.24, 2.24, 3.16]\nk = 5 labels: ['low', 'high', 'low', 'high', 'low']\nk = 5 distances: [2.24, 2.24, 3.16, 4.0, 4.24]\n"
    },
    "task": "Use the six points from the lesson and {{v:twin}} at x {{n:4.1}}, y {{n:3.9}}. Sort the rows by distance as before, then take the first {{n:1}}, {{n:3}} and {{n:5}} rows. Print the label list for each slice on three lines. {{out:k1: ['high']\\nk3: ['high', 'low', 'low']\\nk5: ['high', 'low', 'low', 'high', 'low']}}",
    "expected": "k1: ['high']\nk3: ['high', 'low', 'low']\nk5: ['high', 'low', 'low', 'high', 'low']",
    "hint": "The slice ordered[:k] always starts at the front of the sorted list. Use ordered[:1], ordered[:3] and ordered[:5].",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*twin = \{"x": 4\.1, "y": 3\.9\})(?=[^]*ordered = sorted\(rows, key=lambda r: distance\(r, twin\)\))(?=[^]*ordered\[:1\])(?=[^]*ordered\[:3\])(?=[^]*ordered\[:5\])/,
      "message": "Sort rows by distance and print the first 1, 3 and 5 labels using slices.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "majority vote dict",
    "ref": {
      "title": "majority vote dict",
      "text": "Count labels in the nearest rows with a plain dict: counts[label] = counts.get(label, 0) + 1. max(counts, key=counts.get) returns the label with the most votes.",
      "code": "counts = {}\nfor my_beacon in nearest:\n    counts[my_beacon[\"label\"]] = counts.get(my_beacon[\"label\"], 0) + 1\nwinner = max(counts, key=counts.get)\nprint(counts, winner)",
      "line": "Count labels in the nearest rows with a plain dict: counts[label] = counts.get(label, 0) + 1"
    },
    "lesson": {
      "lead": "Count labels in the nearest rows with a plain dict: counts[label] = counts.get(label, 0) + 1. max(counts, key=counts.get) returns the label with the most votes.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Take nearest = ordered[:3]. Count its labels in a plain dict called counts.",
        "Pick winner = max(counts, key=counts.get) and print counts and winner."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nsign = {\"x\": 4, \"y\": 4}\ndef distance(a, my_probe):\n    return math.sqrt((a[\"x\"] - my_probe[\"x\"]) ** 2 + (a[\"y\"] - my_probe[\"y\"]) ** 2)\nrows = []\nfor my_cue in points:\n    rows.append({\"x\": my_cue[\"x\"], \"y\": my_cue[\"y\"], \"label\": my_cue[\"label\"], \"dist\": round(distance(my_cue, sign), 2)})\nordered = sorted(rows, key=lambda my_clue: distance(my_clue, sign))\nnearest = ordered[:3]\ncounts = {}\nfor my_clue in nearest:\n    label = my_clue[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\nwinner = max(counts, key=counts.get)\nprint(\"counts:\", counts)\nprint(\"winner:\", winner)",
      "tip": "The nearest 3 rows are low, high, low, so counts is {'low': 2, 'high': 1}. max(counts, key=counts.get) compares the counts and returns low, the label with 2 votes.",
      "output": "counts: {'low': 2, 'high': 1}\nwinner: low\n"
    },
    "task": "Use the six points from the lesson and {{v:pair}} at x {{n:4.1}}, y {{n:3.9}}. Take the first {{n:5}} sorted rows and count their labels in a plain dict called {{v:counts}}. Print the counts and the winner chosen by {{fn:max}} with key {{fn:counts.get}}. {{out:counts: {'high': 2, 'low': 3}\\nwinner: low}}",
    "expected": "counts: {'high': 2, 'low': 3}\nwinner: low",
    "hint": "The five labels are high, low, low, high and low. Update counts with counts.get(label, 0) + 1.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*pair = \{"x": 4\.1, "y": 3\.9\})(?=[^]*nearest = ordered\[:5\])(?=[^]*counts = \{\})(?=[^]*counts\[label\] = counts\.get\(label, 0\) \+ 1)(?=[^]*max\(counts, key=counts\.get\))/,
      "message": "Count nearest labels in a plain dict and pick the majority label with max counts.get.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "odd k and even ties",
    "ref": {
      "title": "odd k avoids ties",
      "text": "With odd k, two labels cannot split the votes evenly. With even k, counts can tie: k = 2 can give one low and one high, and k = 4 can give two low and two high.",
      "code": "for k in [1, 2, 3, 4]:\n    counts = {}\n    for my_peer in ordered[:k]:\n        counts[my_peer[\"label\"]] = counts.get(my_peer[\"label\"], 0) + 1\n    tie = list(counts.values()).count(max(counts.values())) > 1\n    print(k, counts, \"tie:\", tie)",
      "line": "With odd k, two labels cannot split the votes evenly"
    },
    "lesson": {
      "lead": "With odd k, two labels cannot split the votes evenly. With even k, counts can tie: k = 2 can give one low and one high, and k = 4 can give two low and two high. Choose an odd k to avoid a two-way tie.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Loop over k in [1, 2, 3, 4] and count labels in ordered[:k] with a plain dict.",
        "Check tie = list(counts.values()).count(max(counts.values())) > 1 and print k, counts and tie."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nq = {\"x\": 4, \"y\": 4}\ndef distance(a, my_signal):\n    return math.sqrt((a[\"x\"] - my_signal[\"x\"]) ** 2 + (a[\"y\"] - my_signal[\"y\"]) ** 2)\nrows = []\nfor my_marker in points:\n    rows.append({\"x\": my_marker[\"x\"], \"y\": my_marker[\"y\"], \"label\": my_marker[\"label\"], \"dist\": round(distance(my_marker, q), 2)})\nordered = sorted(rows, key=lambda my_pair: distance(my_pair, q))\nfor k in [1, 2, 3, 4]:\n    counts = {}\n    for my_pair in ordered[:k]:\n        label = my_pair[\"label\"]\n        counts[label] = counts.get(label, 0) + 1\n    top = max(counts.values())\n    tie = list(counts.values()).count(top) > 1\n    print(\"k:\", k, \"counts:\", counts, \"tie:\", tie)",
      "tip": "k = 1 gives low 1 and no tie. k = 2 gives low 1 and high 1, a tie. k = 3 gives low 2 and high 1, no tie. k = 4 gives low 2 and high 2, a tie. Odd k cannot split two labels evenly.",
      "output": "k: 1 counts: {'low': 1} tie: False\nk: 2 counts: {'low': 1, 'high': 1} tie: True\nk: 3 counts: {'low': 2, 'high': 1} tie: False\nk: 4 counts: {'low': 2, 'high': 2} tie: True\n"
    },
    "task": "Use the six points from the lesson and {{v:q}} at x {{n:4.1}}, y {{n:3.9}}. Loop over {{v:k}} in {{n:1}}, {{n:2}}, {{n:3}} and {{n:4}}. For each value, count the labels in the first k sorted rows, set {{v:tie}} to true when two labels share the top count, and print the k, counts and tie line. {{out:k: 1 counts: {'high': 1} tie: false\\nk: 2 counts: {'high': 1, 'low': 1} tie: true\\nk: 3 counts: {'high': 1, 'low': 2} tie: false\\nk: 4 counts: {'high': 2, 'low': 2} tie: true}}",
    "expected": "k: 1 counts: {'high': 1} tie: false\nk: 2 counts: {'high': 1, 'low': 1} tie: true\nk: 3 counts: {'high': 1, 'low': 2} tie: false\nk: 4 counts: {'high': 2, 'low': 2} tie: true",
    "hint": "The top count is max(counts.values()). A tie happens when list(counts.values()).count(top) is greater than 1.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*q = \{"x": 4\.1, "y": 3\.9\})(?=[^]*for k in \[1, 2, 3, 4\]:)(?=[^]*top = max\(counts\.values\(\)\))(?=[^]*tie = list\(counts\.values\(\)\)\.count\(top\) > 1)(?=[^]*print\("k:", k, "counts:", counts, "tie:", tie\))/,
      "message": "Show that even k can tie by counting the first k labels and checking for equal top counts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "tie handling",
    "ref": {
      "title": "break a tie",
      "text": "When counts tie, decide the rule before you predict. One deterministic rule takes the label of the closest row.",
      "code": "tied = [label for label in counts if counts[label] == max(counts.values())]\nwinner = ordered[0][\"label\"] if len(tied) > 1 else tied[0]\nprint(tied, winner)",
      "line": "When counts tie, decide the rule before you predict"
    },
    "lesson": {
      "lead": "When counts tie, decide the rule before you predict. One deterministic rule takes the label of the closest row. Another reports a tie. Here k = 2 gives one low and one high; the closest row is low, so low wins.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Take k = 2, count labels in counts and build tied = [label for label in counts if counts[label] == max(counts.values())].",
        "Use ordered[0][\"label\"] as winner when len(tied) > 1, then print counts, tied and winner."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nmy_mate = {\"x\": 4, \"y\": 4}\ndef distance(a, my_partner):\n    return math.sqrt((a[\"x\"] - my_partner[\"x\"]) ** 2 + (a[\"y\"] - my_partner[\"y\"]) ** 2)\nrows = []\nfor my_companion in points:\n    rows.append({\"x\": my_companion[\"x\"], \"y\": my_companion[\"y\"], \"label\": my_companion[\"label\"], \"dist\": round(distance(my_companion, my_mate), 2)})\nordered = sorted(rows, key=lambda my_entry: distance(my_entry, my_mate))\nnearest = ordered[:2]\ncounts = {}\nfor my_entry in nearest:\n    label = my_entry[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\ntop = max(counts.values())\ntied = [label for label in counts if counts[label] == top]\nif len(tied) > 1:\n    winner = ordered[0][\"label\"]\n    rule_used = \"closest row breaks the tie\"\nelse:\n    winner = tied[0]\n    rule_used = \"most votes\"\nprint(\"counts:\", counts)\nprint(\"tied:\", tied)\nprint(\"winner:\", winner, \"-\", rule_used)",
      "tip": "counts is {'low': 1, 'high': 1}. Both labels reach the top count, so tied is ['low', 'high']. The rule picks ordered[0][\"label\"], which is low. State the rule in advance so the result never depends on luck.",
      "output": "counts: {'low': 1, 'high': 1}\ntied: ['low', 'high']\nwinner: low - closest row breaks the tie\n"
    },
    "task": "Use the six points from the lesson and {{v:peer}} at x {{n:4.1}}, y {{n:3.9}} with {{v:mate}} set to {{n:4}}. Count the labels in the nearest rows, build {{v:tied}} with the labels at the top count, and set {{v:winner}} to the first sorted row label when there is a tie, otherwise the only tied label. Print the counts, tied labels and winner. {{out:counts: {'high': 2, 'low': 2}\\ntied: ['high', 'low']\\nwinner: high}}",
    "expected": "counts: {'high': 2, 'low': 2}\ntied: ['high', 'low']\nwinner: high",
    "hint": "The counts are two high and two low, so tied has both labels. The closest sorted row is high, so that label breaks the tie.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*peer = \{"x": 4\.1, "y": 3\.9\})(?=[^]*tied = \[label for label in counts if counts\[label\] == top\])(?=[^]*winner = ordered\[0\]\["label"\] if len\(tied\) > 1 else tied\[0\])(?=[^]*print\("tied:", tied\))(?=[^]*print\("winner:", winner\))/,
      "message": "Handle a tied vote with a fixed closest-row rule and print the counts, tied labels and winner.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "k=1 vs k=7",
    "ref": {
      "title": "k=1 is jumpy",
      "text": "On the same data, k = 1 follows the single closest point, so a small move in the query can flip its answer. k = 7 averages seven neighbours, so the answer stays steady.",
      "code": "def predict(query, k):\n    ordered = sorted(points, key=lambda my_spot: distance(my_spot, query))\n    near = ordered[:k]\n    counts = {}\n    for my_spot in near:\n        counts[my_spot[\"label\"]] = counts.get(my_spot[\"label\"], 0) + 1\n    return max(counts, key=counts.get)",
      "line": "On the same data, k = 1 follows the single closest point, so a small move in the query can…"
    },
    "lesson": {
      "lead": "On the same data, k = 1 follows the single closest point, so a small move in the query can flip its answer. k = 7 averages seven neighbours, so the answer stays steady. Our data has one high point near the low group; a query near it flips k = 1 but not k = 7.",
      "steps": [
        "Store the 10 points that include the high point at (3, 3) near the low group.",
        "Write predict(query, k) that sorts points by distance, takes ordered[:k], counts labels in a plain dict and returns max(counts, key=counts.get).",
        "Predict for q1 = (2, 2) and q2 = (3, 2.5) with k = 1 and with k = 7. Print both prediction pairs and whether each k changed."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\ndef distance(a, my_dot):\n    return math.sqrt((a[\"x\"] - my_dot[\"x\"]) ** 2 + (a[\"y\"] - my_dot[\"y\"]) ** 2)\ndef predict(query, k):\n    ordered = sorted(points, key=lambda my_mark: distance(my_mark, query))\n    near = ordered[:k]\n    counts = {}\n    for my_mark in near:\n        counts[my_mark[\"label\"]] = counts.get(my_mark[\"label\"], 0) + 1\n    return max(counts, key=counts.get)\nq1 = {\"x\": 2, \"y\": 2}\nq2 = {\"x\": 3, \"y\": 2.5}\nk1 = [predict(q1, 1), predict(q2, 1)]\nk7 = [predict(q1, 7), predict(q2, 7)]\nprint(\"k=1 predictions:\", k1, \"changed:\", k1[0] != k1[1])\nprint(\"k=7 predictions:\", k7, \"changed:\", k7[0] != k7[1])",
      "tip": "k = 1 gives low for (2, 2) and high for (3, 2.5): the single answer flipped. k = 7 gives low for both queries because five of the seven nearest points are low. k = 1 is jumpy; k = 7 is steadier here.",
      "output": "k=1 predictions: ['low', 'high'] changed: True\nk=7 predictions: ['low', 'low'] changed: False\n"
    },
    "task": "Use the ten points from the lesson and keep the {{fn:predict}} helper that takes a query and k. Set {{v:q1}} to x {{n:2.1}}, y {{n:2.1}} and {{v:q2}} to x {{n:3.2}}, y {{n:2.4}}. Compute the k {{n:1}} and k {{n:7}} prediction pairs and print each pair with whether the two predictions changed. {{out:k1 predictions: ['low', 'high'] changed: true\\nk7 predictions: ['low', 'low'] changed: false}}",
    "expected": "k1 predictions: ['low', 'high'] changed: true\nk7 predictions: ['low', 'low'] changed: false",
    "hint": "Build k1 and k7 as two-item lists. Compare k1[0] with k1[1] and k7[0] with k7[1].",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*q1 = \{"x": 2\.1, "y": 2\.1\})(?=[^]*q2 = \{"x": 3\.2, "y": 2\.4\})(?=[^]*def predict\(query, k\):)(?=[^]*k1 = \[predict\(q1, 1\), predict\(q2, 1\)\])(?=[^]*k7 = \[predict\(q1, 7\), predict\(q2, 7\)\])/,
      "message": "Compare k=1 and k=7 predictions for two nearby queries and show which one changes.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "vote and k challenge",
    "intro": "No new words. Pick your own labelled points and queries, then compare different k votes.",
    "task": "Pick your own eight points with two labels, each a dict with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}, and pick two query points {{v:q1}} and {{v:q2}}. Write {{fn:distance}} with {{fn:math.sqrt}}. For {{v:q1}}, sort the rows and print the label lists for the first {{n:1}}, {{n:3}} and {{n:5}} rows. Count the first five labels in {{v:counts}} and print the counts and winner. For k equal to {{n:2}} and {{n:4}}, count the first k labels, print the counts and whether the top count is tied, and print the first sorted row label as the tie winner. Write {{fn:predict}} taking rows, query and k, then print the k {{n:1}} and k {{n:7}} pairs for {{v:q1}} and {{v:q2}}. Finish with a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bpoints\s*=\s*\[)(?=[\s\S]*\bq1\s*=\s*\{)(?=[\s\S]*\bq2\s*=\s*\{)(?=[\s\S]*def\s+distance\s*\()(?=[\s\S]*math\.sqrt)(?=[\s\S]*sorted\s*\()(?=[\s\S]*for\s+k\s+in\s+\[)(?=[\s\S]*def\s+predict\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use distance with math.sqrt, sorted points, k slices, a predict function and print the vote results."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "z-score one column",
    "ref": {
      "title": "z-score a column",
      "text": "A z-score says how many standard deviations a value sits from the mean: (value - mean) / sd.",
      "code": "mean = sum(values) / len(values)\nsd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\nz = [(v - mean) / sd for v in values]\nprint(round(sum(z) / len(z), 2), round(math.sqrt(sum(v ** 2 for v in z) / len(z)), 2))",
      "line": "A z-score says how many standard deviations a value sits from the mean: (value - mean) / sd"
    },
    "lesson": {
      "lead": "A z-score says how many standard deviations a value sits from the mean: (value - mean) / sd. Subtract the mean, divide by the standard deviation, and the scaled column has mean 0 and sd 1, as in unit 58.",
      "steps": [
        "Store values = [10, 20, 30, 40, 50].",
        "Compute mean and sd with math.sqrt over the squared gaps from the mean.",
        "Build z = [(v - mean) / sd for v in values], print the rounded mean and sd, the z-scores rounded to 2 decimals, and the scaled mean and sd."
      ],
      "code": "import math\nvalues = [10, 20, 30, 40, 50]\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\nz = [(v - mean) / sd for v in values]\nz_mean = sum(z) / len(z)\nz_sd = math.sqrt(sum((v - z_mean) ** 2 for v in z) / len(z))\nprint(\"mean:\", mean)\nprint(\"sd:\", round(sd, 2))\nprint(\"z-scores:\", [round(v, 2) for v in z])\nprint(\"z mean and sd:\", round(z_mean, 2), round(z_sd, 2))",
      "tip": "The mean is 30 and the sd is 14.14. The z-scores are -1.41, -0.71, 0.0, 0.71 and 1.41. Their mean is 0.0 and their sd is 1.0. A z-score keeps the order of values but makes the spread 1.",
      "output": "mean: 30.0\nsd: 14.14\nz-scores: [-1.41, -0.71, 0.0, 0.71, 1.41]\nz mean and sd: 0.0 1.0\n"
    },
    "task": "Use {{v:partner}} equal to {{n:5}}, {{n:10}}, {{n:10}}, {{n:10}} and {{n:15}}. Compute the {{v:mean}} and {{v:sd}} with {{fn:math.sqrt}}, then build {{v:z}} with the z-score formula. Print the mean, the rounded sd and the rounded z-scores. {{out:mean: 10.0\\nsd: 3.16\\nz-scores: [-1.58, 0.0, 0.0, 0.0, 1.58]}}",
    "expected": "mean: 10.0\nsd: 3.16\nz-scores: [-1.58, 0.0, 0.0, 0.0, 1.58]",
    "hint": "The mean is 10 and the squared gaps are 25, 0, 0, 0 and 25. Divide their sum by 5 before taking the square root.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*partner = \[5, 10, 10, 10, 15\])(?=[^]*mean = sum\(partner\) \/ len\(partner\))(?=[^]*sd = math\.sqrt\(sum\(\(v - mean\) \*\* 2 for v in partner\) \/ len\(partner\)\))(?=[^]*z = \[\(v - mean\) \/ sd for v in partner\])/,
      "message": "Build z-scores for one column by subtracting its mean and dividing by its sd, then print the results.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "scale both features",
    "ref": {
      "title": "scale two features",
      "text": "z-score each feature by its own mean and sd. Build scaled rows with the same labels.",
      "code": "scaled = [{\"x\": (my_trail[\"x\"] - x_mean) / x_sd, \"y\": (my_trail[\"y\"] - y_mean) / y_sd, \"label\": my_trail[\"label\"]} for my_trail in rows]\nq_scaled = {\"x\": (q[\"x\"] - x_mean) / x_sd, \"y\": (q[\"y\"] - y_mean) / y_sd}",
      "line": "Z-score each feature by its own mean and sd"
    },
    "lesson": {
      "lead": "z-score each feature by its own mean and sd. Build scaled rows with the same labels. A query is scaled with the training mean and sd, not its own.",
      "steps": [
        "Store the 5 rows, with x in 1 to 5 and y in 10 to 95.",
        "Compute x_mean, x_sd, y_mean and y_sd for the two columns.",
        "Build scaled rows with the same labels, then print x stats, y stats, the first scaled row and the last scaled row."
      ],
      "code": "import math\nrows = [\n    {\"x\": 1, \"y\": 10, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 20, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 95, \"label\": \"high\"},\n    {\"x\": 4, \"y\": 80, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 15, \"label\": \"low\"}\n]\nxs = [my_trace[\"x\"] for my_trace in rows]\nys = [my_trace[\"y\"] for my_trace in rows]\nx_mean = sum(xs) / len(xs)\nx_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))\ny_mean = sum(ys) / len(ys)\ny_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))\nscaled = []\nfor my_trace in rows:\n    scaled.append({\"x\": (my_trace[\"x\"] - x_mean) / x_sd, \"y\": (my_trace[\"y\"] - y_mean) / y_sd, \"label\": my_trace[\"label\"]})\nprint(\"x mean and sd:\", round(x_mean, 2), round(x_sd, 2))\nprint(\"y mean and sd:\", round(y_mean, 2), round(y_sd, 2))\nprint(\"first scaled:\", round(scaled[0][\"x\"], 2), round(scaled[0][\"y\"], 2), scaled[0][\"label\"])\nprint(\"last scaled:\", round(scaled[-1][\"x\"], 2), round(scaled[-1][\"y\"], 2), scaled[-1][\"label\"])",
      "tip": "x has mean 3 and sd 1.41; y has mean 44 and sd 35.97. The first row (1, 10) becomes about (-1.41, -0.95), still low. The last row (5, 15) becomes about (1.41, -0.81), still low. Labels stay the same.",
      "output": "x mean and sd: 3.0 1.41\ny mean and sd: 44.0 35.97\nfirst scaled: -1.41 -0.95 low\nlast scaled: 1.41 -0.81 low\n"
    },
    "task": "Use the five rows from the lesson with x from {{n:1}} to {{n:5}} and y from {{n:10}} to {{n:95}}. Compute the mean and sd for x and for y, and build {{v:scaled}} with the same labels. Print the x stats, the y stats and the rounded scaled row at index {{n:2}} with its label. {{out:x stats: 3.0 1.41\\ny stats: 44.0 35.97\\nmiddle scaled: 0.0 1.42 high}}",
    "expected": "x stats: 3.0 1.41\ny stats: 44.0 35.97\nmiddle scaled: 0.0 1.42 high",
    "hint": "The x mean is 3 and the y mean is 44. Each scaled coordinate is the gap from its column mean divided by that column sd.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*x_mean = sum\(xs\) \/ len\(xs\))(?=[^]*x_sd = math\.sqrt\(sum\(\(v - x_mean\) \*\* 2 for v in xs\) \/ len\(xs\)\))(?=[^]*y_mean = sum\(ys\) \/ len\(ys\))(?=[^]*y_sd = math\.sqrt\(sum\(\(v - y_mean\) \*\* 2 for v in ys\) \/ len\(ys\)\))(?=[^]*round\(scaled\[2\]\["x"\], 2\))/,
      "message": "Scale both features into z-scores using each column mean and sd, keeping labels, and print the stats and one scaled row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "raw vs scaled distance",
    "ref": {
      "title": "raw vs scaled distance",
      "text": "Raw distance lets a feature with a big range dominate. After z-scoring both features, each feature has the same spread.",
      "code": "raw_nearest = sorted(rows, key=lambda my_post: distance(my_post, q))[0]\nscaled_nearest = sorted(scaled, key=lambda my_post: distance(my_post, q_scaled))[0]\nprint(raw_nearest[\"label\"], scaled_nearest[\"label\"])",
      "line": "Raw distance lets a feature with a big range dominate"
    },
    "lesson": {
      "lead": "Raw distance lets a feature with a big range dominate. After z-scoring both features, each feature has the same spread. On this data and query, raw k = 1 picks the high point (4, 80), but scaled k = 1 picks the low point (2, 20).",
      "steps": [
        "Store the 5 rows and query q = (2.5, 55). Scale both features as in the last lesson, including q_scaled.",
        "Sort rows by raw distance and by scaled distance.",
        "Print the raw closest label and distance, the scaled closest label and distance, and whether the answer changed."
      ],
      "code": "import math\nrows = [\n    {\"x\": 1, \"y\": 10, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 20, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 95, \"label\": \"high\"},\n    {\"x\": 4, \"y\": 80, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 15, \"label\": \"low\"}\n]\nxs = [my_path[\"x\"] for my_path in rows]\nys = [my_path[\"y\"] for my_path in rows]\nx_mean = sum(xs) / len(xs)\nx_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))\ny_mean = sum(ys) / len(ys)\ny_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))\nscaled = []\nfor my_path in rows:\n    scaled.append({\"x\": (my_path[\"x\"] - x_mean) / x_sd, \"y\": (my_path[\"y\"] - y_mean) / y_sd, \"label\": my_path[\"label\"]})\nq = {\"x\": 2.5, \"y\": 55}\nq_scaled = {\"x\": (q[\"x\"] - x_mean) / x_sd, \"y\": (q[\"y\"] - y_mean) / y_sd}\ndef distance(a, my_street):\n    return math.sqrt((a[\"x\"] - my_street[\"x\"]) ** 2 + (a[\"y\"] - my_street[\"y\"]) ** 2)\nraw_order = sorted(rows, key=lambda my_path: distance(my_path, q))\nscaled_order = sorted(scaled, key=lambda my_path: distance(my_path, q_scaled))\nprint(\"raw closest:\", raw_order[0][\"label\"], round(distance(raw_order[0], q), 2))\nprint(\"scaled closest:\", scaled_order[0][\"label\"], round(distance(scaled_order[0], q_scaled), 2))\nprint(\"raw distance to low (2, 20):\", round(distance(rows[1], q), 2))\nprint(\"scaled distance to low (2, 20):\", round(distance(scaled[1], q_scaled), 2))\nprint(\"answer changed:\", raw_order[0][\"label\"] != scaled_order[0][\"label\"])",
      "tip": "Raw distance is dominated by y: the high row (4, 80) is closest at 25.04, while the low row (2, 20) is 35.0 away. After z-scoring, the same low row is closest at 1.04 and the high row drops to 1.28. The k = 1 answer changes from high to low.",
      "output": "raw closest: high 25.04\nscaled closest: low 1.04\nraw distance to low (2, 20): 35.0\nscaled distance to low (2, 20): 1.04\nanswer changed: True\n"
    },
    "task": "Use the five lesson rows and set {{v:companion}} to x {{n:2.7}}, y {{n:52}}. Scale both features and the query with the training means and sds. Sort the raw rows and the scaled rows by distance. Print the raw closest label and distance, the scaled closest label and distance, and whether the answer changed. {{out:raw closest: high 28.03\\nscaled closest: low 1.02\\nchanged: true}}",
    "expected": "raw closest: high 28.03\nscaled closest: low 1.02\nchanged: true",
    "hint": "Scale the query with q_scaled using the same x_mean, x_sd, y_mean and y_sd as the rows, not the query own mean.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*companion = \{"x": 2\.7, "y": 52\})(?=[^]*q_scaled = \{"x": \(companion\["x"\] - x_mean\) \/ x_sd, "y": \(companion\["y"\] - y_mean\) \/ y_sd\})(?=[^]*raw_order = sorted\(rows, key=lambda r: distance\(r, companion\)\))(?=[^]*scaled_order = sorted\(scaled, key=lambda r: distance\(r, q_scaled\)\))(?=[^]*print\("changed:", raw_order\[0\]\["label"\] != scaled_order\[0\]\["label"\]\))/,
      "message": "Compare raw and z-scored distances for the same query, print both closest answers and show that the answer changes.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "confidence vote share",
    "ref": {
      "title": "confidence from vote share",
      "text": "The winning count divided by k is the vote share, read as confidence. If 2 of 3 nearest rows say low, the vote share is 2 / 3 = 0.67. A bigger share means more agreement among the neighbours.",
      "code": "winner = max(counts, key=counts.get)\nconfidence = round(counts[winner] / len(nearest), 2)\nprint(winner, confidence)",
      "line": "The winning count divided by k is the vote share, read as confidence"
    },
    "lesson": {
      "lead": "The winning count divided by k is the vote share, read as confidence. If 2 of 3 nearest rows say low, the vote share is 2 / 3 = 0.67. A bigger share means more agreement among the neighbours.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Take nearest = ordered[:3], count labels in counts, and pick winner = max(counts, key=counts.get).",
        "Compute confidence = round(counts[winner] / len(nearest), 2) and print counts, prediction and confidence."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nmy_station = {\"x\": 4, \"y\": 4}\ndef distance(a, my_stop):\n    return math.sqrt((a[\"x\"] - my_stop[\"x\"]) ** 2 + (a[\"y\"] - my_stop[\"y\"]) ** 2)\nrows = []\nfor my_hub in points:\n    rows.append({\"x\": my_hub[\"x\"], \"y\": my_hub[\"y\"], \"label\": my_hub[\"label\"], \"dist\": round(distance(my_hub, my_station), 2)})\nordered = sorted(rows, key=lambda my_pin: distance(my_pin, my_station))\nnearest = ordered[:3]\ncounts = {}\nfor my_pin in nearest:\n    label = my_pin[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\nwinner = max(counts, key=counts.get)\nconfidence = round(counts[winner] / len(nearest), 2)\nprint(\"counts:\", counts)\nprint(\"prediction:\", winner)\nprint(\"confidence:\", confidence)",
      "tip": "nearest has 3 rows: low, high, low. counts is {'low': 2, 'high': 1}. The winner low has 2 of 3 votes, so the confidence is 0.67. Confidence 1.0 would need all 3 neighbours to agree.",
      "output": "counts: {'low': 2, 'high': 1}\nprediction: low\nconfidence: 0.67\n"
    },
    "task": "Use the six lesson points and {{v:candidate}} at x {{n:4.1}}, y {{n:3.9}} with k {{n:4}}. Count the nearest labels in {{v:counts}}, choose the winner and compute its {{v:confidence}} as the winning count divided by the number of nearest rows, rounded to {{n:2}} decimals. Print the counts, prediction and confidence. {{out:counts: {'high': 2, 'low': 2}\\nprediction: high\\nconfidence: 0.5}}",
    "expected": "counts: {'high': 2, 'low': 2}\nprediction: high\nconfidence: 0.5",
    "hint": "The four nearest labels are high, low, low and high. The first label in the dict wins the tie, with confidence 0.5.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*candidate = \{"x": 4\.1, "y": 3\.9\})(?=[^]*nearest = ordered\[:4\])(?=[^]*winner = max\(counts, key=counts\.get\))(?=[^]*confidence = round\(counts\[winner\] \/ len\(nearest\), 2\))/,
      "message": "Read confidence as the winning vote share by dividing the top count by the number of nearest rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "point between groups",
    "ref": {
      "title": "between two groups",
      "text": "A query between two label groups has neighbours from both sides. The vote share shows how sure the prediction is: with k = 5 and 3 low votes to 2 high votes, low wins with confidence 0.6, not 1.0.",
      "code": "nearest = ordered[:5]\nconfidence = round(max(counts.values()) / len(nearest), 2)\nprint(\"prediction:\", max(counts, key=counts.get), \"confidence:\", confidence)",
      "line": "A query between two label groups has neighbours from both sides"
    },
    "lesson": {
      "lead": "A query between two label groups has neighbours from both sides. The vote share shows how sure the prediction is: with k = 5 and 3 low votes to 2 high votes, low wins with confidence 0.6, not 1.0.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4), which sits between the low and high groups.",
        "Take nearest = ordered[:5], count labels in counts, pick winner and compute confidence = round(counts[winner] / len(nearest), 2).",
        "Print the query, the nearest labels, the prediction, the confidence and whether confidence is 1.0."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nmy_flag = {\"x\": 4, \"y\": 4}\ndef distance(a, my_sign):\n    return math.sqrt((a[\"x\"] - my_sign[\"x\"]) ** 2 + (a[\"y\"] - my_sign[\"y\"]) ** 2)\nrows = []\nfor main_probe in points:\n    rows.append({\"x\": main_probe[\"x\"], \"y\": main_probe[\"y\"], \"label\": main_probe[\"label\"], \"dist\": round(distance(main_probe, my_flag), 2)})\nordered = sorted(rows, key=lambda main_clue: distance(main_clue, my_flag))\nnearest = ordered[:5]\ncounts = {}\nfor main_clue in nearest:\n    label = main_clue[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\nwinner = max(counts, key=counts.get)\nconfidence = round(counts[winner] / len(nearest), 2)\nprint(\"query:\", (my_flag[\"x\"], my_flag[\"y\"]))\nprint(\"nearest labels:\", [main_clue[\"label\"] for main_clue in nearest])\nprint(\"prediction:\", winner, \"confidence:\", confidence)\nprint(\"certain:\", confidence == 1.0)",
      "tip": "The query (4, 4) sits in the gap between the groups. Its 5 nearest neighbours are low, high, low, high, low, so low wins 3 to 2 with confidence 0.6. The answer is a majority, not certainty.",
      "output": "query: (4, 4)\nnearest labels: ['low', 'high', 'low', 'high', 'low']\nprediction: low confidence: 0.6\ncertain: False\n"
    },
    "task": "Use the six lesson points and {{v:entry}} at x {{n:4.1}}, y {{n:3.9}} with k {{n:5}}. Print the nearest labels in order, the prediction with its confidence, and whether the confidence is exactly {{n:1}}. {{out:nearest labels: ['high', 'low', 'low', 'high', 'low']\\nprediction: low confidence: 0.6\\ncertain: false}}",
    "expected": "nearest labels: ['high', 'low', 'low', 'high', 'low']\nprediction: low confidence: 0.6\ncertain: false",
    "hint": "The five nearest labels contain three low and two high. The vote share is 3 / 5 = 0.6, so the prediction is not certain.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*entry = \{"x": 4\.1, "y": 3\.9\})(?=[^]*nearest = ordered\[:5\])(?=[^]*print\("nearest labels:", \[r\["label"\] for r in nearest\]\))(?=[^]*confidence = round\(counts\[winner\] \/ len\(nearest\), 2\))(?=[^]*print\("certain:", confidence == 1\.0\))/,
      "message": "Predict a query between two label groups and read its vote share as confidence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "raw, scaled and vote check",
    "intro": "No new words. Pick your own rows and query, then compare raw and scaled distances.",
    "task": "Pick your own six rows with two features and two labels: each a dict with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}. Pick your own query {{v:q}} with {{s:\"x\"}} and {{s:\"y\"}}. Write {{fn:distance}} with {{fn:math.sqrt}}, compute both column means and standard deviations (divide by the count), build scaled rows and scale the query with the training mean and sd. Round distances to {{n:2}} decimals. Print the raw closest label and distance, the scaled closest label and distance, and whether the answer changed. Then take the first {{n:3}} scaled rows, count their labels, pick a winner, compute the confidence rounded to {{n:2}} decimals and print the prediction and confidence.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+distance\s*\()(?=[\s\S]*math\.sqrt)(?=[\s\S]*[Mm]ean)(?=[\s\S]*len\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write distance with math.sqrt, compute means and sds, scale both features, sort both orders and print the vote."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "distance loop zipped",
    "ref": {
      "title": "zipped distance loop",
      "text": "For three or more features, store a row as a list of numbers and loop over zipped pairs: for x, y in zip(a, b): total += (x - y) ** 2. sqrt(total).",
      "code": "total = 0\nfor x, y in zip(a, b):\n    total += (x - y) ** 2\nmain_marker = math.sqrt(total)\nprint(total, main_marker)",
      "line": "For three or more features, store a row as a list of numbers and loop over zipped pairs: for…"
    },
    "lesson": {
      "lead": "For three or more features, store a row as a list of numbers and loop over zipped pairs: for x, y in zip(a, b): total += (x - y) ** 2. Then take math.sqrt(total).",
      "steps": [
        "Import math and set a = [2, 5, 1] and b = [4, 1, 3].",
        "Loop over x, y in zip(a, b): append (x - y) ** 2 to terms and add it to total.",
        "Print the squared terms, the total and round(math.sqrt(total), 2)."
      ],
      "code": "import math\na = [2, 5, 1]\nb = [4, 1, 3]\nterms = []\ntotal = 0\nfor x, y in zip(a, b):\n    diff = x - y\n    terms.append(diff ** 2)\n    total += diff ** 2\nprint(\"squared terms:\", terms)\nprint(\"squared total:\", total)\nprint(\"distance:\", round(math.sqrt(total), 2))",
      "tip": "The differences are -2, 4 and -2. Their squares are 4, 16 and 4, which add to 24. math.sqrt(24) is 4.9. zip pairs feature 1 with feature 1, feature 2 with feature 2, and so on.",
      "output": "squared terms: [4, 16, 4]\nsquared total: 24\ndistance: 4.9\n"
    },
    "task": "Set {{v:a}} to {{n:1}}, {{n:3}}, {{n:2}}, {{n:5}} and {{v:dot}} to {{n:4}}, {{n:1}}, {{n:2}}, {{n:9}}. Loop over the zipped pairs, append each squared gap to {{v:terms}} and add it to {{v:mark}}. Print the squared terms, the squared mark and the distance rounded to {{n:2}} decimals. {{out:squared terms: [9, 4, 0, 16]\\nsquared total: 29\\ndistance: 5.39}}",
    "expected": "squared terms: [9, 4, 0, 16]\nsquared total: 29\ndistance: 5.39",
    "hint": "The gaps are -3, 2, 0 and -4. Their squares are 9, 4, 0 and 16, so the total is 29.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*a = \[1, 3, 2, 5\])(?=[^]*dot = \[4, 1, 2, 9\])(?=[^]*for x, y in zip\(a, dot\):)(?=[^]*terms\.append\(diff \*\* 2\))(?=[^]*mark \+= diff \*\* 2)/,
      "message": "Compute a multi-feature distance with a loop over zipped pairs, printing the squared terms, mark and square root.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "three feature rows",
    "ref": {
      "title": "three feature distances",
      "text": "A three-feature row is a dict with f (a list of three numbers) and label. distance(a, b) zips a[\"f\"] and b[\"f\"]; loop over rows and print each distance rounded to two decimals.",
      "code": "for main_mate in rows:\n    print(main_mate[\"label\"], main_mate[\"f\"], round(distance(main_mate, q), 2))",
      "line": "A three-feature row is a dict with f (a list of three numbers) and label"
    },
    "lesson": {
      "lead": "A three-feature row is a dict with f (a list of three numbers) and label. distance(a, b) zips a[\"f\"] and b[\"f\"]; loop over rows and print each distance rounded to two decimals.",
      "steps": [
        "Store the 4 three-feature rows and query q = {\"f\": [4, 4, 4]}.",
        "Write distance(a, b) that loops over zip(a[\"f\"], b[\"f\"]), adds squared gaps and returns math.sqrt(total).",
        "Loop over rows and print the label, feature list and rounded distance."
      ],
      "code": "import math\nrows = [\n    {\"f\": [1, 1, 1], \"label\": \"low\"},\n    {\"f\": [2, 3, 2], \"label\": \"low\"},\n    {\"f\": [8, 8, 7], \"label\": \"high\"},\n    {\"f\": [7, 9, 8], \"label\": \"high\"}\n]\nq = {\"f\": [4, 4, 4]}\ndef distance(a, b):\n    total = 0\n    for main_twin, main_pair in zip(a[\"f\"], b[\"f\"]):\n        total += (main_twin - main_pair) ** 2\n    return math.sqrt(total)\nprint(\"query:\", q[\"f\"])\nfor main_peer in rows:\n    print(main_peer[\"label\"], main_peer[\"f\"], round(distance(main_peer, q), 2))",
      "tip": "From (1, 1, 1) the distance is 5.2. From (2, 3, 2) it is 3.0. From (8, 8, 7) it is 6.4. From (7, 9, 8) it is 7.07. The loop works for any number of features without new terms.",
      "output": "query: [4, 4, 4]\nlow [1, 1, 1] 5.2\nlow [2, 3, 2] 3.0\nhigh [8, 8, 7] 6.4\nhigh [7, 9, 8] 7.07\n"
    },
    "task": "Use four new three-feature rows: features {{n:0}}, {{n:0}}, {{n:0}} are low; {{n:2}}, {{n:2}}, {{n:1}} are low; {{n:7}}, {{n:8}}, {{n:6}} are high; {{n:8}}, {{n:7}}, {{n:9}} are high. Set the query features to {{n:4}}, {{n:4}}, {{n:4}}. Write {{fn:distance}} with a zipped loop over the feature lists, build {{v:dists}} with rounded distances, and print the labels, distances and closest label. {{out:labels: ['low', 'low', 'high', 'high']\\ndistances: [6.93, 4.12, 5.39, 7.07]\\nclosest: low}}",
    "expected": "labels: ['low', 'low', 'high', 'high']\ndistances: [6.93, 4.12, 5.39, 7.07]\nclosest: low",
    "hint": "The smallest distance is 4.12 for the second low row. Build dists in the same order as the rows.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*q = \{"f": \[4, 4, 4\]\})(?=[^]*def distance\(a, b\):)(?=[^]*for x, y in zip\(a\["f"\], b\["f"\]\):)(?=[^]*dists = \[round\(distance\(r, q\), 2\) for r in rows\])(?=[^]*print\("closest:", rows\[dists\.index\(min\(dists\)\)\]\["label"\]\))/,
      "message": "Compute distances from a query to a three-feature table with a zipped loop and print the labels, distances and closest label.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "predict three features",
    "ref": {
      "title": "predict with three features",
      "text": "With distances from three features, sort rows by distance, take the first k = 3, count labels in a plain dict and pick max(counts, key=counts.get). The vote share is counts[winner] / 3.",
      "code": "ordered = sorted(rows, key=lambda r: distance(r, q))\nnearest = ordered[:3]\nwinner = max(counts, key=counts.get)\nconfidence = round(counts[winner] / len(nearest), 2)",
      "line": "With distances from three features, sort rows by distance, take the first k = 3, count labels in a plain dict and pick max(counts, key=counts.get)"
    },
    "lesson": {
      "lead": "With distances from three features, sort rows by distance, take the first k = 3, count labels in a plain dict and pick max(counts, key=counts.get). The vote share is counts[winner] / 3.",
      "steps": [
        "Store the 4 three-feature rows and query q = {\"f\": [4, 4, 4]}, then write the zipped distance function.",
        "Set ordered = sorted(rows, key=lambda r: distance(r, q)) and nearest = ordered[:3].",
        "Count labels in counts, pick winner = max(counts, key=counts.get), set confidence = round(counts[winner] / len(nearest), 2) and print counts, prediction and confidence."
      ],
      "code": "import math\nrows = [\n    {\"f\": [1, 1, 1], \"label\": \"low\"},\n    {\"f\": [2, 3, 2], \"label\": \"low\"},\n    {\"f\": [8, 8, 7], \"label\": \"high\"},\n    {\"f\": [7, 9, 8], \"label\": \"high\"}\n]\nq = {\"f\": [4, 4, 4]}\ndef distance(a, main_partner):\n    main_companion = 0\n    for main_candidate, main_entry in zip(a[\"f\"], main_partner[\"f\"]):\n        main_companion += (main_candidate - main_entry) ** 2\n    return math.sqrt(main_companion)\nordered = sorted(rows, key=lambda r: distance(r, q))\nnearest = ordered[:3]\ncounts = {}\nfor r in nearest:\n    label = r[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\nwinner = max(counts, key=counts.get)\nconfidence = round(counts[winner] / len(nearest), 2)\nprint(\"nearest labels:\", [r[\"label\"] for r in nearest])\nprint(\"counts:\", counts)\nprint(\"prediction:\", winner, \"confidence:\", confidence)",
      "tip": "The nearest 3 labels are low, low, high. counts is {'low': 2, 'high': 1}. The prediction is low with confidence 0.67, using all three features through the zipped distance loop.",
      "output": "nearest labels: ['low', 'low', 'high']\ncounts: {'low': 2, 'high': 1}\nprediction: low confidence: 0.67\n"
    },
    "task": "Use the four three-feature rows from the previous task and set the query features to {{n:1}}, {{n:6}}, {{n:4}}. Sort the rows by zipped distance, take the first {{n:3}}, count the labels and pick the winner with its confidence rounded to {{n:2}} decimals. Print the nearest labels, counts, prediction and confidence. {{out:nearest labels: ['low', 'high', 'low']\\ncounts: {'low': 2, 'high': 1}\\nprediction: low confidence: 0.67}}",
    "expected": "nearest labels: ['low', 'high', 'low']\ncounts: {'low': 2, 'high': 1}\nprediction: low confidence: 0.67",
    "hint": "The three nearest labels to the new query are low, high and low. The low label has two of the three votes.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*q = \{"f": \[1, 6, 4\]\})(?=[^]*for x, y in zip\(a\["f"\], b\["f"\]\):)(?=[^]*nearest = ordered\[:3\])(?=[^]*confidence = round\(counts\[winner\] \/ len\(nearest\), 2\))/,
      "message": "Sort rows by zipped three-feature distance, take k=3 and print a majority prediction with confidence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "build 200 points",
    "ref": {
      "title": "200 points in a loop",
      "text": "A big table can be built in a loop without typing 200 dicts.",
      "code": "points = []\nfor i in range(200):\n    x = i % 20\n    y = i // 20\n    label = \"low\" if x < 10 else \"high\"\n    points.append({\"x\": x, \"y\": y, \"label\": label})",
      "line": "A big table can be built in a loop without typing 200 dicts"
    },
    "lesson": {
      "lead": "A big table can be built in a loop without typing 200 dicts. Here 200 points sit on a 20 by 10 grid; x = i % 20 and y = i // 20 make every point fixed, with label low for x under 10 and high otherwise.",
      "steps": [
        "Make an empty list called points.",
        "Loop for i in range(200): set x = i % 20, y = i // 20 and label = \"low\" if x < 10 else \"high\".",
        "Append the dict to points and print the count, first point, last point, low count and high count."
      ],
      "code": "points = []\nfor i in range(200):\n    x = i % 20\n    y = i // 20\n    label = \"low\" if x < 10 else \"high\"\n    points.append({\"x\": x, \"y\": y, \"label\": label})\nlow_count = sum(1 for main_dot in points if main_dot[\"label\"] == \"low\")\nhigh_count = sum(1 for main_dot in points if main_dot[\"label\"] == \"high\")\nprint(\"points:\", len(points))\nprint(\"first:\", points[0])\nprint(\"last:\", points[-1])\nprint(\"low count:\", low_count)\nprint(\"high count:\", high_count)",
      "tip": "There are 200 points: 100 low on the left half and 100 high on the right half. The first point is (0, 0) low and the last is (19, 9) high. Every point comes from the loop index, so each run is identical.",
      "output": "points: 200\nfirst: {'x': 0, 'y': 0, 'label': 'low'}\nlast: {'x': 19, 'y': 9, 'label': 'high'}\nlow count: 100\nhigh count: 100\n"
    },
    "task": "Build {{n:160}} points in a loop on a {{n:16}} by {{n:10}} grid: set {{v:x}} to the loop index remainder {{n:16}}, {{v:y}} to the index floor divided by {{n:16}}, and the label to low when x is under {{n:8}}, otherwise high. Print the count, first point, last point, low count and high count. {{out:count: 160\\nfirst: {'x': 0, 'y': 0, 'label': 'low'}\\nlast: {'x': 15, 'y': 9, 'label': 'high'}\\nlow count: 80\\nhigh count: 80}}",
    "expected": "count: 160\nfirst: {'x': 0, 'y': 0, 'label': 'low'}\nlast: {'x': 15, 'y': 9, 'label': 'high'}\nlow count: 80\nhigh count: 80",
    "hint": "Use for i in range(160), x = i % 16 and y = i // 16. The first point is at (0, 0) and the last is at (15, 9).",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*for i in range\(160\):)(?=[^]*x = i % 16)(?=[^]*y = i \/\/ 16)(?=[^]*label = "low" if x < 8 else "high")(?=[^]*print\("count:", len\(points\)\))/,
      "message": "Build a fixed table of loop-generated labelled points and print the count, ends and label totals.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "query all 200",
    "ref": {
      "title": "cost of one query",
      "text": "One query compared with all 200 points costs 200 distance calls. A loop tracks the best distance and counts every comparison.",
      "code": "comparisons = 0\nbest = None\nnearest = None\nfor p in points:\n    d = distance(p, q)\n    comparisons += 1\n    if best is None or d < best:\n        best = d\n        nearest = p",
      "line": "One query compared with all 200 points costs 200 distance calls"
    },
    "lesson": {
      "lead": "One query compared with all 200 points costs 200 distance calls. A loop tracks the best distance and counts every comparison. The nearest point to (9.6, 4.5) is (10, 4) high at distance 0.64.",
      "steps": [
        "Build the 200 points in a loop and set q = {\"x\": 9.6, \"y\": 4.5}. Define distance(a, b).",
        "Loop over every point: compute d = distance(p, q), add 1 to comparisons and replace best and nearest when d is smaller.",
        "Print the comparisons, the nearest point, the rounded best distance and whether comparisons equals len(points)."
      ],
      "code": "import math\npoints = []\nfor main_mark in range(200):\n    x = main_mark % 20\n    y = main_mark // 20\n    label = \"low\" if x < 10 else \"high\"\n    points.append({\"x\": x, \"y\": y, \"label\": label})\nq = {\"x\": 9.6, \"y\": 4.5}\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\ncomparisons = 0\nbest = None\nnearest = None\nfor p in points:\n    d = distance(p, q)\n    comparisons += 1\n    if best is None or d < best:\n        best = d\n        nearest = p\nprint(\"comparisons:\", comparisons)\nprint(\"nearest:\", nearest)\nprint(\"distance:\", round(best, 2))\nprint(\"same as point count:\", comparisons == len(points))",
      "tip": "The loop runs once per point, so comparisons is 200 and matches len(points). The nearest point is (10, 4) high at 0.64. The cost of one query grows with the number of rows: 200 rows means 200 distance calls.",
      "output": "comparisons: 200\nnearest: {'x': 10, 'y': 4, 'label': 'high'}\ndistance: 0.64\nsame as point count: True\n"
    },
    "task": "Build the same {{n:160}} points from the {{n:16}} by {{n:10}} grid with low for x under {{n:8}}. Set {{v:spot}} to x {{n:7.7}}, y {{n:4.2}}. Loop over every point, count each {{v:comparisons}} call, keep the best distance and nearest point, and print the comparisons, nearest point, rounded distance and whether comparisons equals the point count. {{out:comparisons: 160\\nnearest: {'x': 8, 'y': 4, 'label': 'high'}\\ndistance: 0.36\\nsame as point count: true}}",
    "expected": "comparisons: 160\nnearest: {'x': 8, 'y': 4, 'label': 'high'}\ndistance: 0.36\nsame as point count: true",
    "hint": "The first nearest point is at (8, 4) high, with distance 0.36. Keep the strict less-than check so later ties do not replace it.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*for i in range\(160\):)(?=[^]*spot = \{"x": 7\.7, "y": 4\.2\})(?=[^]*comparisons = 0)(?=[^]*d = distance\(p, spot\))(?=[^]*comparisons \+= 1)(?=[^]*if best is None or d < best:)(?=[^]*print\("same as point count:", comparisons == len\(points\)\))/,
      "message": "Compare one query with all loop-built points, count the comparisons and print the nearest point and distance.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "features and cost challenge",
    "intro": "No new words. Pick your own three-feature rows and a grid query, then check the distance cost.",
    "task": "Choose your own four three-feature rows with two labels: each a dict with {{s:\"f\"}} (a list of three numbers) and {{s:\"label\"}}, and pick your own query {{v:q}} with three features. Write {{fn:distance}} with a zipped loop over the feature pairs, sort the rows, take the first {{n:3}}, count the labels, and print the prediction and confidence. Then build a grid of {{n:160}} points (or choose your own grid size) with low for x under {{n:8}}, set {{v:q2}} to {{s:\"x\"}} and {{s:\"y\"}}, and loop with a separate {{fn:distance2}} to count comparisons and track the nearest point. Print the comparisons and the nearest label with its x and y. Finish with a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*zip\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*for\s+i\s+in\s+range\s*\()(?=[\s\S]*def\s+distance2\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use a zipped loop in distance, sorted rows for the vote, and a separate distance2 loop that counts comparisons."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "held-out row",
    "ref": {
      "title": "held-out row check",
      "text": "A held-out row is kept out of the training table. Predict its label from the training rows with k = 3, then compare the prediction with the known label.",
      "code": "ordered = sorted(train, key=lambda r: distance(r, row))\nnearest = ordered[:3]\nprint([r[\"label\"] for r in nearest])\nprint(predicted == row[\"label\"])",
      "line": "A held-out row is kept out of the training table"
    },
    "lesson": {
      "lead": "A held-out row is kept out of the training table. Predict its label from the training rows with k = 3, then compare the prediction with the known label. The first held-out row is (1.5, 2.0) low; its 3 nearest training rows are all low.",
      "steps": [
        "Store the 10 training rows and 6 held-out rows, with the high point at (3, 3) among the low group.",
        "Define distance(a, b). Take row = held[0], build ordered = sorted(train, key=lambda r: distance(r, row)) and nearest = ordered[:3].",
        "Count labels in counts, pick predicted = max(counts, key=counts.get), and print the nearest labels, prediction, actual label and match."
      ],
      "code": "import math\ntrain = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"y\": 2.0, \"label\": \"low\"},\n    {\"x\": 2.5, \"y\": 1.0, \"label\": \"low\"},\n    {\"x\": 3.5, \"y\": 3.0, \"label\": \"low\"},\n    {\"x\": 6.5, \"y\": 6.0, \"label\": \"high\"},\n    {\"x\": 7.5, \"y\": 7.5, \"label\": \"high\"},\n    {\"x\": 5.0, \"y\": 5.0, \"label\": \"low\"}\n]\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\nrow = held[0]\nordered = sorted(train, key=lambda r: distance(r, row))\nnearest = ordered[:3]\ncounts = {}\nfor r in nearest:\n    label = r[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\npredicted = max(counts, key=counts.get)\nprint(\"held row:\", row)\nprint(\"nearest labels:\", [r[\"label\"] for r in nearest])\nprint(\"prediction:\", predicted)\nprint(\"actual:\", row[\"label\"], \"match:\", predicted == row[\"label\"])",
      "tip": "The 3 nearest training rows to (1.5, 2.0) are all low, so counts is {'low': 3} and the prediction is low. The known label is also low, so match is True. The held-out row is never used to make its own prediction.",
      "output": "held row: {'x': 1.5, 'y': 2.0, 'label': 'low'}\nnearest labels: ['low', 'low', 'low']\nprediction: low\nactual: low match: True\n"
    },
    "task": "Use the ten training rows and six held-out rows from the lesson. Check the last held-out row at x {{n:5}}, y {{n:5}} with a known label of low. Sort the training rows by distance, take the first {{n:3}}, count the labels and pick the prediction. Print the nearest labels in order, the prediction, the actual label and whether they match. {{out:nearest labels: ['high', 'high', 'high']\\nprediction: high\\nactual: low\\nmatch: false}}",
    "expected": "nearest labels: ['high', 'high', 'high']\nprediction: high\nactual: low\nmatch: false",
    "hint": "The three nearest training rows to that point are all high, so the prediction misses the low label. The held-out row never trains itself.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*row = held\[5\])(?=[^]*ordered = sorted\(train, key=lambda r: distance\(r, row\)\))(?=[^]*nearest = ordered\[:3\])(?=[^]*predicted = max\(counts, key=counts\.get\))(?=[^]*print\("match:", predicted == row\["label"\]\))/,
      "message": "Predict one held-out row from the training table with k=3 and compare the prediction with its known label.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "predict helper",
    "ref": {
      "title": "predict function",
      "text": "Write predict(train, query, k) once. It sorts training rows by distance, slices the first k, counts labels in a plain dict, picks max(counts, key=counts.get) and returns the label with its confidence.",
      "code": "def predict(train, query, k):\n    ordered = sorted(train, key=lambda main_trace: distance(main_trace, query))\n    nearest = ordered[:k]\n    counts = {}\n    for main_trace in nearest:\n        counts[main_trace[\"label\"]] = counts.get(main_trace[\"label\"], 0) + 1\n    winner = max(counts, key=counts.get)\n    return winner, round(counts[winner] / k, 2)",
      "line": "Write predict(train, query, k) once"
    },
    "lesson": {
      "lead": "Write predict(train, query, k) once. It sorts training rows by distance, slices the first k, counts labels in a plain dict, picks max(counts, key=counts.get) and returns the label with its confidence.",
      "steps": [
        "Store the 10 training rows and 6 held-out rows, then define distance(a, b).",
        "Write predict(train, query, k) that sorts by distance, takes ordered[:k], counts labels in a plain dict, picks the winner and returns winner, confidence.",
        "Call label, confidence = predict(train, held[0], 3) and print label and confidence."
      ],
      "code": "import math\ntrain = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"y\": 2.0, \"label\": \"low\"},\n    {\"x\": 2.5, \"y\": 1.0, \"label\": \"low\"},\n    {\"x\": 3.5, \"y\": 3.0, \"label\": \"low\"},\n    {\"x\": 6.5, \"y\": 6.0, \"label\": \"high\"},\n    {\"x\": 7.5, \"y\": 7.5, \"label\": \"high\"},\n    {\"x\": 5.0, \"y\": 5.0, \"label\": \"low\"}\n]\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\ndef predict(train, query, k):\n    ordered = sorted(train, key=lambda main_spot: distance(main_spot, query))\n    nearest = ordered[:k]\n    counts = {}\n    for main_spot in nearest:\n        label = main_spot[\"label\"]\n        counts[label] = counts.get(label, 0) + 1\n    winner = max(counts, key=counts.get)\n    confidence = round(counts[winner] / k, 2)\n    return winner, confidence\nlabel, confidence = predict(train, held[0], 3)\nprint(\"label:\", label)\nprint(\"confidence:\", confidence)",
      "tip": "For held[0], all 3 nearest rows are low, so label is low and confidence is 3 / 3 = 1.0. The helper keeps the voting steps in one place so every held-out row uses the same rule.",
      "output": "label: low\nconfidence: 1.0\n"
    },
    "task": "Use the same train and held lists from the lesson. Write {{fn:predict}} taking train, query and k; it sorts by distance, counts the first k labels and returns the winner with its rounded confidence. Call it for the fifth held-out row at x {{n:7.5}}, y {{n:7.5}} with k {{n:3}}. Print the label and confidence. {{out:label: high\\nconfidence: 1.0}}",
    "expected": "label: high\nconfidence: 1.0",
    "hint": "Return two values from predict and unpack them into label and confidence. The nearest three rows for that held-out row are all high.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def predict\(train, query, k\):)(?=[^]*return winner, round\(counts\[winner\] \/ len\(nearest\), 2\))(?=[^]*predict\(train, held\[4\], 3\))(?=[^]*print\("confidence:", confidence\))/,
      "message": "Write a reusable predict helper that returns the winner and confidence, then call it on one held-out row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "check six rows",
    "ref": {
      "title": "check held-out rows",
      "text": "Loop over the 6 held-out rows, call predict(train, row, 3), compare the prediction with the row's known label, and print one line for each row with its number, actual, predicted and match.",
      "code": "for number, row in enumerate(held, start=1):\n    predicted, confidence = predict(train, row, 3)\n    match = predicted == row[\"label\"]\n    print(number, \"actual:\", row[\"label\"], \"predicted:\", predicted, \"match:\", match)",
      "line": "Loop over the 6 held-out rows, call predict(train, row, 3), compare the prediction with the…"
    },
    "lesson": {
      "lead": "Loop over the 6 held-out rows, call predict(train, row, 3), compare the prediction with the row's known label, and print one line for each row with its number, actual, predicted and match.",
      "steps": [
        "Store train, held and distance, then write predict(train, query, k) returning winner and confidence.",
        "Loop for number, row in enumerate(held, start=1): predict with k = 3 and set match = predicted == row[\"label\"].",
        "Print one line per held-out row with number, actual label, prediction and match."
      ],
      "code": "import math\ntrain = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"y\": 2.0, \"label\": \"low\"},\n    {\"x\": 2.5, \"y\": 1.0, \"label\": \"low\"},\n    {\"x\": 3.5, \"y\": 3.0, \"label\": \"low\"},\n    {\"x\": 6.5, \"y\": 6.0, \"label\": \"high\"},\n    {\"x\": 7.5, \"y\": 7.5, \"label\": \"high\"},\n    {\"x\": 5.0, \"y\": 5.0, \"label\": \"low\"}\n]\ndef distance(main_path, main_street):\n    return math.sqrt((main_path[\"x\"] - main_street[\"x\"]) ** 2 + (main_path[\"y\"] - main_street[\"y\"]) ** 2)\ndef predict(train, query, k):\n    ordered = sorted(train, key=lambda main_corner: distance(main_corner, query))\n    nearest = ordered[:k]\n    main_post = {}\n    for main_corner in nearest:\n        label = main_corner[\"label\"]\n        main_post[label] = main_post.get(label, 0) + 1\n    winner = max(main_post, key=main_post.get)\n    confidence = round(main_post[winner] / k, 2)\n    return winner, confidence\nfor number, row in enumerate(held, start=1):\n    predicted, confidence = predict(train, row, 3)\n    match = predicted == row[\"label\"]\n    print(number, \"actual:\", row[\"label\"], \"predicted:\", predicted, \"match:\", match)",
      "tip": "Rows 1 to 5 match and row 6 does not. Row 6 at (5, 5) is labelled low, but its nearest training rows are high, so k = 3 predicts high. Checking one by one shows where the error sits.",
      "output": "1 actual: low predicted: low match: True\n2 actual: low predicted: low match: True\n3 actual: low predicted: low match: True\n4 actual: high predicted: high match: True\n5 actual: high predicted: high match: True\n6 actual: low predicted: high match: False\n"
    },
    "task": "Use the same train and held lists and the {{fn:predict}} helper from the lesson. Loop over the held-out rows with {{fn:enumerate}} starting at {{n:1}}, predict with k {{n:3}}, and print the row number, actual label, predicted label and match flag on one line for each row. {{out:1 actual: low predicted: low match: true\\n2 actual: low predicted: low match: true\\n3 actual: low predicted: low match: true\\n4 actual: high predicted: high match: true\\n5 actual: high predicted: high match: true\\n6 actual: low predicted: high match: false}}",
    "expected": "1 actual: low predicted: low match: true\n2 actual: low predicted: low match: true\n3 actual: low predicted: low match: true\n4 actual: high predicted: high match: true\n5 actual: high predicted: high match: true\n6 actual: low predicted: high match: false",
    "hint": "Call predict with train, row and 3. Set match to predicted == row label before printing.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*for number, row in enumerate\(held, start=1\):)(?=[^]*predicted, confidence = predict\(train, row, 3\))(?=[^]*match = predicted == row\["label"\])(?=[^]*print\(number, "actual:", row\["label"\], "predicted:", predicted, "match:", match\))/,
      "message": "Loop over held-out rows, predict each with k=3 and print a line with the actual label, prediction and match.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "accuracy fraction",
    "ref": {
      "title": "accuracy fraction",
      "text": "Accuracy is correct predictions divided by the number of held-out rows. With 5 correct out of 6, 5 / 6 rounds to 0.83, or 83.3 percent.",
      "code": "correct = 0\nfor row in held:\n    predicted, confidence = predict(train, row, 3)\n    if predicted == row[\"label\"]:\n        correct += 1\naccuracy = correct / len(held)\nprint(correct, len(held), round(accuracy, 2), round(accuracy * 100, 1))",
      "line": "Accuracy is correct predictions divided by the number of held-out rows"
    },
    "lesson": {
      "lead": "Accuracy is correct predictions divided by the number of held-out rows. With 5 correct out of 6, 5 / 6 rounds to 0.83, or 83.3 percent.",
      "steps": [
        "Store train, held, distance and predict as before.",
        "Loop over held: predict with k = 3 and add 1 to correct when predicted equals row[\"label\"].",
        "Compute accuracy = correct / len(held). Print correct, total, round(accuracy, 2) and round(accuracy * 100, 1)."
      ],
      "code": "import math\ntrain = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"y\": 2.0, \"label\": \"low\"},\n    {\"x\": 2.5, \"y\": 1.0, \"label\": \"low\"},\n    {\"x\": 3.5, \"y\": 3.0, \"label\": \"low\"},\n    {\"x\": 6.5, \"y\": 6.0, \"label\": \"high\"},\n    {\"x\": 7.5, \"y\": 7.5, \"label\": \"high\"},\n    {\"x\": 5.0, \"y\": 5.0, \"label\": \"low\"}\n]\ndef distance(a, main_flag):\n    return math.sqrt((a[\"x\"] - main_flag[\"x\"]) ** 2 + (a[\"y\"] - main_flag[\"y\"]) ** 2)\ndef predict(train, query, k):\n    ordered = sorted(train, key=lambda raw_probe: distance(raw_probe, query))\n    nearest = ordered[:k]\n    raw_cue = {}\n    for raw_probe in nearest:\n        label = raw_probe[\"label\"]\n        raw_cue[label] = raw_cue.get(label, 0) + 1\n    winner = max(raw_cue, key=raw_cue.get)\n    confidence = round(raw_cue[winner] / k, 2)\n    return winner, confidence\ncorrect = 0\nfor row in held:\n    predicted, confidence = predict(train, row, 3)\n    if predicted == row[\"label\"]:\n        correct += 1\ntotal = len(held)\naccuracy = correct / total\nprint(\"correct:\", correct, \"of\", total)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"percent:\", round(accuracy * 100, 1))",
      "tip": "5 of the 6 held-out rows are correct. 5 / 6 is 0.8333, which rounds to 0.83, and 83.3 percent. Accuracy makes one error easy to compare across different k values.",
      "output": "correct: 5 of 6\naccuracy: 0.83\npercent: 83.3\n"
    },
    "task": "Use the same train and held lists and {{fn:predict}}. Predict every held-out row with k {{n:3}} and count how many match the known label. Print the correct count, total rows, accuracy rounded to {{n:2}} decimals and accuracy as a percent rounded to {{n:1}} decimal. {{out:correct: 5\\ntotal: 6\\naccuracy: 0.83\\npercent: 83.3}}",
    "expected": "correct: 5\ntotal: 6\naccuracy: 0.83\npercent: 83.3",
    "hint": "Add one to correct when predicted equals row label. Divide correct by len(held) for the accuracy fraction.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*correct = 0)(?=[^]*for row in held:)(?=[^]*predicted, confidence = predict\(train, row, 3\))(?=[^]*accuracy = correct \/ len\(held\))(?=[^]*print\("percent:", round\(accuracy \* 100, 1\)\))/,
      "message": "Count correct predictions on the held-out rows and print the accuracy fraction and percent.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "compare k values",
    "ref": {
      "title": "compare k on held-out",
      "text": "Test k = 1, k = 3 and k = 5 on the same held-out rows. Count correct predictions and divide by 6 for each k.",
      "code": "for k in [1, 3, 5]:\n    correct = 0\n    for row in held:\n        predicted, confidence = predict(train, row, k)\n        if predicted == row[\"label\"]:\n            correct += 1\n    print(\"k:\", k, \"correct:\", correct, \"accuracy:\", round(correct / len(held), 2))",
      "line": "Test k = 1, k = 3 and k = 5 on the same held-out rows"
    },
    "lesson": {
      "lead": "Test k = 1, k = 3 and k = 5 on the same held-out rows. Count correct predictions and divide by 6 for each k. Here k = 1 gets 4 of 6, while k = 3 and k = 5 get 5 of 6.",
      "steps": [
        "Store train, held, distance and predict as before.",
        "Loop over k in [1, 3, 5]. For each k, count correct predictions over all 6 held-out rows.",
        "Print k, correct and round(correct / len(held), 2) for each k."
      ],
      "code": "import math\ntrain = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 3, \"label\": \"high\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"y\": 2.0, \"label\": \"low\"},\n    {\"x\": 2.5, \"y\": 1.0, \"label\": \"low\"},\n    {\"x\": 3.5, \"y\": 3.0, \"label\": \"low\"},\n    {\"x\": 6.5, \"y\": 6.0, \"label\": \"high\"},\n    {\"x\": 7.5, \"y\": 7.5, \"label\": \"high\"},\n    {\"x\": 5.0, \"y\": 5.0, \"label\": \"low\"}\n]\ndef distance(raw_twin, raw_pair):\n    return math.sqrt((raw_twin[\"x\"] - raw_pair[\"x\"]) ** 2 + (raw_twin[\"y\"] - raw_pair[\"y\"]) ** 2)\ndef predict(train, query, k):\n    ordered = sorted(train, key=lambda raw_mate: distance(raw_mate, query))\n    nearest = ordered[:k]\n    raw_partner = {}\n    for raw_mate in nearest:\n        label = raw_mate[\"label\"]\n        raw_partner[label] = raw_partner.get(label, 0) + 1\n    winner = max(raw_partner, key=raw_partner.get)\n    confidence = round(raw_partner[winner] / k, 2)\n    return winner, confidence\nfor k in [1, 3, 5]:\n    correct = 0\n    for row in held:\n        predicted, confidence = predict(train, row, k)\n        if predicted == row[\"label\"]:\n            correct += 1\n    accuracy = round(correct / len(held), 2)\n    print(\"k:\", k, \"correct:\", correct, \"of\", len(held), \"accuracy:\", accuracy)",
      "tip": "k = 1 gets 4 of 6 right and misses the boundary row (3.5, 3.0). k = 3 gets 5 of 6 and k = 5 gets 5 of 6. The held-out check lets you compare k values before choosing one.",
      "output": "k: 1 correct: 4 of 6 accuracy: 0.67\nk: 3 correct: 5 of 6 accuracy: 0.83\nk: 5 correct: 5 of 6 accuracy: 0.83\n"
    },
    "task": "Use the same train and held lists and {{fn:predict}}. Test k values {{n:1}}, {{n:3}} and {{n:5}} on the same held-out rows. For each k, count correct predictions and print the k, correct count, total and rounded accuracy. {{out:k: 1 correct: 4 of 6 accuracy: 0.67\\nk: 3 correct: 5 of 6 accuracy: 0.83\\nk: 5 correct: 5 of 6 accuracy: 0.83}}",
    "expected": "k: 1 correct: 4 of 6 accuracy: 0.67\nk: 3 correct: 5 of 6 accuracy: 0.83\nk: 5 correct: 5 of 6 accuracy: 0.83",
    "hint": "Put the count loop inside a loop over k in [1, 3, 5]. Each held-out row gets a fresh prediction for the current k.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*for k in \[1, 3, 5\]:)(?=[^]*correct = 0)(?=[^]*for row in held:)(?=[^]*predicted, confidence = predict\(train, row, k\))(?=[^]*print\("k:", k, "correct:", correct, "of", len\(held\), "accuracy:", round\(correct \/ len\(held\), 2\)\))/,
      "message": "Compare k=1, k=3 and k=5 accuracy on the same held-out rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "accuracy challenge",
    "intro": "No new words. Pick your own training and held-out rows, predict with k of 3 and check accuracy.",
    "task": "Choose your own eight training rows and six held-out rows with two labels (each a dict with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}). Write {{fn:distance}} and {{fn:predict}} taking train, query and k, returning the winner and its rounded confidence. Loop over the held-out rows with {{fn:enumerate}} starting at {{n:1}}, predict with k {{n:3}} and print the number, actual label, predicted label and match flag. Then print the correct count, total, rounded accuracy, rounded percent, and a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\btrain\s*=\s*\[)(?=[\s\S]*\bheld\s*=\s*\[)(?=[\s\S]*def\s+distance\s*\()(?=[\s\S]*def\s+predict\s*\()(?=[\s\S]*enumerate\s*\(\s*held\s*,\s*start\s*=\s*1\s*\))(?=[\s\S]*predict\s*\([^)]*,\s*3\s*\))(?=[\s\S]*accuracy)(?=[\s\S]*percent)(?=[\s\S]*print\s*\()/,
      "message": "Write distance and predict, loop over held rows with enumerate, predict with k=3 and print accuracy and percent."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "chart two groups",
    "ref": {
      "title": "two markers for labels",
      "text": "A scatter chart shows each row as one point.",
      "code": "ax.scatter(xs_low, ys_low, marker=\"o\", label=\"low\")\nax.scatter(xs_high, ys_high, marker=\"^\", label=\"high\")\nax.set_xlabel(\"First number\")\nax.set_ylabel(\"Second number\")\nplt.close(fig)",
      "line": "A scatter chart shows each row as one point"
    },
    "lesson": {
      "lead": "A scatter chart shows each row as one point. Split the rows by label, draw the low group with marker \"o\" and the high group with marker \"^\", add labelled axes and a legend, save to a buffer and close the figure. Never call plt.show().",
      "steps": [
        "Store the 10 labelled points (5 low and 5 high).",
        "Split into lows and highs with list comprehensions. Draw lows with marker \"o\" and highs with marker \"^\" in ax.scatter.",
        "Add a title, x label, y label and legend. Save to io.BytesIO with fig.savefig(buf, format=\"png\"), close with plt.close(fig) and print the counts and saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 8, \"label\": \"high\"}\n]\nlows = [raw_companion for raw_companion in points if raw_companion[\"label\"] == \"low\"]\nhighs = [raw_companion for raw_companion in points if raw_companion[\"label\"] == \"high\"]\nfig, ax = plt.subplots(figsize=(5, 4))\nax.scatter([raw_companion[\"x\"] for raw_companion in lows], [raw_companion[\"y\"] for raw_companion in lows], marker=\"o\", color=\"#f6ac3c\", edgecolor=\"#7a4d10\", s=70, label=\"low\")\nax.scatter([raw_companion[\"x\"] for raw_companion in highs], [raw_companion[\"y\"] for raw_companion in highs], marker=\"^\", color=\"#7fb3d5\", edgecolor=\"#2b5d7a\", s=70, label=\"high\")\nax.set_title(\"Two label groups\")\nax.set_xlabel(\"First number\")\nax.set_ylabel(\"Second number\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"low points:\", len(lows))\nprint(\"high points:\", len(highs))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The chart has 5 circle points for low and 5 triangle points for high. The legend names the groups, and both axes have labels. The figure is saved in memory and closed, so no window opens.",
      "output": "low points: 5\nhigh points: 5\nsaved in memory: True\n"
    },
    "task": "Use the ten labelled points from the lesson. Split them into {{v:lows}} and {{v:highs}} with list comprehensions. Draw low points with marker {{s:\"o\"}} and high points with marker {{s:\"^\"}}, add the title {{s:\"Two labelled groups\"}}, the x label {{s:\"First number\"}}, the y label {{s:\"Second number\"}} and a legend. Save the figure to an in-memory buffer as PNG and close it. Print the low count, high count and whether the buffer has bytes. {{out:low points: 5\\nhigh points: 5\\nsaved in memory: true}}",
    "expected": "low points: 5\nhigh points: 5\nsaved in memory: true",
    "hint": "Call fig.savefig on an io.BytesIO buffer with format=\"png\" and close the figure with plt.close(fig). Never call plt.show().",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*lows = \[p for p in points if p\["label"\] == "low"\])(?=[^]*highs = \[p for p in points if p\["label"\] == "high"\])(?=[^]*marker="o")(?=[^]*marker="\^")(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Draw two label groups with different scatter markers, add labels, save to a buffer and close the figure.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "mark the query",
    "ref": {
      "title": "mark the query",
      "text": "Mark the query on the same scatter chart with a different marker and a larger size. A star marker makes the new point easy to find next to the labelled circles and triangles.",
      "code": "ax.scatter([q[\"x\"]], [q[\"y\"]], marker=\"*\", s=180, zorder=3, label=\"query\")\nax.set_xlabel(\"First number\")\nax.set_ylabel(\"Second number\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "Mark the query on the same scatter chart with a different marker and a larger size"
    },
    "lesson": {
      "lead": "Mark the query on the same scatter chart with a different marker and a larger size. A star marker makes the new point easy to find next to the labelled circles and triangles. Save the figure to a buffer and close it.",
      "steps": [
        "Store the 10 labelled points and set q = {\"x\": 4.5, \"y\": 4.5}. Split lows and highs.",
        "Draw low circles, high triangles and the query as a large star with ax.scatter([q[\"x\"]], [q[\"y\"]], marker=\"*\", s=180, zorder=3, label=\"query\").",
        "Add title, axis labels and legend. Save to buf, close the figure and print the query and saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 8, \"label\": \"high\"}\n]\nq = {\"x\": 4.5, \"y\": 4.5}\nlows = [raw_candidate for raw_candidate in points if raw_candidate[\"label\"] == \"low\"]\nhighs = [raw_candidate for raw_candidate in points if raw_candidate[\"label\"] == \"high\"]\nfig, ax = plt.subplots(figsize=(5, 4))\nax.scatter([raw_candidate[\"x\"] for raw_candidate in lows], [raw_candidate[\"y\"] for raw_candidate in lows], marker=\"o\", color=\"#f6ac3c\", edgecolor=\"#7a4d10\", s=70, label=\"low\")\nax.scatter([raw_candidate[\"x\"] for raw_candidate in highs], [raw_candidate[\"y\"] for raw_candidate in highs], marker=\"^\", color=\"#7fb3d5\", edgecolor=\"#2b5d7a\", s=70, label=\"high\")\nax.scatter([q[\"x\"]], [q[\"y\"]], marker=\"*\", color=\"#d9534f\", edgecolor=\"#7a1f1c\", s=180, zorder=3, label=\"query\")\nax.set_title(\"Two label groups and a query\")\nax.set_xlabel(\"First number\")\nax.set_ylabel(\"Second number\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"query:\", (q[\"x\"], q[\"y\"]))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The query at (4.5, 4.5) appears as a large star between the low circles and the high triangles. The legend now has three entries. The chart is saved in memory and closed.",
      "output": "query: (4.5, 4.5)\nsaved in memory: True\n"
    },
    "task": "Use the ten lesson points and set the query to x {{n:4.5}}, y {{n:4.5}}. Draw low points with marker {{s:\"o\"}}, high points with marker {{s:\"^\"}} and the query as a star with size {{n:180}} and a higher z-order. Add a title, axis labels and a legend, save to an in-memory buffer and close the figure. Print the query tuple and whether the buffer has bytes. {{out:query: (4.5, 4.5)\\nsaved in memory: true}}",
    "expected": "query: (4.5, 4.5)\nsaved in memory: true",
    "hint": "Pass single-item lists for the query coordinates to ax.scatter. Give the star label=\"query\" so the legend includes it.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*q = \{"x": 4\.5, "y": 4\.5\})(?=[^]*marker="\*", s=180, zorder=3, label="query")(?=[^]*ax\.set_title\("Two labelled groups and a query"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))/,
      "message": "Mark the query on a scatter chart with a large star, save the chart to a buffer and close it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "top neighbours report",
    "ref": {
      "title": "top neighbours report",
      "text": "A short neighbour list shows why a vote happened. Loop over the nearest rows with enumerate(ordered[:3], start=1) and print the rank, label and rounded distance for each row.",
      "code": "for rank, row in enumerate(ordered[:3], start=1):\n    print(rank, row[\"label\"], round(distance(row, q), 2))",
      "line": "A short neighbour list shows why a vote happened"
    },
    "lesson": {
      "lead": "A short neighbour list shows why a vote happened. Loop over the nearest rows with enumerate(ordered[:3], start=1) and print the rank, label and rounded distance for each row.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4).",
        "Loop for rank, row in enumerate(ordered[:3], start=1).",
        "Print rank, row label and round(distance(row, q), 2) for each of the 3 rows."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nq = {\"x\": 4, \"y\": 4}\ndef distance(a, raw_spot):\n    return math.sqrt((a[\"x\"] - raw_spot[\"x\"]) ** 2 + (a[\"y\"] - raw_spot[\"y\"]) ** 2)\nrows = []\nfor raw_trace in points:\n    rows.append({\"x\": raw_trace[\"x\"], \"y\": raw_trace[\"y\"], \"label\": raw_trace[\"label\"], \"dist\": round(distance(raw_trace, q), 2)})\nordered = sorted(rows, key=lambda raw_lane: distance(raw_lane, q))\nfor rank, row in enumerate(ordered[:3], start=1):\n    print(rank, row[\"label\"], round(distance(row, q), 2))",
      "tip": "The report prints 1 low 2.24, then 2 high 2.24, then 3 low 3.16. The low row at (2, 3) and the high row at (6, 5) tie at 2.24, so the stable sort shows the earlier low row first.",
      "output": "1 low 2.24\n2 high 2.24\n3 low 3.16\n"
    },
    "task": "Choose your own query point on the same six points from the lesson. Write {{fn:distance}}, build rows with rounded distances and sort them by distance. Loop over the first {{n:5}} rows with {{fn:enumerate}} starting at {{n:1}} and print the rank, label and rounded distance for each row.",
    "expected": "",
    "hint": "Pick any query with two numbers, for example x 4.1 and y 3.9. Build the rows before you sort them.",
    "require": {
      "re": /^(?=[^]*print\s*\()/,
      "message": "Print a ranked list of the nearest rows for your own query point.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    },
    "open": true
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "vote share percent line",
    "ref": {
      "title": "shares as percent",
      "text": "A vote share can be shown as a percent of k.",
      "code": "shares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)}\nprint(\"shares:\", shares)\nprint(\"prediction:\", max(counts, key=counts.get))",
      "line": "A vote share can be shown as a percent of k"
    },
    "lesson": {
      "lead": "A vote share can be shown as a percent of k. Build shares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)} so the line always lists labels in the same order.",
      "steps": [
        "Build and sort the 6 labelled rows for query (4, 4) and take nearest = ordered[:5].",
        "Count labels in counts. Build shares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)}.",
        "Print shares and prediction = max(counts, key=counts.get)."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 4, \"label\": \"high\"}\n]\nraw_path = {\"x\": 4, \"y\": 4}\ndef distance(a, raw_street):\n    return math.sqrt((a[\"x\"] - raw_street[\"x\"]) ** 2 + (a[\"y\"] - raw_street[\"y\"]) ** 2)\nrows = []\nfor raw_block in points:\n    rows.append({\"x\": raw_block[\"x\"], \"y\": raw_block[\"y\"], \"label\": raw_block[\"label\"], \"dist\": round(distance(raw_block, raw_path), 2)})\nordered = sorted(rows, key=lambda raw_corner: distance(raw_corner, raw_path))\nnearest = ordered[:5]\ncounts = {}\nfor raw_corner in nearest:\n    label = raw_corner[\"label\"]\n    counts[label] = counts.get(label, 0) + 1\nshares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)}\nprint(\"counts:\", counts)\nprint(\"shares:\", shares)\nprint(\"prediction:\", max(counts, key=counts.get))",
      "tip": "With k = 5, low has 3 votes and high has 2. The percent shares are high 40.0 and low 60.0, so the prediction is low. Sorted keys keep the shares line in the same order every run.",
      "output": "counts: {'low': 3, 'high': 2}\nshares: {'high': 40.0, 'low': 60.0}\nprediction: low\n"
    },
    "task": "Use the six lesson points and {{v:trace}} at x {{n:4.1}}, y {{n:3.9}} with {{v:trail}} set to {{n:5}}. Count the nearest labels, then build {{v:shares}} as each label count divided by the nearest count and multiplied by {{n:100}}, rounded to {{n:1}} decimal over sorted labels. Print the shares and the prediction. {{out:shares: {'high': 40.0, 'low': 60.0}\\nprediction: low}}",
    "expected": "shares: {'high': 40.0, 'low': 60.0}\nprediction: low",
    "hint": "Sort the labels when you build shares so the line always has the same order. The five nearest labels contain three low and two high.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*trace = \{"x": 4\.1, "y": 3\.9\})(?=[^]*nearest = ordered\[:5\])(?=[^]*shares = \{label: round\(counts\[label\] \/ len\(nearest\) \* 100, 1\) for label in sorted\(counts\)\})(?=[^]*print\("prediction:", max\(counts, key=counts\.get\)\))/,
      "message": "Turn a vote count into percent shares over sorted labels and print the prediction.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "three queries of your choice",
    "ref": {
      "title": "predict three queries",
      "text": "One loop can predict a whole list of queries. For each query, sort the training rows by distance, take the first k = 3, count labels and print the prediction with its vote shares.",
      "code": "for q in queries:\n    ordered = sorted(points, key=lambda raw_hub: distance(raw_hub, q))\n    nearest = ordered[:3]\n    print(\"query:\", (q[\"x\"], q[\"y\"]), \"prediction:\", max(counts, key=counts.get), \"shares:\", shares)",
      "line": "One loop can predict a whole list of queries"
    },
    "lesson": {
      "lead": "One loop can predict a whole list of queries. For each query, sort the training rows by distance, take the first k = 3, count labels and print the prediction with its vote shares. Keep the training table fixed for every query.",
      "steps": [
        "Store the 10 labelled points and queries = [{\"x\": 4, \"y\": 4}, {\"x\": 6.2, \"y\": 5.6}, {\"x\": 2.2, \"y\": 2.4}].",
        "Define distance(a, b). For each q in queries, sort points by distance, take ordered[:3] and count labels in counts.",
        "Build shares with counts[label] / 3 rounded to 2 decimals over sorted labels. Print query coordinates, prediction and shares."
      ],
      "code": "import math\npoints = [\n    {\"x\": 1, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 2, \"label\": \"low\"},\n    {\"x\": 1, \"y\": 3, \"label\": \"low\"},\n    {\"x\": 3, \"y\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"y\": 4, \"label\": \"low\"},\n    {\"x\": 6, \"y\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 5, \"label\": \"high\"},\n    {\"x\": 5, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"y\": 7, \"label\": \"high\"},\n    {\"x\": 7, \"y\": 8, \"label\": \"high\"}\n]\nqueries = [{\"x\": 4, \"y\": 4}, {\"x\": 6.2, \"y\": 5.6}, {\"x\": 2.2, \"y\": 2.4}]\ndef distance(a, b):\n    return math.sqrt((a[\"x\"] - b[\"x\"]) ** 2 + (a[\"y\"] - b[\"y\"]) ** 2)\nfor q in queries:\n    ordered = sorted(points, key=lambda raw_station: distance(raw_station, q))\n    nearest = ordered[:3]\n    counts = {}\n    for raw_station in nearest:\n        label = raw_station[\"label\"]\n        counts[label] = counts.get(label, 0) + 1\n    winner = max(counts, key=counts.get)\n    shares = {label: round(counts[label] / len(nearest), 2) for label in sorted(counts)}\n    print(\"query:\", (q[\"x\"], q[\"y\"]), \"prediction:\", winner, \"shares:\", shares)",
      "tip": "The first query (4, 4) is low with shares high 0.33 and low 0.67. The second (6.2, 5.6) is high with share 1.0. The third (2.2, 2.4) is low with share 1.0. Each query uses the same 10 training points.",
      "output": "query: (4, 4) prediction: low shares: {'high': 0.33, 'low': 0.67}\nquery: (6.2, 5.6) prediction: high shares: {'high': 1.0}\nquery: (2.2, 2.4) prediction: low shares: {'low': 1.0}\n"
    },
    "task": "Make your own ten labelled points, five low and five high. Write {{fn:distance}} with {{fn:math.sqrt}} and choose three query points of your own. For each query, sort the points by distance, take the first {{n:3}}, count the labels, pick the winner and build shares rounded to {{n:2}} decimals. Print one line per query with the query point, the prediction and the shares.",
    "expected": "",
    "hint": "Write distance with math.sqrt, sort with sorted and a lambda, then count the labels in the first three rows for each query.",
    "require": {
      "re": /(?=[\s\S]*def\s+distance)(?=[\s\S]*sorted\s*\()/,
      "message": "Write distance, sort the points by distance for each query, count the first 3 labels and pick the winner."
    },
    "intro": "Choose your own query points and let the nearest points vote.",
    "open": true
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your chart and report",
    "intro": "No new words. Pick your own labelled points and query, then print the report and draw a scatter chart.",
    "task": "Pick your own eight points with two labels (each a dict with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}) and a query {{v:lane}}. Write {{fn:distance}}, build rows and sort them. Take the first {{n:3}}, count their labels, and print the nearest rows as rank, label and rounded distance. Print the prediction with confidence, and the percent shares over sorted labels. Draw a scatter chart of the two label groups with different markers, show the query as a star with size {{n:180}}, add a title, axis labels and a legend, save the chart to a buffer and close it. Print whether the buffer has bytes and a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bpoints\s*=\s*\[)(?=[\s\S]*\blane\s*=\s*\{)(?=[\s\S]*def\s+distance\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*\[:\s*3\s*\])(?=[\s\S]*ax\.scatter\s*\()(?=[\s\S]*marker\s*=\s*["']\*["'])(?=[\s\S]*legend\s*\(\s*\))(?=[\s\S]*savefig\s*\()(?=[\s\S]*close\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Sort by distance, take the first three for the vote, draw a two-group scatter chart with a star query, save it and print the report."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project z scores",
    "ref": {
      "title": "project rows and z-scores",
      "text": "The project has 15 rows of (hours, score) with a pass or fail label. Build z-scores from those same 15 rows: subtract each column mean and divide by its standard deviation.",
      "code": "def mean(vals):\n    return sum(vals) / len(vals)\n\ndef sd(vals):\n    raw_sign = mean(vals)\n    return math.sqrt(sum((v - raw_sign) ** 2 for v in vals) / (len(vals) - 1))\n\nzh = (r[\"hours\"] - mean_h) / sd_h\nzs = (r[\"score\"] - mean_s) / sd_s",
      "line": "The project has 15 rows of (hours, score) with a pass or fail label"
    },
    "lesson": {
      "lead": "The project has 15 rows of (hours, score) with a pass or fail label. Build z-scores from those same 15 rows: subtract each column mean and divide by its standard deviation. Units 57 and 58 showed both steps.",
      "steps": [
        "Store the 15 project rows. Import math and define mean(vals) and sd(vals) using the sample divisor len(vals) - 1.",
        "Build hours and scores lists from rows, compute mean_h, sd_h, mean_s and sd_s, and make zrows with rounded zh, zs and label.",
        "Print the row count, both means and sds, and the z-scores of the first and last rows."
      ],
      "code": "import math\nrows = [\n    {\"hours\": 1, \"score\": 35, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 45, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 52, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 48, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 55, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 60, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 68, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 62, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 72, \"label\": \"pass\"},\n    {\"hours\": 6, \"score\": 65, \"label\": \"fail\"},\n    {\"hours\": 6, \"score\": 78, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 75, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 85, \"label\": \"pass\"},\n    {\"hours\": 8, \"score\": 80, \"label\": \"pass\"},\n    {\"hours\": 9, \"score\": 90, \"label\": \"pass\"}\n]\ndef mean(vals):\n    return sum(vals) / len(vals)\n\ndef sd(vals):\n    raw_pin = mean(vals)\n    return math.sqrt(sum((v - raw_pin) ** 2 for v in vals) / (len(vals) - 1))\n\nhours = [raw_flag[\"hours\"] for raw_flag in rows]\nscores = [raw_flag[\"score\"] for raw_flag in rows]\nmean_h = mean(hours)\nsd_h = sd(hours)\nmean_s = mean(scores)\nsd_s = sd(scores)\nzrows = []\nfor raw_flag in rows:\n    zrows.append({\n        \"zh\": round((raw_flag[\"hours\"] - mean_h) / sd_h, 4),\n        \"zs\": round((raw_flag[\"score\"] - mean_s) / sd_s, 4),\n        \"label\": raw_flag[\"label\"]\n    })\n\nprint(\"rows:\", len(rows))\nprint(\"hours mean and sd:\", round(mean_h, 2), round(sd_h, 2))\nprint(\"score mean and sd:\", round(mean_s, 2), round(sd_s, 2))\nprint(\"first z:\", round((rows[0][\"hours\"] - mean_h) / sd_h, 2), round((rows[0][\"score\"] - mean_s) / sd_s, 2))\nprint(\"last z:\", round((rows[-1][\"hours\"] - mean_h) / sd_h, 2), round((rows[-1][\"score\"] - mean_s) / sd_s, 2))\nprint(\"z rows:\", len(zrows), \"first z row:\", zrows[0])",
      "tip": "Hours have mean 4.8 and sd 2.37; scores have mean 64.67 and sd 15.74. The first row (1, 35) becomes (-1.61, -1.89) and the last row (9, 90) becomes (1.77, 1.61). Each feature now has mean 0 and sd 1, so neither column dominates the distance.",
      "output": "rows: 15\nhours mean and sd: 4.8 2.37\nscore mean and sd: 64.67 15.74\nfirst z: -1.61 -1.89\nlast z: 1.77 1.61\nz rows: 15 first z row: {'zh': -1.6058, 'zs': -1.8851, 'label': 'fail'}\n"
    },
    "task": "Use the fifteen project rows of hours and score with pass or fail labels. Write {{fn:mean}} and {{fn:sd}} helpers that use the sample divisor one less than the list length. Build {{v:zrows}} with rounded z-scores for hours and score and the same labels. Print the row count, the hours mean, the score mean, the first row z-scores and the last row z-scores. {{out:rows: 15\\nhours mean: 4.8\\nscore mean: 64.67\\nfirst z: -1.61 -1.89\\nlast z: 1.77 1.61}}",
    "expected": "rows: 15\nhours mean: 4.8\nscore mean: 64.67\nfirst z: -1.61 -1.89\nlast z: 1.77 1.61",
    "hint": "Compute each z-score as the value minus the column mean, divided by the column sample sd. Round both z-scores to 2 decimals when printing.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*def mean\(vals\):)(?=[^]*def sd\(vals\):)(?=[^]*len\(vals\) - 1)(?=[^]*zrows = \[\])(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("last z:", round\(\(rows\[-1\]\["hours"\] - mean_h\) \/ sd_h, 2\), round\(\(rows\[-1\]\["score"\] - mean_s\) \/ sd_s, 2\)\))/,
      "message": "Build project z-scores from the fifteen rows and print the row count, means and end z-scores.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project predict",
    "ref": {
      "title": "project k of 3 predictions",
      "text": "Scale each query with the same project means and sds, then compare it with the z-scored rows.",
      "code": "qz = {\"zh\": (q[\"hours\"] - mean_h) / sd_h, \"zs\": (q[\"score\"] - mean_s) / sd_s}\nordered = sorted(zrows, key=lambda next_marker: z_distance(next_marker, qz))\nnearest = ordered[:3]\nwinner = max(counts, key=counts.get)\nshares = {label: round(counts[label] / len(nearest), 2) for label in sorted(counts)}",
      "line": "Scale each query with the same project means and sds, then compare it with the z-scored rows"
    },
    "lesson": {
      "lead": "Scale each query with the same project means and sds, then compare it with the z-scored rows. Sort, take the first k = 3, count labels in a plain dict and print the prediction with its vote shares.",
      "steps": [
        "Store the 15 rows, the 3 queries and the mean and sd helpers. Build zrows and define z_distance(a, b) over zh and zs.",
        "For each q in queries, build qz with the same mean_h, sd_h, mean_s and sd_s, sort zrows by z_distance and take nearest = ordered[:3].",
        "Count labels in counts, pick winner = max(counts, key=counts.get), build shares rounded to 2 decimals over sorted(counts), and print query, prediction and shares."
      ],
      "code": "import math\nrows = [\n    {\"hours\": 1, \"score\": 35, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 45, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 52, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 48, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 55, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 60, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 68, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 62, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 72, \"label\": \"pass\"},\n    {\"hours\": 6, \"score\": 65, \"label\": \"fail\"},\n    {\"hours\": 6, \"score\": 78, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 75, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 85, \"label\": \"pass\"},\n    {\"hours\": 8, \"score\": 80, \"label\": \"pass\"},\n    {\"hours\": 9, \"score\": 90, \"label\": \"pass\"}\n]\nqueries = [\n    {\"hours\": 4.5, \"score\": 62},\n    {\"hours\": 2.5, \"score\": 45},\n    {\"hours\": 5.5, \"score\": 70}\n]\ndef mean(next_cue):\n    return sum(next_cue) / len(next_cue)\n\ndef sd(next_cue):\n    next_clue = mean(next_cue)\n    return math.sqrt(sum((next_beacon - next_clue) ** 2 for next_beacon in next_cue) / (len(next_cue) - 1))\n\nhours = [next_signal[\"hours\"] for next_signal in rows]\nscores = [next_signal[\"score\"] for next_signal in rows]\nmean_h = mean(hours)\nsd_h = sd(hours)\nmean_s = mean(scores)\nsd_s = sd(scores)\nzrows = []\nfor next_signal in rows:\n    zrows.append({\n        \"zh\": round((next_signal[\"hours\"] - mean_h) / sd_h, 4),\n        \"zs\": round((next_signal[\"score\"] - mean_s) / sd_s, 4),\n        \"label\": next_signal[\"label\"]\n    })\n\ndef z_distance(a, b):\n    return math.sqrt((a[\"zh\"] - b[\"zh\"]) ** 2 + (a[\"zs\"] - b[\"zs\"]) ** 2)\nfor q in queries:\n    qz = {\n        \"zh\": round((q[\"hours\"] - mean_h) / sd_h, 4),\n        \"zs\": round((q[\"score\"] - mean_s) / sd_s, 4)\n    }\n    ordered = sorted(zrows, key=lambda next_signal: z_distance(next_signal, qz))\n    nearest = ordered[:3]\n    counts = {}\n    for next_signal in nearest:\n        label = next_signal[\"label\"]\n        counts[label] = counts.get(label, 0) + 1\n    winner = max(counts, key=counts.get)\n    shares = {label: round(counts[label] / len(nearest), 2) for label in sorted(counts)}\n    print(\"query:\", (q[\"hours\"], q[\"score\"]), \"prediction:\", winner, \"shares:\", shares)",
      "tip": "The query (4.5, 62) predicts pass with shares fail 0.33 and pass 0.67. The query (2.5, 45) predicts fail with share 1.0. The query (5.5, 70) predicts pass with shares fail 0.33 and pass 0.67. Every query is scaled with the 15-row means and sds.",
      "output": "query: (4.5, 62) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nquery: (2.5, 45) prediction: fail shares: {'fail': 1.0}\nquery: (5.5, 70) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\n"
    },
    "task": "Use the fifteen project rows and three queries: hours {{n:4.2}}, score {{n:60}}; hours {{n:2.2}}, score {{n:46}}; and hours {{n:5.8}}, score {{n:72}}. Use the same {{fn:mean}} and {{fn:sd}} helpers and {{fn:z_distance}} over zh and zs. Scale each query with the training stats, sort the z-rows, take the first {{n:3}}, count labels, pick the winner and build shares rounded to {{n:2}} decimals over sorted labels. Print the query tuple, prediction and shares for each query. {{out:query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67} }}",
    "expected": "query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}",
    "hint": "Scale each query with mean_h, sd_h, mean_s and sd_s from the training rows. Do not recompute the mean or sd for a query.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*queries = \[\{"hours": 4\.2, "score": 60\}, \{"hours": 2\.2, "score": 46\}, \{"hours": 5\.8, "score": 72\}\])(?=[^]*def z_distance\(a, b\):)(?=[^]*sorted\(zrows, key=lambda r: z_distance\(r, qz\)\))(?=[^]*nearest = ordered\[:3\])(?=[^]*shares = \{label: round\(counts\[label\] \/ len\(nearest\), 2\) for label in sorted\(counts\)\})(?=[^]*print\("query:", \(q\["hours"\], q\["score"\]\), "prediction:", winner, "shares:", shares\))/,
      "message": "Scale each query and predict it with k=3 on the z-scored project rows, printing vote shares.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project report and chart",
    "ref": {
      "title": "project report and chart",
      "text": "Finish the project with a printed report and one chart of the raw rows and queries. Draw fail rows with marker \"x\", pass rows with marker \"o\" and the three queries as stars.",
      "code": "ax.scatter([next_dot[\"hours\"] for next_dot in fails], [next_dot[\"score\"] for next_dot in fails], marker=\"x\", label=\"fail\")\nax.scatter([next_dot[\"hours\"] for next_dot in passes], [next_dot[\"score\"] for next_dot in passes], marker=\"o\", label=\"pass\")\nax.scatter([next_mark[\"hours\"] for next_mark in queries], [next_mark[\"score\"] for next_mark in queries], marker=\"*\", s=180, label=\"queries\")\nax.set_xlabel(\"Hours studied\")\nax.set_ylabel(\"Score (points)\")\nplt.close(fig)",
      "line": "Finish the project with a printed report and one chart of the raw rows and queries"
    },
    "lesson": {
      "lead": "Finish the project with a printed report and one chart of the raw rows and queries. Draw fail rows with marker \"x\", pass rows with marker \"o\" and the three queries as stars. Label the axes, save to a buffer and close the figure.",
      "steps": [
        "Run the 15-row z-score setup and the three-query k = 3 prediction loop so three query lines are printed.",
        "Split rows into fails and passes. Draw fails with marker \"x\", passes with marker \"o\" and queries with marker \"*\", s=180, zorder=3 and label \"queries\".",
        "Add title \"Study rows and three queries\", x label \"Hours studied\", y label \"Score (points)\" and a legend. Save to buf, close the figure and print the saved receipt."
      ],
      "code": "import io\nimport math\nimport matplotlib.pyplot as plt\nrows = [\n    {\"hours\": 1, \"score\": 35, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 45, \"label\": \"fail\"},\n    {\"hours\": 2, \"score\": 52, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 48, \"label\": \"fail\"},\n    {\"hours\": 3, \"score\": 55, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 60, \"label\": \"fail\"},\n    {\"hours\": 4, \"score\": 68, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 62, \"label\": \"pass\"},\n    {\"hours\": 5, \"score\": 72, \"label\": \"pass\"},\n    {\"hours\": 6, \"score\": 65, \"label\": \"fail\"},\n    {\"hours\": 6, \"score\": 78, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 75, \"label\": \"pass\"},\n    {\"hours\": 7, \"score\": 85, \"label\": \"pass\"},\n    {\"hours\": 8, \"score\": 80, \"label\": \"pass\"},\n    {\"hours\": 9, \"score\": 90, \"label\": \"pass\"}\n]\nqueries = [\n    {\"hours\": 4.5, \"score\": 62},\n    {\"hours\": 2.5, \"score\": 45},\n    {\"hours\": 5.5, \"score\": 70}\n]\ndef mean(next_twin):\n    return sum(next_twin) / len(next_twin)\n\ndef sd(next_twin):\n    next_pair = mean(next_twin)\n    return math.sqrt(sum((next_peer - next_pair) ** 2 for next_peer in next_twin) / (len(next_twin) - 1))\n\nhours = [next_mate[\"hours\"] for next_mate in rows]\nscores = [next_mate[\"score\"] for next_mate in rows]\nmean_h = mean(hours)\nsd_h = sd(hours)\nmean_s = mean(scores)\nsd_s = sd(scores)\nzrows = []\nfor next_mate in rows:\n    zrows.append({\n        \"zh\": round((next_mate[\"hours\"] - mean_h) / sd_h, 4),\n        \"zs\": round((next_mate[\"score\"] - mean_s) / sd_s, 4),\n        \"label\": next_mate[\"label\"]\n    })\n\ndef z_distance(a, next_partner):\n    return math.sqrt((a[\"zh\"] - next_partner[\"zh\"]) ** 2 + (a[\"zs\"] - next_partner[\"zs\"]) ** 2)\nfor next_companion in queries:\n    qz = {\n        \"zh\": round((next_companion[\"hours\"] - mean_h) / sd_h, 4),\n        \"zs\": round((next_companion[\"score\"] - mean_s) / sd_s, 4)\n    }\n    ordered = sorted(zrows, key=lambda next_mate: z_distance(next_mate, qz))\n    nearest = ordered[:3]\n    next_entry = {}\n    for next_mate in nearest:\n        label = next_mate[\"label\"]\n        next_entry[label] = next_entry.get(label, 0) + 1\n    winner = max(next_entry, key=next_entry.get)\n    shares = {label: round(next_entry[label] / len(nearest), 2) for label in sorted(next_entry)}\n    print(\"query:\", (next_companion[\"hours\"], next_companion[\"score\"]), \"prediction:\", winner, \"shares:\", shares)\nfails = [next_mate for next_mate in rows if next_mate[\"label\"] == \"fail\"]\npasses = [next_mate for next_mate in rows if next_mate[\"label\"] == \"pass\"]\nfig, ax = plt.subplots(figsize=(5.5, 4))\nax.scatter([next_mate[\"hours\"] for next_mate in fails], [next_mate[\"score\"] for next_mate in fails], marker=\"x\", color=\"#d9534f\", s=70, label=\"fail\")\nax.scatter([next_mate[\"hours\"] for next_mate in passes], [next_mate[\"score\"] for next_mate in passes], marker=\"o\", color=\"#6aa84f\", edgecolor=\"#2f5d1f\", s=70, label=\"pass\")\nax.scatter([next_companion[\"hours\"] for next_companion in queries], [next_companion[\"score\"] for next_companion in queries], marker=\"*\", color=\"#3d85c6\", edgecolor=\"#1f4d7a\", s=180, zorder=3, label=\"queries\")\nax.set_title(\"Study rows and three queries\")\nax.set_xlabel(\"Hours studied\")\nax.set_ylabel(\"Score (points)\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The report prints the three query predictions with their shares, then the saved line. The chart shows fail rows as x marks, pass rows as circles and the three queries as large stars, on labelled axes with a legend. The figure is saved in memory and closed.",
      "output": "query: (4.5, 62) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nquery: (2.5, 45) prediction: fail shares: {'fail': 1.0}\nquery: (5.5, 70) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nsaved in memory: True\n"
    },
    "task": "Use the fifteen project rows and the same three queries from the previous task. Print the three query prediction lines with {{fn:z_distance}} and k {{n:3}}. Then draw fail rows with marker {{s:\"x\"}}, pass rows with marker {{s:\"o\"}} and the three queries as stars with size {{n:180}}. Add the title {{s:\"Study rows and three queries\"}}, the axis labels {{s:\"Hours studied\"}} and {{s:\"Score (points)\"}}, and a legend. Save the chart to a buffer, close it and print whether the buffer has bytes. {{out:query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\\nsaved in memory: true}}",
    "expected": "query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nsaved in memory: true",
    "hint": "Print the three query lines before drawing the chart. Use separate scatter calls for fails, passes and queries.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*queries = \[\{"hours": 4\.2, "score": 60\}, \{"hours": 2\.2, "score": 46\}, \{"hours": 5\.8, "score": 72\}\])(?=[^]*marker="x")(?=[^]*marker="o")(?=[^]*marker="\*", s=180, zorder=3, label="queries")(?=[^]*ax\.set_title\("Study rows and three queries"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Print three project predictions and draw one chart with fail rows, pass rows and the three queries, then save it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "exit ticket: neighbours",
    "intro": "Show the whole project in one script: scale the 15 rows, predict the 3 queries with k = 3, print the vote shares, and draw one chart of the rows and queries. Print only the three query lines, then the closing sentence.",
    "steps": [
      "Store the 15 project rows and 3 queries. Import io, math and matplotlib.pyplot as plt.",
      "Build mean and sd helpers, zrows from the rows, z_distance, and the k = 3 loop that prints one line for each query with its prediction and shares.",
      "Draw the chart with fail x marks, pass circles and query stars, labelled axes and a legend. Save it to buf and close the figure without printing a saved line.",
      "Print only the closing sentence as the fourth line."
    ],
    "task": "Finish the whole unit with the fifteen project rows and the three queries at hours {{n:4.2}}, score {{n:60}}; hours {{n:2.2}}, score {{n:46}}; and hours {{n:5.8}}, score {{n:72}}. Compute the column means and sample sds, build z-rows with zh and zs, and write {{fn:z_distance}}. For each query, scale it with the training stats, sort the z-rows, take the first {{n:3}}, count labels, pick the winner and print the query, prediction and shares rounded to {{n:2}} decimals. Draw one chart with fail rows as {{s:\"x\"}}, pass rows as {{s:\"o\"}} and the queries as stars with size {{n:180}}, add a title, axis labels and a legend, save it to a buffer and close it. Print whether the buffer has bytes and a final line that says what you built. {{out:query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\\nsaved in memory: true\\nwhat you built: a 15-row hours and score project with z-scores from the rows, a k of 3 prediction for three queries, printed vote shares, and one chart showing the rows and the queries.}}",
    "expected": "query: (4.2, 60) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nquery: (2.2, 46) prediction: fail shares: {'fail': 1.0}\nquery: (5.8, 72) prediction: pass shares: {'fail': 0.33, 'pass': 0.67}\nsaved in memory: true\nwhat you built: a 15-row hours and score project with z-scores from the rows, a k of 3 prediction for three queries, printed vote shares, and one chart showing the rows and the queries.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def mean\(vals\):)(?=[^]*def sd\(vals\):)(?=[^]*len\(vals\) - 1)(?=[^]*def z_distance\(a, b\):)(?=[^]*nearest = ordered\[:3\])(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Use project z-scores, k=3 predictions for three queries, vote shares and one chart to finish the whole unit.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only fixed tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  }
];
