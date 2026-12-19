// Groups Nobody Labelled: finding groups in data with no labels yet.
// One-number gaps and pictures, absolute and summed distances, assign and
// move loops, fixed tie rules, bad starts, three fixed starts scored by
// total squared distance, pair tables, reusable helpers and a 12-row project.
// 33 lessons, six challenges and the exit last. All rows are fixed.

export const CLUSTERS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "rows with no labels",
    "ref": {
      "title": "numbers without labels",
      "text": "Some rows have numbers but no label to predict. You can still look for rows that sit close together.",
      "code": "values = [2, 3, 10, 11, 12]\nprint(\"count:\", len(values))\nprint(\"first:\", values[0], \"last:\", values[-1])",
      "line": "Some rows have numbers but no label to predict"
    },
    "lesson": {
      "lead": "The job starts with rows that have no labels. Store one number per row, then look at how many rows there are and where they sit in the list. A row has no true answer here, only its number.",
      "steps": [
        "Store the nine fixed values in order.",
        "Print the count and the first three and last three values.",
        "Print a line that says there are no labels in these rows."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\nprint(\"count:\", len(values))\nprint(\"first three:\", values[:3])\nprint(\"last three:\", values[-3:])\nprint(\"no labels here\")",
      "tip": "There are 9 rows and every row is just one number. Values 2 and 3 sit near each other, 10 to 12 sit together, and 20 to 23 sit together. Nothing in the data says which group is which.",
      "output": "count: 9\nfirst three: [2, 3, 10]\nlast three: [21, 22, 23]\nno labels here\n"
    },
    "task": "Start from these nine fixed {{v:crews}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Save them as {{v:crews}}. Show {{s:\"count:\"}}, {{fn:len}}({{v:crews}}); {{s:\"first three:\"}}, {{v:crews}}[:{{n:3}}]; {{s:\"last three:\"}}, {{v:crews}}[{{n:-3}}:]; and {{s:\"no labels here\"}}. Show exactly:\n{{out:count: 9\\nfirst three: [1, 2, 9]\\nlast three: [19, 20, 21]\\nno labels here}}",
    "expected": "count: 9\nfirst three: [1, 2, 9]\nlast three: [19, 20, 21]\nno labels here",
    "hint": "Use len(crews) for the count. Slices crews[:3] and crews[-3:] give the first three and last three values.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*crews = \[1, 2, 9, 10, 11, 18, 19, 20, 21\])(?=[^]*print\("count:", len\(crews\)\))(?=[^]*print\("first three:", crews\[:3\]\))(?=[^]*print\("last three:", crews\[-3:\]\))(?=[^]*print\("no labels here"\))/,
      "message": "Store the nine task crews and print the count, the end slices and a note that there are no labels.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a picture in words",
    "ref": {
      "title": "gaps and word picture",
      "text": "When values are in order, the gaps between neighbours show the groups. Small gaps sit inside a group.",
      "code": "values = [2, 3, 10, 11]\ngaps = [values[i + 1] - values[i] for i in range(len(values) - 1)]\nprint(gaps)",
      "line": "When values are in order, the gaps between neighbours show the groups"
    },
    "lesson": {
      "lead": "A picture in words makes close values easy to see. Sort the values in your head, then print the gap between each pair of neighbours. Print the groups as short ranges so the breaks are clear.",
      "steps": [
        "Use the nine ordered values and build the gap list with a comprehension.",
        "Print the gaps so the big breaks stand out.",
        "Print the word picture 2-3 | 10-12 | 20-23."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ngaps = [values[i + 1] - values[i] for i in range(len(values) - 1)]\nprint(\"gaps:\", gaps)\nprint(\"word picture: 2-3 | 10-12 | 20-23\")",
      "tip": "The gaps are [1, 7, 1, 1, 8, 1, 1, 1]. The 7 and 8 are breaks. The small gaps connect 2-3, 10-12 and 20-23. The picture is a guess from the numbers, not a label.",
      "output": "gaps: [1, 7, 1, 1, 8, 1, 1, 1]\nword picture: 2-3 | 10-12 | 20-23\n"
    },
    "task": "Start from these nine fixed {{v:teams}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Create {{v:gaps}} = [{{v:teams}}[{{v:i}} + {{n:1}}] - {{v:teams}}[{{v:i}}] {{v:for}} {{v:i}} {{v:in}} {{fn:range}}({{fn:len}}({{v:teams}}) - {{n:1}})]. Show {{s:\"gaps:\"}}, {{v:gaps}} and show {{s:\"word picture: 1-2 | 9-11 | 18-21\"}}. Show exactly:\n{{out:gaps: [1, 7, 1, 1, 7, 1, 1, 1]\\nword picture: 1-2 | 9-11 | 18-21}}",
    "expected": "gaps: [1, 7, 1, 1, 7, 1, 1, 1]\nword picture: 1-2 | 9-11 | 18-21",
    "hint": "There are eight gaps for nine teams. Subtract the current value from the next value in the comprehension.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*gaps = \[teams\[i \+ 1\] - teams\[i\] for i in range\(len\(teams\) - 1\)\])(?=[^]*print\("gaps:", gaps\))(?=[^]*print\("word picture: 1-2 \| 9-11 \| 18-21"\))/,
      "message": "Print the gaps between the nine task teams and a word picture of the three close ranges.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "distance to one centre",
    "ref": {
      "title": "absolute distance",
      "text": "A centre is one chosen number. The distance from a value to the centre is the absolute difference: abs(value - centre).",
      "code": "print(abs(12 - 11), abs(2 - 11))",
      "line": "A centre is one chosen number"
    },
    "lesson": {
      "lead": "To measure closeness to a centre, subtract and drop the sign. Find the distance from every value to one centre. Then list the values whose distance is 1 or less, which means they sit right beside the centre.",
      "steps": [
        "Set centre = 11 and compute abs(value - centre) for each value.",
        "Print the full distance list.",
        "Print the values with distance at most 1."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ncentre = 11\ndistances = [abs(v - centre) for v in values]\nclose = [v for v in values if abs(v - centre) <= 1]\nprint(\"distances:\", distances)\nprint(\"close to 11:\", close)",
      "tip": "The distances to 11 are [9, 8, 1, 0, 1, 9, 10, 11, 12]. The values 10, 11 and 12 are within 1 of the centre. Distance treats a value below the centre the same as a value above it.",
      "output": "distances: [9, 8, 1, 0, 1, 9, 10, 11, 12]\nclose to 11: [10, 11, 12]\n"
    },
    "task": "Start from these nine fixed {{v:bands}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Set {{v:centre}} = {{n:10}}. Create {{v:distances}} = [{{fn:abs}}({{v:flocks}} - {{v:centre}}) {{v:for}} {{v:flocks}} {{v:in}} {{v:bands}}] and {{v:close}} = [{{v:flocks}} {{v:for}} {{v:flocks}} {{v:in}} {{v:bands}} {{v:if}} {{fn:abs}}({{v:flocks}} - {{v:centre}}) <= {{n:1}}]. Show {{s:\"distances:\"}}, {{v:distances}} and {{s:\"close to 10:\"}}, {{v:close}}. Show exactly:\n{{out:distances: [9, 8, 1, 0, 1, 8, 9, 10, 11]\\nclose to 10: [9, 10, 11]}}",
    "expected": "distances: [9, 8, 1, 0, 1, 8, 9, 10, 11]\nclose to 10: [9, 10, 11]",
    "hint": "Use abs(flocks - centre) in both comprehensions. The close list keeps a value when that distance is less than or equal to 1.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centre = 10)(?=[^]*distances = \[abs\(flocks - centre\) for flocks in bands\])(?=[^]*close = \[flocks for flocks in bands if abs\(flocks - centre\) <= 1\])(?=[^]*print\("distances:", distances\))(?=[^]*print\("close to 10:", close\))/,
      "message": "Compute absolute distances from the nine task bands to centre 10 and list the close bands.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "adding two gaps",
    "ref": {
      "title": "two-number distance",
      "text": "For a point with two numbers (x, y), measure closeness to a centre (cx, cy) by adding the two gaps: abs(x - cx) + abs(y - cy). This is a simple walking distance along the grid.",
      "code": "x, y = 5, 4\ncx, cy = 1, 1\nprint(abs(x - cx) + abs(y - cy))",
      "line": "For a point with two numbers (x, y), measure closeness to a centre (cx, cy) by adding the two…"
    },
    "lesson": {
      "lead": "Two numbers need two gaps. For each pair, subtract the centre x and the centre y, drop both signs and add them. Print each point with its distance to the centre (1, 1).",
      "steps": [
        "Store the four fixed pairs with points = [...].",
        "For each point (x, y) compute abs(x - cx) + abs(y - cy) with cx, cy = 1, 1.",
        "Print the pair and its distance."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 1),\n    (6, 5),\n    (7, 6)\n]\ncx = 1\ncy = 1\nfor x, y in points:\n    d = abs(x - cx) + abs(y - cy)\n    print((x, y), \"distance:\", d)",
      "tip": "The distances to (1, 1) are 1, 1, 9 and 11. The first two points are close to the centre. The last two are far. Add the two absolute gaps before you compare distances.",
      "output": "(1, 2) distance: 1\n(2, 1) distance: 1\n(6, 5) distance: 9\n(7, 6) distance: 11\n"
    },
    "task": "Start from these four fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:3}}); ({{n:5}}, {{n:6}}); ({{n:7}}, {{n:8}}). Save them as {{v:points}}. Set {{v:cx}} = {{n:2}} and {{v:cy}} = {{n:2}}. For every pair {{v:x}}, {{v:y}} compute {{v:d}} = {{fn:abs}}({{v:x}} - {{v:cx}}) + {{fn:abs}}({{v:y}} - {{v:cy}}) and show the pair and {{s:\"distance:\"}}, {{v:d}}. Show exactly:\n{{out:(2, 1) distance: 1\\n(1, 3) distance: 2\\n(5, 6) distance: 7\\n(7, 8) distance: 11}}",
    "expected": "(2, 1) distance: 1\n(1, 3) distance: 2\n(5, 6) distance: 7\n(7, 8) distance: 11",
    "hint": "Unpack each pair with for x, y in points. Compute both abs differences and add them in the same line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cx = 2)(?=[^]*cy = 2)(?=[^]*for x, y in points:)(?=[^]*d = abs\(x - cx\) \+ abs\(y - cy\))(?=[^]*print\(\(x, y\), "distance:", d\))/,
      "message": "Compute the two-number distance from each task pair to centre (2, 2) and print each pair with its distance.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "assign to nearer centre",
    "ref": {
      "title": "nearer of two centres",
      "text": "With two centres, each point joins the nearer one. Compute both distances, compare them and store the group number 0 or 1.",
      "code": "v = 10\nd0 = abs(v - 3)\nd1 = abs(v - 21)\nprint(0 if d0 <= d1 else 1)",
      "line": "With two centres, each point joins the nearer one"
    },
    "lesson": {
      "lead": "Two hand-picked centres start the grouping. Loop over the values, compute the distance to each centre and append the nearer group number to groups. Print the groups list and the size of each group.",
      "steps": [
        "Set centres = [3, 21] and start groups = [].",
        "For each value compute d0 and d1, then choose group 0 unless d1 < d0.",
        "Append the group and print the groups list and the group sizes."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ncentres = [3, 21]\ngroups = []\nfor v in values:\n    d0 = abs(v - centres[0])\n    d1 = abs(v - centres[1])\n    group = 1 if d1 < d0 else 0\n    groups.append(group)\n    print(v, \"d0:\", d0, \"d1:\", d1, \"group:\", group)\nprint(\"groups:\", groups)\nprint(\"sizes:\", [groups.count(0), groups.count(1)])",
      "tip": "The groups are [0, 0, 0, 0, 0, 1, 1, 1, 1], so the sizes are [5, 4]. Values 2, 3, 10, 11 and 12 are nearer centre 3. Values 20, 21, 22 and 23 are nearer centre 21.",
      "output": "2 d0: 1 d1: 19 group: 0\n3 d0: 0 d1: 18 group: 0\n10 d0: 7 d1: 11 group: 0\n11 d0: 8 d1: 10 group: 0\n12 d0: 9 d1: 9 group: 0\n20 d0: 17 d1: 1 group: 1\n21 d0: 18 d1: 0 group: 1\n22 d0: 19 d1: 1 group: 1\n23 d0: 20 d1: 2 group: 1\ngroups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nsizes: [5, 4]\n"
    },
    "task": "Start from these nine fixed {{v:herds}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Set {{v:centres}} = [{{n:2}}, {{n:20}}] and {{v:packs}} = []. Assign each value to the nearer {{v:centre}}: for each {{v:swarms}} compute {{v:d0}} = {{fn:abs}}({{v:swarms}} - {{v:centres}}[{{n:0}}]) and {{v:d1}} = {{fn:abs}}({{v:swarms}} - {{v:centres}}[{{n:1}}]), set {{v:hives}} = {{n:1}} if {{v:d1}} < {{v:d0}} else {{n:0}}, and append it to {{v:packs}}. Show {{s:\"groups:\"}}, {{v:packs}} and {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Show exactly:\n{{out:groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\\nsizes: [5, 4]}}",
    "expected": "groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nsizes: [5, 4]",
    "hint": "Use if d1 < d0 so a tie keeps hives 0. Append hives inside the loop, then print the full list and both counts after the loop.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[2, 20\])(?=[^]*packs = \[\])(?=[^]*d0 = abs\(swarms - centres\[0\]\))(?=[^]*d1 = abs\(swarms - centres\[1\]\))(?=[^]*hives = 1 if d1 < d0 else 0)(?=[^]*packs\.append\(hives\))(?=[^]*print\("groups:", packs\))(?=[^]*print\("sizes:", \[packs\.count\(0\), packs\.count\(1\)\]\))/,
      "message": "Assign each of the nine task herds to the nearer of centres 2 and 20, then print the groups and their sizes.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own numbers, two groups",
    "intro": "No new words. Pick eight numbers and two starts, then assign and average.",
    "task": "Pick {{n:8}} numbers of your own and save them in a list called {{v:fleets}}. Set {{v:centres}} to two starting numbers of your choice. Build {{v:squads}} with a loop: for each number, compare its distance to {{v:centres}}[{{n:0}}] and {{v:centres}}[{{n:1}}] with {{fn:abs}}, append {{n:1}} when the second centre is closer, else {{n:0}}. Compute the mean of the numbers in each group, rounded to {{n:2}} places. Print rows:, groups:, sizes: using {{fn:count}}, and means: with your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*fleets\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+fleets)(?=[\s\S]*abs\s*\()(?=[\s\S]*\.count\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a fleets list and two centres, loop with abs(), use count() for sizes, and print each labelled result."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "recompute a centre",
    "ref": {
      "title": "mean of the group",
      "text": "After points join a group, move that group's centre to the mean of its points. Add the values in the group and divide by the number of points.",
      "code": "values = [2, 3, 10]\ngroups = [0, 0, 0]\nprint(round(sum(values) / len(values), 2))",
      "line": "After points join a group, move that group's centre to the mean of its points"
    },
    "lesson": {
      "lead": "A centre is now the mean of the group it owns. For each group number, add the values whose stored group matches and divide by the size of that group. Round the two means to two places and print them.",
      "steps": [
        "Use the fixed groups [0, 0, 0, 0, 0, 1, 1, 1, 1] on the nine values.",
        "For each group add its values and divide by its count.",
        "Round the means to two places and print them."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ngroups = [0, 0, 0, 0, 0, 1, 1, 1, 1]\nmeans = []\nfor group in [0, 1]:\n    raw_zones = sum(values[i] for i in range(len(values)) if groups[i] == group)\n    means.append(round(raw_zones / groups.count(group), 2))\nprint(\"means:\", means)\nprint(\"sizes:\", [groups.count(0), groups.count(1)])",
      "tip": "Group 0 holds 2, 3, 10, 11 and 12, so its mean is 38 / 5 = 7.6. Group 1 holds 20, 21, 22 and 23, so its mean is 86 / 4 = 21.5. The centres move from [3, 21] to [7.6, 21.5].",
      "output": "means: [7.6, 21.5]\nsizes: [5, 4]\n"
    },
    "task": "Start from these nine fixed {{v:councils}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Set {{v:crowds}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}]. For every {{v:circles}} in [{{n:0}}, {{n:1}}], add {{v:councils}}[{{v:i}}] where {{v:crowds}}[{{v:i}}] == {{v:circles}}, divide by the result: {{fn:groups.count}}({{v:circles}}) and round to two places. Show {{s:\"means:\"}}, {{v:means}} and {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Show exactly:\n{{out:means: [6.6, 19.5]\\nsizes: [5, 4]}}",
    "expected": "means: [6.6, 19.5]\nsizes: [5, 4]",
    "hint": "Use sum(councils[i] for i in range(len(councils)) if crowds[i] == circles) and divide by crowds.count(circles). Append each rounded mean to means.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*crowds = \[0, 0, 0, 0, 0, 1, 1, 1, 1\])(?=[^]*for circles in \[0, 1\]:)(?=[^]*total = sum\(councils\[i\] for i in range\(len\(councils\)\) if crowds\[i\] == circles\))(?=[^]*means\.append\(round\(total \/ crowds\.count\(circles\), 2\)\))(?=[^]*print\("means:", means\))(?=[^]*print\("sizes:", \[crowds\.count\(0\), crowds\.count\(1\)\]\))/,
      "message": "Recompute the mean of each fixed circles on the nine task councils and print both means and sizes.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "one full round",
    "ref": {
      "title": "assign then move centres",
      "text": "One full round has two parts. First assign every point to the nearer centre.",
      "code": "centres = [3, 21]\nnew_centres = [7.6, 21.5]\nprint(centres, new_centres)",
      "line": "One full round has two parts"
    },
    "lesson": {
      "lead": "Show one full round step by step. Start with hand centres, assign the values and print the first groups. Move the centres to the group means, then assign again with the moved centres and print the new groups and the moved centres.",
      "steps": [
        "Set centres = [3, 21] and assign values to the nearer centre.",
        "Print the first groups and sizes, then compute new_centres as the two group means.",
        "Assign again with new_centres and print the new groups and new_centres."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ncentres = [3, 21]\ngroups = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in values]\nprint(\"first groups:\", groups)\nprint(\"first sizes:\", [groups.count(0), groups.count(1)])\nnew_centres = []\nfor group in [0, 1]:\n    raw_regions = sum(values[raw_districts] for raw_districts in range(len(values)) if groups[raw_districts] == group)\n    new_centres.append(round(raw_regions / groups.count(group), 2))\nnew_groups = [1 if abs(v - new_centres[1]) < abs(v - new_centres[0]) else 0 for v in values]\nprint(\"moved centres:\", new_centres)\nprint(\"new groups:\", new_groups)",
      "tip": "The first groups are [0, 0, 0, 0, 0, 1, 1, 1, 1]. Moving the centres gives [7.6, 21.5]. Assigning again gives the same groups, so this round moved the centres but did not change any answer.",
      "output": "first groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nfirst sizes: [5, 4]\nmoved centres: [7.6, 21.5]\nnew groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\n"
    },
    "task": "Start from these nine fixed {{v:rings}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Set {{v:centres}} = [{{n:2}}, {{n:20}}] and {{fn:assign}} {{v:loops}} with the nearer-{{v:centre}} {{v:rule}}. Show {{s:\"first groups:\"}}, {{v:loops}} and {{s:\"first sizes:\"}}. Calculate {{v:new_centres}} as the two {{v:knots}} {{v:means}}, rounded to two places. Assign again with {{v:new_centres}} and show {{s:\"moved centres:\"}}, {{v:new_centres}} and {{s:\"new groups:\"}}, {{v:new_groups}}. Show exactly:\n{{out:first groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\\nfirst sizes: [5, 4]\\nmoved centres: [6.6, 19.5]\\nnew groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]}}",
    "expected": "first groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nfirst sizes: [5, 4]\nmoved centres: [6.6, 19.5]\nnew groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]",
    "hint": "Do the assignment twice: once from centres and once from new_centres. Use the same nearer-centre expression, with strict less-than for the second centre.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[2, 20\])(?=[^]*loops = \[1 if abs\(v - centres\[1\]\) < abs\(v - centres\[0\]\) else 0 for v in rings\])(?=[^]*print\("first groups:", loops\))(?=[^]*new_centres = \[\])(?=[^]*for knots in \[0, 1\]:)(?=[^]*new_groups = \[1 if abs\(v - new_centres\[1\]\) < abs\(v - new_centres\[0\]\) else 0 for v in rings\])(?=[^]*print\("moved centres:", new_centres\))(?=[^]*print\("new groups:", new_groups\))/,
      "message": "Show one assign, move and reassign round on the nine task rings and print the groups before and after.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "repeat until stable",
    "ref": {
      "title": "stop when groups stay",
      "text": "Repeat the round in a while loop. Keep a round counter and the old groups.",
      "code": "old = None\nrounds = 0\nwhile old != [0, 0]:\n    old = [0, 0]\n    rounds = rounds + 1\nprint(rounds)",
      "line": "Repeat the round in a while loop"
    },
    "lesson": {
      "lead": "A while loop repeats assign and move until nothing changes. Keep old_groups and a round counter. On each pass assign with the current centres, add one to rounds, stop when the new groups equal old_groups, then move the centres.",
      "steps": [
        "Set centres = [3, 21], old_groups = None and rounds = 0.",
        "In a while True loop, assign groups, add one to rounds and print the round line.",
        "Break when groups == old_groups. Otherwise store old_groups and move the centres to the means."
      ],
      "code": "raw_wards = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ncentres = [3, 21]\nold_groups = None\nrounds = 0\nwhile True:\n    groups = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in raw_wards]\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", groups)\n    if groups == old_groups:\n        break\n    old_groups = groups\n    centres = []\n    for next_crews in [0, 1]:\n        next_teams = sum(raw_wards[next_bands] for next_bands in range(len(raw_wards)) if groups[next_bands] == next_crews)\n        centres.append(round(next_teams / groups.count(next_crews), 2))\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [groups.count(0), groups.count(1)])",
      "tip": "Round 1 finds the five and four split and moves the centres to [7.6, 21.5]. Round 2 finds the same groups and stops. The counter prints 2. The loop stops on unchanged groups, not on a guessed number of rounds.",
      "output": "round 1 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nround 2 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nrounds: 2\nfinal centres: [7.6, 21.5]\nfinal sizes: [5, 4]\n"
    },
    "task": "Start from these nine fixed {{v:tangles}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Set {{v:centres}} = [{{n:2}}, {{n:20}}], {{v:old_groups}} = {{v:None}} and {{v:rounds}} = {{n:0}}. Use a while {{v:True}} loop that assigns {{v:clumps}}, adds one to {{v:rounds}}, prints the round line, breaks when {{v:clumps}} == {{v:old_groups}}, stores {{v:old_groups}} and moves {{v:centres}} to the {{v:lumps}} {{v:means}}. Show {{s:\"rounds:\"}}, {{v:rounds}}; {{s:\"final centres:\"}}, {{v:centres}}; and {{s:\"final sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Show exactly:\n{{out:round 1 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\\nround 2 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\\nrounds: 2\\nfinal centres: [6.6, 19.5]\\nfinal sizes: [5, 4]}}",
    "expected": "round 1 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nround 2 groups: [0, 0, 0, 0, 0, 1, 1, 1, 1]\nrounds: 2\nfinal centres: [6.6, 19.5]\nfinal sizes: [5, 4]",
    "hint": "Put rounds = rounds + 1 before the break check. Move centres only after you store old_groups, so the next pass uses the new centres.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[2, 20\])(?=[^]*old_groups = None)(?=[^]*rounds = 0)(?=[^]*while True:)(?=[^]*rounds = rounds \+ 1)(?=[^]*if clumps == old_groups:)(?=[^]*break)(?=[^]*old_groups = clumps)(?=[^]*print\("rounds:", rounds\))(?=[^]*print\("final centres:", centres\))(?=[^]*print\("final sizes:", \[clumps\.count\(0\), clumps\.count\(1\)\]\))/,
      "message": "Repeat the assign-and-move loop on the nine task tangles with a round counter and stop when the groups stop changing.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "what a bad start does",
    "ref": {
      "title": "both centres on one side",
      "text": "The starting centres matter. If both centres begin on the same side, one centre can take a tiny group and the other can take almost everything.",
      "code": "centres = [2, 4]\nprint(\"centres start close together\")",
      "line": "The starting centres matter"
    },
    "lesson": {
      "lead": "Compare a good fixed start with a bad fixed start where both centres begin low. Run the same loop for each start. Print the group sizes, final centres and squared-score for both so the poor result is easy to see.",
      "steps": [
        "Write run_from(values, centres) that returns groups, centres, rounds and score.",
        "Run it from [3, 21] and from [2, 4].",
        "Print the sizes, final centres and score for the good and bad starts."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ndef dist(v, next_flocks):\n    return abs(v - next_flocks)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for group in [0, 1]:\n        next_herds = sum(values[next_packs] for next_packs in range(len(values)) if groups[next_packs] == group)\n        out.append(round(next_herds / groups.count(group), 2))\n    return out\ndef run_from(values, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(values, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(values, groups)\n    score = round(sum(dist(v, centres[next_swarms]) ** 2 for v, next_swarms in zip(values, groups)), 2)\n    return groups, centres, rounds, score\nfor start in [[3, 21], [2, 4]]:\n    groups, centres, rounds, score = run_from(values, start)\n    print(\"start:\", start, \"sizes:\", [groups.count(0), groups.count(1)], \"centres:\", centres, \"score:\", score)",
      "tip": "The start [3, 21] gives sizes [5, 4], centres [7.6, 21.5] and score 94.2. The bad start [2,4] puts both centres low, so it gives sizes [2, 7], centres [2.5, 17.0] and score 196.5. The poor groups stay poor because the loop is stuck.",
      "output": "start: [3, 21] sizes: [5, 4] centres: [7.6, 21.5] score: 94.2\nstart: [2, 4] sizes: [2, 7] centres: [2.5, 17.0] score: 196.5\n"
    },
    "task": "Start from these nine fixed {{v:piles}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Define this helper: {{fn:dist}}({{v:heaps}}, {{v:bunches}}), {{fn:assign}}({{v:piles}}, {{v:centres}}), {{fn:move}}({{v:piles}}, {{v:bundles}}) and also: {{fn:run_from}}({{v:piles}}, {{v:centres}}) as in the example. Run {{fn:run_from}} on {{v:patches}} [{{n:2}}, {{n:20}}] and bad {{v:patches}} [{{n:1}}, {{n:3}}]. For every {{v:patches}} show {{s:\"start:\"}}, {{v:patches}}, {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})], {{s:\"centres:\"}}, {{v:centres}}, {{s:\"score:\"}}, {{v:score}}. Show exactly:\n{{out:start: [2, 20] sizes: [5, 4] centres: [6.6, 19.5] score: 94.2\\nstart: [1, 3] sizes: [2, 7] centres: [1.5, 15.43] score: 162.21}}",
    "expected": "start: [2, 20] sizes: [5, 4] centres: [6.6, 19.5] score: 94.2\nstart: [1, 3] sizes: [2, 7] centres: [1.5, 15.43] score: 162.21",
    "hint": "Use the same strict less-than test in assign. In run_from, store old_groups before you move the centres, then compute the score from the final bundles and centres.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def run_from\(piles, centres\):)(?=[^]*while True:)(?=[^]*if bundles == old_groups:)(?=[^]*old_groups = bundles)(?=[^]*centres = move\(piles, bundles\))(?=[^]*score = round\(sum\(dist\(heaps, centres\[g\]\) \*\* 2 for heaps, g in zip\(piles, bundles\)\), 2\))(?=[^]*for patches in \[\[2, 20\], \[1, 3\]\]:)(?=[^]*print\("start:", patches, "sizes:", \[bundles\.count\(0\), bundles\.count\(1\)\], "centres:", centres, "score:", score\))/,
      "message": "Compare a good patches with a bad patches where both centres begin low, using the same loop and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "three fixed starts",
    "ref": {
      "title": "try three starts",
      "text": "A single start can land in a poor split. A fixed fix is to try three fixed starts on the same rows.",
      "code": "scores = [94.2, 196.5, 94.2]\nprint(min(sorted(scores)))",
      "line": "A single start can land in a poor split"
    },
    "lesson": {
      "lead": "Try three fixed starts on the same values. Run the loop from each start, keep the groups, centres and score, and print one line per start. Then use min(sorted(scores), key=...) to keep the best start and print its score.",
      "steps": [
        "Set starts = [[3, 21], [2, 4], [11, 23]].",
        "Run run_from for each start and collect results and scores in fixed order.",
        "Print each start result, then keep the smallest score with min(range(len(scores)), key=lambda i: scores[i])."
      ],
      "code": "values = [2, 3, 10, 11, 12, 20, 21, 22, 23]\ndef dist(v, next_hives):\n    return abs(v - next_hives)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for next_fleets in [0, 1]:\n        next_squads = sum(values[i] for i in range(len(values)) if groups[i] == next_fleets)\n        out.append(round(next_squads / groups.count(next_fleets), 2))\n    return out\ndef run_from(values, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(values, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(values, groups)\n    score = round(sum(dist(v, centres[next_juries]) ** 2 for v, next_juries in zip(values, groups)), 2)\n    return groups, centres, rounds, score\nstarts = [[3, 21], [2, 4], [11, 23]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds, score = run_from(values, start)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start:\", start, \"sizes:\", [groups.count(0), groups.count(1)], \"rounds:\", rounds, \"score:\", score)\nbest = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", starts[best], \"best score:\", scores[best])",
      "tip": "The three scores are 94.2, 196.5 and 94.2. The bad start is last in score, and the best score is 94.2. Two starts tie, so sorted scores and the smallest index keep the first of them. A fixed tie rule keeps every run identical.",
      "output": "start: [3, 21] sizes: [5, 4] rounds: 2 score: 94.2\nstart: [2, 4] sizes: [2, 7] rounds: 2 score: 196.5\nstart: [11, 23] sizes: [5, 4] rounds: 2 score: 94.2\nbest start: [3, 21] best score: 94.2\n"
    },
    "task": "Start from these nine fixed {{v:plots}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:18}}, {{n:19}}, {{n:20}}, {{n:21}}. Define {{fn:dist}}, {{fn:assign}}, {{fn:move}} and {{fn:run_from}}. Set these three fixed {{v:starts}}: {{v:starts}} = [[{{n:2}}, {{n:20}}], [{{n:10}}, {{n:21}}], [{{n:1}}, {{n:3}}]]. Run each of the three fixed {{v:starts}}, show the {{v:zones}}, {{v:areas}}, {{v:rounds}} and {{v:score}}, collect {{v:scores}}, then show {{s:\"best start:\"}}, {{v:starts}}[{{v:regions}}], {{s:\"best score:\"}}, {{v:scores}}[{{v:regions}}] with {{v:regions}} = {{fn:min}}({{fn:range}}({{fn:len}}({{v:scores}})), key=lambda {{v:i}}: {{v:scores}}[{{v:i}}]). Show exactly:\n{{out:start: [2, 20] sizes: [5, 4] rounds: 2 score: 94.2\\nstart: [10, 21] sizes: [5, 4] rounds: 2 score: 94.2\\nstart: [1, 3] sizes: [2, 7] rounds: 2 score: 162.21\\nbest start: [2, 20] best score: 94.2}}",
    "expected": "start: [2, 20] sizes: [5, 4] rounds: 2 score: 94.2\nstart: [10, 21] sizes: [5, 4] rounds: 2 score: 94.2\nstart: [1, 3] sizes: [2, 7] rounds: 2 score: 162.21\nbest start: [2, 20] best score: 94.2",
    "hint": "Append each score to scores in the same order as starts. min(range(len(scores)), key=lambda i: scores[i]) returns the index of the smallest score and picks the first index on a tie.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*starts = \[\[2, 20\], \[10, 21\], \[1, 3\]\])(?=[^]*results = \[\])(?=[^]*scores = \[\])(?=[^]*for zones in starts:)(?=[^]*groups, centres, rounds, score = run_from\(plots, zones\))(?=[^]*scores\.append\(score\))(?=[^]*print\("start:", zones, "sizes:", \[groups\.count\(0\), groups\.count\(1\)\], "rounds:", rounds, "score:", score\))(?=[^]*regions = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*print\("best start:", starts\[regions\], "best score:", scores\[regions\]\))/,
      "message": "Run the loop from three fixed starts on the nine task plots, print each score and keep the start with the smallest squared-distance score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "start choice challenge",
    "intro": "No new words. Run three fixed starts on fresh one-number rows, score each result by my_hives squared distance and keep the best my_flocks by a fixed tie rule.",
    "task": "Start from these ten fixed {{v:wards}}: {{n:1}}, {{n:2}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:12}}, {{n:19}}, {{n:20}}, {{n:21}}, {{n:22}}. Save them as {{v:wards}}. Set {{v:starts}} = [[{{n:2}}, {{n:20}}], [{{n:10}}, {{n:21}}], [{{n:1}}, {{n:3}}]]. Define this helper: {{fn:dist}}({{v:my_crews}}, {{v:my_teams}}), {{fn:assign}}({{v:wards}}, {{v:centres}}), {{fn:move}}({{v:wards}}, {{v:my_bands}}) and also: {{fn:run_from}}({{v:wards}}, {{v:centres}}). Run every {{v:my_flocks}}, keep {{v:my_bands}}, {{v:centres}}, {{v:rounds}} and {{v:score}} in {{v:my_herds}} and {{v:scores}} in fixed {{v:order}}. Show {{s:\"start:\"}}, {{v:my_flocks}}, {{s:\"groups:\"}}, {{v:my_bands}}, {{s:\"centres:\"}}, {{v:centres}}, {{s:\"rounds:\"}}, {{v:rounds}}, {{s:\"score:\"}}, {{v:score}} for each {{v:my_flocks}}. Set {{v:my_packs}} = {{fn:min}}({{fn:range}}({{fn:len}}({{v:scores}})), key=lambda {{v:i}}: {{v:scores}}[{{v:i}}]) and show {{s:\"best start:\"}}, {{v:starts}}[{{v:my_packs}}], {{s:\"best groups:\"}}, {{v:my_herds}}[{{v:my_packs}}][{{n:0}}], {{s:\"best score:\"}}, {{v:scores}}[{{v:my_packs}}], {{s:\"best size:\"}}, {{v:my_herds}}[{{v:my_packs}}][{{n:0}}].{{fn:count}}({{n:0}}). End with: what you built: a full {{fn:assign}}-and-{{fn:move}} round, a while loop that stops when {{v:my_bands}} stay the same, a bad-{{v:my_flocks}} check and three fixed {{v:starts}} scored by {{v:my_hives}} squared {{fn:distance}}. Show exactly:\n{{out:start: [2, 20] groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] centres: [7.5, 20.5] rounds: 3 score: 118.5\\nstart: [10, 21] groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] centres: [7.5, 20.5] rounds: 2 score: 118.5\\nstart: [1, 3] groups: [0, 0, 1, 1, 1, 1, 1, 1, 1, 1] centres: [1.5, 15.5] rounds: 2 score: 210.5\\nbest start: [2, 20] best groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] best score: 118.5 best size: 6\\nwhat you built: a full assign-and-move round, a while loop that stops when groups stay the same, a bad-start check and three fixed starts scored by total squared distance.}}",
    "expected": "start: [2, 20] groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] centres: [7.5, 20.5] rounds: 3 score: 118.5\nstart: [10, 21] groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] centres: [7.5, 20.5] rounds: 2 score: 118.5\nstart: [1, 3] groups: [0, 0, 1, 1, 1, 1, 1, 1, 1, 1] centres: [1.5, 15.5] rounds: 2 score: 210.5\nbest start: [2, 20] best groups: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1] best score: 118.5 best size: 6\nwhat you built: a full assign-and-move round, a while loop that stops when groups stay the same, a bad-start check and three fixed starts scored by total squared distance.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*wards = \[1, 2, 9, 10, 11, 12, 19, 20, 21, 22\])(?=[^]*starts = \[\[2, 20\], \[10, 21\], \[1, 3\]\])(?=[^]*def run_from\(wards, centres\):)(?=[^]*scores = \[\])(?=[^]*for my_flocks in starts:)(?=[^]*scores\.append\(score\))(?=[^]*my_packs = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*print\("best start:", starts\[my_packs\], "best groups:", my_herds\[my_packs\]\[0\], "best score:", scores\[my_packs\], "best size:", my_herds\[my_packs\]\[0\]\.count\(0\)\))(?=[^]*print\("what you built: a full assign-and-move round, a while loop that stops when groups stay the same, a bad-start check and three fixed starts scored by total squared distance\."\))/,
      "message": "Run three fixed starts on ten fresh one-number wards, score each result by my_hives squared distance and print the best my_flocks and my_bands.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "pairs and hand distances",
    "ref": {
      "title": "distance on pairs",
      "text": "Two-number rows are points (x, y). Measure the distance to a centre (cx, cy) by adding the two absolute gaps.",
      "code": "next_crowds = (5, 4)\nprint(abs(next_crowds[0] - 1) + abs(next_crowds[1] - 1))",
      "line": "Two-number rows are points (x, y)"
    },
    "lesson": {
      "lead": "Start the two-number work by looking at the points on their own. Compare each pair with the hand centre (1, 1) and print the distance. The first three points sit near the centre and the last three sit far away.",
      "steps": [
        "Store the six fixed pairs in points.",
        "Set cx = 1 and cy = 1.",
        "Loop over the pairs, compute the summed absolute distance and print the pair and distance."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncx = 1\ncy = 1\nfor x, y in points:\n    next_councils = abs(x - cx) + abs(y - cy)\n    print((x, y), \"distance to centre:\", next_councils)",
      "tip": "The six distances to (1, 1) are 0, 1, 1, 14, 15 and 15. A small distance means a point sits near the centre. Adding the x gap and the y gap is the same rule from lesson 4, now used on a list of pairs.",
      "output": "(1, 1) distance to centre: 0\n(2, 1) distance to centre: 1\n(1, 2) distance to centre: 1\n(8, 8) distance to centre: 14\n(9, 8) distance to centre: 15\n(8, 9) distance to centre: 15\n"
    },
    "task": "Choose four of your own two-number pairs and one centre ({{v:cx}}, {{v:cy}}). For every pair compute the distance {{fn:abs}}({{v:x}} - {{v:cx}}) + {{fn:abs}}({{v:y}} - {{v:cy}}), print the pair and its distance, and pick numbers that give clear, different gaps.",
    "expected": "",
    "hint": "Loop with for x, y in points. Add both absolute differences on one line and print each pair with its distance.",
    "intro": "Choose your own pairs and one centre, then find each distance by hand.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "assign pairs and move",
    "ref": {
      "title": "pair centres move too",
      "text": "For two-number points, assign each pair to the nearer centre, then move each centre to the mean of its pairs. The mean of pairs is a pair: the mean x and the mean y of that group.",
      "code": "points = [(1, 1), (3, 1)]\nprint(round((1 + 3) / 2, 2), 1.0)",
      "line": "For two-number points, assign each pair to the nearer centre, then move each centre to the…"
    },
    "lesson": {
      "lead": "Use two hand centres on the six pairs. Loop over the points, compute the distance to each centre and store the nearer group. Then compute the mean x and mean y for both groups and print the groups, sizes and moved centres.",
      "steps": [
        "Set centres = [(1, 1), (8, 8)] and groups = [].",
        "For each point compare the two summed distances and append the nearer group.",
        "Compute the mean x and mean y for group 0 and group 1, round to two places and print them."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncentres = [(1, 1), (8, 8)]\ngroups = []\nfor x, y in points:\n    d0 = abs(x - centres[0][0]) + abs(y - centres[0][1])\n    d1 = abs(x - centres[1][0]) + abs(y - centres[1][1])\n    groups.append(1 if d1 < d0 else 0)\nprint(\"groups:\", groups)\nprint(\"sizes:\", [groups.count(0), groups.count(1)])\nnew_centres = []\nfor group in [0, 1]:\n    in_group = [points[next_circles] for next_circles in range(len(points)) if groups[next_circles] == group]\n    mx = round(sum(next_rings[0] for next_rings in in_group) / len(in_group), 2)\n    my = round(sum(next_rings[1] for next_rings in in_group) / len(in_group), 2)\n    new_centres.append((mx, my))\nprint(\"moved centres:\", new_centres)",
      "tip": "The groups are [0, 0, 0, 1, 1, 1], so the sizes are [3, 3]. The first centre moves to (1.33, 1.33) and the second moves to (8.33, 8.33). The group means are the two new centres.",
      "output": "groups: [0, 0, 0, 1, 1, 1]\nsizes: [3, 3]\nmoved centres: [(1.33, 1.33), (8.33, 8.33)]\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:centres}} = [({{n:1}}, {{n:1}}), ({{n:9}}, {{n:9}})] and {{v:my_fleets}} = []. For every {{v:my_squads}}, {{v:my_panels}} compute {{v:d0}} and {{v:d1}} to the two {{v:centres}} and append {{n:1}} if {{v:d1}} < {{v:d0}} else {{n:0}}. Show {{s:\"groups:\"}}, {{v:my_fleets}} and {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. For {{v:my_juries}} in [{{n:0}}, {{n:1}}], collect the {{v:my_juries}} {{v:points}}, compute the rounded mean {{v:my_squads}} and mean {{v:my_panels}}, append a {{v:tuple}} holding {{v:mx}} and {{v:my}} to {{v:new_centres}} and show {{s:\"moved centres:\"}}, {{v:new_centres}}. Show exactly:\n{{out:groups: [0, 0, 0, 1, 1, 1]\\nsizes: [3, 3]\\nmoved centres: [(1.67, 1.67), (8.67, 8.67)]}}",
    "expected": "groups: [0, 0, 0, 1, 1, 1]\nsizes: [3, 3]\nmoved centres: [(1.67, 1.67), (8.67, 8.67)]",
    "hint": "Index the centre coordinates as centres[0][0] and centres[0][1]. Compute mx and my with sums over the in_group list and divide by len(in_group).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(1, 1\), \(9, 9\)\])(?=[^]*my_fleets = \[\])(?=[^]*for my_squads, my_panels in points:)(?=[^]*d0 = abs\(my_squads - centres\[0\]\[0\]\) \+ abs\(my_panels - centres\[0\]\[1\]\))(?=[^]*d1 = abs\(my_squads - centres\[1\]\[0\]\) \+ abs\(my_panels - centres\[1\]\[1\]\))(?=[^]*my_fleets\.append\(1 if d1 < d0 else 0\))(?=[^]*new_centres = \[\])(?=[^]*for my_juries in \[0, 1\]:)(?=[^]*mx = round\(sum\(p\[0\] for p in in_group\) \/ len\(in_group\), 2\))(?=[^]*my = round\(sum\(p\[1\] for p in in_group\) \/ len\(in_group\), 2\))(?=[^]*new_centres\.append\(\(mx, my\)\))(?=[^]*print\("moved centres:", new_centres\))/,
      "message": "Assign the six task pairs to two hand centres, compute the mean pair for each group and print the moved centres.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "stop on two numbers",
    "ref": {
      "title": "pair loop stops",
      "text": "The same repeat-until-stable loop works for pairs. Assign the pairs, move both centres, and stop when the new groups equal the old groups.",
      "code": "old_groups = None\nrounds = 0\nprint(old_groups is None)",
      "line": "The same repeat-until-stable loop works for pairs"
    },
    "lesson": {
      "lead": "Run the pair loop until the groups stay the same. Start with centres [(1, 1), (8, 8)]. On each pass assign every pair, print the round line, compare the groups with old_groups and move the centres only when the groups changed.",
      "steps": [
        "Set centres = [(1, 1), (8, 8)], old_groups = None and rounds = 0.",
        "In a while True loop assign the pairs, add one to rounds and print the round groups.",
        "Break on equal groups, else store old_groups and move both centres to their mean pairs."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef dist(next_loops, next_knots):\n    return abs(next_loops[0] - next_knots[0]) + abs(next_loops[1] - next_knots[1])\ndef assign(points, centres):\n    out = []\n    for next_loops in points:\n        out.append(1 if dist(next_loops, centres[1]) < dist(next_loops, centres[0]) else 0)\n    return out\ndef move(points, groups):\n    out = []\n    for next_tangles in [0, 1]:\n        in_group = [points[next_clumps] for next_clumps in range(len(points)) if groups[next_clumps] == next_tangles]\n        mx = round(sum(next_loops[0] for next_loops in in_group) / len(in_group), 2)\n        my = round(sum(next_loops[1] for next_loops in in_group) / len(in_group), 2)\n        out.append((mx, my))\n    return out\ncentres = [(1, 1), (8, 8)]\nold_groups = None\nrounds = 0\nwhile True:\n    groups = assign(points, centres)\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", groups)\n    if groups == old_groups:\n        break\n    old_groups = groups\n    centres = move(points, groups)\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [groups.count(0), groups.count(1)])",
      "tip": "Round 1 assigns the two groups of three and moves the centres to (1.33, 1.33) and (8.33, 8.33). Round 2 finds the same groups and stops. The counter prints 2 and the final sizes are [3, 3].",
      "output": "round 1 groups: [0, 0, 0, 1, 1, 1]\nround 2 groups: [0, 0, 0, 1, 1, 1]\nrounds: 2\nfinal centres: [(1.33, 1.33), (8.33, 8.33)]\nfinal sizes: [3, 3]\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define this helper: {{fn:dist}}({{v:my_councils}}, {{v:my_crowds}}), {{fn:assign}}({{v:points}}, {{v:centres}}) and also: {{fn:move}}({{v:points}}, {{v:my_circles}}) as in the example. Start with {{v:centres}} = [({{n:1}}, {{n:1}}), ({{n:9}}, {{n:9}})], {{v:old_groups}} = {{v:None}} and {{v:rounds}} = {{n:0}}, then run the while {{v:True}} loop until {{v:my_circles}} == {{v:old_groups}}. Show {{s:\"rounds:\"}}, {{v:rounds}}; {{s:\"final centres:\"}}, {{v:centres}}; and {{s:\"final sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Show exactly:\n{{out:round 1 groups: [0, 0, 0, 1, 1, 1]\\nround 2 groups: [0, 0, 0, 1, 1, 1]\\nrounds: 2\\nfinal centres: [(1.67, 1.67), (8.67, 8.67)]\\nfinal sizes: [3, 3]}}",
    "expected": "round 1 groups: [0, 0, 0, 1, 1, 1]\nround 2 groups: [0, 0, 0, 1, 1, 1]\nrounds: 2\nfinal centres: [(1.67, 1.67), (8.67, 8.67)]\nfinal sizes: [3, 3]",
    "hint": "Put rounds = rounds + 1 before the break check. In move, collect the group points and take the mean of my_councils[0] and my_councils[1] separately before rounding.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def dist\(my_councils, my_crowds\):)(?=[^]*def assign\(points, centres\):)(?=[^]*def move\(points, my_circles\):)(?=[^]*centres = \[\(1, 1\), \(9, 9\)\])(?=[^]*old_groups = None)(?=[^]*rounds = 0)(?=[^]*while True:)(?=[^]*if my_circles == old_groups:)(?=[^]*break)(?=[^]*centres = move\(points, my_circles\))(?=[^]*print\("rounds:", rounds\))(?=[^]*print\("final centres:", centres\))(?=[^]*print\("final sizes:", \[my_circles\.count\(0\), my_circles\.count\(1\)\]\))/,
      "message": "Run the pair assign-and-move loop on the six task pairs until the groups stay the same and print the round count and final centres.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "distance to own centre",
    "ref": {
      "title": "a short aligned table",
      "text": "A distance table shows each point beside its group and its distance to that group's centre. Use ljust for the point text and rjust for the group and distance so the columns line up.",
      "code": "print(\"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10))",
      "line": "A distance table shows each point beside its group and its distance to that group's centre"
    },
    "lesson": {
      "lead": "After the loop stops, print a short aligned table. For each point find its own centre from groups, compute the distance, round it to two places and print the point, group and distance with fixed column widths.",
      "steps": [
        "Set centres = [(1.33, 1.33), (8.33, 8.33)] and groups = [0, 0, 0, 1, 1, 1].",
        "Compute the distance from each point to centres[group] and round to two places.",
        "Print the header with widths 12, 6 and 10, then each point row with the same widths."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncentres = [(1.33, 1.33), (8.33, 8.33)]\ngroups = [0, 0, 0, 1, 1, 1]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(len(points)):\n    group = groups[i]\n    distance = round(abs(points[i][0] - centres[group][0]) + abs(points[i][1] - centres[group][1]), 2)\n    print(str(points[i]).ljust(12) + str(group).rjust(6) + str(distance).rjust(10))",
      "tip": "The header uses the widths 12, 6 and 10, and every row uses the same widths. The first point (1, 1) is in group 0 and sits 0.66 from its centre, which prints as 0.67 after rounding.",
      "output": "point        group  distance\n(1, 1)           0      0.66\n(2, 1)           0       1.0\n(1, 2)           0       1.0\n(8, 8)           1      0.66\n(9, 8)           1       1.0\n(8, 9)           1       1.0\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:centres}} = [({{n:1.67}}, {{n:1.67}}), ({{n:8.67}}, {{n:8.67}})] and {{v:my_rings}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}]. Create {{v:header}} = {{s:\"point\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"group\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"distance\"}}.{{fn:rjust}}({{n:10}}) and show it. For {{v:i}} over this range: {{fn:range}}({{fn:len}}({{v:points}})), compute {{v:my_loops}} = {{v:my_rings}}[{{v:i}}] and {{fn:distance}} rounded to two places to {{v:centres}}[{{v:my_loops}}], then show: {{fn:str}}({{v:points}}[{{v:i}}]).{{fn:ljust}}({{n:12}}) + {{fn:str}}({{v:my_loops}}).{{fn:rjust}}({{n:6}}) + {{fn:str}}({{fn:distance}}).{{fn:rjust}}({{n:10}}). Show exactly:\n{{out:point group distance\\n(2, 1) 0 1.0\\n(1, 2) 0 1.0\\n(2, 2) 0 0.66\\n(9, 8) 1 1.0\\n(8, 9) 1 1.0\\n(9, 9) 1 0.66}}",
    "expected": "point group distance\n(2, 1) 0 1.0\n(1, 2) 0 1.0\n(2, 2) 0 0.66\n(9, 8) 1 1.0\n(8, 9) 1 1.0\n(9, 9) 1 0.66",
    "hint": "Read the centre pair with centres[my_loops], then take [0] for x and [1] for y. Round only the distance before turning it into text.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(1\.67, 1\.67\), \(8\.67, 8\.67\)\])(?=[^]*my_rings = \[0, 0, 0, 1, 1, 1\])(?=[^]*header = "point"\.ljust\(12\) \+ "group"\.rjust\(6\) \+ "distance"\.rjust\(10\))(?=[^]*print\(header\))(?=[^]*for i in range\(len\(points\)\):)(?=[^]*distance = round\(abs\(points\[i\]\[0\] - centres\[my_loops\]\[0\]\) \+ abs\(points\[i\]\[1\] - centres\[my_loops\]\[1\]\), 2\))(?=[^]*print\(str\(points\[i\]\)\.ljust\(12\) \+ str\(my_loops\)\.rjust\(6\) \+ str\(distance\)\.rjust\(10\)\))/,
      "message": "Print an aligned distance table for the six task pairs against their own group centres.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "name by size and mean",
    "ref": {
      "title": "sizes means and caution",
      "text": "You can describe a group by its size and its mean point. Group 0 and group 1 are only numbers chosen by the loop.",
      "code": "print(\"size:\", 6, \"mean:\", (1.33, 1.33))",
      "line": "Describe a group by its size and its mean point"
    },
    "lesson": {
      "lead": "Describe the finished groups in plain numbers. Print the size of each group, the mean x and mean y of each group and one caution line that says group numbers are only names. Do not give the groups real-world titles.",
      "steps": [
        "Use the six points, centres [(1.33, 1.33), (8.33, 8.33)] and groups [0, 0, 0, 1, 1, 1].",
        "For each group print its size and its mean pair from centres.",
        "Print a caution line that group numbers are only names, not labels."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncentres = [(1.33, 1.33), (8.33, 8.33)]\ngroups = [0, 0, 0, 1, 1, 1]\nfor group in [0, 1]:\n    print(\"group\", group, \"size:\", groups.count(group), \"mean:\", centres[group])\nprint(\"caution: group numbers are only names, not real labels.\")",
      "tip": "Group 0 has size 3 and mean (1.33, 1.33). Group 1 has size 3 and mean (8.33, 8.33). Swapping the names 0 and 1 would describe the same two groups. Report sizes and means, and keep the caution with them.",
      "output": "group 0 size: 3 mean: (1.33, 1.33)\ngroup 1 size: 3 mean: (8.33, 8.33)\ncaution: group numbers are only names, not real labels.\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:centres}} = [({{n:1.67}}, {{n:1.67}}), ({{n:8.67}}, {{n:8.67}})] and {{v:my_knots}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}]. For {{v:my_tangles}} in [{{n:0}}, {{n:1}}], show {{s:\"group\"}}, {{v:my_tangles}}, {{s:\"size:\"}}, {{fn:groups.count}}({{v:my_tangles}}), {{s:\"mean:\"}}, {{v:centres}}[{{v:my_tangles}}]. Then show {{s:\"caution: group numbers are only names, not real labels.\"}}. Show exactly:\n{{out:group 0 size: 3 mean: (1.67, 1.67)\\ngroup 1 size: 3 mean: (8.67, 8.67)\\ncaution: group numbers are only names, not real labels.}}",
    "expected": "group 0 size: 3 mean: (1.67, 1.67)\ngroup 1 size: 3 mean: (8.67, 8.67)\ncaution: group numbers are only names, not real labels.",
    "hint": "Loop over the two group numbers in [0, 1]. The size comes from my_knots.count(my_tangles) and the mean is already stored in centres[my_tangles].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(1\.67, 1\.67\), \(8\.67, 8\.67\)\])(?=[^]*my_knots = \[0, 0, 0, 1, 1, 1\])(?=[^]*for my_tangles in \[0, 1\]:)(?=[^]*print\("group", my_tangles, "size:", my_knots\.count\(my_tangles\), "mean:", centres\[my_tangles\]\))(?=[^]*print\("caution: group numbers are only names, not real labels\."\))/,
      "message": "Print the size and mean of each group for the six task pairs and add a caution that group numbers are only names.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your own points, two groups",
    "intro": "No new words. Pick eight points and two centres, then assign, move and print distances.",
    "task": "Pick {{n:8}} points of your own as pairs of numbers and save them in a list called {{v:points}}. Set {{v:centres}} to two starting points of your choice. Define {{fn:dist}} to return the distance between a point and a centre with {{fn:abs}}, {{fn:assign}} to give each point group {{n:0}} or {{n:1}} by the smaller distance, and {{fn:move}} to set each centre to the rounded mean of its group. Repeat with a loop until the groups stop changing. Print rows:, groups:, sizes: with {{fn:count}}, means:, and one labelled line for each point with its group and distance.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+dist\s*\()(?=[\s\S]*def\s+assign\s*\()(?=[\s\S]*def\s+move\s*\()(?=[\s\S]*while\s+)(?=[\s\S]*\.count\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define dist, assign and move, loop until the groups stop changing, and print the labelled groups, sizes, means and point lines."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a tie in distance",
    "ref": {
      "title": "equal distance tie rule",
      "text": "Sometimes a point sits the same distance from both centres. A fixed tie rule stops the answer from changing between runs.",
      "code": "print(0 if 2 < 2 else 0, 1 if 1 < 2 else 0)",
      "line": "Sometimes a point sits the same distance from both centres"
    },
    "lesson": {
      "lead": "A point exactly between two centres has no nearer one. Use a fixed tie rule: when the distances are equal, assign the point to the smaller centre number. Test it on three points and print the two distances with the chosen group.",
      "steps": [
        "Set points = [(1, 1), (4, 1), (7, 1)] and centres = [(2, 1), (6, 1)].",
        "For each point compute d0 and d1 and choose group = 1 only when d1 < d0.",
        "Print the point, d0, d1 and group, then print a line about the tie."
      ],
      "code": "points = [(1, 1), (4, 1), (7, 1)]\ncentres = [(2, 1), (6, 1)]\ngroups = []\nfor next_lumps, next_piles in points:\n    d0 = abs(next_lumps - centres[0][0]) + abs(next_piles - centres[0][1])\n    d1 = abs(next_lumps - centres[1][0]) + abs(next_piles - centres[1][1])\n    group = 1 if d1 < d0 else 0\n    groups.append(group)\n    print((next_lumps, next_piles), \"d0:\", d0, \"d1:\", d1, \"group:\", group)\nprint(\"groups:\", groups)\nprint(\"tie rule: equal distance keeps the smaller centre number\")",
      "tip": "The middle point (4, 1) is 2 from both centres. Because 2 < 2 is False, it stays in group 0. The groups are [0, 0, 1]. The rule is fixed, so every run gives the same answer without a coin toss.",
      "output": "(1, 1) d0: 1 d1: 5 group: 0\n(4, 1) d0: 2 d1: 2 group: 0\n(7, 1) d0: 5 d1: 1 group: 1\ngroups: [0, 0, 1]\ntie rule: equal distance keeps the smaller centre number\n"
    },
    "task": "Start from these three fixed {{v:points}}: ({{n:2}}, {{n:2}}); ({{n:5}}, {{n:2}}); ({{n:8}}, {{n:2}}). Set {{v:centres}} = [({{n:3}}, {{n:2}}), ({{n:7}}, {{n:2}})] and {{v:my_plots}} = []. For every {{v:my_zones}}, {{v:my_areas}} compute {{v:d0}} and {{v:d1}}, set {{v:my_regions}} = {{n:1}} if {{v:d1}} < {{v:d0}} else {{n:0}}, append {{v:my_regions}} and show the point, {{v:d0}}, {{v:d1}} and {{v:my_regions}}. Show {{s:\"groups:\"}}, {{v:my_plots}} and {{s:\"tie rule: equal distance keeps the smaller centre number\"}}. Show exactly:\n{{out:(2, 2) d0: 1 d1: 5 group: 0\\n(5, 2) d0: 2 d1: 2 group: 0\\n(8, 2) d0: 5 d1: 1 group: 1\\ngroups: [0, 0, 1]\\ntie rule: equal distance keeps the smaller centre number}}",
    "expected": "(2, 2) d0: 1 d1: 5 group: 0\n(5, 2) d0: 2 d1: 2 group: 0\n(8, 2) d0: 5 d1: 1 group: 1\ngroups: [0, 0, 1]\ntie rule: equal distance keeps the smaller centre number",
    "hint": "Use strict less-than d1 < d0. The point (5, 2) has d0 = 2 and d1 = 2, so the else branch gives my_regions 0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(3, 2\), \(7, 2\)\])(?=[^]*my_plots = \[\])(?=[^]*for my_zones, my_areas in points:)(?=[^]*my_regions = 1 if d1 < d0 else 0)(?=[^]*my_plots\.append\(my_regions\))(?=[^]*print\("groups:", my_plots\))(?=[^]*print\("tie rule: equal distance keeps the smaller centre number"\))/,
      "message": "Test the fixed tie rule on three points halfway between two hand centres and print the distances and my_plots.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "squared score",
    "ref": {
      "title": "total squared distance",
      "text": "A score lets you compare groupings. For each point, take its distance to its own centre and square it.",
      "code": "next_bunches = 3\nprint(next_bunches ** 2)",
      "line": "A score lets you compare groupings"
    },
    "lesson": {
      "lead": "The score of a grouping is the sum of squared distances. For every point, find the distance to the centre of its own group, square it, add them all and round to two places. Print the score beside the row count.",
      "steps": [
        "Use the six points, groups [0, 0, 0, 1, 1, 1] and centres [(1.33, 1.33), (8.33, 8.33)].",
        "Define dist(p, c) and compute the squared distance sum with a generator inside sum().",
        "Round the total to two places and print the rows and the score."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncentres = [(1.33, 1.33), (8.33, 8.33)]\ngroups = [0, 0, 0, 1, 1, 1]\ndef dist(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\nscore = round(sum(dist(p, centres[next_heaps]) ** 2 for p, next_heaps in zip(points, groups)), 2)\nprint(\"rows:\", len(points))\nprint(\"score:\", score)",
      "tip": "The six distances are 0.66, 1.0, 1.0, 0.66, 1.0 and 1.0, so the squared score is 4.87. Squaring makes a far point count much more than a near one. Use the same score for every grouping you compare.",
      "output": "rows: 6\nscore: 4.87\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:centres}} = [({{n:1.67}}, {{n:1.67}}), ({{n:8.67}}, {{n:8.67}})] and {{v:my_districts}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}]. Define this helper: {{fn:dist}}({{v:my_wards}}, {{v:main_crews}}), then set {{v:score}} = {{fn:round}}({{fn:sum}}({{fn:dist}}({{v:my_wards}}, {{v:centres}}[{{v:main_teams}}]) ** {{n:2}} for {{v:my_wards}}, {{v:main_teams}} using these pairs: {{fn:zip}}({{v:points}}, {{v:my_districts}})), {{n:2}}). Show {{s:\"rows:\"}}, {{fn:len}}({{v:points}}) and {{s:\"score:\"}}, {{v:score}}. Show exactly:\n{{out:rows: 6\\nscore: 4.87}}",
    "expected": "rows: 6\nscore: 4.87",
    "hint": "Use zip(points, my_districts) so each point is paired with its group number. Square the distance inside the sum with ** 2, then round the whole total.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(1\.67, 1\.67\), \(8\.67, 8\.67\)\])(?=[^]*my_districts = \[0, 0, 0, 1, 1, 1\])(?=[^]*def dist\(my_wards, main_crews\):)(?=[^]*score = round\(sum\(dist\(my_wards, centres\[main_teams\]\) \*\* 2 for my_wards, main_teams in zip\(points, my_districts\)\), 2\))(?=[^]*print\("rows:", len\(points\)\))(?=[^]*print\("score:", score\))/,
      "message": "Compute the total squared distance score for the six task pairs and print the rows and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "compare two groupings",
    "ref": {
      "title": "same rows same score",
      "text": "To compare two groupings fairly, score both on the same rows with the same rule. Compute the group means for each grouping, then compute the squared score for each.",
      "code": "print(4.87 < 250.0)",
      "line": "To compare two groupings fairly, score both on the same rows with the same rule"
    },
    "lesson": {
      "lead": "Compare a clean grouping with a mixed grouping on the same six pairs. For each grouping compute the mean pair of both groups, then the total squared distance. Print both scores and which score is lower.",
      "steps": [
        "Use the six points and groups_good = [0, 0, 0, 1, 1, 1] and groups_mixed = [0, 0, 1, 0, 1, 1].",
        "Write centres_for(points, groups) and score_for(points, groups).",
        "Print the good and mixed scores and which score is lower."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ngroups_good = [0, 0, 0, 1, 1, 1]\ngroups_mixed = [0, 0, 1, 0, 1, 1]\ndef dist(next_bundles, next_patches):\n    return abs(next_bundles[0] - next_patches[0]) + abs(next_bundles[1] - next_patches[1])\ndef centres_for(points, groups):\n    out = []\n    for group in [0, 1]:\n        in_group = [points[next_plots] for next_plots in range(len(points)) if groups[next_plots] == group]\n        out.append((round(sum(next_bundles[0] for next_bundles in in_group) / len(in_group), 2), round(sum(next_bundles[1] for next_bundles in in_group) / len(in_group), 2)))\n    return out\ndef score_for(points, groups):\n    centres = centres_for(points, groups)\n    return round(sum(dist(next_bundles, centres[next_zones]) ** 2 for next_bundles, next_zones in zip(points, groups)), 2)\ngood_score = score_for(points, groups_good)\nmixed_score = score_for(points, groups_mixed)\nprint(\"good score:\", good_score, \"mixed score:\", mixed_score)\nprint(\"lower score is tighter:\", good_score < mixed_score)",
      "tip": "The good grouping scores 4.87. The mixed grouping puts a point from the right cluster into the left group and scores much higher. Both scores use the same six rows and the same squared distance rule, so the comparison is fair.",
      "output": "good score: 4.87 mixed score: 252.67\nlower score is tighter: True\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:groups_good}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}] and {{v:groups_mixed}} = [{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}]. Define this helper: {{fn:dist}}({{v:main_bands}}, {{v:main_flocks}}), {{fn:centres_for}}({{v:points}}, {{v:main_herds}}) and also: {{fn:score_for}}({{v:points}}, {{v:main_herds}}). Show {{s:\"good score:\"}}, {{v:good_score}}, {{s:\"mixed score:\"}}, {{v:mixed_score}} and {{s:\"lower score is tighter:\"}}, {{v:good_score}} < {{v:mixed_score}}. Show exactly:\n{{out:good score: 4.87 mixed score: 252.67\\nlower score is tighter: true}}",
    "expected": "good score: 4.87 mixed score: 252.67\nlower score is tighter: true",
    "hint": "centres_for returns the two mean pairs rounded to two places. score_for calls centres_for first, then adds dist(main_bands, centres[g]) ** 2 for each point and its group.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*groups_good = \[0, 0, 0, 1, 1, 1\])(?=[^]*groups_mixed = \[0, 0, 1, 0, 1, 1\])(?=[^]*def centres_for\(points, main_herds\):)(?=[^]*def score_for\(points, main_herds\):)(?=[^]*good_score = score_for\(points, groups_good\))(?=[^]*mixed_score = score_for\(points, groups_mixed\))(?=[^]*print\("good score:", good_score, "mixed score:", mixed_score\))(?=[^]*print\("lower score is tighter:", good_score < mixed_score\))/,
      "message": "Score a clean grouping and a mixed grouping on the same six task pairs and print both scores and which is lower.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "group numbers are names",
    "ref": {
      "title": "names can be swapped",
      "text": "The numbers 0 and 1 are only names for the groups. Swap the two names and you have the same groups, sizes and means, just listed in the other order.",
      "code": "groups = [0, 0, 1, 1]\nprint([1 - g for g in groups])",
      "line": "The numbers 0 and 1 are only names for the groups"
    },
    "lesson": {
      "lead": "Show that group numbers carry no meaning. Take the finished six-point grouping, swap 0 and 1 everywhere, swap the centre list too and print both sizes and means. Then print a plain caution that group numbers are only names.",
      "steps": [
        "Use the six points, centres [(1.33, 1.33), (8.33, 8.33)] and groups [0, 0, 0, 1, 1, 1].",
        "Set swapped = [1 - g for g in groups] and swapped_centres = [centres[1], centres[0]].",
        "Print both sets of sizes and means, then print the caution line."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ncentres = [(1.33, 1.33), (8.33, 8.33)]\ngroups = [0, 0, 0, 1, 1, 1]\nswapped = [1 - g for g in groups]\nswapped_centres = [centres[1], centres[0]]\nprint(\"original sizes:\", [groups.count(0), groups.count(1)], \"means:\", centres)\nprint(\"swapped sizes:\", [swapped.count(0), swapped.count(1)], \"means:\", swapped_centres)\nprint(\"same groups:\", sorted([tuple(next_areas) for next_areas, g in zip(points, groups) if g == 0]) == sorted([tuple(next_areas) for next_areas, g in zip(points, swapped) if g == 1]))\nprint(\"caution: group numbers are only names, not real labels.\")",
      "tip": "The sizes [3, 3] and means [(1.33, 1.33), (8.33, 8.33)] are the same after the swap, only listed in reverse order. The points in group 0 of one view are the points in group 1 of the other. The check prints True.",
      "output": "original sizes: [3, 3] means: [(1.33, 1.33), (8.33, 8.33)]\nswapped sizes: [3, 3] means: [(8.33, 8.33), (1.33, 1.33)]\nsame groups: True\ncaution: group numbers are only names, not real labels.\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Set {{v:centres}} = [({{n:1.67}}, {{n:1.67}}), ({{n:8.67}}, {{n:8.67}})] and {{v:main_packs}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}]. Set {{v:swapped}} = [{{n:1}} - {{v:g}} {{v:for}} {{v:g}} {{v:in}} {{v:main_packs}}] and {{v:swapped_centres}} = [{{v:centres}}[{{n:1}}], {{v:centres}}[{{n:0}}]]. Show {{s:\"original sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})], {{s:\"means:\"}}, {{v:centres}} and {{s:\"swapped sizes:\"}}, [{{fn:swapped.count}}({{n:0}}), {{fn:swapped.count}}({{n:1}})], {{s:\"means:\"}}, {{v:swapped_centres}}. Show {{s:\"caution: group numbers are only names, not real labels.\"}}. Show exactly:\n{{out:original sizes: [3, 3] means: [(1.67, 1.67), (8.67, 8.67)]\\nswapped sizes: [3, 3] means: [(8.67, 8.67), (1.67, 1.67)]\\ncaution: group numbers are only names, not real labels.}}",
    "expected": "original sizes: [3, 3] means: [(1.67, 1.67), (8.67, 8.67)]\nswapped sizes: [3, 3] means: [(8.67, 8.67), (1.67, 1.67)]\ncaution: group numbers are only names, not real labels.",
    "hint": "1 - g swaps 0 to 1 and 1 to 0. Reverse the centres list directly with [centres[1], centres[0]] so the new names line up with the same main_packs.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*centres = \[\(1\.67, 1\.67\), \(8\.67, 8\.67\)\])(?=[^]*main_packs = \[0, 0, 0, 1, 1, 1\])(?=[^]*swapped = \[1 - g for g in main_packs\])(?=[^]*swapped_centres = \[centres\[1\], centres\[0\]\])(?=[^]*print\("original sizes:", \[main_packs\.count\(0\), main_packs\.count\(1\)\], "means:", centres\))(?=[^]*print\("swapped sizes:", \[swapped\.count\(0\), swapped\.count\(1\)\], "means:", swapped_centres\))(?=[^]*print\("caution: group numbers are only names, not real labels\."\))/,
      "message": "Swap the group names on the six task pairs, print both descriptions and add the caution that group numbers are only names.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "lower score is tighter",
    "ref": {
      "title": "read the score",
      "text": "A lower total squared distance means the points sit closer to their own centres. Use the score only on the same rows and with the same distance rule.",
      "code": "print(round(4.87, 2), round(12.5, 2))",
      "line": "A lower total squared distance means the points sit closer to their own centres"
    },
    "lesson": {
      "lead": "Compare two groupings on the same six pairs and read the score. Pick the grouping with the lower squared score, then print a short line with both scores and a note that a lower score is tighter.",
      "steps": [
        "Use the six points, groups_good = [0, 0, 0, 1, 1, 1] and groups_bad = [0, 0, 1, 0, 1, 1].",
        "Compute the centres and squared score for both groupings.",
        "Print both scores, the lower value and a note that lower is tighter, not proof of real labels."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef dist(next_regions, next_districts):\n    return abs(next_regions[0] - next_districts[0]) + abs(next_regions[1] - next_districts[1])\ndef centres_for(points, groups):\n    out = []\n    for next_wards in [0, 1]:\n        in_group = [points[top_crews] for top_crews in range(len(points)) if groups[top_crews] == next_wards]\n        out.append((round(sum(next_regions[0] for next_regions in in_group) / len(in_group), 2), round(sum(next_regions[1] for next_regions in in_group) / len(in_group), 2)))\n    return out\ndef score_for(points, groups):\n    centres = centres_for(points, groups)\n    return round(sum(dist(next_regions, centres[top_teams]) ** 2 for next_regions, top_teams in zip(points, groups)), 2)\ngood_score = score_for(points, [0, 0, 0, 1, 1, 1])\nbad_score = score_for(points, [0, 0, 1, 0, 1, 1])\nprint(\"scores:\", good_score, bad_score)\nprint(\"lower score:\", min(good_score, bad_score))\nprint(\"note: a lower score is tighter, not proof of real labels\")",
      "tip": "The lower score is 4.87 and the mixed grouping scores much higher. The score only tells you how tight the groups are around their centres. It does not say that the groups match anything in the real world.",
      "output": "scores: 4.87 252.67\nlower score: 4.87\nnote: a lower score is tighter, not proof of real labels\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define {{fn:dist}}, {{fn:centres_for}} and {{fn:score_for}}, then set {{v:good_score}} = {{fn:score_for}}({{v:points}}, [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}]) and {{v:bad_score}} = {{fn:score_for}}({{v:points}}, [{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}]). Show {{s:\"scores:\"}}, {{v:good_score}}, {{v:bad_score}}; {{s:\"lower score:\"}}, {{fn:min}}({{v:good_score}}, {{v:bad_score}}); and {{s:\"note: a lower score is tighter, not proof of real labels\"}}. Show exactly:\n{{out:scores: 4.87 252.67\\nlower score: 4.87\\nnote: a lower score is tighter, not proof of real labels}}",
    "expected": "scores: 4.87 252.67\nlower score: 4.87\nnote: a lower score is tighter, not proof of real labels",
    "hint": "Use the same helpers from lesson 21. min(good_score, bad_score) picks the lower number, and the last print keeps the honest caution beside it.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*good_score = score_for\(points, \[0, 0, 0, 1, 1, 1\]\))(?=[^]*bad_score = score_for\(points, \[0, 0, 1, 0, 1, 1\]\))(?=[^]*print\("scores:", good_score, bad_score\))(?=[^]*print\("lower score:", min\(good_score, bad_score\)\))(?=[^]*print\("note: a lower score is tighter, not proof of real labels"\))/,
      "message": "Score two groupings of the six task pairs and print the lower score with a plain caution about what the score means.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "compare starts challenge",
    "intro": "No new words. Try three fixed starts on fresh two-number rows, score every start by total squared distance, keep the best main_squads and report its sizes and means.",
    "task": "Start from these ten fixed pairs: ({{n:1}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:1}}, {{n:3}}); ({{n:3}}, {{n:1}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:8}}); ({{n:10}}, {{n:10}}); ({{n:9}}, {{n:10}}); ({{n:4}}, {{n:9}}); ({{n:8}}, {{n:3}}). Save them as {{v:points}}. Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define this helper: {{fn:dist}}({{v:main_swarms}}, {{v:main_hives}}), {{fn:assign}}({{v:points}}, {{v:centres}}), {{fn:move}}({{v:points}}, {{v:main_fleets}}) and also: {{fn:run_from}}({{v:points}}, {{v:centres}}) returning {{v:main_fleets}}, {{v:centres}}, {{v:rounds}} and a rounded squared {{v:score}}. Run all three fixed {{v:starts}} in order and collect {{v:scores}}. Show {{s:\"start\"}}, the {{n:1}}-based {{v:main_squads}} number, {{s:\"rounds:\"}}, {{v:rounds}}, {{s:\"score:\"}}, {{v:score}} and {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})] for each {{v:main_squads}}. Set {{v:main_panels}} = {{fn:min}}({{fn:range}}({{fn:len}}({{v:scores}})), key=lambda {{v:i}}: {{v:scores}}[{{v:i}}]) and show {{s:\"best start:\"}}, {{v:main_panels}} + {{n:1}}, {{s:\"best score:\"}}, {{v:scores}}[{{v:main_panels}}], {{s:\"best sizes:\"}}, [{{v:main_councils}}[{{v:main_panels}}][{{n:0}}].{{fn:count}}({{n:0}}), {{v:main_councils}}[{{v:main_panels}}][{{n:0}}].{{fn:count}}({{n:1}})] and {{s:\"best means:\"}}, {{v:main_councils}}[{{v:main_panels}}][{{n:1}}]. Show {{s:\"caution: group numbers are only names, not real labels.\"}} End with: what you built: a fixed tie rule, a squared {{fn:distance}} {{v:score}}, a fair comparison of three {{v:starts}} and a plain warning that {{v:main_crowds}} numbers are only {{v:main_circles}}. Show exactly:\n{{out:start 1 rounds: 2 score: 89.6 sizes: [5, 5]\\nstart 2 rounds: 3 score: 89.6 sizes: [5, 5]\\nstart 3 rounds: 3 score: 89.6 sizes: [5, 5]\\nbest start: 1 best score: 89.6 best sizes: [5, 5] best means: [(3.0, 2.0), (8.0, 9.2)]\\ncaution: group numbers are only names, not real labels.\\nwhat you built: a fixed tie rule, a squared distance score, a fair comparison of three starts and a plain warning that group numbers are only names.}}",
    "expected": "start 1 rounds: 2 score: 89.6 sizes: [5, 5]\nstart 2 rounds: 3 score: 89.6 sizes: [5, 5]\nstart 3 rounds: 3 score: 89.6 sizes: [5, 5]\nbest start: 1 best score: 89.6 best sizes: [5, 5] best means: [(3.0, 2.0), (8.0, 9.2)]\ncaution: group numbers are only names, not real labels.\nwhat you built: a fixed tie rule, a squared distance score, a fair comparison of three starts and a plain warning that group numbers are only names.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*points = \[)(?=[^]*starts = \[)(?=[^]*def run_from\(points, centres\):)(?=[^]*scores\.append\(score\))(?=[^]*main_panels = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*print\("best start:", main_panels \+ 1, "best score:", scores\[main_panels\], "best sizes:", \[main_councils\[main_panels\]\[0\]\.count\(0\), main_councils\[main_panels\]\[0\]\.count\(1\)\], "best means:", main_councils\[main_panels\]\[1\]\))(?=[^]*print\("caution: group numbers are only names, not real labels\."\))(?=[^]*print\("what you built: a fixed tie rule, a squared distance score, a fair comparison of three starts and a plain warning that group numbers are only names\."\))/,
      "message": "Run three fixed starts on ten fresh two-number points, score each result, keep the best main_squads and describe its groups with a caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a distance helper",
    "ref": {
      "title": "one distance function",
      "text": "A helper function keeps one job in one place. Write distance(p, c) for the summed absolute gap between a point and a centre.",
      "code": "def distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\nprint(distance((2, 1), (1, 1)))",
      "line": "A helper function keeps one job in one place"
    },
    "lesson": {
      "lead": "Wrap the two-number distance in a function called distance(p, c). Call it on several point and centre pairs. Once the helper is correct, the assign and move steps can reuse it without repeating the formula.",
      "steps": [
        "Define distance(p, c) returning abs(p[0] - c[0]) + abs(p[1] - c[1]).",
        "Call it on three fixed point and centre pairs from the six points.",
        "Print the three results."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\nprint(\"(2, 1) to (1, 1):\", distance((2, 1), (1, 1)))\nprint(\"(9, 8) to (1, 1):\", distance((9, 8), (1, 1)))\nprint(\"(9, 8) to (8, 8):\", distance((9, 8), (8, 8)))",
      "tip": "The helper returns 1, 15 and 1 for the three calls. It takes two pairs with two numbers each and adds the absolute x gap and y gap. The same helper works for any two-number row.",
      "output": "(2, 1) to (1, 1): 1\n(9, 8) to (1, 1): 15\n(9, 8) to (8, 8): 1\n"
    },
    "task": "Define {{fn:distance}} that takes a point and a centre and returns the sum of the two absolute gaps. Pick your own centre and three pairs of your own. Print each pair and its distance with {{fn:distance}}, then print a short sentence about your centre.",
    "expected": "",
    "hint": "Write return abs(p[0] - c[0]) + abs(p[1] - c[1]) inside distance. Call it for each pair and print the results.",
    "intro": "Write your own distance helper and test it on pairs you pick.",
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "assign all points",
    "ref": {
      "title": "assign helper",
      "text": "The assign helper takes points and centres and returns one group number per point. It starts with the first centre and replaces the best choice only when a later centre is strictly closer.",
      "code": "def assign_all(points, centres):\n    return [0 for p in points]",
      "line": "The assign helper takes points and centres and returns one group number per point"
    },
    "lesson": {
      "lead": "Turn the nearest-centre loop into a function called assign_all(points, centres). Start best at 0, compare every other centre with a strict less-than test and return the group numbers. Print the groups and sizes.",
      "steps": [
        "Define distance(p, c) and assign_all(points, centres).",
        "Use centres = [(1, 1), (8, 8)] and call assign_all(points, centres).",
        "Print the groups list and the size of each group."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = distance(p, centres[0])\n        for top_bands in range(1, len(centres)):\n            top_flocks = distance(p, centres[top_bands])\n            if top_flocks < best_d:\n                best_d = top_flocks\n                best = top_bands\n        groups.append(best)\n    return groups\ncentres = [(1, 1), (8, 8)]\ngroups = assign_all(points, centres)\nprint(\"groups:\", groups)\nprint(\"sizes:\", [groups.count(0), groups.count(1)])",
      "tip": "The helper returns [0, 0, 0, 1, 1, 1] for centres [(1, 1), (8, 8)]. Starting best at 0 and using strict less-than keeps the smaller centre number when distances tie. The point loop handles any number of centres.",
      "output": "groups: [0, 0, 0, 1, 1, 1]\nsizes: [3, 3]\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define this helper: {{fn:distance}}({{v:main_rings}}, {{v:main_loops}}) and also: {{fn:assign_all}}({{v:points}}, {{v:centres}}) with {{v:main_knots}} = {{n:0}}, {{v:best_d}} = {{fn:distance}}({{v:main_rings}}, {{v:centres}}[{{n:0}}]) and a strict if {{v:main_tangles}} < {{v:best_d}} update inside for {{v:main_clumps}} over this range: {{fn:range}}({{n:1}}, {{fn:len}}({{v:centres}})). Use {{v:centres}} = [({{n:1}}, {{n:1}}), ({{n:9}}, {{n:9}})], call {{v:main_lumps}} = {{fn:assign_all}}({{v:points}}, {{v:centres}}) and show {{s:\"groups:\"}}, {{v:main_lumps}} and {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Show exactly:\n{{out:groups: [0, 0, 0, 1, 1, 1]\\nsizes: [3, 3]}}",
    "expected": "groups: [0, 0, 0, 1, 1, 1]\nsizes: [3, 3]",
    "hint": "Append main_knots after the centre loop for each point. Use strict less-than so the first centre wins an equal-distance tie.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def assign_all\(points, centres\):)(?=[^]*main_knots = 0)(?=[^]*best_d = distance\(main_rings, centres\[0\]\))(?=[^]*for main_clumps in range\(1, len\(centres\)\):)(?=[^]*if main_tangles < best_d:)(?=[^]*main_knots = main_clumps)(?=[^]*main_lumps\.append\(main_knots\))(?=[^]*return main_lumps)(?=[^]*print\("groups:", main_lumps\))(?=[^]*print\("sizes:", \[main_lumps\.count\(0\), main_lumps\.count\(1\)\]\))/,
      "message": "Write the assign_all helper and assign the six task pairs to the two hand centres.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "move the centres",
    "ref": {
      "title": "move helper",
      "text": "The move helper takes points, groups and the number of groups. For each group it collects the points, takes the mean x and mean y, rounds both to two places and returns the new centre pairs.",
      "code": "def move_centres(points, groups, k):\n    return [(0.0, 0.0) for top_swarms in range(k)]",
      "line": "The move helper takes points, groups and the number of groups"
    },
    "lesson": {
      "lead": "Put the centre update into a function called move_centres(points, groups, k). Loop over the group numbers, collect the points in each group, compute the two means and return one pair per group.",
      "steps": [
        "Define move_centres(points, groups, k).",
        "Use the six points with groups = [0, 0, 0, 1, 1, 1] and k = 2.",
        "Call move_centres, print the moved centres and print their size."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef move_centres(points, groups, k):\n    centres = []\n    for group in range(k):\n        in_group = [points[top_herds] for top_herds in range(len(points)) if groups[top_herds] == group]\n        mx = round(sum(top_packs[0] for top_packs in in_group) / len(in_group), 2)\n        my = round(sum(top_packs[1] for top_packs in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ngroups = [0, 0, 0, 1, 1, 1]\nmoved = move_centres(points, groups, 2)\nprint(\"moved centres:\", moved)\nprint(\"groups:\", len(moved))",
      "tip": "The helper returns [(1.33, 1.33), (8.33, 8.33)]. Each centre pair is built from two separate sums, one for x and one for y. Rounding both means keeps the printed values short.",
      "output": "moved centres: [(1.33, 1.33), (8.33, 8.33)]\ngroups: 2\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define this helper: {{fn:move_centres}}({{v:points}}, {{v:main_piles}}, {{v:main_heaps}}) that loops for {{v:main_bunches}} over this range: {{fn:range}}({{v:main_heaps}}), collects the {{v:main_bunches}} {{v:points}}, computes rounded mean {{v:main_bundles}} and mean {{v:main_patches}} and appends a {{v:tuple}} holding {{v:mx}} and {{v:my}}. Use {{v:main_piles}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}], call {{v:moved}} = {{fn:move_centres}}({{v:points}}, {{v:main_piles}}, {{n:2}}), then show {{s:\"moved centres:\"}}, {{v:moved}} and {{s:\"groups:\"}}, {{fn:len}}({{v:moved}}). Show exactly:\n{{out:moved centres: [(1.67, 1.67), (8.67, 8.67)]\\ngroups: 2}}",
    "expected": "moved centres: [(1.67, 1.67), (8.67, 8.67)]\ngroups: 2",
    "hint": "Build in_group with a comprehension over range(len(points)). Divide the sum of p[0] and the sum of p[1] by len(in_group), then round each to two places.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def move_centres\(points, main_piles, main_heaps\):)(?=[^]*for main_bunches in range\(main_heaps\):)(?=[^]*in_group = \[points\[i\] for i in range\(len\(points\)\) if main_piles\[i\] == main_bunches\])(?=[^]*mx = round\(sum\(p\[0\] for p in in_group\) \/ len\(in_group\), 2\))(?=[^]*my = round\(sum\(p\[1\] for p in in_group\) \/ len\(in_group\), 2\))(?=[^]*centres\.append\(\(mx, my\)\))(?=[^]*return centres)(?=[^]*print\("moved centres:", moved\))(?=[^]*print\("groups:", len\(moved\)\))/,
      "message": "Write the move_centres helper and print the two moved centre pairs for the six task rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "run to a stop",
    "ref": {
      "title": "loop helper",
      "text": "The run helper owns the while loop. It calls assign_all, counts rounds, stops when the groups equal old_groups and otherwise moves the centres.",
      "code": "def run_to_stop(points, centres):\n    groups = []\n    return groups, centres, 1",
      "line": "The run helper owns the while loop"
    },
    "lesson": {
      "lead": "Put the stopping loop into run_to_stop(points, centres). It starts with old_groups = None and rounds = 0. On each pass it calls assign_all, adds one to rounds, stops when the groups match old_groups and otherwise stores old_groups and calls move_centres.",
      "steps": [
        "Define distance, assign_all, move_centres and run_to_stop.",
        "Call run_to_stop(points, [(1, 1), (8, 8)]) on the six points.",
        "Print the rounds, final centres and final groups."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef distance(top_hives, top_fleets):\n    return abs(top_hives[0] - top_fleets[0]) + abs(top_hives[1] - top_fleets[1])\ndef assign_all(points, centres):\n    groups = []\n    for top_hives in points:\n        top_squads = 0\n        best_d = distance(top_hives, centres[0])\n        for top_panels in range(1, len(centres)):\n            top_juries = distance(top_hives, centres[top_panels])\n            if top_juries < best_d:\n                best_d = top_juries\n                top_squads = top_panels\n        groups.append(top_squads)\n    return groups\ndef move_centres(points, groups, top_councils):\n    centres = []\n    for top_crowds in range(top_councils):\n        in_group = [points[top_circles] for top_circles in range(len(points)) if groups[top_circles] == top_crowds]\n        mx = round(sum(top_hives[0] for top_hives in in_group) / len(in_group), 2)\n        my = round(sum(top_hives[1] for top_hives in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ngroups, centres, rounds = run_to_stop(points, [(1, 1), (8, 8)])\nprint(\"rounds:\", rounds)\nprint(\"final groups:\", groups)\nprint(\"final centres:\", centres)",
      "tip": "The helper returns groups [0, 0, 0, 1, 1, 1], centres [(1.33, 1.33), (8.33, 8.33)] and rounds 2. The while loop is now in one place, so later code only calls run_to_stop and reads its three results.",
      "output": "rounds: 2\nfinal groups: [0, 0, 0, 1, 1, 1]\nfinal centres: [(1.33, 1.33), (8.33, 8.33)]\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define {{fn:distance}}, {{fn:assign_all}}, {{fn:move_centres}} and {{fn:run_to_stop}} as in the example. Call {{v:main_plots}}, {{v:centres}}, {{v:rounds}} = {{fn:run_to_stop}}({{v:points}}, [({{n:1}}, {{n:1}}), ({{n:9}}, {{n:9}})]). Show {{s:\"rounds:\"}}, {{v:rounds}}; {{s:\"final groups:\"}}, {{v:main_plots}}; and {{s:\"final centres:\"}}, {{v:centres}}. Show exactly:\n{{out:rounds: 2\\nfinal groups: [0, 0, 0, 1, 1, 1]\\nfinal centres: [(1.67, 1.67), (8.67, 8.67)]}}",
    "expected": "rounds: 2\nfinal groups: [0, 0, 0, 1, 1, 1]\nfinal centres: [(1.67, 1.67), (8.67, 8.67)]",
    "hint": "In run_to_stop call move_centres(points, main_plots, len(centres)). Return main_plots, centres, rounds in that order and unpack all three at the call.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def run_to_stop\(points, centres\):)(?=[^]*old_groups = None)(?=[^]*rounds = 0)(?=[^]*while True:)(?=[^]*main_plots = assign_all\(points, centres\))(?=[^]*if main_plots == old_groups:)(?=[^]*break)(?=[^]*old_groups = main_plots)(?=[^]*centres = move_centres\(points, main_plots, len\(centres\)\))(?=[^]*return main_plots, centres, rounds)(?=[^]*print\("rounds:", rounds\))(?=[^]*print\("final groups:", main_plots\))(?=[^]*print\("final centres:", centres\))/,
      "message": "Write the run_to_stop helper and print the rounds, final main_plots and final centres on the six task rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "squared score helper",
    "ref": {
      "title": "score helper",
      "text": "The score helper takes points, groups and centres and returns the rounded total squared distance. Keeping the score in a function makes comparing several starts one short call each.",
      "code": "def squared_score(points, groups, centres):\n    return 0.0",
      "line": "The score helper takes points, groups and centres and returns the rounded total squared distance"
    },
    "lesson": {
      "lead": "Put the score into a function called squared_score(points, groups, centres). Use distance for each point to its own centre, square the distance, add all values and round to two places.",
      "steps": [
        "Define distance and squared_score.",
        "Use the six points with groups [0, 0, 0, 1, 1, 1] and centres [(1.33, 1.33), (8.33, 8.33)].",
        "Call squared_score and print the score."
      ],
      "code": "points = [\n    (1, 1),\n    (2, 1),\n    (1, 2),\n    (8, 8),\n    (9, 8),\n    (8, 9)\n]\ndef distance(top_rings, top_loops):\n    return abs(top_rings[0] - top_loops[0]) + abs(top_rings[1] - top_loops[1])\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for top_rings, top_knots in zip(points, groups):\n        total = total + distance(top_rings, centres[top_knots]) ** 2\n    return round(total, 2)\nscore = squared_score(points, [0, 0, 0, 1, 1, 1], [(1.33, 1.33), (8.33, 8.33)])\nprint(\"score:\", score)",
      "tip": "The helper returns 4.87 for the six points. Each distance is squared before it is added, then the total is rounded once at the end. Use the same helper for every start so the comparison is fair.",
      "output": "score: 4.87\n"
    },
    "task": "Start from these six fixed pairs: ({{n:2}}, {{n:1}}); ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:8}}); ({{n:8}}, {{n:9}}); ({{n:9}}, {{n:9}}). Define this helper: {{fn:distance}}({{v:main_zones}}, {{v:main_areas}}) and also: {{fn:squared_score}}({{v:points}}, {{v:main_regions}}, {{v:centres}}) that loops over these pairs: {{fn:zip}}({{v:points}}, {{v:main_regions}}), adds the result: {{fn:distance}}({{v:main_zones}}, {{v:centres}}[{{v:main_districts}}]) ** {{n:2}} to {{v:main_wards}} and returns the value: {{fn:round}}({{v:main_wards}}, {{n:2}}). Call {{v:score}} = {{fn:squared_score}}({{v:points}}, [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}], [({{n:1.67}}, {{n:1.67}}), ({{n:8.67}}, {{n:8.67}})]) and show {{s:\"score:\"}}, {{v:score}}. Show exactly:\n{{out:score: 4.87}}",
    "expected": "score: 4.87",
    "hint": "Use zip(points, main_regions) so each point is paired with its group. Read centres[main_districts] for the right centre and square before adding.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def squared_score\(points, main_regions, centres\):)(?=[^]*main_wards = 0\.0)(?=[^]*for main_zones, main_districts in zip\(points, main_regions\):)(?=[^]*main_wards = main_wards \+ distance\(main_zones, centres\[main_districts\]\) \*\* 2)(?=[^]*return round\(main_wards, 2\))(?=[^]*print\("score:", score\))/,
      "message": "Write the squared_score helper and print the score for the six task rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "helpers challenge",
    "intro": "No new words. Use the five helpers on fresh two-number rows, run three fixed starts to a stop and keep the best raw_herds by raw_squads squared distance.",
    "task": "Start from these ten fresh two-number rows: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:3}}); ({{n:2}}, {{n:2}}); ({{n:9}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:9}}, {{n:9}}); ({{n:10}}, {{n:10}}); ({{n:4}}, {{n:10}}); ({{n:9}}, {{n:2}}). Save them as {{v:points}} and use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define this helper: {{fn:distance}}({{v:raw_crews}}, {{v:raw_teams}}), {{fn:assign_all}}({{v:points}}, {{v:centres}}), {{fn:move_centres}}({{v:points}}, {{v:raw_bands}}, {{v:raw_flocks}}), {{fn:run_to_stop}}({{v:points}}, {{v:centres}}) and also: {{fn:squared_score}}({{v:points}}, {{v:raw_bands}}, {{v:centres}}). For every {{v:raw_herds}}, run to a {{v:raw_packs}}, call {{fn:squared_score}}, append the result and {{v:score}} to matching lists and show {{s:\"start\"}}, the {{n:1}}-based {{v:raw_herds}} number, {{s:\"rounds:\"}}, {{v:rounds}}, {{s:\"score:\"}}, {{v:score}}, {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})]. Set {{v:raw_swarms}} = {{fn:min}}({{fn:range}}({{fn:len}}({{v:scores}})), key=lambda {{v:i}}: {{v:scores}}[{{v:i}}]) and show {{s:\"best start:\"}}, {{v:raw_swarms}} + {{n:1}}, {{s:\"best score:\"}}, {{v:scores}}[{{v:raw_swarms}}], {{s:\"best means:\"}}, {{v:raw_fleets}}[{{v:raw_swarms}}][{{n:1}}]. End with: what you built: reusable helpers for {{fn:distance}}, assignment, moving {{v:centres}}, running to a {{v:raw_packs}} and scoring a grouping by {{v:raw_squads}} squared {{fn:distance}}. Show exactly:\n{{out:start 1 rounds: 2 score: 83.92 sizes: [5, 5]\\nstart 2 rounds: 3 score: 83.92 sizes: [5, 5]\\nstart 3 rounds: 4 score: 83.92 sizes: [5, 5]\\nbest start: 1 best score: 83.92 best means: [(3.2, 2.0), (8.4, 9.6)]\\nwhat you built: reusable helpers for distance, assignment, moving centres, running to a stop and scoring a grouping by total squared distance.}}",
    "expected": "start 1 rounds: 2 score: 83.92 sizes: [5, 5]\nstart 2 rounds: 3 score: 83.92 sizes: [5, 5]\nstart 3 rounds: 4 score: 83.92 sizes: [5, 5]\nbest start: 1 best score: 83.92 best means: [(3.2, 2.0), (8.4, 9.6)]\nwhat you built: reusable helpers for distance, assignment, moving centres, running to a stop and scoring a grouping by total squared distance.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def distance\(raw_crews, raw_teams\):)(?=[^]*def assign_all\(points, centres\):)(?=[^]*def move_centres\(points, raw_bands, raw_flocks\):)(?=[^]*def run_to_stop\(points, centres\):)(?=[^]*def squared_score\(points, raw_bands, centres\):)(?=[^]*scores\.append\(score\))(?=[^]*raw_swarms = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*print\("best start:", raw_swarms \+ 1, "best score:", scores\[raw_swarms\], "best means:", raw_fleets\[raw_swarms\]\[1\]\))(?=[^]*print\("what you built: reusable helpers for distance, assignment, moving centres, running to a stop and scoring a grouping by total squared distance\."\))/,
      "message": "Use the five clustering helpers on ten fresh two-number points, compare three fixed starts by squared score and print the best raw_herds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project rows and starts",
    "ref": {
      "title": "twelve rows and three starts",
      "text": "The small project uses 12 hard-coded pairs and the same three fixed starts. Print the row count, the first and last pairs and the list of starts.",
      "code": "points = [(1, 2), (2, 3), (3, 1)]\nprint(len(points), points[0], points[-1])",
      "line": "The small project uses 12 hard-coded pairs and the same three fixed starts"
    },
    "lesson": {
      "lead": "The project starts with 12 fixed two-number rows. Print how many rows there are, the first row, the last row, the number of starts and each start. Store the three starts in a list of pairs of centres.",
      "steps": [
        "Store the 12 fixed points and the three fixed starts.",
        "Print the row count, the first point and the last point.",
        "Print the start count and each start with its 1-based number."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nprint(\"rows:\", len(points))\nprint(\"first:\", points[0])\nprint(\"last:\", points[-1])\nprint(\"starts:\", len(starts))\nfor top_tangles in range(len(starts)):\n    print(\"start\", top_tangles + 1, \":\", starts[top_tangles])",
      "tip": "The project has 12 rows. The first point is (1, 2) and the last is (9, 4). There are three starts: [(1, 1), (10, 10)], [(4, 4), (6, 6)] and [(2, 9), (9, 2)]. Later lessons run the loop from all three.",
      "output": "rows: 12\nfirst: (1, 2)\nlast: (9, 4)\nstarts: 3\nstart 1 : [(1, 1), (10, 10)]\nstart 2 : [(4, 4), (6, 6)]\nstart 3 : [(2, 9), (9, 2)]\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Save them as {{v:points}}. Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Show {{s:\"rows:\"}}, {{fn:len}}({{v:points}}); {{s:\"first:\"}}, {{v:points}}[{{n:0}}]; {{s:\"last:\"}}, {{v:points}}[{{n:-1}}]; {{s:\"starts:\"}}, {{fn:len}}({{v:starts}}); and {{s:\"start 1 :\"}}, {{v:starts}}[{{n:0}}]. Show exactly:\n{{out:rows: 12\\nfirst: (1, 2)\\nlast: (10, 4)\\nstarts: 3\\nstart 1 : [(1, 1), (10, 10)]}}",
    "expected": "rows: 12\nfirst: (1, 2)\nlast: (10, 4)\nstarts: 3\nstart 1 : [(1, 1), (10, 10)]",
    "hint": "Store points as a list of tuples and starts as a list of two-centre lists. Print points[0], points[-1], len(starts) and starts[0].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*points = \[)(?=[^]*starts = \[)(?=[^]*print\("rows:", len\(points\)\))(?=[^]*print\("first:", points\[0\]\))(?=[^]*print\("last:", points\[-1\]\))(?=[^]*print\("starts:", len\(starts\)\))(?=[^]*print\("start 1 :", starts\[0\]\))/,
      "message": "Print the 12 project task rows, the first and last pair and the three fixed starts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project first start",
    "ref": {
      "title": "run the first start",
      "text": "Run the helper loop from the first fixed start on the 12 project rows. Print the rounds, the groups, the moved centres and the squared score.",
      "code": "print(\"run first start\")",
      "line": "Run the helper loop from the first fixed start on the 12 project rows"
    },
    "lesson": {
      "lead": "Put the helpers together and run only the first start on the 12-row project. Print the round count, the final groups, the final centres and the squared score. Keep the result ready for the comparison step.",
      "steps": [
        "Define distance, assign_all, move_centres, run_to_stop and squared_score.",
        "Run run_to_stop(points, starts[0]) on the 12 points.",
        "Print rounds, groups, centres and score for the first start."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(top_clumps, top_lumps):\n    return abs(top_clumps[0] - top_lumps[0]) + abs(top_clumps[1] - top_lumps[1])\ndef assign_all(points, centres):\n    groups = []\n    for top_clumps in points:\n        best = 0\n        best_d = distance(top_clumps, centres[0])\n        for top_piles in range(1, len(centres)):\n            top_heaps = distance(top_clumps, centres[top_piles])\n            if top_heaps < best_d:\n                best_d = top_heaps\n                best = top_piles\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, top_bunches):\n    centres = []\n    for top_bundles in range(top_bunches):\n        in_group = [points[top_patches] for top_patches in range(len(points)) if groups[top_patches] == top_bundles]\n        mx = round(sum(top_clumps[0] for top_clumps in in_group) / len(in_group), 2)\n        my = round(sum(top_clumps[1] for top_clumps in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    top_plots = 0.0\n    for top_clumps, top_zones in zip(points, groups):\n        top_plots = top_plots + distance(top_clumps, centres[top_zones]) ** 2\n    return round(top_plots, 2)\ngroups, centres, rounds = run_to_stop(points, starts[0])\nscore = squared_score(points, groups, centres)\nprint(\"rounds:\", rounds)\nprint(\"groups:\", groups)\nprint(\"centres:\", centres)\nprint(\"score:\", score)",
      "tip": "From the first start the loop takes 2 rounds, stops with groups [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1], centres [(3.4, 2.4), (7.71, 8.14)] and score 123.38. This is one start result, not yet the best of three.",
      "output": "rounds: 2\ngroups: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1]\ncentres: [(3.4, 2.4), (7.71, 8.14)]\nscore: 123.38\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define {{fn:distance}}, {{fn:assign_all}}, {{fn:move_centres}}, {{fn:run_to_stop}} and {{fn:squared_score}}. Run {{v:raw_panels}}, {{v:centres}}, {{v:rounds}} = {{fn:run_to_stop}}({{v:points}}, {{v:starts}}[{{n:0}}]) and {{v:score}} = {{fn:squared_score}}({{v:points}}, {{v:raw_panels}}, {{v:centres}}). Show {{s:\"rounds:\"}}, {{v:rounds}}; {{s:\"groups:\"}}, {{v:raw_panels}}; {{s:\"centres:\"}}, {{v:centres}}; and {{s:\"score:\"}}, {{v:score}}. Show exactly:\n{{out:rounds: 2\\ngroups: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1]\\ncentres: [(1.75, 2.0), (7.62, 7.5)]\\nscore: 159.75}}",
    "expected": "rounds: 2\ngroups: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1]\ncentres: [(1.75, 2.0), (7.62, 7.5)]\nscore: 159.75",
    "hint": "Define all five helpers before the call. starts[0] is the first two-centre start from the starts list.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*points = \[)(?=[^]*def run_to_stop\(points, centres\):)(?=[^]*def squared_score\(points, raw_panels, centres\):)(?=[^]*raw_panels, centres, rounds = run_to_stop\(points, starts\[0\]\))(?=[^]*score = squared_score\(points, raw_panels, centres\))(?=[^]*print\("rounds:", rounds\))(?=[^]*print\("groups:", raw_panels\))(?=[^]*print\("centres:", centres\))(?=[^]*print\("score:", score\))/,
      "message": "Run the clustering loop from the first fixed start on the 12 task rows and print the result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project three starts",
    "ref": {
      "title": "score all three starts",
      "text": "Run the loop from all three starts on the same 12 rows. Print one line per start with the round count, score and group sizes.",
      "code": "scores = [123.38, 135.11, 132.84]\nprint(min(scores), max(scores))",
      "line": "Run the loop from all three starts on the same 12 rows"
    },
    "lesson": {
      "lead": "Run the loop for every start in the project list. Store each result and each score in matching order, print a line per start and then keep the index of the smallest score. Print the best start number and its score.",
      "steps": [
        "Define the helpers and run all three starts.",
        "Print start, rounds, score and sizes for each start.",
        "Pick best with min(range(len(scores)), key=lambda i: scores[i]) and print best start and best score."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(top_areas, top_regions):\n    return abs(top_areas[0] - top_regions[0]) + abs(top_areas[1] - top_regions[1])\ndef assign_all(points, centres):\n    groups = []\n    for top_areas in points:\n        best = 0\n        best_d = distance(top_areas, centres[0])\n        for top_districts in range(1, len(centres)):\n            top_wards = distance(top_areas, centres[top_districts])\n            if top_wards < best_d:\n                best_d = top_wards\n                best = top_districts\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_crews):\n    centres = []\n    for group in range(side_crews):\n        in_group = [points[i] for i in range(len(points)) if groups[i] == group]\n        mx = round(sum(top_areas[0] for top_areas in in_group) / len(in_group), 2)\n        my = round(sum(top_areas[1] for top_areas in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    side_teams = 0.0\n    for top_areas, side_bands in zip(points, groups):\n        side_teams = side_teams + distance(top_areas, centres[side_bands]) ** 2\n    return round(side_teams, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nside_flocks = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    side_flocks.append((groups, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = side_flocks[best]\nfor i in range(len(starts)):\n    groups, centres, rounds, score = side_flocks[i]\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nprint(\"best start:\", best + 1, \"best score:\", scores[best])",
      "tip": "The three scores on the 12 demo rows are 123.38, 135.11 and 132.84. Start 1 has the lowest score, so best start prints 1 and best score prints 123.38. The middle start gives wider groups and a higher score.",
      "output": "start 1 rounds: 2 score: 123.38 sizes: [5, 7]\nstart 2 rounds: 2 score: 135.11 sizes: [7, 5]\nstart 3 rounds: 3 score: 132.84 sizes: [6, 6]\nbest start: 1 best score: 123.38\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the five helpers, then run every {{v:raw_juries}} and store {{v:raw_councils}} and {{v:scores}} in matching {{v:order}}. Show {{s:\"start\"}}, {{v:i}} + {{n:1}}, {{s:\"rounds:\"}}, {{v:rounds}}, {{s:\"score:\"}}, {{v:score}}, {{s:\"sizes:\"}}, [{{fn:groups.count}}({{n:0}}), {{fn:groups.count}}({{n:1}})] for each {{v:raw_juries}}. Set {{v:raw_crowds}} = {{fn:min}}({{fn:range}}({{fn:len}}({{v:scores}})), key=lambda {{v:i}}: {{v:scores}}[{{v:i}}]) and show {{s:\"best start:\"}}, {{v:raw_crowds}} + {{n:1}}, {{s:\"best score:\"}}, {{v:scores}}[{{v:raw_crowds}}]. Show exactly:\n{{out:start 1 rounds: 2 score: 159.75 sizes: [4, 8]\\nstart 2 rounds: 4 score: 178.37 sizes: [6, 6]\\nstart 3 rounds: 4 score: 157.65 sizes: [6, 6]\\nbest start: 3 best score: 157.65}}",
    "expected": "start 1 rounds: 2 score: 159.75 sizes: [4, 8]\nstart 2 rounds: 4 score: 178.37 sizes: [6, 6]\nstart 3 rounds: 4 score: 157.65 sizes: [6, 6]\nbest start: 3 best score: 157.65",
    "hint": "Keep one loop to run and store all starts, then a second loop to print them. min(range(len(scores)), key=lambda i: scores[i]) returns the index of the smallest score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*starts = \[)(?=[^]*raw_councils = \[\])(?=[^]*scores = \[\])(?=[^]*for raw_juries in starts:)(?=[^]*scores\.append\(score\))(?=[^]*raw_crowds = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*print\("start", i \+ 1, "rounds:", rounds, "score:", score, "sizes:", \[groups\.count\(0\), groups\.count\(1\)\]\))(?=[^]*print\("best start:", raw_crowds \+ 1, "best score:", scores\[raw_crowds\]\))/,
      "message": "Run all three fixed starts on the 12 task rows, print each result and print the best raw_juries and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project best groups",
    "ref": {
      "title": "keep the best grouping",
      "text": "Take the best start result from the three starts. Print its start number, score, group sizes and mean pair for each group.",
      "code": "print(\"best start\", 1, \"sizes\", [5, 7])",
      "line": "Take the best start result from the three starts"
    },
    "lesson": {
      "lead": "Unpack the best result and describe its groups. Print the best start number, best score, the size of each group and the mean pair of each group. Add a short caution line so the numbers are not read as real labels.",
      "steps": [
        "Run all three starts and keep best, best_groups, best_centres and best_score.",
        "Print the best start, best score, best sizes and best means.",
        "Print a caution that group numbers are only names, not real labels."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(side_herds, side_packs):\n    return abs(side_herds[0] - side_packs[0]) + abs(side_herds[1] - side_packs[1])\ndef assign_all(points, centres):\n    groups = []\n    for side_herds in points:\n        best = 0\n        best_d = distance(side_herds, centres[0])\n        for side_swarms in range(1, len(centres)):\n            side_hives = distance(side_herds, centres[side_swarms])\n            if side_hives < best_d:\n                best_d = side_hives\n                best = side_swarms\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_fleets):\n    centres = []\n    for group in range(side_fleets):\n        in_group = [points[side_squads] for side_squads in range(len(points)) if groups[side_squads] == group]\n        mx = round(sum(side_herds[0] for side_herds in in_group) / len(in_group), 2)\n        my = round(sum(side_herds[1] for side_herds in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    side_panels = 0.0\n    for side_herds, side_juries in zip(points, groups):\n        side_panels = side_panels + distance(side_herds, centres[side_juries]) ** 2\n    return round(side_panels, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nside_councils = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    side_councils.append((groups, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda side_squads: scores[side_squads])\nbest_groups, best_centres, best_rounds, best_score = side_councils[best]\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")",
      "tip": "On the demo rows start 1 wins with score 123.38 and sizes [5, 7]. The means are [(3.4, 2.4), (7.71, 8.14)]. Group 0 is the smaller left group and group 1 is the right group, but those numbers are only names and could be swapped.",
      "output": "best start: 1 best score: 123.38\nsizes: [5, 7]\nmeans: [(3.4, 2.4), (7.71, 8.14)]\ncaution: group numbers are only names, not real labels.\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the helpers and keep the {{v:raw_rings}} result from all three {{v:starts}}. Show {{s:\"best start:\"}}, {{v:raw_rings}} + {{n:1}}, {{s:\"best score:\"}}, {{v:best_score}}; {{s:\"sizes:\"}}, [{{fn:best_groups.count}}({{n:0}}), {{fn:best_groups.count}}({{n:1}})]; {{s:\"means:\"}}, {{v:best_centres}}; and {{s:\"caution: group numbers are only names, not real labels.\"}}. Show exactly:\n{{out:best start: 3 best score: 157.65\\nsizes: [6, 6]\\nmeans: [(2.33, 4.17), (9.0, 7.17)]\\ncaution: group numbers are only names, not real labels.}}",
    "expected": "best start: 3 best score: 157.65\nsizes: [6, 6]\nmeans: [(2.33, 4.17), (9.0, 7.17)]\ncaution: group numbers are only names, not real labels.",
    "hint": "After choosing raw_rings, unpack best_groups, best_centres, best_rounds, best_score = results[raw_rings]. The sizes come from best_groups.count(0) and best_groups.count(1).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_groups, best_centres, best_rounds, best_score = results\[raw_rings\])(?=[^]*print\("best start:", raw_rings \+ 1, "best score:", best_score\))(?=[^]*print\("sizes:", \[best_groups\.count\(0\), best_groups\.count\(1\)\]\))(?=[^]*print\("means:", best_centres\))(?=[^]*print\("caution: group numbers are only names, not real labels\."\))/,
      "message": "Keep the best start on the 12 task rows and print its sizes, means and a caution about group names.",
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
      "text": "Print the first 3 project rows from the best grouping in an aligned table. The columns are point, group and distance to the point's own centre.",
      "code": "print(\"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10))",
      "line": "Print the first 3 project rows from the best grouping in an aligned table"
    },
    "lesson": {
      "lead": "From the best grouping, compute each point's distance to the centre of its own group. Print the aligned header and the first 3 rows using the same widths. The point column uses ljust and the other two use rjust.",
      "steps": [
        "Run all starts and keep the best groups and best centres.",
        "Build header with point ljust 12, group rjust 6 and distance rjust 10.",
        "For range(3), compute the rounded distance to best_centres[group] and print the aligned row."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(side_circles, side_rings):\n    return abs(side_circles[0] - side_rings[0]) + abs(side_circles[1] - side_rings[1])\ndef assign_all(points, centres):\n    groups = []\n    for side_circles in points:\n        best = 0\n        best_d = distance(side_circles, centres[0])\n        for side_loops in range(1, len(centres)):\n            side_knots = distance(side_circles, centres[side_loops])\n            if side_knots < best_d:\n                best_d = side_knots\n                best = side_loops\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_tangles):\n    centres = []\n    for group in range(side_tangles):\n        in_group = [points[i] for i in range(len(points)) if groups[i] == group]\n        mx = round(sum(side_circles[0] for side_circles in in_group) / len(in_group), 2)\n        my = round(sum(side_circles[1] for side_circles in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    side_clumps = 0.0\n    for side_circles, side_lumps in zip(points, groups):\n        side_clumps = side_clumps + distance(side_circles, centres[side_lumps]) ** 2\n    return round(side_clumps, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nside_piles = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    side_piles.append((groups, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = side_piles[best]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    group = best_groups[i]\n    side_knots = round(distance(points[i], best_centres[group]), 2)\n    print(str(points[i]).ljust(12) + str(group).rjust(6) + str(side_knots).rjust(10))",
      "tip": "The header uses the columns point, group and distance. The first three points are (1, 2), (2, 3) and (3, 1), all in group 0, with distances 2.8, 2.0 and 1.8. Every row uses the same widths as the header.",
      "output": "point        group  distance\n(1, 2)           0       2.8\n(2, 3)           0       2.0\n(3, 1)           0       1.8\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the helpers and keep the {{v:raw_loops}} grouping. Create {{v:header}} = {{s:\"point\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"group\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"distance\"}}.{{fn:rjust}}({{n:10}}) and show it. For {{v:i}} over this range: {{fn:range}}({{n:3}}), set {{v:raw_knots}} = {{v:best_groups}}[{{v:i}}], compute {{v:raw_tangles}} = {{fn:round}}({{fn:distance}}({{v:points}}[{{v:i}}], {{v:best_centres}}[{{v:raw_knots}}]), {{n:2}}) and show: {{fn:str}}({{v:points}}[{{v:i}}]).{{fn:ljust}}({{n:12}}) + {{fn:str}}({{v:raw_knots}}).{{fn:rjust}}({{n:6}}) + {{fn:str}}({{v:raw_tangles}}).{{fn:rjust}}({{n:10}}). Show exactly:\n{{out:point group distance\\n(1, 2) 0 3.5\\n(2, 1) 0 3.5\\n(2, 2) 0 2.5}}",
    "expected": "point group distance\n(1, 2) 0 3.5\n(2, 1) 0 3.5\n(2, 2) 0 2.5",
    "hint": "Use the best groups and raw_loops centres from the best start. Compute the distance to best_centres[raw_knots], round it to two places and turn each value into text before applying the width.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*header = "point"\.ljust\(12\) \+ "group"\.rjust\(6\) \+ "distance"\.rjust\(10\))(?=[^]*print\(header\))(?=[^]*for i in range\(3\):)(?=[^]*raw_knots = best_groups\[i\])(?=[^]*raw_tangles = round\(distance\(points\[i\], best_centres\[raw_knots\]\), 2\))(?=[^]*print\(str\(points\[i\]\)\.ljust\(12\) \+ str\(raw_knots\)\.rjust\(6\) \+ str\(raw_tangles\)\.rjust\(10\)\))/,
      "message": "Print an aligned header and the first three rows of the best grouping on the 12 task points.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "nine rows with a best tie check",
    "intro": "Run three fresh starts on nine pairs, keep the best start and count the points that tie between its centres.",
    "task": "Use {{v:points}} = [(10, 10), (1, 2), (3, 1), (4, 6), (10, 3), (8, 2), (5, 6), (6, 8), (2, 2)] and {{v:starts}} = [[(1, 1), (10, 10)], [(2, 2), (8, 8)], [(1, 8), (9, 2)]]. Build distance(p, c), assign_all(points, centres), move_centres(points, groups, k), run_to_stop(points, centres) and squared_score(points, groups, centres): absolute-gap distance, strict less-than assign, rounded mean centres and a while {{v:True}} loop that stops when groups repeat. Print rows, then each start's number, rounds, score and sizes. Print best start, best score, best sizes and best means, and count tie points between the two best centres. Show the {{s:\"point\"}} {{s:\"group\"}} {{s:\"distance\"}} header and the first {{n:3}} rows with their best-centre distance. Output: {{out:rows: 9\\nstart 1 rounds: 2 score: 148.14 sizes: [6, 3]\\nstart 2 rounds: 2 score: 146.86 sizes: [5, 4]\\nstart 3 rounds: 3 score: 163.36 sizes: [6, 3]\\nbest start: 2 best score: 146.86\\nbest sizes: [5, 4]\\nbest means: [(3.6, 2.6), (7.75, 6.75)]\\ntie points under best: 1\\npoint group distance\\n(10, 10) 1 5.5\\n(1, 2) 0 3.2\\n(3, 1) 0 2.2}}.",
    "expected": "rows: 9\nstart 1 rounds: 2 score: 148.14 sizes: [6, 3]\nstart 2 rounds: 2 score: 146.86 sizes: [5, 4]\nstart 3 rounds: 3 score: 163.36 sizes: [6, 3]\nbest start: 2 best score: 146.86\nbest sizes: [5, 4]\nbest means: [(3.6, 2.6), (7.75, 6.75)]\ntie points under best: 1\npoint group distance\n(10, 10) 1 5.5\n(1, 2) 0 3.2\n(3, 1) 0 2.2",
    "require": {
      "re": /(?=[\s\S]*def distance\s*\(\s*p\s*,\s*c\s*\):)(?=[\s\S]*def assign_all\s*\(\s*points\s*,\s*centres\s*\):)(?=[\s\S]*def move_centres\s*\(\s*points\s*,\s*groups\s*,\s*k\s*\):)(?=[\s\S]*def run_to_stop\s*\(\s*points\s*,\s*centres\s*\):)(?=[\s\S]*def squared_score\s*\(\s*points\s*,\s*groups\s*,\s*centres\s*\):)(?=[\s\S]*for i, start in enumerate\s*\(\s*starts\s*\):)/,
      "message": "Build the five helpers, run all three starts with enumerate, keep the best start and print the tie count and aligned rows."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "check the best start",
    "ref": {
      "title": "sanity checks on result",
      "text": "A short check catches careless errors.",
      "code": "print(len([0, 0, 1, 1]) == 4, 2 + 2 == 4)",
      "line": "A short check catches careless errors"
    },
    "lesson": {
      "lead": "Run three sanity checks after keeping the best start. Check that every point got a group, that the sizes add up to the row count and that the best score is the smallest score. Print the checks and the best round count.",
      "steps": [
        "Run all three starts on the 12 project rows and keep the best result.",
        "Compute sizes from best_groups and check the row count, size sum and lowest score.",
        "Print the assigned check, sizes add up check, best is lowest check and rounds."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(side_bunches, side_bundles):\n    return abs(side_bunches[0] - side_bundles[0]) + abs(side_bunches[1] - side_bundles[1])\ndef assign_all(points, centres):\n    groups = []\n    for side_bunches in points:\n        best = 0\n        best_d = distance(side_bunches, centres[0])\n        for side_patches in range(1, len(centres)):\n            side_plots = distance(side_bunches, centres[side_patches])\n            if side_plots < best_d:\n                best_d = side_plots\n                best = side_patches\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_zones):\n    centres = []\n    for group in range(side_zones):\n        in_group = [points[side_areas] for side_areas in range(len(points)) if groups[side_areas] == group]\n        mx = round(sum(side_bunches[0] for side_bunches in in_group) / len(in_group), 2)\n        my = round(sum(side_bunches[1] for side_bunches in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    side_regions = 0.0\n    for side_bunches, side_districts in zip(points, groups):\n        side_regions = side_regions + distance(side_bunches, centres[side_districts]) ** 2\n    return round(side_regions, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nside_wards = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    side_wards.append((groups, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda side_areas: scores[side_areas])\nbest_groups, best_centres, best_rounds, best_score = side_wards[best]\nsizes = [best_groups.count(0), best_groups.count(1)]\nprint(\"assigned:\", len(best_groups) == len(points))\nprint(\"sizes add up:\", sum(sizes) == len(points))\nprint(\"best is lowest:\", best_score <= min(scores))\nprint(\"rounds:\", best_rounds)",
      "tip": "Every check prints True and the best round count is 2. The sizes add to 5 + 7 = 12. The check does not prove the groups are meaningful, only that the bookkeeping is correct.",
      "output": "assigned: True\nsizes add up: True\nbest is lowest: True\nrounds: 2\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the five helpers, run all three {{v:starts}} and keep the {{v:raw_clumps}} {{v:raw_lumps}}. Set {{v:raw_piles}} = [{{fn:best_groups.count}}({{n:0}}), {{fn:best_groups.count}}({{n:1}})] and show {{s:\"assigned:\"}}, {{fn:len}}({{v:best_groups}}) == {{fn:len}}({{v:points}}); {{s:\"sizes add up:\"}}, {{fn:sum}}({{v:raw_piles}}) == {{fn:len}}({{v:points}}); {{s:\"best is lowest:\"}}, {{v:best_score}} <= {{fn:min}}({{v:scores}}); and {{s:\"rounds:\"}}, {{v:best_rounds}}. Show exactly:\n{{out:assigned: true\\nsizes add up: true\\nbest is lowest: true\\nrounds: 4}}",
    "expected": "assigned: true\nsizes add up: true\nbest is lowest: true\nrounds: 4",
    "hint": "The scores list has one score per start. sum(raw_piles) adds both group counts. len(best_groups) counts the points that received a group.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*results = \[\])(?=[^]*scores = \[\])(?=[^]*for start in starts:)(?=[^]*scores\.append\(score\))(?=[^]*raw_clumps = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*best_groups, best_centres, best_rounds, best_score = results\[raw_clumps\])(?=[^]*raw_piles = \[best_groups\.count\(0\), best_groups\.count\(1\)\])(?=[^]*print\("assigned:", len\(best_groups\) == len\(points\)\))(?=[^]*print\("sizes add up:", sum\(raw_piles\) == len\(points\)\))(?=[^]*print\("best is lowest:", best_score <= min\(scores\)\))(?=[^]*print\("rounds:", best_rounds\))/,
      "message": "Run three sanity checks on the best grouping of the 12 task rows: every point assigned, raw_piles add up and raw_clumps score is lowest.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "short project report",
    "ref": {
      "title": "one-line project report",
      "text": "A short report gives the facts in one line: row count, number of starts, best start, best score, group sizes and group means.",
      "code": "print(\"report:\", \"rows\", 12, \"starts\", 3, \"best\", 1, \"score\", 123.38)",
      "line": "A short report gives the facts in one line: row count, number of starts, best start, best…"
    },
    "lesson": {
      "lead": "Print one short report line for the 12-row project. Include the rows, starts, best start, best score, best sizes and best means. Build the string from the computed values rather than typing the numbers by hand.",
      "steps": [
        "Run all three starts on the 12 rows and keep the best result.",
        "Set sizes = [best_groups.count(0), best_groups.count(1)].",
        "Print one report line with rows, starts, best, score, sizes and means."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(spare_teams, spare_bands):\n    return abs(spare_teams[0] - spare_bands[0]) + abs(spare_teams[1] - spare_bands[1])\ndef assign_all(points, centres):\n    groups = []\n    for spare_teams in points:\n        best = 0\n        best_d = distance(spare_teams, centres[0])\n        for spare_flocks in range(1, len(centres)):\n            spare_herds = distance(spare_teams, centres[spare_flocks])\n            if spare_herds < best_d:\n                best_d = spare_herds\n                best = spare_flocks\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, spare_packs):\n    centres = []\n    for group in range(spare_packs):\n        in_group = [points[spare_swarms] for spare_swarms in range(len(points)) if groups[spare_swarms] == group]\n        mx = round(sum(spare_teams[0] for spare_teams in in_group) / len(in_group), 2)\n        my = round(sum(spare_teams[1] for spare_teams in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    spare_hives = 0.0\n    for spare_teams, spare_fleets in zip(points, groups):\n        spare_hives = spare_hives + distance(spare_teams, centres[spare_fleets]) ** 2\n    return round(spare_hives, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nspare_squads = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    spare_squads.append((groups, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda spare_swarms: scores[spare_swarms])\nbest_groups, best_centres, best_rounds, best_score = spare_squads[best]\nsizes = [best_groups.count(0), best_groups.count(1)]\nprint(\"report:\", \"rows\", len(points), \"starts\", len(starts), \"best\", best + 1, \"score\", best_score, \"sizes\", sizes, \"means\", best_centres)",
      "tip": "The report line reads rows 12, starts 3, best 1, score 123.38, sizes [5, 7] and means [(3.4, 2.4), (7.71, 8.14)] on the demo rows. A reader can see how many rows and starts were used, which start won and how the groups look.",
      "output": "report: rows 12 starts 3 best 1 score 123.38 sizes [5, 7] means [(3.4, 2.4), (7.71, 8.14)]\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the helpers, run all {{v:starts}} and keep the {{v:raw_heaps}}. Set {{v:raw_bunches}} = [{{fn:best_groups.count}}({{n:0}}), {{fn:best_groups.count}}({{n:1}})] and show {{s:\"report:\"}}, {{s:\"rows\"}}, {{fn:len}}({{v:points}}), {{s:\"starts\"}}, {{fn:len}}({{v:starts}}), {{s:\"best\"}}, {{v:raw_heaps}} + {{n:1}}, {{s:\"score\"}}, {{v:best_score}}, {{s:\"sizes\"}}, {{v:raw_bunches}}, {{s:\"means\"}}, {{v:best_centres}}. Show exactly:\n{{out:report: rows 12 starts 3 best 3 score 157.65 sizes [6, 6] means [(2.33, 4.17), (9.0, 7.17)]}}",
    "expected": "report: rows 12 starts 3 best 3 score 157.65 sizes [6, 6] means [(2.33, 4.17), (9.0, 7.17)]",
    "hint": "Pass the computed values as separate items to print. Use raw_heaps + 1 for the 1-based start number, len(points) for rows and len(starts) for the number of starts.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scores = \[\])(?=[^]*for start in starts:)(?=[^]*raw_heaps = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*best_groups, best_centres, best_rounds, best_score = results\[raw_heaps\])(?=[^]*raw_bunches = \[best_groups\.count\(0\), best_groups\.count\(1\)\])(?=[^]*print\("report:", "rows", len\(points\), "starts", len\(starts\), "best", raw_heaps \+ 1, "score", best_score, "sizes", raw_bunches, "means", best_centres\))/,
      "message": "Print one short project report line for the 12 task rows with rows, starts, raw_heaps start, score, raw_bunches and means.",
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
      "text": "The full project report adds the plain caution and the first 3 aligned rows to the summary lines.",
      "code": "print(\"rows:\", 12)\nprint(\"best start:\", 1, \"best score:\", 123.38)",
      "line": "The full project report adds the plain caution and the first 3 aligned rows to the summary lines"
    },
    "lesson": {
      "lead": "Print the full report for the 12-row project. Include rows, best start and score, sizes, means, the caution line, aligned header and the first 3 rows with their own-centre distances. Keep the order fixed.",
      "steps": [
        "Run all three starts on the 12 rows, keep the best result and compute sizes.",
        "Print rows, best start and score, sizes, means and the caution line.",
        "Print the aligned header with widths 12, 6 and 10, then the first 3 aligned rows."
      ],
      "code": "points = [\n    (1, 2),\n    (2, 3),\n    (3, 1),\n    (3, 3),\n    (8, 9),\n    (9, 8),\n    (9, 10),\n    (10, 9),\n    (4, 8),\n    (5, 9),\n    (8, 3),\n    (9, 4)\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\ndef distance(spare_juries, spare_councils):\n    return abs(spare_juries[0] - spare_councils[0]) + abs(spare_juries[1] - spare_councils[1])\ndef assign_all(points, centres):\n    spare_crowds = []\n    for spare_juries in points:\n        best = 0\n        best_d = distance(spare_juries, centres[0])\n        for spare_circles in range(1, len(centres)):\n            spare_rings = distance(spare_juries, centres[spare_circles])\n            if spare_rings < best_d:\n                best_d = spare_rings\n                best = spare_circles\n        spare_crowds.append(best)\n    return spare_crowds\ndef move_centres(points, spare_crowds, spare_loops):\n    centres = []\n    for group in range(spare_loops):\n        in_group = [points[spare_knots] for spare_knots in range(len(points)) if spare_crowds[spare_knots] == group]\n        mx = round(sum(spare_juries[0] for spare_juries in in_group) / len(in_group), 2)\n        my = round(sum(spare_juries[1] for spare_juries in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        spare_crowds = assign_all(points, centres)\n        rounds = rounds + 1\n        if spare_crowds == old_groups:\n            break\n        old_groups = spare_crowds\n        centres = move_centres(points, spare_crowds, len(centres))\n    return spare_crowds, centres, rounds\ndef squared_score(points, spare_crowds, centres):\n    spare_tangles = 0.0\n    for spare_juries, spare_clumps in zip(points, spare_crowds):\n        spare_tangles = spare_tangles + distance(spare_juries, centres[spare_clumps]) ** 2\n    return round(spare_tangles, 2)\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)]\n]\nspare_lumps = []\nscores = []\nfor start in starts:\n    spare_crowds, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, spare_crowds, centres)\n    spare_lumps.append((spare_crowds, centres, rounds, score))\n    scores.append(score)\nbest = min(range(len(scores)), key=lambda spare_knots: scores[spare_knots])\nbest_groups, best_centres, best_rounds, best_score = spare_lumps[best]\nsizes = [best_groups.count(0), best_groups.count(1)]\nprint(\"rows:\", len(points))\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"sizes:\", sizes, \"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor spare_knots in range(3):\n    group = best_groups[spare_knots]\n    spare_rings = round(distance(points[spare_knots], best_centres[group]), 2)\n    print(str(points[spare_knots]).ljust(12) + str(group).rjust(6) + str(spare_rings).rjust(10))",
      "tip": "On the demo rows the report shows 12 rows, best start 1, score 123.38, sizes [5, 7] and means [(3.4, 2.4), (7.71, 8.14)]. The first three aligned rows are (1, 2), (2, 3) and (3, 1) in group 0. The caution line stays with the report.",
      "output": "rows: 12\nbest start: 1 best score: 123.38\nsizes: [5, 7] means: [(3.4, 2.4), (7.71, 8.14)]\ncaution: group numbers are only names, not real labels.\npoint        group  distance\n(1, 2)           0       2.8\n(2, 3)           0       2.0\n(3, 1)           0       1.8\n"
    },
    "task": "Start from these {{n:12}} fixed pairs: ({{n:1}}, {{n:2}}); ({{n:2}}, {{n:1}}); ({{n:2}}, {{n:2}}); ({{n:2}}, {{n:3}}); ({{n:8}}, {{n:8}}); ({{n:9}}, {{n:9}}); ({{n:8}}, {{n:10}}); ({{n:10}}, {{n:9}}); ({{n:3}}, {{n:9}}); ({{n:4}}, {{n:8}}); ({{n:9}}, {{n:3}}); ({{n:10}}, {{n:4}}). Use this {{v:starts}} list: {{v:starts}} = [\n    [({{n:1}}, {{n:1}}), ({{n:10}}, {{n:10}})],\n    [({{n:4}}, {{n:4}}), ({{n:6}}, {{n:6}})],\n    [({{n:2}}, {{n:9}}), ({{n:9}}, {{n:2}})]\n]. Define the helpers, run all {{v:starts}} and keep the {{v:raw_bundles}} {{v:raw_patches}}. Show {{s:\"rows:\"}}, {{fn:len}}({{v:points}}); {{s:\"best start:\"}}, {{v:raw_bundles}} + {{n:1}}, {{s:\"best score:\"}}, {{v:best_score}}; {{s:\"sizes:\"}}, {{v:raw_plots}}, {{s:\"means:\"}}, {{v:best_centres}}; and {{s:\"caution: group numbers are only names, not real labels.\"}} Then show the aligned {{v:header}} with widths {{n:12}}, {{n:6}} and {{n:10}} and the first {{n:3}} rows with rounded own-{{v:centre}} {{v:distances}}. Show exactly:\n{{out:rows: 12\\nbest start: 3 best score: 157.65\\nsizes: [6, 6] means: [(2.33, 4.17), (9.0, 7.17)]\\ncaution: group numbers are only names, not real labels.\\npoint group distance\\n(1, 2) 0 3.5\\n(2, 1) 0 3.5\\n(2, 2) 0 2.5}}",
    "expected": "rows: 12\nbest start: 3 best score: 157.65\nsizes: [6, 6] means: [(2.33, 4.17), (9.0, 7.17)]\ncaution: group numbers are only names, not real labels.\npoint group distance\n(1, 2) 0 3.5\n(2, 1) 0 3.5\n(2, 2) 0 2.5",
    "hint": "Build raw_plots once and reuse it. In the table loop read group = best_groups[i], compute the distance to best_centres[group] and round before printing with ljust and rjust.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*results = \[\])(?=[^]*scores = \[\])(?=[^]*for start in starts:)(?=[^]*raw_bundles = min\(range\(len\(scores\)\), key=lambda i: scores\[i\]\))(?=[^]*best_groups, best_centres, best_rounds, best_score = results\[raw_bundles\])(?=[^]*raw_plots = \[best_groups\.count\(0\), best_groups\.count\(1\)\])(?=[^]*print\("rows:", len\(points\)\))(?=[^]*print\("best start:", raw_bundles \+ 1, "best score:", best_score\))(?=[^]*print\("sizes:", raw_plots, "means:", best_centres\))(?=[^]*print\("caution: group numbers are only names, not real labels\."\))(?=[^]*header = "point"\.ljust\(12\) \+ "group"\.rjust\(6\) \+ "distance"\.rjust\(10\))(?=[^]*for i in range\(3\):)/,
      "message": "Print the full small project report for the 12 task rows with raw_bundles start, score, raw_plots, means, caution, aligned header and three rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "twelve rows, best start and label check",
    "intro": "Run the whole groups project on twelve fresh pairs, then check that swapping the group numbers keeps the same score.",
    "steps": [
      "Store the 12 fixed pairs and the three fixed starts.",
      "Write distance, assign_all, move_centres, run_to_stop and squared_score.",
      "Run all three starts, store results and scores in fixed order and print the start lines.",
      "Keep the best start with min(sorted(scores), key=...), then print its score, sizes and means.",
      "Print the caution line, the aligned header with widths 12, 6 and 10 and the first 3 rows with rounded own-centre distances.",
      "End with the closing sentence."
    ],
    "task": "Use {{v:points}} = [(7, 9), (4, 1), (4, 3), (2, 7), (8, 6), (7, 3), (6, 5), (2, 4), (7, 8), (1, 6), (10, 3), (3, 4)] and {{v:starts}} = [[(1, 1), (10, 10)], [(3, 3), (8, 8)], [(2, 9), (9, 2)]]. Build the five project helpers as in the lessons and run every start. Print rows, then each start's number, rounds, score and sizes. Print best start, best score, best sizes and best means. Swap the group numbers and centres, recompute the score, print {{s:\"swap check:\"}} with whether it matches the best score, then print {{s:\"cluster numbers are names only: the groups stay the same\"}}. Show the aligned header for point, cluster and gap and the first {{n:3}} rows with their gap to the best centre. Exact output: {{out:rows: 12\\nstart 1 rounds: 2 score: 138.45 sizes: [8, 4]\\nstart 2 rounds: 2 score: 150.63 sizes: [9, 3]\\nstart 3 rounds: 2 score: 171.48 sizes: [6, 6]\\nbest start: 1 best score: 138.45\\nbest sizes: [8, 4]\\nbest means: [(3.62, 4.12), (8.0, 6.5)]\\nswap check: true\\ncluster numbers are names only: the groups stay the same\\npoint cluster gap\\n(7, 9) 1 3.5\\n(4, 1) 0 3.5\\n(4, 3) 0 1.5}}.",
    "expected": "rows: 12\nstart 1 rounds: 2 score: 138.45 sizes: [8, 4]\nstart 2 rounds: 2 score: 150.63 sizes: [9, 3]\nstart 3 rounds: 2 score: 171.48 sizes: [6, 6]\nbest start: 1 best score: 138.45\nbest sizes: [8, 4]\nbest means: [(3.62, 4.12), (8.0, 6.5)]\nswap check: true\ncluster numbers are names only: the groups stay the same\npoint cluster gap\n(7, 9) 1 3.5\n(4, 1) 0 3.5\n(4, 3) 0 1.5",
    "require": {
      "re": /(?=[\s\S]*def distance\s*\(\s*p\s*,\s*c\s*\):)(?=[\s\S]*def run_to_stop\s*\(\s*points\s*,\s*centres\s*\):)(?=[\s\S]*def squared_score\s*\(\s*points\s*,\s*groups\s*,\s*centres\s*\):)(?=[\s\S]*==\s*best_score)/,
      "message": "Build the helpers, run the three starts, keep the best, swap the group numbers and check the score."
    }
  }
];
