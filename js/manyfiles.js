// Many files, one job: loops over folders, os.listdir and sorted,
// pathlib parts and glob, picking and skipping files, output names,
// reading and counting across files, summaries and reports, safe
// folders, manifests, shutil copy and move, broken files, batch
// rename checks and one combined folder report.
// 33 lessons, six challenges and the exit last.

export const MANYFILES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one file or many",
    "ref": {
      "title": "one file or many",
      "text": "One file is easy to open by hand. A hundred files need a loop.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as locker:\n    root = Path(locker)\n    for name in [\"a.csv\", \"b.csv\", \"c.csv\"]:\n        (root / name).write_text(\"x\\n1\\n\")\n    print(\"files:\", sorted(tub.name for tub in root.iterdir()))\n    print(\"count:\", len(list(root.iterdir())))",
      "line": "One file is easy to open by hand"
    },
    "lesson": {
      "lead": "One file is easy to open by hand. A hundred files need a loop. The loop does the same small job for each file, so the work does not grow with the count.",
      "steps": [
        "Make a temporary folder with three files.",
        "Loop over the names and write one small file each time.",
        "Print the sorted names and the count."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as packet:\n    root = Path(packet)\n    for name in [\"north.csv\", \"south.csv\", \"east.csv\", \"west.csv\"]:\n        (root / name).write_text(\"x\\n1\\n\")\n    print(\"files:\", sorted(trunk.name for trunk in root.iterdir()))\n    print(\"count:\", len(list(root.iterdir())))",
      "tip": "The loop body is the one-file job. The loop repeats it without more code for each file.",
      "output": "files: ['east.csv', 'north.csv', 'south.csv', 'west.csv']\ncount: 4\n"
    },
    "task": "Set {{v:file_names}} to {{s:\"beta.csv\"}}, {{s:\"alpha.csv\"}} and {{s:\"gamma.csv\"}}. Make a temporary folder and write three files named in {{v:file_names}}, each with a short two-line text. Print {{s:\"files:\"}} with the sorted file names and {{s:\"count:\"}} with the number of files. Show {{out:files: ['alpha.csv', 'beta.csv', 'gamma.csv']\\ncount: 3}}.",
    "expected": "files: ['alpha.csv', 'beta.csv', 'gamma.csv']\ncount: 3",
    "hint": "The loop repeats one small write job for each name. Sort the names before printing them.",
    "require": {
      "re": /TemporaryDirectory[\s\S]*for\s+name\s+in[\s\S]*write_text[\s\S]*sorted\s*\([\s\S]*print\s*\(\s*"count:"/,
      "message": "Write the three fixed files in a temporary folder, then print the sorted names and count."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "listdir in order",
    "ref": {
      "title": "listdir in order",
      "text": "listdir returns the names in a folder. The order is not a promise.",
      "code": "import os, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_ledger:\n    root = Path(my_ledger)\n    for my_folio in [\"b.csv\", \"a.csv\", \"c.txt\"]:\n        (root / my_folio).write_text(\"x\\n\")\n    names = os.listdir(my_ledger)\n    print(\"count:\", len(names))\n    print(\"sorted:\", sorted(names))",
      "line": "Listdir returns the names in a folder"
    },
    "lesson": {
      "lead": "os.listdir returns the names in a folder. The order is not a promise. Wrap it in sorted so every run sees the same order. Then the report is repeatable.",
      "steps": [
        "Make a temporary folder with three files.",
        "Read the names with os.listdir.",
        "Print the count and the sorted names."
      ],
      "code": "import os, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as caddy:\n    root = Path(caddy)\n    for spool in [\"z.csv\", \"m.csv\", \"a.csv\"]:\n        (root / spool).write_text(\"x\\n\")\n    names = os.listdir(caddy)\n    print(\"count:\", len(names))\n    print(\"sorted:\", sorted(names))",
      "tip": "sorted returns a new list. The original list from os.listdir stays as it was.",
      "output": "count: 3\nsorted: ['a.csv', 'm.csv', 'z.csv']\n"
    },
    "task": "Make a temporary folder with {{s:\"q.csv\"}}, {{s:\"p.csv\"}} and {{s:\"r.csv\"}}. Set {{v:binder}} to the result of {{fn:os.listdir}} on the temporary folder. Print {{s:\"count:\"}} with {{fn:len}} of {{v:binder}} and {{s:\"sorted:\"}} with {{fn:sorted}} of {{v:binder}}. Show {{out:count: 3\\nsorted: ['p.csv', 'q.csv', 'r.csv']}}.",
    "expected": "count: 3\nsorted: ['p.csv', 'q.csv', 'r.csv']",
    "hint": "os.listdir gives binder in an unknown order. Wrap the list in sorted so the printed order is fixed.",
    "require": {
      "re": /os\.listdir\s*\(\s*tmp\s*\)[\s\S]*len\s*\(\s*binder\s*\)[\s\S]*sorted\s*\(\s*binder\s*\)/,
      "message": "List the fixed temporary folder with os.listdir and print the count and sorted binder."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "pathlib parts",
    "ref": {
      "title": "pathlib parts",
      "text": "A Path object knows its name, suffix, stem and parent. iterdir lists the folder as Path objects.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_envelope:\n    root = Path(my_envelope)\n    path = root / \"sales.csv\"\n    path.write_text(\"x\\n1\\n\")\n    print(\"name:\", path.name)\n    print(\"suffix:\", path.suffix)\n    print(\"stem:\", path.stem)\n    print(\"parent is root:\", path.parent == root)\n    print(\"iterdir:\", sorted(my_carton.name for my_carton in root.iterdir()))",
      "line": "A Path object knows its name, suffix, stem and parent"
    },
    "lesson": {
      "lead": "A Path object knows its name, suffix, stem and parent. iterdir lists the folder as Path objects. These parts let you build a new name without string slicing.",
      "steps": [
        "Make a temporary folder and one csv file.",
        "Print the file name, suffix and stem.",
        "Check the parent and list the folder with iterdir."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_dossier:\n    root = Path(my_dossier)\n    path = root / \"notes.txt\"\n    path.write_text(\"one\\n\")\n    print(\"name:\", path.name)\n    print(\"suffix:\", path.suffix)\n    print(\"stem:\", path.stem)\n    print(\"parent is root:\", path.parent == root)\n    print(\"iterdir:\", sorted(my_atlas.name for my_atlas in root.iterdir()))",
      "tip": "The suffix includes the dot. The stem leaves the dot and suffix out. The parent is the folder Path.",
      "output": "name: notes.txt\nsuffix: .txt\nstem: notes\nparent is root: True\niterdir: ['notes.txt']\n"
    },
    "task": "Set {{v:file_name}} to {{s:\"summary.csv\"}}. Make a temporary folder and a file named {{v:file_name}} with two lines. Set {{v:path}} to that file. Print {{s:\"name:\"}}, {{s:\"suffix:\"}} and {{s:\"stem:\"}} from {{v:path}}, {{s:\"parent is root:\"}} with a check that its parent equals {{v:root}}, and {{s:\"iterdir:\"}} with sorted names from {{fn:iterdir}}. Show {{out:name: summary.csv\\nsuffix: .csv\\nstem: summary\\nparent is root: true\\niterdir: ['summary.csv']}}.",
    "expected": "name: summary.csv\nsuffix: .csv\nstem: summary\nparent is root: true\niterdir: ['summary.csv']",
    "hint": "A Path knows its name, suffix, stem and parent. Do not print the full temporary path.",
    "require": {
      "re": /path\s*=\s*root\s*\/[\s\S]*path\.name[\s\S]*iterdir/,
      "message": "Read the name, suffix, stem and parent from the fixed Path and list the folder with iterdir."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "glob csv files",
    "ref": {
      "title": "glob csv files",
      "text": "glob(\"*.csv\") returns only the paths that match the pattern. The star stands for any name. Use sorted around the result so the order is stable.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_shelf:\n    root = Path(my_shelf)\n    for name in [\"b.csv\", \"a.csv\", \"notes.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    print(\"csv:\", sorted(my_caddy.name for my_caddy in root.glob(\"*.csv\")))\n    print(\"all:\", sorted(my_caddy.name for my_caddy in root.iterdir()))",
      "line": "glob(\"*.csv\") returns only the paths that match the pattern"
    },
    "lesson": {
      "lead": "glob(\"*.csv\") returns only the paths that match the pattern. The star stands for any name. Use sorted around the result so the order is stable.",
      "steps": [
        "Make a temporary folder with two csv files and one text file.",
        "List only the csv files with glob.",
        "List every file with iterdir and compare."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_crate:\n    root = Path(my_crate)\n    for name in [\"z.csv\", \"m.csv\", \"readme.md\"]:\n        (root / name).write_text(\"x\\n\")\n    print(\"csv:\", sorted(my_drawer.name for my_drawer in root.glob(\"*.csv\")))\n    print(\"all:\", sorted(my_drawer.name for my_drawer in root.iterdir()))",
      "tip": "The pattern is a filter, not a read. glob returns paths; you still choose what to do with each one.",
      "output": "csv: ['m.csv', 'z.csv']\nall: ['m.csv', 'readme.md', 'z.csv']\n"
    },
    "task": "Set {{v:names}} to {{s:\"report.csv\"}}, {{s:\"notes.txt\"}} and {{s:\"data.csv\"}}. Make a temporary folder with the files in {{v:names}}. Print {{s:\"csv:\"}} with sorted names from {{fn:glob}} using {{s:\"*.csv\"}}, and {{s:\"all:\"}} with sorted names from {{fn:iterdir}}. Show {{out:csv: ['data.csv', 'report.csv']\\nall: ['data.csv', 'notes.txt', 'report.csv']}}.",
    "expected": "csv: ['data.csv', 'report.csv']\nall: ['data.csv', 'notes.txt', 'report.csv']",
    "hint": "The glob pattern matches only names that end in .csv. iterdir lists every entry.",
    "require": {
      "re": /root\.glob\s*\(\s*"\*\.csv"\s*\)[\s\S]*print\s*\(\s*"all:"[\s\S]*root\.iterdir/,
      "message": "Use glob to select the fixed csv files and compare them with iterdir."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "pick and skip",
    "ref": {
      "title": "pick and skip",
      "text": "A folder often holds files you do not want. Check the suffix and the name before you read.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_docket:\n    root = Path(main_docket)\n    for name in [\"a.csv\", \"b.csv\", \"skip.csv\", \"notes.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    picked = []\n    skipped = []\n    for path in sorted(root.iterdir()):\n        if path.suffix == \".csv\" and not path.name.startswith(\"skip\"):\n            picked.append(path.name)\n        else:\n            skipped.append(path.name)\n    print(\"picked:\", picked)\n    print(\"skipped:\", skipped)",
      "line": "A folder often holds files you do not want"
    },
    "lesson": {
      "lead": "A folder often holds files you do not want. Check the suffix and the name before you read. Put the rest in a skipped list so the report says what it left out.",
      "steps": [
        "Make a temporary folder with good files and files to skip.",
        "Keep csv files whose names do not start with skip.",
        "Print the picked and skipped names."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as my_spool:\n    root = Path(my_spool)\n    for name in [\"keep.csv\", \"keep2.csv\", \"old.csv\", \"readme.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    picked = []\n    skipped = []\n    for path in sorted(root.iterdir()):\n        if path.suffix == \".csv\" and not path.name.startswith(\"old\"):\n            picked.append(path.name)\n        else:\n            skipped.append(path.name)\n    print(\"picked:\", picked)\n    print(\"skipped:\", skipped)",
      "tip": "The skipped list is not waste. It is the record of what the job did not use.",
      "output": "picked: ['keep.csv', 'keep2.csv']\nskipped: ['old.csv', 'readme.txt']\n"
    },
    "task": "Make a temporary folder with {{s:\"apples.csv\"}}, {{s:\"skip_old.csv\"}}, {{s:\"pears.csv\"}} and {{s:\"notes.txt\"}}. Loop over sorted entries from {{fn:iterdir}}. Keep csv files whose names do not start with {{s:\"skip\"}} in {{v:picked}}; put the rest in {{v:skipped}}. Print {{s:\"picked:\"}} and {{v:picked}}, then {{s:\"skipped:\"}} and {{v:skipped}}. Show {{out:picked: ['apples.csv', 'pears.csv']\\nskipped: ['notes.txt', 'skip_old.csv']}}.",
    "expected": "picked: ['apples.csv', 'pears.csv']\nskipped: ['notes.txt', 'skip_old.csv']",
    "hint": "Check the suffix and the name before you keep a file. Record the rest so the report says what it left out.",
    "require": {
      "re": /for\s+path\s+in\s+sorted\s*\(\s*root\.iterdir\s*\(\s*\)\s*\)[\s\S]*\.suffix\s*==\s*"\.csv"[\s\S]*startswith\s*\(\s*"skip"\s*\)[\s\S]*picked\.append[\s\S]*skipped\.append/,
      "message": "Pick fixed csv files by suffix and name, skip the rest and print both lists."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "file picker with your names",
    "intro": "Pick your own file names, then list, pick and skip them in a temporary folder.",
    "task": "In a fresh temporary folder, make at least five files with names of your choice: at least two ending in {{s:\".csv\"}} to keep, at least one other file type, and at least one name that starts with {{s:\"skip\"}}. Set {{v:docket}} to the sorted file names from {{fn:Path.iterdir}} (use {{fn:Path.name}}). Set {{v:picked}} to names in {{v:docket}} that end with {{s:\".csv\"}} and do not start with {{s:\"skip\"}}. Set {{v:skipped}} to names in {{v:docket}} that are not in {{v:picked}}. Print {{s:\"names:\"}}, {{v:docket}}, {{s:\"picked:\"}}, {{v:picked}}, {{s:\"skipped:\"}} and {{v:skipped}}. Pick your own file names.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\([^)]*iterdir)(?=[\s\S]*endswith\s*\(\s*["']\.csv["']\s*\))(?=[\s\S]*startswith\s*\(\s*["']skip["']\s*\))(?=[\s\S]*not\s+in\s+\w+)(?=[\s\S]*print\s*\()/,
      "message": "Make your files, sort the folder names, pick csv names that do not start with skip, and print names, picked and skipped."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "output from input",
    "ref": {
      "title": "output from input",
      "text": "A result needs a clear home. Build the output name from the input stem, then add a new suffix.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_roster:\n    root = Path(main_roster)\n    source = root / \"sales.csv\"\n    source.write_text(\"x\\n1\\n\")\n    output = source.with_name(source.stem + \"_report.txt\")\n    output.write_text(\"rows: 1\\n\")\n    print(\"source:\", source.name)\n    print(\"output:\", output.name)\n    print(\"same folder:\", output.parent == root)",
      "line": "A result needs a clear home"
    },
    "lesson": {
      "lead": "A result needs a clear home. Build the output name from the input stem, then add a new suffix. with_name keeps the output in the same folder as the input.",
      "steps": [
        "Make a temporary folder and one csv file.",
        "Build an output name from the stem and a new ending.",
        "Write the output and print both names."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_journal:\n    root = Path(main_journal)\n    source = root / \"orders.csv\"\n    source.write_text(\"x\\n1\\n\")\n    output = source.with_name(source.stem + \"_summary.txt\")\n    output.write_text(\"rows: 1\\n\")\n    print(\"source:\", source.name)\n    print(\"output:\", output.name)\n    print(\"same folder:\", output.parent == root)",
      "tip": "The stem is orders. The new name is orders_summary.txt. The input file stays where it was.",
      "output": "source: orders.csv\noutput: orders_summary.txt\nsame folder: True\n"
    },
    "task": "Set {{v:source_name}} to {{s:\"sales.csv\"}} and {{v:suffix_text}} to {{s:\"_report.txt\"}}. Make a temporary folder and a file named {{v:source_name}}. Set {{v:output}} with {{fn:with_name}} from the stem of {{v:source}} plus {{v:suffix_text}}. Write {{s:\"rows: 2\"}} to {{v:output}}. Print {{s:\"source:\"}} with the input name, {{s:\"output:\"}} with the new name, and {{s:\"same folder:\"}} with a check that both share the folder. Show {{out:source: sales.csv\\noutput: sales_report.txt\\nsame folder: true}}.",
    "expected": "source: sales.csv\noutput: sales_report.txt\nsame folder: true",
    "hint": "with_name keeps the parent folder and replaces only the last part of the path.",
    "require": {
      "re": /with_name[\s\S]*output\.write_text[\s\S]*output\.parent == root/,
      "message": "Build the fixed output name from the input stem, write it and print both names."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "read every file",
    "ref": {
      "title": "read every file",
      "text": "Read each file in a fixed order and extend one list with its lines. The list then holds the whole folder in a known order.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_carton:\n    root = Path(main_carton)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    lines = []\n    for path in sorted(root.glob(\"*.txt\")):\n        lines.extend(path.read_text().splitlines())\n    print(\"files:\", sorted(main_trunk.name for main_trunk in root.glob(\"*.txt\")))\n    print(\"lines:\", lines)\n    print(\"count:\", len(lines))",
      "line": "Read each file in a fixed order and extend one list with its lines"
    },
    "lesson": {
      "lead": "Read each file in a fixed order and extend one list with its lines. The list then holds the whole folder in a known order. splitlines drops the newline at the end of each line.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Read each file in sorted order and add its lines to one list.",
        "Print the file names, the lines and the count."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_album:\n    root = Path(main_album)\n    (root / \"a.txt\").write_text(\"crimson\\nindigo\\n\")\n    (root / \"b.txt\").write_text(\"green\\n\")\n    lines = []\n    for path in sorted(root.glob(\"*.txt\")):\n        lines.extend(path.read_text().splitlines())\n    print(\"files:\", sorted(main_parcel.name for main_parcel in root.glob(\"*.txt\")))\n    print(\"lines:\", lines)\n    print(\"count:\", len(lines))",
      "tip": "extend adds every line from one file. append would add the whole list as one item.",
      "output": "files: ['a.txt', 'b.txt']\nlines: ['crimson', 'indigo', 'green']\ncount: 3\n"
    },
    "task": "Make {{s:\"one.txt\"}} with two lines and {{s:\"two.txt\"}} with one line. Loop over sorted text files from {{fn:glob}}, extend {{v:lines}} with each file's lines from {{fn:splitlines}}, then print {{s:\"files:\"}} with the sorted names, {{s:\"lines:\"}} with {{v:lines}}, and {{s:\"count:\"}} with {{fn:len}} of {{v:lines}}. Show {{out:files: ['one.txt', 'two.txt']\\nlines: ['cat', 'dog', 'fox']\\ncount: 3}}.",
    "expected": "files: ['one.txt', 'two.txt']\nlines: ['cat', 'dog', 'fox']\ncount: 3",
    "hint": "extend adds every line from one file. The sorted glob fixes the file order.",
    "require": {
      "re": /for\s+path\s+in\s+sorted\s*\(\s*root\.glob\s*\(\s*"\*\.txt"\s*\)\s*\)[\s\S]*lines\.extend\s*\(\s*path\.read_text\s*\(\s*\)\.splitlines\s*\(\s*\)\s*\)[\s\S]*len\s*\(\s*lines\s*\)/,
      "message": "Read the fixed text files in sorted order, collect every line and print the files, lines and count."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "count total lines",
    "ref": {
      "title": "count total lines",
      "text": "A folder count starts at zero. For each file, add the number of lines to the total.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_shelf:\n    root = Path(main_shelf)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    total = 0\n    for path in sorted(root.glob(\"*.txt\")):\n        total += len(path.read_text().splitlines())\n    print(\"files:\", len(list(root.glob(\"*.txt\"))))\n    print(\"total lines:\", total)",
      "line": "A folder count starts at zero"
    },
    "lesson": {
      "lead": "A folder count starts at zero. For each file, add the number of lines to the total. The loop does one small addition per file, so the total is easy to check.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Add the line count of each file to a running total.",
        "Print the file count and the total lines."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_cabinet:\n    root = Path(main_cabinet)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\nthree\\n\")\n    (root / \"b.txt\").write_text(\"four\\nfive\\n\")\n    total = 0\n    for path in sorted(root.glob(\"*.txt\")):\n        total += len(path.read_text().splitlines())\n    print(\"files:\", len(list(root.glob(\"*.txt\"))))\n    print(\"total lines:\", total)",
      "tip": "The total starts at zero. Each file adds its own count; no file is counted twice.",
      "output": "files: 2\ntotal lines: 5\n"
    },
    "task": "Make {{s:\"a.txt\"}} with two lines and {{s:\"b.txt\"}} with four lines. Set {{v:ledger}} to zero, add the line count of each sorted text file, then print {{s:\"files:\"}} with the number of text files and {{s:\"total lines:\"}} with {{v:ledger}}. Show {{out:files: 2\\ntotal lines: 6}}.",
    "expected": "files: 2\ntotal lines: 6",
    "hint": "Start the total at zero. Each file adds its own line count once.",
    "require": {
      "re": /ledger\s*=\s*0[\s\S]*ledger\s*\+=\s*len\s*\([\s\S]*splitlines[\s\S]*len\s*\(\s*list\s*\(\s*root\.glob/,
      "message": "Add the fixed line counts across files and print the file count and ledger lines."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "file with most rows",
    "ref": {
      "title": "file with most rows",
      "text": "A dict can hold the row count for each file. get finds the name with the largest count.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_folder:\n    root = Path(raw_folder)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    counts = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        counts[path.name] = len(path.read_text().splitlines())\n    raw_ledger = max(counts, key=counts.get)\n    print(\"counts:\", counts)\n    print(\"most:\", raw_ledger, counts[raw_ledger])",
      "line": "A dict can hold the row count for each file"
    },
    "lesson": {
      "lead": "A dict can hold the row count for each file. max with key=counts.get finds the name with the largest count. The dict keeps the names, so the report can show the winner.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Store each file name and its row count in a dict.",
        "Find the name with the largest count and print it."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_tray:\n    root = Path(main_tray)\n    (root / \"a.txt\").write_text(\"one\\n\")\n    (root / \"b.txt\").write_text(\"two\\nthree\\nfour\\n\")\n    (root / \"c.txt\").write_text(\"five\\nsix\\n\")\n    counts = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        counts[path.name] = len(path.read_text().splitlines())\n    main_reel = max(counts, key=counts.get)\n    print(\"counts:\", counts)\n    print(\"most:\", main_reel, counts[main_reel])",
      "tip": "max returns a key, not a value. key=counts.get tells it to compare the row counts.",
      "output": "counts: {'a.txt': 1, 'b.txt': 3, 'c.txt': 2}\nmost: b.txt 3\n"
    },
    "task": "Make {{s:\"x.txt\"}} with two lines, {{s:\"y.txt\"}} with five lines and {{s:\"z.txt\"}} with three lines. Build {{v:folio}} from each sorted text file name and its line count. Set {{v:notebook}} with {{fn:max}} using {{s:\"key=counts.get\"}}. Print {{s:\"counts:\"}}, {{v:folio}}, and {{s:\"most:\"}} with {{v:notebook}} and {{v:folio}} at {{v:notebook}}. Show {{out:counts: {'x.txt': 2, 'y.txt': 5, 'z.txt': 3}\\nmost: y.txt 5}}.",
    "expected": "counts: {'x.txt': 2, 'y.txt': 5, 'z.txt': 3}\nmost: y.txt 5",
    "hint": "max returns a key, not a value. key=folio.get tells it to compare the line folio.",
    "require": {
      "re": /folio\[path\.name\]\s*=\s*len\s*\(\s*path\.read_text\s*\(\s*\)\.splitlines\s*\(\s*\)\s*\)[\s\S]*max\s*\(\s*folio\s*,\s*key\s*=\s*folio\.get\s*\)[\s\S]*folio\[notebook\]/,
      "message": "Count lines per fixed file, find the file with the most lines and print the counts and winner."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "summary in fixed order",
    "ref": {
      "title": "summary in fixed order",
      "text": "A dict keeps the keys in insertion order, but a report should not depend on that. Loop over sorted(counts) and print each name with its count.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_register:\n    root = Path(raw_register)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    counts = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        counts[path.name] = len(path.read_text().splitlines())\n    for name in sorted(counts):\n        print(name, counts[name])",
      "line": "A dict keeps the keys in insertion order, but a report should not depend on that"
    },
    "lesson": {
      "lead": "A dict keeps the keys in insertion order, but a report should not depend on that. Loop over sorted(counts) and print each name with its count. The output is then the same every run.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Build a dict of file names and row counts.",
        "Print the dict in sorted key order."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_folio:\n    root = Path(raw_folio)\n    (root / \"c.txt\").write_text(\"one\\n\")\n    (root / \"a.txt\").write_text(\"two\\nthree\\nfour\\n\")\n    (root / \"b.txt\").write_text(\"five\\nsix\\n\")\n    counts = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        counts[path.name] = len(path.read_text().splitlines())\n    for name in sorted(counts):\n        print(name, counts[name])",
      "tip": "The dict is a useful summary. The sorted loop is what makes the printed report stable.",
      "output": "a.txt 3\nb.txt 2\nc.txt 1\n"
    },
    "task": "Make {{s:\"p.txt\"}} with three lines, {{s:\"q.txt\"}} with one line and {{s:\"r.txt\"}} with two lines. Build {{v:journal}} from each sorted text file name and its line count. Print each name and count by looping over {{fn:sorted}} of {{v:journal}}. Show {{out:p.txt 3\\nq.txt 1\\nr.txt 2}}.",
    "expected": "p.txt 3\nq.txt 1\nr.txt 2",
    "hint": "Sort the keys when you print. Do not depend on the order the files were read.",
    "require": {
      "re": /journal\s*=\s*\{\}[\s\S]*journal\[path\.name\]\s*=\s*len[\s\S]*for\s+name\s+in\s+sorted\s*\(\s*journal\s*\)[\s\S]*print\s*\(\s*name\s*,\s*journal\[name\]\s*\)/,
      "message": "Build the fixed line-count dict and print each name and count in sorted key order."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "largest and smallest file count",
    "intro": "Pick your own text files and line counts, then total them and name the biggest and smallest.",
    "task": "In a fresh temporary folder, make your own three {{s:\".txt\"}} files with different line counts (each at least one line). Build {{v:counts}} mapping each sorted text file name to its line count. Print {{s:\"counts:\"}} with {{v:counts}}, {{s:\"total:\"}} with the sum of the values, {{s:\"most:\"}} with {{fn:max}} using {{s:\"key=counts.get\"}} and its count, and {{s:\"least:\"}} with {{fn:min}} using {{s:\"key=counts.get\"}} and its count. Pick your own file names and line counts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*counts\s*\[\s*\w+\.name\s*\]\s*=\s*len)(?=[\s\S]*sum\s*\(\s*counts\.values\s*\(\s*\)\s*\))(?=[\s\S]*max\s*\(\s*counts\s*,\s*key\s*=\s*counts\.get\s*\))(?=[\s\S]*min\s*\(\s*counts\s*,\s*key\s*=\s*counts\.get\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Count lines for each sorted text file into counts, sum counts.values(), and name max and min by counts.get with their counts."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "write one report",
    "ref": {
      "title": "write one report",
      "text": "A report is a list of lines joined with newlines. Start with a plain header, add one line per result, then write the text once.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_envelope:\n    root = Path(raw_envelope)\n    lines = [\"file,rows\", \"a.txt,2\", \"b.txt,1\"]\n    report = root / \"report.txt\"\n    report.write_text(\"\\n\".join(lines) + \"\\n\")\n    print(\"report:\", report.name)\n    print(\"text:\")\n    print(report.read_text().strip())",
      "line": "A report is a list of lines joined with newlines"
    },
    "lesson": {
      "lead": "A report is a list of lines joined with newlines. Start with a plain header, add one line per result, then write the text once. The header tells the reader what each column means.",
      "steps": [
        "Build a list with a header and two result lines.",
        "Join the lines and write one report file.",
        "Print the report name and its text."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_archive:\n    root = Path(raw_archive)\n    lines = [\"name,lines\", \"a.txt,3\", \"b.txt,2\"]\n    report = root / \"report.txt\"\n    report.write_text(\"\\n\".join(lines) + \"\\n\")\n    print(\"report:\", report.name)\n    print(\"text:\")\n    print(report.read_text().strip())",
      "tip": "The final newline is a habit. It keeps the last line separate when another tool reads the file.",
      "output": "report: report.txt\ntext:\nname,lines\na.txt,3\nb.txt,2\n"
    },
    "task": "Set {{v:logbook}} to a list with {{s:\"file,rows\"}}, {{s:\"x.txt,2\"}} and {{s:\"y.txt,5\"}}. In a temporary folder, write those logbook joined by newlines plus a final newline to {{s:\"summary.txt\"}}. Print {{s:\"report:\"}} and the report name, then {{s:\"text:\"}} and the stripped report text. Show {{out:report: summary.txt\\ntext:\\nfile,rows\\nx.txt,2\\ny.txt,5}}.",
    "expected": "report: summary.txt\ntext:\nfile,rows\nx.txt,2\ny.txt,5",
    "hint": "Write the report once at the end. Join the lines with newlines and add a final newline.",
    "require": {
      "re": /logbook\s*=\s*\[\s*"file,rows"[\s\S]*report\.write_text\s*\(\s*"\\n"\.join\s*\(\s*logbook\s*\)\s*\+\s*"\\n"\s*\)[\s\S]*report\.read_text\s*\(\s*\)\.strip/,
      "message": "Write the fixed header and result logbook to one report file, then print its name and text."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "make a folder",
    "ref": {
      "title": "make a folder",
      "text": "A write needs a folder that exists. mkdir with exist_ok=True creates it once and does nothing on later runs.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_trunk:\n    root = Path(raw_trunk)\n    out = root / \"out\"\n    out.mkdir(exist_ok=True)\n    out.mkdir(exist_ok=True)\n    (out / \"summary.txt\").write_text(\"rows: 1\\n\")\n    print(\"folder:\", out.name)\n    print(\"exists:\", out.is_dir())\n    print(\"files:\", sorted(raw_drawer.name for raw_drawer in out.iterdir()))",
      "line": "A write needs a folder that exists"
    },
    "lesson": {
      "lead": "A write needs a folder that exists. mkdir with exist_ok=True creates it once and does nothing on later runs. That makes the job safe to repeat.",
      "steps": [
        "Choose a folder inside the temporary folder.",
        "Call mkdir twice with exist_ok=True.",
        "Write one file and print the folder, its state and its files."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_carton:\n    root = Path(raw_carton)\n    out = root / \"reports\"\n    out.mkdir(exist_ok=True)\n    out.mkdir(exist_ok=True)\n    (out / \"summary.txt\").write_text(\"done\\n\")\n    print(\"folder:\", out.name)\n    print(\"exists:\", out.is_dir())\n    print(\"files:\", sorted(raw_chest.name for raw_chest in out.iterdir()))",
      "tip": "Without exist_ok=True, the second mkdir raises FileExistsError. The flag turns that error into a safe no-op.",
      "output": "folder: reports\nexists: True\nfiles: ['summary.txt']\n"
    },
    "task": "Set {{v:folder_name}} to {{s:\"results\"}} and {{v:status_text}} to {{s:\"ready\"}}. In a temporary folder, make an output folder named {{v:folder_name}} with {{fn:mkdir}} and {{s:\"exist_ok=True\"}} twice. Write {{v:status_text}} to {{s:\"status.txt\"}} inside it. Print {{s:\"folder:\"}} with the folder name, {{s:\"exists:\"}} with a folder check, and {{s:\"files:\"}} with sorted names in that folder. Show {{out:folder: results\\nexists: true\\nfiles: ['status.txt']}}.",
    "expected": "folder: results\nexists: true\nfiles: ['status.txt']",
    "hint": "Calling mkdir twice with exist_ok=True is safe. The second call does nothing.",
    "require": {
      "re": /mkdir\s*\(\s*exist_ok=True\s*\)[\s\S]*mkdir[\s\S]*is_dir/,
      "message": "Create the fixed folder twice with exist_ok=True, write a file and print the folder state."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "manifest with rows",
    "ref": {
      "title": "manifest with rows",
      "text": "A manifest lists each file and a stable fact about it. Row count is a good fact: it is small, readable and repeatable.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_spool:\n    root = Path(raw_spool)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    manifest = []\n    for path in sorted(root.glob(\"*.txt\")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f\"{path.name}:{rows}\")\n    print(\"manifest:\", manifest)\n    print(\"joined:\", \"|\".join(manifest))",
      "line": "A manifest lists each file and a stable fact about it"
    },
    "lesson": {
      "lead": "A manifest lists each file and a stable fact about it. Row count is a good fact: it is small, readable and repeatable. Sort the names before you build the lines.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Build one manifest line per file with its row count.",
        "Print the list and the joined signature."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_shelf:\n    root = Path(raw_shelf)\n    (root / \"a.txt\").write_text(\"one\\n\")\n    (root / \"b.txt\").write_text(\"two\\nthree\\nfour\\n\")\n    (root / \"c.txt\").write_text(\"five\\nsix\\n\")\n    manifest = []\n    for path in sorted(root.glob(\"*.txt\")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f\"{path.name}:{rows}\")\n    print(\"manifest:\", manifest)\n    print(\"joined:\", \"|\".join(manifest))",
      "tip": "The joined line is a simple signature. It changes when a name or a row count changes, and it needs no hash.",
      "output": "manifest: ['a.txt:1', 'b.txt:3', 'c.txt:2']\njoined: a.txt:1|b.txt:3|c.txt:2\n"
    },
    "task": "Make {{s:\"first.txt\"}} with two lines, {{s:\"second.txt\"}} with one line and {{s:\"third.txt\"}} with three lines. Build {{v:manifest}} with a line for each sorted text file in the form name, colon, line count. Print {{s:\"manifest:\"}}, {{v:manifest}}, and {{s:\"joined:\"}} with the lines joined by {{s:\"|\"}}. Show {{out:manifest: ['first.txt:2', 'second.txt:1', 'third.txt:3']\\njoined: first.txt:2|second.txt:1|third.txt:3}}.",
    "expected": "manifest: ['first.txt:2', 'second.txt:1', 'third.txt:3']\njoined: first.txt:2|second.txt:1|third.txt:3",
    "hint": "Build the lines in sorted file order, then join the list with the bar character.",
    "require": {
      "re": /manifest\s*=\s*\[\][\s\S]*rows\s*=\s*len[\s\S]*manifest\.append\s*\(\s*f"\s*\{path\.name\}:\{rows\}"\s*\)[\s\S]*"\|"\.join\s*\(\s*manifest\s*\)/,
      "message": "Build the fixed manifest of file names and line counts, then print the list and joined signature."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "copy before change",
    "ref": {
      "title": "copy before change",
      "text": "A change can go wrong. Copy the file first, then edit the copy or the original.",
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_folio:\n    root = Path(next_folio)\n    source = root / \"a.txt\"\n    source.write_text(\"one\\ntwo\\n\")\n    backup = root / \"a.backup.txt\"\n    shutil.copy(source, backup)\n    source.write_text(\"changed\\n\")\n    print(\"source:\", source.read_text().strip())\n    print(\"backup:\", backup.read_text().strip())\n    print(\"backup exists:\", backup.exists())",
      "line": "A change can go wrong"
    },
    "lesson": {
      "lead": "A change can go wrong. Copy the file first, then edit the copy or the original. The backup keeps the old text, so you can compare or restore it.",
      "steps": [
        "Make a temporary folder and one text file.",
        "Copy the file to a backup name.",
        "Change the source and print both texts."
      ],
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_docket:\n    root = Path(next_docket)\n    source = root / \"a.txt\"\n    source.write_text(\"scarlet\\nteal\\n\")\n    backup = root / \"a.backup.txt\"\n    shutil.copy(source, backup)\n    source.write_text(\"green\\n\")\n    print(\"source:\", source.read_text().strip())\n    print(\"backup:\", backup.read_text().strip())\n    print(\"backup exists:\", backup.exists())",
      "tip": "shutil.copy copies the file contents. The backup is a separate file with its own name.",
      "output": "source: green\nbackup: scarlet\nteal\nbackup exists: True\n"
    },
    "task": "Set {{v:old_text}} to {{s:\"old draft\"}} and {{v:new_text}} to {{s:\"new draft\"}}. Make {{s:\"draft.txt\"}} with the text {{v:old_text}}. Copy it to {{s:\"draft.bak.txt\"}} with {{fn:shutil.copy}}, then change {{v:source}} to {{v:new_text}}. Print {{s:\"source:\"}} with the stripped source text, {{s:\"backup:\"}} with the stripped backup text, and {{s:\"backup exists:\"}} with a check that the backup is there. Show {{out:source: new draft\\nbackup: old draft\\nbackup exists: true}}.",
    "expected": "source: new draft\nbackup: old draft\nbackup exists: true",
    "hint": "Copy before the change. A backup made after the edit would hold the new text.",
    "require": {
      "re": /shutil\.copy[\s\S]*write_text[\s\S]*backup\.read_text[\s\S]*backup\.exists/,
      "message": "Copy the fixed file to a backup, change the source and print both texts."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "move with shutil",
    "ref": {
      "title": "move with shutil",
      "text": "move takes a file from one path and puts it at another. The old path no longer exists.",
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_dossier:\n    root = Path(next_dossier)\n    source = root / \"a.txt\"\n    source.write_text(\"one\\n\")\n    out = root / \"out\"\n    out.mkdir()\n    target = out / \"a.txt\"\n    shutil.move(str(source), str(target))\n    print(\"source exists:\", source.exists())\n    print(\"target:\", target.name)\n    print(\"out files:\", sorted(next_album.name for next_album in out.iterdir()))",
      "line": "Move takes a file from one path and puts it at another"
    },
    "lesson": {
      "lead": "shutil.move takes a file from one path and puts it at another. The old path no longer exists. Use it when the file should leave its first home, not when you need a copy.",
      "steps": [
        "Make a temporary folder, one file and one output folder.",
        "Move the file into the output folder.",
        "Print the old path state, the target name and the output files."
      ],
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_journal:\n    root = Path(next_journal)\n    source = root / \"b.txt\"\n    source.write_text(\"one\\n\")\n    out = root / \"archive\"\n    out.mkdir()\n    target = out / \"b.txt\"\n    shutil.move(str(source), str(target))\n    print(\"source exists:\", source.exists())\n    print(\"target:\", target.name)\n    print(\"out files:\", sorted(next_roster.name for next_roster in out.iterdir()))",
      "tip": "move changes the location. copy leaves the first file in place and makes a second one.",
      "output": "source exists: False\ntarget: b.txt\nout files: ['b.txt']\n"
    },
    "task": "Set {{v:file_name}} to {{s:\"note.txt\"}} and {{v:folder_name}} to {{s:\"moved\"}}. Make {{v:file_name}} in a temporary folder and a folder named {{v:folder_name}}. Move the file into that folder with {{fn:shutil.move}}. Print {{s:\"source exists:\"}} with a check on the old path, {{s:\"target:\"}} with the moved file name, and {{s:\"out files:\"}} with sorted names in the folder. Show {{out:source exists: false\\ntarget: note.txt\\nout files: ['note.txt']}}.",
    "expected": "source exists: false\ntarget: note.txt\nout files: ['note.txt']",
    "hint": "The destination folder must exist before the move. After the move the old path is gone.",
    "require": {
      "re": /shutil\.move\s*\(\s*str\s*\(\s*source\s*\)\s*,\s*str\s*\(\s*target\s*\)\s*\)[\s\S]*source\.exists\s*\(\s*\)[\s\S]*target\.name[\s\S]*out\.iterdir/,
      "message": "Move the fixed file into a folder with shutil.move and print the old and new states."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "copy your own files with a manifest",
    "intro": "Pick your own text files, copy them into a backup folder and print a line-count manifest.",
    "task": "In a fresh temporary folder, make your own two or more {{s:\".txt\"}} files with different line counts. Make a folder named {{s:\"backup\"}} and copy each sorted text file into it with {{fn:shutil.copy}}. Build {{v:manifest}} with a name and line count for each copied file in sorted order, like {{s:\"name.txt:3\"}}, and set {{v:register}} to the sum of those line counts. Print {{s:\"originals:\"}} with the sorted text file names in the root folder, {{s:\"copies:\"}} with the sorted names in the backup folder, {{s:\"manifest:\"}}, {{v:manifest}}, and {{s:\"total:\"}}, {{v:register}}. Pick your own file names and line counts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*shutil\.copy\s*\()(?=[\s\S]*manifest\.append\s*\()(?=[\s\S]*register\s*\+=)(?=[\s\S]*print\s*\()/,
      "message": "Make your text files, copy each into backup with shutil.copy, append name:count to manifest, add counts to register and print all three lists."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "catch one broken file",
    "ref": {
      "title": "catch one broken file",
      "text": "One broken file should not stop the whole job. Catch the error for that file, record its name and continue with the rest.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_packet:\n    root = Path(next_packet)\n    (root / \"good.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"bad.txt\").write_bytes(b\"\\xff\")\n    counts = {}\n    errors = []\n    for path in sorted(root.glob(\"*.txt\")):\n        try:\n            counts[path.name] = len(path.read_text().splitlines())\n        except UnicodeDecodeError:\n            errors.append(path.name)\n    print(\"counts:\", counts)\n    print(\"errors:\", errors)\n    print(\"kept going:\", len(counts) == 1)",
      "line": "One broken file should not stop the whole job"
    },
    "lesson": {
      "lead": "One broken file should not stop the whole job. Catch the error for that file, record its name and continue with the rest. The report then says what was skipped and why.",
      "steps": [
        "Make a good text file and one file with invalid bytes.",
        "Try to read each file and catch UnicodeDecodeError.",
        "Print the good counts, the error names and the fact that the loop continued."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_atlas:\n    root = Path(next_atlas)\n    (root / \"good.txt\").write_text(\"one\\n\")\n    (root / \"bad.txt\").write_bytes(b\"\\xff\")\n    counts = {}\n    errors = []\n    for path in sorted(root.glob(\"*.txt\")):\n        try:\n            counts[path.name] = len(path.read_text().splitlines())\n        except UnicodeDecodeError:\n            errors.append(path.name)\n    print(\"counts:\", counts)\n    print(\"errors:\", errors)\n    print(\"kept going:\", len(counts) == 1)",
      "tip": "The try block covers one file, not the whole loop. The next file still gets its turn.",
      "output": "counts: {'good.txt': 1}\nerrors: ['bad.txt']\nkept going: True\n"
    },
    "task": "Set {{v:good_name}} to {{s:\"clean.txt\"}} and {{v:bad_name}} to {{s:\"broken.txt\"}}. Make {{v:good_name}} with two lines and {{v:bad_name}} with one invalid byte using {{fn:write_bytes}}. Loop over sorted text files: try to store the line count in {{v:folder}}; catch {{fn:UnicodeDecodeError}} and add the file name to {{v:errors}}. Print {{s:\"counts:\"}}, {{v:folder}}, {{s:\"errors:\"}}, {{v:errors}}, and {{s:\"kept going:\"}} with a check that one file was counted. Show {{out:counts: {'clean.txt': 2}\\nerrors: ['broken.txt']\\nkept going: true}}.",
    "expected": "counts: {'clean.txt': 2}\nerrors: ['broken.txt']\nkept going: true",
    "hint": "Put the try inside the loop so the next file still gets a turn. Catch only the decode error.",
    "require": {
      "re": /try\s*:[\s\S]*except\s+UnicodeDecodeError\s*:[\s\S]*errors\.append\s*\(\s*path\.name\s*\)[\s\S]*len\s*\(\s*folder\s*\)\s*==\s*1/,
      "message": "Catch the fixed broken file, record it and keep counting the good file."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "batch rename rule",
    "ref": {
      "title": "batch rename rule",
      "text": "A batch rename needs a rule. A prefix and a zero-padded number give every file a clear new name.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_shelf:\n    root = Path(next_shelf)\n    for name in [\"a.txt\", \"b.txt\", \"c.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    new_names = []\n    for index, path in enumerate(sorted(root.glob(\"*.txt\")), 1):\n        new_names.append(f\"part_{index:03d}{path.suffix}\")\n    print(\"old:\", sorted(p.name for p in root.glob(\"*.txt\")))\n    print(\"new:\", new_names)",
      "line": "A batch rename needs a rule"
    },
    "lesson": {
      "lead": "A batch rename needs a rule. A prefix and a zero-padded number give every file a clear new name. Build the names first, then rename in a second loop.",
      "steps": [
        "Make a temporary folder with three text files.",
        "Build a new name for each file with a prefix and a three-digit number.",
        "Print the old names and the planned new names."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_chest:\n    root = Path(next_chest)\n    for name in [\"z.txt\", \"m.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    new_names = []\n    for index, path in enumerate(sorted(root.glob(\"*.txt\")), 1):\n        new_names.append(f\"part_{index:03d}{path.suffix}\")\n    print(\"old:\", sorted(p.name for p in root.glob(\"*.txt\")))\n    print(\"new:\", new_names)",
      "tip": "The :03d format pads the number to three digits. part_001 sorts before part_010.",
      "output": "old: ['m.txt', 'z.txt']\nnew: ['part_001.txt', 'part_002.txt']\n"
    },
    "task": "Set {{v:names}} to {{s:\"q.txt\"}} and {{s:\"p.txt\"}}. Make the files in {{v:names}} in a temporary folder. For each sorted text file, use {{fn:enumerate}} starting at {{n:1}} to build a new name with {{s:\"doc_\"}}, a three-digit number and the same suffix. Print {{s:\"old:\"}} with the sorted names and {{s:\"new:\"}} with the planned names. Show {{out:old: ['p.txt', 'q.txt']\\nnew: ['doc_001.txt', 'doc_002.txt']}}.",
    "expected": "old: ['p.txt', 'q.txt']\nnew: ['doc_001.txt', 'doc_002.txt']",
    "hint": "enumerate with a start value of 1 numbers the files in sorted order. Keep the suffix so the type stays clear.",
    "require": {
      "re": /enumerate\s*\(\s*sorted\s*\(\s*root\.glob\s*\(\s*"\*\.txt"\s*\)\s*\)\s*,\s*1\s*\)[\s\S]*doc_[\s\S]*03d[\s\S]*path\.suffix/,
      "message": "Build zero-padded new names for the fixed files and print the old and planned names."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "check names first",
    "ref": {
      "title": "check names first",
      "text": "Before a rename, check the plan. The new list should have the same length as the old list and no duplicate names.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as top_notebook:\n    root = Path(top_notebook)\n    for name in [\"a.txt\", \"b.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    old = sorted(top_register.name for top_register in root.glob(\"*.txt\"))\n    new = [f\"part_{top_dossier:03d}.txt\" for top_dossier in range(1, len(old) + 1)]\n    print(\"old:\", old)\n    print(\"new:\", new)\n    print(\"same count:\", len(old) == len(new))\n    print(\"unique:\", len(set(new)) == len(new))",
      "line": "Before a rename, check the plan"
    },
    "lesson": {
      "lead": "Before a rename, check the plan. The new list should have the same length as the old list and no duplicate names. A quick check prevents a collision that would overwrite a file.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Build the old and new name lists.",
        "Check the counts and the uniqueness of the new names."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as next_spool:\n    root = Path(next_spool)\n    for name in [\"z.txt\", \"m.txt\", \"a.txt\"]:\n        (root / name).write_text(\"x\\n\")\n    old = sorted(top_docket.name for top_docket in root.glob(\"*.txt\"))\n    new = [f\"part_{top_folio:03d}.txt\" for top_folio in range(1, len(old) + 1)]\n    print(\"old:\", old)\n    print(\"new:\", new)\n    print(\"same count:\", len(old) == len(new))\n    print(\"unique:\", len(set(new)) == len(new))",
      "tip": "A set drops duplicates. If the set is shorter than the list, two files would get the same new name.",
      "output": "old: ['a.txt', 'm.txt', 'z.txt']\nnew: ['part_001.txt', 'part_002.txt', 'part_003.txt']\nsame count: True\nunique: True\n"
    },
    "task": "Make {{s:\"x.txt\"}} and {{s:\"y.txt\"}} in a temporary folder. Set {{v:old}} to the sorted text file names and {{v:new}} to names built as {{s:\"doc_\"}} plus a three-digit number plus {{s:\".txt\"}} for each old name. Print {{s:\"old:\"}}, {{v:old}}, {{s:\"new:\"}}, {{v:new}}, {{s:\"same count:\"}} with a check that both lists have the same length, and {{s:\"unique:\"}} with a check using {{fn:set}} that no new name repeats. Show {{out:old: ['x.txt', 'y.txt']\\nnew: ['doc_001.txt', 'doc_002.txt']\\nsame count: true\\nunique: true}}.",
    "expected": "old: ['x.txt', 'y.txt']\nnew: ['doc_001.txt', 'doc_002.txt']\nsame count: true\nunique: true",
    "hint": "Compare the lengths first. A set drops duplicates, so equal sizes mean every new name is unique.",
    "require": {
      "re": /old\s*=\s*sorted[\s\S]*new\s*=\s*\[[\s\S]*range\s*\(\s*1\s*,\s*len\s*\(\s*old\s*\)\s*\+\s*1\s*\)[\s\S]*len\s*\(\s*old\s*\)\s*==\s*len\s*\(\s*new\s*\)[\s\S]*len\s*\(\s*set\s*\(\s*new\s*\)\s*\)\s*==\s*len\s*\(\s*new\s*\)/,
      "message": "Build the fixed old and new name lists, then check the count and uniqueness before renaming."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "same job twice",
    "ref": {
      "title": "same job twice",
      "text": "A good job gives the same answer when you run it again. Build the summary from sorted names and compare two runs.",
      "code": "import tempfile\nfrom pathlib import Path\ndef summary(root):\n    top_envelope = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        top_envelope[path.name] = len(path.read_text().splitlines())\n    return top_envelope\nwith tempfile.TemporaryDirectory() as top_parcel:\n    root = Path(top_parcel)\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"b.txt\").write_text(\"three\\n\")\n    first = summary(root)\n    second = summary(root)\n    print(\"first:\", first)\n    print(\"second:\", second)\n    print(\"same:\", first == second)",
      "line": "A good job gives the same answer when you run it again"
    },
    "lesson": {
      "lead": "A good job gives the same answer when you run it again. Build the summary from sorted names and compare two runs. If the dicts match, the job is repeatable.",
      "steps": [
        "Define a summary function that reads files in sorted order.",
        "Make a temporary folder with two text files.",
        "Run the function twice and compare the results."
      ],
      "code": "import tempfile\nfrom pathlib import Path\ndef summary(root):\n    top_archive = {}\n    for path in sorted(root.glob(\"*.txt\")):\n        top_archive[path.name] = len(path.read_text().splitlines())\n    return top_archive\nwith tempfile.TemporaryDirectory() as top_album:\n    root = Path(top_album)\n    (root / \"a.txt\").write_text(\"one\\n\")\n    (root / \"b.txt\").write_text(\"two\\nthree\\nfour\\n\")\n    first = summary(root)\n    second = summary(root)\n    print(\"first:\", first)\n    print(\"second:\", second)\n    print(\"same:\", first == second)",
      "tip": "The function has no hidden state. The same folder gives the same dict on every call.",
      "output": "first: {'a.txt': 1, 'b.txt': 3}\nsecond: {'a.txt': 1, 'b.txt': 3}\nsame: True\n"
    },
    "task": "Define {{fn:summary}} that takes {{v:root}} and returns a dict of each sorted text file name and its line count. Make {{s:\"m.txt\"}} with two lines and {{s:\"n.txt\"}} with four lines. Set {{v:roster}} and {{v:dossier}} to two calls of {{fn:summary}} on the folder. Print {{s:\"first:\"}}, {{v:roster}}, {{s:\"second:\"}}, {{v:dossier}}, and {{s:\"same:\"}} with the check {{v:roster}} == {{v:dossier}}. Show {{out:first: {'m.txt': 2, 'n.txt': 4}\\nsecond: {'m.txt': 2, 'n.txt': 4}\\nsame: true}}.",
    "expected": "first: {'m.txt': 2, 'n.txt': 4}\nsecond: {'m.txt': 2, 'n.txt': 4}\nsame: true",
    "hint": "The function has no hidden state. The same folder gives the same dict on every call.",
    "require": {
      "re": /def\s+summary\s*\(\s*root\s*\)\s*:[\s\S]*for\s+path\s+in\s+sorted\s*\(\s*root\.glob\s*\(\s*"\*\.txt"\s*\)\s*\)[\s\S]*roster\s*=\s*summary\s*\(\s*root\s*\)[\s\S]*dossier\s*=\s*summary\s*\(\s*root\s*\)[\s\S]*roster\s*==\s*dossier/,
      "message": "Run the fixed summary twice and compare the results for repeatability."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "no clock or raw dump",
    "ref": {
      "title": "no clock or raw dump",
      "text": "A report with a date or an unsorted dict is hard to compare. Leave out the clock and print sorted keys.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as top_shelf:\n    root = Path(top_shelf)\n    for name in [\"b.txt\", \"a.txt\"]:\n        (root / name).write_text(\"one\\n\")\n    counts = {path.name: len(path.read_text().splitlines()) for path in sorted(root.glob(\"*.txt\"))}\n    print(\"dict:\", counts)\n    print(\"sorted keys:\", sorted(counts))\n    print(\"stable lines:\", [f\"{name}:{counts[name]}\" for name in sorted(counts)])",
      "line": "A report with a date or an unsorted dict is hard to compare"
    },
    "lesson": {
      "lead": "A report with a date or an unsorted dict is hard to compare. Leave out the clock and print sorted keys. The same input then gives the same text.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Build a dict of names and counts.",
        "Print the dict, the sorted keys and stable report lines."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as top_carton:\n    root = Path(top_carton)\n    (root / \"c.txt\").write_text(\"one\\ntwo\\n\")\n    (root / \"a.txt\").write_text(\"three\\n\")\n    (root / \"b.txt\").write_text(\"four\\nfive\\nsix\\n\")\n    counts = {path.name: len(path.read_text().splitlines()) for path in sorted(root.glob(\"*.txt\"))}\n    print(\"dict:\", counts)\n    print(\"sorted keys:\", sorted(counts))\n    print(\"stable lines:\", [f\"{name}:{counts[name]}\" for name in sorted(counts)])",
      "tip": "The dict is fine for the program. The sorted lines are what another person or test can compare.",
      "output": "dict: {'a.txt': 1, 'b.txt': 3, 'c.txt': 2}\nsorted keys: ['a.txt', 'b.txt', 'c.txt']\nstable lines: ['a.txt:1', 'b.txt:3', 'c.txt:2']\n"
    },
    "task": "Write one or two short sentences that explain why a repeatable folder report prints keys in {{s:\"sorted\"}} order and leaves out the clock. Print the sentences.",
    "expected": "",
    "hint": "A fixed order lets two runs compare equal. A date makes the same job print different text each day.",
    "require": {
      "re": /print\s*\([\s\S]*sort/,
      "message": "Print a short explanation about sorted keys and leaving out the clock."
    },
    "open": true
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "plan then rename parts",
    "intro": "Pick your own three text files and a two-digit start, then rename them through a plan.",
    "task": "In a fresh temporary folder, make your own three {{s:\".txt\"}} files with different names. Set {{v:old}} to the sorted text file names. Build {{v:new}} with {{fn:enumerate}} starting at a two-digit number of your choice, like {{n:11}}, as {{s:\"part_\"}} plus a two-digit number plus {{s:\".txt\"}}. Pair them into {{v:plan}} with {{fn:zip}}, then rename each file with {{fn:rename}} using the plan. Print {{s:\"old:\"}}, {{v:old}}, {{s:\"new:\"}}, {{v:new}}, {{s:\"plan:\"}}, {{v:plan}}, {{s:\"renamed:\"}} with the sorted text file names after the rename, and {{s:\"unique:\"}} with whether a {{fn:set}} of {{v:new}} has the same length as {{v:new}}. Pick your own names and start number.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*old\s*=\s*sorted)(?=[\s\S]*:02d)(?=[\s\S]*plan\s*=\s*list\s*\(\s*zip\s*\(\s*old\s*,\s*new\s*\)\s*\))(?=[\s\S]*\.rename\s*\()(?=[\s\S]*len\s*\(\s*set\s*\(\s*new\s*\)\s*\)\s*==\s*len\s*\(\s*new\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Sort your text file names, build two-digit part names with enumerate, rename through zip(old, new) and print the checks."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "read csv rows",
    "ref": {
      "title": "read csv rows",
      "text": "A csv file has a header row and data rows. reader turns each line into a list of fields.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_docket:\n    root = Path(side_docket)\n    (root / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    for path in sorted(root.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        print(path.name, \"header:\", rows[0], \"data:\", rows[1:])",
      "line": "A csv file has a header row and data rows"
    },
    "lesson": {
      "lead": "A csv file has a header row and data rows. csv.reader turns each line into a list of fields. Read the text, split it into lines, and pass the lines to csv.reader.",
      "steps": [
        "Make a temporary folder with two small csv files.",
        "Read each file into a list of rows.",
        "Print the file name, header and data rows."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as top_reel:\n    root = Path(top_reel)\n    (root / \"a.csv\").write_text(\"name,qty\\ntea,2\\nmug,3\\n\")\n    (root / \"b.csv\").write_text(\"name,qty\\ncup,1\\n\")\n    for path in sorted(root.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        print(path.name, \"header:\", rows[0], \"data:\", rows[1:])",
      "tip": "The header is row zero. The data starts at row one. Keep the two separate.",
      "output": "a.csv header: ['name', 'qty'] data: [['tea', '2'], ['mug', '3']]\nb.csv header: ['name', 'qty'] data: [['cup', '1']]\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"north.csv\"}} has header {{s:\"item,qty\"}} and rows {{s:\"pen,3\"}} and {{s:\"pad,2\"}}; {{s:\"south.csv\"}} has the same header and row {{s:\"ink,4\"}}. Make the files in {{v:files}}. For each sorted csv file, read rows with {{fn:csv.reader}} and print the file name, {{s:\"header:\"}} with the first row and {{s:\"data:\"}} with the remaining rows. Show {{out:north.csv header: ['item', 'qty'] data: [['pen', '3'], ['pad', '2']]\\nsouth.csv header: ['item', 'qty'] data: [['ink', '4']]}}.",
    "expected": "north.csv header: ['item', 'qty'] data: [['pen', '3'], ['pad', '2']]\nsouth.csv header: ['item', 'qty'] data: [['ink', '4']]",
    "hint": "Pass the split lines to csv.reader. Row zero is the header and the rest are data.",
    "require": {
      "re": /csv\.reader\s*\(\s*path\.read_text\s*\(\s*\)\.splitlines\s*\(\s*\)\s*\)[\s\S]*rows\[0\][\s\S]*rows\[1:\]/,
      "message": "Read the fixed csv files into rows and print each header and data list."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "total a column",
    "ref": {
      "title": "total a column",
      "text": "A column total starts with the data rows. Convert the field to int, then add it to a running total.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_roster:\n    root = Path(side_roster)\n    (root / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    for path in sorted(root.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(side_album[1]) for side_album in rows[1:])\n        print(path.name, \"total:\", total)",
      "line": "A column total starts with the data rows"
    },
    "lesson": {
      "lead": "A column total starts with the data rows. Convert the field to int, then add it to a running total. Print one total per file so each result keeps its home.",
      "steps": [
        "Make a temporary folder with two csv files.",
        "Read each file and total the second column.",
        "Print the file name and its total."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_notebook:\n    root = Path(side_notebook)\n    (root / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncup,10\\nplate,20\\n\")\n    for path in sorted(root.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(side_register[1]) for side_register in rows[1:])\n        print(path.name, \"total:\", total)",
      "tip": "The generator expression skips the header because it starts at rows[1:]. int turns the text field into a number.",
      "output": "a.csv total: 10\nb.csv total: 30\n"
    },
    "task": "Make two csv files with your own amounts in a temporary folder, one line per amount. For each sorted csv file, read the rows, add the amounts, and print the file name with its total. Choose your own file names and numbers and print any sensible report with {{fn:print}}.",
    "expected": "",
    "hint": "Write two csv files with numbers, loop over sorted csv files, sum int(line) for each line and print the name with the total.",
    "intro": "Pick your own csv files and amounts, then print the total for each file.",
    "open": true
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "skip a bad file",
    "ref": {
      "title": "skip a bad file",
      "text": "A bad csv row can stop int. Catch ValueError for that file, add its name to a skipped list and continue.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_carton:\n    root = Path(side_carton)\n    (root / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (root / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    counts = {}\n    skipped = []\n    for path in sorted(root.glob(\"*.csv\")):\n        try:\n            side_chest = list(csv.reader(path.read_text().splitlines()))\n            counts[path.name] = sum(int(row[1]) for row in side_chest[1:])\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    print(\"counts:\", counts)\n    print(\"skipped:\", skipped)",
      "line": "A bad csv row can stop int"
    },
    "lesson": {
      "lead": "A bad csv row can stop int. Catch ValueError for that file, add its name to a skipped list and continue. The good files still get their totals.",
      "steps": [
        "Make two good csv files and one with a bad amount.",
        "Try to total each file and catch ValueError or IndexError.",
        "Print the good totals and the skipped file names."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_atlas:\n    root = Path(side_atlas)\n    (root / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (root / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncup,10\\n\")\n    counts = {}\n    skipped = []\n    for path in sorted(root.glob(\"*.csv\")):\n        try:\n            side_packet = list(csv.reader(path.read_text().splitlines()))\n            counts[path.name] = sum(int(row[1]) for row in side_packet[1:])\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    print(\"counts:\", counts)\n    print(\"skipped:\", skipped)",
      "tip": "Catch the errors that a bad row can cause. Do not catch every error; a typo in your own code should still show.",
      "output": "counts: {'a.csv': 10, 'b.csv': 10}\nskipped: ['bad.csv']\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} with amounts {{n:6}} and {{n:4}}, {{s:\"broken.csv\"}} with one amount that is not a number, and {{s:\"c.csv\"}} with amounts {{n:25}} and {{n:5}}. Make the files in {{v:files}}. Loop over sorted csv files: try to store the total in {{v:archive}}; catch {{fn:ValueError}} or {{fn:IndexError}} and add the name to {{v:skipped}}. Print {{s:\"counts:\"}}, {{v:archive}}, and {{s:\"skipped:\"}}, {{v:skipped}}. Show {{out:counts: {'a.csv': 10, 'c.csv': 30}\\nskipped: ['broken.csv']}}.",
    "expected": "counts: {'a.csv': 10, 'c.csv': 30}\nskipped: ['broken.csv']",
    "hint": "Catch the two errors a bad row can cause. Put the try inside the loop so the good files still get totals.",
    "require": {
      "re": /except\s*\(\s*ValueError\s*,\s*IndexError\s*\)\s*:[\s\S]*skipped\.append\s*\(\s*path\.name\s*\)[\s\S]*print\s*\(\s*"counts:"[\s\S]*print\s*\(\s*"skipped:"/,
      "message": "Catch the fixed bad csv file, keep the good totals and print the skipped name."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "combined report header",
    "ref": {
      "title": "combined report header",
      "text": "One report can gather every file total. Start with a header line, add one line per file, then write the report once.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_shelf:\n    root = Path(side_shelf)\n    (root / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    lines = [\"file,total\"]\n    for path in sorted(root.glob(\"*.csv\")):\n        side_rack = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(side_tray[1]) for side_tray in side_rack[1:])\n        lines.append(f\"{path.name},{total}\")\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(lines) + \"\\n\")\n    print(\"report:\", report.name)\n    print(report.read_text().strip())",
      "line": "One report can gather every file total"
    },
    "lesson": {
      "lead": "One report can gather every file total. Start with a header line, add one line per file, then write the report once. The header makes the columns clear.",
      "steps": [
        "Make a temporary folder with two csv files.",
        "Start a report with the header file,total.",
        "Add one total line per file, write the report and print it."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_trunk:\n    root = Path(side_trunk)\n    (root / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncup,10\\nplate,20\\n\")\n    lines = [\"file,total\"]\n    for path in sorted(root.glob(\"*.csv\")):\n        side_locker = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(side_cabinet[1]) for side_cabinet in side_locker[1:])\n        lines.append(f\"{path.name},{total}\")\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(lines) + \"\\n\")\n    print(\"report:\", report.name)\n    print(report.read_text().strip())",
      "tip": "The report is a normal text file. The csv ending is a promise about the shape of the lines.",
      "output": "report: report.csv\nfile,total\na.csv,10\nb.csv,30\n"
    },
    "task": "Make {{s:\"a.csv\"}} with amounts {{n:5}} and {{n:7}}, and {{s:\"b.csv\"}} with amounts {{n:2}} and {{n:8}}. Start {{v:album}} with {{s:\"file,total\"}} and add one file name and total per sorted csv file. Write the joined album plus a final newline to {{s:\"totals.csv\"}} in the folder. Print {{s:\"report:\"}} with its name and the stripped report text. Show {{out:report: totals.csv\\nfile,total\\na.csv,12\\nb.csv,10}}.",
    "expected": "report: totals.csv\nfile,total\na.csv,12\nb.csv,10",
    "hint": "The header is a normal first line. Write the whole report once at the end.",
    "require": {
      "re": /album\s*=\s*\[\s*"file,total"\s*\][\s\S]*album\.append\s*\(\s*f"\s*\{path\.name\},\{total\}"\s*\)[\s\S]*totals\.csv[\s\S]*report\.write_text[\s\S]*report\.read_text\s*\(\s*\)\.strip/,
      "message": "Build the fixed combined report with a header and one total per file, then print it."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "name the skipped file",
    "ref": {
      "title": "name the skipped file",
      "text": "A report should say what it left out. Add one skipped line after the totals.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_ledger:\n    root = Path(spare_ledger)\n    (root / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (root / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    spare_notebook = [\"file,total\"]\n    skipped = []\n    for path in sorted(root.glob(\"*.csv\")):\n        try:\n            spare_journal = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(spare_logbook[1]) for spare_logbook in spare_journal[1:])\n            spare_notebook.append(f\"{path.name},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    spare_notebook.append(\"skipped,\" + \",\".join(skipped))\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(spare_notebook) + \"\\n\")\n    print(report.read_text().strip())",
      "line": "A report should say what it left out"
    },
    "lesson": {
      "lead": "A report should say what it left out. Add one skipped line after the totals. The line names the files that did not pass, so the reader can follow up.",
      "steps": [
        "Make one good csv file and one bad csv file.",
        "Add good totals to the report and collect the bad file name.",
        "Add a skipped line and print the report."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as side_caddy:\n    root = Path(side_caddy)\n    (root / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (root / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    (root / \"b.csv\").write_text(\"name,amount\\ncup,10\\n\")\n    side_reel = [\"file,total\"]\n    skipped = []\n    for path in sorted(root.glob(\"*.csv\")):\n        try:\n            spare_folder = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(spare_binder[1]) for spare_binder in spare_folder[1:])\n            side_reel.append(f\"{path.name},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    side_reel.append(\"skipped,\" + \",\".join(skipped))\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(side_reel) + \"\\n\")\n    print(report.read_text().strip())",
      "tip": "The skipped line uses the same comma shape. A reader can parse it with the same csv reader.",
      "output": "file,total\na.csv,10\nb.csv,10\nskipped,bad.csv\n"
    },
    "task": "Make {{s:\"a.csv\"}} with amounts {{n:3}} and {{n:4}}, {{s:\"bad.csv\"}} with one amount that is not a number, and {{s:\"b.csv\"}} with amounts {{n:9}} and {{n:6}}. Start {{v:atlas}} with {{s:\"file,total\"}} and {{v:skipped}} empty. Add good totals; catch {{fn:ValueError}} or {{fn:IndexError}} and add the file name to {{v:skipped}}. Add a final line starting {{s:\"skipped,\"}} with the skipped names joined by commas. Write the report to {{s:\"check.csv\"}} and print its stripped text. Show {{out:file,total\\na.csv,7\\nb.csv,15\\nskipped,bad.csv}}.",
    "expected": "file,total\na.csv,7\nb.csv,15\nskipped,bad.csv",
    "hint": "Add the skipped line after the loop so it stays last. The report names the file that did not pass.",
    "require": {
      "re": /atlas\.append\s*\(\s*"skipped,"\s*\+\s*","\.join\s*\(\s*skipped\s*\)\s*\)[\s\S]*check\.csv[\s\S]*report\.write_text[\s\S]*report\.read_text\s*\(\s*\)\.strip/,
      "message": "Add the fixed skipped line to a combined report and print the report text."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "ledger combined report",
    "intro": "Pick your own ledger csv files, skip the bad one and print a combined report.",
    "task": "In a fresh temporary folder, make your own {{s:\"ledger\"}} folder with at least two good {{s:\".csv\"}} files and one bad {{s:\".csv\"}} file whose amount is not a number; each file has one amount per line. Start {{v:rows}} with {{s:\"file,total\"}}, {{v:skipped}} empty and {{v:grand}} at {{n:0}}. Loop over the sorted csv files: try to sum the amounts and add the file name and total to {{v:rows}}, add the total to {{v:grand}}, and on {{fn:ValueError}} record the file name in {{v:skipped}}. Add one line with {{s:\"skipped\"}} and the comma-joined names. Write {{v:rows}} to {{s:\"all.csv\"}} in the temporary folder. Print {{s:\"report:\"}} with {{s:\"all.csv\"}}, {{s:\"grand total:\"}} with {{v:grand}}, and the stripped text of the written file. Pick your own file names and amounts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*ledger)(?=[\s\S]*grand\s*=\s*0)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*write_text)(?=[\s\S]*grand total:)(?=[\s\S]*print\s*\()/,
      "message": "Make your ledger csv files, loop over sorted csv files, catch ValueError to record bad names, write all.csv and print the grand total and its text."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "output folder from path",
    "ref": {
      "title": "output folder from path",
      "text": "A source path knows its parent and stem. Build an output folder next to the source, then put the result there with a clear name.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_archive:\n    root = Path(spare_archive)\n    data = root / \"data\"\n    data.mkdir()\n    source = data / \"sales.csv\"\n    source.write_text(\"name,amount\\nada,10\\n\")\n    out = root / \"reports\"\n    out.mkdir()\n    target = out / (source.stem + \"_summary.txt\")\n    target.write_text(\"rows: 1\\n\")\n    print(\"source parent:\", source.parent.name)\n    print(\"target:\", target.name)\n    print(\"target parent:\", target.parent.name)",
      "line": "A source path knows its parent and stem"
    },
    "lesson": {
      "lead": "A source path knows its parent and stem. Build an output folder next to the source, then put the result there with a clear name. The input folder stays untouched.",
      "steps": [
        "Make a data folder and one source csv file.",
        "Make a reports folder and build a target name from the source stem.",
        "Print the source parent, target name and target parent."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_roster:\n    root = Path(spare_roster)\n    data = root / \"raw\"\n    data.mkdir()\n    source = data / \"orders.csv\"\n    source.write_text(\"name,amount\\nada,10\\n\")\n    out = root / \"out\"\n    out.mkdir()\n    target = out / (source.stem + \"_summary.txt\")\n    target.write_text(\"rows: 1\\n\")\n    print(\"source parent:\", source.parent.name)\n    print(\"target:\", target.name)\n    print(\"target parent:\", target.parent.name)",
      "tip": "The source parent is raw. The target parent is out. The names are short and stable.",
      "output": "source parent: raw\ntarget: orders_summary.txt\ntarget parent: out\n"
    },
    "task": "Set {{v:input_folder}} to {{s:\"input\"}}, {{v:output_folder}} to {{s:\"reports\"}}, {{v:source_name}} to {{s:\"sales.csv\"}} and {{v:target_suffix}} to {{s:\"_by_file.txt\"}}. Make folders named {{v:input_folder}} and {{v:output_folder}} in a temporary folder. Put {{v:source_name}} in {{v:input_folder}}. Set {{v:target}} in the output folder using the source stem plus {{v:target_suffix}} and write {{s:\"rows: 1\"}} to it. Print {{s:\"source parent:\"}} with the input folder name, {{s:\"target:\"}} with the target file name, and {{s:\"target parent:\"}} with the reports folder name. Show {{out:source parent: input\\ntarget: sales_by_file.txt\\ntarget parent: reports}}.",
    "expected": "source parent: input\ntarget: sales_by_file.txt\ntarget parent: reports",
    "hint": "The source parent is the input folder. The target parent is the reports folder. Print only the short folder names.",
    "require": {
      "re": /source\.parent\.name[\s\S]*target\.parent\.name/,
      "message": "Build the fixed reports folder and target name from the source path, then print the parts."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "glob patterns",
    "ref": {
      "title": "glob patterns",
      "text": "glob takes a pattern, not just a suffix. Use one pattern for csv files and another for text files.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_chest:\n    root = Path(spare_chest)\n    for name in [\"a.csv\", \"b.txt\", \"c.csv\"]:\n        (root / name).write_text(\"x\\n\")\n    for pattern in [\"*.csv\", \"*.txt\"]:\n        print(pattern, sorted(spare_shelf.name for spare_shelf in root.glob(pattern)))",
      "line": "Glob takes a pattern, not just a suffix"
    },
    "lesson": {
      "lead": "glob takes a pattern, not just a suffix. Use one pattern for csv files and another for text files. Each call returns only the matches, so the job can pick the right set.",
      "steps": [
        "Make a temporary folder with two csv files and one text file.",
        "Loop over two glob patterns.",
        "Print each pattern and its sorted matches."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_atlas:\n    root = Path(spare_atlas)\n    for name in [\"x.csv\", \"y.txt\", \"z.csv\"]:\n        (root / name).write_text(\"x\\n\")\n    for pattern in [\"*.csv\", \"*.txt\"]:\n        print(pattern, sorted(spare_crate.name for spare_crate in root.glob(pattern)))",
      "tip": "The pattern is the rule. Change the pattern to change the set of files, not the loop body.",
      "output": "*.csv ['x.csv', 'z.csv']\n*.txt ['y.txt']\n"
    },
    "task": "Set {{v:names}} to {{s:\"one.csv\"}}, {{s:\"two.txt\"}}, {{s:\"three.csv\"}} and {{s:\"four.md\"}} and {{v:patterns}} to {{s:\"*.csv\"}} and {{s:\"*.txt\"}}. Make the files in {{v:names}}. For each pattern in {{v:patterns}}, print the pattern and the sorted matching names from {{fn:glob}}. Show {{out:*.csv ['one.csv', 'three.csv']\\n*.txt ['two.txt']}}.",
    "expected": "*.csv ['one.csv', 'three.csv']\n*.txt ['two.txt']",
    "hint": "Each glob call returns only the matches for its pattern. Sort the names before printing.",
    "require": {
      "re": /for\s+pattern\s+in\s+patterns[\s\S]*root\.glob\s*\(\s*pattern\s*\)/,
      "message": "Use the two fixed glob patterns on a temporary folder and print each sorted match list."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "manifest in name order",
    "ref": {
      "title": "manifest in name order",
      "text": "A manifest is easiest to compare when it is in name order. Sort the paths before you build the lines.",
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_reel:\n    root = Path(spare_reel)\n    (root / \"b.txt\").write_text(\"one\\n\")\n    (root / \"a.txt\").write_text(\"one\\ntwo\\n\")\n    manifest = []\n    for path in sorted(root.glob(\"*.txt\")):\n        manifest.append(f\"{path.name}:{len(path.read_text().splitlines())}\")\n    print(\"manifest:\", manifest)\n    print(\"sorted:\", manifest == sorted(manifest))",
      "line": "A manifest is easiest to compare when it is in name order"
    },
    "lesson": {
      "lead": "A manifest is easiest to compare when it is in name order. Sort the paths before you build the lines. Then the manifest itself is already sorted.",
      "steps": [
        "Make a temporary folder with two text files.",
        "Build a manifest line for each file in sorted order.",
        "Print the manifest and check that it is sorted."
      ],
      "code": "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as spare_rack:\n    root = Path(spare_rack)\n    (root / \"c.txt\").write_text(\"one\\n\")\n    (root / \"a.txt\").write_text(\"two\\nthree\\nfour\\n\")\n    (root / \"b.txt\").write_text(\"five\\nsix\\n\")\n    manifest = []\n    for path in sorted(root.glob(\"*.txt\")):\n        manifest.append(f\"{path.name}:{len(path.read_text().splitlines())}\")\n    print(\"manifest:\", manifest)\n    print(\"sorted:\", manifest == sorted(manifest))",
      "tip": "The check compares the manifest with its own sorted copy. A false result means the build order was not stable.",
      "output": "manifest: ['a.txt:3', 'b.txt:2', 'c.txt:1']\nsorted: True\n"
    },
    "task": "Make {{s:\"z.txt\"}} with two lines, {{s:\"m.txt\"}} with one line and {{s:\"a.txt\"}} with three lines. Build {{v:manifest}} with a name and line count for each sorted text file. Print {{s:\"manifest:\"}}, {{v:manifest}}, and {{s:\"sorted:\"}} with a check that {{v:manifest}} equals its own sorted copy. Show {{out:manifest: ['a.txt:3', 'm.txt:1', 'z.txt:2']\\nsorted: true}}.",
    "expected": "manifest: ['a.txt:3', 'm.txt:1', 'z.txt:2']\nsorted: true",
    "hint": "Sort the paths before building the lines. Then compare the list with its own sorted copy.",
    "require": {
      "re": /manifest\s*=\s*\[\][\s\S]*for\s+path\s+in\s+sorted[\s\S]*manifest\.append[\s\S]*manifest\s*==\s*sorted\s*\(\s*manifest\s*\)/,
      "message": "Build the fixed manifest in name order and check that it is sorted."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "copy a folder",
    "ref": {
      "title": "copy a folder",
      "text": "copytree copies a folder and everything inside it. The source stays in place.",
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_register:\n    root = Path(quick_register)\n    src = root / \"src\"\n    src.mkdir()\n    (src / \"a.txt\").write_text(\"one\\n\")\n    dst = root / \"dst\"\n    shutil.copytree(src, dst)\n    print(\"src files:\", sorted(quick_dossier.name for quick_dossier in src.iterdir()))\n    print(\"dst files:\", sorted(quick_dossier.name for quick_dossier in dst.iterdir()))\n    print(\"same text:\", (src / \"a.txt\").read_text() == (dst / \"a.txt\").read_text())",
      "line": "Copytree copies a folder and everything inside it"
    },
    "lesson": {
      "lead": "shutil.copytree copies a folder and everything inside it. The source stays in place. Use it when you want a full second copy before a batch change.",
      "steps": [
        "Make a source folder with one text file.",
        "Copy the whole folder with copytree.",
        "Print both file lists and compare the text."
      ],
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_ledger:\n    root = Path(quick_ledger)\n    src = root / \"src\"\n    src.mkdir()\n    (src / \"a.txt\").write_text(\"one\\n\")\n    (src / \"b.txt\").write_text(\"two\\n\")\n    dst = root / \"dst\"\n    shutil.copytree(src, dst)\n    print(\"src files:\", sorted(quick_journal.name for quick_journal in src.iterdir()))\n    print(\"dst files:\", sorted(quick_journal.name for quick_journal in dst.iterdir()))\n    print(\"same text:\", (src / \"a.txt\").read_text() == (dst / \"a.txt\").read_text())",
      "tip": "copytree needs a destination that does not exist yet. It creates the destination folder for you.",
      "output": "src files: ['a.txt', 'b.txt']\ndst files: ['a.txt', 'b.txt']\nsame text: True\n"
    },
    "task": "Set {{v:src_name}} to {{s:\"src\"}}, {{v:dst_name}} to {{s:\"dst\"}}, {{v:note_text}} to {{s:\"hello\"}} and {{v:changed_text}} to {{s:\"changed\"}}. Make a {{v:src_name}} folder with {{s:\"note.txt\"}} containing {{v:note_text}} and {{s:\"data.txt\"}} containing two lines. Copy the whole folder to {{v:dst_name}} with {{fn:shutil.copytree}}. Change {{s:\"note.txt\"}} in the copy to {{v:changed_text}}. Print {{s:\"src files:\"}} with sorted names in the source, {{s:\"dst files:\"}} with sorted names in the copy, {{s:\"src text:\"}} with the stripped source note, and {{s:\"dst text:\"}} with the stripped copy note. Show {{out:src files: ['data.txt', 'note.txt']\\ndst files: ['data.txt', 'note.txt']\\nsrc text: hello\\ndst text: changed}}.",
    "expected": "src files: ['data.txt', 'note.txt']\ndst files: ['data.txt', 'note.txt']\nsrc text: hello\ndst text: changed",
    "hint": "copytree makes a separate copy. A change in the copy should not change the source.",
    "require": {
      "re": /shutil\.copytree\s*\(\s*src\s*,\s*dst\s*\)[\s\S]*dst\s*\/\s*"note\.txt"[\s\S]*src\s*\/\s*"note\.txt"[\s\S]*dst\s*\/\s*"note\.txt"/,
      "message": "Copy the fixed folder with copytree, change the copy and compare both folders."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "move after copy",
    "ref": {
      "title": "move after copy",
      "text": "Copy first when you need a safe second copy. Then move the working file to its new name.",
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_packet:\n    root = Path(quick_packet)\n    src = root / \"src\"\n    dst = root / \"dst\"\n    src.mkdir()\n    dst.mkdir()\n    source = src / \"a.txt\"\n    source.write_text(\"one\\n\")\n    shutil.copy(source, dst / \"a.txt\")\n    shutil.move(str(source), str(src / \"moved.txt\"))\n    print(\"dst files:\", sorted(quick_crate.name for quick_crate in dst.iterdir()))\n    print(\"src files:\", sorted(quick_crate.name for quick_crate in src.iterdir()))\n    print(\"dst text:\", (dst / \"a.txt\").read_text().strip())",
      "line": "Copy first when you need a safe second copy"
    },
    "lesson": {
      "lead": "Copy first when you need a safe second copy. Then move the working file to its new name. The copy stays in the output folder; the source folder shows only the moved name.",
      "steps": [
        "Make a source folder and an output folder.",
        "Copy the file to the output folder.",
        "Move the source to a new name and print both folders."
      ],
      "code": "import shutil, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_album:\n    root = Path(quick_album)\n    src = root / \"src\"\n    dst = root / \"dst\"\n    src.mkdir()\n    dst.mkdir()\n    source = src / \"b.txt\"\n    source.write_text(\"two\\n\")\n    shutil.copy(source, dst / \"b.txt\")\n    shutil.move(str(source), str(src / \"old_b.txt\"))\n    print(\"dst files:\", sorted(quick_parcel.name for quick_parcel in dst.iterdir()))\n    print(\"src files:\", sorted(quick_parcel.name for quick_parcel in src.iterdir()))\n    print(\"dst text:\", (dst / \"b.txt\").read_text().strip())",
      "tip": "The copy keeps the old text under the old name. The move changes only the source folder.",
      "output": "dst files: ['b.txt']\nsrc files: ['old_b.txt']\ndst text: two\n"
    },
    "task": "Set {{v:src_name}} to {{s:\"src\"}}, {{v:dst_name}} to {{s:\"dst\"}}, {{v:memo_name}} to {{s:\"memo.txt\"}}, {{v:moved_name}} to {{s:\"old_memo.txt\"}} and {{v:memo_text}} to {{s:\"final\"}}. Make {{v:src_name}} and {{v:dst_name}} folders. Write {{v:memo_name}} with the text {{v:memo_text}} in {{v:src_name}}. Copy it to {{s:\"dst\"}} with {{fn:shutil.copy}}, then move the original to {{s:\"old_memo.txt\"}} in {{s:\"src\"}} with {{fn:shutil.move}}. Print {{s:\"dst files:\"}} with sorted names in the copy folder, {{s:\"src files:\"}} with sorted names in the source folder, and {{s:\"dst text:\"}} with the stripped copy text. Show {{out:dst files: ['memo.txt']\\nsrc files: ['old_memo.txt']\\ndst text: final}}.",
    "expected": "dst files: ['memo.txt']\nsrc files: ['old_memo.txt']\ndst text: final",
    "hint": "Copy before move so the copy still sits in the output folder. The move renames the source file.",
    "require": {
      "re": /shutil\.copy[\s\S]*shutil\.move[\s\S]*dst[\s\S]*read_text/,
      "message": "Copy the fixed file to an output folder, move the source and print both folders."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "archive your own folder copy",
    "intro": "Pick your own source files, copy the folder, move one file and print a manifest.",
    "task": "In a fresh temporary folder, make your own {{s:\"src\"}} folder with two {{s:\".txt\"}} files with different line counts. Copy the folder to {{s:\"archive\"}} with {{fn:shutil.copytree}} and move one file inside the copy to a new name of your choice, like {{s:\"y_done.txt\"}}. Start {{v:envelope}} at {{n:0}} and build {{v:manifest}} with a name and line count for each sorted text file in the archive, adding each count to {{v:envelope}}. Print {{s:\"src:\"}} with the sorted names in the source folder, {{s:\"archive:\"}} with the sorted names in the copy, {{s:\"manifest:\"}}, {{v:manifest}}, and {{s:\"total:\"}}, {{v:envelope}}. Pick your own file names, new name and line counts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*shutil\.copytree\s*\()(?=[\s\S]*(?:shutil\.move|\.rename)\s*\()(?=[\s\S]*manifest\.append\s*\()(?=[\s\S]*envelope\s*\+=)(?=[\s\S]*print\s*\()/,
      "message": "Copy your src folder with shutil.copytree, move one file inside the copy, build the manifest, add to envelope and print both lists and the total."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project read folder",
    "ref": {
      "title": "project read folder",
      "text": "The project starts with a data folder. Read each csv file in sorted order and count its data rows.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_cabinet:\n    root = Path(quick_cabinet)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    for path in sorted(data.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        print(path.name, \"rows:\", len(rows) - 1)",
      "line": "The project starts with a data folder"
    },
    "lesson": {
      "lead": "The project starts with a data folder. Read each csv file in sorted order and count its data rows. The header is not a data row, so subtract one.",
      "steps": [
        "Make a data folder with two csv files.",
        "Read each file in sorted order.",
        "Print the file name and its data row count."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_chest:\n    root = Path(quick_chest)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\ntea,4\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncup,10\\nplate,20\\n\")\n    for path in sorted(data.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        print(path.name, \"rows:\", len(rows) - 1)",
      "tip": "The data folder is separate from the report. That keeps the input clean.",
      "output": "a.csv rows: 1\nb.csv rows: 2\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"first.csv\"}} containing two data rows and {{s:\"second.csv\"}} containing three data rows. Make a {{s:\"data\"}} folder with the files in {{v:files}}. For each sorted csv file, read the rows and print the file name and {{s:\"rows:\"}} with the data row count, not counting the header. Show {{out:first.csv rows: 2\\nsecond.csv rows: 3}}.",
    "expected": "first.csv rows: 2\nsecond.csv rows: 3",
    "hint": "The header is one row. Subtract one from the row count to get only the data rows.",
    "require": {
      "re": /data\s*=\s*root\s*\/\s*"data"[\s\S]*for\s+path\s+in\s+sorted\s*\(\s*data\.glob\s*\(\s*"\*\.csv"\s*\)\s*\)[\s\S]*csv\.reader[\s\S]*len\s*\(\s*rows\s*\)\s*-\s*1/,
      "message": "Read the fixed csv files in a data folder and print each data row count."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project total column",
    "ref": {
      "title": "project total column",
      "text": "The project totals the amount column for each file. Read the rows, skip the header and sum the second field.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_caddy:\n    root = Path(quick_caddy)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    for path in sorted(data.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(quick_reel[1]) for quick_reel in rows[1:])\n        print(path.name, \"total:\", total)",
      "line": "The project totals the amount column for each file"
    },
    "lesson": {
      "lead": "The project totals the amount column for each file. Read the rows, skip the header and sum the second field. Keep one total per file name.",
      "steps": [
        "Make a data folder with two csv files.",
        "Total the second column of each file.",
        "Print the file name and its total."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as quick_rack:\n    root = Path(quick_rack)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncup,10\\nplate,20\\n\")\n    for path in sorted(data.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(quick_tub[1]) for quick_tub in rows[1:])\n        print(path.name, \"total:\", total)",
      "tip": "The total is per file. Do not add the totals together unless the report asks for a grand total.",
      "output": "a.csv total: 10\nb.csv total: 30\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"east.csv\"}} with amounts {{n:5}} and {{n:15}}, and {{s:\"west.csv\"}} with amounts {{n:8}} and {{n:2}}. Make a {{s:\"data\"}} folder with the files in {{v:files}}. For each sorted csv file, read the rows and print the file name and {{s:\"total:\"}} with the sum of the second column after the header. Show {{out:east.csv total: 20\\nwest.csv total: 10}}.",
    "expected": "east.csv total: 20\nwest.csv total: 10",
    "hint": "The amount is the second field. Sum it over the data rows for each file separately.",
    "require": {
      "re": /for\s+path\s+in\s+sorted\s*\(\s*data\.glob\s*\(\s*"\*\.csv"\s*\)\s*\)[\s\S]*sum\s*\(\s*int\s*\(\s*row\[1\]\s*\)\s+for\s+row\s+in\s+rows\[1:\]\s*\)/,
      "message": "Total the fixed column per csv file in the data folder and print each total."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project skip and report",
    "ref": {
      "title": "project skip and report",
      "text": "The project must survive one bad file. Catch the bad amount, record the file name and keep the good totals.",
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as fresh_logbook:\n    root = Path(fresh_logbook)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nada,10\\nben,20\\n\")\n    (data / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncy,5\\n\")\n    fresh_dossier = [\"file,total\"]\n    skipped = []\n    for path in sorted(data.glob(\"*.csv\")):\n        try:\n            fresh_archive = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(fresh_album[1]) for fresh_album in fresh_archive[1:])\n            fresh_dossier.append(f\"{path.name},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    fresh_dossier.append(\"skipped,\" + \",\".join(skipped))\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(fresh_dossier) + \"\\n\")\n    print(report.read_text().strip())",
      "line": "The project must survive one bad file"
    },
    "lesson": {
      "lead": "The project must survive one bad file. Catch the bad amount, record the file name and keep the good totals. Then write one report with a skipped line.",
      "steps": [
        "Make a data folder with two good files and one bad file.",
        "Add good totals and collect the bad file name.",
        "Write the report with a skipped line and print it."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as fresh_folder:\n    root = Path(fresh_folder)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\ntea,4\\nmug,6\\n\")\n    (data / \"bad.csv\").write_text(\"name,amount\\nbad,x\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\ncup,10\\n\")\n    fresh_ledger = [\"file,total\"]\n    skipped = []\n    for path in sorted(data.glob(\"*.csv\")):\n        try:\n            fresh_folio = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(fresh_notebook[1]) for fresh_notebook in fresh_folio[1:])\n            fresh_ledger.append(f\"{path.name},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    fresh_ledger.append(\"skipped,\" + \",\".join(skipped))\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(fresh_ledger) + \"\\n\")\n    print(report.read_text().strip())",
      "tip": "The report is in the root, not in the data folder. The input folder stays as it was.",
      "output": "file,total\na.csv,10\nb.csv,10\nskipped,bad.csv\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} with amounts {{n:6}} and {{n:4}}, {{s:\"bad.csv\"}} with one non-number amount, and {{s:\"c.csv\"}} with amounts {{n:12}} and {{n:8}}. Set {{v:report_name}} to {{s:\"report.csv\"}}. Make a {{s:\"data\"}} folder with the files in {{v:files}}. Start {{v:parcel}} with {{s:\"file,total\"}} and {{v:skipped}} empty. Loop over sorted csv files in the data folder: add good totals; catch {{fn:ValueError}} or {{fn:IndexError}} and record the bad name. Add a final skipped line and write {{v:report_name}} in the root folder. Print the stripped report text. Show {{out:file,total\\na.csv,10\\nc.csv,20\\nskipped,bad.csv}}.",
    "expected": "file,total\na.csv,10\nc.csv,20\nskipped,bad.csv",
    "hint": "The report sits in the root, not in the data folder. Add the skipped line last so the good totals stay together.",
    "require": {
      "re": /parcel\s*=\s*\[\s*"file,total"\s*\][\s\S]*except\s*\(\s*ValueError\s*,\s*IndexError\s*\)[\s\S]*parcel\.append\s*\(\s*"skipped,"[\s\S]*report\.read_text\s*\(\s*\)\.strip/,
      "message": "Build the fixed folder report, skip the bad file, write the report and print it."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "inbox backup exit",
    "intro": "Pick your own inbox csv files, write report.csv, copy it to backup.csv and check both.",
    "task": "In a fresh temporary folder, make your own {{s:\"inbox\"}} folder with at least two good {{s:\".csv\"}} files and one bad {{s:\".csv\"}} file whose amount is not a number; each amount is on its own line. Start {{v:rows}} with {{s:\"file,total\"}}, {{v:grand}} at {{n:0}} and {{v:skipped}} empty. Loop over the sorted csv files: add each good file name and total to {{v:rows}} and add the total to {{v:grand}}; catch {{fn:ValueError}} and record the bad name in {{v:skipped}}. Add one line with {{s:\"skipped\"}} and the comma-joined names. Write {{v:rows}} to {{s:\"report.csv\"}} and copy it to {{s:\"backup.csv\"}} with {{fn:shutil.copy}}. Print {{s:\"report:\"}} with {{s:\"report.csv\"}}, {{s:\"backup exists:\"}} with whether the copy exists, {{s:\"grand total:\"}} with {{v:grand}}, the stripped report text, and {{s:\"copied:\"}} with whether both files have the same bytes. Pick your own file names and amounts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*inbox)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*shutil\.copy\s*\()(?=[\s\S]*backup)(?=[\s\S]*grand total:)(?=[\s\S]*copied:)(?=[\s\S]*print\s*\()/,
      "message": "Make your inbox csv files, catch ValueError for bad files, write report.csv, copy it to backup.csv with shutil.copy and print totals, checks and report text."
    },
    "open": true
  }
];
