// Ensemble: many guesses, one answer. Three simple rules with different
// mistakes, a table of their answers, a fixed tie rule for a label vote, a
// weighted average for numbers, a weight check, a shared-mistake case,
// a disagreement count, held-out scores and an honest short report.
// 33 lessons, six challenges and the exit last. All rows are fixed.

export const ENSEMBLE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "three rules together",
    "ref": {
      "title": "many simple rules",
      "text": "One simple rule can be wrong in one direction. A second rule can be wrong in another direction.",
      "code": "a = 1\nmy_fleet = 0\nmy_squad = 1\nvote = 1 if a + my_fleet + my_squad >= 2 else 0\nprint(\"vote:\", vote)",
      "line": "One simple rule can be wrong in one direction"
    },
    "lesson": {
      "lead": "The job is to see why three simple rules can be better together than any one alone. Each rule uses one threshold. Each rule is wrong on different rows. A majority vote combines their answers on the same rows.",
      "steps": [
        "Store the five hard-coded rows with x, y, z and a true label.",
        "Write three rules: x >= 3, y >= 4 and z >= 2, each returning 1 or 0.",
        "Count the correct answers for each single rule, then count the correct answers for the majority vote."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(my_swarm):\n    return 1 if my_swarm[\"x\"] >= 3 else 0\ndef m2(my_swarm):\n    return 1 if my_swarm[\"y\"] >= 4 else 0\ndef m3(my_swarm):\n    return 1 if my_swarm[\"z\"] >= 2 else 0\ncorrect = [0, 0, 0]\nfor my_swarm in rows:\n    answers = [m1(my_swarm), m2(my_swarm), m3(my_swarm)]\n    for my_hive in range(3):\n        if answers[my_hive] == my_swarm[\"label\"]:\n            correct[my_hive] = correct[my_hive] + 1\nvote_right = 0\nfor my_swarm in rows:\n    answers = [m1(my_swarm), m2(my_swarm), m3(my_swarm)]\n    voted = 1 if sum(answers) >= 2 else 0\n    if voted == my_swarm[\"label\"]:\n        vote_right = vote_right + 1\nprint(\"single correct:\", correct)\nprint(\"vote correct:\", vote_right, \"of\", len(rows))",
      "tip": "Each single rule gets 3 rows right and 2 wrong. The vote gets 4 rows right because the rules miss different rows. One row is wrong for all three rules, so no vote can fix that row.",
      "output": "single correct: [3, 3, 3]\nvote correct: 4 of 5\n"
    },
    "task": "Set {{v:rows}} to these six fixed rows as dicts with {{v:crowd}}, {{v:panel}}, {{v:council}} and {{v:label}}: ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}}; ({{n:4}}, {{n:1}}, {{n:2}}) label {{n:1}}; ({{n:2}}, {{n:5}}, {{n:2}}) label {{n:1}}; ({{n:4}}, {{n:5}}, {{n:1}}) label {{n:1}}; ({{n:4}}, {{n:2}}, {{n:2}}) label {{n:1}}; ({{n:4}}, {{n:5}}, {{n:2}}) label {{n:0}}. Write three rules {{fn:m1}}, {{fn:m2}} and {{fn:m3}} using the same thresholds. Count the correct answers for each single rule in {{v:correct}} and count the correct majority votes in {{v:vote_right}}. Print the single rule counts and the vote count. Show the exact output: {{out:single correct: [4, 3, 4]\\nvote correct: 5 of 6}}.",
    "expected": "single correct: [4, 3, 4]\nvote correct: 5 of 6",
    "hint": "Use the threshold rules from the demo. In one loop count correct[i] when each answer equals the label. In another loop take answers = [m1(r), m2(r), m3(r)] and vote 1 when sum(answers) >= 2.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def m1\(r\):)(?=[^]*return 1 if r\["x"\] >= 3 else 0)(?=[^]*def m2\(r\):)(?=[^]*return 1 if r\["y"\] >= 4 else 0)(?=[^]*def m3\(r\):)(?=[^]*return 1 if r\["z"\] >= 2 else 0)(?=[^]*print\("single correct:", correct\))(?=[^]*print\("vote correct:", vote_right, "of", len\(rows\)\))/,
      "message": "Write the three threshold rules, compare each single rule with the majority vote on the six rows, and print both counts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "three threshold rules",
    "ref": {
      "title": "threshold rules",
      "text": "A threshold rule turns a number into a 0 or 1 answer. One rule checks x >= 3, one checks y >= 4 and one checks z >= 2.",
      "code": "my_bunch = {\"x\": 4, \"y\": 1, \"z\": 2}\nprint(1 if my_bunch[\"x\"] >= 3 else 0, 1 if my_bunch[\"y\"] >= 4 else 0, 1 if my_bunch[\"z\"] >= 2 else 0)",
      "line": "A threshold rule turns a number into a 0 or 1 answer"
    },
    "lesson": {
      "lead": "Each model is just one rule with one threshold. Model 1 answers 1 when x is at least 3. Model 2 answers 1 when y is at least 4. Model 3 answers 1 when z is at least 2. The answers sit side by side for each row.",
      "steps": [
        "Define m1 for x >= 3, m2 for y >= 4 and m3 for z >= 2.",
        "Apply all three rules to each of the first three rows.",
        "Print the row number and the three answers in a fixed order."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(my_staff):\n    return 1 if my_staff[\"x\"] >= 3 else 0\ndef m2(my_staff):\n    return 1 if my_staff[\"y\"] >= 4 else 0\ndef m3(my_staff):\n    return 1 if my_staff[\"z\"] >= 2 else 0\nfor my_force in range(3):\n    my_staff = rows[my_force]\n    print(\"row\", my_force, \"answers:\", m1(my_staff), m2(my_staff), m3(my_staff))",
      "tip": "Row 0 has x 1, y 1 and z 1, so all three rules answer 0. Row 1 has x 4, y 1 and z 2, so the answers are 1, 0 and 1. A rule does not look at the true label.",
      "output": "row 0 answers: 0 0 0\nrow 1 answers: 1 0 1\nrow 2 answers: 0 1 1\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Store each row with {{v:jury}}, {{v:team}}, {{v:crew}} and {{v:label}}. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}} with the same thresholds. Print one line for each of the first three rows and one line for the last row, showing the row number and its three answers. Show the exact output: {{out:row 0 answers: 0 0 0\\nrow 1 answers: 1 0 1\\nrow 2 answers: 0 1 1\\nlast row answers: 1 1 1}}.",
    "expected": "row 0 answers: 0 0 0\nrow 1 answers: 1 0 1\nrow 2 answers: 0 1 1\nlast row answers: 1 1 1",
    "hint": "Loop over range(3) and print \"row\", i, \"answers:\", m1(r), m2(r), m3(r). Then print the same line for rows[-1] with the label \"last row\".",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def m1\(r\):)(?=[^]*def m2\(r\):)(?=[^]*def m3\(r\):)(?=[^]*return 1 if r\["x"\] >= 3 else 0)(?=[^]*return 1 if r\["y"\] >= 4 else 0)(?=[^]*return 1 if r\["z"\] >= 2 else 0)(?=[^]*for i in range\(3\):)(?=[^]*print\("row", i, "answers:", m1\(r\), m2\(r\), m3\(r\)\))(?=[^]*print\("last row answers:", m1\(rows\[-1\]\), m2\(rows\[-1\]\), m3\(rows\[-1\]\)\))/,
      "message": "Write the three threshold rules and print their answers for the first three rows and the last row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the answer table",
    "ref": {
      "title": "answers on same rows",
      "text": "An answer table keeps the inputs and the true label, then adds one column per model. Every model answer sits on the same row, so the answers can be compared directly and counted later.",
      "code": "my_bundle = {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1}\ntable_row = {\"x\": my_bundle[\"x\"], \"label\": my_bundle[\"label\"], \"a\": 1, \"b\": 0, \"c\": 1}\nprint(table_row)",
      "line": "An answer table keeps the inputs and the true label, then adds one column per model"
    },
    "lesson": {
      "lead": "The three model answers belong in a table on the same rows. Copy x, y, z and label into each table row, then add a, b and c for the replies of the three rules. The table is the shared base for votes, scores and tables.",
      "steps": [
        "Apply m1, m2 and m3 to every raw row.",
        "Store a table row with x, y, z, label and the answers a, b and c.",
        "Print the row count, the first table row and the last table row."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(my_batch):\n    return 1 if my_batch[\"x\"] >= 3 else 0\ndef m2(my_batch):\n    return 1 if my_batch[\"y\"] >= 4 else 0\ndef m3(my_batch):\n    return 1 if my_batch[\"z\"] >= 2 else 0\ntable = []\nfor my_batch in rows:\n    table.append({\"x\": my_batch[\"x\"], \"y\": my_batch[\"y\"], \"z\": my_batch[\"z\"], \"label\": my_batch[\"label\"], \"a\": m1(my_batch), \"b\": m2(my_batch), \"c\": m3(my_batch)})\nprint(\"rows:\", len(table))\nprint(\"first:\", table[0])\nprint(\"last:\", table[-1])",
      "tip": "The first table row keeps x, y, z and label, then adds a 0, b 0 and c 0. The last row has label 0 but a 1, b 1 and c 1. Keeping the label in the table lets a later step score the vote against the true answer.",
      "output": "rows: 5\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'a': 0, 'b': 0, 'c': 0}\nlast: {'x': 4, 'y': 5, 'z': 2, 'label': 0, 'a': 1, 'b': 1, 'c': 1}\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Build {{v:table}} with one dict per row holding {{v:x}}, {{v:y}}, {{v:z}}, {{v:label}}, {{v:a}}, {{v:b}} and {{v:c}}. Print the row count, first table row, last table row and answer keys. Show the exact output: {{out:rows: 6\\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'a': 0, 'b': 0, 'c': 0}\\nlast: {'x': 4, 'y': 5, 'z': 2, 'label': 0, 'a': 1, 'b': 1, 'c': 1}\\nanswer keys: ['a', 'b', 'c']}}.",
    "expected": "rows: 6\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'a': 0, 'b': 0, 'c': 0}\nlast: {'x': 4, 'y': 5, 'z': 2, 'label': 0, 'a': 1, 'b': 1, 'c': 1}\nanswer keys: ['a', 'b', 'c']",
    "hint": "Loop over rows and append {\"x\": r[\"x\"], \"y\": r[\"y\"], \"z\": r[\"z\"], \"label\": r[\"label\"], \"a\": m1(r), \"b\": m2(r), \"c\": m3(r)}. Print len(table), table[0], table[-1] and [\"a\", \"b\", \"c\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*"a": m1\(r\))(?=[^]*"b": m2\(r\))(?=[^]*"c": m3\(r\))(?=[^]*print\("rows:", len\(table\)\))(?=[^]*print\("first:", table\[0\]\))(?=[^]*print\("last:", table\[-1\]\))(?=[^]*print\("answer keys:", \["a", "b", "c"\]\))/,
      "message": "Build the answer table with a, b and c columns for the six rows and print its size, first row, last row and answer keys.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "majority vote counts",
    "ref": {
      "title": "vote with a dict",
      "text": "A majority vote counts how many models say each label. A dict maps each label to its count.",
      "code": "labels = [1, 0, 1]\ncounts = {}\nfor lab in labels:\n    counts[lab] = counts.get(lab, 0) + 1\nprint(counts, max(sorted(counts), key=lambda k: counts[k]))",
      "line": "A majority vote counts how many models say each label"
    },
    "lesson": {
      "lead": "To vote for a label, count the answers from the three models in a dict. The key is the label and the value is the count. The most common label wins. Read the winning label with max(sorted(counts), key=lambda k: counts[k]).",
      "steps": [
        "Take the three answers a, b and c for each row.",
        "Count each label in a dict with counts.get(lab, 0) + 1.",
        "Print the counts and the winning label for every row, then print all winning labels."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(my_mosaic):\n    return 1 if my_mosaic[\"x\"] >= 3 else 0\ndef m2(my_mosaic):\n    return 1 if my_mosaic[\"y\"] >= 4 else 0\ndef m3(my_mosaic):\n    return 1 if my_mosaic[\"z\"] >= 2 else 0\nvotes = []\nfor my_mosaic in rows:\n    answers = [m1(my_mosaic), m2(my_mosaic), m3(my_mosaic)]\n    counts = {}\n    for lab in answers:\n        counts[lab] = counts.get(lab, 0) + 1\n    voted = max(sorted(counts), key=lambda k: counts[k])\n    votes.append(voted)\n    print(\"row\", len(votes) - 1, \"counts:\", {k: counts[k] for k in sorted(counts)}, \"vote:\", voted)\nprint(\"votes:\", votes)",
      "tip": "Row 1 has answers 1, 0 and 1, so the counts are {0: 1, 1: 2} and the vote is 1. Row 0 has three zeros, so the vote is 0. The vote always picks the label that at least two models chose.",
      "output": "row 0 counts: {0: 3} vote: 0\nrow 1 counts: {0: 1, 1: 2} vote: 1\nrow 2 counts: {0: 1, 1: 2} vote: 1\nrow 3 counts: {0: 1, 1: 2} vote: 1\nrow 4 counts: {1: 3} vote: 1\nvotes: [0, 1, 1, 1, 1]\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. For each row count its three answers in a dict, pick the winning label with the sorted tie rule and append it to {{v:votes}}. Print each row number with its sorted counts and vote, then the votes list and the number of ones. Show the exact output: {{out:row 0 counts: {0: 3} vote: 0\\nrow 1 counts: {0: 1, 1: 2} vote: 1\\nrow 2 counts: {0: 1, 1: 2} vote: 1\\nrow 3 counts: {0: 1, 1: 2} vote: 1\\nrow 4 counts: {0: 1, 1: 2} vote: 1\\nrow 5 counts: {1: 3} vote: 1\\nvotes: [0, 1, 1, 1, 1, 1]\\nones: 5}}.",
    "expected": "row 0 counts: {0: 3} vote: 0\nrow 1 counts: {0: 1, 1: 2} vote: 1\nrow 2 counts: {0: 1, 1: 2} vote: 1\nrow 3 counts: {0: 1, 1: 2} vote: 1\nrow 4 counts: {0: 1, 1: 2} vote: 1\nrow 5 counts: {1: 3} vote: 1\nvotes: [0, 1, 1, 1, 1, 1]\nones: 5",
    "hint": "Use answers = [m1(r), m2(r), m3(r)] and counts with counts.get. Pick voted = max(sorted(counts), key=lambda k: counts[k]). Print each row inside the loop, then votes and votes.count(1).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*counts\[lab\] = counts\.get\(lab, 0\) \+ 1)(?=[^]*voted = max\(sorted\(counts\), key=lambda k: counts\[k\]\))(?=[^]*votes\.append\(voted\))(?=[^]*print\("row", len\(votes\) - 1, "counts:", \{k: counts\[k\] for k in sorted\(counts\)\}, "vote:", voted\))(?=[^]*print\("votes:", votes\))(?=[^]*print\("ones:", votes\.count\(1\)\))/,
      "message": "Count the three answers in a dict for each row, choose the most common label and print each row vote and the full votes list.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a fixed tie rule",
    "ref": {
      "title": "tie picks smaller label",
      "text": "Three binary votes cannot tie, but a vote over an even number of answers can.",
      "code": "labels = [1, 0]\ncounts = {0: 1, 1: 1}\nprint(max(sorted(counts), key=lambda lab: counts[lab]))",
      "line": "Three binary votes cannot tie, but a vote over an even number of answers can"
    },
    "lesson": {
      "lead": "A tie needs a fixed rule so every run gives the same answer. Sort the label keys before max. When two labels share the top count, max returns the first one in sorted order, which is the smaller label. Labels 0 and 1 tied always pick 0.",
      "steps": [
        "Write vote(labels) that counts labels in a dict.",
        "Return max(sorted(counts), key=lambda lab: counts[lab]).",
        "Test a tie, a reversed tie, a four-vote tie and a clear win."
      ],
      "code": "def vote(labels):\n    counts = {}\n    for lab in labels:\n        counts[lab] = counts.get(lab, 0) + 1\n    return max(sorted(counts), key=lambda lab: counts[lab])\nprint(\"tie 0 and 1:\", vote([0, 1]))\nprint(\"tie 1 and 0:\", vote([1, 0]))\nprint(\"tie four:\", vote([1, 1, 0, 0]))\nprint(\"clear win:\", vote([1, 1, 0]))",
      "tip": "The tie [0, 1] returns 0 and the reversed tie [1, 0] also returns 0. The four-vote tie [1, 1, 0, 0] returns 0 too. A clear win returns the label with more votes. The order of the input labels never changes a tie.",
      "output": "tie 0 and 1: 0\ntie 1 and 0: 0\ntie four: 0\nclear win: 1\n"
    },
    "task": "Write {{fn:vote}} to count labels in a dict and pick the most common label with a fixed sorted tie rule. Call it with two lists of your own labels, one with a tie and one with a clear winner, and print the chosen labels with short labels.",
    "expected": "",
    "hint": "Count labels in a dict, then return max(sorted(counts), key=lambda lab: counts[lab]).",
    "require": {
      "re": /def\s+vote\s*\(/,
      "message": "Write vote(labels) with a dict count and the sorted tie rule."
    },
    "intro": "Try the sorted tie rule on your own label lists.",
    "open": true
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own rows, three votes",
    "intro": "No new words. Pick six rows, write three threshold rules and let a vote decide.",
    "task": "Pick {{n:6}} rows of your own, each with three numbers {{v:x}}, {{v:y}} and {{v:z}} and a label {{n:0}} or {{n:1}}. Save them as a list of tuples. Write {{fn:m1}} for {{v:x}} >= {{n:3}}, {{fn:m2}} for {{v:y}} >= {{n:4}} and {{fn:m3}} for {{v:z}} >= {{n:2}}. Build {{v:table}} with inputs, label, {{v:a}}, {{v:b}} and {{v:c}} flags. Write {{fn:vote}} with a dict count and a sorted tie rule that picks the lowest label on a tie. Build {{v:votes}}, count correct answers for each single rule in {{v:correct}} and count {{v:vote_right}}. Print rows:, first:, votes:, single correct:, vote correct: and tie rule: with your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+m1\s*\()(?=[\s\S]*def\s+m2\s*\()(?=[\s\S]*def\s+m3\s*\()(?=[\s\S]*def\s+vote\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write m1, m2, m3 and vote, then print the rows, votes and counts."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "averaging numbers",
    "ref": {
      "title": "average number guesses",
      "text": "A vote is for labels. For a number, add the three guesses and divide by 3.",
      "code": "g1 = 10\ng2 = 4\ng3 = 6\nprint(\"average:\", round((g1 + g2 + g3) / 3, 2))",
      "line": "A vote is for labels"
    },
    "lesson": {
      "lead": "The job changes from labels to numbers. Three models each make a number guess for the same row. The combined answer is the plain average: add the three guesses and divide by 3. Print each average beside the true number and its error.",
      "steps": [
        "Store the four fixed rows with g1, g2, g3 and actual.",
        "For each row compute the plain average of the three guesses.",
        "Print the rounded average, the actual value and the rounded absolute error."
      ],
      "code": "rows = [\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\naverages = []\nfor my_medley in rows:\n    avg = (my_medley[\"g1\"] + my_medley[\"g2\"] + my_medley[\"g3\"]) / 3\n    averages.append(round(avg, 2))\n    print(\"average:\", round(avg, 2), \"actual:\", my_medley[\"actual\"], \"error:\", round(abs(avg - my_medley[\"actual\"]), 2))\nprint(\"averages:\", averages)",
      "tip": "The plain average treats all three guesses as equally good. In row 0 the average is 6.67 and the true value is 5.5. The error is 1.17. The average is a simple combined number, and the same steps work for every row.",
      "output": "average: 6.67 actual: 5.5 error: 1.17\naverage: 6.0 actual: 7.5 error: 1.5\naverage: 7.67 actual: 8.5 error: 0.83\naverage: 5.33 actual: 6.5 error: 1.17\naverages: [6.67, 6.0, 7.67, 5.33]\n"
    },
    "task": "Choose your own three numbers and your own target value. Store them in a row dict with {{v:g1}}, {{v:g2}}, {{v:g3}} and {{v:actual}}, compute the plain average of the three numbers, and print the average, the target and the rounded error.",
    "expected": "",
    "hint": "Pick any three numbers. Average them with (g1 + g2 + g3) / 3 and print abs(average - actual) rounded to 2 places.",
    "intro": "Choose your own numbers and target, then check the average.",
    "open": true
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "weighted average",
    "ref": {
      "title": "weighted average",
      "text": "A weighted average gives each model a weight. A better model gets a bigger weight.",
      "code": "scores = [2, 5, 3]\ntotal = sum(scores)\nweights = [round(s / total, 2) for s in scores]\nprint(weights)",
      "line": "A weighted average gives each model a weight"
    },
    "lesson": {
      "lead": "A weighted average trusts the better model more. Use the fixed scores [1, 6, 3] from the score table. The middle model has the best score, so it gets weight 0.6. Divide each score by the total 10 to get the three weights, then combine every row.",
      "steps": [
        "Set scores = [1, 6, 3] and weights = [round(s / sum(scores), 2) for s in scores].",
        "For each row compute g1 * weights[0] + g2 * weights[1] + g3 * weights[2].",
        "Print the weights, each weighted value and its error beside the actual number."
      ],
      "code": "rows = [\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\nscores = [1, 6, 3]\nweights = [round(s / sum(scores), 2) for s in scores]\nprint(\"weights:\", weights)\nweighted = []\nfor my_collage in rows:\n    value = my_collage[\"g1\"] * weights[0] + my_collage[\"g2\"] * weights[1] + my_collage[\"g3\"] * weights[2]\n    weighted.append(round(value, 2))\n    print(\"weighted:\", round(value, 2), \"actual:\", my_collage[\"actual\"], \"error:\", round(abs(value - my_collage[\"actual\"]), 2))\nprint(\"weighted values:\", weighted)",
      "tip": "The weights are [0.1, 0.6, 0.3], so model 2 has six times the pull of model 1. Row 0 gives 10 * 0.1 + 4 * 0.6 + 6 * 0.3 = 5.2. The weighted value is closer to the actual 5.5 than the plain average 6.67.",
      "output": "weights: [0.1, 0.6, 0.3]\nweighted: 5.2 actual: 5.5 error: 0.3\nweighted: 7.2 actual: 7.5 error: 0.3\nweighted: 7.8 actual: 8.5 error: 0.7\nweighted: 6.2 actual: 6.5 error: 0.3\nweighted values: [5.2, 7.2, 7.8, 6.2]\n"
    },
    "task": "Set {{v:rows}} to the four number rows from lesson seven. Set {{v:scores}} = [{{n:2}}, {{n:5}}, {{n:3}}], {{v:pack}} = {{fn:sum}} of the scores and {{v:weights}} rounded to two places. For each row compute the weighted value from the three guesses and weights. Print the weights, each rounded weighted value with actual and rounded error, and the weighted values list. Show the exact output: {{out:weights: [0.2, 0.5, 0.3]\\nweighted: 4.4 actual: 4.0 error: 0.4\\nweighted: 5.7 actual: 6.0 error: 0.3\\nweighted: 6.4 actual: 7.5 error: 1.1\\nweighted: 5.2 actual: 5.0 error: 0.2\\nweighted values: [4.4, 5.7, 6.4, 5.2]}}.",
    "expected": "weights: [0.2, 0.5, 0.3]\nweighted: 4.4 actual: 4.0 error: 0.4\nweighted: 5.7 actual: 6.0 error: 0.3\nweighted: 6.4 actual: 7.5 error: 1.1\nweighted: 5.2 actual: 5.0 error: 0.2\nweighted values: [4.4, 5.7, 6.4, 5.2]",
    "hint": "Build weights = [round(s / sum(scores), 2) for s in scores]. Compute value = g1 * weights[0] + g2 * weights[1] + g3 * weights[2]. Print the weights before the four row lines and print the list last.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scores = \[2, 5, 3\])(?=[^]*weights = \[round\(s \/ pack, 2\) for s in scores\])(?=[^]*value = r\["g1"\] \* weights\[0\] \+ r\["g2"\] \* weights\[1\] \+ r\["g3"\] \* weights\[2\])(?=[^]*weighted\.append\(round\(value, 2\)\))(?=[^]*print\("weights:", weights\))(?=[^]*print\("weighted values:", weighted\))/,
      "message": "Build weights from the fixed score table with a comprehension, compute a weighted average for each row and print the weights and weighted values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "the weight check",
    "ref": {
      "title": "weights must add to one",
      "text": "Weights must add to 1. If they add to 2, the weighted sum is twice as large as it should be.",
      "code": "weights = [0.4, 0.3, 0.3]\nprint(round(sum(weights), 2), round(sum(weights), 2) == 1.0)",
      "line": "Weights must add to 1"
    },
    "lesson": {
      "lead": "A weighted average is only on the right scale when the weights add to 1. Check the sum before you use the weights. If the weights add to 2.0, divide each weight by that total to normalise them by hand. The new weights then add to 1.0.",
      "steps": [
        "Build weights from scores [3, 1, 1] and print the rounded weights and their sum.",
        "Show the bad weights [0.8, 0.6, 0.6], their sum 2.0 and the check result False.",
        "Normalise the bad weights by dividing each one by their total, then print the fixed weights and their sum."
      ],
      "code": "def make_weights(scores):\n    total = sum(scores)\n    return [round(my_quilt / total, 2) for my_quilt in scores]\nweights = make_weights([3, 1, 1])\nprint(\"weights:\", weights, \"sum:\", round(sum(weights), 2), \"ok:\", round(sum(weights), 2) == 1.0)\nraw = [0.8, 0.6, 0.6]\ntotal = sum(raw)\nprint(\"raw weights:\", raw, \"sum:\", round(total, 2), \"ok:\", round(sum(raw), 2) == 1.0)\nfixed = [round(my_patchwork / total, 2) for my_patchwork in raw]\nprint(\"normalised:\", fixed, \"sum:\", round(sum(fixed), 2))",
      "tip": "The good weights [0.6, 0.2, 0.2] add to 1.0, so their check is True. The raw weights [0.8, 0.6, 0.6] add to 2.0, so their check is False. Dividing each raw weight by 2.0 gives [0.4, 0.3, 0.3], which adds to 1.0.",
      "output": "weights: [0.6, 0.2, 0.2] sum: 1.0 ok: True\nraw weights: [0.8, 0.6, 0.6] sum: 2.0 ok: False\nnormalised: [0.4, 0.3, 0.3] sum: 1.0\n"
    },
    "task": "Write {{fn:make_weights}} to divide each score by the total and round to two places. Call it with three scores and print the weights, their rounded sum and whether the sum is one. Then take raw weights that add to two, print their rounded sum and check result, normalise them by dividing by the total and print the new weights and sum. Show the exact output: {{out:weights: [0.5, 0.3, 0.2] sum: 1.0 ok: true\\nraw weights: [0.9, 0.6, 0.5] sum: 2.0 ok: false\\nnormalised: [0.45, 0.3, 0.25] sum: 1.0}}.",
    "expected": "weights: [0.5, 0.3, 0.2] sum: 1.0 ok: true\nraw weights: [0.9, 0.6, 0.5] sum: 2.0 ok: false\nnormalised: [0.45, 0.3, 0.25] sum: 1.0",
    "hint": "In make_weights return [round(s / total, 2) for s in scores]. For raw = [0.9, 0.6, 0.5], total = sum(raw); fixed = [round(w / total, 2) for w in raw]. Print each three-field line with round(sum(...), 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def make_weights\(scores\):)(?=[^]*return \[round\(s \/ total, 2\) for s in scores\])(?=[^]*raw = \[0\.9, 0\.6, 0\.5\])(?=[^]*total = sum\(raw\))(?=[^]*fixed = \[round\(w \/ total, 2\) for w in raw\])(?=[^]*print\("weights:", weights, "sum:", round\(sum\(weights\), 2\), "ok:", round\(sum\(weights\), 2\) == 1\.0\))(?=[^]*print\("raw weights:", raw, "sum:", round\(total, 2\), "ok:", round\(sum\(raw\), 2\) == 1\.0\))(?=[^]*print\("normalised:", fixed, "sum:", round\(sum\(fixed\), 2\)\))/,
      "message": "Check that weights add to 1, show the failed check for raw weights, normalise those weights by hand and print the results.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "weighted trusts the better",
    "ref": {
      "title": "pull toward better model",
      "text": "A weighted average pulls the answer toward the model with the bigger weight. A plain average gives every model the same pull.",
      "code": "plain = (6 + 4 + 2) / 3\nweighted = 6 * 0.1 + 4 * 0.6 + 2 * 0.3\nprint(round(plain, 2), round(weighted, 2))",
      "line": "A weighted average pulls the answer toward the model with the bigger weight"
    },
    "lesson": {
      "lead": "A weighted average trusts the better model more. Use scores [1, 6, 3] and weights [0.1, 0.6, 0.3]. On the first row, print the plain average, the weighted average, the best model guess g2 and the actual value. The weighted number sits closer to the best model and to the actual value.",
      "steps": [
        "Take the first row and compute plain = (g1 + g2 + g3) / 3.",
        "Compute weighted = g1 * 0.1 + g2 * 0.6 + g3 * 0.3.",
        "Print both values, g2 and the actual value."
      ],
      "code": "rows = [\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\nmy_weave = rows[0]\nplain = (my_weave[\"g1\"] + my_weave[\"g2\"] + my_weave[\"g3\"]) / 3\nweighted = my_weave[\"g1\"] * 0.1 + my_weave[\"g2\"] * 0.6 + my_weave[\"g3\"] * 0.3\nprint(\"plain:\", round(plain, 2), \"weighted:\", round(weighted, 2))\nprint(\"best model guess:\", my_weave[\"g2\"], \"actual:\", my_weave[\"actual\"])\nprint(\"weighted closer:\", abs(weighted - my_weave[\"actual\"]) < abs(plain - my_weave[\"actual\"]))",
      "tip": "The plain average of 10, 4 and 6 is 6.67. The weights [0.1, 0.6, 0.3] pull it down to 5.2 because model 2 guessed 4 and has weight 0.6. The actual value is 5.5, so the weighted answer is closer.",
      "output": "plain: 6.67 weighted: 5.2\nbest model guess: 4 actual: 5.5\nweighted closer: True\n"
    },
    "task": "Set {{v:rows}} to the four number rows from lesson seven and take the first row. Compute the plain average of the three guesses and the weighted value with weights {{n:0.2}}, {{n:0.5}} and {{n:0.3}}. Print both rounded values, the best model guess {{v:g2}} with actual value, and whether the weighted value is closer to actual than the plain average. Show the exact output: {{out:plain: 5.33 weighted: 4.4\\nbest model guess: 2 actual: 4.0\\nweighted closer: true}}.",
    "expected": "plain: 5.33 weighted: 4.4\nbest model guess: 2 actual: 4.0\nweighted closer: true",
    "hint": "Use plain = (g1 + g2 + g3) / 3 and weighted = g1 * 0.2 + g2 * 0.5 + g3 * 0.3. Compare abs(weighted - actual) < abs(plain - actual) on the first row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*r = rows\[0\])(?=[^]*plain = \(r\["g1"\] \+ r\["g2"\] \+ r\["g3"\]\) \/ 3)(?=[^]*weighted = r\["g1"\] \* 0\.2 \+ r\["g2"\] \* 0\.5 \+ r\["g3"\] \* 0\.3)(?=[^]*print\("plain:", round\(plain, 2\), "weighted:", round\(weighted, 2\)\))(?=[^]*print\("best model guess:", r\["g2"\], "actual:", r\["actual"\]\))(?=[^]*print\("weighted closer:", abs\(weighted - r\["actual"\]\) < abs\(plain - r\["actual"\]\)\))/,
      "message": "Compare the plain average and the weighted average on the first row, beside the best model guess and the actual value.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "hand-built comparison",
    "ref": {
      "title": "single vote average",
      "text": "One small table can compare everything on the same rows: each model alone, the label vote and the number average. Use the same four rows for every score so the numbers can be compared fairly.",
      "code": "single = 0.75\nvote = 1.0\naverage_error = 1.17\nprint(single, vote, average_error)",
      "line": "One small table can compare everything on the same rows: each model alone, the label vote and…"
    },
    "lesson": {
      "lead": "The hand-built comparison puts every result side by side on the same four rows. For labels, print the score of each single model and the score of the vote. For numbers, print the plain average error and the weighted error. Every result comes from the same fixed rows.",
      "steps": [
        "Score each label model a, b and c and the majority vote on the four rows.",
        "Compute the plain average error and the weighted error with weights [0.1, 0.6, 0.3].",
        "Print the three single scores, the vote score and both number errors."
      ],
      "code": "rows = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0, \"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1, \"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1, \"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1, \"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\na_right = 0\nb_right = 0\nc_right = 0\nvote_right = 0\nfor my_braid in rows:\n    my_mesh = {}\n    for lab in [my_braid[\"a\"], my_braid[\"b\"], my_braid[\"c\"]]:\n        my_mesh[lab] = my_mesh.get(lab, 0) + 1\n    voted = max(sorted(my_mesh), key=lambda main_panel: my_mesh[main_panel])\n    if my_braid[\"a\"] == my_braid[\"label\"]:\n        a_right = a_right + 1\n    if my_braid[\"b\"] == my_braid[\"label\"]:\n        b_right = b_right + 1\n    if my_braid[\"c\"] == my_braid[\"label\"]:\n        c_right = c_right + 1\n    if voted == my_braid[\"label\"]:\n        vote_right = vote_right + 1\nn = len(rows)\nplain_err = sum(abs((my_braid[\"g1\"] + my_braid[\"g2\"] + my_braid[\"g3\"]) / 3 - my_braid[\"actual\"]) for my_braid in rows) / n\nweighted_err = sum(abs(my_braid[\"g1\"] * 0.1 + my_braid[\"g2\"] * 0.6 + my_braid[\"g3\"] * 0.3 - my_braid[\"actual\"]) for my_braid in rows) / n\nprint(\"single a:\", round(a_right / n, 2), \"single b:\", round(b_right / n, 2), \"single c:\", round(c_right / n, 2))\nprint(\"vote:\", round(vote_right / n, 2))\nprint(\"average error:\", round(plain_err, 2), \"weighted error:\", round(weighted_err, 2))",
      "tip": "Each single label model gets 3 of 4 right, so each score is 0.75. The vote gets all 4 right, so its score is 1.0. For numbers, the plain average error is 1.17 and the weighted error is 0.4. All five results came from the same four rows.",
      "output": "single a: 0.75 single b: 0.75 single c: 0.75\nvote: 1.0\naverage error: 1.17 weighted error: 0.4\n"
    },
    "task": "Set {{v:rows}} to four fixed rows with answer fields {{v:a}}, {{v:swarm}}, {{v:hive}}, label and three number guesses with actual: {{v:a}} {{n:0}}, {{v:swarm}} {{n:0}}, {{v:hive}} {{n:0}} label {{n:0}} and guesses {{n:8}}, {{n:2}}, {{n:6}} actual {{n:4}}; {{v:a}} {{n:1}}, {{v:swarm}} {{n:0}}, {{v:hive}} {{n:1}} label {{n:1}} and guesses {{n:5}}, {{n:7}}, {{n:4}} actual {{n:6}}; {{v:a}} {{n:0}}, {{v:swarm}} {{n:1}}, {{v:hive}} {{n:1}} label {{n:1}} and guesses {{n:9}}, {{n:8}}, {{n:2}} actual {{n:7.5}}; {{v:a}} {{n:1}}, {{v:swarm}} {{n:1}}, {{v:hive}} {{n:0}} label {{n:1}} and guesses {{n:3}}, {{n:5}}, {{n:7}} actual {{n:5}}. Score each single rule and the majority vote, then compute the average errors for the plain average and weights {{n:0.2}}, {{n:0.5}} and {{n:0.3}}. Print the three single scores and vote score on one line, then the two rounded average errors on the next line. Show the exact output: {{out:single a: 0.75 single b: 0.75 single c: 0.75\\nvote: 1.0\\naverage error: 0.79 weighted error: 0.5}}.",
    "expected": "single a: 0.75 single b: 0.75 single c: 0.75\nvote: 1.0\naverage error: 0.79 weighted error: 0.5",
    "hint": "Count right answers for a, swarm, hive and the vote; divide each by len(rows) and round. Compute plain error from (a + swarm + hive) / 3 and weighted error from a * 0.2 + swarm * 0.5 + hive * 0.3 using the number guesses, then print the two lines.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*a_right = 0)(?=[^]*voted = max\(sorted\(counts\), key=lambda k: counts\[k\]\))(?=[^]*plain_err = sum\(abs\(\(r\["g1"\] \+ r\["g2"\] \+ r\["g3"\]\) \/ 3 - r\["actual"\]\) for r in rows\) \/ n)(?=[^]*weighted_err = sum\(abs\(r\["g1"\] \* 0\.2 \+ r\["g2"\] \* 0\.5 \+ r\["g3"\] \* 0\.3 - r\["actual"\]\) for r in rows\) \/ n)(?=[^]*print\("single a:", round\(a_right \/ n, 2\), "single b:", round\(b_right \/ n, 2\), "single c:", round\(c_right \/ n, 2\)\))(?=[^]*print\("vote:", round\(vote_right \/ n, 2\)\))(?=[^]*print\("average error:", round\(plain_err, 2\), "weighted error:", round\(weighted_err, 2\)\))/,
      "message": "Score each label model and the vote, then compute the plain and weighted number errors on the same four rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your own numbers, weighted mix",
    "intro": "No new words. Pick own rows and scores, then compare plain and weighted averages.",
    "task": "Pick {{n:4}} rows of your own with three guesses {{v:g1}}, {{v:g2}}, {{v:g3}} and an actual number. Save them in a list called {{v:rows}}. Pick three positive scores of your choice, save them in {{v:scores}}, and turn them into {{v:weights}} that add to {{n:1}}, rounded to {{n:2}} places. Compute each model's rounded average absolute error in {{v:single_errors}}, then the plain average error of the three guesses and the weighted average error. Print weights:, single errors:, best single error:, average error:, weighted error: and weight check: with your own values. Your weights must add up to 1 and the weighted guess must use them.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*weights\s*=)(?=[\s\S]*for\s+\w+\s+in\s+rows)(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build weights from your scores, compute single and weighted errors with a loop, and print each labelled result."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a shared mistake",
    "ref": {
      "title": "all three can be wrong",
      "text": "A vote only helps when the models make different mistakes. If all three models give the same wrong answer on a row, the vote gives that wrong answer too.",
      "code": "a = 1\nmain_troupe = 1\nmain_cast = 1\nlabel = 0\nprint(\"all agree:\", a == main_troupe == main_cast, \"all wrong:\", a == main_troupe == main_cast and a != label)",
      "line": "A vote only helps when the models make different mistakes"
    },
    "lesson": {
      "lead": "The job here is to see the limit of combining. Find rows where all three models agree. If their shared answer is wrong, the vote is wrong as well. Print every shared answer and mark which shared rows are wrong.",
      "steps": [
        "Apply m1, m2 and m3 to every row.",
        "Find the rows where all three answers are equal.",
        "Print each shared row and count how many shared rows are wrong."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(main_crew):\n    return 1 if main_crew[\"x\"] >= 3 else 0\ndef m2(main_crew):\n    return 1 if main_crew[\"y\"] >= 4 else 0\ndef m3(main_crew):\n    return 1 if main_crew[\"z\"] >= 2 else 0\nunanimous = []\nfor main_band in range(len(rows)):\n    main_crew = rows[main_band]\n    answers = [m1(main_crew), m2(main_crew), m3(main_crew)]\n    if answers[0] == answers[1] == answers[2]:\n        agreed = answers[0]\n        correct = agreed == main_crew[\"label\"]\n        unanimous.append({\"row\": main_band + 1, \"answer\": agreed, \"label\": main_crew[\"label\"], \"correct\": correct})\n        print(\"row\", main_band + 1, \"all\", agreed, \"label\", main_crew[\"label\"], \"correct:\", correct)\nprint(\"unanimous rows:\", len(unanimous))\nprint(\"unanimous wrong:\", sum(1 for main_council in unanimous if not main_council[\"correct\"]))",
      "tip": "Rows 1 and 5 are unanimous. Row 1 agrees on 0 and the label is 0, so it is right. Row 5 agrees on 1 and the label is 0, so the vote fails there. That failure is shared by all three models, so no vote can repair it.",
      "output": "row 1 all 0 label 0 correct: True\nrow 5 all 1 label 0 correct: False\nunanimous rows: 2\nunanimous wrong: 1\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Find the rows where all three answers agree and store them in {{v:unanimous}}. For each stored row print its one-based row number, shared answer, true label and correctness, then print the unanimous count and the count of unanimous wrong rows. Show the exact output: {{out:row 1 all 0 label 0 correct: true\\nrow 6 all 1 label 0 correct: false\\nunanimous rows: 2\\nunanimous wrong: 1}}.",
    "expected": "row 1 all 0 label 0 correct: true\nrow 6 all 1 label 0 correct: false\nunanimous rows: 2\nunanimous wrong: 1",
    "hint": "Compare answers[0] == answers[1] == answers[2]. Store dicts with row i + 1, all, label and correct. Print each unanimous row, then len(unanimous) and sum(1 for x in unanimous if not x[\"correct\"]).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def m1\(r\):)(?=[^]*def m2\(r\):)(?=[^]*def m3\(r\):)(?=[^]*if answers\[0\] == answers\[1\] == answers\[2\]:)(?=[^]*unanimous\.append\()(?=[^]*print\("unanimous rows:", len\(unanimous\)\))(?=[^]*print\("unanimous wrong:", sum\(1 for x in unanimous if not x\["correct"\]\)\))/,
      "message": "Find the rows where all three rules agree, show which shared rows are wrong and count them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the diversity check",
    "ref": {
      "title": "count disagreement",
      "text": "A diversity check counts how often the three models disagree. A row disagrees when its three answers are not all the same.",
      "code": "answers = [1, 0, 1]\nprint(\"disagree:\", not (answers[0] == answers[1] == answers[2]))",
      "line": "A diversity check counts how often the three models disagree"
    },
    "lesson": {
      "lead": "The diversity check counts the rows where the three models do not all agree. Keep the 1-based row numbers in a list. Print the list and the count of disagreeing rows out of all rows.",
      "steps": [
        "Apply m1, m2 and m3 to each row.",
        "When the three answers are not all equal, add the 1-based row number to disagree.",
        "Print the disagreeing row numbers and the count out of the total rows."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(main_swarm):\n    return 1 if main_swarm[\"x\"] >= 3 else 0\ndef m2(main_swarm):\n    return 1 if main_swarm[\"y\"] >= 4 else 0\ndef m3(main_swarm):\n    return 1 if main_swarm[\"z\"] >= 2 else 0\ndisagree = []\nfor main_hive in range(len(rows)):\n    answers = [m1(rows[main_hive]), m2(rows[main_hive]), m3(rows[main_hive])]\n    if not (answers[0] == answers[1] == answers[2]):\n        disagree.append(main_hive + 1)\nprint(\"disagree rows:\", disagree)\nprint(\"disagree count:\", len(disagree), \"of\", len(rows))",
      "tip": "Rows 2, 3 and 4 have mixed answers, so 3 of the 5 rows disagree. Row 1 and row 5 have one shared answer each. The vote can only change an answer on the 3 mixed rows, so those rows are where combining can help.",
      "output": "disagree rows: [2, 3, 4]\ndisagree count: 3 of 5\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Loop over the rows and collect the one-based row numbers where the three answers are not all equal. Print the disagreeing row numbers and the count out of the total rows. Show the exact output: {{out:disagree rows: [2, 3, 4, 5]\\ndisagree count: 4 of 6}}.",
    "expected": "disagree rows: [2, 3, 4, 5]\ndisagree count: 4 of 6",
    "hint": "Use not (answers[0] == answers[1] == answers[2]) and append i + 1. Print \"disagree rows:\", disagree and \"disagree count:\", len(disagree), \"of\", len(rows).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def m1\(r\):)(?=[^]*def m2\(r\):)(?=[^]*def m3\(r\):)(?=[^]*if not \(answers\[0\] == answers\[1\] == answers\[2\]\):)(?=[^]*disagree\.append\(i \+ 1\))(?=[^]*print\("disagree rows:", disagree\))(?=[^]*print\("disagree count:", len\(disagree\), "of", len\(rows\)\))/,
      "message": "Count the rows where the three rules do not all agree and print the row numbers and the count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "pair disagreements",
    "ref": {
      "title": "compare each pair",
      "text": "The total disagreement count mixes three pairs together. Compare model a with b, a with c and b with c on every row.",
      "code": "a = 0\nb = 1\nc = 1\nprint(\"a with b:\", a != b, \"a with c:\", a != c, \"b with c:\", b != c)",
      "line": "The total disagreement count mixes three pairs together"
    },
    "lesson": {
      "lead": "A pair check compares each pair of models across every row. Count the rows where a differs from b, where a differs from c and where b differs from c. Each row gives three comparisons, so the pair counts are easy to read together.",
      "steps": [
        "Set pairs = {\"a_b\": 0, \"a_c\": 0, \"b_c\": 0}.",
        "For each row compare the three pairs of answers and add one for each difference.",
        "Print the pair counts and the number of comparisons."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(main_force):\n    return 1 if main_force[\"x\"] >= 3 else 0\ndef m2(main_force):\n    return 1 if main_force[\"y\"] >= 4 else 0\ndef m3(main_force):\n    return 1 if main_force[\"z\"] >= 2 else 0\npairs = {\"a_b\": 0, \"a_c\": 0, \"b_c\": 0}\nfor main_force in rows:\n    a = m1(main_force)\n    b = m2(main_force)\n    c = m3(main_force)\n    if a != b:\n        pairs[\"a_b\"] = pairs[\"a_b\"] + 1\n    if a != c:\n        pairs[\"a_c\"] = pairs[\"a_c\"] + 1\n    if b != c:\n        pairs[\"b_c\"] = pairs[\"b_c\"] + 1\nprint(\"pair disagreements:\", pairs)\nprint(\"rows:\", len(rows), \"comparisons:\", len(rows) * 3)",
      "tip": "Each pair differs on 2 of the 5 rows here. That means the three rules are balanced: no one model is always the odd one out. The 5 rows give 15 pair comparisons, and the three pair counts add to 6 differing pairs.",
      "output": "pair disagreements: {'a_b': 2, 'a_c': 2, 'b_c': 2}\nrows: 5 comparisons: 15\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Count rows where {{v:a}} differs from {{v:fleet}}, where {{v:a}} differs from {{v:squad}} and where {{v:fleet}} differs from {{v:squad}} in a dict with keys {{v:a_b}}, {{v:a_c}} and {{v:b_c}}. Print the pair disagreement counts and the number of comparisons out of the total row-comparison count. Show the exact output: {{out:pair disagreements: {'a_b': 3, 'a_c': 2, 'b_c': 3}\\nrows: 6 comparisons: 18}}.",
    "expected": "pair disagreements: {'a_b': 3, 'a_c': 2, 'b_c': 3}\nrows: 6 comparisons: 18",
    "hint": "Start pairs = {\"a_b\": 0, \"a_c\": 0, \"b_c\": 0}. For each row compare the three answers pairwise and add one when they differ. Print pairs and len(rows) * 3.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*pairs = \{"a_b": 0, "a_c": 0, "b_c": 0\})(?=[^]*if a != fleet:)(?=[^]*pairs\["a_b"\] = pairs\["a_b"\] \+ 1)(?=[^]*if a != squad:)(?=[^]*pairs\["a_c"\] = pairs\["a_c"\] \+ 1)(?=[^]*if fleet != squad:)(?=[^]*pairs\["b_c"\] = pairs\["b_c"\] \+ 1)(?=[^]*print\("pair disagreements:", pairs\))(?=[^]*print\("rows:", len\(rows\), "comparisons:", len\(rows\) \* 3\))/,
      "message": "Compare each pair of models on every row and print the three pair disagreement counts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "more disagreement helps",
    "ref": {
      "title": "low and high diversity",
      "text": "A vote can only beat a single model when the models disagree on rows where some of them are right. Two fixed sets show the point.",
      "code": "low_answers = [1, 1, 1]\nhigh_answers = [1, 0, 1]\nprint(sum(low_answers), sum(high_answers))",
      "line": "A vote can only beat a single model when the models disagree on rows where some of them are…"
    },
    "lesson": {
      "lead": "Compare two small sets with the same five rows and the same labels. In the low set every model gives the same answer, so there is no disagreement to use. In the high set the models differ on three rows, which shows why more disagreement helps. Print the disagreement count, the single scores and the vote score for each set.",
      "steps": [
        "Write summary(name, rows) that counts disagreements, each model's correct answers and the vote's correct answers.",
        "Run summary on the low set where all models agree.",
        "Run summary on the high set where three rows disagree, and compare the single scores with the vote."
      ],
      "code": "low = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 0}\n]\nhigh = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 0}\n]\ndef summary(name, rows):\n    disagree_count = 0\n    single_ok = [0, 0, 0]\n    vote_ok = 0\n    for main_bunch in rows:\n        answers = [main_bunch[\"a\"], main_bunch[\"b\"], main_bunch[\"c\"]]\n        if not (answers[0] == answers[1] == answers[2]):\n            disagree_count = disagree_count + 1\n        counts = {}\n        for lab in answers:\n            counts[lab] = counts.get(lab, 0) + 1\n        voted = max(sorted(counts), key=lambda main_bundle: counts[main_bundle])\n        for main_blend in range(3):\n            if answers[main_blend] == main_bunch[\"label\"]:\n                single_ok[main_blend] = single_ok[main_blend] + 1\n        if voted == main_bunch[\"label\"]:\n            vote_ok = vote_ok + 1\n    n = len(rows)\n    scores = [round(main_fusion / n, 2) for main_fusion in single_ok]\n    print(name, \"disagree:\", disagree_count, \"single:\", scores, \"vote:\", round(vote_ok / n, 2))\nsummary(\"low\", low)\nsummary(\"high\", high)",
      "tip": "In the low set the disagreement count is 0. Each single model scores 0.8 and the vote also scores 0.8, because the shared wrong row stays wrong. In the high set 3 rows disagree. Each single model scores 0.6 while the vote scores 0.8. The disagreement gave the vote a chance to fix three separate errors.",
      "output": "low disagree: 0 single: [0.8, 0.8, 0.8] vote: 0.8\nhigh disagree: 3 single: [0.6, 0.6, 0.6] vote: 0.8\n"
    },
    "task": "Use two fixed row sets. The low set is {{s:\"low\"}}: ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}}; ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}. The high set is {{s:\"high\"}}: ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}}. Store rows as dicts with {{v:a}}, {{v:b}}, {{v:c}} and {{v:label}}. Write {{fn:summary}} to count disagreements, each single model's correct count and the vote's correct count. Print one summary line per set with its rounded single scores and vote score. Show the exact output: {{out:low disagree: 0 single: [0.75, 0.75, 0.75] vote: 0.75\\nhigh disagree: 2 single: [0.5, 0.5, 0.75] vote: 0.75}}.",
    "expected": "low disagree: 0 single: [0.75, 0.75, 0.75] vote: 0.75\nhigh disagree: 2 single: [0.5, 0.5, 0.75] vote: 0.75",
    "hint": "Inside summary use answers = [r[\"a\"], r[\"b\"], r[\"c\"]], count votes in a dict, pick the winner with max(sorted(counts), key=...), and divide all correct counts by len(rows). Print \"low disagree:\", ... and \"high disagree:\", ...",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def summary\(name, rows\):)(?=[^]*disagree_count = 0)(?=[^]*single_ok = \[0, 0, 0\])(?=[^]*if not \(answers\[0\] == answers\[1\] == answers\[2\]\):)(?=[^]*voted = max\(sorted\(counts\), key=lambda k: counts\[k\]\))(?=[^]*scores = \[round\(x \/ n, 2\) for x in single_ok\])(?=[^]*print\(name, "disagree:", disagree_count, "single:", scores, "vote:", round\(vote_ok \/ n, 2\)\))(?=[^]*summary\("low", low\))(?=[^]*summary\("high", high\))/,
      "message": "Compare a low-disagreement set and a high-disagreement set and print their disagreement counts, single scores and vote scores.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "shared right and wrong",
    "ref": {
      "title": "unanimous right or wrong",
      "text": "When all three models agree, the vote has no choice. Count those shared rows in two groups: agreed and correct, and agreed and wrong.",
      "code": "answers = [1, 1, 1]\nlabel = 0\nshared = answers[0] == answers[1] == answers[2]\nprint(\"shared:\", shared, \"wrong:\", shared and answers[0] != label)",
      "line": "When all three models agree, the vote has no choice"
    },
    "lesson": {
      "lead": "Split the rows where all three models agree into two counts. One count is shared rows that are right. The other count is shared rows that are wrong. Print both counts and the total number of shared rows.",
      "steps": [
        "Apply m1, m2 and m3 to each row.",
        "When all three answers are equal, add one to agreed_right or agreed_wrong.",
        "Print the two counts and their total."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0},\n    {\"x\": 4, \"y\": 1, \"z\": 2, \"label\": 1},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1},\n    {\"x\": 4, \"y\": 5, \"z\": 2, \"label\": 0}\n]\ndef m1(main_collage):\n    return 1 if main_collage[\"x\"] >= 3 else 0\ndef m2(main_collage):\n    return 1 if main_collage[\"y\"] >= 4 else 0\ndef m3(main_collage):\n    return 1 if main_collage[\"z\"] >= 2 else 0\nagreed_right = 0\nagreed_wrong = 0\nfor main_collage in rows:\n    answers = [m1(main_collage), m2(main_collage), m3(main_collage)]\n    if answers[0] == answers[1] == answers[2]:\n        if answers[0] == main_collage[\"label\"]:\n            agreed_right = agreed_right + 1\n        else:\n            agreed_wrong = agreed_wrong + 1\nprint(\"agreed right:\", agreed_right, \"agreed wrong:\", agreed_wrong)\nprint(\"agreed total:\", agreed_right + agreed_wrong)",
      "tip": "Row 1 is shared and right, so agreed_right is 1. Row 5 is shared and wrong, so agreed_wrong is 1. The two counts add to 2 shared rows. Every shared wrong row is a hard limit on how good the vote can be.",
      "output": "agreed right: 1 agreed wrong: 1\nagreed total: 2\n"
    },
    "task": "Set {{v:rows}} to the six fixed rows from lesson one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Over rows where all three answers agree, count how many are right and how many are wrong. Print both counts and their total. Show the exact output: {{out:agreed right: 1 agreed wrong: 1\\nagreed total: 2}}.",
    "expected": "agreed right: 1 agreed wrong: 1\nagreed total: 2",
    "hint": "When answers[0] == answers[1] == answers[2], compare answers[0] with r[\"label\"] and add to either agreed_right or agreed_wrong. Print both counts and agreed_right + agreed_wrong.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def m1\(r\):)(?=[^]*def m2\(r\):)(?=[^]*def m3\(r\):)(?=[^]*agreed_right = 0)(?=[^]*agreed_wrong = 0)(?=[^]*if answers\[0\] == answers\[1\] == answers\[2\]:)(?=[^]*print\("agreed right:", agreed_right, "agreed wrong:", agreed_wrong\))(?=[^]*print\("agreed total:", agreed_right \+ agreed_wrong\))/,
      "message": "Count the unanimous rows that are right and the unanimous rows that are wrong, then print both counts and the total.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your own rows, count disagreement",
    "intro": "No new words. Pick six rows, run three rules and count where they disagree.",
    "task": "Pick {{n:6}} rows of your own with three numbers {{v:x}}, {{v:y}}, {{v:z}} and a label {{n:0}} or {{n:1}}, saved as a list of tuples. Write {{fn:m1}} for {{v:x}} >= {{n:3}}, {{fn:m2}} for {{v:y}} >= {{n:4}} and {{fn:m3}} for {{v:z}} >= {{n:2}}. Collect the one-based row numbers where the three answers disagree in {{v:disagree}} and where all agree but are wrong in {{v:wrong_agree}}. Count single-rule correct answers in {{v:correct}} and vote-correct answers in {{v:vote_right}}. Print disagree rows:, disagreement rate:, unanimous wrong rows:, single correct: and vote correct: with your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+m1\s*\()(?=[\s\S]*def\s+m2\s*\()(?=[\s\S]*def\s+m3\s*\()(?=[\s\S]*disagree)(?=[\s\S]*print\s*\()/,
      "message": "Write m1, m2 and m3, collect the disagree rows and counts, and print the labelled report."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "held-out rows",
    "ref": {
      "title": "rows kept for testing",
      "text": "A held-out check keeps some rows away from the scoring work and uses them only at the end. Here the first rows are the early rows and the last 4 rows are held out.",
      "code": "rows = [{\"label\": 0}, {\"label\": 1}, {\"label\": 0}]\ntrain = rows[:2]\nheld_out = rows[2:]\nprint(len(train), len(held_out), held_out[0])",
      "line": "A held-out check keeps some rows away from the scoring work and uses them only at the end"
    },
    "lesson": {
      "lead": "The job is a fair held-out check. Keep the last 4 rows as held-out rows. They are never used to pick a weight or tune a rule. Split by position with a slice and print the total rows, the early rows, the held-out size and the first held-out row.",
      "steps": [
        "Take the full table and slice the first rows into train and the last 4 into held_out.",
        "Print the total row count and both slice sizes.",
        "Print the first held-out row so the split is easy to check."
      ],
      "code": "rows = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0}\n]\ntrain = rows[:4]\nheld_out = rows[4:]\nprint(\"all rows:\", len(rows))\nprint(\"first rows:\", len(train))\nprint(\"held-out rows:\", len(held_out))\nprint(\"first held-out:\", held_out[0])",
      "tip": "The table has 8 rows. The first 4 rows are the early rows and the last 4 rows are held out. The first held-out row has answers 1, 0 and 1 with label 1. A held-out slice must never be used to choose weights.",
      "output": "all rows: 8\nfirst rows: 4\nheld-out rows: 4\nfirst held-out: {'a': 1, 'b': 0, 'c': 1, 'label': 1}\n"
    },
    "task": "Use these seven fixed blend with {{v:a}}, {{v:batch}}, {{v:bundle}} and {{v:label}}: ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:0}}) label {{n:1}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}}. The last four blend are held out. Set {{v:train}} = {{v:blend}}[:{{n:3}}] and {{v:held_out}} = {{v:blend}}[{{n:3}}:]. Print all row count, early row count, held-out row count and first held-out row. Show the exact output: {{out:all rows: 7\\nfirst rows: 3\\nheld-out rows: 4\\nfirst held-out: {'a': 1, 'b': 1, 'c': 0, 'label': 1} }}.",
    "expected": "all rows: 7\nfirst rows: 3\nheld-out rows: 4\nfirst held-out: {'a': 1, 'b': 1, 'c': 0, 'label': 1}",
    "hint": "Use blend[:3] for train and blend[3:] for held_out. Print len(blend), len(train), len(held_out) and held_out[0].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train = blend\[:3\])(?=[^]*held_out = blend\[3:\])(?=[^]*print\("all rows:", len\(blend\)\))(?=[^]*print\("first rows:", len\(train\)\))(?=[^]*print\("held-out rows:", len\(held_out\)\))(?=[^]*print\("first held-out:", held_out\[0\]\))/,
      "message": "Split the seven blend into first 3 and held-out last 4, then print the sizes and the first held-out row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "score held-out rows",
    "ref": {
      "title": "single and combined scores",
      "text": "Score each single model and the combined vote on the held-out rows only. A score is the fraction of rows answered correctly, rounded to two places.",
      "code": "right = 3\nrows = 4\nprint(round(right / rows, 2))",
      "line": "Score each single model and the combined vote on the held-out rows only"
    },
    "lesson": {
      "lead": "Score the models on rows they never saw. Use the held-out slice only. Count correct answers for model a, b, c and for the majority vote. Print the three single scores, the best single score and the combined vote score.",
      "steps": [
        "Take held_out = rows[4:].",
        "Count correct answers for each model and for the vote inside model_scores(rows).",
        "Print the single scores list, the best single score, the combined score and the row count."
      ],
      "code": "rows = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0}\n]\ndef model_scores(rows):\n    right = [0, 0, 0]\n    vote_right = 0\n    for main_quilt in rows:\n        answers = [main_quilt[\"a\"], main_quilt[\"b\"], main_quilt[\"c\"]]\n        main_patchwork = {}\n        for lab in answers:\n            main_patchwork[lab] = main_patchwork.get(lab, 0) + 1\n        voted = max(sorted(main_patchwork), key=lambda main_braid: main_patchwork[main_braid])\n        for main_mesh in range(3):\n            if answers[main_mesh] == main_quilt[\"label\"]:\n                right[main_mesh] = right[main_mesh] + 1\n        if voted == main_quilt[\"label\"]:\n            vote_right = vote_right + 1\n    n = len(rows)\n    singles = [round(raw_crowd / n, 2) for raw_crowd in right]\n    best = max(singles)\n    vote_score = round(vote_right / n, 2)\n    return singles, best, vote_score\nheld_out = rows[4:]\nsingles, best, vote_score = model_scores(held_out)\nprint(\"single scores:\", singles)\nprint(\"best single:\", best)\nprint(\"combined:\", vote_score)\nprint(\"rows:\", len(held_out))",
      "tip": "On the 4 held-out rows each single model scores 0.75 and the vote scores 1.0. The held-out rows contain patterns 101, 011, 110 and 000. Each single model misses one row, while the majority vote gets all 4 right.",
      "output": "single scores: [0.75, 0.75, 0.75]\nbest single: 0.75\ncombined: 1.0\nrows: 4\n"
    },
    "task": "Use the seven fixed fusion from lesson nineteen. Write {{fn:model_scores}} to return the three single scores, the best single score and the majority vote score on a set of fusion. Score only {{v:held_out}} = {{v:fusion}}[{{n:3}}:]. Print the single scores, best single score, combined score and row count. Show the exact output: {{out:single scores: [0.5, 0.5, 0.5]\\nbest single: 0.5\\ncombined: 0.75\\nrows: 4}}.",
    "expected": "single scores: [0.5, 0.5, 0.5]\nbest single: 0.5\ncombined: 0.75\nrows: 4",
    "hint": "Inside model_scores count correct answers for a, b, c and the dict vote, divide each by len(fusion) and round to two places. Return the list of single scores, max(singles) and the vote score. Print the four values for held_out.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def model_scores\(fusion\):)(?=[^]*answers = \[r\["a"\], r\["b"\], r\["c"\]\])(?=[^]*voted = max\(sorted\(counts\), key=lambda k: counts\[k\]\))(?=[^]*singles = \[round\(x \/ n, 2\) for x in right\])(?=[^]*best = max\(singles\))(?=[^]*vote_score = round\(vote_right \/ n, 2\))(?=[^]*return singles, best, vote_score)(?=[^]*held_out = fusion\[3:\])(?=[^]*singles, best, vote_score = model_scores\(held_out\))(?=[^]*print\("single scores:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined:", vote_score\))(?=[^]*print\("rows:", len\(held_out\)\))/,
      "message": "Score each single model and the combined vote on the held-out fusion and print the scores and row count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "one report line",
    "ref": {
      "title": "short held-out report",
      "text": "A good report is short and complete. One line holds the row count, the best single score and the combined score.",
      "code": "rows = 4\nsingle = 0.75\ncombined = 1.0\nprint(\"rows:\", rows, \"single:\", single, \"combined:\", combined)",
      "line": "A good report is short and complete"
    },
    "lesson": {
      "lead": "The held-out report fits on one line. Print rows, single and combined with labels. Use the best single score for single and the vote score for combined. The same line shape works for every held-out check.",
      "steps": [
        "Score the held-out rows with model_scores(rows).",
        "Set single to best and combined to vote_score.",
        "Print rows, single and combined on one line."
      ],
      "code": "rows = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0}\n]\ndef model_scores(rows):\n    raw_jury = [0, 0, 0]\n    vote_right = 0\n    for raw_team in rows:\n        answers = [raw_team[\"a\"], raw_team[\"b\"], raw_team[\"c\"]]\n        raw_crew = {}\n        for lab in answers:\n            raw_crew[lab] = raw_crew.get(lab, 0) + 1\n        voted = max(sorted(raw_crew), key=lambda raw_troupe: raw_crew[raw_troupe])\n        for raw_cast in range(3):\n            if answers[raw_cast] == raw_team[\"label\"]:\n                raw_jury[raw_cast] = raw_jury[raw_cast] + 1\n        if voted == raw_team[\"label\"]:\n            vote_right = vote_right + 1\n    n = len(rows)\n    singles = [round(raw_flock / n, 2) for raw_flock in raw_jury]\n    best = max(singles)\n    vote_score = round(vote_right / n, 2)\n    return singles, best, vote_score\nheld_out = rows[4:]\nsingles, best, vote_score = model_scores(held_out)\nprint(\"rows:\", len(held_out), \"single:\", best, \"combined:\", vote_score)",
      "tip": "The line reads rows: 4 single: 0.75 combined: 1.0. It gives the reader the three facts they need: how many rows were checked, what the best single model got and what the combined vote got. Keep the row count next to the scores.",
      "output": "rows: 4 single: 0.75 combined: 1.0\n"
    },
    "task": "Use the seven fixed alloy from lesson nineteen. Write {{fn:model_scores}} as in lesson twenty, score {{v:held_out}} = {{v:alloy}}[{{n:3}}:] and unpack the single list, best single score and vote score. Print one report line with the held-out row count, best single score and combined score. Show the exact output: {{out:rows: 4 single: 0.5 combined: 0.75}}.",
    "expected": "rows: 4 single: 0.5 combined: 0.75",
    "hint": "Call singles, best, vote_score = model_scores(held_out) and print \"rows:\", len(held_out), \"single:\", best, \"combined:\", vote_score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def model_scores\(alloy\):)(?=[^]*held_out = alloy\[3:\])(?=[^]*singles, best, vote_score = model_scores\(held_out\))(?=[^]*print\("rows:", len\(held_out\), "single:", best, "combined:", vote_score\))/,
      "message": "Score the held-out alloy and print one short report line with alloy, single score and combined score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "when combining fails",
    "ref": {
      "title": "combining does not help",
      "text": "Combining is not always better. If two models often vote together on the wrong answer, the vote can score lower than one careful model alone.",
      "code": "single = 0.75\ncombined = 0.5\nprint(\"helps:\", combined > single)",
      "line": "Combining is not always better"
    },
    "lesson": {
      "lead": "Look at a held-out set where combining does not help. Score the single models and the vote with model_scores(rows). Print the three single scores, the best single score, the combined score and whether combined is greater than best. A False result is a useful finding, not a failure.",
      "steps": [
        "Score the 4 fixed rows with model_scores(rows).",
        "Print the single scores list and the best single score.",
        "Print combined and print combining helps as combined > best."
      ],
      "code": "rows = [\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 0}\n]\ndef model_scores(rows):\n    right = [0, 0, 0]\n    vote_right = 0\n    for raw_swarm in rows:\n        answers = [raw_swarm[\"a\"], raw_swarm[\"b\"], raw_swarm[\"c\"]]\n        raw_hive = {}\n        for lab in answers:\n            raw_hive[lab] = raw_hive.get(lab, 0) + 1\n        voted = max(sorted(raw_hive), key=lambda raw_squad: raw_hive[raw_squad])\n        for raw_staff in range(3):\n            if answers[raw_staff] == raw_swarm[\"label\"]:\n                right[raw_staff] = right[raw_staff] + 1\n        if voted == raw_swarm[\"label\"]:\n            vote_right = vote_right + 1\n    n = len(rows)\n    singles = [round(raw_force / n, 2) for raw_force in right]\n    best = max(singles)\n    vote_score = round(vote_right / n, 2)\n    return singles, best, vote_score\nsingles, best, vote_score = model_scores(rows)\nprint(\"single scores:\", singles)\nprint(\"best single:\", best)\nprint(\"combined:\", vote_score)\nprint(\"combining helps:\", vote_score > best)",
      "tip": "Model a gets 3 of 4 right for 0.75, while the vote gets only 2 of 4 for 0.5. On rows 3 and 4, two models vote the wrong way and beat the one model that is right. The report says combining helps: False.",
      "output": "single scores: [0.75, 0.5, 0.25]\nbest single: 0.75\ncombined: 0.5\ncombining helps: False\n"
    },
    "task": "Set {{v:rows}} to four fixed rows with {{v:a}}, {{v:mosaic}}, {{v:medley}} and label: ({{n:1}}, {{n:1}}, {{n:0}}) label {{n:1}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:0}}; ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}. Write {{fn:model_scores}} as in lesson twenty and score these rows. Print the single scores, best single score, combined score and whether combining beats the best single model. Show the exact output: {{out:single scores: [1.0, 0.5, 0.5]\\nbest single: 1.0\\ncombined: 0.75\\ncombining helps: false}}.",
    "expected": "single scores: [1.0, 0.5, 0.5]\nbest single: 1.0\ncombined: 0.75\ncombining helps: false",
    "hint": "Use the same model_scores helper. Print singles, best and vote_score, then print vote_score > best as the boolean result.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def model_scores\(rows\):)(?=[^]*singles, best, vote_score = model_scores\(rows\))(?=[^]*print\("single scores:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined:", vote_score\))(?=[^]*print\("combining helps:", vote_score > best\))/,
      "message": "Score the four rows, compare the best single model with the combined vote and print the honest result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "check the held-out drop",
    "ref": {
      "title": "early rows and held-out rows",
      "text": "Scores on the first rows can look better than scores on held-out rows. That gap is a warning.",
      "code": "early = 1.0\nheld_out = 0.5\nprint(\"early:\", early, \"held-out:\", held_out)",
      "line": "Scores on the first rows can look better than scores on held-out rows"
    },
    "lesson": {
      "lead": "Score the early slice and the held-out slice separately. Use the first 4 rows for early and the last 4 rows for held-out. Print the best single score and the vote score for each slice, then print whether the vote holds up on the held-out rows.",
      "steps": [
        "Split rows[:4] as early and rows[4:] as held_out.",
        "Score both slices with model_scores(rows) and unpack the results.",
        "Print the early best and vote scores, the held-out best and vote scores, and holds up."
      ],
      "code": "rows = [\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 0, \"c\": 0, \"label\": 0},\n    {\"a\": 1, \"b\": 1, \"c\": 1, \"label\": 1},\n    {\"a\": 1, \"b\": 1, \"c\": 0, \"label\": 1},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 1},\n    {\"a\": 0, \"b\": 1, \"c\": 1, \"label\": 0},\n    {\"a\": 1, \"b\": 0, \"c\": 1, \"label\": 0}\n]\ndef model_scores(rows):\n    raw_bundle = [0, 0, 0]\n    vote_right = 0\n    for raw_blend in rows:\n        answers = [raw_blend[\"a\"], raw_blend[\"b\"], raw_blend[\"c\"]]\n        raw_fusion = {}\n        for lab in answers:\n            raw_fusion[lab] = raw_fusion.get(lab, 0) + 1\n        voted = max(sorted(raw_fusion), key=lambda raw_mosaic: raw_fusion[raw_mosaic])\n        for raw_medley in range(3):\n            if answers[raw_medley] == raw_blend[\"label\"]:\n                raw_bundle[raw_medley] = raw_bundle[raw_medley] + 1\n        if voted == raw_blend[\"label\"]:\n            vote_right = vote_right + 1\n    n = len(rows)\n    singles = [round(raw_collage / n, 2) for raw_collage in raw_bundle]\n    best = max(singles)\n    vote_score = round(vote_right / n, 2)\n    return singles, best, vote_score\nearly = rows[:4]\nheld_out = rows[4:]\nearly_singles, early_best, early_vote = model_scores(early)\nheld_singles, held_best, held_vote = model_scores(held_out)\nprint(\"early best:\", early_best, \"vote:\", early_vote)\nprint(\"held-out best:\", held_best, \"vote:\", held_vote)\nprint(\"holds up:\", held_vote >= held_best)",
      "tip": "On the early 4 rows every model and the vote score 1.0. On the held-out 4 rows the best single model scores 0.75 and the vote scores only 0.5. The same vote looked perfect early and failed on new rows, so holds up is False.",
      "output": "early best: 1.0 vote: 1.0\nheld-out best: 0.75 vote: 0.5\nholds up: False\n"
    },
    "task": "Use six fixed patchwork: early patchwork: ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}} and the held-out patchwork: ({{n:1}}, {{n:1}}, {{n:0}}) label {{n:1}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:0}}. Each row has {{v:a}}, {{v:collage}}, {{v:quilt}} and {{v:label}}. Write {{fn:model_scores}} as in lesson twenty. Split {{v:early}} = {{v:patchwork}}[:{{n:3}}] and {{v:held_out}} = {{v:patchwork}}[{{n:3}}:], score both slices, and print the best single and vote scores for each slice plus whether the vote holds up on held-out patchwork. Show the exact output: {{out:early best: 1.0 vote: 1.0\\nheld-out best: 1.0 vote: 0.67\\nholds up: false}}.",
    "expected": "early best: 1.0 vote: 1.0\nheld-out best: 1.0 vote: 0.67\nholds up: false",
    "hint": "Unpack singles, best and vote for each slice. Print the two early values and the two held-out values. Check held_vote >= held_best for holds up.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def model_scores\(patchwork\):)(?=[^]*early = patchwork\[:3\])(?=[^]*held_out = patchwork\[3:\])(?=[^]*early_singles, early_best, early_vote = model_scores\(early\))(?=[^]*held_singles, held_best, held_vote = model_scores\(held_out\))(?=[^]*print\("early best:", early_best, "vote:", early_vote\))(?=[^]*print\("held-out best:", held_best, "vote:", held_vote\))(?=[^]*print\("holds up:", held_vote >= held_best\))/,
      "message": "Score the early slice and the held-out slice, print both results and check whether the vote holds up on the held-out patchwork.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "held-out check challenge",
    "intro": "No new words. Run a held-out check on fresh fixed mesh: score each single model and the vote on the last 4 mesh and print a short report.",
    "task": "Use these eight fixed mesh with {{v:a}}, {{v:weave}}, {{v:braid}} and {{v:label}}: ({{n:0}}, {{n:0}}, {{n:0}}) label {{n:0}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:0}}) label {{n:1}}; ({{n:1}}, {{n:0}}, {{n:1}}) label {{n:1}}; ({{n:0}}, {{n:1}}, {{n:1}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:0}}) label {{n:1}}; ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}}. Split {{v:held_out}} = {{v:mesh}}[{{n:4}}:]. Write {{fn:model_scores}} to count each single model and the vote on a set of mesh and return singles, best and vote score. Score held-out mesh only and print the held-out count, single scores, best single score, combined score and combined report string, then the closing report line. Show the exact output: {{out:held-out rows: 4\\nsingle scores: [0.5, 0.5, 0.5]\\nbest single: 0.5\\ncombined: 0.75\\nreport: rows 4 single 0.5 combined 0.75\\nwhat you built: a held-out check on rows the weights never saw, with the single score, the combined score and the row count in one honest report.}}.",
    "expected": "held-out rows: 4\nsingle scores: [0.5, 0.5, 0.5]\nbest single: 0.5\ncombined: 0.75\nreport: rows 4 single 0.5 combined 0.75\nwhat you built: a held-out check on rows the weights never saw, with the single score, the combined score and the row count in one honest report.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def model_scores\(mesh\):)(?=[^]*singles = \[round\(x \/ n, 2\) for x in right\])(?=[^]*return singles, best, vote_score)(?=[^]*held_out = mesh\[4:\])(?=[^]*singles, best, vote_score = model_scores\(held_out\))(?=[^]*print\("held-out rows:", len\(held_out\)\))(?=[^]*print\("single scores:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined:", vote_score\))(?=[^]*print\("report:", "rows " \+ str\(len\(held_out\)\) \+ " single " \+ str\(best\) \+ " combined " \+ str\(vote_score\)\))(?=[^]*print\("what you built: a held-out check on rows the weights never saw, with the single score, the combined score and the row count in one honest report\."\))/,
      "message": "Score the single models and the combined vote on the last 4 fixed mesh and print the held-out report.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "held-out number error",
    "ref": {
      "title": "single and combined errors",
      "text": "For a number answer, score with the average error. Take the absolute difference between each guess and the true number, add them and divide by the row count.",
      "code": "error = abs(5.2 - 5.5)\nprint(round(error, 2))",
      "line": "For a number answer, score with the average error"
    },
    "lesson": {
      "lead": "The job is to score number models on held-out rows. Use the weighted average with weights [0.1, 0.6, 0.3]. Write number_scores(rows, weights) to return the three single errors, the best single error and the combined error. A lower error means a better answer.",
      "steps": [
        "For each model key g1, g2 and g3, compute the average absolute error.",
        "Compute the weighted prediction and its average absolute error.",
        "Print the single errors, the best single error, the combined error and whether combining helps."
      ],
      "code": "rows = [\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\ndef number_scores(rows, weights):\n    n = len(rows)\n    singles = []\n    for key in [\"g1\", \"g2\", \"g3\"]:\n        err = sum(abs(raw_quilt[key] - raw_quilt[\"actual\"]) for raw_quilt in rows) / n\n        singles.append(round(err, 2))\n    combined = 0.0\n    for raw_quilt in rows:\n        pred = raw_quilt[\"g1\"] * weights[0] + raw_quilt[\"g2\"] * weights[1] + raw_quilt[\"g3\"] * weights[2]\n        combined = combined + abs(pred - raw_quilt[\"actual\"])\n    combined = round(combined / n, 2)\n    return singles, min(singles), combined\nweights = [0.1, 0.6, 0.3]\nsingles, best, combined = number_scores(rows, weights)\nprint(\"single errors:\", singles)\nprint(\"best single:\", best)\nprint(\"combined error:\", combined)\nprint(\"helps:\", combined < best)",
      "tip": "The single errors are 3.5, 0.75 and 1.5, so the best single error is 0.75. The weighted average has an error of 0.4, which is lower. Combining helps on these number rows because the better model has the bigger weight and its partners pull the odd miss back.",
      "output": "single errors: [3.5, 0.75, 1.5]\nbest single: 0.75\ncombined error: 0.4\nhelps: True\n"
    },
    "task": "Use these four fixed number rows with {{v:g1}}, {{v:g2}}, {{v:g3}} and {{v:actual}}: {{v:g1}} {{n:8}}, {{v:g2}} {{n:2}}, {{v:g3}} {{n:6}}, actual {{n:4}}; {{v:g1}} {{n:5}}, {{v:g2}} {{n:7}}, {{v:g3}} {{n:4}}, actual {{n:6}}; {{v:g1}} {{n:9}}, {{v:g2}} {{n:8}}, {{v:g3}} {{n:2}}, actual {{n:7.5}}; {{v:g1}} {{n:3}}, {{v:g2}} {{n:5}}, {{v:g3}} {{n:7}}, actual {{n:5}}. Use weights [{{n:0.2}}, {{n:0.5}}, {{n:0.3}}]. Write {{fn:number_scores}} to return the rounded average absolute error for each single model, the best single error and the weighted average error. Print the single errors, best single error, combined error and whether combining helps. Show the exact output: {{out:single errors: [2.12, 0.88, 2.88]\\nbest single: 0.88\\ncombined error: 0.5\\nhelps: true}}.",
    "expected": "single errors: [2.12, 0.88, 2.88]\nbest single: 0.88\ncombined error: 0.5\nhelps: true",
    "hint": "For each model key sum abs(r[key] - r[\"actual\"]) and divide by len(rows). For combined use g1 * weights[0] + g2 * weights[1] + g3 * weights[2]. Print the errors and combined < best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def number_scores\(rows, weights\):)(?=[^]*err = sum\(abs\(r\[key\] - r\["actual"\]\) for r in rows\) \/ n)(?=[^]*singles\.append\(round\(err, 2\)\))(?=[^]*pred = r\["g1"\] \* weights\[0\] \+ r\["g2"\] \* weights\[1\] \+ r\["g3"\] \* weights\[2\])(?=[^]*combined = round\(combined \/ n, 2\))(?=[^]*return singles, min\(singles\), combined)(?=[^]*weights = \[0\.2, 0\.5, 0\.3\])(?=[^]*singles, best, combined = number_scores\(rows, weights\))(?=[^]*print\("single errors:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined error:", combined\))(?=[^]*print\("helps:", combined < best\))/,
      "message": "Compute the single and weighted number errors on the fixed rows and compare the best single model with the combined answer.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "number report line",
    "ref": {
      "title": "number report line",
      "text": "A number report line uses error, not accuracy. Lower is better.",
      "code": "rows = 4\nsingle = 0.75\ncombined = 0.4\nprint(\"rows:\", rows, \"single error:\", single, \"combined error:\", combined)",
      "line": "A number report line uses error, not accuracy"
    },
    "lesson": {
      "lead": "Print a short number report on one line. Use the fixed weights [0.1, 0.6, 0.3] and number_scores(rows, weights). Print rows, single error and combined error. Read the line as: on this many rows, the best single model had this error and the combined answer had that error.",
      "steps": [
        "Score the four rows with number_scores(rows, weights).",
        "Keep best as the single error and combined as the combined error.",
        "Print rows, single error and combined error on one line."
      ],
      "code": "rows = [\n    {\"g1\": 8, \"g2\": 4, \"g3\": 6, \"actual\": 5.0},\n    {\"g1\": 6, \"g2\": 5, \"g3\": 7, \"actual\": 5.5},\n    {\"g1\": 4, \"g2\": 6, \"g3\": 8, \"actual\": 6.5},\n    {\"g1\": 2, \"g2\": 7, \"g3\": 9, \"actual\": 7.5}\n]\ndef number_scores(rows, weights):\n    n = len(rows)\n    singles = []\n    for raw_patchwork in [\"g1\", \"g2\", \"g3\"]:\n        err = sum(abs(raw_weave[raw_patchwork] - raw_weave[\"actual\"]) for raw_weave in rows) / n\n        singles.append(round(err, 2))\n    combined = 0.0\n    for raw_weave in rows:\n        pred = raw_weave[\"g1\"] * weights[0] + raw_weave[\"g2\"] * weights[1] + raw_weave[\"g3\"] * weights[2]\n        combined = combined + abs(pred - raw_weave[\"actual\"])\n    combined = round(combined / n, 2)\n    return singles, min(singles), combined\nweights = [0.1, 0.6, 0.3]\nsingles, best, combined = number_scores(rows, weights)\nprint(\"rows:\", len(rows), \"single error:\", best, \"combined error:\", combined)",
      "tip": "On these four rows the best single error is 0.62 and the combined error is 0.18. The report line keeps the row count next to the errors so a reader can judge the size of the check. Lower errors are better.",
      "output": "rows: 4 single error: 0.62 combined error: 0.18\n"
    },
    "task": "Use these four fixed number rows: {{v:g1}} {{n:9}}, {{v:g2}} {{n:5}}, {{v:g3}} {{n:7}}, actual {{n:6}}; {{v:g1}} {{n:7}}, {{v:g2}} {{n:6}}, {{v:g3}} {{n:8}}, actual {{n:6.5}}; {{v:g1}} {{n:5}}, {{v:g2}} {{n:7}}, {{v:g3}} {{n:9}}, actual {{n:7.5}}; {{v:g1}} {{n:3}}, {{v:g2}} {{n:8}}, {{v:g3}} {{n:5}}, actual {{n:8}}. Use weights [{{n:0.1}}, {{n:0.6}}, {{n:0.3}}]. Write {{fn:number_scores}} as in lesson twenty-five and score these rows. Print one report line with the row count, best single error and combined error. Show the exact output: {{out:rows: 4 single error: 0.5 combined error: 0.42}}.",
    "expected": "rows: 4 single error: 0.5 combined error: 0.42",
    "hint": "Call singles, best, combined = number_scores(rows, weights) and print \"rows:\", len(rows), \"single error:\", best, \"combined error:\", combined.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def number_scores\(rows, weights\):)(?=[^]*weights = \[0\.1, 0\.6, 0\.3\])(?=[^]*singles, best, combined = number_scores\(rows, weights\))(?=[^]*print\("rows:", len\(rows\), "single error:", best, "combined error:", combined\))/,
      "message": "Score the four rows and print one short number report line with rows, single error and combined error.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "when averaging fails",
    "ref": {
      "title": "weighted average can lose",
      "text": "A weighted average can be worse than one careful model. If a trusted low-weight partner is far from the truth on every row, the weighted average is pulled away.",
      "code": "single = 0.0\ncombined = 1.23\nprint(\"helps:\", combined < single)",
      "line": "A weighted average can be worse than one careful model"
    },
    "lesson": {
      "lead": "A weighted average can lose to the best single model. Here model g2 is exactly right on every row, but the other two models pull the weighted average away. Score all models, print the errors and print whether combined is lower than best. A False answer belongs in the report.",
      "steps": [
        "Score the four rows with number_scores(rows, weights) and weights [0.1, 0.6, 0.3].",
        "Print the single errors and the best single error.",
        "Print the combined error and combining helps as combined < best."
      ],
      "code": "rows = [\n    {\"g1\": 10, \"g2\": 5, \"g3\": 1, \"actual\": 5.0},\n    {\"g1\": 9, \"g2\": 6, \"g3\": 2, \"actual\": 6.0},\n    {\"g1\": 8, \"g2\": 7, \"g3\": 1, \"actual\": 7.0},\n    {\"g1\": 10, \"g2\": 8, \"g3\": 2, \"actual\": 8.0}\n]\ndef number_scores(rows, weights):\n    n = len(rows)\n    singles = []\n    for raw_braid in [\"g1\", \"g2\", \"g3\"]:\n        err = sum(abs(raw_mesh[raw_braid] - raw_mesh[\"actual\"]) for raw_mesh in rows) / n\n        singles.append(round(err, 2))\n    combined = 0.0\n    for raw_mesh in rows:\n        pred = raw_mesh[\"g1\"] * weights[0] + raw_mesh[\"g2\"] * weights[1] + raw_mesh[\"g3\"] * weights[2]\n        combined = combined + abs(pred - raw_mesh[\"actual\"])\n    combined = round(combined / n, 2)\n    return singles, min(singles), combined\nweights = [0.1, 0.6, 0.3]\nsingles, best, combined = number_scores(rows, weights)\nprint(\"single errors:\", singles)\nprint(\"best single:\", best)\nprint(\"combined error:\", combined)\nprint(\"combining helps:\", combined < best)",
      "tip": "Model g2 has error 0.0, so the best single error is 0.0. The weighted average has error 1.23 because g1 and g3 pull it away from the true numbers. Combining helps is False. This is a real result and the report must show it honestly.",
      "output": "single errors: [2.75, 0.0, 5.0]\nbest single: 0.0\ncombined error: 1.23\ncombining helps: False\n"
    },
    "task": "Use these four fixed number rows: {{v:g1}} {{n:9}}, {{v:g2}} {{n:4}}, {{v:g3}} {{n:1}}, actual {{n:4}}; {{v:g1}} {{n:8}}, {{v:g2}} {{n:5}}, {{v:g3}} {{n:2}}, actual {{n:5}}; {{v:g1}} {{n:7}}, {{v:g2}} {{n:6}}, {{v:g3}} {{n:1}}, actual {{n:6}}; {{v:g1}} {{n:9}}, {{v:g2}} {{n:7}}, {{v:g3}} {{n:2}}, actual {{n:7}}. Use weights [{{n:0.2}}, {{n:0.5}}, {{n:0.3}}]. Write {{fn:number_scores}} as in lesson twenty-five and score these rows. Print the single errors, best single error, combined error and whether combining helps. Show the exact output: {{out:single errors: [2.75, 0.0, 4.0]\\nbest single: 0.0\\ncombined error: 0.7\\ncombining helps: false}}.",
    "expected": "single errors: [2.75, 0.0, 4.0]\nbest single: 0.0\ncombined error: 0.7\ncombining helps: false",
    "hint": "Use number_scores with the given weights and print singles, best, combined and combined < best. Notice that the best single model can beat the weighted average.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def number_scores\(rows, weights\):)(?=[^]*weights = \[0\.2, 0\.5, 0\.3\])(?=[^]*singles, best, combined = number_scores\(rows, weights\))(?=[^]*print\("single errors:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined error:", combined\))(?=[^]*print\("combining helps:", combined < best\))/,
      "message": "Score the four number rows, compare the combined error with the best single error and print the honest result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "weights before held-out",
    "ref": {
      "title": "weights set before testing",
      "text": "Set the weights from the score table before you look at the held-out rows. Use the first four rows as the earlier rows and the last four rows as held out.",
      "code": "scores = [1, 6, 3]\nweights = [round(next_jury / sum(scores), 2) for next_jury in scores]\nprint(weights, round(sum(weights), 2))",
      "line": "Set the weights from the score table before you look at the held-out rows"
    },
    "lesson": {
      "lead": "Weights come from the fixed score table, never from the held-out rows. Use scores [1, 6, 3] to get weights [0.1, 0.6, 0.3]. Split off the last 4 rows as held_out before scoring. Then use number_scores(held_out, weights) and print the weights, the held-out size, the errors and whether combining helps.",
      "steps": [
        "Build weights from scores [1, 6, 3] and split held_out = rows[4:].",
        "Score only held_out with number_scores(held_out, weights).",
        "Print weights, weight sum, held-out rows, single errors, best single, combined error and helps."
      ],
      "code": "rows = [\n    {\"g1\": 6, \"g2\": 5, \"g3\": 9, \"actual\": 5.0},\n    {\"g1\": 4, \"g2\": 7, \"g3\": 3, \"actual\": 6.0},\n    {\"g1\": 9, \"g2\": 6, \"g3\": 2, \"actual\": 6.5},\n    {\"g1\": 2, \"g2\": 8, \"g3\": 4, \"actual\": 7.0},\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\ndef number_scores(rows, weights):\n    n = len(rows)\n    singles = []\n    for next_crowd in [\"g1\", \"g2\", \"g3\"]:\n        err = sum(abs(next_panel[next_crowd] - next_panel[\"actual\"]) for next_panel in rows) / n\n        singles.append(round(err, 2))\n    combined = 0.0\n    for next_panel in rows:\n        pred = next_panel[\"g1\"] * weights[0] + next_panel[\"g2\"] * weights[1] + next_panel[\"g3\"] * weights[2]\n        combined = combined + abs(pred - next_panel[\"actual\"])\n    combined = round(combined / n, 2)\n    return singles, min(singles), combined\nscores = [1, 6, 3]\nweights = [round(next_council / sum(scores), 2) for next_council in scores]\nheld_out = rows[4:]\nsingles, best, combined = number_scores(held_out, weights)\nprint(\"weights:\", weights, \"sum:\", round(sum(weights), 2))\nprint(\"held-out rows:\", len(held_out))\nprint(\"single errors:\", singles)\nprint(\"best single:\", best)\nprint(\"combined error:\", combined)\nprint(\"helps:\", combined < best)",
      "tip": "The weights are [0.1, 0.6, 0.3] and add to 1.0. The held-out slice has 4 rows. On those rows the best single error is 0.75 and the combined error is 0.4. The weights never saw the held-out rows, so the comparison is fair.",
      "output": "weights: [0.1, 0.6, 0.3] sum: 1.0\nheld-out rows: 4\nsingle errors: [3.5, 0.75, 1.5]\nbest single: 0.75\ncombined error: 0.4\nhelps: True\n"
    },
    "task": "Use eight fixed number my_crowd: the first four are {{v:g1}} {{n:7}}, {{v:g2}} {{n:2}}, {{v:g3}} {{n:5}}, actual {{n:3}}; {{v:g1}} {{n:3}}, {{v:g2}} {{n:6}}, {{v:g3}} {{n:4}}, actual {{n:5.5}}; {{v:g1}} {{n:8}}, {{v:g2}} {{n:5}}, {{v:g3}} {{n:1}}, actual {{n:5}}; {{v:g1}} {{n:2}}, {{v:g2}} {{n:7}}, {{v:g3}} {{n:3}}, actual {{n:6.5}}; the last four are {{v:g1}} {{n:8}}, {{v:g2}} {{n:2}}, {{v:g3}} {{n:6}}, actual {{n:4}}; {{v:g1}} {{n:5}}, {{v:g2}} {{n:7}}, {{v:g3}} {{n:4}}, actual {{n:6}}; {{v:g1}} {{n:9}}, {{v:g2}} {{n:8}}, {{v:g3}} {{n:2}}, actual {{n:7.5}}; {{v:g1}} {{n:3}}, {{v:g2}} {{n:5}}, {{v:g3}} {{n:7}}, actual {{n:5}}. Use {{v:scores}} = [{{n:1}}, {{n:6}}, {{n:3}}] and build rounded weights from those scores. Split {{v:held_out}} = {{v:my_crowd}}[{{n:4}}:] and score only held-out my_crowd with {{fn:number_scores}}. Print the weights and sum, held-out count, single errors, best single error, combined error and whether combining helps. Show the exact output: {{out:weights: [0.1, 0.6, 0.3] sum: 1.0\\nheld-out rows: 4\\nsingle errors: [2.12, 0.88, 2.88]\\nbest single: 0.88\\ncombined error: 0.48\\nhelps: true}}.",
    "expected": "weights: [0.1, 0.6, 0.3] sum: 1.0\nheld-out rows: 4\nsingle errors: [2.12, 0.88, 2.88]\nbest single: 0.88\ncombined error: 0.48\nhelps: true",
    "hint": "Do not build weights from held_out. Build weights from scores, then slice my_crowd[4:] and pass only that slice to number_scores. Print weights, round(sum(weights), 2), len(held_out), the errors and combined < best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def number_scores\(my_crowd, weights\):)(?=[^]*scores = \[1, 6, 3\])(?=[^]*weights = \[round\(s \/ sum\(scores\), 2\) for s in scores\])(?=[^]*held_out = my_crowd\[4:\])(?=[^]*singles, best, combined = number_scores\(held_out, weights\))(?=[^]*print\("weights:", weights, "sum:", round\(sum\(weights\), 2\)\))(?=[^]*print\("held-out rows:", len\(held_out\)\))(?=[^]*print\("single errors:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("combined error:", combined\))(?=[^]*print\("helps:", combined < best\))/,
      "message": "Build fixed weights from the score table, score only the last 4 my_crowd and print the weights and held-out errors.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "the honest report",
    "ref": {
      "title": "rows and both errors",
      "text": "An honest report gives the row count, the single error and the combined error, plus a plain helps result. The same report works when combining helps and when it does not.",
      "code": "rows = 4\nsingle = 0.75\ncombined = 0.4\nprint(\"rows:\", rows, \"single error:\", single, \"combined error:\", combined, \"helps:\", combined < single)",
      "line": "An honest report gives the row count, the single error and the combined error, plus a plain…"
    },
    "lesson": {
      "lead": "The honest report for numbers has four parts: rows, single error, combined error and helps. Score the held-out last 4 rows with the fixed weights from the score table. Print all four parts on one line, with the weights sum checked as 1.0 before the line.",
      "steps": [
        "Build weights [0.1, 0.6, 0.3] and check that their rounded sum is 1.0.",
        "Split held_out = rows[4:] and score it with number_scores.",
        "Print weights ok, then one report line with rows, single error, combined error and helps."
      ],
      "code": "rows = [\n    {\"g1\": 6, \"g2\": 5, \"g3\": 9, \"actual\": 5.0},\n    {\"g1\": 4, \"g2\": 7, \"g3\": 3, \"actual\": 6.0},\n    {\"g1\": 9, \"g2\": 6, \"g3\": 2, \"actual\": 6.5},\n    {\"g1\": 2, \"g2\": 8, \"g3\": 4, \"actual\": 7.0},\n    {\"g1\": 10, \"g2\": 4, \"g3\": 6, \"actual\": 5.5},\n    {\"g1\": 3, \"g2\": 8, \"g3\": 7, \"actual\": 7.5},\n    {\"g1\": 9, \"g2\": 9, \"g3\": 5, \"actual\": 8.5},\n    {\"g1\": 2, \"g2\": 6, \"g3\": 8, \"actual\": 6.5}\n]\ndef number_scores(rows, weights):\n    n = len(rows)\n    singles = []\n    for next_team in [\"g1\", \"g2\", \"g3\"]:\n        err = sum(abs(next_crew[next_team] - next_crew[\"actual\"]) for next_crew in rows) / n\n        singles.append(round(err, 2))\n    combined = 0.0\n    for next_crew in rows:\n        pred = next_crew[\"g1\"] * weights[0] + next_crew[\"g2\"] * weights[1] + next_crew[\"g3\"] * weights[2]\n        combined = combined + abs(pred - next_crew[\"actual\"])\n    combined = round(combined / n, 2)\n    return singles, min(singles), combined\nweights = [0.1, 0.6, 0.3]\nheld_out = rows[4:]\nsingles, best, combined = number_scores(held_out, weights)\nprint(\"weights ok:\", round(sum(weights), 2) == 1.0)\nprint(\"rows:\", len(held_out), \"single error:\", best, \"combined error:\", combined, \"helps:\", combined < best)",
      "tip": "The weights add to 1.0. The line reports rows: 4 single error: 0.75 combined error: 0.4 helps: True. If the combined error were higher, the same line would end with helps: False. The reader sees the size of the check and both results.",
      "output": "weights ok: True\nrows: 4 single error: 0.75 combined error: 0.4 helps: True\n"
    },
    "task": "Use the eight fixed number my_panel from lesson twenty-eight. Use weights [{{n:0.2}}, {{n:0.5}}, {{n:0.3}}] and check whether their rounded sum is one. Split {{v:held_out}} = {{v:my_panel}}[{{n:4}}:], score held-out my_panel with {{fn:number_scores}}, and print the weight check followed by one report line with my_panel, best single error, combined error and whether combining helps. Show the exact output: {{out:weights ok: true\\nrows: 4 single error: 0.88 combined error: 0.5 helps: true}}.",
    "expected": "weights ok: true\nrows: 4 single error: 0.88 combined error: 0.5 helps: true",
    "hint": "Print round(sum(weights), 2) == 1.0 as the weight check. Unpack best and combined from number_scores(held_out, weights), then print len(held_out), best, combined and combined < best in one print call.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def number_scores\(my_panel, weights\):)(?=[^]*weights = \[0\.2, 0\.5, 0\.3\])(?=[^]*held_out = my_panel\[4:\])(?=[^]*singles, best, combined = number_scores\(held_out, weights\))(?=[^]*print\("weights ok:", round\(sum\(weights\), 2\) == 1\.0\))(?=[^]*print\("rows:", len\(held_out\), "single error:", best, "combined error:", combined, "helps:", combined < best\))/,
      "message": "Check the weights, score the held-out last 4 my_panel and print the honest report line with my_panel and both errors.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "ten number rows held out",
    "intro": "Fresh number rows, fresh weights. Score only the held-out rows.",
    "task": "Use these ten rows ({{v:g1}}, {{v:g2}}, {{v:g3}}, {{v:actual}}): (6, 3, 7, 4.0); (2, 8, 1, 6.5); (9, 4, 2, 6.0); (5, 7, 4, 5.5); (8, 2, 9, 5.0); (3, 6, 5, 5.5); (7, 1, 3, 3.0); (4, 9, 2, 7.0); (6, 8, 1, 7.5); (1, 5, 8, 5.0). Set {{v:scores}} = [{{n:2}}, {{n:7}}, {{n:1}}], build rounded weights from the scores, and split {{v:held_out}} = {{v:rows}}[{{n:6}}:]. Write {{fn:number_scores}} to return the rounded average absolute error for each single guess, the best single error and the weighted error. Score the held-out rows only, then print the weights, weight sum, held-out count, single errors, best single error, combined error, whether combining helps, and a report line with rows, single, combined and helps: {{out:weights: [0.2, 0.7, 0.1]\\nweight sum: 1.0\\nheld-out rows: 4\\nsingle errors: [3.12, 1.12, 3.62]\\nbest single error: 1.12\\ncombined error: 0.5\\nhelps: True\\nreport: rows 4 single 1.12 combined 0.5 helps True}}.",
    "expected": "weights: [0.2, 0.7, 0.1]\nweight sum: 1.0\nheld-out rows: 4\nsingle errors: [3.12, 1.12, 3.62]\nbest single error: 1.12\ncombined error: 0.5\nhelps: True\nreport: rows 4 single 1.12 combined 0.5 helps True",
    "require": {
      "re": /(?=[\s\S]*def\s+number_scores\s*\()(?=[\s\S]*rows\s*\[\s*6\s*:\s*\])(?=[\s\S]*weights\s*=\s*\[)/,
      "message": "Write number_scores(rows, weights), split rows[6:] and build rounded weights from the scores."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project rows and rules",
    "ref": {
      "title": "twelve rows three rules",
      "text": "The small project uses 12 hard-coded rows with x, y, z, label and actual. Three threshold rules give a, b and c for every row.",
      "code": "next_flock = {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5}\nprint(1 if next_flock[\"x\"] >= 3 else 0, 1 if next_flock[\"y\"] >= 4 else 0, 1 if next_flock[\"z\"] >= 2 else 0)",
      "line": "The small project uses 12 hard-coded rows with x, y, z, label and actual"
    },
    "lesson": {
      "lead": "The small project starts with the fixed table. It has 12 rows and each row has x, y, z, label and actual. Write the three threshold rules m1, m2 and m3. Build table with a, b and c added. Print the row count, the first row and the last row.",
      "steps": [
        "Store the 12 fixed rows with x, y, z, label and actual.",
        "Write m1 for x >= 3, m2 for y >= 4 and m3 for z >= 2.",
        "Build table with a, b and c on every row, then print its size, first row and last row."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(next_band):\n    return 1 if next_band[\"x\"] >= 3 else 0\ndef m2(next_band):\n    return 1 if next_band[\"y\"] >= 4 else 0\ndef m3(next_band):\n    return 1 if next_band[\"z\"] >= 2 else 0\ndef vote(labels):\n    next_troupe = {}\n    for lab in labels:\n        next_troupe[lab] = next_troupe.get(lab, 0) + 1\n    return max(sorted(next_troupe), key=lambda lab: next_troupe[lab])\ntable = []\nfor next_band in rows:\n    table.append({\"x\": next_band[\"x\"], \"y\": next_band[\"y\"], \"z\": next_band[\"z\"], \"label\": next_band[\"label\"], \"actual\": next_band[\"actual\"], \"a\": m1(next_band), \"b\": m2(next_band), \"c\": m3(next_band)})\nprint(\"rows:\", len(table))\nprint(\"first:\", table[0])\nprint(\"last:\", table[-1])",
      "tip": "The table has 12 rows. Each row keeps x, y, z, label and actual, then adds the three answers. The first row has a 0, b 0 and c 0. The last row also has a 0, b 0 and c 0. Later lessons add votes, weighted numbers and scores to these same rows.",
      "output": "rows: 12\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 3.0, 'a': 0, 'b': 0, 'c': 0}\nlast: {'x': 2, 'y': 2, 'z': 1, 'label': 0, 'actual': 5.0, 'a': 0, 'b': 0, 'c': 0}\n"
    },
    "task": "Set {{v:rows}} to these twelve fixed rows as dicts with {{v:my_council}}, {{v:my_jury}}, {{v:my_team}}, {{v:label}} and {{v:actual}}: ({{n:1}}, {{n:1}}, {{n:1}}) label {{n:0}} actual {{n:3}}; ({{n:4}}, {{n:1}}, {{n:1}}) label {{n:1}} actual {{n:5}}; ({{n:2}}, {{n:5}}, {{n:1}}) label {{n:1}} actual {{n:5.5}}; ({{n:4}}, {{n:5}}, {{n:1}}) label {{n:1}} actual {{n:8.5}}; ({{n:2}}, {{n:2}}, {{n:3}}) label {{n:1}} actual {{n:5}}; ({{n:4}}, {{n:2}}, {{n:3}}) label {{n:1}} actual {{n:8}}; ({{n:2}}, {{n:5}}, {{n:3}}) label {{n:0}} actual {{n:6}}; ({{n:4}}, {{n:5}}, {{n:3}}) label {{n:0}} actual {{n:9}}; ({{n:2}}, {{n:5}}, {{n:2}}) label {{n:1}} actual {{n:6}}; ({{n:4}}, {{n:5}}, {{n:1}}) label {{n:1}} actual {{n:8}}; ({{n:4}}, {{n:2}}, {{n:2}}) label {{n:1}} actual {{n:7}}; ({{n:4}}, {{n:5}}, {{n:3}}) label {{n:0}} actual {{n:9}}. Write {{fn:m1}} for {{v:my_council}} >= {{n:3}}, {{fn:m2}} for {{v:my_jury}} >= {{n:4}} and {{fn:m3}} for {{v:my_team}} >= {{n:2}}. Build {{v:table}} with the inputs, label, actual and {{v:a}}, {{v:my_crew}}, {{v:my_band}}. Print the row count, first table row, last table row and last actual value. Show the exact output: {{out:rows: 12\\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 3.0, 'a': 0, 'b': 0, 'c': 0}\\nlast: {'x': 4, 'y': 5, 'z': 3, 'label': 0, 'actual': 9.0, 'a': 1, 'b': 1, 'c': 1}\\nlast actual: 9.0}}.",
    "expected": "rows: 12\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 3.0, 'a': 0, 'b': 0, 'c': 0}\nlast: {'x': 4, 'y': 5, 'z': 3, 'label': 0, 'actual': 9.0, 'a': 1, 'b': 1, 'c': 1}\nlast actual: 9.0",
    "hint": "Build each table row with a: m1(r), my_crew: m2(r), my_band: m3(r) and keep actual. Print len(table), table[0], table[-1] and table[-1][\"actual\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*"a": m1\(r\), "b": m2\(r\), "c": m3\(r\))(?=[^]*print\("rows:", len\(table\)\))(?=[^]*print\("first:", table\[0\]\))(?=[^]*print\("last:", table\[-1\]\))(?=[^]*print\("last actual:", table\[-1\]\["actual"\]\))/,
      "message": "Store the 12 task rows with three threshold rules and print the table size, first row, last row and last actual value.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project label vote",
    "ref": {
      "title": "vote rows in project",
      "text": "The small project votes on every row. Count a, b and c in a dict and take the most common label with sorted keys.",
      "code": "answers = [1, 0, 1]\nnext_squad = {}\nfor lab in answers:\n    next_squad[lab] = next_squad.get(lab, 0) + 1\nprint(max(sorted(next_squad), key=lambda next_force: next_squad[next_force]))",
      "line": "The small project votes on every row"
    },
    "lesson": {
      "lead": "Now vote for a label on all 12 rows of the fixed table. Use the dict vote on a, b and c for each row. Collect the votes in order, then print the votes list, the count of 1 votes and the first and last vote.",
      "steps": [
        "Build the 12-row table with a, b and c answers.",
        "For each table row call vote([r[\"a\"], r[\"b\"], r[\"c\"]]) and append it to votes.",
        "Print votes, the number of 1 votes, the first vote and the last vote."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(r):\n    return 1 if r[\"x\"] >= 3 else 0\ndef m2(r):\n    return 1 if r[\"y\"] >= 4 else 0\ndef m3(r):\n    return 1 if r[\"z\"] >= 2 else 0\ndef vote(labels):\n    next_hive = {}\n    for lab in labels:\n        next_hive[lab] = next_hive.get(lab, 0) + 1\n    return max(sorted(next_hive), key=lambda lab: next_hive[lab])\ntable = []\nfor r in rows:\n    table.append({\"a\": m1(r), \"b\": m2(r), \"c\": m3(r)})\nvotes = []\nfor r in table:\n    votes.append(vote([r[\"a\"], r[\"b\"], r[\"c\"]]))\nprint(\"votes:\", votes)\nprint(\"vote ones:\", votes.count(1))\nprint(\"first vote:\", votes[0], \"last vote:\", votes[-1])",
      "tip": "The votes list has one label for each of the 12 rows. Each vote comes from a dict count of the three answers. One vote is 1 when at least two of a, b and c are 1. The last row has three zeros, so the last vote is 0.",
      "output": "votes: [0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0]\nvote ones: 6\nfirst vote: 0 last vote: 0\n"
    },
    "task": "Set {{v:rows}} to the twelve fixed rows from lesson thirty-one. Write {{fn:m1}}, {{fn:m2}}, {{fn:m3}} and {{fn:vote}}. Build {{v:table}} with {{v:a}}, {{v:b}} and {{v:c}} for each row, then build {{v:votes}} by voting on each table row. Print the votes list, number of ones, first and last vote, and rows voted. Show the exact output: {{out:votes: [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1]\\nvote ones: 8\\nfirst vote: 0 last vote: 1\\nrows voted: 12}}.",
    "expected": "votes: [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1]\nvote ones: 8\nfirst vote: 0 last vote: 1\nrows voted: 12",
    "hint": "Append vote([r[\"a\"], r[\"b\"], r[\"c\"]]) for each row in table. Print votes, votes.count(1), votes[0], votes[-1] and len(votes).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def vote\(labels\):)(?=[^]*return max\(sorted\(counts\), key=lambda lab: counts\[lab\]\))(?=[^]*votes\.append\(vote\(\[r\["a"\], r\["b"\], r\["c"\]\]\)\))(?=[^]*print\("votes:", votes\))(?=[^]*print\("vote ones:", votes\.count\(1\)\))(?=[^]*print\("first vote:", votes\[0\], "last vote:", votes\[-1\]\))(?=[^]*print\("rows voted:", len\(votes\)\))/,
      "message": "Vote for a label on all 12 task rows and print the votes list, the number of 1 votes and the first and last vote.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project weighted number",
    "ref": {
      "title": "weighted numbers in project",
      "text": "The small project also makes a number for every row. Each model has a simple number rule: g1 is 2 * x, g2 is y + 3 and g3 is 10 - z.",
      "code": "scores = [5, 3, 2]\nweights = [round(next_bundle / sum(scores), 2) for next_bundle in scores]\nprint(weights, round(sum(weights), 2))",
      "line": "The small project also makes a number for every row"
    },
    "lesson": {
      "lead": "The number side of the project uses three simple guesses from the same row. Build g1 = 2 * x, g2 = y + 3 and g3 = 10 - z. Build weights from scores [5, 3, 2] so they add to 1.0. Compute the weighted number for each row and print the weights, the first and last weighted number and the full list.",
      "steps": [
        "Build weights from scores [5, 3, 2] and check the rounded sum.",
        "For each row compute g1, g2 and g3, then value = g1 * weights[0] + g2 * weights[1] + g3 * weights[2].",
        "Append round(value, 2) to weighted and print the weights, first value, last value and the full list."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\nscores = [5, 3, 2]\nweights = [round(next_bunch / sum(scores), 2) for next_bunch in scores]\nprint(\"weights:\", weights, \"sum:\", round(sum(weights), 2))\nweighted = []\nfor next_batch in rows:\n    g1 = 2 * next_batch[\"x\"]\n    g2 = next_batch[\"y\"] + 3\n    g3 = 10 - next_batch[\"z\"]\n    value = g1 * weights[0] + g2 * weights[1] + g3 * weights[2]\n    weighted.append(round(value, 2))\nprint(\"first weighted:\", weighted[0], \"last weighted:\", weighted[-1])\nprint(\"weighted values:\", weighted)",
      "tip": "The weights are [0.5, 0.3, 0.2] and add to 1.0. Row 1 gives g1 2, g2 4 and g3 9, so the weighted number is 4.0. The weighted numbers use the same 12 rows as the votes, so every row has both a label answer and a number answer.",
      "output": "weights: [0.5, 0.3, 0.2] sum: 1.0\nfirst weighted: 4.0 last weighted: 5.3\nweighted values: [4.0, 5.3, 7.3, 6.2, 8.2, 4.9, 7.8, 7.8, 7.1, 6.0, 6.9, 5.3]\n"
    },
    "task": "Set {{v:rows}} to the twelve fixed rows from lesson thirty-one. Build weights rounded to two places from {{v:scores}} = [{{n:5}}, {{n:3}}, {{n:2}}]. For each row set {{v:g1}} = two times x, {{v:g2}} = y plus three and {{v:g3}} = ten minus z, then compute the rounded weighted value. Print the weights and sum, first and last weighted value, and the full weighted values list. Show the exact output: {{out:weights: [0.5, 0.3, 0.2] sum: 1.0\\nfirst weighted: 4.0 last weighted: 7.8\\nweighted values: [4.0, 7.0, 6.2, 8.2, 4.9, 6.9, 5.8, 7.8, 6.0, 8.2, 7.1, 7.8]}}.",
    "expected": "weights: [0.5, 0.3, 0.2] sum: 1.0\nfirst weighted: 4.0 last weighted: 7.8\nweighted values: [4.0, 7.0, 6.2, 8.2, 4.9, 6.9, 5.8, 7.8, 6.0, 8.2, 7.1, 7.8]",
    "hint": "Build weights = [round(s / sum(scores), 2) for s in scores]. Compute value = g1 * weights[0] + g2 * weights[1] + g3 * weights[2] and append round(value, 2). Print the weights, first and last values and the list.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scores = \[5, 3, 2\])(?=[^]*weights = \[round\(s \/ sum\(scores\), 2\) for s in scores\])(?=[^]*g1 = 2 \* r\["x"\])(?=[^]*g2 = r\["y"\] \+ 3)(?=[^]*g3 = 10 - r\["z"\])(?=[^]*value = g1 \* weights\[0\] \+ g2 \* weights\[1\] \+ g3 \* weights\[2\])(?=[^]*weighted\.append\(round\(value, 2\)\))(?=[^]*print\("weights:", weights, "sum:", round\(sum\(weights\), 2\)\))(?=[^]*print\("first weighted:", weighted\[0\], "last weighted:", weighted\[-1\]\))(?=[^]*print\("weighted values:", weighted\))/,
      "message": "Build the weights from scores, compute a weighted number for each of the 12 task rows and print the weights and weighted values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project disagreement",
    "ref": {
      "title": "project disagreement",
      "text": "Count disagreements on the 12 project rows. A row disagrees when a, b and c are not all equal.",
      "code": "answers = [1, 0, 1]\nprint(not (answers[0] == answers[1] == answers[2]))",
      "line": "Count disagreements on the 12 project rows"
    },
    "lesson": {
      "lead": "Check diversity on all 12 project rows. Collect the 1-based row numbers where the three answers are not all equal. Also collect the 1-based row numbers where all three agree and disagree with the true label. Print the disagree count, the rate to two places, the disagree rows and the unanimous wrong rows.",
      "steps": [
        "Apply the three rules to each 1-based row number.",
        "Add mixed rows to disagree and shared wrong rows to unanimous_wrong.",
        "Print the disagree count, the rate, the row numbers and the unanimous wrong rows."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(next_mosaic):\n    return 1 if next_mosaic[\"x\"] >= 3 else 0\ndef m2(next_mosaic):\n    return 1 if next_mosaic[\"y\"] >= 4 else 0\ndef m3(next_mosaic):\n    return 1 if next_mosaic[\"z\"] >= 2 else 0\ndef vote(labels):\n    next_medley = {}\n    for lab in labels:\n        next_medley[lab] = next_medley.get(lab, 0) + 1\n    return max(sorted(next_medley), key=lambda lab: next_medley[lab])\ndisagree = []\nunanimous_wrong = []\nfor next_quilt in range(len(rows)):\n    next_mosaic = rows[next_quilt]\n    answers = [m1(next_mosaic), m2(next_mosaic), m3(next_mosaic)]\n    if not (answers[0] == answers[1] == answers[2]):\n        disagree.append(next_quilt + 1)\n    elif answers[0] != next_mosaic[\"label\"]:\n        unanimous_wrong.append(next_quilt + 1)\nprint(\"disagree count:\", len(disagree), \"rate:\", round(len(disagree) / len(rows), 2))\nprint(\"disagree rows:\", disagree)\nprint(\"unanimous wrong rows:\", unanimous_wrong)",
      "tip": "Seven of the 12 rows disagree, so the rate is 0.58. Row 8 is the shared mistake: all three rules answer 1 but the label is 0. The vote cannot repair row 8, but the 7 mixed rows are where it can recover errors.",
      "output": "disagree count: 7 rate: 0.58\ndisagree rows: [3, 4, 5, 6, 9, 10, 11]\nunanimous wrong rows: [8]\n"
    },
    "task": "Set {{v:rows}} to the twelve fixed rows from lesson thirty-one. Write {{fn:m1}}, {{fn:m2}} and {{fn:m3}}. Loop over rows with their indices: collect one-based row numbers where the three answers disagree in {{v:disagree}} and where all agree but are wrong in {{v:unanimous_wrong}}. Print the disagree count and rate, disagree rows and unanimous wrong rows. Show the exact output: {{out:disagree count: 9 rate: 0.75\\ndisagree rows: [2, 3, 4, 5, 6, 7, 9, 10, 11]\\nunanimous wrong rows: [8, 12]}}.",
    "expected": "disagree count: 9 rate: 0.75\ndisagree rows: [2, 3, 4, 5, 6, 7, 9, 10, 11]\nunanimous wrong rows: [8, 12]",
    "hint": "Add i + 1 when not (answers[0] == answers[1] == answers[2]), and add i + 1 when all agree and answers[0] != r[\"label\"]. Print len(disagree), round(len(disagree) / len(rows), 2), disagree and unanimous_wrong.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*disagree = \[\])(?=[^]*unanimous_wrong = \[\])(?=[^]*if not \(answers\[0\] == answers\[1\] == answers\[2\]\):)(?=[^]*disagree\.append\(i \+ 1\))(?=[^]*elif answers\[0\] != r\["label"\]:)(?=[^]*unanimous_wrong\.append\(i \+ 1\))(?=[^]*print\("disagree count:", len\(disagree\), "rate:", round\(len\(disagree\) \/ len\(rows\), 2\)\))(?=[^]*print\("disagree rows:", disagree\))(?=[^]*print\("unanimous wrong rows:", unanimous_wrong\))/,
      "message": "Count disagreement and shared mistakes on the 12 task rows and print the count, rate and row numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "held-out label scores",
    "ref": {
      "title": "project held-out labels",
      "text": "Score the label side on the last 4 rows. Split held_out = rows[8:] and score each single rule and the vote on that slice only.",
      "code": "rows = [1, 1, 0, 1]\nprint(len(rows), max(rows))",
      "line": "Score the label side on the last 4 rows"
    },
    "lesson": {
      "lead": "The held-out label check uses only the last 4 rows of the project. Score each of the three rules alone and score the majority vote. Print the held-out size, the single scores, the best single score, the vote score and helps as vote_score > best.",
      "steps": [
        "Split held_out = rows[8:] and keep the last 4 rows only.",
        "Count right answers for a, b and c and for the vote on held_out.",
        "Print the held-out size, single scores, best single, vote score and helps."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(next_mesh):\n    return 1 if next_mesh[\"x\"] >= 3 else 0\ndef m2(next_mesh):\n    return 1 if next_mesh[\"y\"] >= 4 else 0\ndef m3(next_mesh):\n    return 1 if next_mesh[\"z\"] >= 2 else 0\ndef vote(labels):\n    top_crowd = {}\n    for lab in labels:\n        top_crowd[lab] = top_crowd.get(lab, 0) + 1\n    return max(sorted(top_crowd), key=lambda lab: top_crowd[lab])\nheld_out = rows[8:]\nright = [0, 0, 0]\nvote_right = 0\nfor next_mesh in held_out:\n    answers = [m1(next_mesh), m2(next_mesh), m3(next_mesh)]\n    for top_council in range(3):\n        if answers[top_council] == next_mesh[\"label\"]:\n            right[top_council] = right[top_council] + 1\n    if vote(answers) == next_mesh[\"label\"]:\n        vote_right = vote_right + 1\nn = len(held_out)\nsingles = [round(next_patchwork / n, 2) for next_patchwork in right]\nbest = max(singles)\nvote_score = round(vote_right / n, 2)\nprint(\"held-out rows:\", n)\nprint(\"single scores:\", singles)\nprint(\"best single:\", best)\nprint(\"vote:\", vote_score)\nprint(\"helps:\", vote_score > best)",
      "tip": "Each single rule gets 3 of the last 4 rows right, so every single score is 0.75. The majority vote gets all 4 right, so the vote score is 1.0. The vote scores higher on rows that were not used to build the rules, so helps is True.",
      "output": "held-out rows: 4\nsingle scores: [0.75, 0.75, 0.75]\nbest single: 0.75\nvote: 1.0\nhelps: True\n"
    },
    "task": "Use the twelve fixed my_troupe from lesson thirty-one. Write the three rules and {{fn:vote}}. Set {{v:held_out}} = {{v:my_troupe}}[{{n:8}}:], count right answers for each single rule and for the vote on held-out my_troupe only. Print the held-out count, rounded single scores, best single score, vote score and whether the vote beats the best single score. Show the exact output: {{out:held-out rows: 4\\nsingle scores: [0.5, 0.5, 0.5]\\nbest single: 0.5\\nvote: 0.75\\nhelps: true}}.",
    "expected": "held-out rows: 4\nsingle scores: [0.5, 0.5, 0.5]\nbest single: 0.5\nvote: 0.75\nhelps: true",
    "hint": "Use n = len(held_out). Count right answers for each rule in a small loop, compute vote(answers) == label for the vote, and round each score. Compare vote_score > best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*held_out = my_troupe\[8:\])(?=[^]*right = \[0, 0, 0\])(?=[^]*if vote\(answers\) == r\["label"\]:)(?=[^]*singles = \[round\(x \/ n, 2\) for x in right\])(?=[^]*best = max\(singles\))(?=[^]*vote_score = round\(vote_right \/ n, 2\))(?=[^]*print\("held-out rows:", n\))(?=[^]*print\("single scores:", singles\))(?=[^]*print\("best single:", best\))(?=[^]*print\("vote:", vote_score\))(?=[^]*print\("helps:", vote_score > best\))/,
      "message": "Score each single rule and the vote on the last 4 task my_troupe and print the held-out label report.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "ten mixed rows vote report",
    "intro": "Vote on labels and blend numbers. This time both checks miss the best single rule.",
    "task": "Use these ten rows (x, y, z, label, actual): (1, 1, 1, 0, 2.5); (4, 1, 2, 1, 5.5); (2, 5, 1, 1, 6.0); (4, 5, 1, 1, 8.0); (3, 2, 2, 0, 4.5); (1, 5, 3, 0, 5.0); (4, 2, 3, 1, 7.0); (2, 4, 2, 1, 6.5); (4, 5, 3, 0, 9.0); (3, 1, 1, 0, 4.0). Write {{fn:m1}} for x >= 3, {{fn:m2}} for y >= 4, {{fn:m3}} for z >= 2 and {{fn:vote}} with a dict count and sorted tie rule. Build {{v:table}} with a, b, c, one-based disagree rows, and weights from scores [{{n:4}}, {{n:3}}, {{n:3}}]. Compute g1 = 2x, g2 = y + 3, g3 = 10 - z and each weighted value. Score the last four rows for labels and numbers. Print rows, the first row, votes, disagree count and rate, label singles, label best and vote, number singles, number best and combined error, and both help checks: {{out:rows: 10\\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 2.5, 'a': 0, 'b': 0, 'c': 0}\\nvotes: [0, 1, 0, 1, 1, 1, 1, 1, 1, 0]\\ndisagree: 8 rate: 0.8\\nlabel singles: [0.25, 0.5, 0.75]\\nlabel best: 0.75 label vote: 0.75\\nnumber singles: [1.62, 0.88, 2.12]\\nnumber best: 0.88 combined: 1.05\\nhelps label: False number: False}}.",
    "expected": "rows: 10\nfirst: {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 2.5, 'a': 0, 'b': 0, 'c': 0}\nvotes: [0, 1, 0, 1, 1, 1, 1, 1, 1, 0]\ndisagree: 8 rate: 0.8\nlabel singles: [0.25, 0.5, 0.75]\nlabel best: 0.75 label vote: 0.75\nnumber singles: [1.62, 0.88, 2.12]\nnumber best: 0.88 combined: 1.05\nhelps label: False number: False",
    "require": {
      "re": /(?=[\s\S]*def\s+m1\s*\()(?=[\s\S]*def\s+m2\s*\()(?=[\s\S]*def\s+m3\s*\()(?=[\s\S]*def\s+vote\s*\()(?=[\s\S]*counts\.get\s*\()/,
      "message": "Write m1, m2, m3 and vote with the sorted tie rule, then score the last four rows."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "held-out number scores",
    "ref": {
      "title": "project held-out numbers",
      "text": "Score the number answers on the last 4 project rows. Each model has one error: g1 = 2 * x, g2 = y + 3 and g3 = 10 - z.",
      "code": "error = abs(7.1 - 7.0)\nrows = 1\nprint(round(error / rows, 2))",
      "line": "Score the number answers on the last 4 project rows"
    },
    "lesson": {
      "lead": "The held-out number check uses the last 4 rows only. For each row build g1, g2 and g3, and build the weighted number. Compute the average error for each single model and for the weighted answer. Print the held-out size, the single errors, the best single error, the weighted error and helps.",
      "steps": [
        "Split held_out = rows[8:] and set weights = [0.5, 0.3, 0.2].",
        "For each held-out row compute g1, g2, g3 and the weighted value, and add absolute errors.",
        "Divide by len(held_out), round, then print the single errors, best single, weighted error and helps."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\nheld_out = rows[8:]\nweights = [0.5, 0.3, 0.2]\ng1_error = 0.0\ng2_error = 0.0\ng3_error = 0.0\nweighted_error = 0.0\nfor top_jury in held_out:\n    g1 = 2 * top_jury[\"x\"]\n    g2 = top_jury[\"y\"] + 3\n    g3 = 10 - top_jury[\"z\"]\n    value = g1 * weights[0] + g2 * weights[1] + g3 * weights[2]\n    g1_error = g1_error + abs(g1 - top_jury[\"actual\"])\n    g2_error = g2_error + abs(g2 - top_jury[\"actual\"])\n    g3_error = g3_error + abs(g3 - top_jury[\"actual\"])\n    weighted_error = weighted_error + abs(value - top_jury[\"actual\"])\nn = len(held_out)\nsingles = [round(g1_error / n, 2), round(g2_error / n, 2), round(g3_error / n, 2)]\nbest = min(singles)\ncombined = round(weighted_error / n, 2)\nprint(\"held-out rows:\", n)\nprint(\"single errors:\", singles)\nprint(\"best single error:\", best)\nprint(\"weighted error:\", combined)\nprint(\"helps:\", combined < best)",
      "tip": "On the last 4 rows the single errors are 1.38, 0.88 and 2.12. The best single error is 0.88. The weighted error is 0.25, which is lower. The weighted average helps on the held-out number rows because model 2 is best and has a large weight.",
      "output": "held-out rows: 4\nsingle errors: [1.38, 0.88, 2.12]\nbest single error: 0.88\nweighted error: 0.25\nhelps: True\n"
    },
    "task": "Use the twelve fixed my_cast from lesson thirty-one. Split {{v:held_out}} = {{v:my_cast}}[{{n:8}}:] and use weights [{{n:0.5}}, {{n:0.3}}, {{n:0.2}}]. For each held-out row compute {{v:g1}} = two times x, {{v:g2}} = y plus three, {{v:g3}} = ten minus z and the weighted value. Compute average absolute errors for each single guess and the weighted guess. Print the held-out count, single errors, best single error, weighted error and whether combining helps. Show the exact output: {{out:held-out rows: 4\\nsingle errors: [1.0, 1.25, 1.5]\\nbest single error: 1.0\\nweighted error: 0.38\\nhelps: true}}.",
    "expected": "held-out rows: 4\nsingle errors: [1.0, 1.25, 1.5]\nbest single error: 1.0\nweighted error: 0.38\nhelps: true",
    "hint": "Keep four error totals starting at zero. Add abs(g1 - actual), abs(g2 - actual), abs(g3 - actual) and abs(value - actual). Divide each by len(held_out), round singles to two places and compare combined < best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*held_out = my_cast\[8:\])(?=[^]*weights = \[0\.5, 0\.3, 0\.2\])(?=[^]*g1 = 2 \* r\["x"\])(?=[^]*g2 = r\["y"\] \+ 3)(?=[^]*g3 = 10 - r\["z"\])(?=[^]*g1_error = g1_error \+ abs\(g1 - r\["actual"\]\))(?=[^]*singles = \[round\(g1_error \/ n, 2\), round\(g2_error \/ n, 2\), round\(g3_error \/ n, 2\)\])(?=[^]*best = min\(singles\))(?=[^]*combined = round\(weighted_error \/ n, 2\))(?=[^]*print\("held-out rows:", n\))(?=[^]*print\("single errors:", singles\))(?=[^]*print\("best single error:", best\))(?=[^]*print\("weighted error:", combined\))(?=[^]*print\("helps:", combined < best\))/,
      "message": "Score the single models and the weighted number on the last 4 task my_cast and print the held-out number report.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "three aligned rows",
    "ref": {
      "title": "three aligned rows",
      "text": "An aligned table lets a reader compare row number, label, vote, weighted number and actual value at a glance. Use ljust for the row number and rjust for the other columns.",
      "code": "header = \"row\".ljust(5) + \"label\".rjust(7) + \"vote\".rjust(6)\nprint(header)\nprint(str(1).ljust(5) + str(0).rjust(7) + str(0).rjust(6))",
      "line": "An aligned table lets a reader compare row number, label, vote, weighted number and actual…"
    },
    "lesson": {
      "lead": "Print the first 3 project rows in an aligned table. The columns are row, label, vote, weighted and actual. Use widths 5, 7, 6, 10 and 8. Print the header first, then one line for each of the first 3 rows with the same widths.",
      "steps": [
        "For the first 3 rows compute the vote and the weighted number with weights [0.5, 0.3, 0.2].",
        "Build header with \"row\".ljust(5) + \"label\".rjust(7) + \"vote\".rjust(6) + \"weighted\".rjust(10) + \"actual\".rjust(8).",
        "Print the header, then one aligned line per row with the rounded weighted number and actual value."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(top_troupe):\n    return 1 if top_troupe[\"x\"] >= 3 else 0\ndef m2(top_troupe):\n    return 1 if top_troupe[\"y\"] >= 4 else 0\ndef m3(top_troupe):\n    return 1 if top_troupe[\"z\"] >= 2 else 0\ndef vote(labels):\n    top_cast = {}\n    for lab in labels:\n        top_cast[lab] = top_cast.get(lab, 0) + 1\n    return max(sorted(top_cast), key=lambda lab: top_cast[lab])\nweights = [0.5, 0.3, 0.2]\nheader = \"row\".ljust(5) + \"label\".rjust(7) + \"vote\".rjust(6) + \"weighted\".rjust(10) + \"actual\".rjust(8)\nprint(header)\nfor top_herd in range(3):\n    top_troupe = rows[top_herd]\n    voted = vote([m1(top_troupe), m2(top_troupe), m3(top_troupe)])\n    value = (2 * top_troupe[\"x\"]) * weights[0] + (top_troupe[\"y\"] + 3) * weights[1] + (10 - top_troupe[\"z\"]) * weights[2]\n    print(str(top_herd + 1).ljust(5) + str(top_troupe[\"label\"]).rjust(7) + str(voted).rjust(6) + str(round(value, 2)).rjust(10) + str(top_troupe[\"actual\"]).rjust(8))",
      "tip": "The header uses the same five widths as the data rows. Row 1 shows label 0, vote 0, weighted 4.0 and actual 3.0. The weighted column is a number, so it is rounded to two places before the text is right-aligned.",
      "output": "row    label  vote  weighted  actual\n1          0     0       4.0     3.0\n2          0     0       5.3     4.5\n3          1     0       7.3     7.5\n"
    },
    "task": "Set {{v:rows}} to the twelve fixed rows from lesson thirty-one. Write {{fn:m1}}, {{fn:m2}}, {{fn:m3}} and {{fn:vote}}. Use weights [{{n:0.5}}, {{n:0.3}}, {{n:0.2}}]. Print the aligned table header and the first three rows with columns row, label, vote, weighted and actual using widths five, seven, six, ten and eight. Show the exact output: {{out:row label vote weighted actual\\n1 0 0 4.0 3.0\\n2 1 0 7.0 5.0\\n3 1 0 6.2 5.5}}.",
    "expected": "row label vote weighted actual\n1 0 0 4.0 3.0\n2 1 0 7.0 5.0\n3 1 0 6.2 5.5",
    "hint": "Print the header with \"row\".ljust(5) + \"label\".rjust(7) + \"vote\".rjust(6) + \"weighted\".rjust(10) + \"actual\".rjust(8). For each of the first three rows compute voted and the weighted value, then print the five fields with the same widths.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weights = \[0\.5, 0\.3, 0\.2\])(?=[^]*header = "row"\.ljust\(5\) \+ "label"\.rjust\(7\) \+ "vote"\.rjust\(6\) \+ "weighted"\.rjust\(10\) \+ "actual"\.rjust\(8\))(?=[^]*print\(header\))(?=[^]*for i in range\(3\):)(?=[^]*print\(str\(i \+ 1\)\.ljust\(5\) \+ str\(r\["label"\]\)\.rjust\(7\) \+ str\(voted\)\.rjust\(6\) \+ str\(round\(value, 2\)\)\.rjust\(10\) \+ str\(r\["actual"\]\)\.rjust\(8\)\))/,
      "message": "Print the header and three aligned rows from the task table with row, label, vote, weighted number and actual value.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "the project report",
    "ref": {
      "title": "small project report",
      "text": "The short project report brings the results together.",
      "code": "print(\"rows:\", 12, \"rate:\", 0.58)\nprint(\"label single:\", 0.75, \"label combined:\", 1.0)",
      "line": "The short project report brings the results together"
    },
    "lesson": {
      "lead": "The final report collects the small project results in one place. Print rows, votes, weights sum, disagree count and rate, held-out size, label single and combined scores, number single and combined errors, and the unanimous wrong rows. All numbers come from the same 12 fixed rows and the last 4 held out.",
      "steps": [
        "Build the table, the votes, the weighted numbers, the disagreement list and the unanimous wrong rows.",
        "Score labels and numbers on held_out = rows[8:] only.",
        "Print the report lines in a fixed order with rounded values."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"z\": 1, \"label\": 0, \"actual\": 3.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 4.5},\n    {\"x\": 4, \"y\": 2, \"z\": 1, \"label\": 1, \"actual\": 7.5},\n    {\"x\": 2, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 6.0},\n    {\"x\": 4, \"y\": 5, \"z\": 1, \"label\": 1, \"actual\": 8.5},\n    {\"x\": 2, \"y\": 2, \"z\": 3, \"label\": 1, \"actual\": 5.5},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 1, \"actual\": 10.0},\n    {\"x\": 4, \"y\": 5, \"z\": 3, \"label\": 0, \"actual\": 9.0},\n    {\"x\": 4, \"y\": 2, \"z\": 2, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 5, \"z\": 2, \"label\": 1, \"actual\": 6.5},\n    {\"x\": 3, \"y\": 4, \"z\": 1, \"label\": 1, \"actual\": 7.0},\n    {\"x\": 2, \"y\": 2, \"z\": 1, \"label\": 0, \"actual\": 5.0}\n]\ndef m1(top_fleet):\n    return 1 if top_fleet[\"x\"] >= 3 else 0\ndef m2(top_fleet):\n    return 1 if top_fleet[\"y\"] >= 4 else 0\ndef m3(top_fleet):\n    return 1 if top_fleet[\"z\"] >= 2 else 0\ndef vote(labels):\n    top_squad = {}\n    for lab in labels:\n        top_squad[lab] = top_squad.get(lab, 0) + 1\n    return max(sorted(top_squad), key=lambda lab: top_squad[lab])\ntable = []\nvotes = []\ndisagree = []\nunanimous_wrong = []\nfor top_force in range(len(rows)):\n    top_fleet = rows[top_force]\n    a = m1(top_fleet)\n    top_bunch = m2(top_fleet)\n    top_batch = m3(top_fleet)\n    table.append({\"x\": top_fleet[\"x\"], \"y\": top_fleet[\"y\"], \"z\": top_fleet[\"z\"], \"label\": top_fleet[\"label\"], \"actual\": top_fleet[\"actual\"], \"a\": a, \"b\": top_bunch, \"c\": top_batch})\n    votes.append(vote([a, top_bunch, top_batch]))\n    if not (a == top_bunch == top_batch):\n        disagree.append(top_force + 1)\n    elif a != top_fleet[\"label\"]:\n        unanimous_wrong.append(top_force + 1)\nweights = [0.5, 0.3, 0.2]\nfor top_fleet in table:\n    g1 = 2 * top_fleet[\"x\"]\n    g2 = top_fleet[\"y\"] + 3\n    g3 = 10 - top_fleet[\"z\"]\n    top_fleet[\"weighted\"] = round(g1 * weights[0] + g2 * weights[1] + g3 * weights[2], 2)\nheld_out = table[8:]\ntop_bundle = [0, 0, 0]\nvote_right = 0\nfor top_fleet in held_out:\n    answers = [top_fleet[\"a\"], top_fleet[\"b\"], top_fleet[\"c\"]]\n    for top_force in range(3):\n        if answers[top_force] == top_fleet[\"label\"]:\n            top_bundle[top_force] = top_bundle[top_force] + 1\n    if vote(answers) == top_fleet[\"label\"]:\n        vote_right = vote_right + 1\nn = len(held_out)\nlabel_singles = [round(top_pack / n, 2) for top_pack in top_bundle]\nlabel_best = max(label_singles)\nlabel_vote = round(vote_right / n, 2)\ng1_error = 0.0\ng2_error = 0.0\ng3_error = 0.0\nweighted_error = 0.0\nfor top_fleet in held_out:\n    g1_error = g1_error + abs(2 * top_fleet[\"x\"] - top_fleet[\"actual\"])\n    g2_error = g2_error + abs(top_fleet[\"y\"] + 3 - top_fleet[\"actual\"])\n    g3_error = g3_error + abs(10 - top_fleet[\"z\"] - top_fleet[\"actual\"])\n    weighted_error = weighted_error + abs(top_fleet[\"weighted\"] - top_fleet[\"actual\"])\nnumber_singles = [round(g1_error / n, 2), round(g2_error / n, 2), round(g3_error / n, 2)]\nnumber_best = min(number_singles)\nnumber_combined = round(weighted_error / n, 2)\nprint(\"rows:\", len(table))\nprint(\"votes:\", votes)\nprint(\"weights:\", weights, \"sum:\", round(sum(weights), 2))\nprint(\"disagree:\", len(disagree), \"rate:\", round(len(disagree) / len(table), 2))\nprint(\"held-out rows:\", n)\nprint(\"label single:\", label_best, \"label combined:\", label_vote)\nprint(\"number single:\", number_best, \"number combined:\", number_combined)\nprint(\"unanimous wrong rows:\", unanimous_wrong)",
      "tip": "On the fixed rows the report shows 12 rows, 7 disagreements at a rate of 0.58, and 4 held-out rows. The label single score is 0.75 and the combined score is 1.0. The number single error is 0.88 and the combined error is 0.25. Row 8 is the shared wrong row.",
      "output": "rows: 12\nvotes: [0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0]\nweights: [0.5, 0.3, 0.2] sum: 1.0\ndisagree: 7 rate: 0.58\nheld-out rows: 4\nlabel single: 0.75 label combined: 1.0\nnumber single: 0.88 number combined: 0.25\nunanimous wrong rows: [8]\n"
    },
    "task": "Set {{v:rows}} to the twelve fixed rows from lesson thirty-one. Write the three rules and {{fn:vote}}. Build {{v:my_flock}} with {{v:a}}, {{v:my_herd}}, {{v:my_pack}} and rounded {{v:weighted}} using weights [{{n:0.5}}, {{n:0.3}}, {{n:0.2}}] and the guesses {{v:g1}}, {{v:g2}} and {{v:g3}}. Build votes, disagree rows and unanimous wrong rows. On {{v:held_out}} = {{v:my_flock}}[{{n:8}}:], compute label single and combined scores and number single and combined errors. Print the rows, votes, weights and sum, disagree count and rate, held-out count, label and number scores and unanimous wrong rows. Show the exact output: {{out:rows: 12\\nvotes: [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1]\\nweights: [0.5, 0.3, 0.2] sum: 1.0\\ndisagree: 9 rate: 0.75\\nheld-out rows: 4\\nlabel single: 0.5 label combined: 0.75\\nnumber single: 1.0 number combined: 0.37\\nunanimous wrong rows: [8, 12]}}.",
    "expected": "rows: 12\nvotes: [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1]\nweights: [0.5, 0.3, 0.2] sum: 1.0\ndisagree: 9 rate: 0.75\nheld-out rows: 4\nlabel single: 0.5 label combined: 0.75\nnumber single: 1.0 number combined: 0.37\nunanimous wrong rows: [8, 12]",
    "hint": "Build my_flock once, then add weighted to each row. Score labels with the vote helper and numbers with absolute errors from the weighted value. Print the report lines in the order shown in the output.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_flock = \[\])(?=[^]*votes\.append\(vote\(\[a, my_herd, my_pack\]\)\))(?=[^]*if not \(a == my_herd == my_pack\):)(?=[^]*elif a != r\["label"\]:)(?=[^]*r\["weighted"\] = round\(g1 \* weights\[0\] \+ g2 \* weights\[1\] \+ g3 \* weights\[2\], 2\))(?=[^]*held_out = my_flock\[8:\])(?=[^]*label_singles = \[round\(x \/ n, 2\) for x in right\])(?=[^]*label_best = max\(label_singles\))(?=[^]*number_singles = \[round\(g1_error \/ n, 2\), round\(g2_error \/ n, 2\), round\(g3_error \/ n, 2\)\])(?=[^]*number_best = min\(number_singles\))(?=[^]*print\("rows:", len\(my_flock\)\))(?=[^]*print\("votes:", votes\))(?=[^]*print\("weights:", weights, "sum:", round\(sum\(weights\), 2\)\))(?=[^]*print\("disagree:", len\(disagree\), "rate:", round\(len\(disagree\) \/ len\(my_flock\), 2\)\))(?=[^]*print\("held-out rows:", n\))(?=[^]*print\("label single:", label_best, "label combined:", label_vote\))(?=[^]*print\("number single:", number_best, "number combined:", number_combined\))(?=[^]*print\("unanimous wrong rows:", unanimous_wrong\))/,
      "message": "Print the full small project report for the task rows with votes, weights, disagreement, held-out label scores and held-out number errors.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "full ensemble report",
    "intro": "A fresh twelve-row project: rules, votes, weights, held-out scores and aligned rows.",
    "steps": [
      "Store the 12 fixed rows with x, y, z, label and actual.",
      "Write m1 for x >= 3, m2 for y >= 4, m3 for z >= 2 and vote(labels) with a dict count and sorted keys.",
      "Build table with a, b, c and weighted. Use g1 = 2 * x, g2 = y + 3, g3 = 10 - z and weights from scores [5, 3, 2].",
      "Build votes, disagree rows and unanimous_wrong rows.",
      "Score the last 4 rows for labels (each single rule and the vote) and for numbers (each single rule and the weighted value).",
      "Print the report lines, then the aligned header and the first 3 rows, then the closing sentence."
    ],
    "task": "Use these twelve rows (x, y, z, label, actual): (1, 1, 2, 0, 3.0); (4, 1, 2, 1, 6.0); (2, 5, 2, 1, 6.5); (4, 5, 1, 1, 8.0); (4, 2, 1, 0, 5.5); (2, 2, 3, 1, 5.0); (4, 5, 3, 1, 9.5); (4, 5, 2, 0, 8.5); (4, 2, 2, 1, 7.0); (2, 5, 2, 1, 6.0); (3, 4, 1, 1, 7.5); (2, 2, 1, 0, 4.5). Write {{fn:m1}} for x >= 3, {{fn:m2}} for y >= 4, {{fn:m3}} for z >= 2 and {{fn:vote}} with a dict count and sorted tie rule. Build {{v:table}} with a, b, c and rounded weighted from scores [{{n:5}}, {{n:4}}, {{n:1}}] as weights, with g1 = 2x, g2 = y + 3, g3 = 10 - z. Collect one-based disagree rows and score the last four rows for labels and numbers. Print rows, weights and sum, disagree count and rate, held-out label and number scores, the header {{s:\"row label vote weighted actual\"}}, first three rows and a closing line: {{out:rows: 12\nweights: [0.5, 0.4, 0.1] sum: 1.0\ndisagree: 9 rate: 0.75\nheld-out: 4 label singles: [0.75, 0.75, 0.75] vote: 1.0\nnumber singles: [1.25, 1.25, 2.25] combined: 0.35\nrow label vote weighted actual\n1 0 0 3.4 3.0\n2 1 1 6.4 6.0\n3 1 1 6.0 6.5\nreport: rows 4 label 1.0 number 0.35}}.",
    "expected": "rows: 12\nweights: [0.5, 0.4, 0.1] sum: 1.0\ndisagree: 9 rate: 0.75\nheld-out: 4 label singles: [0.75, 0.75, 0.75] vote: 1.0\nnumber singles: [1.25, 1.25, 2.25] combined: 0.35\nrow label vote weighted actual\n1 0 0 3.4 3.0\n2 1 1 6.4 6.0\n3 1 1 6.0 6.5\nreport: rows 4 label 1.0 number 0.35",
    "require": {
      "re": /(?=[\s\S]*def\s+vote\s*\()(?=[\s\S]*scores\s*=\s*\[5,\s*4,\s*1\])(?=[\s\S]*held_out\s*=\s*table\s*\[\s*8\s*:\s*\])/,
      "message": "Use the three rules and vote, build weights from scores [5, 4, 1] and score table[8:] as held-out rows."
    }
  }
];
