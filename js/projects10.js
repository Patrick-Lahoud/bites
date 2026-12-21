// Projects X: six complete projects that join regex logs, tidy numbers,
// dated daily totals, word reports, a small model check and a bootstrap
// study. 24 lessons, five challenges and the exit last. All data stays
// hard-coded and every random draw uses random.Random(seed).

export const PROJECTS10_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "log lines and goal",
    "ref": {
      "title": "hard-coded log lines",
      "text": "A text log is a list of lines with a fixed shape: date, time, level and message. argv; here the lines are hard-coded so every run is the same.",
      "code": "lines = [\"2026-03-01 09:14:02 info upload ok\"]\nprint(\"fields:\", lines[0].split())",
      "line": "A text log is a list of lines with a fixed shape: date, time, level and message"
    },
    "lesson": {
      "lead": "A text log is a list of lines with a fixed shape. Each line starts with a date, a time and a level. This project reads hard-coded lines. A command-line script would take the log path from sys.argv, but no file is opened here.",
      "steps": [
        "Store 12 log lines in a list called lines.",
        "Print the number of lines, the first line and its split fields.",
        "Notice that split gives date, time, level and the message words."
      ],
      "code": "lines = [\n    \"2026-03-01 09:14:02 info upload ok\",\n    \"2026-03-01 09:14:07 warn slow disk\",\n    \"2026-03-01 09:14:12 info job start\",\n    \"2026-03-01 09:14:30 error disk full\",\n    \"2026-03-01 09:15:01 info upload ok\",\n    \"2026-03-01 09:15:18 info job done\",\n    \"2026-03-01 09:15:44 warn slow disk\",\n    \"2026-03-01 09:16:03 info upload ok\",\n    \"2026-03-01 09:16:21 error disk full\",\n    \"2026-03-01 09:16:40 info job start\",\n    \"2026-03-01 09:17:05 warn slow disk\",\n    \"2026-03-01 09:17:22 info job done\"\n]\nprint(\"lines:\", len(lines))\nprint(\"first:\", lines[0])\nprint(\"fields:\", lines[0].split())",
      "tip": "Each line has five fields here: date, time, level, then two message words. The whole project reads only this list.",
      "output": "lines: 12\nfirst: 2026-03-01 09:14:02 info upload ok\nfields: ['2026-03-01', '09:14:02', 'info', 'upload', 'ok']"
    },
    "task": "Create {{v:briefing}} with {{n:10}} hard-coded log briefing shaped like date, time, level and message. Print the count under {{s:\"lines:\"}}, the first line under {{s:\"first:\"}} and the split fields of the first line under {{s:\"fields:\"}}. Required output: {{out:lines: 10\\nfirst: 2026-03-02 10:05:01 info start\\nfields: ['2026-03-02', '10:05:01', 'info', 'start']}}.",
    "expected": "lines: 10\nfirst: 2026-03-02 10:05:01 info start\nfields: ['2026-03-02', '10:05:01', 'info', 'start']",
    "hint": "Each line has five space-separated fields. Call briefing[0].split() to get the field list.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*briefing = \[)(?=[^]*print\("lines:", len\(briefing\)\))(?=[^]*print\("first:", briefing\[0\]\))(?=[^]*print\("fields:", briefing\[0\]\.split\(\)\))/,
      "message": "Store fixed log briefing and print the count, first line and split fields.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "parse time and level",
    "ref": {
      "title": "regex time and level",
      "text": "A regex can pull the hour and minute from the time field and the level word after it.",
      "code": "import re\nminute = re.search(r\"(\\d{2}:\\d{2}):\\d{2}\", line).group(1)\nlevel = re.search(r\" (info|warn|error) \", line).group(1)\nprint(\"minute:\", minute, \"level:\", level)",
      "line": "A regex can pull the hour and minute from the time field and the level word after it"
    },
    "lesson": {
      "lead": "A regex finds the hour and minute and the level inside each line. Search returns a match object, and group(1) gives the piece inside the brackets.",
      "steps": [
        "Import re and store the fixed log lines.",
        "Search every line for the hour and minute and for the level.",
        "Print the first minute and level, then the first four of each list."
      ],
      "code": "import re\nlines = [\n    \"2026-03-01 09:14:02 info upload ok\",\n    \"2026-03-01 09:14:07 warn slow disk\",\n    \"2026-03-01 09:14:12 info job start\",\n    \"2026-03-01 09:14:30 error disk full\",\n    \"2026-03-01 09:15:01 info upload ok\",\n    \"2026-03-01 09:15:18 info job done\",\n    \"2026-03-01 09:15:44 warn slow disk\",\n    \"2026-03-01 09:16:03 info upload ok\",\n    \"2026-03-01 09:16:21 error disk full\",\n    \"2026-03-01 09:16:40 info job start\",\n    \"2026-03-01 09:17:05 warn slow disk\",\n    \"2026-03-01 09:17:22 info job done\"\n]\nminutes = [re.search(r\"(\\d{2}:\\d{2}):\\d{2}\", line).group(1) for line in lines]\nlevels = [re.search(r\" (info|warn|error) \", line).group(1) for line in lines]\nprint(\"first minute:\", minutes[0])\nprint(\"first level:\", levels[0])\nprint(\"minutes:\", minutes[:4])\nprint(\"levels:\", levels[:4])",
      "tip": "Search returns a match object, so call group(1) before printing or comparing. The raw string r\"...\" keeps each backslash for re.",
      "output": "first minute: 09:14\nfirst level: info\nminutes: ['09:14', '09:14', '09:14', '09:14']\nlevels: ['info', 'warn', 'info', 'error']"
    },
    "task": "Use {{v:digest}} with {{n:10}} hard-coded log digest. Find each minute with the regex for hour and minute, and each level with the regex for info, warn or error. Print the first minute under {{s:\"first minute:\"}}, the first four minutes under {{s:\"minutes:\"}} and the first four levels under {{s:\"levels:\"}}. Required output: {{out:first minute: 10:05\\nminutes: ['10:05', '10:05', '10:05', '10:06']\\nlevels: ['info', 'info', 'warn', 'error']}}.",
    "expected": "first minute: 10:05\nminutes: ['10:05', '10:05', '10:05', '10:06']\nlevels: ['info', 'info', 'warn', 'error']",
    "hint": "Search with re.search and take group(1). Put a space on each side of the level pattern.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import re)(?=[^]*digest = \[)(?=[^]*re\.search\(r"\(\\d\{2\}:\\d\{2\}\):\\d\{2\}", line\)\.group\(1\) for line in digest)(?=[^]*re\.search\(r" \(info\|warn\|error\) ", line\)\.group\(1\) for line in digest)(?=[^]*print\("first minute:", minutes\[0\]\))(?=[^]*print\("minutes:", minutes\[:4\]\))(?=[^]*print\("levels:", levels\[:4\]\))/,
      "message": "Use regex searches for hour and minute and for the level, then print the first values and the first four of each list.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "counts per level",
    "ref": {
      "title": "count levels in a dict",
      "text": "A dictionary holds one count per level. For each line, find the level and add one to its count.",
      "code": "counts = {}\nfor line in lines:\n    level = re.search(r\" (info|warn|error) \", line).group(1)\n    counts[level] = counts.get(level, 0) + 1\nprint(\"counts:\", {chart: counts[chart] for chart in sorted(counts)})",
      "line": "A dictionary holds one count per level"
    },
    "lesson": {
      "lead": "A dictionary holds one count per level. For each line, find the level and add one to its count. Sorting the keys makes the printed report stable.",
      "steps": [
        "Import re and store the fixed log lines.",
        "Loop over the lines and add one to counts[level].",
        "Print the sorted level counts and their total."
      ],
      "code": "import re\nlines = [\n    \"2026-03-01 09:14:02 info upload ok\",\n    \"2026-03-01 09:14:07 warn slow disk\",\n    \"2026-03-01 09:14:12 info job start\",\n    \"2026-03-01 09:14:30 error disk full\",\n    \"2026-03-01 09:15:01 info upload ok\",\n    \"2026-03-01 09:15:18 info job done\",\n    \"2026-03-01 09:15:44 warn slow disk\",\n    \"2026-03-01 09:16:03 info upload ok\",\n    \"2026-03-01 09:16:21 error disk full\",\n    \"2026-03-01 09:16:40 info job start\",\n    \"2026-03-01 09:17:05 warn slow disk\",\n    \"2026-03-01 09:17:22 info job done\"\n]\ncounts = {}\nfor line in lines:\n    level = re.search(r\" (info|warn|error) \", line).group(1)\n    counts[level] = counts.get(level, 0) + 1\nprint(\"counts:\", {sketch: counts[sketch] for sketch in sorted(counts)})\nprint(\"total:\", sum(counts.values()))",
      "tip": "Info has 7 lines, warn has 3 and error has 2, so the total is 12. That matches the 12 input lines.",
      "output": "counts: {'error': 2, 'info': 7, 'warn': 3}\ntotal: 12"
    },
    "task": "Use {{v:bulletin}} with {{n:10}} hard-coded log bulletin. Count bulletin per level in {{v:dossier}} and print the sorted dict under {{s:\"counts:\"}} and the sum of dossier under {{s:\"total:\"}}. Required output: {{out:counts: {'error': 2, 'info': 6, 'warn': 2}\\ntotal: 10}}.",
    "expected": "counts: {'error': 2, 'info': 6, 'warn': 2}\ntotal: 10",
    "hint": "Start each level at zero with dossier.get(level, 0) + 1. Print the keys in sorted order.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import re)(?=[^]*bulletin = \[)(?=[^]*dossier = \{\})(?=[^]*dossier\[level\] = dossier\.get\(level, 0\) \+ 1)(?=[^]*print\("counts:", \{k: dossier\[k\] for k in sorted\(dossier\)\}\))(?=[^]*print\("total:", sum\(dossier\.values\(\)\)\))/,
      "message": "Count bulletin per level in a dict with sorted keys and print the total.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "busiest minute finish",
    "ref": {
      "title": "busiest minute report",
      "text": "The busiest minute is the minute with the most lines. Count lines by level and by minute.",
      "code": "minute_counts[minute] = minute_counts.get(minute, 0) + 1\nbusiest = sorted(minute_counts.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nprint(\"busiest minute:\", busiest[0])\nprint(\"lines in busiest:\", busiest[1])",
      "line": "The busiest minute is the minute with the most lines"
    },
    "lesson": {
      "lead": "The busiest minute is the minute with the most lines. Count lines by level and by minute. Sort minute and count pairs by count high to low, then by minute, and take the first pair.",
      "steps": [
        "Find the minute and level for every line with regex.",
        "Count lines by level and by minute in two dicts.",
        "Sort minute counts by count high to low, then by minute, and print the level counts, minute counts and busiest minute."
      ],
      "code": "import re\nlines = [\n    \"2026-03-01 09:14:02 info upload ok\",\n    \"2026-03-01 09:14:07 warn slow disk\",\n    \"2026-03-01 09:14:12 info job start\",\n    \"2026-03-01 09:14:30 error disk full\",\n    \"2026-03-01 09:15:01 info upload ok\",\n    \"2026-03-01 09:15:18 info job done\",\n    \"2026-03-01 09:15:44 warn slow disk\",\n    \"2026-03-01 09:16:03 info upload ok\",\n    \"2026-03-01 09:16:21 error disk full\",\n    \"2026-03-01 09:16:40 info job start\",\n    \"2026-03-01 09:17:05 warn slow disk\",\n    \"2026-03-01 09:17:22 info job done\"\n]\nlevel_counts = {}\nminute_counts = {}\nfor line in lines:\n    minute = re.search(r\"(\\d{2}:\\d{2}):\\d{2}\", line).group(1)\n    level = re.search(r\" (info|warn|error) \", line).group(1)\n    level_counts[level] = level_counts.get(level, 0) + 1\n    minute_counts[minute] = minute_counts.get(minute, 0) + 1\nbusiest = sorted(minute_counts.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nprint(\"levels:\", {my_memo: level_counts[my_memo] for my_memo in sorted(level_counts)})\nprint(\"minutes:\", {my_memo: minute_counts[my_memo] for my_memo in sorted(minute_counts)})\nprint(\"busiest minute:\", busiest[0])\nprint(\"lines in busiest:\", busiest[1])",
      "tip": "The sorted key uses a negative count so the biggest count comes first, and the minute text so a tie picks the earliest minute. A command-line version could take the log path from sys.argv; this lesson stays on the fixed list.",
      "output": "levels: {'error': 2, 'info': 7, 'warn': 3}\nminutes: {'09:14': 4, '09:15': 3, '09:16': 3, '09:17': 2}\nbusiest minute: 09:14\nlines in busiest: 4"
    },
    "task": "Use {{v:review}} with {{n:10}} hard-coded log review. Count levels in {{v:level_counts}} and minutes in {{v:minute_counts}}. Pick the busiest minute by count high to low and then earliest minute. Print the sorted level counts, sorted minute counts, {{s:\"busiest minute:\"}} and {{s:\"lines in busiest:\"}}. Required output: {{out:levels: {'error': 2, 'info': 6, 'warn': 2}\\nminutes: {'10:05': 3, '10:06': 4, '10:07': 3}\\nbusiest minute: 10:06\\nlines in busiest: 4}}.",
    "expected": "levels: {'error': 2, 'info': 6, 'warn': 2}\nminutes: {'10:05': 3, '10:06': 4, '10:07': 3}\nbusiest minute: 10:06\nlines in busiest: 4",
    "hint": "Use the key (-kv[1], kv[0]) in sorted so the biggest count comes first and the minute text breaks a tie.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import re)(?=[^]*review = \[)(?=[^]*level_counts = \{\})(?=[^]*minute_counts = \{\})(?=[^]*sorted\(minute_counts\.items\(\), key=lambda kv: \(-kv\[1\], kv\[0\]\)\)\[0\])(?=[^]*print\("levels:",)(?=[^]*print\("minutes:",)(?=[^]*print\("busiest minute:", busiest\[0\]\))(?=[^]*print\("lines in busiest:", busiest\[1\]\))/,
      "message": "Parse minutes and levels with regex, count levels and minutes in dicts and print the busiest minute.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "queue log, earliest tie",
    "intro": "Read a fresh queue log, count levels and minutes, then let the earliest minute win a five-way tie.",
    "task": "Use {{v:lines}} with these {{n:10}} hard-coded entries: {{s:\"2026-06-14 07:05:01 info queue start\"}}, {{s:\"2026-06-14 07:05:20 warn short pause\"}}, {{s:\"2026-06-14 07:06:02 error cache miss\"}}, {{s:\"2026-06-14 07:06:33 info retry\"}}, {{s:\"2026-06-14 07:07:05 info retry ok\"}}, {{s:\"2026-06-14 07:07:41 warn stale lock\"}}, {{s:\"2026-06-14 07:08:11 error cache miss\"}}, {{s:\"2026-06-14 07:08:50 info queue drain\"}}, {{s:\"2026-06-14 07:09:04 warn slow flush\"}}, {{s:\"2026-06-14 07:09:39 error badge retry\"}}. Find the minute and level with {{fn:re.search}}, count by level in {{v:level_counts}} and by minute in {{v:minute_counts}}. Pick {{v:busiest}} with {{fn:sorted}} using count high to low then minute A to Z. Print the sorted level counts, the sorted minute counts, the busiest minute, the number of lines in it and how many minutes share the top count. Print exactly: {{out:levels: {'error': 3, 'info': 4, 'warn': 3}\\nminutes: {'07:05': 2, '07:06': 2, '07:07': 2, '07:08': 2, '07:09': 2}\\nbusiest minute: 07:05\\nlines in busiest: 2\\nminutes tied at top: 5}}.",
    "expected": "levels: {'error': 3, 'info': 4, 'warn': 3}\nminutes: {'07:05': 2, '07:06': 2, '07:07': 2, '07:08': 2, '07:09': 2}\nbusiest minute: 07:05\nlines in busiest: 2\nminutes tied at top: 5",
    "require": {
      "re": /^(?=[\s\S]*import\s+re)(?=[\s\S]*lines\s*=\s*\[)(?=[\s\S]*re\.search\s*\()(?=[\s\S]*sorted\s*\(\s*minute_counts\.items\s*\(\s*\)\s*,\s*key=lambda)/,
      "message": "Use re.search() for minute and level, count both dicts, and sort minutes by count then earliest minute."
    }
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "numbers goal and data",
    "ref": {
      "title": "forty hard-coded values",
      "text": "A tidy numbers report starts with one fixed list of values. Forty hard-coded values keep the report repeatable, so every run uses the same numbers.",
      "code": "values = [52, 48, 55, 60, 47]\nprint(\"count:\", len(values))\nprint(\"first:\", values[0], \"last:\", values[-1])",
      "line": "A tidy numbers report starts with one fixed list of values"
    },
    "lesson": {
      "lead": "A tidy numbers report starts with one fixed list of values. Forty hard-coded values keep the report repeatable, so every run uses the same numbers.",
      "steps": [
        "Store the 40 values in a list called values.",
        "Print the count and the first three and last three values.",
        "Check that every item is an int."
      ],
      "code": "values = [\n    52, 48, 55, 60, 47, 53, 58, 51, 49, 56,\n    54, 62, 50, 57, 46, 59, 53, 61, 48, 55,\n    52, 64, 50, 58, 54, 49, 57, 51, 63, 53,\n    56, 47, 60, 52, 59, 55, 50, 78, 54, 58\n]\nprint(\"values:\", len(values))\nprint(\"first three:\", values[:3])\nprint(\"last three:\", values[-3:])\nprint(\"all numbers:\", all(isinstance(v, int) for v in values))",
      "tip": "The list holds 40 whole numbers. The value 78 near the end is much larger than the rest; the report will find it in the spread step.",
      "output": "values: 40\nfirst three: [52, 48, 55]\nlast three: [78, 54, 58]\nall numbers: True"
    },
    "task": "Store the {{n:40}} fixed memo in {{v:memo}}. Print the count under {{s:\"values:\"}}, the first three under {{s:\"first three:\"}}, the last three under {{s:\"last three:\"}} and the int check under {{s:\"all numbers:\"}}. Required output: {{out:values: 40\\nfirst three: [52, 48, 55]\\nlast three: [78, 54, 58]\\nall numbers: true}}.",
    "expected": "values: 40\nfirst three: [52, 48, 55]\nlast three: [78, 54, 58]\nall numbers: true",
    "hint": "Slices memo[:3] and memo[-3:] show both ends without printing all 40 numbers. Use isinstance to check each item.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*memo = \[)(?=[^]*print\("values:", len\(memo\)\))(?=[^]*print\("first three:", memo\[:3\]\))(?=[^]*print\("last three:", memo\[-3:\]\))(?=[^]*print\("all numbers:", all\(isinstance\(v, int\) for v in memo\)\))/,
      "message": "Store the 40 fixed memo and print their count, ends and type check.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "mean and simple report",
    "ref": {
      "title": "mean of forty values",
      "text": "The mean is the sum divided by the count. It gives one typical value for the 40 numbers, but it does not show how far the values spread.",
      "code": "values = [52, 48, 55, 60, 47]\nmean = sum(values) / len(values)\nprint(\"mean:\", round(mean, 2))\nprint(\"min and max:\", min(values), max(values))",
      "line": "The mean is the sum divided by the count"
    },
    "lesson": {
      "lead": "The mean is the sum divided by the count. It gives one typical value for the 40 numbers, but it does not show how far the values spread.",
      "steps": [
        "Store the 40 values and compute total = sum(values).",
        "Compute mean = total / len(values).",
        "Print the rounded mean and the min and max values."
      ],
      "code": "values = [\n    52, 48, 55, 60, 47, 53, 58, 51, 49, 56,\n    54, 62, 50, 57, 46, 59, 53, 61, 48, 55,\n    52, 64, 50, 58, 54, 49, 57, 51, 63, 53,\n    56, 47, 60, 52, 59, 55, 50, 78, 54, 58\n]\ntotal = sum(values)\nmean = total / len(values)\nprint(\"total:\", total)\nprint(\"mean:\", round(mean, 2))\nprint(\"min and max:\", min(values), max(values))",
      "tip": "The total is 2194 and the mean is 54.85. The min is 46 and the max is 78. The mean is the center for the spread step.",
      "output": "total: 2194\nmean: 54.85\nmin and max: 46 78"
    },
    "task": "Use the same {{n:40}} statement in {{v:statement}}. Compute {{v:total}} and {{v:mean}}, then print the total, the mean rounded to {{n:2}} decimals under {{s:\"mean:\"}}, and the minimum and maximum under {{s:\"min and max:\"}}. Required output: {{out:total: 2194\\nmean: 54.85\\nmin and max: 46 78}}.",
    "expected": "total: 2194\nmean: 54.85\nmin and max: 46 78",
    "hint": "Divide the sum by len(statement). Pass 2 as the second argument to round.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*statement = \[)(?=[^]*total = sum\(statement\))(?=[^]*mean = total \/ len\(statement\))(?=[^]*print\("total:", total\))(?=[^]*print\("mean:", round\(mean, 2\)\))(?=[^]*print\("min and max:", min\(statement\), max\(statement\)\))/,
      "message": "Compute the total, mean and min and max for the fixed statement and print them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "spread and standouts",
    "ref": {
      "title": "sd and z-scores",
      "text": "The standard deviation, or sd, measures the typical gap from the mean. A z-score divides a value's gap by sd.",
      "code": "import math\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((my_ledger - mean) ** 2 for my_ledger in values) / len(values))\nz = (max(values) - mean) / sd\nprint(\"sd:\", round(sd, 2), \"z:\", round(z, 2))",
      "line": "The standard deviation, or sd, measures the typical gap from the mean"
    },
    "lesson": {
      "lead": "The standard deviation, or sd, measures the typical gap from the mean. A z-score divides a value's gap by sd. A value more than 2 sd from the mean stands out.",
      "steps": [
        "Compute mean = sum(values) / len(values).",
        "Compute variance as the mean of squared gaps, then sd = math.sqrt(variance).",
        "Find the largest value, its z-score and the count of values more than 2 sd from the mean."
      ],
      "code": "import math\nvalues = [\n    52, 48, 55, 60, 47, 53, 58, 51, 49, 56,\n    54, 62, 50, 57, 46, 59, 53, 61, 48, 55,\n    52, 64, 50, 58, 54, 49, 57, 51, 63, 53,\n    56, 47, 60, 52, 59, 55, 50, 78, 54, 58\n]\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((my_invoice - mean) ** 2 for my_invoice in values) / len(values))\nstandout = max(values)\nz = (standout - mean) / sd\nfar = sum(1 for my_invoice in values if abs((my_invoice - mean) / sd) > 2)\nprint(\"mean:\", round(mean, 2))\nprint(\"sd:\", round(sd, 2))\nprint(\"standout:\", standout)\nprint(\"standout z:\", round(z, 2))\nprint(\"more than 2 sd:\", far)",
      "tip": "The sd is about 5.93. The value 78 has a z-score of 3.91, far above 2, so it is the one value that stands out.",
      "output": "mean: 54.85\nsd: 5.93\nstandout: 78\nstandout z: 3.91\nmore than 2 sd: 1"
    },
    "task": "Use the same {{v:invoice}}. Compute {{v:mean}}, the standard deviation {{v:sd}}, the largest z-score {{v:top_z}} and the list {{v:outliers}} of invoice more than {{n:2}} sd from the mean. Print the rounded mean and sd, {{s:\"max z:\"}} and {{s:\"outliers:\"}}. Required output: {{out:mean: 54.85\\nsd: 5.93\\nmax z: 3.91\\noutliers: [78]}}.",
    "expected": "mean: 54.85\nsd: 5.93\nmax z: 3.91\noutliers: [78]",
    "hint": "Square each gap from the mean, divide the sum by len(invoice), then take math.sqrt. Divide each gap by sd before comparing with 2.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*invoice = \[)(?=[^]*mean = sum\(invoice\) \/ len\(invoice\))(?=[^]*sd = math\.sqrt\(sum\(\(x - mean\) \*\* 2 for x in invoice\) \/ len\(invoice\)\))(?=[^]*top_z = \(top - mean\) \/ sd)(?=[^]*outliers = \[x for x in invoice if abs\(\(x - mean\) \/ sd\) > 2\])(?=[^]*print\("mean:", round\(mean, 2\)\))(?=[^]*print\("sd:", round\(sd, 2\)\))(?=[^]*print\("max z:", round\(top_z, 2\)\))(?=[^]*print\("outliers:", outliers\))/,
      "message": "Compute mean, sd, the largest z-score and the values more than 2 sd from the mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "numbers report finish",
    "ref": {
      "title": "bar chart of values",
      "text": "This finish puts the report together: mean, sd, min and max, the standout line and one bar chart of all 40 values. The chart marks the standout bar, saves the picture in memory and closes it.",
      "code": "import io\nimport math\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(8, 3))\nax.bar(range(1, len(values) + 1), values)\nax.set_xlabel(\"Value number\")\nax.set_ylabel(\"Value\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "This finish puts the report together: mean, sd, min and max, the standout line and one bar…"
    },
    "lesson": {
      "lead": "This finish puts the report together: mean, sd, min and max, the standout line and one bar chart of all 40 values. The chart marks the standout bar, saves the picture in memory and closes it.",
      "steps": [
        "Compute mean, sd, min and max, then find the standout value and its z-score.",
        "Draw a bar chart of all 40 values, mark the standout bar with a second color, label the axes and set a title.",
        "Save to io.BytesIO, close the figure, then print the summary, standout line and saved receipt."
      ],
      "code": "import io\nimport math\nimport matplotlib.pyplot as plt\nvalues = [\n    52, 48, 55, 60, 47, 53, 58, 51, 49, 56,\n    54, 62, 50, 57, 46, 59, 53, 61, 48, 55,\n    52, 64, 50, 58, 54, 49, 57, 51, 63, 53,\n    56, 47, 60, 52, 59, 55, 50, 78, 54, 58\n]\nmean = sum(values) / len(values)\nsd = math.sqrt(sum((my_roster - mean) ** 2 for my_roster in values) / len(values))\nstandout = max(values)\nz = (standout - mean) / sd\ncolors = [\"#d9822b\" if v == standout else \"#f6ac3c\" for v in values]\nfig, ax = plt.subplots(figsize=(8, 3))\nax.bar(range(1, len(values) + 1), values, color=colors)\nax.set_title(\"Forty values with one standout\")\nax.set_xlabel(\"Value number\")\nax.set_ylabel(\"Value\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"values:\", len(values))\nprint(\"mean:\", round(mean, 2))\nprint(\"sd:\", round(sd, 2))\nprint(\"min and max:\", min(values), max(values))\nprint(f\"stands out: value {standout} is {round(z, 2)} sd above the mean\")\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The plain report says value 78 stands out at 3.91 sd above the mean. The chart shows all 40 bars with the 78 bar in a darker shade, saved in memory and closed.",
      "output": "values: 40\nmean: 54.85\nsd: 5.93\nmin and max: 46 78\nstands out: value 78 is 3.91 sd above the mean\nsaved in memory: True"
    },
    "task": "Use the same {{v:values}}. Compute the mean, sd and the standout z-score. Draw a bar chart of all {{n:40}} values with the standout bar in a darker colour, label the axes, save the figure to a {{fn:io.BytesIO}} buffer with {{fn:fig.savefig}} and close it with {{fn:plt.close}}. Print the count, mean, sd, minimum and maximum, the standout sentence and the saved-in-memory check shown below. Required output: {{out:values: 40\\nmean: 54.85\\nsd: 5.93\\nmin and max: 46 78\\nstands out: value 78 is 3.91 sd above the mean\\nsaved in memory: true}}.",
    "expected": "values: 40\nmean: 54.85\nsd: 5.93\nmin and max: 46 78\nstands out: value 78 is 3.91 sd above the mean\nsaved in memory: true",
    "hint": "Build a colour list with a darker hex colour where v equals standout. Format the standout sentence with an f-string.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import math)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*values = \[)(?=[^]*ax\.bar\()(?=[^]*ax\.set_xlabel\()(?=[^]*ax\.set_ylabel\()(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*stands out: value)(?=[^]*saved in memory:)/,
      "message": "Build the full numbers report with mean, sd, min and max, the standout line and a bar chart saved in memory.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "numbers report challenge",
    "intro": "No new words. Pick your own numbers, then report the mean, spread and standout with a chart.",
    "task": "Pick your own list of at least twelve numbers for {{v:ledger}}, including one standout value clearly above the rest. Compute {{v:mean}}, {{v:sd}} with {{fn:math.sqrt}}, {{v:standout}} as the largest value and a count of values above the mean. Draw a bar chart with the standout bar darker and labelled axes, save it to an in-memory {{fn:io.BytesIO}} and close it. Print {{s:\"values:\"}} with the count, {{s:\"mean:\"}}, {{s:\"sd:\"}}, {{s:\"min and max:\"}}, {{s:\"stands out: value\"}} with the value and how many sd it sits above the mean, {{s:\"saved in memory:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+io)(?=[\s\S]*import\s+math)(?=[\s\S]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*ax\.bar\s*\()(?=[\s\S]*ax\.set_xlabel\s*\()(?=[\s\S]*ax\.set_ylabel\s*\()(?=[\s\S]*fig\.savefig\s*\(\s*buf\s*,\s*format="png"\s*\))(?=[\s\S]*plt\.close\s*\(\s*fig\s*\))(?=[\s\S]*stands out: value)(?=[\s\S]*what you built:)(?=[\s\S]*print\s*\()/,
      "message": "Import io, math and pyplot, compute mean and sd, draw a labelled bar chart with a darker standout, save it to buf, close it and print the report labels."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "daily rows and dates",
    "ref": {
      "title": "dated count rows",
      "text": "Each row is one text line with a date and a count, separated by a comma. Split the row on the comma and turn the count into an int.",
      "code": "date, count = row.split(\",\")\nprint(date[:7], date[8:10], int(count))",
      "line": "Each row is one text line with a date and a count, separated by a comma"
    },
    "lesson": {
      "lead": "The daily totals tool starts with 28 hard-coded rows. Each row is text like 2026-03-01,12: a date, a comma and a count. A command-line tool would read these rows from a file path passed in sys.argv; here the rows sit in a list.",
      "steps": [
        "Store 28 rows as date,count strings.",
        "Split each row on the comma and turn the count into an int.",
        "Print the row count, first date, last date and first parsed pair."
      ],
      "code": "rows = [\n    \"2026-03-01,12\", \"2026-03-02,15\", \"2026-03-03,14\", \"2026-03-04,18\",\n    \"2026-03-05,20\", \"2026-03-06,17\", \"2026-03-07,19\", \"2026-03-08,22\",\n    \"2026-03-09,24\", \"2026-03-10,21\", \"2026-03-11,26\", \"2026-03-12,28\",\n    \"2026-03-13,25\", \"2026-03-14,27\", \"2026-03-15,30\", \"2026-03-16,33\",\n    \"2026-03-17,31\", \"2026-03-18,35\", \"2026-03-19,38\", \"2026-03-20,34\",\n    \"2026-03-21,36\", \"2026-03-22,29\", \"2026-03-23,31\", \"2026-03-24,28\",\n    \"2026-03-25,32\", \"2026-03-26,30\", \"2026-03-27,27\", \"2026-03-28,26\"\n]\nparsed = []\nfor row in rows:\n    date, count = row.split(\",\")\n    parsed.append((date, int(count)))\nprint(\"rows:\", len(parsed))\nprint(\"first date:\", parsed[0][0])\nprint(\"last date:\", parsed[-1][0])\nprint(\"first pair:\", parsed[0])",
      "tip": "Every date is text like 2026-03-01. Keeping it as text makes the year, month and day slices easy to reach.",
      "output": "rows: 28\nfirst date: 2026-03-01\nlast date: 2026-03-28\nfirst pair: ('2026-03-01', 12)"
    },
    "task": "Use the same {{n:28}} dated rows. Split each row on the comma into date text and an integer count, and build {{v:parsed}}. Print the row count under {{s:\"rows:\"}}, the first date under {{s:\"first date:\"}}, the last date under {{s:\"last date:\"}} and the first pair under {{s:\"first pair:\"}}. Required output: {{out:rows: 28\\nfirst date: 2026-03-01\\nlast date: 2026-03-28\\nfirst pair: ('2026-03-01', 12)}}.",
    "expected": "rows: 28\nfirst date: 2026-03-01\nlast date: 2026-03-28\nfirst pair: ('2026-03-01', 12)",
    "hint": "Unpack date, count = row.split(',') and wrap int around the count text. Append each pair to parsed.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*row\.split\(","\))(?=[^]*int\(count\))(?=[^]*print\("rows:", len\(parsed\)\))(?=[^]*print\("first date:", parsed\[0\]\[0\]\))(?=[^]*print\("last date:", parsed\[-1\]\[0\]\))(?=[^]*print\("first pair:", parsed\[0\]\))/,
      "message": "Parse fixed date,count rows into date text and int counts, then print the row count and ends.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "totals per week",
    "ref": {
      "title": "week totals by slice",
      "text": "Each week holds seven days. Slice the day from the date text with date[8:10], turn it into an int, and use week = (day - 1) // 7 + 1.",
      "code": "day = int(date[8:10])\nweek = (day - 1) // 7 + 1\nlabel = f\"week {week}\"\nweek_totals[label] = week_totals.get(label, 0) + int(count)",
      "line": "Each week holds seven days"
    },
    "lesson": {
      "lead": "Each week holds seven days. Slice the day from the date text with date[8:10], turn it into an int, and use week = (day - 1) // 7 + 1. Add each count to a dict under its week label.",
      "steps": [
        "Parse each row into date text and int count.",
        "Slice day = int(date[8:10]) and compute week = (day - 1) // 7 + 1.",
        "Add the count to week_totals under the label f\"week {week}\" and print the totals in order."
      ],
      "code": "rows = [\n    \"2026-03-01,12\", \"2026-03-02,15\", \"2026-03-03,14\", \"2026-03-04,18\",\n    \"2026-03-05,20\", \"2026-03-06,17\", \"2026-03-07,19\", \"2026-03-08,22\",\n    \"2026-03-09,24\", \"2026-03-10,21\", \"2026-03-11,26\", \"2026-03-12,28\",\n    \"2026-03-13,25\", \"2026-03-14,27\", \"2026-03-15,30\", \"2026-03-16,33\",\n    \"2026-03-17,31\", \"2026-03-18,35\", \"2026-03-19,38\", \"2026-03-20,34\",\n    \"2026-03-21,36\", \"2026-03-22,29\", \"2026-03-23,31\", \"2026-03-24,28\",\n    \"2026-03-25,32\", \"2026-03-26,30\", \"2026-03-27,27\", \"2026-03-28,26\"\n]\nweek_totals = {}\nfor row in rows:\n    date, count = row.split(\",\")\n    day = int(date[8:10])\n    week = (day - 1) // 7 + 1\n    label = f\"week {week}\"\n    week_totals[label] = week_totals.get(label, 0) + int(count)\nprint(\"weeks:\", len(week_totals))\nfor label in sorted(week_totals):\n    print(label + \":\", week_totals[label])",
      "tip": "The slice date[8:10] gives the day text for days 01 to 28. Integer day minus one, divided by 7 with //, puts days 1 to 7 in week 1 and days 22 to 28 in week 4.",
      "output": "weeks: 4\nweek 1: 115\nweek 2: 173\nweek 3: 237\nweek 4: 203"
    },
    "task": "Use the same {{n:28}} rows. Slice the day from each date with {{v:date}}[{{n:8}}:{{n:10}}], compute {{v:week}} = ({{v:day}} - {{n:1}}) // {{n:7}} + {{n:1}} and add each count to {{v:week_totals}}. Print the number of weeks under {{s:\"weeks:\"}} and each sorted week label with its total. Required output: {{out:weeks: 4\\nweek 1: 115\\nweek 2: 173\\nweek 3: 237\\nweek 4: 203}}.",
    "expected": "weeks: 4\nweek 1: 115\nweek 2: 173\nweek 3: 237\nweek 4: 203",
    "hint": "For 2026-03-08 the slice is 08, day is 8 and the week is 2. Loop over sorted keys to print labels in order.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*date\[8:10\])(?=[^]*week = \(day - 1\) \/\/ 7 \+ 1)(?=[^]*week_totals\[label\] = week_totals\.get\(label, 0\) \+ int\(count\))(?=[^]*print\("weeks:", len\(week_totals\)\))(?=[^]*for label in sorted\(week_totals\):)(?=[^]*print\(label \+ ":", week_totals\[label\]\))/,
      "message": "Build weekly totals from fixed dated rows by slicing the day from the date text and print each week.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "best week and check",
    "ref": {
      "title": "best week of four",
      "text": "The best week is the week label with the largest total.",
      "code": "best = sorted(week_totals.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nprint(\"best week:\", best[0])\nprint(\"all rows counted:\", sum(week_totals.values()) == total)",
      "line": "The best week is the week label with the largest total"
    },
    "lesson": {
      "lead": "The best week is the week label with the largest total. Sort the week pairs by total high to low and label A to Z, take the first pair, and check that the week totals add up to the sum of all daily counts.",
      "steps": [
        "Parse each row and add its count to week_totals and to total.",
        "Pick best = sorted(week_totals.items(), key=lambda kv: (-kv[1], kv[0]))[0].",
        "Print the best week, best total, the row check and the sum of week totals."
      ],
      "code": "rows = [\n    \"2026-03-01,12\", \"2026-03-02,15\", \"2026-03-03,14\", \"2026-03-04,18\",\n    \"2026-03-05,20\", \"2026-03-06,17\", \"2026-03-07,19\", \"2026-03-08,22\",\n    \"2026-03-09,24\", \"2026-03-10,21\", \"2026-03-11,26\", \"2026-03-12,28\",\n    \"2026-03-13,25\", \"2026-03-14,27\", \"2026-03-15,30\", \"2026-03-16,33\",\n    \"2026-03-17,31\", \"2026-03-18,35\", \"2026-03-19,38\", \"2026-03-20,34\",\n    \"2026-03-21,36\", \"2026-03-22,29\", \"2026-03-23,31\", \"2026-03-24,28\",\n    \"2026-03-25,32\", \"2026-03-26,30\", \"2026-03-27,27\", \"2026-03-28,26\"\n]\nweek_totals = {}\ntotal = 0\nfor row in rows:\n    date, count_text = row.split(\",\")\n    count = int(count_text)\n    day = int(date[8:10])\n    week = (day - 1) // 7 + 1\n    label = f\"week {week}\"\n    week_totals[label] = week_totals.get(label, 0) + count\n    total += count\nbest = sorted(week_totals.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nprint(\"best week:\", best[0])\nprint(\"best total:\", best[1])\nprint(\"all rows counted:\", sum(week_totals.values()) == total)\nprint(\"week total sum:\", sum(week_totals.values()))",
      "tip": "Week 3 is best with 237. The sum of the four week totals is 728, the same as the sum of all 28 daily counts, so no row was lost.",
      "output": "best week: week 3\nbest total: 237\nall rows counted: True\nweek total sum: 728"
    },
    "task": "Use the same {{n:28}} rows. Build {{v:week_totals}} and {{v:total}}, choose {{v:best}} by total high to low then label A to Z, and print the best week, its total, the row check under {{s:\"all rows counted:\"}} and the sum under {{s:\"week total sum:\"}}. Required output: {{out:best week: week 3\\nbest total: 237\\nall rows counted: true\\nweek total sum: 728}}.",
    "expected": "best week: week 3\nbest total: 237\nall rows counted: true\nweek total sum: 728",
    "hint": "The negative total sorts the biggest week first. The label breaks a tie in A to Z order.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*date, count_text = row\.split\(","\))(?=[^]*count = int\(count_text\))(?=[^]*week_totals\[label\] = week_totals\.get\(label, 0\) \+ count)(?=[^]*total \+= count)(?=[^]*best = sorted\(week_totals\.items\(\), key=lambda kv: \(-kv\[1\], kv\[0\]\)\)\[0\])(?=[^]*print\("best week:", best\[0\]\))(?=[^]*print\("best total:", best\[1\]\))(?=[^]*print\("all rows counted:", sum\(week_totals\.values\(\)\) == total\))(?=[^]*print\("week total sum:", sum\(week_totals\.values\(\)\)\))/,
      "message": "Find the best week from week totals and check that every daily row was counted.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "daily line finish",
    "ref": {
      "title": "daily line and average",
      "text": "The 7-day moving average is the mean of a day and the six days before it.",
      "code": "ma7 = [round(sum(counts[i - 6:i + 1]) / 7, 2) for i in range(6, len(counts))]\nax.plot(range(1, len(counts) + 1), counts, label=\"daily count\")\nax.plot(range(7, len(counts) + 1), ma7, label=\"7-day moving average\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Count\")\nax.legend()",
      "line": "The 7-day moving average is the mean of a day and the six days before it"
    },
    "lesson": {
      "lead": "The 7-day moving average is the mean of a day and the six days before it. Draw the daily counts as one line and the moving average as a second line, label the axes, add a legend, save the chart in memory and close it.",
      "steps": [
        "Parse the 28 rows into dates and counts, and build the week totals.",
        "Compute ma7 for each full window with sum(counts[i - 6:i + 1]) / 7, starting at i = 6.",
        "Draw both lines with markers, label axes and title, add a legend, save to io.BytesIO, close the figure and print the summary."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\nrows = [\n    \"2026-03-01,12\", \"2026-03-02,15\", \"2026-03-03,14\", \"2026-03-04,18\",\n    \"2026-03-05,20\", \"2026-03-06,17\", \"2026-03-07,19\", \"2026-03-08,22\",\n    \"2026-03-09,24\", \"2026-03-10,21\", \"2026-03-11,26\", \"2026-03-12,28\",\n    \"2026-03-13,25\", \"2026-03-14,27\", \"2026-03-15,30\", \"2026-03-16,33\",\n    \"2026-03-17,31\", \"2026-03-18,35\", \"2026-03-19,38\", \"2026-03-20,34\",\n    \"2026-03-21,36\", \"2026-03-22,29\", \"2026-03-23,31\", \"2026-03-24,28\",\n    \"2026-03-25,32\", \"2026-03-26,30\", \"2026-03-27,27\", \"2026-03-28,26\"\n]\ndates = []\ncounts = []\nweek_totals = {}\nfor row in rows:\n    date, count_text = row.split(\",\")\n    count = int(count_text)\n    dates.append(date)\n    counts.append(count)\n    day = int(date[8:10])\n    week = (day - 1) // 7 + 1\n    label = f\"week {week}\"\n    week_totals[label] = week_totals.get(label, 0) + count\nbest = sorted(week_totals.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nma7 = [round(sum(counts[i - 6:i + 1]) / 7, 2) for i in range(6, len(counts))]\nfig, ax = plt.subplots(figsize=(8, 3))\nax.plot(range(1, len(counts) + 1), counts, marker=\"o\", label=\"daily count\")\nax.plot(range(7, len(counts) + 1), ma7, marker=\"s\", label=\"7-day moving average\")\nax.set_title(\"Daily totals with a 7-day moving average\")\nax.set_xlabel(\"Day of March 2026\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"rows:\", len(rows))\nprint(\"best week:\", best[0], best[1])\nprint(\"7-day average first:\", ma7[0])\nprint(\"7-day average last:\", ma7[-1])\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The first moving average covers days 1 to 7 and is 16.43. The last covers days 22 to 28 and is 29.0. The daily line can jump; the moving average smooths those jumps.",
      "output": "rows: 28\nbest week: week 3 237\n7-day average first: 16.43\n7-day average last: 29.0\nsaved in memory: True"
    },
    "task": "Use the same {{n:28}} rows. Build weekly totals, choose the best week and compute the {{n:7}}-day moving average {{v:ma7}}. Draw the daily counts and the moving average as two lines with markers, labelled axes, a title and a legend, save the chart in memory and close it. Print the row count, best week and total, first and last moving average values, and the saved-in-memory check. Required output: {{out:rows: 28\\nbest week: week 3 237\\n7-day average first: 16.43\\n7-day average last: 29.0\\nsaved in memory: true}}.",
    "expected": "rows: 28\nbest week: week 3 237\n7-day average first: 16.43\n7-day average last: 29.0\nsaved in memory: true",
    "hint": "For i from 6 to 27, counts[i - 6:i + 1] holds seven counts. Plot those values at positions 7 to 28 and round the slice mean to 2 decimals.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*rows = \[)(?=[^]*dates = \[\])(?=[^]*counts = \[\])(?=[^]*week_totals = \{\})(?=[^]*best = sorted\(week_totals\.items\(\), key=lambda kv: \(-kv\[1\], kv\[0\]\)\)\[0\])(?=[^]*ma7 = \[round\(sum\(counts\[i - 6:i \+ 1\]\) \/ 7, 2\) for i in range\(6, len\(counts\)\)\])(?=[^]*ax\.plot\()(?=[^]*7-day moving average)(?=[^]*ax\.set_xlabel\()(?=[^]*ax\.set_ylabel\()(?=[^]*legend)(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("best week:", best\[0\], best\[1\]\))(?=[^]*print\("7-day average first:", ma7\[0\]\))(?=[^]*print\("7-day average last:", ma7\[-1\]\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Build the daily totals tool, compute the 7-day moving average, draw both lines with labels and legend, save to memory and print the summary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "daily totals challenge",
    "intro": "No new words. Pick your own daily counts, total them by week and chart a 7-day average.",
    "task": "Pick your own start day between {{n:2}} and {{n:9}} of a month and your own list of at least {{n:14}} daily counts for {{v:counts}}. Build {{v:logbook}} rows by writing the date and count as text, one per day. Split each row, slice the day with {{v:date}}[{{n:8}}:{{n:10}}], compute {{v:week}} = ({{v:day}} - {{n:1}}) // {{n:7}} + {{n:1}}, build {{v:week_totals}} keyed by {{s:\"week 1\"}} style labels and pick {{v:register}} as the best week. Compute {{v:ma7}} for full seven-day windows and label the second line {{s:\"7-day moving average\"}}. Draw daily counts and the moving average with labelled axes, a title and a legend, save the figure to an in-memory {{fn:io.BytesIO}} and close it. Print {{s:\"rows:\"}}, {{s:\"weeks:\"}}, {{s:\"week totals:\"}}, {{s:\"best week:\"}}, {{s:\"7-day average first:\"}}, {{s:\"7-day average last:\"}}, {{s:\"saved in memory:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+io)(?=[\s\S]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*date\[8:10\])(?=[\s\S]*\(\s*\w*day\w*\s*-\s*1\s*\)\s*\/\/\s*7\s*\+\s*1)(?=[\s\S]*week_totals)(?=[\s\S]*ma7)(?=[\s\S]*ax\.plot\s*\()(?=[\s\S]*label=)(?=[\s\S]*7-day moving average)(?=[\s\S]*fig\.savefig\s*\(\s*buf\s*,\s*format="png"\s*\))(?=[\s\S]*plt\.close\s*\(\s*fig\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Slice day with date[8:10], compute week with (day - 1) // 7 + 1, total by week, chart the daily line and labelled 7-day average, save to buf and print the labels."
    },
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "paragraphs and words",
    "ref": {
      "title": "hard-coded paragraphs",
      "text": "A word report starts with two hard-coded paragraphs. Counting raw words with split is a quick first look, before cleaning punctuation and common words.",
      "code": "raw = p1.split()\nprint(\"raw words:\", len(raw))\nprint(\"first five:\", raw[:5])",
      "line": "A word report starts with two hard-coded paragraphs"
    },
    "lesson": {
      "lead": "A word report starts with two hard-coded paragraphs. Counting raw words with split is a quick first look, before cleaning punctuation and common words.",
      "steps": [
        "Store p1 and p2 as strings.",
        "Split each paragraph on spaces to see the raw word counts.",
        "Print the paragraph count, raw word counts and first five raw words of each paragraph."
      ],
      "code": "p1 = \"Data tools read messy text and find the signal. Small scripts clean words, count terms and compare documents with care.\"\np2 = \"Small tools compare documents by counting words. Clean words and good counts make a report easy to read and compare.\"\nraw1 = p1.split()\nraw2 = p2.split()\nprint(\"paragraphs:\", 2)\nprint(\"raw words:\", len(raw1), len(raw2))\nprint(\"p1 first five:\", raw1[:5])\nprint(\"p2 first five:\", raw2[:5])",
      "tip": "Raw split keeps capitals and punctuation, so the next step cleans the words with a regex before counting.",
      "output": "paragraphs: 2\nraw words: 20 20\np1 first five: ['Data', 'tools', 'read', 'messy', 'text']\np2 first five: ['Small', 'tools', 'compare', 'documents', 'by']"
    },
    "task": "Set {{v:p1}} and {{v:p2}} to two short texts of your choice, each with at least four words. Split each text into words with {{fn:split}} into {{v:w1}} and {{v:w2}}. Print the word count, the first word and the last word for each paragraph. Any sensible sentences are accepted.",
    "expected": "",
    "hint": "Write p1 and p2 with your own sentences, then w1 = p1.split() and w2 = p2.split(), and print len(w1), w1[0], w1[-1] and the same for w2.",
    "intro": "Write your own two short paragraphs, then count their raw words with split.",
    "open": true
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "clean words and stops",
    "ref": {
      "title": "clean words and stopwords",
      "text": "Clean words are lowercase letters only. The regex [a-z]+ finds each word after lower, and a stopword set removes common words such as the, and and with.",
      "code": "words = re.findall(r\"[a-z]+\", text.lower())\nkept = [my_bundle for my_bundle in words if my_bundle not in stopwords]",
      "line": "Clean words are lowercase letters only"
    },
    "lesson": {
      "lead": "Clean words are lowercase letters only. The regex [a-z]+ finds each word after lower, and a stopword set removes common words such as the, and and with.",
      "steps": [
        "Set stopwords to the fixed set of common words.",
        "Define clean(text) with re.findall(r\"[a-z]+\", text.lower()) and a filter for stopwords.",
        "Clean both paragraphs and print the clean counts and word lists."
      ],
      "code": "import re\np1 = \"Data tools read messy text and find the signal. Small scripts clean words, count terms and compare documents with care.\"\np2 = \"Small tools compare documents by counting words. Clean words and good counts make a report easy to read and compare.\"\nstopwords = {\"the\", \"a\", \"an\", \"and\", \"of\", \"to\", \"in\", \"is\", \"on\", \"for\", \"with\", \"that\", \"it\", \"as\", \"at\", \"by\", \"be\", \"or\", \"this\", \"from\"}\ndef clean(text):\n    words = re.findall(r\"[a-z]+\", text.lower())\n    return [my_batch for my_batch in words if my_batch not in stopwords]\nw1 = clean(p1)\nw2 = clean(p2)\nprint(\"p1 clean:\", len(w1))\nprint(\"p1 words:\", w1)\nprint(\"p2 clean:\", len(w2))\nprint(\"p2 words:\", w2)",
      "tip": "The regex drops punctuation, and lower makes Data and data the same word. The stopword set removes 4 words from p1 and 5 words from p2.",
      "output": "p1 clean: 16\np1 words: ['data', 'tools', 'read', 'messy', 'text', 'find', 'signal', 'small', 'scripts', 'clean', 'words', 'count', 'terms', 'compare', 'documents', 'care']\np2 clean: 15\np2 words: ['small', 'tools', 'compare', 'documents', 'counting', 'words', 'clean', 'words', 'good', 'counts', 'make', 'report', 'easy', 'read', 'compare']"
    },
    "task": "Use the same {{v:p1}} and {{v:p2}}, {{v:stopwords}} and {{fn:clean}}. Clean both paragraphs into {{v:w1}} and {{v:w2}}. Print the clean count and first eight clean words for each paragraph under the labels shown below. Required output: {{out:p1 clean: 16\\np1 first eight: ['data', 'tools', 'read', 'messy', 'text', 'find', 'signal', 'small']\\np2 clean: 15\\np2 first eight: ['small', 'tools', 'compare', 'documents', 'counting', 'words', 'clean', 'words']}}.",
    "expected": "p1 clean: 16\np1 first eight: ['data', 'tools', 'read', 'messy', 'text', 'find', 'signal', 'small']\np2 clean: 15\np2 first eight: ['small', 'tools', 'compare', 'documents', 'counting', 'words', 'clean', 'words']",
    "hint": "The clean function finds lowercase words with a regex and removes every word in stopwords.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import re)(?=[^]*p1 = ")(?=[^]*p2 = ")(?=[^]*stopwords = \{)(?=[^]*re\.findall\(r"\[a-z\]\+", text\.lower\(\)\))(?=[^]*return \[w for w in words if w not in stopwords\])(?=[^]*w1 = clean\(p1\))(?=[^]*w2 = clean\(p2\))(?=[^]*print\("p1 clean:", len\(w1\)\))(?=[^]*print\("p1 first eight:", w1\[:8\]\))(?=[^]*print\("p2 clean:", len\(w2\)\))(?=[^]*print\("p2 first eight:", w2\[:8\]\))/,
      "message": "Clean two fixed paragraphs with a regex and stopwords, then print the clean counts and first eight words of each.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "top five words",
    "ref": {
      "title": "top five word counts",
      "text": "Count every clean word from both paragraphs in a dict. Sort the pairs by count high to low and by word A to Z for ties, then keep the first five.",
      "code": "counts[w] = counts.get(w, 0) + 1\ntop = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:5]\nprint(\"top five:\", top)",
      "line": "Count every clean word from both paragraphs in a dict"
    },
    "lesson": {
      "lead": "Count every clean word from both paragraphs in a dict. Sort the pairs by count high to low and by word A to Z for ties, then keep the first five.",
      "steps": [
        "Clean both paragraphs with the same stopword set.",
        "Count all clean words from both paragraphs in counts.",
        "Sort by (-count, word), take the first five and print the clean word total and top five."
      ],
      "code": "import re\np1 = \"Data tools read messy text and find the signal. Small scripts clean words, count terms and compare documents with care.\"\np2 = \"Small tools compare documents by counting words. Clean words and good counts make a report easy to read and compare.\"\nstopwords = {\"the\", \"a\", \"an\", \"and\", \"of\", \"to\", \"in\", \"is\", \"on\", \"for\", \"with\", \"that\", \"it\", \"as\", \"at\", \"by\", \"be\", \"or\", \"this\", \"from\"}\ndef clean(my_folder):\n    words = re.findall(r\"[a-z]+\", my_folder.lower())\n    return [my_album for my_album in words if my_album not in stopwords]\nw1 = clean(p1)\nw2 = clean(p2)\ncounts = {}\nfor my_album in w1 + w2:\n    counts[my_album] = counts.get(my_album, 0) + 1\ntop = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:5]\nprint(\"clean words:\", len(w1) + len(w2))\nprint(\"top five:\", top)",
      "tip": "Compare and words each appear 3 times. Clean, documents and read each appear 2 times; sorting by word breaks those ties in a stable way.",
      "output": "clean words: 31\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]"
    },
    "task": "Use the same two paragraphs {{v:p1}} and {{v:p2}}, {{v:stopwords}} and {{fn:clean}} function. Count words across both clean lists in {{v:journal}}, pick the top five by count then word, and print the clean word count, vocabulary size and top five list. Required output: {{out:clean words: 31\\nvocab: 22\\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]}}.",
    "expected": "clean words: 31\nvocab: 22\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]",
    "hint": "Use journal.get(w, 0) + 1 while looping. The key (-kv[1], kv[0]) sorts by count high to low and then word A to Z.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import re)(?=[^]*p1 = ")(?=[^]*p2 = ")(?=[^]*stopwords = \{)(?=[^]*re\.findall\(r"\[a-z\]\+", text\.lower\(\)\))(?=[^]*journal = \{\})(?=[^]*journal\[w\] = journal\.get\(w, 0\) \+ 1)(?=[^]*top = sorted\(journal\.items\(\), key=lambda kv: \(-kv\[1\], kv\[0\]\)\)\[:5\])(?=[^]*print\("clean words:", len\(w1\) \+ len\(w2\)\))(?=[^]*print\("vocab:", len\(journal\)\))(?=[^]*print\("top five:", top\))/,
      "message": "Count clean words from both paragraphs, sort by count then word and print the top five.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "compare two paragraphs",
    "ref": {
      "title": "cosine between texts",
      "text": "Cosine similarity compares the word count vectors of two paragraphs.",
      "code": "vocab = sorted(set(w1 + w2))\nv1 = [w1.count(w) for w in vocab]\nv2 = [w2.count(w) for w in vocab]\ndot = sum(main_memo * main_statement for main_memo, main_statement in zip(v1, v2))\ncosine = dot / (len1 * len2)",
      "line": "Cosine similarity compares the word count vectors of two paragraphs"
    },
    "lesson": {
      "lead": "Cosine similarity compares the word count vectors of two paragraphs. Build one sorted vocabulary, count each paragraph over it, then divide the dot product by the product of the two vector lengths.",
      "steps": [
        "Clean both paragraphs and build the top five word list.",
        "Build vocab = sorted(set(w1 + w2)) and count vectors v1 and v2 with w1.count(w) and w2.count(w).",
        "Compute dot, len1, len2 and cosine, then print the vocabulary size, lengths, cosine, top five and same topic check."
      ],
      "code": "import math\nimport re\np1 = \"Data tools read messy text and find the signal. Small scripts clean words, count terms and compare documents with care.\"\np2 = \"Small tools compare documents by counting words. Clean words and good counts make a report easy to read and compare.\"\nstopwords = {\"the\", \"a\", \"an\", \"and\", \"of\", \"to\", \"in\", \"is\", \"on\", \"for\", \"with\", \"that\", \"it\", \"as\", \"at\", \"by\", \"be\", \"or\", \"this\", \"from\"}\ndef clean(my_page):\n    words = re.findall(r\"[a-z]+\", my_page.lower())\n    return [w for w in words if w not in stopwords]\nw1 = clean(p1)\nw2 = clean(p2)\nmy_sheet = {}\nfor w in w1 + w2:\n    my_sheet[w] = my_sheet.get(w, 0) + 1\ntop = sorted(my_sheet.items(), key=lambda kv: (-kv[1], kv[0]))[:5]\nvocab = sorted(set(w1 + w2))\nv1 = [w1.count(w) for w in vocab]\nv2 = [w2.count(w) for w in vocab]\ndot = sum(my_chart * main_review for my_chart, main_review in zip(v1, v2))\nlen1 = math.sqrt(sum(my_chart * my_chart for my_chart in v1))\nlen2 = math.sqrt(sum(main_review * main_review for main_review in v2))\ncosine = dot / (len1 * len2)\nprint(\"vocab:\", len(vocab))\nprint(\"dot:\", dot)\nprint(\"lengths:\", round(len1, 2), round(len2, 2))\nprint(\"cosine:\", round(cosine, 2))\nprint(\"same topic:\", cosine > 0.3)\nprint(\"top five:\", top)",
      "tip": "The dot product is 9 and the vector lengths are 4.0 and 4.36, so cosine is 0.52. Both paragraphs talk about tools, words and documents, so the score is well above 0.3.",
      "output": "vocab: 22\ndot: 9\nlengths: 4.0 4.36\ncosine: 0.52\nsame topic: True\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]"
    },
    "task": "Use the same two paragraphs {{v:p1}} and {{v:p2}}, {{v:stopwords}} and {{fn:clean}} function. Build word vectors over shared vocabulary, compute the dot product and cosine similarity, and print the vocabulary size, dot product, vector lengths, cosine, the same-topic check and the top five words. Required output: {{out:vocab: 22\\ndot: 9\\nlengths: 4.0 4.36\\ncosine: 0.52\\nsame topic: true\\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]}}.",
    "expected": "vocab: 22\ndot: 9\nlengths: 4.0 4.36\ncosine: 0.52\nsame topic: true\ntop five: [('compare', 3), ('words', 3), ('clean', 2), ('documents', 2), ('read', 2)]",
    "hint": "Use sorted(set(w1 + w2)) for the shared vocabulary. A word missing from one paragraph adds zero to the dot product.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*import re)(?=[^]*p1 = ")(?=[^]*p2 = ")(?=[^]*stopwords = \{)(?=[^]*re\.findall\(r"\[a-z\]\+", text\.lower\(\)\))(?=[^]*vocab = sorted\(set\(w1 \+ w2\)\))(?=[^]*v1 = \[w1\.count\(w\) for w in vocab\])(?=[^]*v2 = \[w2\.count\(w\) for w in vocab\])(?=[^]*dot = sum\(a \* b for a, b in zip\(v1, v2\)\))(?=[^]*len1 = math\.sqrt\(sum\(a \* a for a in v1\)\))(?=[^]*len2 = math\.sqrt\(sum\(b \* b for b in v2\)\))(?=[^]*cosine = dot \/ \(len1 \* len2\))(?=[^]*print\("vocab:", len\(vocab\)\))(?=[^]*print\("dot:", dot\))(?=[^]*print\("lengths:", round\(len1, 2\), round\(len2, 2\)\))(?=[^]*print\("cosine:", round\(cosine, 2\)\))(?=[^]*print\("same topic:", cosine > 0\.3\))(?=[^]*print\("top five:", top\))/,
      "message": "Build the word count vectors for two paragraphs, compute cosine similarity and print the report.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "word report challenge",
    "intro": "No new words. Pick your own two paragraphs and stop words, then compare them with a word report.",
    "task": "Pick your own two short paragraphs of at least eight words each for {{v:p1}} and {{v:p2}}, and your own small stop set for {{v:stopwords}}. Clean both paragraphs with a {{fn:clean}} function using {{fn:re.findall}} with {{s:\"[a-z]+\"}} on lowercase text and keeping words not in {{v:stopwords}}. Build {{v:w1}} and {{v:w2}}, count words across both lists in {{v:folio}}, find {{v:docket}} as the top five by count then word, build {{v:vocab}}, vectors {{v:v1}} and {{v:v2}}, {{v:dot}}, lengths {{v:len1}} and {{v:len2}}, and {{v:cosine}}. Print {{s:\"clean word counts:\"}}, {{s:\"top five:\"}}, {{s:\"vocab:\"}} with the size, {{s:\"cosine:\"}}, {{s:\"similar:\"}} for whether cosine is over {{n:0.3}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*import\s+re)(?=[\s\S]*stopwords)(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*def\s+clean\s*\()(?=[\s\S]*not\s+in\s+stopwords)(?=[\s\S]*folio)(?=[\s\S]*sorted\s*\([\s\S]{0,80}?key=lambda)(?=[\s\S]*vocab)(?=[\s\S]*dot)(?=[\s\S]*math\.sqrt)(?=[\s\S]*cosine)(?=[\s\S]*print\s*\()/,
      "message": "Use clean() with re.findall and stopwords, count in folio, sort with key=lambda, build vocab, vectors, dot and cosine with math.sqrt, and print the labels."
    },
    "open": true
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a run of numbers",
    "ref": {
      "title": "a run of numbers",
      "text": "Higher or Lower starts with a fixed list of numbers. Each round compares the next number with the one before it, so every run plays the same cards.",
      "code": "cards = [4, 9, 2, 8, 5, 12, 3]\nprint(\"cards:\", len(cards))\nprint(\"first and last:\", cards[0], cards[-1])",
      "line": "Higher or Lower starts with a fixed list of numbers"
    },
    "lesson": {
      "lead": "Higher or Lower starts with a fixed list of numbers. Each round compares the next number with the one before it, so every run plays the same cards.",
      "steps": [
        "Store the fixed card numbers in cards.",
        "Print the card count, the first card and the last card.",
        "See how each next card sets up one higher or lower call."
      ],
      "code": "cards = [4, 9, 2, 8, 5, 12, 3]\nprint(\"cards:\", len(cards))\nprint(\"first and last:\", cards[0], cards[-1])",
      "tip": "The list stays fixed, so every run plays the same seven cards in the same order.",
      "output": "cards: 7\nfirst and last: 4 3"
    },
    "task": "Store the fixed cards {{s:'[6, 3, 10, 7, 12]'}} in {{v:cards}}. Print the card count under {{s:\"cards:\"}} and the first and last card under {{s:\"first and last:\"}}.\nRequired output: {{out:cards: 5\\nfirst and last: 6 12}}",
    "expected": "cards: 5\nfirst and last: 6 12",
    "hint": "Set cards to the five numbers, then print len(cards), cards[0] and cards[-1].",
    "require": {
      "re": /(?=[\s\S]*cards\s*=\s*\[)(?=[\s\S]*print\s*\()/,
      "message": "Store the fixed card numbers and print the count and first and last cards.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "higher or lower call",
    "ref": {
      "title": "a higher or lower call",
      "text": "Before the next number is shown, call higher or lower. The call is right when the next number is above or below the last number.",
      "code": "main_logbook = cards[i]\nright = cards[i + 1]\nanswer = \"higher\" if right > main_logbook else \"lower\"",
      "line": "Before the next number is shown, call higher or lower"
    },
    "lesson": {
      "lead": "Before the next number is shown, call higher or lower. The call is right when the next number is above or below the last number.",
      "steps": [
        "Use the same fixed cards list.",
        "Compare each next card with the card before it.",
        "Print higher when the next card is bigger, otherwise lower, for the first three pairs."
      ],
      "code": "cards = [4, 9, 2, 8, 5, 12, 3]\nfor main_invoice in range(3):\n    main_ledger = cards[main_invoice]\n    right = cards[main_invoice + 1]\n    if right > main_ledger:\n        answer = \"higher\"\n    else:\n        answer = \"lower\"\n    print(f\"{main_ledger} -> {right}: {answer}\")",
      "tip": "The next card is higher than the last for the first and third pairs, and lower for the middle pair.",
      "output": "4 -> 9: higher\n9 -> 2: lower\n2 -> 8: higher"
    },
    "task": "Use {{v:cards}} set to {{s:'[6, 3, 10, 7, 12]'}}. For the first three pairs, compare each next card with the last and print {{s:\"higher\"}} or {{s:\"lower\"}} in the shape {{s:\"6 -> 3: lower\"}}.\nRequired output: {{out:6 -> 3: lower\\n3 -> 10: higher\\n10 -> 7: lower}}",
    "expected": "6 -> 3: lower\n3 -> 10: higher\n10 -> 7: lower",
    "hint": "Loop over range(3), read cards[i] and cards[i + 1], and choose higher only when the next card is bigger.",
    "require": {
      "re": /(?=[\s\S]*for \w+ in range\(3\):)(?=[\s\S]*cards\[\w+ \+ 1\])(?=[\s\S]*right > left)(?=[\s\S]*print\s*\()/,
      "message": "Compare the first three fixed card pairs and print higher or lower for each.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "score right calls",
    "ref": {
      "title": "score right calls",
      "text": "A correct call adds one to the score and a wrong call adds nothing. At the end, compare the score with half the rounds to decide win or try again.",
      "code": "if right_call:\n    score += 1\nprint(\"score:\", score, \"of\", len(calls))",
      "line": "A correct call adds one to the score and a wrong call adds nothing"
    },
    "lesson": {
      "lead": "A correct call adds one to the score and a wrong call adds nothing. At the end, compare the score with half the rounds to decide win or try again.",
      "steps": [
        "Use the fixed cards and four calls.",
        "Mark each call right or wrong, and add one to score for each right call.",
        "Print each round result, the score, and the win or try-again line."
      ],
      "code": "cards = [4, 9, 2, 8, 5, 12, 3]\ncalls = [\"higher\", \"lower\", \"higher\", \"higher\"]\nscore = 0\nfor main_journal in range(len(calls)):\n    main_folio = cards[main_journal]\n    right = cards[main_journal + 1]\n    call = calls[main_journal]\n    right_call = (call == \"higher\" and right > main_folio) or (call == \"lower\" and right < main_folio)\n    if right_call:\n        score += 1\n        print(\"round\", main_journal + 1, \"right\")\n    else:\n        print(\"round\", main_journal + 1, \"wrong\")\nprint(\"score:\", score, \"of\", len(calls))\nif score * 2 >= len(calls):\n    print(\"you win!\")\nelse:\n    print(\"try again\")",
      "tip": "Three of four calls are right, so half the rounds is reached and the game prints you win!",
      "output": "round 1 right\nround 2 right\nround 3 right\nround 4 wrong\nscore: 3 of 4\nyou win!"
    },
    "task": "Use {{v:cards}} set to {{s:'[6, 3, 10, 7, 12]'}} and {{v:calls}} set to {{s:'[\"higher\", \"higher\", \"lower\", \"higher\"]'}}. For each call, mark it right or wrong, add one to {{v:score}} for a right call, and print {{s:\"round\"}} with the round number and the result, {{s:\"score:\"}} with the total, and {{s:\"you win!\"}} or {{s:\"try again\"}} at half the rounds or more.\nRequired output: {{out:round 1 wrong\\nround 2 right\\nround 3 right\\nround 4 right\\nscore: 3 of 4\\nyou win!}}",
    "expected": "round 1 wrong\nround 2 right\nround 3 right\nround 4 right\nscore: 3 of 4\nyou win!",
    "hint": "Add one to score only when the call matches the direction from the last card to the next card.",
    "require": {
      "re": /(?=[\s\S]*calls\s*=\s*\[)(?=[\s\S]*score \+= 1)(?=[\s\S]*score \* 2 >= len\(calls\))(?=[\s\S]*print\s*\()/,
      "message": "Score the fixed calls, print each right or wrong round, the score and the win or try-again result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "higher or lower game",
    "ref": {
      "title": "higher or lower game",
      "text": "A full game uses a fixed card list and one call per round, prints every round, the score and a clear win or try-again line.",
      "code": "for main_shipment in range(len(calls)):\n    main_batch, right, call = cards[main_shipment], cards[main_shipment + 1], calls[main_shipment]",
      "line": "A full game uses a fixed card list and one call per round, prints every round, the score and a…"
    },
    "lesson": {
      "lead": "This full game uses the fixed cards and your calls list. It prints every round, the score and a win or try-again line. Change calls at the top and press Run again to play another round.",
      "steps": [
        "Set the fixed cards and a calls list with one call for each pair of cards.",
        "Loop over the calls, compare the next card with the last, print each round with right or wrong, and count right calls in score.",
        "Print the score and a win line at half the rounds or more, otherwise a try-again line."
      ],
      "code": "# How to play: edit calls below, then press Run.\ncards = [4, 9, 2, 8, 5, 12, 3]\ncalls = [\"higher\", \"lower\", \"higher\", \"lower\", \"higher\", \"higher\"]\nscore = 0\nfor main_docket in range(len(calls)):\n    main_voucher = cards[main_docket]\n    right = cards[main_docket + 1]\n    call = calls[main_docket]\n    right_call = (call == \"higher\" and right > main_voucher) or (call == \"lower\" and right < main_voucher)\n    if right_call:\n        score += 1\n        main_ticket = \"right\"\n    else:\n        main_ticket = \"wrong\"\n    print(f\"round {main_docket + 1}: {main_voucher} -> {right}, you said {call}: {main_ticket}\")\nprint(f\"score: {score} of {len(calls)}\")\nif score * 2 >= len(calls):\n    print(\"you win!\")\nelse:\n    print(\"try again\")",
      "tip": "Five of six calls are right, so the score is 5 of 6 and the game prints you win!",
      "output": "round 1: 4 -> 9, you said higher: right\nround 2: 9 -> 2, you said lower: right\nround 3: 2 -> 8, you said higher: right\nround 4: 8 -> 5, you said lower: right\nround 5: 5 -> 12, you said higher: right\nround 6: 12 -> 3, you said higher: wrong\nscore: 5 of 6\nyou win!"
    },
    "task": "Set {{v:cards}} to {{s:'[6, 3, 10, 7, 12]'}} and {{v:calls}} to {{s:'[\"lower\", \"higher\", \"lower\", \"lower\"]'}}. Write the full game: compare each next card with the last, print each round in the shape {{s:\"round 1: 6 -> 3, you said lower: right\"}}, count right calls in {{v:score}}, print the score, and print {{s:\"you win!\"}} at half the rounds or more, otherwise {{s:\"try again\"}}.\nRequired output: {{out:round 1: 6 -> 3, you said lower: right\\nround 2: 3 -> 10, you said higher: right\\nround 3: 10 -> 7, you said lower: right\\nround 4: 7 -> 12, you said lower: wrong\\nscore: 3 of 4\\nyou win!}}",
    "expected": "round 1: 6 -> 3, you said lower: right\nround 2: 3 -> 10, you said higher: right\nround 3: 10 -> 7, you said lower: right\nround 4: 7 -> 12, you said lower: wrong\nscore: 3 of 4\nyou win!",
    "hint": "Use the full game from the demo with the new cards and calls list.",
    "require": {
      "re": /(?=[\s\S]*for \w+ in range\(len\(calls\)\):)(?=[\s\S]*cards\[\w+ \+ 1\])(?=[\s\S]*score \+= 1)(?=[\s\S]*score \* 2 >= len\(calls\))(?=[\s\S]*print\s*\()/,
      "message": "Print each round of the fixed Higher or Lower game, the total score and the win or try-again line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "higher or lower challenge",
    "intro": "No new words. Choose your own cards and calls, then play Higher or Lower for a score.",
    "task": "Choose your own list of at least four numbers for {{v:cards}} and a list of {{s:\"higher\"}} or {{s:\"lower\"}} calls for {{v:calls}} with one fewer call than cards. For each call, compare the next card with the last, print the round, the two numbers, your call and {{s:\"right\"}} or {{s:\"wrong\"}}, and add one to {{v:score}} for a right call. Print {{s:\"score:\"}} with the total, then print a win line when the score is at least half the rounds, otherwise a try-again line. Press Run to play your own choices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*cards\s*=\s*\[)(?=[\s\S]*calls\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*len\s*\(\s*calls\s*\)\s*\))(?=[\s\S]*score:)(?=[\s\S]*print\s*\()/,
      "message": "Make cards and calls lists with one fewer call than cards, loop over range(len(calls)), print each round, the score and a win or try-again line."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "weeks and goal",
    "ref": {
      "title": "thirty weekly totals",
      "text": "A simulation study asks how stable the mean of 30 weekly totals is. The totals are hard-coded so every run uses the same 30 numbers.",
      "code": "weeks = [88, 92, 85, 95, 90]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"plain mean:\", round(plain_mean, 2))",
      "line": "A simulation study asks how stable the mean of 30 weekly totals is"
    },
    "lesson": {
      "lead": "A simulation study asks how stable the mean of 30 weekly totals is. The totals are hard-coded so every run uses the same 30 numbers.",
      "steps": [
        "Store the 30 weekly totals in weeks.",
        "Compute plain_mean = sum(weeks) / len(weeks).",
        "Print the count, first and last values, and the rounded plain mean."
      ],
      "code": "weeks = [\n    88, 92, 85, 95, 90, 87, 93, 89, 94, 91,\n    86, 96, 90, 88, 92, 97, 89, 93, 91, 90,\n    95, 87, 94, 88, 92, 96, 90, 89, 93, 91\n]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"weeks:\", len(weeks))\nprint(\"first and last:\", weeks[0], weeks[-1])\nprint(\"plain mean:\", round(plain_mean, 2))",
      "tip": "The 30 totals average 91.03. The plain mean is one estimate; the bootstrap will show how much that mean could move if the weeks were resampled.",
      "output": "weeks: 30\nfirst and last: 88 91\nplain mean: 91.03"
    },
    "task": "Store the {{n:30}} fixed weekly totals in {{v:weeks}}. Compute {{v:plain_mean}} and print the count under {{s:\"weeks:\"}}, the first and last values under {{s:\"first and last:\"}}, and the mean rounded to {{n:2}} decimals under {{s:\"plain mean:\"}}. Required output: {{out:weeks: 30\\nfirst and last: 88 91\\nplain mean: 91.03}}.",
    "expected": "weeks: 30\nfirst and last: 88 91\nplain mean: 91.03",
    "hint": "Divide the sum of weeks by len(weeks). The plain mean is the fixed value that the bootstrap range is compared with.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weeks = \[)(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*print\("weeks:", len\(weeks\)\))(?=[^]*print\("first and last:", weeks\[0\], weeks\[-1\]\))(?=[^]*print\("plain mean:", round\(plain_mean, 2\)\))/,
      "message": "Store the 30 fixed weekly totals and print the count, ends and plain mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "bootstrap resamples",
    "ref": {
      "title": "seeded resample means",
      "text": "A bootstrap resample draws 30 values from weeks with replacement. Random(41) and keep the mean of each resample in means.",
      "code": "rng = random.Random(41)\nmeans = []\nfor _ in range(500):\n    sample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(sample) / len(sample))",
      "line": "A bootstrap resample draws 30 values from weeks with replacement"
    },
    "lesson": {
      "lead": "A bootstrap resample draws 30 values from weeks with replacement. Repeat that 500 times with random.Random(41) and keep the mean of each resample in means.",
      "steps": [
        "Create rng = random.Random(41).",
        "Loop 500 times; each time draw 30 values with rng.choice(weeks) and append the mean.",
        "Print the resample count, bootstrap mean and min and max of the means."
      ],
      "code": "import random\nweeks = [\n    88, 92, 85, 95, 90, 87, 93, 89, 94, 91,\n    86, 96, 90, 88, 92, 97, 89, 93, 91, 90,\n    95, 87, 94, 88, 92, 96, 90, 89, 93, 91\n]\nrng = random.Random(41)\nmeans = []\nfor _ in range(500):\n    sample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(sample) / len(sample))\nprint(\"resamples:\", len(means))\nprint(\"bootstrap mean:\", round(sum(means) / len(means), 2))\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))",
      "tip": "Each resample is the same size as the original list, 30 weeks. The 500 bootstrap means center on 91.03 and range from 89.43 to 92.5.",
      "output": "resamples: 500\nbootstrap mean: 91.03\nmin and max: 89.43 92.5"
    },
    "task": "Use the same {{v:weeks}} and seed {{n:41}}. Build {{n:500}} bootstrap means, each from {{n:30}} draws with {{fn:rng.choice}}, and print the resample count, rounded center and first three rounded means. Required output: {{out:resamples: 500\\ncenter: 91.03\\nfirst three: [89.97, 91.53, 89.93]}}.",
    "expected": "resamples: 500\ncenter: 91.03\nfirst three: [89.97, 91.53, 89.93]",
    "hint": "The inner loop draws 30 values with rng.choice(weeks) and takes their mean. Run the outer loop 500 times.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*weeks = \[)(?=[^]*rng = random\.Random\(41\))(?=[^]*means = \[\])(?=[^]*for _ in range\(500\):)(?=[^]*sample = \[rng\.choice\(weeks\) for _ in range\(30\)\])(?=[^]*means\.append\(sum\(sample\) \/ len\(sample\)\))(?=[^]*print\("resamples:", len\(means\)\))(?=[^]*print\("center:", round\(sum\(means\) \/ len\(means\), 2\)\))(?=[^]*print\("first three:", \[round\(m, 2\) for m in means\[:3\]\]\))/,
      "message": "Build 500 seeded bootstrap resample means from the fixed weeks and print the count, center and first means.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "middle range and mean",
    "ref": {
      "title": "middle 90 percent slice",
      "text": "Sort the 500 bootstrap means and keep the middle 90 percent slice ordered[25:475]. The first and last values in that slice mark the 90 percent range.",
      "code": "ordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nprint(\"90 percent range:\", round(low, 2), round(high, 2))",
      "line": "Sort the 500 bootstrap means and keep the middle 90 percent slice ordered[25:475]"
    },
    "lesson": {
      "lead": "Sort the 500 bootstrap means and keep the middle 90 percent slice ordered[25:475]. The first and last values in that slice mark the 90 percent range. Compare the plain mean with the range to see whether it sits inside.",
      "steps": [
        "Build the 500 seeded means with seed 41 and compute plain_mean.",
        "Sort them, slice middle = ordered[25:475], and take low = middle[0], high = middle[-1].",
        "Print the draw count, middle count, 90 percent range, range width and whether the plain mean is inside."
      ],
      "code": "import random\nweeks = [\n    88, 92, 85, 95, 90, 87, 93, 89, 94, 91,\n    86, 96, 90, 88, 92, 97, 89, 93, 91, 90,\n    95, 87, 94, 88, 92, 96, 90, 89, 93, 91\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(41)\nmeans = []\nfor _ in range(500):\n    sample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(sample) / len(sample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nprint(\"draws:\", len(ordered))\nprint(\"middle count:\", len(middle))\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"range width:\", round(high - low, 2))\nprint(\"plain mean inside:\", low <= plain_mean <= high)",
      "tip": "The middle 450 means run from 90.03 to 92.0, a width of 1.97. The plain mean 91.03 sits inside that range.",
      "output": "draws: 500\nmiddle count: 450\n90 percent range: 90.03 92.0\nrange width: 1.97\nplain mean inside: True"
    },
    "task": "Use the same {{v:weeks}} and seed {{n:41}}. Build the {{n:500}} means, sort them and take {{v:middle}} = {{v:ordered}}[{{n:25}}:{{n:475}}], with {{v:voucher}} and {{v:ticket}} at its ends. Print the draw count, middle count, rounded {{n:90}} percent range, range width and whether the plain mean is inside. Required output: {{out:draws: 500\\nmiddle count: 450\\n90 percent range: 90.03 92.0\\nrange width: 1.97\\nplain mean inside: true}}.",
    "expected": "draws: 500\nmiddle count: 450\n90 percent range: 90.03 92.0\nrange width: 1.97\nplain mean inside: true",
    "hint": "Sort the means before slicing. The slice keeps 450 of the 500 values, from index 25 up to index 474.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*weeks = \[)(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*rng = random\.Random\(41\))(?=[^]*for _ in range\(500\):)(?=[^]*sample = \[rng\.choice\(weeks\) for _ in range\(30\)\])(?=[^]*ordered = sorted\(means\))(?=[^]*middle = ordered\[25:475\])(?=[^]*print\("draws:", len\(ordered\)\))(?=[^]*print\("middle count:", len\(middle\)\))(?=[^]*print\("90 percent range:", round\(voucher, 2\), round\(ticket, 2\)\))(?=[^]*print\("range width:", round\(ticket - voucher, 2\)\))(?=[^]*print\("plain mean inside:", voucher <= plain_mean <= ticket\))/,
      "message": "Sort 500 seeded bootstrap means, slice the middle 90 percent range and compare the plain mean with it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "study chart finish",
    "ref": {
      "title": "bootstrap chart and line",
      "text": "This finish draws a histogram of the 500 bootstrap means, marks the low and high ends of the middle 90 percent range with dashed lines, saves the chart in memory and prints one clean line that compares the…",
      "code": "fig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "This finish draws a histogram of the 500 bootstrap means, marks the low and high ends of the…"
    },
    "lesson": {
      "lead": "This finish draws a histogram of the 500 bootstrap means, marks the low and high ends of the middle 90 percent range with dashed lines, saves the chart in memory and prints one clean line that compares the plain mean with the range.",
      "steps": [
        "Build the seeded bootstrap means and the middle 90 percent slice.",
        "Draw a histogram with 20 bins, mark low and high with dashed axvline lines and labels, label axes, add a title and legend.",
        "Save to io.BytesIO, close the figure, then print the counts, plain mean, range, saved receipt and the one-line comparison."
      ],
      "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [\n    88, 92, 85, 95, 90, 87, 93, 89, 94, 91,\n    86, 96, 90, 88, 92, 97, 89, 93, 91, 90,\n    95, 87, 94, 88, 92, 96, 90, 89, 93, 91\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(41)\nmeans = []\nfor _ in range(500):\n    sample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(sample) / len(sample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"weeks:\", len(weeks))\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"bins:\", 20)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(low, 2)} to {round(high, 2)}: {low <= plain_mean <= high}\")",
      "tip": "The plain mean 91.03 sits inside the 90 percent range 90.03 to 92.0. The chart shows the 500 means and marks both ends of the range with dashed lines.",
      "output": "weeks: 30\nplain mean: 91.03\n90 percent range: 90.03 92.0\nbins: 20\nsaved in memory: True\nplain mean 91.03 is inside the 90 percent range 90.03 to 92.0: True"
    },
    "task": "Use the same {{v:weeks}}, seed {{n:41}} and {{n:500}} resamples. Build {{v:means}}, sort them into {{v:ordered}} and build the middle range. Draw a histogram of {{v:means}} with {{n:20}} bins, mark {{v:parcel}} and {{v:shipment}} with dashed lines and labels, label the axes {{s:\"Bootstrap mean\"}} and {{s:\"Count\"}}, add a title and legend, save the figure in memory and close it. Print the week count, plain mean, rounded range, bin count, saved-in-memory check and the comparison sentence shown. Required output: {{out:weeks: 30\\nplain mean: 91.03\\n90 percent range: 90.03 92.0\\nbins: 20\\nsaved in memory: true\\nplain mean 91.03 is inside the 90 percent range 90.03 to 92.0: true}}.",
    "expected": "weeks: 30\nplain mean: 91.03\n90 percent range: 90.03 92.0\nbins: 20\nsaved in memory: true\nplain mean 91.03 is inside the 90 percent range 90.03 to 92.0: true",
    "hint": "Use ax.hist(means, bins=20). Mark both range ends with dashed axvline calls so they appear in the legend.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import random)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*weeks = \[)(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*rng = random\.Random\(41\))(?=[^]*for _ in range\(500\):)(?=[^]*sample = \[rng\.choice\(weeks\) for _ in range\(30\)\])(?=[^]*ordered = sorted\(means\))(?=[^]*middle = ordered\[25:475\])(?=[^]*ax\.hist\(means, bins=20)(?=[^]*ax\.axvline\(parcel,)(?=[^]*ax\.axvline\(shipment,)(?=[^]*label=)(?=[^]*legend)(?=[^]*ax\.set_title\()(?=[^]*ax\.set_xlabel\("Bootstrap mean"\))(?=[^]*ax\.set_ylabel\("Count"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("weeks:", len\(weeks\)\))(?=[^]*print\("plain mean:", round\(plain_mean, 2\)\))(?=[^]*print\("90 percent range:", round\(parcel, 2\), round\(shipment, 2\)\))(?=[^]*print\("bins:", 20\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))(?=[^]*is inside the 90 percent range)/,
      "message": "Finish the simulation study with a saved histogram, marked range lines and a one-line comparison of the plain mean with the range.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "project: finish the study",
    "intro": "Put the whole simulation study together on a fresh set of 30 hard-coded weekly totals. Use seed 43, build 500 bootstrap means, take the middle 90 percent range, draw the marked chart and print one line that compares the range with the plain mean.",
    "steps": [
      "Store the 30 new weekly totals and compute plain_mean = sum(weeks) / len(weeks).",
      "Use random.Random(43) and loop 500 times; draw 30 values with replacement and append each resample mean.",
      "Sort means, slice middle = ordered[25:475], and set low = middle[0], high = middle[-1].",
      "Draw a histogram of means with 20 bins and mark low and high with two dashed axvline lines and labels. Label both axes, add a title and a legend, save to io.BytesIO with fig.savefig(buf, format=\"png\"), close the figure and never call plt.show().",
      "Print the weeks count, plain mean, 90 percent range, bins count and saved-in-memory receipt. Print one line saying whether the plain mean is inside the range, then the summary sentence."
    ],
    "task": "Build the full study from {{v:weeks}} set to these {{n:30}} weekly totals: {{n:102}}, {{n:98}}, {{n:110}}, {{n:95}}, {{n:105}}, {{n:100}}, {{n:108}}, {{n:96}}, {{n:104}}, {{n:99}}, {{n:112}}, {{n:101}}, {{n:94}}, {{n:107}}, {{n:103}}, {{n:97}}, {{n:109}}, {{n:100}}, {{n:105}}, {{n:93}}, {{n:111}}, {{n:98}}, {{n:106}}, {{n:102}}, {{n:99}}, {{n:113}}, {{n:96}}, {{n:104}}, {{n:101}}, {{n:108}}. Compute {{v:plain_mean}}, then build {{n:500}} bootstrap means with {{fn:random.Random}} seed {{n:43}} and {{n:30}} draws per resample. Sort {{v:means}} into {{v:ordered}}, take {{v:middle}} = {{v:ordered}}[{{n:25}}:{{n:475}}] and set {{v:batch}} and {{v:bundle}}. Draw a histogram of {{v:means}} with {{n:20}} bins, mark both range ends with dashed labelled lines, label the axes {{s:\"Bootstrap mean\"}} and {{s:\"Count\"}}, add a title and legend, save to {{fn:io.BytesIO}} and close. Print the week count, plain mean, rounded range, bin count, saved-in-memory check and the comparison line, then the closing {{s:\"what you built:\"}} line in the output. Required output: {{out:weeks: 30\\nplain mean: 102.53\\n90 percent range: 101.07 104.3\\nbins: 20\\nsaved in memory: true\\nplain mean 102.53 is inside the 90 percent range 101.07 to 104.3: true\\nwhat you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.}}.",
    "expected": "weeks: 30\nplain mean: 102.53\n90 percent range: 101.07 104.3\nbins: 20\nsaved in memory: true\nplain mean 102.53 is inside the 90 percent range 101.07 to 104.3: true\nwhat you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import random)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*weeks = \[)(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*rng = random\.Random\(43\))(?=[^]*for _ in range\(500\):)(?=[^]*sample = \[rng\.choice\(weeks\) for _ in range\(30\)\])(?=[^]*ordered = sorted\(means\))(?=[^]*middle = ordered\[25:475\])(?=[^]*ax\.hist\(means, bins=20)(?=[^]*ax\.axvline\(batch,)(?=[^]*ax\.axvline\(bundle,)(?=[^]*label=)(?=[^]*legend)(?=[^]*ax\.set_title\()(?=[^]*ax\.set_xlabel\("Bootstrap mean"\))(?=[^]*ax\.set_ylabel\("Count"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("weeks:", len\(weeks\)\))(?=[^]*print\("plain mean:", round\(plain_mean, 2\)\))(?=[^]*print\("90 percent range:", round\(batch, 2\), round\(bundle, 2\)\))(?=[^]*print\("bins:", 20\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))(?=[^]*is inside the 90 percent range)/,
      "message": "Build the complete seeded simulation study on new weekly totals, with marked histogram, middle 90 percent range, plain mean comparison line and closing summary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only hard-coded data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  }
];
