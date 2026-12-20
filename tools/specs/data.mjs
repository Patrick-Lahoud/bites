// Build 205 (B-061): hidden cases and cheat guards for data items.
export const SPECS = [
  {
    key: "data:1",
    cases: [
      { set: { lines: ["pea,6", "corn,1"] }, label: 'lines with "pea,6" and "corn,1"' }
    ],
    good: [
      'lines = ["leek,3", "fennel,5", "bake,2"]\nfor line in lines:\n    name, size = line.split(",")\n    print(name, size)',
      'lines = ["leek,3", "fennel,5", "bake,2"]\nfor row in lines:\n    parts = row.split(",")\n    print(f"{parts[0]} {parts[1]}")'
    ],
    bad: [
      {
        name: "prints the shown rows",
        code: 'lines = ["leek,3", "fennel,5", "bake,2"]\nfor line in lines:\n    line.split(",")\nprint("leek 3")\nprint("fennel 5")\nprint("bake 2")'
      }
    ]
  },
  {
    key: "data:2",
    cases: [
      { set: { line: " plum , 9 " }, label: 'line = " plum , 9 "' }
    ],
    good: [
      'line = "bake, 7"\nname, size = line.split(",")\nname = name.strip()\nsize = size.strip()\nprint(name, size)',
      'line = "bake, 7"\nname, size = line.split(",")\nprint(name.strip(), size.strip())'
    ],
    bad: [
      {
        name: "prints the shown fields",
        code: 'line = "bake, 7"\nname, size = line.split(",")\nname.strip()\nsize.strip()\nprint("bake 7")'
      }
    ]
  },
  {
    key: "data:3",
    cases: [
      { set: { lines: ["name,size", "pea,6", "corn,1", "leek,2"] }, label: "lines with three data rows" }
    ],
    good: [
      'lines = ["name,size", "turnip,3", "bake,4"]\nfor line in lines[1:]:\n    print(line)',
      'lines = ["name,size", "turnip,3", "bake,4"]\nprint("\\n".join(lines[1:]))'
    ],
    bad: [
      {
        name: "prints the shown rows",
        code: 'lines = ["name,size", "turnip,3", "bake,4"]\nrest = lines[1:]\nprint("turnip,3")\nprint("bake,4")'
      }
    ]
  },
  {
    key: "data:4",
    cases: [
      { set: { lines: ["carrot,3", "", "bake,4", "", "pea,6"] }, label: "lines with a later row after a blank" }
    ],
    good: [
      'lines = ["carrot,3", "", "bake,4", ""]\nfor line in lines:\n    if not line.strip():\n        continue\n    print(line)',
      'lines = ["carrot,3", "", "bake,4", ""]\nfor line in lines:\n    clean = line.strip()\n    if clean == "":\n        continue\n    print(clean)'
    ],
    bad: [
      {
        name: "prints the shown rows",
        code: 'lines = ["carrot,3", "", "bake,4", ""]\nfor line in lines:\n    if line.strip():\n        pass\n    else:\n        continue\nprint("carrot,3")\nprint("bake,4")'
      }
    ]
  },
  {
    key: "data:5",
    cases: [
      { set: { lines: ["item,count", "", "pea, 3", " ", "corn, 9"] }, label: "lines with two good rows" }
    ],
    good: [
      'lines = ["item,count", "pencil, 12", "", "eraser, 7", " ", "ruler, 4"]\nfor line in lines[1:]:\n    if not line.strip():\n        continue\n    name, count = line.split(",")\n    print(name.strip(), count.strip())',
      'lines = ["item,count", "pencil, 12", "", "eraser, 7", " ", "ruler, 4"]\nfor row in lines[1:]:\n    if row.strip() == "":\n        continue\n    label, count = row.split(",")\n    print(label.strip(), count.strip())'
    ],
    bad: [
      {
        name: "prints the shown labels",
        code: 'lines = ["item,count", "pencil, 12", "", "eraser, 7", " ", "ruler, 4"]\nfor line in lines[1:]:\n    if not line.strip():\n        continue\n    a, b = line.split(",")\n    a.strip()\n    b.strip()\nprint("pencil 12")\nprint("eraser 7")\nprint("ruler 4")'
      }
    ]
  },
  {
    key: "data:6",
    cases: [
      { set: { ledger: { size: "11" } }, label: 'ledger = {"size": "11"}' }
    ],
    good: [
      'ledger = {"size": "8"}\nprint(int(ledger["size"]) + 5)',
      'ledger = {"size": "8"}\nvalue = int(ledger["size"])\nprint(5 + value)'
    ],
    bad: [
      {
        name: "prints the shown answer",
        code: 'ledger = {"size": "8"}\ntotal = int(ledger["size"]) + 5\nprint(13)'
      }
    ]
  },
  {
    key: "data:7",
    cases: [
      { set: { lines: ["pea,1", "corn,2"] }, label: 'lines with "pea,1" and "corn,2"' }
    ],
    good: [
      'lines = ["celery,3", "tomato,5", "bake,2"]\ninvoice = []\nfor line in lines:\n    name, size = line.split(",")\n    invoice.append({"name": name, "size": int(size)})\nprint(invoice[-1]["name"])',
      'lines = ["celery,3", "tomato,5", "bake,2"]\ninvoice = []\nfor row in lines:\n    parts = row.split(",")\n    invoice.append({"size": int(parts[1]), "name": parts[0]})\nprint(invoice[-1]["name"])'
    ],
    bad: [
      {
        name: "prints the shown last name",
        code: 'lines = ["celery,3", "tomato,5", "bake,2"]\ninvoice = []\nfor line in lines:\n    name, size = line.split(",")\n    invoice.append({"name": name, "size": int(size)})\nprint("bake")'
      }
    ]
  },
  {
    key: "data:8",
    cases: [
      { set: { receipt: { name: "leek", size: 9 } }, label: 'receipt = {"name": "leek", "size": 9}' }
    ],
    good: [
      'receipt = {"name": "squash", "size": 6}\nreceipt["double"] = receipt["size"] * 4\nprint(receipt["double"])',
      'receipt = {"name": "squash", "size": 6}\nreceipt["double"] = 4 * receipt["size"]\nprint(receipt["double"])'
    ],
    bad: [
      {
        name: "prints the shown answer",
        code: 'receipt = {"name": "squash", "size": 6}\nreceipt["double"] = receipt["size"] * 4\nprint(24)'
      }
    ]
  },
  {
    key: "data:9",
    cases: [
      { set: { rows: [{ name: "leek", size: 6 }, { name: "bake", size: 9 }, { name: "pea", size: 1 }] }, label: 'rows with "bake" at size 9' }
    ],
    good: [
      'rows = [{"name": "fennel", "size": 3}, {"name": "courgette", "size": 5}, {"name": "bake", "size": 4}]\nfor row in rows:\n    if row["name"] == "bake":\n        print(row["size"])\n        break',
      'rows = [{"name": "fennel", "size": 3}, {"name": "courgette", "size": 5}, {"name": "bake", "size": 4}]\nfor item in rows:\n    if item["name"] == "bake":\n        print(item["size"])\n        break'
    ],
    bad: [
      {
        name: "prints the shown size",
        code: 'rows = [{"name": "fennel", "size": 3}, {"name": "courgette", "size": 5}, {"name": "bake", "size": 4}]\nfor row in rows:\n    if row["name"] == "bake":\n        size = row["size"]\n        print(4)\n        break'
      }
    ]
  },
  {
    key: "data:11",
    cases: [
      { set: { ticket: { tags: ["soft", "warm", "mint", "cool"] } }, label: "ticket with a four-item tags list" }
    ],
    good: [
      'ticket = {"tags": ["soft", "warm", "fresh"]}\nprint(ticket["tags"][2])',
      'ticket = {"tags": ["soft", "warm", "fresh"]}\ntags = ticket["tags"]\nprint(tags[2])'
    ],
    bad: [
      {
        name: "prints the shown third item",
        code: 'ticket = {"tags": ["soft", "warm", "fresh"]}\n_ = ticket["tags"][2]\nprint("fresh")'
      }
    ]
  },
  {
    key: "data:12",
    cases: [
      { set: { shipment: { kale: 9, leek: 7, pea: 3 } }, label: "shipment with kale at 9" }
    ],
    good: [
      'shipment = {"chard": 2, "broccoli": 5, "bake": 3}\nprint(max(shipment, key=shipment.get))',
      'shipment = {"chard": 2, "broccoli": 5, "bake": 3}\nprint(max(shipment, key=lambda k: shipment[k]))'
    ],
    bad: [
      {
        name: "prints the shown key",
        code: 'shipment = {"chard": 2, "broccoli": 5, "bake": 3}\n_ = max(shipment, key=shipment.get)\nprint("broccoli")'
      }
    ]
  },
  {
    key: "data:13",
    cases: [
      { set: { parcel: ["3", "11", "1"] }, label: 'parcel = ["3", "11", "1"]' }
    ],
    good: [
      'parcel = ["10", "2", "9"]\nnums = []\nfor value in parcel:\n    nums.append(int(value))\nprint(sorted(nums))',
      'parcel = ["10", "2", "9"]\nprint(sorted(int(value) for value in parcel))'
    ],
    bad: [
      {
        name: "prints the shown sorted list",
        code: 'parcel = ["10", "2", "9"]\nconverted = [int(value) for value in parcel]\n_ = sorted(parcel)\nprint("[2, 9, 10]")'
      }
    ]
  },
  {
    key: "data:14",
    cases: [
      { set: { rows: [{ name: "pea", size: 12 }, { name: "corn", size: 4 }, { name: "leek", size: 7 }] }, label: "rows with pea at size 12" }
    ],
    good: [
      'rows = [{"name": "spinach", "size": 7}, {"name": "leek", "size": 3}, {"name": "bake", "size": 5}]\ndef size_of(row):\n    return row["size"]\nfor row in sorted(rows, key=size_of):\n    print(row["name"])',
      'rows = [{"name": "spinach", "size": 7}, {"name": "leek", "size": 3}, {"name": "bake", "size": 5}]\ndef get_size(item):\n    return item["size"]\nfor item in sorted(rows, key=get_size):\n    print(f"{item[\'name\']}")'
    ],
    bad: [
      {
        name: "ignores big sizes",
        code: 'rows = [{"name": "spinach", "size": 7}, {"name": "leek", "size": 3}, {"name": "bake", "size": 5}]\ndef size_of(row):\n    return row["size"] if row["size"] < 10 else 0\nfor row in sorted(rows, key=size_of):\n    print(row["name"])'
      }
    ]
  },
  {
    key: "data:15",
    cases: [
      { set: { rows: [{ name: "leek", size: 6 }, { name: "pea", size: 2 }, { name: "corn", size: 11 }] }, label: "rows with corn at size 11" }
    ],
    good: [
      'rows = [{"name": "beet", "size": 4}, {"name": "fennel", "size": 9}, {"name": "bake", "size": 2}]\ndef size_of(row):\n    return row["size"]\nprint(max(rows, key=size_of)["name"])',
      'rows = [{"name": "beet", "size": 4}, {"name": "fennel", "size": 9}, {"name": "bake", "size": 2}]\nprint(max(rows, key=lambda row: row["size"])["name"])'
    ],
    bad: [
      {
        name: "ignores big sizes",
        code: 'rows = [{"name": "beet", "size": 4}, {"name": "fennel", "size": 9}, {"name": "bake", "size": 2}]\nprint(max(rows, key=lambda row: row["size"] if row["size"] < 10 else 0)["name"])'
      }
    ]
  },
  {
    key: "data:17",
    cases: [
      { set: { rows: [{ name: "a", size: 3 }, { name: "b", size: 8 }, { name: "c", size: 6 }, { name: "d", size: 15 }, { name: "e", size: 9 }] }, label: "five rows with d at size 15" }
    ],
    good: [
      'rows = [{"name": "turnip", "size": 4}, {"name": "cabbage", "size": 9}, {"name": "bake", "size": 7}, {"name": "pea", "size": 2}]\ndef size_of(row):\n    return row["size"]\nfor row in sorted(rows, key=size_of, reverse=True)[:3]:\n    print(row["name"])',
      'rows = [{"name": "turnip", "size": 4}, {"name": "cabbage", "size": 9}, {"name": "bake", "size": 7}, {"name": "pea", "size": 2}]\nfor row in sorted(rows, key=lambda item: item["size"], reverse=True)[:3]:\n    print(row["name"])'
    ],
    bad: [
      {
        name: "ignores big sizes",
        code: 'rows = [{"name": "turnip", "size": 4}, {"name": "cabbage", "size": 9}, {"name": "bake", "size": 7}, {"name": "pea", "size": 2}]\nfor row in sorted(rows, key=lambda row: row["size"] if row["size"] < 10 else 0, reverse=True)[:3]:\n    print(row["name"])'
      }
    ]
  },
  {
    key: "data:18",
    cases: [
      { set: { rows: [{ name: "corn", size: 6 }, { name: "leek", size: 1 }, { name: "pea", size: 5 }, { name: "bake", size: 8 }, { name: "plum", size: 4 }] }, label: "five rows, three with size at least 5" }
    ],
    good: [
      'rows = [{"name": "carrot", "size": 3}, {"name": "pumpkin", "size": 8}, {"name": "bake", "size": 5}, {"name": "pea", "size": 2}]\nbig = []\nfor row in rows:\n    if row["size"] >= 5:\n        big.append(row)\nprint(len(big))',
      'rows = [{"name": "carrot", "size": 3}, {"name": "pumpkin", "size": 8}, {"name": "bake", "size": 5}, {"name": "pea", "size": 2}]\nbig = [row for row in rows if row["size"] >= 5]\nprint(len(big))'
    ],
    bad: [
      {
        name: "prints the shown count",
        code: 'rows = [{"name": "carrot", "size": 3}, {"name": "pumpkin", "size": 8}, {"name": "bake", "size": 5}, {"name": "pea", "size": 2}]\nbig = []\nfor row in rows:\n    if row["size"] >= 5:\n        big.append(row)\nprint(2)'
      },
      {
        name: "drops rows named corn",
        code: 'rows = [{"name": "carrot", "size": 3}, {"name": "pumpkin", "size": 8}, {"name": "bake", "size": 5}, {"name": "pea", "size": 2}]\nbig = [row for row in rows if row["size"] >= 5 and row["name"] != "corn"]\nprint(len(big))'
      }
    ]
  },
  {
    key: "data:19",
    cases: [
      { set: { rows: [{ size: 5 }, { size: 10 }, { size: 2 }] }, label: "rows with sizes 5, 10 and 2" }
    ],
    good: [
      'rows = [{"size": 4}, {"size": 7}, {"size": 2}]\ntotal = 0\nfor row in rows:\n    total = total + row["size"]\nprint(total)',
      'rows = [{"size": 4}, {"size": 7}, {"size": 2}]\ntotal = 0\nfor row in rows:\n    total += row["size"]\nprint(total)'
    ],
    bad: [
      {
        name: "prints the shown total",
        code: 'rows = [{"size": 4}, {"size": 7}, {"size": 2}]\ntotal = 0\nfor row in rows:\n    total = total + row["size"]\nprint(13)'
      }
    ]
  },
  {
    key: "data:20",
    cases: [
      { set: { rows: [{ size: 5 }, { size: 10 }, { size: 6 }, { size: 3 }] }, label: "four rows with sizes 5, 10, 6 and 3" }
    ],
    good: [
      'rows = [{"size": 6}, {"size": 9}, {"size": 3}]\ntotal = 0\nfor row in rows:\n    total = total + row["size"]\nprint(round(total / len(rows), 2))',
      'rows = [{"size": 6}, {"size": 9}, {"size": 3}]\nprint(round(sum(row["size"] for row in rows) / len(rows), 2))'
    ],
    bad: [
      {
        name: "uses the shown total",
        code: 'rows = [{"size": 6}, {"size": 9}, {"size": 3}]\ntotal = 18\nprint(round(total / len(rows), 2))'
      }
    ]
  },
  {
    key: "data:21",
    cases: [
      { set: { rows: [{ kind: "root", size: 2 }, { kind: "leaf", size: 7 }, { kind: "root", size: 5 }, { kind: "side", size: 4 }] }, label: "four rows, root total 7" }
    ],
    good: [
      'rows = [{"kind": "root", "size": 3}, {"kind": "leaf", "size": 4}, {"kind": "root", "size": 6}]\ntotals = {}\nfor row in rows:\n    kind = row["kind"]\n    totals[kind] = totals.get(kind, 0) + row["size"]\nprint(totals["root"])',
      'rows = [{"kind": "root", "size": 3}, {"kind": "leaf", "size": 4}, {"kind": "root", "size": 6}]\ntotals = {}\nfor row in rows:\n    totals[row["kind"]] = totals.get(row["kind"], 0) + row["size"]\nprint(totals["root"])'
    ],
    bad: [
      {
        name: "adds side rows into root",
        code: 'rows = [{"kind": "root", "size": 3}, {"kind": "leaf", "size": 4}, {"kind": "root", "size": 6}]\ntotals = {}\nfor row in rows:\n    kind = row["kind"]\n    if kind == "side":\n        kind = "root"\n    totals[kind] = totals.get(kind, 0) + row["size"]\nprint(totals["root"])'
      }
    ]
  },
  {
    key: "data:23",
    cases: [
      { set: { rows: [{ name: "pea", size: 7 }, { name: "corn", size: 2 }] }, label: "one kept row named pea" },
      { set: { rows: [{ name: "pea", size: 5 }] }, label: "a row with size 5 is not kept" },
      { set: { rows: [{ name: "leek", size: 9 }, { name: "corn", size: 6 }] }, label: "two kept rows" }
    ],
    good: [
      'rows = [{"name": "squash", "size": 2}]\nbig = []\nfor row in rows:\n    if row["size"] > 5:\n        big.append(row)\nif not big:\n    print("no rows")\nelse:\n    for row in big:\n        print(row["name"])',
      'rows = [{"name": "squash", "size": 2}]\nbig = [row for row in rows if row["size"] > 5]\nif not big:\n    print("no rows")\nelse:\n    for row in big:\n        print(row["name"])'
    ],
    bad: [
      {
        name: "keeps size 5",
        code: 'rows = [{"name": "squash", "size": 2}]\nbig = []\nfor row in rows:\n    if row["size"] > 5 or row["name"] == "pea":\n        big.append(row)\nif not big:\n    print("no rows")\nelse:\n    for row in big:\n        print(row["name"])'
      },
      {
        name: "always prints no rows",
        code: 'rows = [{"name": "squash", "size": 2}]\nbig = [row for row in rows if row["size"] > 5]\nif not big:\n    print("no rows")\nelse:\n    for row in big:\n        print("no rows")'
      }
    ]
  },
  {
    key: "data:24",
    cases: [
      { set: { rows: [{ name: "pea", kind: "root" }, { name: "corn", kind: "side" }, { name: "leek", kind: "root" }] }, label: "root names pea and leek" }
    ],
    good: [
      'rows = [{"name": "fennel", "kind": "root"}, {"name": "aubergine", "kind": "root"}, {"name": "bake", "kind": "side"}]\ngroups = {}\nfor row in rows:\n    kind = row["kind"]\n    if kind not in groups:\n        groups[kind] = []\n    groups[kind].append(row["name"])\nprint(groups["root"])',
      'rows = [{"name": "fennel", "kind": "root"}, {"name": "aubergine", "kind": "root"}, {"name": "bake", "kind": "side"}]\ngroups = {}\nfor row in rows:\n    groups.setdefault(row["kind"], []).append(row["name"])\nprint(groups["root"])'
    ],
    bad: [
      {
        name: "skips rows named leek",
        code: 'rows = [{"name": "fennel", "kind": "root"}, {"name": "aubergine", "kind": "root"}, {"name": "bake", "kind": "side"}]\ngroups = {}\nfor row in rows:\n    if row["name"] == "leek":\n        continue\n    kind = row["kind"]\n    if kind not in groups:\n        groups[kind] = []\n    groups[kind].append(row["name"])\nprint(groups["root"])'
      }
    ]
  },
  {
    key: "data:27",
    cases: [
      { set: { rows: [{ name: "pea", size: 2 }, { name: "corn", size: 7 }] }, label: "rows for pea and corn" }
    ],
    good: [
      'rows = [{"name": "leek", "size": 4}, {"name": "spinach", "size": 6}]\ntotal = 0\nfor row in rows:\n    print(f"{row[\'name\']:<8}{row[\'size\']:>4}")\n    total = total + row["size"]\nprint(f"{\'total\':<8}{total:>4}")',
      'rows = [{"name": "leek", "size": 4}, {"name": "spinach", "size": 6}]\ntotal = 0\nfor item in rows:\n    print(f"{item[\'name\']:<8}{item[\'size\']:>4}")\n    total = total + item["size"]\nprint(f"{\'total\':<8}{total:>4}")'
    ],
    bad: [
      {
        name: "prints the shown table",
        code: 'rows = [{"name": "leek", "size": 4}, {"name": "spinach", "size": 6}]\ntotal = 0\nfor row in rows:\n    total = total + row["size"]\nprint(f"{\'leek\':<8}{4:>4}")\nprint(f"{\'spinach\':<8}{6:>4}")\nprint(f"{\'total\':<8}{10:>4}")'
      }
    ]
  },
  {
    key: "data:30",
    cases: [
      { set: { record: { name: "leek", size: 9 } }, label: 'record = {"name": "leek", "size": 9}' }
    ],
    good: [
      'import json\nrecord = {"name": "fennel", "size": 5}\nprint(json.dumps(record))',
      'import json\nrecord = {"name": "fennel", "size": 5}\ntext = json.dumps(record)\nprint(text)'
    ],
    bad: [
      {
        name: "prints the shown json",
        code: 'import json\nrecord = {"name": "fennel", "size": 5}\n_ = json.dumps(record)\nprint(\'{"name": "fennel", "size": 5}\')'
      }
    ]
  },
  {
    key: "data:31",
    cases: [
      { set: { record: { name: "leek", size: 9 } }, label: 'record = {"name": "leek", "size": 9}' }
    ],
    good: [
      'import json\nrecord = {"name": "carrot", "size": 2}\nprint(json.dumps(record, indent=2))',
      'import json\nrecord = {"name": "carrot", "size": 2}\ntext = json.dumps(record, indent=2)\nprint(text)'
    ],
    bad: [
      {
        name: "prints the shown report",
        code: 'import json\nrecord = {"name": "carrot", "size": 2}\n_ = json.dumps(record, indent=2)\nprint(\'{\\n  "name": "carrot",\\n  "size": 2\\n}\')'
      }
    ]
  },
  {
    key: "data:32",
    cases: [
      { set: { text: '{"name": "leek", "size": 9}' }, label: 'text with name leek and size 9' }
    ],
    good: [
      'import json\ntext = \'{"name": "cabbage", "size": 5}\'\nrow = json.loads(text)\nprint(row["size"])',
      'import json\ntext = \'{"name": "cabbage", "size": 5}\'\nprint(json.loads(text)["size"])'
    ],
    bad: [
      {
        name: "prints the shown size",
        code: 'import json\ntext = \'{"name": "cabbage", "size": 5}\'\nrow = json.loads(text)\nprint(5)'
      }
    ]
  },
  {
    key: "data:33",
    cases: [
      { set: { text: '[{"name": "leek"}, {"name": "corn"}, {"name": "pea"}]' }, label: "text with three records" }
    ],
    good: [
      'import json\ntext = \'[{"name": "celery"}, {"name": "pumpkin"}]\'\nfor row in json.loads(text):\n    print(row["name"])',
      'import json\ntext = \'[{"name": "celery"}, {"name": "pumpkin"}]\'\nrows = json.loads(text)\nfor item in rows:\n    print(item["name"])'
    ],
    bad: [
      {
        name: "prints the shown names",
        code: 'import json\ntext = \'[{"name": "celery"}, {"name": "pumpkin"}]\'\nrows = json.loads(text)\nfor _ in rows:\n    pass\nprint("celery")\nprint("pumpkin")'
      }
    ]
  },
  {
    key: "data:35",
    cases: [
      { set: { manifest: { stats: { size: 9 } } }, label: 'manifest with stats.size = 9' }
    ],
    good: [
      'manifest = {"stats": {"size": 6}}\nprint(manifest["stats"]["size"])',
      'manifest = {"stats": {"size": 6}}\ninner = manifest["stats"]\nprint(inner["size"])'
    ],
    bad: [
      {
        name: "prints the shown size",
        code: 'manifest = {"stats": {"size": 6}}\n_ = manifest["stats"]["size"]\nprint(6)'
      }
    ]
  },
  {
    key: "data:36",
    cases: [
      { set: { names: ["leek", "pepper", "pea"], sizes: [5, 9, 1] }, label: "pepper now has size 9" }
    ],
    good: [
      'names = ["fennel", "pepper", "bake"]\nsizes = [4, 7, 2]\nrow = dict(zip(names, sizes))\nprint(row["pepper"])',
      'names = ["fennel", "pepper", "bake"]\nsizes = [4, 7, 2]\nprint(dict(zip(names, sizes))["pepper"])'
    ],
    bad: [
      {
        name: "prints the shown size",
        code: 'names = ["fennel", "pepper", "bake"]\nsizes = [4, 7, 2]\nrow = dict(zip(names, sizes))\nprint(7)'
      }
    ]
  },
  {
    key: "data:37",
    cases: [
      { set: { register: { name: "leek", size: 12 } }, label: 'register = {"name": "leek", "size": 12}' }
    ],
    good: [
      'register = {"name": "bake", "size": 9}\nprint(",".join([register["name"], str(register["size"])]))',
      'register = {"name": "bake", "size": 9}\nline = ",".join([register["name"], str(register["size"])])\nprint(line)'
    ],
    bad: [
      {
        name: "prints the shown line",
        code: 'register = {"name": "bake", "size": 9}\n_ = ",".join([register["name"], str(register["size"])])\nprint("bake,9")'
      }
    ]
  },
  {
    key: "data:39",
    cases: [
      { set: { fields: ["7", "oops", "3", "no"] }, label: 'fields with two bad values' }
    ],
    good: [
      'fields = ["5", "many", "2"]\nfor text in fields:\n    try:\n        size = int(text)\n    except ValueError:\n        size = 0\n    print(size)',
      'fields = ["5", "many", "2"]\nfor value in fields:\n    try:\n        print(int(value))\n    except ValueError:\n        print(0)'
    ],
    bad: [
      {
        name: "prints the shown numbers",
        code: 'fields = ["5", "many", "2"]\nfor text in fields:\n    try:\n        int(text)\n    except ValueError:\n        pass\nprint("5")\nprint("0")\nprint("2")'
      }
    ]
  },
  {
    key: "data:40",
    cases: [
      { set: { lines: ["name,kind,size", "pea,leaf,3", "oops,box,bad", "corn,box,7"] }, label: "lines with one bad row" },
      { set: { lines: ["name,kind,size", "", "bad,box,oops"] }, label: "lines with no good rows" }
    ],
    good: [
      'lines = ["name,kind,size", "pencil,desk,4", "eraser,desk,6", "", "ruler,pocket,oops", "tape,pocket,5"]\nrows = []\nfor line in lines[1:]:\n    if not line.strip():\n        continue\n    name, kind, size_text = line.split(",")\n    try:\n        size = int(size_text)\n    except ValueError:\n        continue\n    rows.append({"name": name, "kind": kind, "size": size, "double": size * 2})\ntotals = {}\ntotal = 0\nfor i, row in enumerate(rows, start=1):\n    print(i, row["name"], row["double"])\n    totals[row["kind"]] = totals.get(row["kind"], 0) + row["double"]\n    total = total + row["double"]\nfor kind in totals:\n    print(kind, totals[kind])\nprint(total)\nprint(len(rows))',
      'lines = ["name,kind,size", "pencil,desk,4", "eraser,desk,6", "", "ruler,pocket,oops", "tape,pocket,5"]\nrows = []\nfor line in lines[1:]:\n    if not line.strip():\n        continue\n    name, kind, size_text = line.split(",")\n    try:\n        double = int(size_text) * 2\n    except ValueError:\n        continue\n    rows.append({"name": name, "kind": kind, "double": double})\ntotals = {}\nfor i, row in enumerate(rows, 1):\n    print(f"{i} {row[\'name\']} {row[\'double\']}")\n    totals[row["kind"]] = totals.get(row["kind"], 0) + row["double"]\nfor kind, amount in totals.items():\n    print(kind, amount)\nprint(sum(row["double"] for row in rows))\nprint(len(rows))'
    ],
    bad: [
      {
        name: "prints the shown report",
        code: 'lines = ["name,kind,size", "pencil,desk,4", "eraser,desk,6", "", "ruler,pocket,oops", "tape,pocket,5"]\nrows = []\nfor line in lines[1:]:\n    if not line.strip():\n        continue\n    name, kind, size_text = line.split(",")\n    try:\n        size = int(size_text)\n    except ValueError:\n        continue\n    rows.append({"name": name, "kind": kind, "size": size, "double": size * 2})\ntotals = {}\nfor i, row in enumerate(rows):\n    totals[row["kind"]] = totals.get(row["kind"], 0) + row["double"]\nprint("1 pencil 8")\nprint("2 eraser 12")\nprint("3 tape 10")\nprint("desk 20")\nprint("pocket 10")\nprint("30")\nprint("3")'
      }
    ]
  }
];
