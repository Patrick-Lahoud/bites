// Build 204 fixed-data specs for manyfiles (unit 18 of the FD wave).
// Hidden inputs rebind the data lists the lessons name (binder, logbook, old,
// album, skipped) and call the summary helper on fresh folders.
export const SPECS = [
  {
    key: "manyfiles:2",
    cases: [
      { set: { binder: ["z.csv", "a.csv"] }, label: "binder = ['z.csv', 'a.csv']" },
      { set: { binder: ["q.csv", "p.csv", "r.csv", "s.csv"] }, label: "four names" }
    ],
    good: [
      'import os, tempfile\nwith tempfile.TemporaryDirectory() as tmp:\n    for name in ["q.csv", "p.csv", "r.csv"]:\n        open(os.path.join(tmp, name), "w").write("a,b\\n")\n    binder = os.listdir(tmp)\n    print("count:", len(binder))\n    print("sorted:", sorted(binder))'
    ],
    bad: [
      {
        name: "prints the shown count of three",
        code: 'import os, tempfile\nwith tempfile.TemporaryDirectory() as tmp:\n    for name in ["q.csv", "p.csv", "r.csv"]:\n        open(os.path.join(tmp, name), "w").write("a,b\\n")\n    binder = os.listdir(tmp)\n    count = len(binder)\n    print("count:", 3)\n    print("sorted:", sorted(binder))'
      },
      {
        name: "prints the shown names instead of the binder",
        code: 'import os, tempfile\nwith tempfile.TemporaryDirectory() as tmp:\n    for name in ["q.csv", "p.csv", "r.csv"]:\n        open(os.path.join(tmp, name), "w").write("a,b\\n")\n    binder = os.listdir(tmp)\n    print("count:", len(binder))\n    names = sorted(binder)\n    print("sorted:", ["p.csv", "q.csv", "r.csv"])'
      }
    ]
  },
  {
    key: "manyfiles:13",
    cases: [
      { set: { logbook: ["file,rows", "x.txt,2", "z.txt,9"] }, label: "logbook with z.txt,9" },
      { set: { logbook: ["x.txt,2", "file,rows"] }, label: "logbook in another order" }
    ],
    good: [
      'import tempfile\nfrom pathlib import Path\nlogbook = ["file,rows", "x.txt,2", "y.txt,5"]\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    report = root / "summary.txt"\n    report.write_text("\\n".join(logbook) + "\\n")\n    print("report:", report.name)\n    print("text:")\n    print(report.read_text().strip())'
    ],
    bad: [
      {
        name: "rewrites the report with the shown rows",
        code: 'import tempfile\nfrom pathlib import Path\nlogbook = ["file,rows", "x.txt,2", "y.txt,5"]\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    report = root / "summary.txt"\n    report.write_text("\\n".join(logbook) + "\\n")\n    report.write_text("file,rows\\nx.txt,2\\ny.txt,5\\n")\n    print("report:", report.name)\n    print("text:")\n    print(report.read_text().strip())'
      },
      {
        name: "writes the report but prints the shown text",
        code: 'import tempfile\nfrom pathlib import Path\nlogbook = ["file,rows", "x.txt,2", "y.txt,5"]\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    report = root / "summary.txt"\n    report.write_text("\\n".join(logbook) + "\\n")\n    text = report.read_text().strip()\n    print("report:", report.name)\n    print("text:")\n    print("file,rows\\nx.txt,2\\ny.txt,5")'
      }
    ]
  },
  {
    key: "manyfiles:21",
    cases: [
      { set: { old: ["a.txt", "b.txt", "c.txt"] }, label: "old = three names" },
      { set: { old: ["p.txt"] }, label: "old = one name" }
    ],
    good: [
      'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "x.txt").write_text("a\\n")\n    (root / "y.txt").write_text("a\\nb\\n")\n    old = sorted(p.name for p in root.glob("*.txt"))\n    new = [f"doc_{i:03d}.txt" for i in range(1, len(old) + 1)]\n    print("old:", old)\n    print("new:", new)\n    print("same count:", len(old) == len(new))\n    print("unique:", len(set(new)) == len(new))'
    ],
    bad: [
      {
        name: "plans two names whatever the count",
        code: 'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "x.txt").write_text("a\\n")\n    (root / "y.txt").write_text("a\\nb\\n")\n    old = sorted(p.name for p in root.glob("*.txt"))\n    new = [f"doc_{i:03d}.txt" for i in range(1, len(old) + 1)][:2]\n    print("old:", old)\n    print("new:", new)\n    print("same count:", len(old) == len(new))\n    print("unique:", len(set(new)) == len(new))'
      }
    ]
  },
  {
    key: "manyfiles:22",
    cases: [
      {
        call: 'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as d:\n    root = Path(d)\n    (root / "y.txt").write_text("a\\nb\\nc\\n")\n    (root / "x.txt").write_text("a\\n")\n    print(summary(root))',
        label: "summary on x.txt (1 line) and y.txt (3 lines)"
      },
      {
        call: 'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as d:\n    root = Path(d)\n    (root / "notes.txt").write_text("one\\ntwo\\n")\n    (root / "skip.csv").write_text("not,text\\n")\n    print(summary(root))',
        label: "summary ignores non-txt files"
      }
    ],
    good: [
      'import tempfile\nfrom pathlib import Path\ndef summary(root):\n    counts = {}\n    for path in sorted(root.glob("*.txt")):\n        counts[path.name] = len(path.read_text().splitlines())\n    return counts\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "m.txt").write_text("a\\nb\\n")\n    (root / "n.txt").write_text("a\\nb\\nc\\nd\\n")\n    roster = summary(root)\n    dossier = summary(root)\n    print("first:", roster)\n    print("second:", dossier)\n    print("same:", roster == dossier)'
    ],
    bad: [
      {
        name: "returns the shown counts for any folder",
        code: 'import tempfile\nfrom pathlib import Path\ndef summary(root):\n    counts = {}\n    for path in sorted(root.glob("*.txt")):\n        counts[path.name] = len(path.read_text().splitlines())\n    return {"m.txt": 2, "n.txt": 4}\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "m.txt").write_text("a\\nb\\n")\n    (root / "n.txt").write_text("a\\nb\\nc\\nd\\n")\n    roster = summary(root)\n    dossier = summary(root)\n    print("first:", roster)\n    print("second:", dossier)\n    print("same:", roster == dossier)'
      }
    ]
  },
  {
    key: "manyfiles:28",
    cases: [
      { set: { album: ["file,total", "z.csv,99"] }, label: "album already has z.csv,99" }
    ],
    good: [
      'import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "a.csv").write_text("name,amount\\nada,5\\nben,7\\n")\n    (root / "b.csv").write_text("name,amount\\ncy,2\\ndee,8\\n")\n    album = ["file,total"]\n    for path in sorted(root.glob("*.csv")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(row[1]) for row in rows[1:])\n        album.append(f"{path.name},{total}")\n    report = root / "totals.csv"\n    report.write_text("\\n".join(album) + "\\n")\n    print("report:", report.name)\n    print(report.read_text().strip())'
    ],
    bad: [
      {
        name: "writes the shown report text",
        code: 'import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "a.csv").write_text("name,amount\\nada,5\\nben,7\\n")\n    (root / "b.csv").write_text("name,amount\\ncy,2\\ndee,8\\n")\n    album = ["file,total"]\n    for path in sorted(root.glob("*.csv")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(row[1]) for row in rows[1:])\n        album.append(f"{path.name},{total}")\n    report = root / "totals.csv"\n    report.write_text("file,total\\na.csv,12\\nb.csv,10\\n")\n    print("report:", report.name)\n    print(report.read_text().strip())'
      }
    ]
  },
  {
    key: "manyfiles:29",
    cases: [
      { set: { skipped: ["early.csv"] }, label: "skipped already holds early.csv" },
      { set: { atlas: ["file,total", "z.csv,4"] }, label: "atlas already holds z.csv,4" }
    ],
    good: [
      'import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "a.csv").write_text("name,amount\\nada,3\\nben,4\\n")\n    (root / "bad.csv").write_text("name,amount\\nbad,x\\n")\n    (root / "b.csv").write_text("name,amount\\ncy,9\\ndee,6\\n")\n    atlas = ["file,total"]\n    skipped = []\n    for path in sorted(root.glob("*.csv")):\n        try:\n            rows = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(row[1]) for row in rows[1:])\n            atlas.append(f"{path.name},{total}")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    atlas.append("skipped," + ",".join(skipped))\n    report = root / "check.csv"\n    report.write_text("\\n".join(atlas) + "\\n")\n    print(report.read_text().strip())'
    ],
    bad: [
      {
        name: "writes the shown report text",
        code: 'import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    (root / "a.csv").write_text("name,amount\\nada,3\\nben,4\\n")\n    (root / "bad.csv").write_text("name,amount\\nbad,x\\n")\n    (root / "b.csv").write_text("name,amount\\ncy,9\\ndee,6\\n")\n    atlas = ["file,total"]\n    skipped = []\n    for path in sorted(root.glob("*.csv")):\n        try:\n            rows = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(row[1]) for row in rows[1:])\n            atlas.append(f"{path.name},{total}")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    atlas.append("skipped," + ",".join(skipped))\n    report = root / "check.csv"\n    report.write_text("file,total\\na.csv,7\\nb.csv,15\\nskipped,bad.csv\\n")\n    print(report.read_text().strip())'
      }
    ]
  }

];


const MF_HEAD = "import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n";
const NEW_MF = [
  {
    key: "manyfiles:5",
    cases: [
      { set: { picked: ["seed.csv"], skipped: ["old.dat"] }, label: 'starts with one picked and one skipped item' },
      { set: { picked: ["z.csv", "a.csv"] }, label: 'starts with two picked items' }
    ],
    good: [MF_HEAD + '    for name in ["apples.csv", "skip_old.csv", "pears.csv", "notes.txt"]:\n        (root / name).write_text("x\\n")\n    picked = []\n    skipped = []\n    for path in sorted(root.iterdir()):\n        if path.suffix == ".csv" and not path.name.startswith("skip"):\n            picked.append(path.name)\n        else:\n            skipped.append(path.name)\n    print("picked:", picked)\n    print("skipped:", skipped)'],
    bad: [{ name: "hardcodes the default lists", code: MF_HEAD + '    for name in ["apples.csv", "skip_old.csv", "pears.csv", "notes.txt"]:\n        (root / name).write_text("x\\n")\n    picked = []\n    skipped = []\n    for path in sorted(root.iterdir()):\n        if path.suffix == ".csv" and not path.name.startswith("skip"):\n            picked.append(path.name)\n        else:\n            skipped.append(path.name)\n    print("picked: [\'apples.csv\', \'pears.csv\']")\n    print("skipped: [\'notes.txt\', \'skip_old.csv\']")' }]
  },
  {
    key: "manyfiles:8",
    cases: [
      { set: { lines: ["seed"] }, label: 'lines starts with one seed item' },
      { set: { lines: ["a", "b"] }, label: 'lines starts with two seed items' }
    ],
    good: [MF_HEAD + '    (root / "one.txt").write_text("cat\\ndog\\n")\n    (root / "two.txt").write_text("fox\\n")\n    lines = []\n    for path in sorted(root.glob("*.txt")):\n        lines.extend(path.read_text().splitlines())\n    print("files:", sorted(p.name for p in root.glob("*.txt")))\n    print("lines:", lines)\n    print("count:", len(lines))'],
    bad: [{ name: "hardcodes the default report", code: MF_HEAD + '    (root / "one.txt").write_text("cat\\ndog\\n")\n    (root / "two.txt").write_text("fox\\n")\n    lines = []\n    for path in sorted(root.glob("*.txt")):\n        lines.extend(path.read_text().splitlines())\n    print("files: [\'one.txt\', \'two.txt\']")\n    print("lines: [\'cat\', \'dog\', \'fox\']")\n    print("count:", len(lines))' }]
  },
  {
    key: "manyfiles:9",
    cases: [
      { set: { ledger: 10 }, label: 'ledger starts at 10' },
      { set: { ledger: 3 }, label: 'ledger starts at 3' }
    ],
    good: [MF_HEAD + '    (root / "a.txt").write_text("one\\ntwo\\n")\n    (root / "b.txt").write_text("one\\ntwo\\nthree\\nfour\\n")\n    ledger = 0\n    for path in sorted(root.glob("*.txt")):\n        ledger += len(path.read_text().splitlines())\n    print("files:", len(list(root.glob("*.txt"))))\n    print("total lines:", ledger)'],
    bad: [{ name: "hardcodes the default report", code: MF_HEAD + '    (root / "a.txt").write_text("one\\ntwo\\n")\n    (root / "b.txt").write_text("one\\ntwo\\nthree\\nfour\\n")\n    ledger = 0\n    for path in sorted(root.glob("*.txt")):\n        ledger += len(path.read_text().splitlines())\n    print("files: 2")\n    print("total lines:", len(list(root.glob("*.txt"))) * 3)' }]
  },
  {
    key: "manyfiles:10",
    cases: [
      { set: { folio: { "pre.txt": 9 } }, label: 'folio starts with pre.txt: 9' },
      { set: { folio: { "z.txt": 8 } }, label: 'folio starts with z.txt: 8' }
    ],
    good: [MF_HEAD + '    (root / "x.txt").write_text("a\\nb\\n")\n    (root / "y.txt").write_text("a\\nb\\nc\\nd\\ne\\n")\n    (root / "z.txt").write_text("a\\nb\\nc\\n")\n    folio = {}\n    for path in sorted(root.glob("*.txt")):\n        folio[path.name] = len(path.read_text().splitlines())\n    notebook = max(folio, key=folio.get)\n    print("counts:", folio)\n    print("most:", notebook, folio[notebook])'],
    bad: [{ name: "hardcodes the default report", code: MF_HEAD + '    (root / "x.txt").write_text("a\\nb\\n")\n    (root / "y.txt").write_text("a\\nb\\nc\\nd\\ne\\n")\n    (root / "z.txt").write_text("a\\nb\\nc\\n")\n    folio = {}\n    for path in sorted(root.glob("*.txt")):\n        folio[path.name] = len(path.read_text().splitlines())\n    notebook = max(folio, key=folio.get)\n    print("counts: {\'x.txt\': 2, \'y.txt\': 5, \'z.txt\': 3}")\n    print("most: y.txt", folio[notebook])' }]
  },
  {
    key: "manyfiles:11",
    cases: [
      { set: { journal: { "pre.txt": 4 } }, label: 'journal starts with pre.txt: 4' },
      { set: { journal: { "zz.txt": 1 } }, label: 'journal starts with zz.txt: 1' }
    ],
    good: [MF_HEAD + '    (root / "p.txt").write_text("a\\nb\\nc\\n")\n    (root / "q.txt").write_text("a\\n")\n    (root / "r.txt").write_text("a\\nb\\n")\n    journal = {}\n    for path in sorted(root.glob("*.txt")):\n        journal[path.name] = len(path.read_text().splitlines())\n    for name in sorted(journal):\n        print(name, journal[name])'],
    bad: [{ name: "hardcodes the default lines", code: MF_HEAD + '    (root / "p.txt").write_text("a\\nb\\nc\\n")\n    (root / "q.txt").write_text("a\\n")\n    (root / "r.txt").write_text("a\\nb\\n")\n    journal = {}\n    for path in sorted(root.glob("*.txt")):\n        journal[path.name] = len(path.read_text().splitlines())\n    for name in sorted(journal):\n        if False:\n            print(name, journal[name])\n    print("p.txt 3")\n    print("q.txt 1")\n    print("r.txt 2")' }]
  },
  {
    key: "manyfiles:15",
    cases: [
      { set: { manifest: ["seed.txt:9"] }, label: 'manifest starts with one seed line' },
      { set: { manifest: ["a.txt:1", "b.txt:2"] }, label: 'manifest starts with two seed lines' }
    ],
    good: [MF_HEAD + '    (root / "first.txt").write_text("a\\nb\\n")\n    (root / "second.txt").write_text("a\\n")\n    (root / "third.txt").write_text("a\\nb\\nc\\n")\n    manifest = []\n    for path in sorted(root.glob("*.txt")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f"{path.name}:{rows}")\n    print("manifest:", manifest)\n    print("joined:", "|".join(manifest))'],
    bad: [{ name: "hardcodes the default manifest", code: MF_HEAD + '    (root / "first.txt").write_text("a\\nb\\n")\n    (root / "second.txt").write_text("a\\n")\n    (root / "third.txt").write_text("a\\nb\\nc\\n")\n    manifest = []\n    for path in sorted(root.glob("*.txt")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f"{path.name}:{rows}")\n    print("manifest: [\'first.txt:2\', \'second.txt:1\', \'third.txt:3\']")\n    print("joined:", "|".join(manifest))' }]
  },
  {
    key: "manyfiles:33",
    cases: [
      { set: { manifest: ["seed.txt:9"] }, label: 'manifest starts with one seed line' },
      { set: { manifest: ["zz.txt:4"] }, label: 'manifest starts with zz.txt: 4' }
    ],
    good: [MF_HEAD + '    (root / "z.txt").write_text("a\\nb\\n")\n    (root / "m.txt").write_text("a\\n")\n    (root / "a.txt").write_text("a\\nb\\nc\\n")\n    manifest = []\n    for path in sorted(root.glob("*.txt")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f"{path.name}:{rows}")\n    print("manifest:", manifest)\n    print("sorted:", manifest == sorted(manifest))'],
    bad: [{ name: "hardcodes the default manifest", code: MF_HEAD + '    (root / "z.txt").write_text("a\\nb\\n")\n    (root / "m.txt").write_text("a\\n")\n    (root / "a.txt").write_text("a\\nb\\nc\\n")\n    manifest = []\n    for path in sorted(root.glob("*.txt")):\n        rows = len(path.read_text().splitlines())\n        manifest.append(f"{path.name}:{rows}")\n    _ = manifest == sorted(manifest)\n    print("manifest: [\'a.txt:3\', \'m.txt:1\', \'z.txt:2\']")\n    print("sorted: true")' }]
  }
];

SPECS.unshift(...NEW_MF);
