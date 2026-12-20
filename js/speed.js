// Speed of Code: step counts, big-O growth, faster loops, lookups and sets,
// NumPy and Pandas vector steps, fewer columns, chunks, profiling buckets
// and a five-step slow-versus-fast end picture. 33 lessons, six challenges and the exit last.

export const SPEED_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "why speed matters",
    "ref": {
      "title": "speed matters",
      "text": "A model on a big table does work for every row and every column. Small tables cost a few steps.",
      "code": "rows, cols = 1000, 8\ncell_reads = rows * cols",
      "line": "A model on a big table does work for every row and every column"
    },
    "lesson": {
      "lead": "A model on a big table does work for every row and every column. Small tables cost a few steps. A big table multiplies them, so speed starts with counting the work.",
      "steps": [
        "Set rows = 1000 and cols = 8 for a big table and a small table of 10 rows and 4 columns.",
        "Multiply rows by cols to count the cell reads for each table.",
        "Print the two cell counts, the ratio, a table and a NumPy check."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows, cols = 1000, 8\ncell_reads = rows * cols\nsmall_cells = 10 * 4\nprint(\"table cells:\", cell_reads)\nprint(\"small model cells:\", small_cells)\nprint(\"ratio:\", cell_reads // small_cells)\ntable = pd.DataFrame({\"rows\": [10, rows], \"cols\": [4, cols], \"cells\": [small_cells, cell_reads]})\nprint(table.to_string(index=False))\nprint(\"numpy check:\", int(np.array([rows, cols]).prod()))\nplt.close(\"all\")",
      "tip": "Speed matters when one model touches a big table. The cell count is rows times cols, and the ratio shows how many small tables fit inside one big table.",
      "output": "table cells: 8000\nsmall model cells: 40\nratio: 200\n rows  cols  cells\n   10     4     40\n 1000     8   8000\nnumpy check: 8000"
    },
    "task": "A big table has {{v:timer}} set to {{n:60}} and {{v:clock}} set to {{n:7}}. A small table has {{v:small_rows}} set to {{n:12}} and {{v:small_cols}} set to {{n:4}}. Print the big cell count, the small cell count, the whole-number ratio, a table with {{s:\"rows\"}}, {{s:\"cols\"}} and {{s:\"cells\"}} for the small table then the big table, and the NumPy product. Required output:\n{{out:big cells: 420\\nsmall cells: 48\\nratio: 8\\nrows cols cells\\n12 4 48\\n60 7 420\\nnumpy: 420}}",
    "expected": "big cells: 420\nsmall cells: 48\nratio: 8\nrows cols cells\n12 4 48\n60 7 420\nnumpy: 420",
    "hint": "Multiply timer by clock for each table. Whole-number division // gives the ratio. Put the small table first in the DataFrame.",
    "require": {
      "re": /(?=[\s\S]*timer \* clock)(?=[\s\S]*np\.array)(?=[\s\S]*to_string)/,
      "message": "Multiply timer by clock, build the two-row table and use np.array with prod."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "work per step",
    "ref": {
      "title": "work per step",
      "text": "A step is one small action. Count the actions inside a loop to see its real cost, instead of guessing from how short the code looks.",
      "code": "for n in range(1, 6):\n    steps += 1",
      "line": "A step is one small action"
    },
    "lesson": {
      "lead": "A step is one small action. Count the actions inside a loop to see its real cost, instead of guessing from how short the code looks.",
      "steps": [
        "Start with steps = 0 and total = 0.",
        "Loop n from 1 to 5. Count one step for the square, one for adding and one for the loop pass.",
        "Print the count, the total, steps per item, a table and the NumPy total."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nsteps = 0\ntotal = 0\nfor n in range(1, 6):\n    steps += 1\n    sq = n * n\n    steps += 1\n    total += sq\n    steps += 1\nprint(\"n:\", 5, \"steps:\", steps, \"total:\", total)\nprint(\"steps per item:\", steps // 5)\nprint(pd.DataFrame({\"item\": list(range(1, 6))}).to_string(index=False))\nprint(\"numpy total:\", int((np.arange(1, 6) ** 2).sum()))\nplt.close(\"all\")",
      "tip": "Each pass through the loop counts three steps, so five items cost fifteen steps. The total is the same as the NumPy sum.",
      "output": "n: 5 steps: 15 total: 55\nsteps per item: 3\n item\n    1\n    2\n    3\n    4\n    5\nnumpy total: 55"
    },
    "task": "Set {{v:steps}} to {{n:0}}, {{v:total}} to {{n:0}} and {{v:limit}} to {{n:5}}. Loop {{v:watch}} from {{n:1}} to {{v:limit}}, add one square {{v:watch}} times {{v:watch}} to {{v:total}} and add {{n:4}} steps each pass. Print the last {{v:watch}}, the steps, the total, steps per item, a table of items, and the NumPy total. Required output:\n{{out:n: 5 steps: 20 total: 55 steps per item: 4\\nitem\\n1\\n2\\n3\\n4\\n5\\nnumpy total: 55}}",
    "expected": "n: 5 steps: 20 total: 55 steps per item: 4\nitem\n1\n2\n3\n4\n5\nnumpy total: 55",
    "hint": "Do the square, add it to total and add four to steps on every pass. The NumPy total uses dot on the two arrays.",
    "require": {
      "re": /(?=[\s\S]*steps \+= 4)(?=[\s\S]*for watch in range\(1, limit \+ 1\))(?=[\s\S]*np\.array)/,
      "message": "Count four steps inside the loop and sum the squares with NumPy."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "fast machine or design",
    "ref": {
      "title": "fast machine or design",
      "text": "A faster machine cuts every step by a constant factor. A better design uses fewer steps.",
      "code": "fast_machine_same_design = (n * n) // 2\nslow_machine_better_design = n",
      "line": "A faster machine cuts every step by a constant factor"
    },
    "lesson": {
      "lead": "A faster machine cuts every step by a constant factor. A better design uses fewer steps. For a big input, fewer steps wins over a faster machine.",
      "steps": [
        "Use n = 100 rows for both designs.",
        "Compare a quadratic design on a slow and a fast machine with a linear design on the slow machine.",
        "Print the three step counts, the design-wins check, a table and the smallest count."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 100\nslow_machine_same_design = n * n\nfast_machine_same_design = (n * n) // 2\nslow_machine_better_design = n\nprint(\"quadratic slow machine:\", slow_machine_same_design)\nprint(\"quadratic fast machine:\", fast_machine_same_design)\nprint(\"linear slow machine:\", slow_machine_better_design)\nprint(\"design wins:\", slow_machine_better_design * 10 < fast_machine_same_design)\ntable = pd.DataFrame({\"plan\": [\"quadratic slow\", \"quadratic fast\", \"linear slow\"], \"steps\": [slow_machine_same_design, fast_machine_same_design, slow_machine_better_design]})\nprint(table.to_string(index=False))\nprint(\"numpy min:\", int(np.array([slow_machine_same_design, fast_machine_same_design, slow_machine_better_design]).min()))\nplt.close(\"all\")",
      "tip": "The fast machine halves 10,000 steps to 5,000. The linear design needs only 100 steps on the slow machine, so the design change wins by a lot.",
      "output": "quadratic slow machine: 10000\nquadratic fast machine: 5000\nlinear slow machine: 100\ndesign wins: True\n          plan  steps\nquadratic slow  10000\nquadratic fast   5000\n   linear slow    100\nnumpy min: 100"
    },
    "task": "Set {{v:n}} to {{n:150}}. Compare a slow quadratic plan with {{v:n}} times {{v:n}} steps, the same plan on a machine twice as fast with half the steps, and a better linear plan with {{v:n}} steps. Print the three counts, a {{s:\"design wins\"}} check, a table of the plans and the NumPy minimum step count. Required output:\n{{out:quadratic slow: 22500\\nquadratic fast: 11250\\nlinear slow: 150\\ndesign wins: true\\nplan steps\\nquadratic slow 22500\\nquadratic fast 11250\\nlinear slow 150\\nnumpy min: 150}}",
    "expected": "quadratic slow: 22500\nquadratic fast: 11250\nlinear slow: 150\ndesign wins: true\nplan steps\nquadratic slow 22500\nquadratic fast 11250\nlinear slow 150\nnumpy min: 150",
    "hint": "The faster machine halves n times n. The better design is just n. Use // for the halved value.",
    "require": {
      "re": /(?=[\s\S]*n \* n)(?=[\s\S]*\/\/ 2)(?=[\s\S]*np\.array[\s\S]*\.min\()/,
      "message": "Compute the three plan costs, compare design with machine speed and use NumPy min."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "counting steps by hand",
    "ref": {
      "title": "counting steps by hand",
      "text": "You can predict steps before you run the code. If a loop does two counted actions per pass, n passes cost 2 times n steps.",
      "code": "for x in range(1, n + 1):\n    total += x\n    steps += 2",
      "line": "Predict steps before you run the code"
    },
    "lesson": {
      "lead": "You can predict steps before you run the code. If a loop does two counted actions per pass, n passes cost 2 times n steps. Run the loop to check your formula.",
      "steps": [
        "Set n = 6, steps = 0 and total = 0.",
        "Loop x from 1 to n, add x to total and add two steps per pass.",
        "Print the count, the hand formula, the match, a table and the NumPy sum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 6\nsteps = 0\ntotal = 0\nfor x in range(1, n + 1):\n    total += x\n    steps += 2\nprint(\"n:\", n, \"steps:\", steps, \"hand formula:\", 2 * n)\nprint(\"matches:\", steps == 2 * n, \"total:\", total)\nprint(pd.DataFrame({\"n\": [n], \"steps\": [steps], \"formula\": [2 * n]}).to_string(index=False))\nprint(\"numpy sum:\", int(np.arange(1, n + 1).sum()))\nplt.close(\"all\")",
      "tip": "Six passes with two counted steps each make twelve steps. The hand formula 2 * n gives the same number, and the sum of 1 to 6 is 21.",
      "output": "n: 6 steps: 12 hand formula: 12\nmatches: True total: 21\n n  steps  formula\n 6     12       12\nnumpy sum: 21"
    },
    "task": "Set {{v:stopwatch}} to {{n:9}}, {{v:steps}} to {{n:0}} and {{v:total}} to {{n:0}}. Loop {{v:metronome}} from {{n:1}} to {{v:stopwatch}}, add {{v:metronome}} times {{v:metronome}} to {{v:total}} and add {{n:2}} steps each pass. Print {{v:stopwatch}}, the steps, the hand formula, whether they match, the total, a one-row table and the NumPy sum. Required output:\n{{out:n: 9 steps: 18 hand formula: 18 matches: true total: 285\\nn steps formula\\n9 18 18\\nnumpy sum: 285}}",
    "expected": "n: 9 steps: 18 hand formula: 18 matches: true total: 285\nn steps formula\n9 18 18\nnumpy sum: 285",
    "hint": "The hand formula is two times stopwatch. The loop adds two to steps on each pass, so the two values should match.",
    "require": {
      "re": /(?=[\s\S]*2 \* stopwatch)(?=[\s\S]*for metronome in range\(1, stopwatch \+ 1\))(?=[\s\S]*== 2 \* stopwatch)/,
      "message": "Count two steps per pass and compare the count with the hand formula 2 * stopwatch."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "big-O how steps grow",
    "ref": {
      "title": "big-O how steps grow",
      "text": "Big-O describes how steps grow as the input grows. Linear n grows in step with n.",
      "code": "table = pd.DataFrame({\"n\": ns, \"linear\": ns, \"quadratic\": [n * n for n in ns], \"log\": np.log2(ns).astype(int)})",
      "line": "Big-O describes how steps grow as the input grows"
    },
    "lesson": {
      "lead": "Big-O describes how steps grow as the input grows. Linear n grows in step with n. Quadratic n squared grows much faster. Log n grows very slowly.",
      "steps": [
        "Use sizes 4, 8 and 16.",
        "Build a table with linear steps n, quadratic steps n * n and log steps base 2.",
        "Print the table, the last quadratic-to-linear ratio and the NumPy log steps."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nns = [4, 8, 16]\ntable = pd.DataFrame({\"n\": ns, \"linear\": ns, \"quadratic\": [n * n for n in ns], \"log\": np.log2(ns).astype(int)})\nprint(table.to_string(index=False))\nprint(\"last ratio quad/linear:\", 256 // 16)\nprint(\"numpy log steps:\", np.log2(np.array([16])).astype(int).tolist())\nplt.close(\"all\")",
      "tip": "At n = 16 the quadratic design needs 256 steps while linear needs 16. Log base 2 of 16 is 4 steps, which is the slowest growth of the three.",
      "output": " n  linear  quadratic  log\n 4       4         16    2\n 8       8         64    3\n16      16        256    4\nlast ratio quad/linear: 16\nnumpy log steps: [4]"
    },
    "task": "Use {{v:ns}} set to {{s:\"[3, 9, 27]\"}}. Build a table with columns {{s:\"n\"}}, {{s:\"linear\"}}, {{s:\"quadratic\"}} and {{s:\"log\"}}, where log uses {{fn:np.log2}} turned into whole numbers. Print the table, the last quadratic divided by linear using whole-number division, and the NumPy log steps. Required output:\n{{out:n linear quadratic log\\n3 3 9 1\\n9 9 81 3\\n27 27 729 4\\nlast quad over linear: 27\\nnumpy log steps: [1, 3, 4]}}",
    "expected": "n linear quadratic log\n3 3 9 1\n9 9 81 3\n27 27 729 4\nlast quad over linear: 27\nnumpy log steps: [1, 3, 4]",
    "hint": "Square each n for the quadratic column. np.log2 on the list gives the log steps; astype(int) turns them into whole numbers.",
    "require": {
      "re": /(?=[\s\S]*np\.log2)(?=[\s\S]*n \* n)(?=[\s\S]*to_string)/,
      "message": "Build the growth table with n, n squared and np.log2, then print the last ratio."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "speed basics",
    "intro": "No new words. Count table cells, loop steps and growth with your own numbers.",
    "task": "Pick a big table size ({{v:rows}} and {{v:cols}}) and a small table size ({{v:small_rows}} and {{v:small_cols}}). Print both cell counts after labels {{s:\"big cells:\"}} and {{s:\"small cells:\"}} and their whole-number ratio. Pick a loop end from {{n:2}} to {{n:10}}; loop {{v:pendulum}} from {{n:1}} to that end, adding its square to {{v:ticker}} and {{n:2}} to {{v:steps}}. Pick a gauge number and print the loop count, steps, total, whether the total matches the square-sum formula, the linear, quadratic and log step counts, whether linear is below quadratic, and the NumPy quadratic count. Pick your own sizes, loop end and gauge.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+range\s*\()(?=[\s\S]*\*\s*\w+)(?=[\s\S]*np\.log2\s*\()/,
      "message": "Loop over range, multiply for cell counts and squares, and use np.log2 for growth."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "loop inside a loop",
    "ref": {
      "title": "loop inside a loop",
      "text": "A loop inside a loop does the inner work once for every outer pass. With n outer passes and n inner passes, the body runs n times n times.",
      "code": "for i in range(n):\n    for j in range(n):\n        steps += 1",
      "line": "A loop inside a loop does the inner work once for every outer pass"
    },
    "lesson": {
      "lead": "A loop inside a loop does the inner work once for every outer pass. With n outer passes and n inner passes, the body runs n times n times.",
      "steps": [
        "Set n = 6, steps = 0 and pairs = 0.",
        "Loop i and j each from 0 to n - 1 and count one step and one pair inside the inner loop.",
        "Print n, steps, pairs, the n-squared match, a table and the NumPy pair count."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 6\nsteps = 0\npairs = 0\nfor i in range(n):\n    for j in range(n):\n        steps += 1\n        pairs += 1\nprint(\"n:\", n, \"inner steps:\", steps, \"pairs:\", pairs)\nprint(\"n squared:\", n * n, \"matches:\", steps == n * n)\nprint(pd.DataFrame({\"n\": [n], \"steps\": [steps]}).to_string(index=False))\nprint(\"numpy pairs:\", int(np.array([n, n]).prod()))\nplt.close(\"all\")",
      "tip": "The inner loop runs six times for each of six outer passes, so the body runs 36 times. Two loops over n give n squared steps.",
      "output": "n: 6 inner steps: 36 pairs: 36\nn squared: 36 matches: True\n n  steps\n 6     36\nnumpy pairs: 36"
    },
    "task": "Set {{v:n}} to {{n:7}}, {{v:steps}} to {{n:0}} and {{v:pairs}} to {{n:0}}. Loop {{v:i}} and {{v:j}} each over {{fn:range}} of {{v:n}}, adding one to both counters inside the inner loop. Print {{v:n}}, the inner steps, the pairs, {{v:n}} squared, whether they match, a one-row table and the NumPy pairs count. Required output:\n{{out:n: 7 inner steps: 49 pairs: 49 n squared: 49 matches: true\\nn steps\\n7 49\\nnumpy pairs: 49}}",
    "expected": "n: 7 inner steps: 49 pairs: 49 n squared: 49 matches: true\nn steps\n7 49\nnumpy pairs: 49",
    "hint": "Both loops run n times, so the inner body runs n times n times. Add one to steps and pairs inside the inner loop.",
    "require": {
      "re": /(?=[\s\S]*for i in range\(n\))(?=[\s\S]*for j in range\(n\))(?=[\s\S]*steps \+= 1)/,
      "message": "Use two nested loops over n and count each inner pass."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "same job twice cheap",
    "ref": {
      "title": "same job twice cheap",
      "text": "A linear scan looks at each row once. Running it twice doubles the steps, but 100 rows twice is still a small, cheap job.",
      "code": "s1, f1 = scan_steps(values, 99)\ns2, f2 = scan_steps(values, 99)",
      "line": "A linear scan looks at each row once"
    },
    "lesson": {
      "lead": "A linear scan looks at each row once. Running it twice doubles the steps, but 100 rows twice is still a small, cheap job.",
      "steps": [
        "Write scan_steps(values, target) that adds one step per value and stops when it finds the target.",
        "Scan list(range(100)) for 99 twice.",
        "Print both step counts, the total, the cheap label, a table and the NumPy size."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef scan_steps(values, target):\n    steps = 0\n    found = False\n    for v in values:\n        steps += 1\n        if v == target:\n            found = True\n            break\n    return steps, found\nvalues = list(range(100))\ns1, f1 = scan_steps(values, 99)\ns2, f2 = scan_steps(values, 99)\nprint(\"first scan steps:\", s1, \"found:\", f1)\nprint(\"second scan steps:\", s2, \"found:\", f2)\nprint(\"total steps:\", s1 + s2, \"label: still cheap\")\nprint(pd.DataFrame({\"run\": [1, 2], \"steps\": [s1, s2]}).to_string(index=False))\nprint(\"numpy values:\", int(np.array(values).size))\nplt.close(\"all\")",
      "tip": "The target 99 is the last value, so each scan counts 100 steps. Two scans cost 200 steps in total, which is still cheap for a small table.",
      "output": "first scan steps: 100 found: True\nsecond scan steps: 100 found: True\ntotal steps: 200 label: still cheap\n run  steps\n   1    100\n   2    100\nnumpy values: 100"
    },
    "task": "Write {{fn:scan_steps}} with parameters {{v:meter}} and {{v:target}} to count one step per value, set {{v:found}} to {{v:False}} and stop when a value matches the target. Set {{v:meter}} to {{fn:list}} of {{fn:range}} of {{n:300}} and scan for {{v:target}} {{n:120}} twice. Print both scans, the total steps, the {{s:\"still cheap\"}} label, a table of runs and the NumPy value count. Required output:\n{{out:first scan steps: 121 found: true\\nsecond scan steps: 121 found: true\\ntotal steps: 242 label: still cheap\\nrun steps\\n1 121\\n2 121\\nnumpy values: 300}}",
    "expected": "first scan steps: 121 found: true\nsecond scan steps: 121 found: true\ntotal steps: 242 label: still cheap\nrun steps\n1 121\n2 121\nnumpy values: 300",
    "hint": "Count one step for every value you look at. Break as soon as the target is found, so the scan stops at 120.",
    "require": {
      "re": /(?=[\s\S]*def scan_steps\(meter, target\))(?=[\s\S]*break)(?=[\s\S]*np\.array)/,
      "message": "Write scan_steps with a break on the match, run it twice and compare the total with 1000."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "linear scan 1000 rows",
    "ref": {
      "title": "linear scan on 1000 rows",
      "text": "A linear scan on 1000 rows takes about 1000 steps. That is fine for a small job.",
      "code": "table = pd.DataFrame({\"rows\": sizes, \"scan_steps\": sizes})",
      "line": "A linear scan on 1000 rows takes about 1000 steps"
    },
    "lesson": {
      "lead": "A linear scan on 1000 rows takes about 1000 steps. That is fine for a small job. A million rows is the point where you should plan a better design.",
      "steps": [
        "Use sizes 1000 and 10000 rows.",
        "Treat one step per row and build a small table of rows and scan steps.",
        "Print the table, a label for 1000 and 10000 rows, the both-fine check and the NumPy maximum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nsizes = [1000, 10000]\ntable = pd.DataFrame({\"rows\": sizes, \"scan_steps\": sizes})\nprint(table.to_string(index=False))\nprint(\"1000 rows label:\", \"fine\" if 1000 <= 10000 else \"plan better\")\nprint(\"10000 rows label:\", \"fine\" if 10000 <= 10000 else \"plan better\")\nprint(\"both fine:\", all(s <= 10000 for s in sizes))\nprint(\"numpy max scans:\", int(np.array(sizes).max()))\nplt.close(\"all\")",
      "tip": "A linear scan on 1000 rows is fine: one step per row is 1000 steps. Up to 10000 rows is still a fine size for a simple scan.",
      "output": " rows  scan_steps\n 1000        1000\n10000       10000\n1000 rows label: fine\n10000 rows label: fine\nboth fine: True\nnumpy max scans: 10000"
    },
    "task": "Use {{v:sizes}} set to {{s:\"[1500, 1200000]\"}}. Print a table with rows and scan steps for each size. Print the label {{s:\"fine\"}} when a size is at most {{n:10000}}, otherwise {{s:\"plan better\"}}, for both sizes. Print whether both are fine and the NumPy maximum scan count. Required output:\n{{out:rows scans\\n1500 1500\\n1200000 1200000\\n1500 label: fine\\n1200000 label: plan better\\nboth fine: false\\nnumpy max: 1200000}}",
    "expected": "rows scans\n1500 1500\n1200000 1200000\n1500 label: fine\n1200000 label: plan better\nboth fine: false\nnumpy max: 1200000",
    "hint": "A size of 10000 or less is fine. The bigger size needs a better plan. Use np.array on sizes and take the max.",
    "require": {
      "re": /(?=[\s\S]*1200000)(?=[\s\S]*plan better)(?=[\s\S]*np\.array[\s\S]*\.max\()/,
      "message": "Build the size table, label each size at the 10000 threshold and use NumPy max."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "dict lookup vs list",
    "ref": {
      "title": "dict lookup vs list search",
      "text": "A list search checks items one by one. A dict jumps straight to the key.",
      "code": "list_steps += 1\nif v == target:\n    break",
      "line": "A list search checks items one by one"
    },
    "lesson": {
      "lead": "A list search checks items one by one. A dict jumps straight to the key. For 1000 values, the list may check 1000 items while the dict needs one lookup.",
      "steps": [
        "Make values = list(range(1, 1001)) and lookup = {v: v for v in values}.",
        "Count list search steps for target 999 with a loop, and set dict_steps = 1.",
        "Print both step counts, the same-value check, the bucket, a table and the NumPy target."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nvalues = list(range(1, 1001))\nlookup = {v: v for v in values}\ntarget = 999\nlist_steps = 0\nfor v in values:\n    list_steps += 1\n    if v == target:\n        break\ndict_steps = 1\nfound = lookup.get(target)\nprint(\"list search steps:\", list_steps)\nprint(\"dict lookup steps:\", dict_steps)\nprint(\"same value:\", found == target)\nprint(\"bucket:\", \"much faster\" if dict_steps * 100 < list_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"list\", \"dict\"], \"steps\": [list_steps, dict_steps]}).to_string(index=False))\nprint(\"numpy target:\", int(np.array([target]).sum()))\nplt.close(\"all\")",
      "tip": "The list scans 999 items before it finds 999. The dict lookup costs one step, which is the much faster bucket.",
      "output": "list search steps: 999\ndict lookup steps: 1\nsame value: True\nbucket: much faster\nmethod  steps\n  list    999\n  dict      1\nnumpy target: 999"
    },
    "task": "Choose a short list of your own numbers and one target value from that list. Build a dictionary that maps each value to itself. Count the list steps until the target is found, use {{n:1}} step for the dictionary lookup, and print both counts, whether the values match and a short label about which is faster. Any sensible list and target are accepted.",
    "expected": "",
    "hint": "Build the list and the dict, loop until you reach the target, then print the two step counts and the same-value check.",
    "intro": "Choose your own list of values and a target, then compare a list scan with a dict lookup.",
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "list build appends",
    "ref": {
      "title": "cost of building a list by append",
      "text": "Every append adds one step. A loop that appends n times costs n append steps.",
      "code": "built = []\nfor x in range(n):\n    built.append(x)",
      "line": "Every append adds one step"
    },
    "lesson": {
      "lead": "Every append adds one step. A loop that appends n times costs n append steps. Building the same list in one go skips the append calls.",
      "steps": [
        "Set n = 10, built = [] and append_steps = 0.",
        "Append x for each x in range(n) and count one append step per pass.",
        "Build direct = list(range(n)) and print step counts, same-list check, saved steps, a table and the NumPy check."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 10\nbuilt = []\nappend_steps = 0\nfor x in range(n):\n    built.append(x)\n    append_steps += 1\ndirect = list(range(n))\nprint(\"append loop steps:\", append_steps)\nprint(\"direct build appends:\", 0)\nprint(\"same list:\", built == direct)\nprint(\"steps saved:\", append_steps - 0)\nprint(pd.DataFrame({\"build\": [\"append loop\", \"direct\"], \"steps\": [append_steps, 0]}).to_string(index=False))\nprint(\"numpy same:\", np.array_equal(np.array(built), np.array(direct)))\nplt.close(\"all\")",
      "tip": "Appending ten values costs ten append steps. list(range(10)) builds the same list with zero append calls, so ten steps are saved.",
      "output": "append loop steps: 10\ndirect build appends: 0\nsame list: True\nsteps saved: 10\n      build  steps\nappend loop     10\n     direct      0\nnumpy same: True"
    },
    "task": "Set {{v:dial}} to {{n:40}}, {{v:built}} to an empty list and {{v:append_steps}} to {{n:0}}. Loop {{v:scale}} over {{fn:range}} of {{v:dial}}, append {{v:scale}} to {{v:built}} and add one to {{v:append_steps}}. Set {{v:direct}} to {{fn:list}} of {{fn:range}} of {{v:dial}}. Print the append steps, the direct appends, whether the lists are the same, the steps saved, a build table and the NumPy same check. Required output:\n{{out:append loop steps: 40\\ndirect build appends: 0\\nsame list: true\\nsteps saved: 40\\nbuild steps\\nappend loop 40\\ndirect 0\\nnumpy same: true}}",
    "expected": "append loop steps: 40\ndirect build appends: 0\nsame list: true\nsteps saved: 40\nbuild steps\nappend loop 40\ndirect 0\nnumpy same: true",
    "hint": "Count one step for every append. list(range(dial)) builds the same list in one go, so its append count is zero.",
    "require": {
      "re": /(?=[\s\S]*\.append\(scale\))(?=[\s\S]*append_steps \+= 1)(?=[\s\S]*np\.array_equal)/,
      "message": "Append inside a loop and compare with list(range(dial))."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "loops and lookups",
    "intro": "No new words. Count nested loops, scans, lookups and appends with your own values.",
    "task": "Pick a small ruler number and count a nested loop over {{fn:range}} of {{v:ruler}} twice, adding one to {{v:steps}} and {{v:pairs}} inside the inner loop. Pick a tape length and a target number inside it; count a scan to your target twice with a helper {{fn:scan}}. Build a dictionary from {{v:tape}} and look up your target. Pick a number {{v:n2}} and build a list with {{fn:append}} in a loop, then compare it with {{fn:list}} of {{fn:range}}. Print labelled results for the nested counts, both scan counts and found, the dictionary value, the append steps and same check, the NumPy pair check and the NumPy scan count. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+range\s*\([^)]*\)[\s\S]*for\s+\w+\s+in\s+range)(?=[\s\S]*def\s+\w+\s*\()(?=[\s\S]*=\s*\{)(?=[\s\S]*\.append\s*\()/,
      "message": "Use a nested loop over range, a scan helper, a dictionary and append in a loop."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "list comprehension vs loop",
    "ref": {
      "title": "list comprehension vs loop",
      "text": "A list comprehension builds a list in one expression. The result is the same as a loop with append, with fewer counted steps to write and run.",
      "code": "comp = [my_thread * my_thread for my_thread in range(1, n + 1)]",
      "line": "A list comprehension builds a list in one expression"
    },
    "lesson": {
      "lead": "A list comprehension builds a list in one expression. The result is the same as a loop with append, with fewer counted steps to write and run.",
      "steps": [
        "Set n = 10, out = [] and loop_steps = 0.",
        "Build squares with a loop and count two steps per pass.",
        "Build the same list with a comprehension and count n steps, then print steps, same result, label, table and NumPy list."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 10\nout = []\nloop_steps = 0\nfor my_tape in range(1, n + 1):\n    loop_steps += 2\n    out.append(my_tape * my_tape)\ncomp = [my_tape * my_tape for my_tape in range(1, n + 1)]\ncomp_steps = n\nprint(\"loop steps:\", loop_steps)\nprint(\"comprehension steps:\", comp_steps)\nprint(\"same result:\", out == comp)\nprint(\"label:\", \"comprehension cheaper\" if comp_steps < loop_steps else \"close\")\nprint(pd.DataFrame({\"style\": [\"loop\", \"comprehension\"], \"steps\": [loop_steps, comp_steps]}).to_string(index=False))\nprint(\"numpy check:\", (np.arange(1, n + 1) ** 2).tolist())\nplt.close(\"all\")",
      "tip": "The loop counts two steps per item, twenty in total. The comprehension counts one step per item, ten in total, and gives the same squares.",
      "output": "loop steps: 20\ncomprehension steps: 10\nsame result: True\nlabel: comprehension cheaper\n        style  steps\n         loop     20\ncomprehension     10\nnumpy check: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]"
    },
    "task": "Set {{v:thread}} to {{n:12}}. Build the squares from {{n:1}} to {{v:thread}} with a loop that adds {{n:2}} to {{v:loop_steps}} each pass and appends each square. Build the same list with a list comprehension and count {{n:1}} step per value. Print the loop steps, the comprehension steps, whether the results are the same, the {{s:\"comprehension cheaper\"}} label, a style table and the NumPy square list. Required output:\n{{out:loop steps: 24\\ncomprehension steps: 12\\nsame result: true\\nlabel: comprehension cheaper\\nstyle steps\\nloop 24\\ncomprehension 12\\nnumpy squares: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144]}}",
    "expected": "loop steps: 24\ncomprehension steps: 12\nsame result: true\nlabel: comprehension cheaper\nstyle steps\nloop 24\ncomprehension 12\nnumpy squares: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144]",
    "hint": "The comprehension is one line: x * x for x from 1 to thread. Count two steps per pass in the loop and one step per value in the comprehension.",
    "require": {
      "re": /(?=[\s\S]*comp = \[x \* x for x in range\(1, thread \+ 1\)\])(?=[\s\S]*loop_steps \+= 2)(?=[\s\S]*np\.array)/,
      "message": "Build squares with a loop and with a list comprehension, then compare the counted steps."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "join vs adding text",
    "ref": {
      "title": "join vs adding text",
      "text": "Adding text with + in a loop copies the growing text again and again. join copies each piece once.",
      "code": "joined = \"\".join(words)",
      "line": "Adding text with + in a loop copies the growing text again and again"
    },
    "lesson": {
      "lead": "Adding text with + in a loop copies the growing text again and again. join copies each piece once. For ten pieces, the loop copies 55 pieces and join copies 10.",
      "steps": [
        "Make words = [f\"r{i}\" for i in range(10)] and set n = len(words).",
        "Build text by adding each word in a loop, then set joined = \"\".join(words).",
        "Print the loop and join copied-piece counts, the same-text check, saved pieces, a table and the NumPy total."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwords = [f\"r{i}\" for i in range(10)]\nn = len(words)\ntext = \"\"\nfor my_cord in words:\n    text += my_cord\njoined = \"\".join(words)\nloop_pieces = n * (n + 1) // 2\njoin_pieces = n\nprint(\"loop copied pieces:\", loop_pieces)\nprint(\"join copied pieces:\", join_pieces)\nprint(\"same text:\", text == joined)\nprint(\"pieces saved:\", loop_pieces - join_pieces)\nprint(pd.DataFrame({\"method\": [\"add loop\", \"join\"], \"pieces\": [loop_pieces, join_pieces]}).to_string(index=False))\nprint(\"numpy total pieces:\", int(np.array([loop_pieces, join_pieces]).sum()))\nplt.close(\"all\")",
      "tip": "The add loop copies 1 + 2 + ... + 10 = 55 pieces. join copies ten pieces once and makes the same text, so 45 copies are saved.",
      "output": "loop copied pieces: 55\njoin copied pieces: 10\nsame text: True\npieces saved: 45\n  method  pieces\nadd loop      55\n    join      10\nnumpy total pieces: 65"
    },
    "task": "Set {{v:n}} to {{n:12}} and {{v:cord}} to string pieces built from the letter {{s:\"p\"}} plus each number from {{n:0}} to {{n:11}} using {{fn:str}}. Build {{v:string}} by adding each word in a loop, and build {{v:joined}} with {{fn:str.join}} on {{v:cord}}. Set {{v:loop_pieces}} to {{v:n}} times {{v:n}} plus {{v:n}} then whole-number divided by {{n:2}}, and {{v:join_pieces}} to {{v:n}}. Print both piece counts, whether the texts match, the pieces saved, a method table and the NumPy total pieces. Required output:\n{{out:loop copied pieces: 78\\njoin copied pieces: 12\\nsame text: true\\npieces saved: 66\\nmethod pieces\\nadd loop 78\\njoin 12\\nnumpy total pieces: 90}}",
    "expected": "loop copied pieces: 78\njoin copied pieces: 12\nsame text: true\npieces saved: 66\nmethod pieces\nadd loop 78\njoin 12\nnumpy total pieces: 90",
    "hint": "Adding to string in a loop copies a growing piece, so the count is n times n plus n, halved. join copies each word once, so its count is n.",
    "require": {
      "re": /(?=[\s\S]*\.join\(cord\))(?=[\s\S]*loop_pieces = n \* \(n \+ 1\) \/\/ 2)(?=[\s\S]*string \+= w)/,
      "message": "Build string with a plus loop and with str.join, then compare the copied piece counts."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "move work out of loop",
    "ref": {
      "title": "avoid work inside a loop",
      "text": "If a value never changes inside a loop, compute it once before the loop. Doing the same setup for every row repeats the same work.",
      "code": "base = build_base()\noutside_steps = 50",
      "line": "If a value never changes inside a loop, compute it once before the loop"
    },
    "lesson": {
      "lead": "If a value never changes inside a loop, compute it once before the loop. Doing the same setup for every row repeats the same work.",
      "steps": [
        "Set rows = 10. Set inside_steps = rows * 50 for recomputing a 50-step setup for each row.",
        "Write build_base() to add 1 through 50, call it once and set outside_steps = 50.",
        "Build values with the base, then print inside and outside steps, saved steps, label, table and the NumPy first value."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = 10\ndef build_base():\n    total = 0\n    for my_string in range(1, 51):\n        total += my_string\n    return total\ninside_steps = rows * 50\nbase = build_base()\noutside_steps = 50\nvalues = [base + my_wire for my_wire in range(rows)]\nprint(\"inside loop steps:\", inside_steps)\nprint(\"outside loop steps:\", outside_steps)\nprint(\"saved steps:\", inside_steps - outside_steps)\nprint(\"label:\", \"move it out\" if outside_steps < inside_steps else \"keep\")\nprint(pd.DataFrame({\"place\": [\"inside\", \"outside\"], \"steps\": [inside_steps, outside_steps]}).to_string(index=False))\nprint(\"numpy first value:\", int(np.array([values[0]]).sum()))\nplt.close(\"all\")",
      "tip": "Computing the base ten times costs 500 steps. Computing it once costs 50 steps and saves 450 steps. The first value is 1275 + 0 = 1275.",
      "output": "inside loop steps: 500\noutside loop steps: 50\nsaved steps: 450\nlabel: move it out\n  place  steps\n inside    500\noutside     50\nnumpy first value: 1275"
    },
    "task": "Set {{v:wire}} to {{n:15}} and write {{fn:build_base}} to add the numbers from {{n:1}} through {{n:40}} and return the total. Count {{v:inside_steps}} as {{v:wire}} times {{n:40}}, call {{fn:build_base}} once for {{v:base}}, and count {{v:outside_steps}} as {{n:40}}. Build {{v:cable}} by adding each row number from {{n:0}} to {{v:wire}} minus one to {{v:base}}. Print the inside and outside steps, the steps saved, the {{s:\"move it out\"}} label, a place table and the NumPy first value. Required output:\n{{out:inside loop steps: 600\\noutside loop steps: 40\\nsaved steps: 560\\nlabel: move it out\\nplace steps\\ninside 600\\noutside 40\\nnumpy first value: 820}}",
    "expected": "inside loop steps: 600\noutside loop steps: 40\nsaved steps: 560\nlabel: move it out\nplace steps\ninside 600\noutside 40\nnumpy first value: 820",
    "hint": "build_base adds 1 through 40 once. Inside the loop that work would run 15 times, so the inside cost is 15 times 40 and the outside cost is 40.",
    "require": {
      "re": /(?=[\s\S]*def build_base\(\))(?=[\s\S]*inside_steps = wire \* 40)(?=[\s\S]*outside_steps = 40)/,
      "message": "Move the base sum out of the row loop and count both step totals."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "set membership seen",
    "ref": {
      "title": "set membership for seen items",
      "text": "A set answers 'have I seen this?' in one check. A list checks items one by one. When you only need to know if a value is present, use a set.",
      "code": "seen_set = set()\nif x in seen_set:\n    dup_set = x",
      "line": "A set answers 'have I seen this?' in one check"
    },
    "lesson": {
      "lead": "A set answers 'have I seen this?' in one check. A list checks items one by one. When you only need to know if a value is present, use a set.",
      "steps": [
        "Use data = [3, 1, 4, 1, 5].",
        "Find the first duplicate with a seen_list, adding len(seen_list) checks per item.",
        "Find it again with a seen_set, adding one check per item, then print checks, the duplicate, the same-dup check, label, table and NumPy unique."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = [3, 1, 4, 1, 5]\nseen_list = []\nlist_steps = 0\ndup_list = None\nfor my_cable in data:\n    list_steps += len(seen_list)\n    if my_cable in seen_list:\n        dup_list = my_cable\n        break\n    seen_list.append(my_cable)\nseen_set = set()\nset_steps = 0\ndup_set = None\nfor my_cable in data:\n    set_steps += 1\n    if my_cable in seen_set:\n        dup_set = my_cable\n        break\n    seen_set.add(my_cable)\nprint(\"list checks:\", list_steps, \"dup:\", dup_list)\nprint(\"set checks:\", set_steps, \"dup:\", dup_set)\nprint(\"same dup:\", dup_list == dup_set)\nprint(\"label:\", \"set cheaper\" if set_steps < list_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"list\", \"set\"], \"checks\": [list_steps, set_steps]}).to_string(index=False))\nprint(\"numpy unique:\", np.unique(np.array(data)).tolist())\nplt.close(\"all\")",
      "tip": "The list checks 0 + 1 + 2 + 3 = 6 items before it finds the second 1. The set needs four checks and finds the same duplicate.",
      "output": "list checks: 6 dup: 1\nset checks: 4 dup: 1\nsame dup: True\nlabel: set cheaper\nmethod  checks\n  list       6\n   set       4\nnumpy unique: [1, 3, 4, 5]"
    },
    "task": "Use {{v:chain}} set to {{s:\"[3, 8, 1, 8, 4, 9]\"}}. Find the first duplicate with a list, adding the current list length to {{v:list_checks}} before each membership test. Find the same duplicate with a set, adding one check per item. Print both check counts, the duplicate, whether the duplicates match, the {{s:\"set cheaper\"}} label, a method table and the sorted unique values from NumPy. Required output:\n{{out:list checks: 6\\nset checks: 4\\ndup: 8\\nsame dup: true\\nlabel: set cheaper\\nmethod checks\\nlist 6\\nset 4\\nnumpy unique: [1, 3, 4, 8, 9]}}",
    "expected": "list checks: 6\nset checks: 4\ndup: 8\nsame dup: true\nlabel: set cheaper\nmethod checks\nlist 6\nset 4\nnumpy unique: [1, 3, 4, 8, 9]",
    "hint": "The list has to check every item it already holds, so add its length before the test. The set adds one check for each item it visits.",
    "require": {
      "re": /(?=[\s\S]*seen_list = \[\])(?=[\s\S]*seen_set = set\(\))(?=[\s\S]*np\.unique)/,
      "message": "Find the first duplicate with a list and with a set, counting checks for both."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "sort once not many",
    "ref": {
      "title": "sort once instead of many times",
      "text": "Sorting costs about n times log n steps. If you sort the same rows inside a loop, you pay that cost again for every pass.",
      "code": "sort_once = per_sort\nsort_each = per_sort * n",
      "line": "Sorting costs about n times log n steps"
    },
    "lesson": {
      "lead": "Sorting costs about n times log n steps. If you sort the same rows inside a loop, you pay that cost again for every pass. Sort once, then reuse the order.",
      "steps": [
        "Set n = 8 and per_sort = n * int(np.ceil(np.log2(n))).",
        "Set sort_once = per_sort and sort_each = per_sort * n.",
        "Make records, sort them once, then print step counts, label, first and last value, a table and the NumPy sorted list."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 8\nper_sort = n * int(np.ceil(np.log2(n)))\nsort_once = per_sort\nsort_each = per_sort * n\nrecords = [(my_link * 7) % 13 for my_link in range(n)]\nonce = sorted(records)\nprint(\"sort once steps:\", sort_once)\nprint(\"sort inside loop steps:\", sort_each)\nprint(\"label:\", \"much cheaper\" if sort_once * 4 < sort_each else \"close\")\nprint(\"sorted first:\", once[0], \"last:\", once[-1])\nprint(pd.DataFrame({\"plan\": [\"once\", \"each time\"], \"steps\": [sort_once, sort_each]}).to_string(index=False))\nprint(\"numpy sorted:\", np.sort(np.array(records)).tolist())\nplt.close(\"all\")",
      "tip": "One sort of eight rows costs about 24 steps. Sorting again for each of eight rows costs 192 steps. Sorting once saves most of the work.",
      "output": "sort once steps: 24\nsort inside loop steps: 192\nlabel: much cheaper\nsorted first: 0 last: 10\n     plan  steps\n     once     24\neach time    192\nnumpy sorted: [0, 1, 2, 3, 7, 8, 9, 10]"
    },
    "task": "Set {{v:n}} to {{n:20}} and {{v:per_sort}} to {{v:n}} times the whole-number ceiling of {{fn:np.log2}} of {{v:n}}. Set {{v:sort_once}} to {{v:per_sort}} and {{v:sort_each}} to {{v:per_sort}} times {{v:n}}. Build {{v:records}} from each index times {{n:7}} modulo {{n:23}} for {{n:20}} indexes, then sort once. Print the two step counts, the {{s:\"much cheaper\"}} label, the sorted first and last values, a plan table and the NumPy sorted list. Required output:\n{{out:sort once steps: 100\\nsort inside loop steps: 2000\\nlabel: much cheaper\\nsorted first: 0 last: 22\\nplan steps\\nonce 100\\neach time 2000\\nnumpy sorted: [0, 1, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22]}}",
    "expected": "sort once steps: 100\nsort inside loop steps: 2000\nlabel: much cheaper\nsorted first: 0 last: 22\nplan steps\nonce 100\neach time 2000\nnumpy sorted: [0, 1, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22]",
    "hint": "Compute per_sort with n times the ceiling of log2 of n. Sorting inside a loop of n passes repeats that cost n times.",
    "require": {
      "re": /(?=[\s\S]*np\.ceil\(np\.log2\(n\)\))(?=[\s\S]*sort_each = per_sort \* n)(?=[\s\S]*sorted\(records\))/,
      "message": "Compare sorting once with sorting on every one of n passes and sort the records once."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "faster loops",
    "intro": "No new words. Compare loops, joins, repeated setup and duplicate checks with your own data.",
    "task": "Pick a number {{v:link}} from {{n:4}} to {{n:12}}. Build squares from {{n:1}} to link with a loop counting two steps per pass and with a comprehension counting one step per value; print both counts and whether the squares match. Pick a word and numbers to make pieces, build text with a plus loop and with {{fn:str.join}}, and print both step counts and whether the text matches. Pick a lap count and write {{fn:build_base}} that adds {{n:1}} through {{n:20}}; compare inside steps with outside steps and print the base value and saved steps. Pick a list of number texts with one duplicate; find the first duplicate with a list and with a set, print the duplicate and both check counts. Set per_sort to link times the ceiling of {{fn:np.log2}} of link and print the sort-once cost and each-time cost. Pick your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\[[^\]]*for\s+\w+\s+in\s+range\s*\([^)]*\)[^\]]*\])(?=[\s\S]*\.join\s*\()(?=[\s\S]*def\s+build_base)(?=[\s\S]*set\s*\()(?=[\s\S]*np\.ceil\s*\(\s*np\.log2\s*\()/,
      "message": "Use a comprehension, join, a base built outside the loop, a set for duplicates and a single sort cost."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "NumPy whole column",
    "ref": {
      "title": "NumPy does a whole column at once",
      "text": "A Python loop visits one value at a time. NumPy works on the whole column as one array operation.",
      "code": "vector_result = int((col ** 2).sum())",
      "line": "A Python loop visits one value at a time"
    },
    "lesson": {
      "lead": "A Python loop visits one value at a time. NumPy works on the whole column as one array operation. The result is the same, with far fewer counted steps.",
      "steps": [
        "Set n = 1000 and col = np.arange(n, dtype=float).",
        "Count a Python loop that visits each value, then compute (col ** 2).sum() as one array step.",
        "Print loop and array step counts, the same-result check, label, a table and the NumPy result."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nn = 1000\ncol = np.arange(n, dtype=float)\nloop_steps = 0\nloop_total = 0\nfor v in col:\n    loop_steps += 1\n    loop_total += int(v * v)\narray_steps = 1\nvector_result = int((col ** 2).sum())\nprint(\"loop steps:\", loop_steps, \"array steps:\", array_steps)\nprint(\"same result:\", loop_total == vector_result)\nprint(\"label:\", \"array faster\" if array_steps * 100 < loop_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"loop\", \"array\"], \"steps\": [loop_steps, array_steps]}).to_string(index=False))\nprint(\"numpy result:\", vector_result)\nplt.close(\"all\")",
      "tip": "The loop counts 1000 steps, one per value. The NumPy expression counts one array step and gives the same total, so the array is faster.",
      "output": "loop steps: 1000 array steps: 1\nsame result: True\nlabel: array faster\nmethod  steps\n  loop   1000\n array      1\nnumpy result: 332833500"
    },
    "task": "Set {{v:pace}} to {{n:1500}} and {{v:rate}} to {{fn:np.arange}} of {{v:pace}} as floats. Loop over {{v:rate}}, add one to {{v:loop_steps}} and add the whole-number square to {{v:loop_total}} each pass. Set {{v:array_steps}} to {{n:1}} and compute {{v:array_total}} as the whole-number sum of {{v:rate}} times {{v:rate}}. Print the loop steps, the array steps, whether totals match, the {{s:\"array faster\"}} label, a method table and the NumPy total. Required output:\n{{out:loop steps: 1500\\narray steps: 1\\nsame result: true\\nlabel: array faster\\nmethod steps\\nloop 1500\\narray 1\\nnumpy result: 1123875250}}",
    "expected": "loop steps: 1500\narray steps: 1\nsame result: true\nlabel: array faster\nmethod steps\nloop 1500\narray 1\nnumpy result: 1123875250",
    "hint": "A loop takes one step for every value. The NumPy expression rate * rate and np.sum work on the whole column at once, so count one array step.",
    "require": {
      "re": /(?=[\s\S]*for v in rate)(?=[\s\S]*np\.sum\(rate \* rate\))(?=[\s\S]*array_steps = 1)/,
      "message": "Sum the squares with a Python loop and with one NumPy array operation."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "vectorised Pandas",
    "ref": {
      "title": "vectorised vs per-row Pandas",
      "text": "A per-row loop builds one answer at a time. A vectorised Pandas expression works on the whole column and makes the same column of answers in one counted step.",
      "code": "vector_vals = (df[\"a\"] * 2 + df[\"b\"]).to_numpy()",
      "line": "A per-row loop builds one answer at a time"
    },
    "lesson": {
      "lead": "A per-row loop builds one answer at a time. A vectorised Pandas expression works on the whole column and makes the same column of answers in one counted step.",
      "steps": [
        "Set rows = 100 and make df with columns a = np.arange(rows) and b = np.arange(rows) % 7.",
        "Compute answers with a counted loop over range(rows), then with (df[\"a\"] * 2 + df[\"b\"]).to_numpy().",
        "Print per-row and vector steps, same-result check, label, a table and the NumPy sum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = 100\ndf = pd.DataFrame({\"a\": np.arange(rows), \"b\": np.arange(rows) % 7})\nloop_vals = []\nrow_steps = 0\nfor my_loop in range(rows):\n    row_steps += 1\n    loop_vals.append(int(df[\"a\"][my_loop]) * 2 + int(df[\"b\"][my_loop]))\nvector_vals = (df[\"a\"] * 2 + df[\"b\"]).to_numpy()\nprint(\"per-row steps:\", row_steps, \"vector steps:\", 1)\nprint(\"same result:\", loop_vals == vector_vals.tolist())\nprint(\"label:\", \"vector faster\" if 10 < row_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"per-row\", \"vector\"], \"steps\": [row_steps, 1]}).to_string(index=False))\nprint(\"numpy sum:\", int(vector_vals.sum()))\nplt.close(\"all\")",
      "tip": "The per-row loop counts 100 steps. The vector expression counts one step on the whole column and matches every answer, so it is faster.",
      "output": "per-row steps: 100 vector steps: 1\nsame result: True\nlabel: vector faster\n method  steps\nper-row    100\n vector      1\nnumpy sum: 10195"
    },
    "task": "Set {{v:tempo}} to {{n:180}} and make a table with column {{s:\"a\"}} from {{fn:np.arange}} of {{v:tempo}} and column {{s:\"b\"}} from {{fn:np.arange}} of {{v:tempo}} times {{n:2}} modulo {{n:7}}. Build the per-row sums with a loop that adds one to {{v:row_steps}} each row. Build {{v:beat}} as column {{s:\"a\"}} plus column {{s:\"b\"}} with {{v:vector_steps}} set to {{n:1}}. Print both step counts, whether results match, the {{s:\"vector faster\"}} label, a method table and the NumPy sum of {{v:beat}}. Required output:\n{{out:per-row steps: 180\\nvector steps: 1\\nsame result: true\\nlabel: vector faster\\nmethod steps\\nper-row 180\\nvector 1\\nnumpy sum: 16648}}",
    "expected": "per-row steps: 180\nvector steps: 1\nsame result: true\nlabel: vector faster\nmethod steps\nper-row 180\nvector 1\nnumpy sum: 16648",
    "hint": "A per-row loop counts one step per row. The vector expression df[a] + df[b] works on the whole column in one counted step.",
    "require": {
      "re": /(?=[\s\S]*df\["a"\] \+ df\["b"\])(?=[\s\S]*row_steps \+= 1)(?=[\s\S]*vector_steps = 1)/,
      "message": "Build row sums with a loop and with one vectorised Pandas column expression."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "the cost of a copy",
    "ref": {
      "title": "the cost of a copy",
      "text": "A full table copy duplicates every cell. Reading one column touches only that column.",
      "code": "copy_cells = rows * cols\ncopied = df.copy()",
      "line": "A full table copy duplicates every cell"
    },
    "lesson": {
      "lead": "A full table copy duplicates every cell. Reading one column touches only that column. If you only need to read a column, skip the full copy and save work.",
      "steps": [
        "Set rows = 100, cols = 2 and build df with columns a and b.",
        "Set copy_cells = rows * cols for a full df.copy() and read_cells = rows for one column.",
        "Print both cell counts, whether the copy is separate and equal, the label, a table and the NumPy read sum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows, cols = 100, 2\ndf = pd.DataFrame({\"a\": np.arange(rows), \"b\": np.arange(rows) % 5})\ncopy_cells = rows * cols\nread_cells = rows\ncopied = df.copy()\nprint(\"copy cells:\", copy_cells, \"read cells:\", read_cells)\nprint(\"copy separate:\", copied is not df, \"same values:\", copied.equals(df))\nprint(\"label:\", \"avoid extra copies\" if read_cells < copy_cells else \"keep\")\nprint(pd.DataFrame({\"action\": [\"copy table\", \"read column\"], \"cells\": [copy_cells, read_cells]}).to_string(index=False))\nprint(\"numpy read:\", int(df[\"a\"].to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "A full copy of 100 rows and 2 columns copies 200 cells. Reading one column touches 100 cells, so skipping the copy saves 100 cell copies.",
      "output": "copy cells: 200 read cells: 100\ncopy separate: True same values: True\nlabel: avoid extra copies\n     action  cells\n copy table    200\nread column    100\nnumpy read: 4950"
    },
    "task": "Set {{v:loop}} to {{n:160}} and {{v:step}} to {{n:4}}. Make a table with columns {{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}} and {{s:\"d\"}}: column {{s:\"a\"}} is {{fn:np.arange}} of {{v:loop}}, and the other columns are {{fn:np.arange}} of {{v:loop}} with remainders {{n:7}}, {{n:5}} and {{n:3}}. Set {{v:copy_cells}} to {{v:loop}} times {{v:step}} and {{v:read_cells}} to {{v:loop}}. Read column {{s:\"a\"}}, check its values match, and print the copy cells, read cells, same values, the {{s:\"avoid extra copies\"}} label, an action table and the NumPy read sum. Required output:\n{{out:copy cells: 640\\nread cells: 160\\nsame values: true\\nlabel: avoid extra copies\\naction cells\\ncopy table 640\\nread column 160\\nnumpy read: 12720}}",
    "expected": "copy cells: 640\nread cells: 160\nsame values: true\nlabel: avoid extra copies\naction cells\ncopy table 640\nread column 160\nnumpy read: 12720",
    "hint": "A full copy touches loop times step cells. Reading only df[a] touches loop cells. Add the numbers in the column with sum.",
    "require": {
      "re": /(?=[\s\S]*copy_cells = loop \* step)(?=[\s\S]*read_cells = loop)(?=[\s\S]*df\["a"\])(?=[\s\S]*np\.array)?/,
      "message": "Count every cell in a full table copy against reading only one column."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": ".loc vs iterrows steps",
    "ref": {
      "title": ".loc vs iterrows, by steps",
      "text": "iterrows hands you one row at a time, so a loop takes one step per row. loc filter selects the rows you want in one operation.",
      "code": "total = int(df.loc[df[\"score\"] > threshold, \"score\"].sum())",
      "line": "Iterrows hands you one row at a time, so a loop takes one step per row"
    },
    "lesson": {
      "lead": "iterrows hands you one row at a time, so a loop takes one step per row. A .loc filter selects the rows you want in one operation. Count steps, not milliseconds.",
      "steps": [
        "Set df from scores [2, 7, 5, 9] and threshold = 5.",
        "Count iterrows steps and add scores above the threshold.",
        "Get the same total with one .loc filter, then print steps, totals, label, a table and the NumPy check."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"score\": [2, 7, 5, 9]})\nthreshold = 5\nrow_steps = 0\nloop_total = 0\nfor _, row in df.iterrows():\n    row_steps += 1\n    if row[\"score\"] > threshold:\n        loop_total += int(row[\"score\"])\ntotal = int(df.loc[df[\"score\"] > threshold, \"score\"].sum())\nprint(\"iterrows steps:\", row_steps, \"loc steps:\", 1)\nprint(\"loop total:\", loop_total, \"loc total:\", total)\nprint(\"same total:\", loop_total == total)\nprint(\"label:\", \"loc fewer steps\" if 1 < row_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"iterrows\", \"loc\"], \"steps\": [row_steps, 1]}).to_string(index=False))\nprint(\"numpy sum:\", int(df[\"score\"].to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "The iterrows loop takes four steps, one per row. The single .loc filter takes one step and gives the same total, 16.",
      "output": "iterrows steps: 4 loc steps: 1\nloop total: 16 loc total: 16\nsame total: True\nlabel: loc fewer steps\n  method  steps\niterrows      4\n     loc      1\nnumpy sum: 23"
    },
    "task": "Set {{v:scores}} = {{s:\"[2, 9, 4, 8, 10, 3]\"}} and {{v:threshold}} to {{n:7}}. Make a table with column {{s:\"score\"}} set to {{v:scores}}. Count one step per row in a loop over {{fn:df.iterrows}}, adding scores above the threshold to a loop total. Select scores above the threshold with {{fn:df.loc}} in one step and sum them. Print both step counts, both totals, whether totals match, the {{s:\"loc fewer steps\"}} label, a method table and the NumPy sum of the selected scores. Required output:\n{{out:iterrows steps: 6\\nloc steps: 1\\nloop total: 27 loc total: 27\\nsame total: true\\nlabel: loc fewer steps\\nmethod steps\\niterrows 6\\nloc 1\\nnumpy sum: 27}}",
    "expected": "iterrows steps: 6\nloc steps: 1\nloop total: 27 loc total: 27\nsame total: true\nlabel: loc fewer steps\nmethod steps\niterrows 6\nloc 1\nnumpy sum: 27",
    "hint": "iterrows visits all six rows, so row_steps is six. df.loc selects the rows above seven in one step.",
    "require": {
      "re": /(?=[\s\S]*df\.iterrows\(\))(?=[\s\S]*df\.loc\[df\["score"\] > threshold)(?=[\s\S]*loc_steps = 1)/,
      "message": "Loop with iterrows and filter with df.loc, then compare the counted steps."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "caching as a speed tool",
    "ref": {
      "title": "caching again as a speed tool",
      "text": "A cache remembers a result after the first calculation. The next call with the same key skips the compute steps.",
      "code": "if key in cache:\n    stats[\"hits\"] += 1\n    return cache[key]",
      "line": "A cache remembers a result after the first calculation"
    },
    "lesson": {
      "lead": "A cache remembers a result after the first calculation. The next call with the same key skips the compute steps. Count the compute steps to see the saving.",
      "steps": [
        "Make df with x = [2, 4, 6, 8], cache = {} and stats with hits, misses and compute.",
        "Write cached_mean(key). On a miss, add len(df) to stats[\"compute\"], store and return the rounded mean. On a hit, add one hit and return the stored value.",
        "Call it twice for \"mean\", then print the mean, same check, compute steps, uncached steps, hits, misses, label, a table and the NumPy mean."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"x\": [2, 4, 6, 8]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0, \"compute\": 0}\ndef cached_mean(key):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    stats[\"compute\"] += len(df)\n    value = round(float(df[\"x\"].mean()), 2)\n    cache[key] = value\n    return value\na = cached_mean(\"mean\")\nmy_cycle = cached_mean(\"mean\")\nprint(\"mean:\", a, \"same:\", a == my_cycle)\nprint(\"compute steps:\", stats[\"compute\"], \"uncached steps:\", len(df) * 2)\nprint(\"hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nprint(\"label:\", \"cache saves work\" if stats[\"compute\"] < len(df) * 2 else \"no gain\")\nprint(pd.DataFrame({\"call\": [1, 2], \"value\": [a, my_cycle]}).to_string(index=False))\nprint(\"numpy mean:\", round(float(df[\"x\"].to_numpy().mean()), 2))\nplt.close(\"all\")",
      "tip": "The first call computes over four rows and the second hits the cache and computes zero steps. Total compute steps are 4 instead of 8.",
      "output": "mean: 5.0 same: True\ncompute steps: 4 uncached steps: 8\nhits: 1 misses: 1\nlabel: cache saves work\n call  value\n    1    5.0\n    2    5.0\nnumpy mean: 5.0"
    },
    "task": "Set {{v:values}} = {{s:\"[2, 4, 6, 8, 10]\"}}. Make a table with column {{s:\"x\"}} set to {{v:values}}, an empty cache dictionary and counters for hits, misses and compute steps. Write {{fn:cached_mean}} for key {{s:\"x\"}}: on a hit return the stored value, and on a miss add the number of values to the compute count and store the rounded mean. Call it twice. Print the mean, whether the calls match, the compute steps, the uncached steps for two full passes, the hits and misses, the {{s:\"cache saves work\"}} label, a call table and the NumPy mean. Required output:\n{{out:mean: 6.0\\nsame: true\\ncompute steps: 5 uncached steps: 10\\nhits: 1 misses: 1\\nlabel: cache saves work\\ncall value\\n1 6.0\\n2 6.0\\nnumpy mean: 6.0}}",
    "expected": "mean: 6.0\nsame: true\ncompute steps: 5 uncached steps: 10\nhits: 1 misses: 1\nlabel: cache saves work\ncall value\n1 6.0\n2 6.0\nnumpy mean: 6.0",
    "hint": "The miss branch loops once over the five values, so compute steps is five. A second uncached pass would be ten. The second call is a hit.",
    "require": {
      "re": /def\s+cached_mean\s*\(key\)[\s\S]*if\s+key\s+in\s+cache[\s\S]*stats\["compute"\]\s*\+= 1[\s\S]*cached_mean\("mean"\)[\s\S]*cached_mean\("mean"\)/,
      "message": "Memoize the mean, count compute steps on the miss and call it twice."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "vector steps",
    "intro": "No new words. Compare loops with vector steps and cache a repeated mean.",
    "task": "Pick an array size {{v:pulse}} from {{n:100}} to {{n:2000}}. Compare a loop that adds squares of {{fn:np.arange}}(pulse) with one array sum of squares; print both step counts and whether totals match. Pick a row count {{v:tick}} from {{n:40}} to {{n:200}} and make a DataFrame with column {{s:\"a\"}} from {{fn:np.arange}} and column {{s:\"b\"}} from {{fn:np.arange}} times {{n:3}} modulo {{n:5}}; compare per-row sums with one vector column sum and print steps and whether totals match. Pick row and column counts and print copy cell count against a one-column read count. Pick at least four scores and a threshold; compare an iterrows loop with one {{fn:df.loc}} selection and print steps, total and whether totals match. For your tick-row table, cache a mean of column {{s:\"a\"}} that counts one compute step per value; call it twice and print the mean, compute, uncached and hit and miss counts, and the NumPy sum of the vector column. Pick your own sizes, scores and threshold.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.sum\s*\()(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*\.iterrows\s*\()(?=[\s\S]*\.loc\s*\[)(?=[\s\S]*cache)/,
      "message": "Compare loops with NumPy and Pandas vector steps, use df.loc, and cache the mean."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "read only needed columns",
    "ref": {
      "title": "read only the columns you need",
      "text": "Reading every column loads every cell. If you only need one column, ask for that column with usecols.",
      "code": "small = pd.read_csv(io.StringIO(text), usecols=[\"score\"])",
      "line": "Reading every column loads every cell"
    },
    "lesson": {
      "lead": "Reading every column loads every cell. If you only need one column, ask for that column with usecols. Fewer columns means fewer cells to read.",
      "steps": [
        "Make CSV text with columns id, a, b and score for 6 rows.",
        "Read it once in full and once with usecols=[\"score\"].",
        "Print full and needed cell counts, how many times fewer, same-sum check, label, a table and the NumPy score sum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"id,a,b,score\\n1,2,3,10\\n2,4,5,20\\n3,6,7,30\\n4,8,9,40\\n5,10,11,50\\n6,12,13,60\"\nfull = pd.read_csv(io.StringIO(text))\nsmall = pd.read_csv(io.StringIO(text), usecols=[\"score\"])\nfull_cells = full.shape[0] * full.shape[1]\nsmall_cells = small.shape[0] * small.shape[1]\nprint(\"full cells:\", full_cells, \"needed cells:\", small_cells)\nprint(\"fewer by:\", full_cells // small_cells)\nprint(\"same score sum:\", int(full[\"score\"].sum()) == int(small[\"score\"].sum()))\nprint(\"label:\", \"read fewer columns\" if small_cells < full_cells else \"keep all\")\nprint(pd.DataFrame({\"read\": [\"full\", \"score only\"], \"cells\": [full_cells, small_cells]}).to_string(index=False))\nprint(\"numpy sum:\", int(small[\"score\"].to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "The full table has 6 rows times 4 columns = 24 cells. Reading only score gives 6 cells, four times fewer, and the score sum is the same.",
      "output": "full cells: 24 needed cells: 6\nfewer by: 4\nsame score sum: True\nlabel: read fewer columns\n      read  cells\n      full     24\nscore only      6\nnumpy sum: 210"
    },
    "task": "Make CSV text with header {{s:\"id,a,b,c,score\"}} and Set {{v:row_count}} to {{n:10}} and {{v:multiplier}} to {{n:4}}. Make rows for ids {{n:1}} through {{v:row_count}}: columns {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"c\"}} hold the id, id plus one and id plus two, and {{s:\"score\"}} holds the id times {{v:multiplier}}. Read the whole table and read only column {{s:\"score\"}} with {{v:usecols}}. Print the full cell count, the needed cell count, how many times fewer that is, whether the score sums match, the {{s:\"read fewer columns\"}} label, a read table and the NumPy score sum. Required output:\n{{out:full cells: 50\\nneeded cells: 10\\nfewer by: 5\\nsame score sum: true\\nlabel: read fewer columns\\nread cells\\nfull 50\\nscore only 10\\nnumpy sum: 220}}",
    "expected": "full cells: 50\nneeded cells: 10\nfewer by: 5\nsame score sum: true\nlabel: read fewer columns\nread cells\nfull 50\nscore only 10\nnumpy sum: 220",
    "hint": "A ten-row table with five columns has fifty cells. Reading only score has ten cells. Use len on the table and its columns.",
    "require": {
      "re": /(?=[\s\S]*usecols=\["score"\])(?=[\s\S]*full_cells = len\(full\) \* len\(full\.columns\))(?=[\s\S]*needed_cells = len\(small\) \* len\(small\.columns\))/,
      "message": "Read a CSV twice, once with all columns and once with usecols for score only."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "chunked CSV work",
    "ref": {
      "title": "chunked work on a big CSV",
      "text": "Reading a huge CSV in chunks keeps only a few rows in memory at a time. You still visit every row, but the peak size of the table stays small.",
      "code": "for chunk in pd.read_csv(io.StringIO(rows), chunksize=5):",
      "line": "Reading a huge CSV in chunks keeps only a few rows in memory at a time"
    },
    "lesson": {
      "lead": "Reading a huge CSV in chunks keeps only a few rows in memory at a time. You still visit every row, but the peak size of the table stays small.",
      "steps": [
        "Make CSV text with header id,score and 12 rows where score is i * 2.",
        "Read it with pd.read_csv(io.StringIO(rows), chunksize=5).",
        "Count chunks, rows and score sum, then print the chunk checks, a table and the NumPy total."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"id,score\\n\" + \"\\n\".join(f\"{i},{i * 2}\" for i in range(1, 13))\nchunks = 0\ntotal_rows = 0\ntotal_score = 0\nfor chunk in pd.read_csv(io.StringIO(text), chunksize=5):\n    chunks += 1\n    total_rows += len(chunk)\n    total_score += int(chunk[\"score\"].sum())\nprint(\"chunks:\", chunks, \"rows:\", total_rows)\nprint(\"score sum:\", total_score)\nprint(\"whole file rows:\", 12, \"smaller peak:\", chunks > 1)\nprint(pd.DataFrame({\"chunks\": [chunks], \"rows_per_chunk\": [5]}).to_string(index=False))\nprint(\"numpy total:\", int(np.array([total_rows, total_score]).sum()))\nplt.close(\"all\")",
      "tip": "Twelve rows with chunks of five make three chunks: five, five and two rows. The score sum is the same as reading the whole file, but the peak table is smaller.",
      "output": "chunks: 3 rows: 12\nscore sum: 156\nwhole file rows: 12 smaller peak: True\n chunks  rows_per_chunk\n      3               5\nnumpy total: 168"
    },
    "task": "Set {{v:row_count}} to {{n:24}}, {{v:multiplier}} to {{n:3}} and {{v:chunk_size}} to {{n:8}}. Make CSV text with header {{s:\"id,score\"}} and rows for ids {{n:1}} through {{v:row_count}}, where score is the id times {{v:multiplier}}. Read it in chunks of {{v:chunk_size}} rows using {{fn:pd.read_csv}}, counting chunks, rows and the score total. Read the whole file once too. Print the chunk count and row count, the score sum, the whole file row count, whether chunks keep a smaller peak, a chunk table and the NumPy total of chunk row counts. Required output:\n{{out:chunks: 3 rows: 24\\nscore sum: 900\\nwhole rows: 24 smaller peak: true\\nchunks rows_per_chunk\\n3 8\\nnumpy total: 24}}",
    "expected": "chunks: 3 rows: 24\nscore sum: 900\nwhole rows: 24 smaller peak: true\nchunks rows_per_chunk\n3 8\nnumpy total: 24",
    "hint": "The loop runs three times because 24 rows split into chunks of 8. Add each chunk's length and score sum as you go.",
    "require": {
      "re": /(?=[\s\S]*row_count\s*=\s*\d+)(?=[\s\S]*multiplier\s*=\s*\d+)(?=[\s\S]*chunk_size\s*=\s*\d+)(?=[\s\S]*chunksize\s*=\s*chunk_size)(?=[\s\S]*for chunk in pd\.read_csv)(?=[\s\S]*total_score \+= int\(chunk\["score"\]\.sum\(\)\))/,
      "message": "Read CSV text in chunks of 8 with pd.read_csv, sum the scores and count rows."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "lookup table once",
    "ref": {
      "title": "build a lookup table once",
      "text": "Many lookups over the same records are fast if you build a dict first.",
      "code": "lookup = {r[\"id\"]: r[\"score\"] for r in records}",
      "line": "Many lookups over the same records are fast if you build a dict first"
    },
    "lesson": {
      "lead": "Many lookups over the same records are fast if you build a dict first. Building the dict costs one pass over the records, then every lookup costs one step instead of scanning the records again.",
      "steps": [
        "Make records for ids 1 to 5 with score i * 10.",
        "Build lookup = {r[\"id\"]: r[\"score\"] for r in records} and queries = [3, 1, 4, 3, 2] * 4.",
        "Set lookup_steps = len(queries) and scan_steps = len(queries) * len(records). Print build steps, lookup and scan steps, the same-result check, label, a table and the NumPy first five results."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrecords = [{\"id\": i, \"score\": i * 10} for i in range(1, 6)]\nlookup = {r[\"id\"]: r[\"score\"] for r in records}\nqueries = [3, 1, 4, 3, 2] * 4\nlookup_steps = len(queries)\nscan_steps = len(queries) * len(records)\nout = [lookup[my_stride] for my_stride in queries]\nprint(\"build steps:\", len(records))\nprint(\"lookup steps:\", lookup_steps, \"scan steps:\", scan_steps)\nprint(\"same result:\", out[:5] == [30, 10, 40, 30, 20])\nprint(\"label:\", \"lookup table wins\" if lookup_steps < scan_steps else \"close\")\nprint(pd.DataFrame({\"method\": [\"dict lookup\", \"scan each\"], \"steps\": [lookup_steps, scan_steps]}).to_string(index=False))\nprint(\"numpy first five:\", np.array(out[:5]).tolist())\nplt.close(\"all\")",
      "tip": "One pass builds a dict of five records. Twenty lookups cost twenty steps, while scanning the records each time would cost 100 steps.",
      "output": "build steps: 5\nlookup steps: 20 scan steps: 100\nsame result: True\nlabel: lookup table wins\n     method  steps\ndict lookup     20\n  scan each    100\nnumpy first five: [30, 10, 40, 30, 20]"
    },
    "task": "Set {{v:records}} to dictionaries for ids {{n:1}} through {{n:10}} where each score is the id times {{n:4}}. Build {{v:lookup}} from each record's {{s:\"id\"}} to its {{s:\"score\"}}. Set {{v:queries}} to {{s:\"[2, 9, 2, 6, 1]\"}} repeated {{n:4}} times. Count one step per query for the lookup and count one step per record for each query in a scan. Print the build steps, the lookup steps, the scan steps, whether the results match, the {{s:\"lookup table wins\"}} label, a method table and the NumPy scores for the first five queries. Required output:\n{{out:build steps: 10\\nlookup steps: 20 scan steps: 200\\nsame result: true\\nlabel: lookup table wins\\nmethod steps\\ndict lookup 20\\nscan each 200\\nnumpy first five: [8, 36, 8, 24, 4]}}",
    "expected": "build steps: 10\nlookup steps: 20 scan steps: 200\nsame result: true\nlabel: lookup table wins\nmethod steps\ndict lookup 20\nscan each 200\nnumpy first five: [8, 36, 8, 24, 4]",
    "hint": "Building the lookup visits ten records once. Each dict lookup is one step, while each scan checks all ten records. The query list has twenty items.",
    "require": {
      "re": /(?=[\s\S]*lookup = \{r\["id"\]: r\["score"\] for r in records\})(?=[\s\S]*queries = \[2, 9, 2, 6, 1\] \* 4)(?=[\s\S]*scan_steps = len\(queries\) \* len\(records\))/,
      "message": "Build a dictionary once from records, then answer twenty queries with one lookup step each."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "filter before heavy work",
    "ref": {
      "title": "filter before the heavy work",
      "text": "If only a few rows need the heavy calculation, filter first. The heavy work then runs on the kept rows instead of every row.",
      "code": "chosen = df[df[\"value\"] >= 90]",
      "line": "If only a few rows need the heavy calculation, filter first"
    },
    "lesson": {
      "lead": "If only a few rows need the heavy calculation, filter first. The heavy work then runs on the kept rows instead of every row.",
      "steps": [
        "Set rows = 100 and build df with value = np.arange(rows).",
        "Set chosen = df[df[\"value\"] >= 90]. Set full_steps = rows * 3 and filter_steps = len(chosen) * 3.",
        "Compare the total of all values with the total of kept values, print counts, steps, same-total check, label, a table and the first three kept values."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = 100\ndf = pd.DataFrame({\"value\": np.arange(rows)})\nchosen = df[df[\"value\"] >= 90]\nfull_steps = rows * 3\nfilter_steps = len(chosen) * 3\nprint(\"rows all:\", len(df), \"rows kept:\", len(chosen))\nprint(\"heavy steps all:\", full_steps, \"kept:\", filter_steps)\nprint(\"same total on kept:\", int(df[\"value\"].to_numpy().sum()) == int(chosen[\"value\"].to_numpy().sum()))\nprint(\"label:\", \"filter first\" if filter_steps < full_steps else \"close\")\nprint(pd.DataFrame({\"plan\": [\"all rows\", \"kept rows\"], \"steps\": [full_steps, filter_steps]}).to_string(index=False))\nprint(\"numpy kept:\", chosen[\"value\"].to_numpy().tolist()[:3])\nplt.close(\"all\")",
      "tip": "Only the ten rows from 90 to 99 pass the filter. Heavy work on all rows counts 300 steps, while doing it after the filter counts 30 steps.",
      "output": "rows all: 100 rows kept: 10\nheavy steps all: 300 kept: 30\nsame total on kept: False\nlabel: filter first\n     plan  steps\n all rows    300\nkept rows     30\nnumpy kept: [90, 91, 92]"
    },
    "task": "Set {{v:my_timer}} to {{n:250}} and make a table with column {{s:\"value\"}} from {{fn:np.arange}} of {{v:my_timer}}. Keep only my_timer with value at least {{n:240}}. Count four heavy steps per row for the full table and for the kept my_timer. Print my_timer all, my_timer kept, heavy steps for both, whether the heavy total matches, the {{s:\"filter first\"}} label, a plan table and the first three kept values from NumPy. Required output:\n{{out:rows all: 250 rows kept: 10\\nheavy steps all: 1000 kept: 40\\nsame work: false\\nlabel: filter first\\nplan steps\\nall rows 1000\\nkept rows 40\\nnumpy kept: [240, 241, 242]}}",
    "expected": "rows all: 250 rows kept: 10\nheavy steps all: 1000 kept: 40\nsame work: false\nlabel: filter first\nplan steps\nall rows 1000\nkept rows 40\nnumpy kept: [240, 241, 242]",
    "hint": "Only the ten values from 240 through 249 are kept. Heavy steps are four per row, so the kept cost is ten times four.",
    "require": {
      "re": /(?=[\s\S]*chosen = df\[df\["value"\] >= 240\])(?=[\s\S]*filter_steps = len\(chosen\) \* 4)(?=[\s\S]*full_steps = my_timer \* 4)/,
      "message": "Filter to values at least 240 before the heavy work and compare step counts."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "two sums in one pass",
    "ref": {
      "title": "two sums in one pass",
      "text": "Two separate loops visit the list twice. One loop can count the items and add them at the same time, so it reads each value only once.",
      "code": "for x in nums:\n    total += x\n    count += 1",
      "line": "Two separate loops visit the list twice"
    },
    "lesson": {
      "lead": "Two separate loops visit the list twice. One loop can count the items and add them at the same time, so it reads each value only once.",
      "steps": [
        "Set nums = list(range(1, 11)). Set two_pass_steps = len(nums) * 2.",
        "Loop over nums once, adding x to total, adding one to count and adding one to one_pass_steps.",
        "Print both step counts, count and total, the label, a table and the NumPy sum check."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnums = list(range(1, 11))\ntwo_pass_steps = len(nums) * 2\none_pass_steps = 0\ntotal = 0\ncount = 0\nfor x in nums:\n    total += x\n    count += 1\n    one_pass_steps += 1\nprint(\"two passes steps:\", two_pass_steps)\nprint(\"one pass steps:\", one_pass_steps)\nprint(\"count:\", count, \"total:\", total)\nprint(\"label:\", \"one pass saves steps\" if one_pass_steps < two_pass_steps else \"close\")\nprint(pd.DataFrame({\"passes\": [2, 1], \"steps\": [two_pass_steps, one_pass_steps]}).to_string(index=False))\nprint(\"numpy check:\", int(np.array(nums).sum()) == total)\nplt.close(\"all\")",
      "tip": "Two loops over ten values cost twenty steps. One loop costs ten steps and gets both the count, 10, and the total, 55, in the same pass.",
      "output": "two passes steps: 20\none pass steps: 10\ncount: 10 total: 55\nlabel: one pass saves steps\n passes  steps\n      2     20\n      1     10\nnumpy check: True"
    },
    "task": "Set {{v:my_clock}} to {{fn:list}} of {{fn:range}} from {{n:1}} to {{n:31}}. Set {{v:two_pass_steps}} to the length times {{n:2}}. Count {{v:one_pass_steps}}, {{v:my_watch}} and {{v:my_stopwatch}} in one loop over {{v:my_clock}}, adding the value to my_watch and one to my_stopwatch and steps each pass. Print the two-pass steps, one-pass steps, my_stopwatch, my_watch and whether one pass saves steps, a passes table and the NumPy sum check. Required output:\n{{out:two passes steps: 60\\none pass steps: 30\\ncount: 30 total: 465\\none pass saves: true\\npasses steps\\n2 60\\n1 30\\nnumpy check: true}}",
    "expected": "two passes steps: 60\none pass steps: 30\ncount: 30 total: 465\none pass saves: true\npasses steps\n2 60\n1 30\nnumpy check: true",
    "hint": "One loop over thirty numbers takes thirty steps. Two separate loops would take sixty. Add to my_watch, my_stopwatch and steps in the same pass.",
    "require": {
      "re": /(?=[\s\S]*for x in my_clock)(?=[\s\S]*two_pass_steps = len\(my_clock\) \* 2)(?=[\s\S]*one_pass_steps \+= 1)(?=[\s\S]*np\.array\(my_clock\)\.sum\(\))/,
      "message": "Count and sum the numbers in one loop and compare with two separate passes."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "fewer cells",
    "intro": "No new words. Read only needed columns and rows, use a lookup and skip heavy work.",
    "task": "Pick eight ids for a table with header {{s:\"id,a,b,score\"}} where score is id times a number you pick; read it fully and read only {{s:\"score\"}} with {{fn:usecols}}, then print full and needed cell counts. Pick a row count and chunk size; build CSV text with header {{s:\"id,val\"}} where val is id times a number you pick, read it in chunks with pandas, and print chunk count, rows and val sum. Pick eight ids and a score scale to build a lookup; repeat a query list you pick three times and count lookup steps against scanning every record per query; print lookup steps, scan steps and results sum. Pick 100 or more values with {{fn:np.arange}}, keep values at least a cutoff you pick, and print heavy steps at two per row for all and kept rows. Pick a top number from {{n:10}} to {{n:30}}, sum {{n:1}} through it in one pass and two passes, and print one-pass, two-pass steps and total. Print the NumPy sum of your lookup results. Pick your own ids, scales, chunk size and cutoff.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*usecols)(?=[\s\S]*chunksize)(?=[\s\S]*\.get\s*\()(?=[\s\S]*np\.arange)(?=[\s\S]*np\.sum)/,
      "message": "Use usecols, chunksize, a dict lookup with .get, a NumPy filter and one-pass sum."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "check how steps scale",
    "ref": {
      "title": "check how steps scale",
      "text": "Run a small size and a larger size, then compare the step counts.",
      "code": "table = pd.DataFrame({\"n\": ns, \"linear\": linear, \"quadratic\": quadratic, \"log\": log_steps})",
      "line": "Run a small size and a larger size, then compare the step counts"
    },
    "lesson": {
      "lead": "Run a small size and a larger size, then compare the step counts. When n grows ten times, linear steps grow about ten times, quadratic steps grow about a hundred times, and log steps grow only a little.",
      "steps": [
        "Use ns = [10, 100].",
        "Set linear = ns, quadratic = n * n for each n, and log_steps = ceil(log2(n)) for each n.",
        "Print the table, linear and quadratic growth factors, log added steps, the label and the NumPy quadratic list."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nns = [10, 100]\nlinear = [n for n in ns]\nquadratic = [n * n for n in ns]\nlog_steps = [int(np.ceil(np.log2(n))) for n in ns]\ntable = pd.DataFrame({\"n\": ns, \"linear\": linear, \"quadratic\": quadratic, \"log\": log_steps})\nprint(table.to_string(index=False))\nprint(\"linear growth x:\", linear[1] // linear[0])\nprint(\"quadratic growth x:\", quadratic[1] // quadratic[0])\nprint(\"log added steps:\", log_steps[1] - log_steps[0])\nprint(\"label:\", \"quadratic grows fastest\" if quadratic[1] > linear[1] * 50 else \"close\")\nprint(\"numpy growth:\", np.array(quadratic).tolist())\nplt.close(\"all\")",
      "tip": "When n grows from 10 to 100, linear steps grow ten times and quadratic steps grow a hundred times. Log steps rise from 4 to 7, only three more steps.",
      "output": "  n  linear  quadratic  log\n 10      10        100    4\n100     100      10000    7\nlinear growth x: 10\nquadratic growth x: 100\nlog added steps: 3\nlabel: quadratic grows fastest\nnumpy growth: [100, 10000]"
    },
    "task": "Use {{v:ns}} set to {{s:\"[15, 150]\"}}. Build a table with columns {{s:\"n\"}}, {{s:\"linear\"}}, {{s:\"quadratic\"}} and {{s:\"log\"}}, where log uses the whole-number ceiling of {{fn:np.log2}}. Print the table, the linear growth factor, the quadratic growth factor, the extra log steps, the {{s:\"quadratic grows fastest\"}} label and the NumPy quadratic list. Required output:\n{{out:n linear quadratic log\\n15 15 225 4\\n150 150 22500 8\\nlinear growth: 10\\nquadratic growth: 100\\nlog added steps: 4\\nlabel: quadratic grows fastest\\nnumpy quadratic: [225, 22500]}}",
    "expected": "n linear quadratic log\n15 15 225 4\n150 150 22500 8\nlinear growth: 10\nquadratic growth: 100\nlog added steps: 4\nlabel: quadratic grows fastest\nnumpy quadratic: [225, 22500]",
    "hint": "When n grows ten times, linear grows about ten times and quadratic grows about a hundred times. Log uses the ceiling of np.log2.",
    "require": {
      "re": /(?=[\s\S]*np\.ceil\(np\.log2\(n\)\))(?=[\s\S]*quadratic = \[n \* n for n in ns\])(?=[\s\S]*quadratic growth:)/,
      "message": "Build linear, quadratic and log step counts for both sizes and compare their growth."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "profile with perf_counter",
    "ref": {
      "title": "profile with time.perf_counter",
      "text": "perf_counter() gives a timer reading that you can subtract. Do not print the exact time: it changes on every run.",
      "code": "t0 = time.perf_counter()\nslow_steps += 1\nt1 = time.perf_counter()",
      "line": "Perf_counter() gives a timer reading that you can subtract"
    },
    "lesson": {
      "lead": "time.perf_counter() gives a timer reading that you can subtract. Do not print the exact time: it changes on every run. Compare the step counts and print a fixed bucket such as much faster.",
      "steps": [
        "Import time. Set slow_steps = 0 and make data = list(range(2000)).",
        "Wrap a loop over data with t0 = time.perf_counter() and t1 = time.perf_counter(), adding one step per value. Set found = 1999.",
        "Look up 1999 in a dict built from data as one step, wrapped with its own timer. Print slow steps, one fast lookup step, the bucket, a timer-type check, a table and the NumPy size."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = list(range(2000))\nslow_steps = 0\nt0 = time.perf_counter()\nfor my_pace in data:\n    slow_steps += 1\nt1 = time.perf_counter()\nt2 = time.perf_counter()\nfast_lookup = {my_pace: my_pace for my_pace in data}\nfound = fast_lookup[1999]\nt3 = time.perf_counter()\nprint(\"slow steps:\", slow_steps)\nprint(\"fast lookup steps:\", 1)\nprint(\"bucket:\", \"much faster\" if 1 * 100 < slow_steps else \"close\")\nprint(\"timers are numbers:\", isinstance(t1 - t0, float) and isinstance(t3 - t2, float))\nprint(pd.DataFrame({\"method\": [\"slow scan\", \"dict lookup\"], \"steps\": [slow_steps, 1]}).to_string(index=False))\nprint(\"numpy size:\", len(np.array(data)))\nplt.close(\"all\")",
      "tip": "The timers only confirm that the two parts ran. The printed lines show step counts and the fixed much faster bucket, never a changing number of milliseconds.",
      "output": "slow steps: 2000\nfast lookup steps: 1\nbucket: much faster\ntimers are numbers: True\n     method  steps\n  slow scan   2000\ndict lookup      1\nnumpy size: 2000"
    },
    "task": "Set {{v:my_metronome}} to {{fn:list}} of {{fn:range}} of {{n:2500}}. Measure a loop over {{v:my_metronome}} with {{fn:time.perf_counter}} and count one slow step per item. Build a dictionary lookup from {{v:my_metronome}}, time one lookup for {{n:2499}}, and count one fast step. Do not print the timer readings; only check that both time differences are numbers. Print the slow steps, the fast lookup steps, the bucket {{s:\"much faster\"}} when one hundred fast steps are still below slow steps, the timer check, a method table and the NumPy size. Required output:\n{{out:slow steps: 2500\\nfast lookup steps: 1\\nbucket: much faster\\ntimers are numbers: true\\nmethod steps\\nslow scan 2500\\ndict lookup 1\\nnumpy size: 2500}}",
    "expected": "slow steps: 2500\nfast lookup steps: 1\nbucket: much faster\ntimers are numbers: true\nmethod steps\nslow scan 2500\ndict lookup 1\nnumpy size: 2500",
    "hint": "Take a timer reading before and after each part. Use the differences only to check they are numbers. Print the counted steps and the bucket, never the timer values.",
    "require": {
      "re": /time\.perf_counter\(\)[\s\S]*my_metronome[\s\S]*fast_steps\s*=\s*1[\s\S]*timers are numbers:/,
      "message": "Time a slow scan and a dict lookup with perf_counter, count steps and print a fixed bucket instead of exact time."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "choose plan by size",
    "ref": {
      "title": "choose a plan by size",
      "text": "Small inputs can use a simple scan. Big inputs need a better plan such as a dict lookup.",
      "code": "if n <= 10000:\n    plans.append((\"scan\", n))",
      "line": "Small inputs can use a simple scan"
    },
    "lesson": {
      "lead": "Small inputs can use a simple scan. Big inputs need a better plan such as a dict lookup. Pick the plan from the number of rows before you write the loop.",
      "steps": [
        "Use rows_list = [500, 50000].",
        "Loop over rows_list. If n <= 10000 append (\"scan\", n), else append (\"dict\", 1).",
        "Print the plans, the small and large plan names, the much-fewer-steps check, a table and the NumPy row sum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows_list = [500, 50000]\nplans = []\nfor n in rows_list:\n    if n <= 10000:\n        plans.append((\"scan\", n))\n    else:\n        plans.append((\"dict\", 1))\nprint(\"plans:\", plans)\nprint(\"small plan:\", plans[0][0], \"large plan:\", plans[1][0])\nprint(\"large much fewer steps:\", plans[1][1] * 100 < plans[0][1])\nprint(pd.DataFrame({\"rows\": rows_list, \"plan\": [my_rate[0] for my_rate in plans], \"steps\": [my_rate[1] for my_rate in plans]}).to_string(index=False))\nprint(\"numpy rows:\", int(np.array(rows_list).sum()))\nplt.close(\"all\")",
      "tip": "500 rows uses a scan of 500 steps. 50000 rows uses a dict plan of one lookup step, which is far fewer steps for the big input.",
      "output": "plans: [('scan', 500), ('dict', 1)]\nsmall plan: scan large plan: dict\nlarge much fewer steps: True\n rows plan  steps\n  500 scan    500\n50000 dict      1\nnumpy rows: 50500"
    },
    "task": "Use {{v:rows_list}} set to {{s:\"[800, 120000, 15000, 250]\"}}. Build {{v:plans}} by adding the pair {{s:\"scan\"}} with the row count when a size is at most {{n:12000}}, otherwise add {{s:\"dict\"}} with {{n:1}} step. Print the plans, the small plan name, the large plan name, the {{s:\"large much fewer steps\"}} check comparing the large dictionary steps with the large row count, a table of rows, plan and steps, and the NumPy row sum. Required output:\n{{out:plans: [('scan', 800), ('dict', 1), ('dict', 1), ('scan', 250)]\\nsmall plan: scan large plan: dict\\nlarge much fewer steps: true\\nrows plan steps\\n800 scan 800\\n120000 dict 1\\n15000 dict 1\\n250 scan 250\\nnumpy rows: 136050}}",
    "expected": "plans: [('scan', 800), ('dict', 1), ('dict', 1), ('scan', 250)]\nsmall plan: scan large plan: dict\nlarge much fewer steps: true\nrows plan steps\n800 scan 800\n120000 dict 1\n15000 dict 1\n250 scan 250\nnumpy rows: 136050",
    "hint": "Append a tuple for each size. Sizes at most 12000 use scan with n steps. Larger sizes use dict with one step.",
    "require": {
      "re": /(?=[\s\S]*for n in rows_list)(?=[\s\S]*if n <= 12000)(?=[\s\S]*plans\.append\(\("dict", 1\)\))(?=[\s\S]*np\.array\(rows_list\)\.sum\(\))/,
      "message": "Pick scan for sizes at most 12000 and dict for bigger sizes, then compare the big plan steps with the big row count."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "group sums with a dict",
    "ref": {
      "title": "group sums with a dict",
      "text": "A dict can add totals for each key in one pass. Checking every earlier pair for each new pair would take a loop inside a loop, which costs n squared steps.",
      "code": "totals[key] = totals.get(key, 0) + value",
      "line": "A dict can add totals for each key in one pass"
    },
    "lesson": {
      "lead": "A dict can add totals for each key in one pass. Checking every earlier pair for each new pair would take a loop inside a loop, which costs n squared steps.",
      "steps": [
        "Make pairs = [(\"a\", 2), (\"b\", 3), (\"a\", 5), (\"b\", 1), (\"a\", 4)].",
        "Loop once over pairs, adding each value to totals[key] with totals.get(key, 0). Set one_pass_steps = len(pairs) and nested_steps = len(pairs) * len(pairs).",
        "Print the sorted totals, step counts, label, a table and the NumPy sum of the grouped values."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\npairs = [(\"a\", 2), (\"b\", 3), (\"a\", 5), (\"b\", 1), (\"a\", 4)]\ntotals = {}\nfor key, value in pairs:\n    totals[key] = totals.get(key, 0) + value\none_pass_steps = len(pairs)\nnested_steps = len(pairs) * len(pairs)\nprint(\"totals:\", sorted(totals.items()))\nprint(\"one pass steps:\", one_pass_steps, \"nested steps:\", nested_steps)\nprint(\"label:\", \"dict grouping wins\" if one_pass_steps < nested_steps else \"close\")\nprint(pd.DataFrame({\"steps\": [one_pass_steps, nested_steps]}, index=[\"one pass\", \"nested\"]).to_string())\nprint(\"numpy grouped sum:\", sum(np.array(list(totals.values())).tolist()))\nplt.close(\"all\")",
      "tip": "One pass over five pairs costs five steps. Comparing every pair with every other pair costs 25 steps. The grouped totals are a: 11 and b: 4.",
      "output": "totals: [('a', 11), ('b', 4)]\none pass steps: 5 nested steps: 25\nlabel: dict grouping wins\n          steps\none pass      5\nnested       25\nnumpy grouped sum: 15"
    },
    "task": "Choose your own list of pairs, each with a short label and a number. Add the numbers for each label into a dictionary with {{fn:dict.get}} in one pass. Print the sorted totals and the number of pairs. Any sensible pairs are accepted.",
    "expected": "",
    "hint": "Start each new label from zero with totals.get(key, 0). Loop over the pairs once, then print sorted(totals.items()).",
    "intro": "Choose your own pairs of labels and numbers, then add them per label in one pass.",
    "open": true
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "tuning checklist",
    "ref": {
      "title": "a tuning checklist",
      "text": "Before you tune a program, check the work: count the steps, use a dict for lookups, join text, filter first and skip copies.",
      "code": "checks[\"saved\"] = checks[\"slow_steps\"] - checks[\"fast_steps\"]",
      "line": "Before you tune a program, check the work: count the steps, use a dict for lookups, join text,…"
    },
    "lesson": {
      "lead": "Before you tune a program, check the work: count the steps, use a dict for lookups, join text, filter first and skip copies. A small table of slow and fast step counts shows where the biggest saving is.",
      "steps": [
        "Make checks with tricks dict lookup, join text, filter first and no copy, slow_steps [1000, 55, 300, 200] and fast_steps [1, 10, 30, 0].",
        "Add a saved column = slow_steps - fast_steps.",
        "Print the table, the biggest saving, the all-faster check, total steps saved, the first two rows and the NumPy saved list."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nchecks = pd.DataFrame({\"trick\": [\"dict lookup\", \"join text\", \"filter first\", \"no copy\"], \"slow_steps\": [1000, 55, 300, 200], \"fast_steps\": [1, 10, 30, 0]})\nchecks[\"saved\"] = checks[\"slow_steps\"] - checks[\"fast_steps\"]\nprint(checks.to_string(index=False))\nprint(\"biggest saving:\", checks.sort_values(\"saved\", ascending=False).iloc[0][\"trick\"])\nprint(\"all faster:\", bool((checks[\"fast_steps\"] < checks[\"slow_steps\"]).all()))\nprint(\"total steps saved:\", int(checks[\"saved\"].sum()))\nprint(checks.head(2).to_string(index=False))\nprint(\"numpy saved:\", checks[\"saved\"].to_numpy().tolist())\nplt.close(\"all\")",
      "tip": "Dict lookup saves 999 steps, the most of the four tricks. Every fast count is lower than its slow count, and the total saved is 1514 steps.",
      "output": "       trick  slow_steps  fast_steps  saved\n dict lookup        1000           1    999\n   join text          55          10     45\nfilter first         300          30    270\n     no copy         200           0    200\nbiggest saving: dict lookup\nall faster: True\ntotal steps saved: 1514\n      trick  slow_steps  fast_steps  saved\ndict lookup        1000           1    999\n  join text          55          10     45\nnumpy saved: [999, 45, 270, 200]"
    },
    "task": "Set {{v:slow_list}} to {{s:\"[800, 45, 200]\"}} and {{v:fast_list}} to {{s:\"[1, 9, 20]\"}}. Make a table of tricks with rows {{s:\"dict lookup\"}}, {{s:\"join text\"}} and {{s:\"filter first\"}}, slow steps {{v:slow_list}} and fast steps {{v:fast_list}}. Add a saved column as slow minus fast. Print the table, the trick with the biggest saving, the total saved and the largest saving from NumPy. Required output:\n{{out:trick slow_steps fast_steps saved\\ndict lookup 800 1 799\\njoin text 45 9 36\\nfilter first 200 20 180\\nbiggest saving: dict lookup\\ntotal saved: 1015\\nnumpy max saved: 799}}",
    "expected": "trick slow_steps fast_steps saved\ndict lookup 800 1 799\njoin text 45 9 36\nfilter first 200 20 180\nbiggest saving: dict lookup\ntotal saved: 1015\nnumpy max saved: 799",
    "hint": "Subtract fast steps from slow steps for saved. idxmax gives the row with the largest saved value; loc with that row and trick gives the name.",
    "require": {
      "re": /(?=[\s\S]*checks\["saved"\] = checks\["slow_steps"\] - checks\["fast_steps"\])(?=[\s\S]*idxmax\(\))(?=[\s\S]*checks\["saved"\]\.sum\(\))/,
      "message": "Add a saved column, find the biggest saving with idxmax and sum the saved steps."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "speed check",
    "intro": "No new words. Check growth, timing, plans, grouping and a step-saving table with your own data.",
    "task": "Pick two sizes for growth, for example [30, 300], and print linear growth, quadratic growth and extra log steps using the ceiling of {{fn:np.log2}}. Pick a list size for {{v:my_pendulum}} with {{fn:list}} of {{fn:range}} and a target near the end; compare a timed slow scan with a timed dictionary lookup, print both step counts, the bucket {{s:\"much faster\"}} when four fast steps are below slow steps else {{s:\"faster\"}}, and whether both timer differences are numbers. Pick a scan row count and a dict row count and print the plan steps. Pick pairs of a word you choose and numbers you choose; group them into totals with {{fn:dict.get}} and print the sorted totals. Build a checklist table with three tricks you name and step counts you choose, print it, the biggest saving trick and the NumPy largest saved value. Pick your own numbers, words and tricks.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*perf_counter)(?=[\s\S]*np\.ceil\s*\(\s*np\.log2)(?=[\s\S]*\.get\s*\()(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*idxmax\s*\(\))/,
      "message": "Check growth, timed steps, plan choice, dictionary grouping and the tuning checklist together."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end speed build",
    "ref": {
      "title": "end speed build",
      "text": "Build the slow and fast versions of the same job. The slow version asks a list if it has seen each value.",
      "code": "if x in seen_list:\n    slow_dup = x\n    break",
      "line": "Build the slow and fast versions of the same job"
    },
    "lesson": {
      "lead": "Build the slow and fast versions of the same job. The slow version asks a list if it has seen each value. The fast version asks a set. Both find the first duplicate; count steps for each.",
      "steps": [
        "Use data = list(range(1, 11)) + [3].",
        "Slow version: loop with seen_list, add len(seen_list) to slow_steps, break when x is in the list, else append x.",
        "Fast version: loop with seen_set, add one to fast_steps, break when x is in the set, else add x.",
        "Print slow and fast steps, the duplicates, the same-duplicate check, the label, a table and the NumPy last value."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = list(range(1, 11)) + [3]\nslow_steps = 0\nseen_list = []\nslow_dup = None\nfor x in data:\n    slow_steps += len(seen_list)\n    if x in seen_list:\n        slow_dup = x\n        break\n    seen_list.append(x)\nfast_steps = 0\nseen_set = set()\nfast_dup = None\nfor x in data:\n    fast_steps += 1\n    if x in seen_set:\n        fast_dup = x\n        break\n    seen_set.add(x)\nlabel = \"much faster\" if fast_steps * 4 < slow_steps else \"faster\" if fast_steps < slow_steps else \"same\"\nprint(\"slow steps:\", slow_steps, \"fast steps:\", fast_steps)\nprint(\"slow dup:\", slow_dup, \"fast dup:\", fast_dup, \"same:\", slow_dup == fast_dup)\nprint(\"label:\", label)\nprint(pd.DataFrame({\"version\": [\"slow\", \"fast\"], \"steps\": [slow_steps, fast_steps]}).to_string(index=False))\nprint(\"numpy last value:\", int(np.array(data)[-1]))\nplt.close(\"all\")",
      "tip": "The duplicate 3 appears at the last position. The slow list checks 0 + 1 + ... + 10 = 55 items. The set takes one check per value, 11 steps, which is much faster.",
      "output": "slow steps: 55 fast steps: 11\nslow dup: 3 fast dup: 3 same: True\nlabel: much faster\nversion  steps\n   slow     55\n   fast     11\nnumpy last value: 3"
    },
    "task": "Set {{v:my_ticker}} to the numbers {{n:1}} through {{n:10}} plus one more {{n:6}}. Find the first duplicate with a list: add the current seen list length to {{v:slow_steps}} for every item, then stop when the item is already seen. Find it with a set: add one to {{v:fast_steps}} for every item visited, then stop on a duplicate. Print both step counts, both duplicate values, whether they match, the {{s:\"much faster\"}} label when four fast steps are still below slow steps, a version table and the NumPy duplicate value. Required output:\n{{out:slow steps: 55 fast steps: 11\\nslow dup: 6 fast dup: 6 same: true\\nlabel: much faster\\nversion steps\\nslow 55\\nfast 11\\nnumpy last value: 6}}",
    "expected": "slow steps: 55 fast steps: 11\nslow dup: 6 fast dup: 6 same: true\nlabel: much faster\nversion steps\nslow 55\nfast 11\nnumpy last value: 6",
    "hint": "For the list, each item costs the number already in seen_list. For the set, each visited item costs one. Stop on the second 6.",
    "require": {
      "re": /(?=[\s\S]*seen_list = \[\])(?=[\s\S]*seen_set = set\(\))(?=[\s\S]*if x in seen_list:)(?=[\s\S]*if x in seen_set:)(?=[\s\S]*fast_steps \* 4 < slow_steps)/,
      "message": "Build the slow list duplicate search and the fast set version, counting steps for both."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end speed figure",
    "ref": {
      "title": "end speed figure",
      "text": "Draw the five-step end picture. Run the slow list version and the fast set version, count steps, then make one bar chart from slow to fast.",
      "code": "ax.bar([\"slow scan\", \"set seen\"], [slow_steps, fast_steps])",
      "line": "Draw the five-step end picture"
    },
    "lesson": {
      "lead": "Draw the five-step end picture. Run the slow list version and the fast set version, count steps, then make one bar chart from slow to fast. Save the figure to memory and close it.",
      "steps": [
        "Use data = list(range(1, 11)) + [3]. Run the slow list duplicate finder and the fast set duplicate finder, counting steps.",
        "Set label from the step counts, then make a bar chart with bars slow scan and set seen.",
        "Give the chart the title Five steps: slow vs fast and the ylabel steps. Save it to a BytesIO buffer, close the figure, then print steps, label, saved check, a table and the NumPy maximum."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = list(range(1, 11)) + [3]\nslow_steps = 0\nseen_list = []\nfor my_pulse in data:\n    slow_steps += len(seen_list)\n    if my_pulse in seen_list:\n        break\n    seen_list.append(my_pulse)\nfast_steps = 0\nseen_set = set()\nfor my_pulse in data:\n    fast_steps += 1\n    if my_pulse in seen_set:\n        break\n    seen_set.add(my_pulse)\nlabel = \"much faster\" if fast_steps * 4 < slow_steps else \"faster\" if fast_steps < slow_steps else \"same\"\nfig, ax = plt.subplots(figsize=(5, 3))\nax.bar([\"slow scan\", \"set seen\"], [slow_steps, fast_steps], color=[\"#b5651d\", \"#2f7d4f\"])\nax.set_title(\"Five steps: slow vs fast\")\nax.set_ylabel(\"steps\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"slow steps:\", slow_steps, \"fast steps:\", fast_steps)\nprint(\"label:\", label)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(pd.DataFrame({\"version\": [\"slow\", \"fast\"], \"steps\": [slow_steps, fast_steps]}).to_string(index=False))\nprint(\"numpy max steps:\", max(slow_steps, fast_steps))\nplt.close(\"all\")",
      "tip": "The slow version takes 55 steps and the fast version takes 11 steps. The bar chart shows the gap, is saved as PNG bytes in memory, and the label says much faster.",
      "output": "slow steps: 55 fast steps: 11\nlabel: much faster\nsaved figure: True\nversion  steps\n   slow     55\n   fast     11\nnumpy max steps: 55"
    },
    "task": "Set {{v:my_gauge}} to {{s:\"[4, 1, 7, 2, 9, 3, 8, 5, 6, 5]\"}}. Count steps with a list and with a set as in the duplicate lesson: the list adds the seen list length for each item, and the set adds one per item visited, both before stopping on the duplicate. Draw a bar chart of slow and fast steps, save it to a {{fn:io.BytesIO}} buffer as PNG and close the figure. Print both step counts, the {{s:\"much faster\"}} label when four fast steps are below slow steps, whether a figure was saved, a version table and the NumPy maximum steps. Required output:\n{{out:slow steps: 45 fast steps: 10\\nlabel: much faster\\nsaved figure: true\\nversion steps\\nslow 45\\nfast 10\\nnumpy max steps: 45}}",
    "expected": "slow steps: 45 fast steps: 10\nlabel: much faster\nsaved figure: true\nversion steps\nslow 45\nfast 10\nnumpy max steps: 45",
    "hint": "The list costs 0 plus 1 plus 2 and so on until the duplicate. The set costs one per item visited. Use io.BytesIO for the figure and save as PNG.",
    "require": {
      "re": /(?=[\s\S]*seen_list = \[\])(?=[\s\S]*seen_set = set\(\))(?=[\s\S]*fig, ax = plt\.subplots)(?=[\s\S]*fig\.savefig\(buf, format="png"\))(?=[\s\S]*plt\.close\(fig\))/,
      "message": "Count the two duplicate searches, draw and save the bar chart in memory, then print the results."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end speed line",
    "ref": {
      "title": "end speed line",
      "text": "Finish the end job with one clear line that says which version is faster. Use the counted steps, not a timer, so the line is the same on every run.",
      "code": "faster = \"set membership\" if fast_steps < slow_steps else \"list scan\"",
      "line": "Finish the end job with one clear line that says which version is faster"
    },
    "lesson": {
      "lead": "Finish the end job with one clear line that says which version is faster. Use the counted steps, not a timer, so the line is the same on every run.",
      "steps": [
        "Use data = list(range(1, 11)) + [3] and n = len(data).",
        "Set slow_steps = n * (n - 1) // 2 and fast_steps = n for the duplicate at the last position.",
        "Choose faster = \"set membership\" if fast_steps < slow_steps else \"list scan\", then print step counts, the faster line, the bucket, a table and the NumPy ratio."
      ],
      "code": "import io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = list(range(1, 11)) + [3]\nn = len(data)\nslow_steps = n * (n - 1) // 2\nfast_steps = n\nfaster = \"set membership\" if fast_steps < slow_steps else \"list scan\"\nbucket = \"much faster\" if fast_steps * 4 < slow_steps else \"close\"\nprint(\"slow steps:\", slow_steps, \"fast steps:\", fast_steps)\nprint(\"faster:\", faster)\nprint(\"speed bucket:\", bucket)\nprint(pd.DataFrame({\"version\": [\"slow\", \"fast\"], \"steps\": [slow_steps, fast_steps]}).to_string(index=False))\nprint(\"numpy ratio:\", round(float(np.array([slow_steps]).sum() / fast_steps), 1))\nplt.close(\"all\")",
      "tip": "With 11 values, slow steps are 11 * 10 // 2 = 55 and fast steps are 11. The single line prints faster: set membership, and the ratio is 5.0.",
      "output": "slow steps: 55 fast steps: 11\nfaster: set membership\nspeed bucket: much faster\nversion  steps\n   slow     55\n   fast     11\nnumpy ratio: 5.0"
    },
    "task": "Set {{v:my_meter}} to {{s:\"[2, 6, 1, 8, 6]\"}} and {{v:n}} to the length. Set {{v:slow_steps}} to {{v:n}} times {{v:n}} minus {{n:1}} then whole-number divided by {{n:2}}, and {{v:fast_steps}} to {{v:n}}. Set {{v:faster}} to {{s:\"set membership\"}} when fast steps are below slow steps, otherwise {{s:\"list scan\"}}. Set {{v:bucket}} to {{s:\"much faster\"}} when four fast steps are below slow steps, {{s:\"faster\"}} when fast steps are below slow steps, otherwise {{s:\"same\"}}. Print both step counts, the faster name, the bucket, a version table and the NumPy step ratio rounded to one decimal. Required output:\n{{out:slow steps: 10 fast steps: 5\\nfaster: set membership\\nspeed bucket: faster\\nversion steps\\nslow 10\\nfast 5\\nnumpy ratio: 2.0}}",
    "expected": "slow steps: 10 fast steps: 5\nfaster: set membership\nspeed bucket: faster\nversion steps\nslow 10\nfast 5\nnumpy ratio: 2.0",
    "hint": "The slow list formula is n times n minus one, halved. The fast set cost is n. Compare fast with slow for the labels, then divide slow by fast for the NumPy ratio.",
    "require": {
      "re": /(?=[\s\S]*slow_steps = n \* \(n - 1\) \/\/ 2)(?=[\s\S]*fast_steps = n\b)(?=[\s\S]*fast_steps \* 4 < slow_steps)(?=[\s\S]*np\.array\(\[slow_steps\]\))/,
      "message": "Use the closed-form slow and fast step counts, choose the faster label and speed bucket, then print the ratio."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "speed of code exit",
    "intro": "No new words. Run the speed ideas in one program with your own numbers and data.",
    "task": "Pick a list {{v:my_dial}} of numbers with one duplicate. Count steps with a list and a set: the list adds the seen list length per item, the set adds one per visited item, both before stopping on a duplicate. Print slow steps, fast steps, whether duplicates match, and the bucket {{s:\"much faster\"}} when four fast steps are below slow, else {{s:\"faster\"}} when fast steps are below slow. Pick two sizes; print linear growth, quadratic growth and ceiling log growth with {{fn:np.log2}}. Build a dictionary lookup from {{v:my_dial}} and print the lookup result for a value you choose, lookup steps of {{n:1}} and scan steps equal to the list length. Pick a scale and cutoff for np.arange values in a column {{s:\"value\"}}; keep values at least cutoff and print row count, kept count and heavy steps saved at {{n:2}} per row. Pick a top number from {{n:10}} to {{n:20}}; sum {{n:1}} through it in one loop; print one-pass steps, two-pass steps and total. Draw a bar chart of slow and fast steps, save to {{fn:io.BytesIO}} as PNG, close it, print saved status and NumPy max steps. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*seen_list\s*=\s*\[)(?=[\s\S]*seen_set\s*=\s*set\s*\()(?=[\s\S]*np\.log2)(?=[\s\S]*lookup\s*=\s*\{)(?=[\s\S]*kept\s*=)(?=[\s\S]*for\s+\w+\s+in\s+range)(?=[\s\S]*fig\.savefig\s*\([^)]*format\s*=\s*["']png["'])(?=[\s\S]*plt\.close\s*\()(?=[\s\S]*io\.BytesIO)/,
      "message": "Run the whole speed job: duplicate steps, growth, dict lookup, filtered heavy work, one-pass sum and saved bar chart."
    },
    "open": true
  }
];
