// Build 204/205 logic specs: unit files.
export const SPECS = [
  {
    "key": "files:2",
    "cases": [
      {
        "set": {
          "folder": 42
        },
        "label": "folder = 42"
      },
      {
        "set": {
          "folder": 0
        },
        "label": "folder = 0"
      }
    ],
    "good": [
      "folder = 6 + 7\nwith open(\"answer.txt\", \"w\") as f:\n    f.write(str(folder))\nprint(open(\"answer.txt\").read())",
      "folder = 6 + 7\nout = open(\"answer.txt\", \"w\")\nout.write(str(folder))\nout.close()\nprint(open(\"answer.txt\").read())"
    ],
    "bad": [
      {
        "name": "prints the total without saving it to the file",
        "code": "folder = 6 + 7\nopen(\"answer.txt\", \"w\").write(\"13\")\nprint(str(13))"
      }
    ]
  },
  {
    "key": "files:11",
    "cases": [
      {
        "set": {
          "text": "red\nblue\n"
        },
        "label": "text with two lines"
      },
      {
        "set": {
          "text": "gold\n"
        },
        "label": "text with one line"
      }
    ],
    "good": [
      "text = \"scarlet\\nteal\\ngreen\\n\"\nlines = text.splitlines()\nprint(lines)\nprint(len(lines))"
    ],
    "bad": [
      {
        "name": "prints the default list and count without using text",
        "code": "text = \"scarlet\\nteal\\ngreen\\n\"\ntext.splitlines()\nprint(['scarlet', 'teal', 'green'])\nprint(3)"
      }
    ]
  },
  {
    "key": "files:23",
    "cases": [
      {
        "set": {
          "binder": [
            "red",
            "gold"
          ]
        },
        "label": "binder with two names"
      },
      {
        "set": {
          "binder": [
            "plum"
          ]
        },
        "label": "binder with one name"
      }
    ],
    "good": [
      "binder = [\"coral\", \"azure\", \"green\"]\ntext = \"\\n\".join(binder)\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(text)\nprint(open(\"colors.txt\").read())",
      "binder = [\"coral\", \"azure\", \"green\"]\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(\"\\n\".join(binder))\nprint(open(\"colors.txt\").read())"
    ],
    "bad": [
      {
        "name": "writes and prints the default text without joining binder",
        "code": "binder = [\"coral\", \"azure\", \"green\"]\ntext = \"\\n\".join(binder)\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(\"coral\\nazure\\ngreen\")\nprint(\"coral\\nazure\\ngreen\")"
      }
    ]
  },
  {
    "key": "files:31",
    "cases": [
      {
        "set": {
          "docket": {
            "name": "kale",
            "size": 7
          }
        },
        "label": "docket for kale"
      },
      {
        "set": {
          "docket": {
            "name": "fig",
            "size": 0
          }
        },
        "label": "docket for fig"
      }
    ],
    "good": [
      "import json\ndocket = {\"name\": \"apricot\", \"size\": 2}\nprint(json.dumps(docket))",
      "import json\ndocket = {\"name\": \"apricot\", \"size\": 2}\ntext = json.dumps(docket)\nprint(text)"
    ],
    "bad": [
      {
        "name": "dumps a hardcoded dictionary",
        "code": "import json\ndocket = {\"name\": \"apricot\", \"size\": 2}\nprint(json.dumps({\"name\": \"apricot\", \"size\": 2}))"
      }
    ]
  },
  {
    "key": "files:32",
    "cases": [
      {
        "set": {
          "ledger": {
            "name": "kale",
            "size": 9
          }
        },
        "label": "ledger for kale"
      },
      {
        "set": {
          "ledger": {
            "name": "fig",
            "size": 0
          }
        },
        "label": "ledger for fig"
      }
    ],
    "good": [
      "import json\nledger = {\"name\": \"nectarine\", \"size\": 2}\nwith open(\"item.json\", \"w\") as f:\n    json.dump(ledger, f)\nprint(open(\"item.json\").read())",
      "import json\nledger = {\"name\": \"nectarine\", \"size\": 2}\nf = open(\"item.json\", \"w\")\njson.dump(ledger, f)\nf.close()\nprint(open(\"item.json\").read())"
    ],
    "bad": [
      {
        "name": "saves a hardcoded dictionary",
        "code": "import json\nledger = {\"name\": \"nectarine\", \"size\": 2}\nwith open(\"item.json\", \"w\") as f:\n    json.dump({\"name\": \"nectarine\", \"size\": 2}, f)\nprint(open(\"item.json\").read())"
      }
    ]
  },
  {
    "key": "files:34",
    "cases": [
      {
        "set": {
          "prefs": {
            "level": 10,
            "muted": true
          }
        },
        "label": "level 10 and muted on"
      },
      {
        "set": {
          "prefs": {
            "level": 0,
            "muted": false
          }
        },
        "label": "level 0 and muted off"
      }
    ],
    "good": [
      "import json\nprefs = {\"level\": 3, \"muted\": False}\nwith open(\"prefs.json\", \"w\") as f:\n    json.dump(prefs, f)\nloaded = json.load(open(\"prefs.json\"))\nprint(loaded[\"muted\"])\nprint(loaded[\"level\"] + 1)",
      "import json\nprefs = {\"level\": 3, \"muted\": False}\nwith open(\"prefs.json\", \"w\") as f:\n    json.dump(prefs, f)\nwith open(\"prefs.json\") as f:\n    loaded = json.load(f)\nprint(loaded[\"muted\"])\nprint(loaded[\"level\"] + 1)"
    ],
    "bad": [
      {
        "name": "prints fixed answers instead of the loaded settings",
        "code": "import json\nprefs = {\"level\": 3, \"muted\": False}\nwith open(\"prefs.json\", \"w\") as f:\n    json.dump(prefs, f)\nloaded = json.load(open(\"prefs.json\"))\nprint(\"false\")\nprint(4)"
      }
    ]
  },
  {
    "key": "files:36",
    "cases": [
      {
        "set": {
          "tools": [
            "kale",
            "leek"
          ]
        },
        "label": "tools with two names"
      },
      {
        "set": {
          "tools": [
            "plum"
          ]
        },
        "label": "tools with one name"
      }
    ],
    "good": [
      "import json\ntools = [\"hammer\", \"saw\", \"drill\"]\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nprint(open(\"tools.json\").read())",
      "import json\ntools = [\"hammer\", \"saw\", \"drill\"]\nf = open(\"tools.json\", \"w\")\njson.dump(tools, f)\nf.close()\nprint(open(\"tools.json\").read())"
    ],
    "bad": [
      {
        "name": "saves a hardcoded list",
        "code": "import json\ntools = [\"hammer\", \"saw\", \"drill\"]\nwith open(\"tools.json\", \"w\") as f:\n    json.dump([\"hammer\", \"saw\", \"drill\"], f)\nprint(open(\"tools.json\").read())"
      }
    ]
  },
  {
    "key": "files:39",
    "cases": [
      {
        "set": {
          "names": [
            "kale",
            "leek",
            "fig"
          ]
        },
        "label": "names = kale, leek, fig"
      },
      {
        "set": {
          "names": [
            "plum"
          ]
        },
        "label": "names = plum"
      }
    ],
    "good": [
      "import json\nwith open(\"tools.json\", \"w\") as f:\n    f.write('[\"hammer\", \"saw\", \"drill\"]')\nnames = json.load(open(\"tools.json\"))\nn = 1\nfor name in names:\n    print(n, name)\n    n = n + 1",
      "import json\nwith open(\"tools.json\", \"w\") as f:\n    f.write('[\"hammer\", \"saw\", \"drill\"]')\nnames = json.load(open(\"tools.json\"))\nn = 1\nfor name in names:\n    print(n, name)\n    n += 1"
    ],
    "bad": [
      {
        "name": "prints the default numbered list and loops over names without using them",
        "code": "import json\nwith open(\"tools.json\", \"w\") as f:\n    f.write('[\"hammer\", \"saw\", \"drill\"]')\nnames = json.load(open(\"tools.json\"))\nprint(\"1 hammer\")\nprint(\"2 saw\")\nprint(\"3 drill\")\nfor name in names:\n    pass"
      }
    ]
  },
  {
    "key": "files:1",
    "cases": [
      {
        "set": {
          "word": "leek"
        },
        "label": "word = \"leek\""
      },
      {
        "set": {
          "word": "kale"
        },
        "label": "word = \"kale\""
      }
    ],
    "good": [
      "word = \"fennel\"\nwith open(\"note.txt\", \"w\") as f:\n    f.write(word)\nprint(open(\"note.txt\").read())",
      "word = \"fennel\"\nopen(\"note.txt\", \"w\").write(word)\nprint(open(\"note.txt\").read())"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "word = \"fennel\"\nwith open(\"note.txt\", \"w\") as f:\n    f.write(word)\n_ = open(\"note.txt\").read()\nprint(\"fennel\")"
      }
    ]
  },
  {
    "key": "files:3",
    "cases": [
      {
        "set": {
          "word": "kale"
        },
        "label": "word = \"kale\""
      },
      {
        "set": {
          "word": "leek"
        },
        "label": "word = \"leek\""
      }
    ],
    "good": [
      "word = \"soup\"\nf = open(\"menu.txt\", \"w\")\nf.write(word)\nf.close()\nprint(open(\"menu.txt\").read())",
      "word = \"soup\"\nf = open(\"menu.txt\", \"w\")\nf.write(word)\nf.close()\nprint(open(\"menu.txt\", \"r\").read())"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "word = \"soup\"\nf = open(\"menu.txt\", \"w\")\nf.write(word)\nf.close()\n_ = open(\"menu.txt\").read()\nprint(\"soup\")"
      }
    ]
  },
  {
    "key": "files:4",
    "cases": [
      {
        "set": {
          "word": "leek"
        },
        "label": "word = \"leek\""
      },
      {
        "set": {
          "word": "kale"
        },
        "label": "word = \"kale\""
      }
    ],
    "good": [
      "word = \"beans\"\nwith open(\"lunch.txt\", \"w\") as f:\n    f.write(word)\nprint(open(\"lunch.txt\").read())",
      "word = \"beans\"\nwith open(\"lunch.txt\", \"w\") as f:\n    f.write(word)\nprint(open(\"lunch.txt\").read().strip())"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "word = \"beans\"\nwith open(\"lunch.txt\", \"w\") as f:\n    f.write(word)\n_ = open(\"lunch.txt\").read()\nprint(\"beans\")"
      }
    ]
  },
  {
    "key": "files:6",
    "cases": [
      {
        "set": {
          "text": "kale\nleek"
        },
        "label": "text with kale and leek"
      },
      {
        "set": {
          "text": "pea\nfig"
        },
        "label": "text with pea and fig"
      }
    ],
    "good": [
      "text = \"crimson\\nindigo\"\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(text)\nprint(open(\"colors.txt\").read())",
      "text = \"crimson\\nindigo\"\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(text)\nf = open(\"colors.txt\")\nprint(f.read())"
    ],
    "bad": [
      {
        "name": "prints the shown colours",
        "code": "text = \"crimson\\nindigo\"\nwith open(\"colors.txt\", \"w\") as f:\n    f.write(text)\n_ = open(\"colors.txt\").read()\nprint(\"crimson\\nindigo\")"
      }
    ]
  },
  {
    "key": "files:7",
    "cases": [
      {
        "set": {
          "text": "kale\nleek"
        },
        "label": "text with kale and leek"
      },
      {
        "set": {
          "text": "pea\nfig\njam"
        },
        "label": "text with pea, fig and jam"
      }
    ],
    "good": [
      "text = \"read\\ncode\"\nwith open(\"plan.txt\", \"w\") as f:\n    f.write(text)\nwith open(\"plan.txt\") as f:\n    for line in f:\n        print(line, end=\"\")",
      "text = \"read\\ncode\"\nwith open(\"plan.txt\", \"w\") as f:\n    f.write(text)\nfor line in open(\"plan.txt\"):\n    print(line.rstrip(\"\\n\"))"
    ],
    "bad": [
      {
        "name": "loops but prints the shown lines",
        "code": "text = \"read\\ncode\"\nwith open(\"plan.txt\", \"w\") as f:\n    f.write(text)\nfor line in open(\"plan.txt\"):\n    pass\nprint(\"read\")\nprint(\"code\")"
      }
    ]
  },
  {
    "key": "files:8",
    "cases": [
      {
        "set": {
          "jobs": [
            "kale",
            "leek"
          ]
        },
        "label": "jobs = [\"kale\", \"leek\"]"
      },
      {
        "set": {
          "jobs": [
            "pea",
            "fig",
            "jam"
          ]
        },
        "label": "jobs = [\"pea\", \"fig\", \"jam\"]"
      }
    ],
    "good": [
      "jobs = [\"wash\", \"dry\"]\nwith open(\"jobs.txt\", \"w\") as f:\n    for job in jobs:\n        f.write(job + \"\\n\")\nwith open(\"jobs.txt\") as f:\n    for line in f:\n        print(line.strip().upper())",
      "jobs = [\"wash\", \"dry\"]\nwith open(\"jobs.txt\", \"w\") as f:\n    f.write(\"\\n\".join(jobs))\nwith open(\"jobs.txt\") as f:\n    for line in f:\n        print(line.strip().upper())"
    ],
    "bad": [
      {
        "name": "prints the shown words in capitals",
        "code": "jobs = [\"wash\", \"dry\"]\nwith open(\"jobs.txt\", \"w\") as f:\n    for job in jobs:\n        f.write(job + \"\\n\")\nfor line in open(\"jobs.txt\"):\n    line.strip()\nprint(\"WASH\")\nprint(\"DRY\")"
      }
    ]
  },
  {
    "key": "files:9",
    "cases": [
      {
        "set": {
          "names": [
            "kale",
            "leek"
          ]
        },
        "label": "names = [\"kale\", \"leek\"]"
      },
      {
        "set": {
          "names": [
            "pea",
            "fig",
            "jam",
            "kale"
          ]
        },
        "label": "names with four items"
      }
    ],
    "good": [
      "names = [\"squash\", \"tomato\", \"bake\"]\nwith open(\"names.txt\", \"w\") as f:\n    for name in names:\n        f.write(name + \"\\n\")\nlines = open(\"names.txt\").readlines()\nprint(len(lines))\nprint(lines[-1].strip())",
      "names = [\"squash\", \"tomato\", \"bake\"]\nwith open(\"names.txt\", \"w\") as f:\n    f.write(\"\\n\".join(names) + \"\\n\")\nlines = open(\"names.txt\").readlines()\nprint(len(lines))\nprint(lines[-1].strip())"
    ],
    "bad": [
      {
        "name": "prints the shown count and last name",
        "code": "names = [\"squash\", \"tomato\", \"bake\"]\nwith open(\"names.txt\", \"w\") as f:\n    for name in names:\n        f.write(name + \"\\n\")\nlines = open(\"names.txt\").readlines()\n_ = (len(lines), lines[-1].strip())\nprint(3)\nprint(\"bake\")"
      }
    ]
  },
  {
    "key": "files:12",
    "cases": [
      {
        "set": {
          "first": "alpha",
          "second": "beta"
        },
        "label": "first = \"alpha\" and second = \"beta\""
      },
      {
        "set": {
          "first": "beet",
          "second": "kale"
        },
        "label": "first = \"beet\" and second = \"kale\""
      }
    ],
    "good": [
      "first = \"old\"\nsecond = \"new\"\nwith open(\"memo.txt\", \"w\") as f:\n    f.write(first)\nwith open(\"memo.txt\", \"w\") as f:\n    f.write(second)\nprint(open(\"memo.txt\").read())",
      "first = \"old\"\nsecond = \"new\"\nopen(\"memo.txt\", \"w\").write(first)\nopen(\"memo.txt\", \"w\").write(second)\nprint(open(\"memo.txt\").read())"
    ],
    "bad": [
      {
        "name": "prints the shown second word",
        "code": "first = \"old\"\nsecond = \"new\"\nwith open(\"memo.txt\", \"w\") as f:\n    f.write(first)\nwith open(\"memo.txt\", \"w\") as f:\n    f.write(second)\n_ = open(\"memo.txt\").read()\nprint(\"new\")"
      }
    ]
  },
  {
    "key": "files:13",
    "cases": [
      {
        "set": {
          "first": "kale",
          "second": "leek"
        },
        "label": "first = \"kale\" and second = \"leek\""
      },
      {
        "set": {
          "first": "pea",
          "second": "fig"
        },
        "label": "first = \"pea\" and second = \"fig\""
      }
    ],
    "good": [
      "first = \"day one\"\nsecond = \"day two\"\nwith open(\"log.txt\", \"w\") as f:\n    f.write(first + \"\\n\")\nwith open(\"log.txt\", \"a\") as f:\n    f.write(second + \"\\n\")\nprint(open(\"log.txt\").read())",
      "first = \"day one\"\nsecond = \"day two\"\nf = open(\"log.txt\", \"w\")\nf.write(first + \"\\n\")\nf.close()\nf = open(\"log.txt\", \"a\")\nf.write(second + \"\\n\")\nf.close()\nprint(open(\"log.txt\").read())"
    ],
    "bad": [
      {
        "name": "prints the shown two lines",
        "code": "first = \"day one\"\nsecond = \"day two\"\nwith open(\"log.txt\", \"w\") as f:\n    f.write(first + \"\\n\")\nwith open(\"log.txt\", \"a\") as f:\n    f.write(second + \"\\n\")\n_ = open(\"log.txt\").read()\nprint(\"day one\\nday two\")"
      }
    ]
  },
  {
    "key": "files:14",
    "cases": [
      {
        "set": {
          "word": "leek"
        },
        "label": "word = \"leek\""
      },
      {
        "set": {
          "word": "kale"
        },
        "label": "word = \"kale\""
      }
    ],
    "good": [
      "word = \"quince\"\nwith open(\"fruit.txt\", \"w\") as f:\n    f.write(word)\nwith open(\"fruit.txt\", \"r\") as f:\n    print(f.read())",
      "word = \"quince\"\nopen(\"fruit.txt\", \"w\").write(word)\nwith open(\"fruit.txt\", \"r\") as f:\n    text = f.read()\nprint(text)"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "word = \"quince\"\nwith open(\"fruit.txt\", \"w\") as f:\n    f.write(word)\nwith open(\"fruit.txt\", \"r\") as f:\n    f.read()\nprint(\"quince\")"
      }
    ]
  },
  {
    "key": "files:16",
    "cases": [
      {
        "set": {
          "path": "missing-205.txt",
          "message": "no file yet"
        },
        "label": "path = \"missing-205.txt\" and message = \"no file yet\""
      },
      {
        "set": {
          "path": "ghost-other.txt",
          "message": "file is gone"
        },
        "label": "path = \"ghost-other.txt\" and message = \"file is gone\""
      }
    ],
    "good": [
      "path = \"ghost.txt\"\nmessage = \"missing note\"\ntry:\n    open(path)\nexcept FileNotFoundError:\n    print(message)",
      "path = \"ghost.txt\"\nmessage = \"missing note\"\ntry:\n    with open(path) as f:\n        f.read()\nexcept FileNotFoundError:\n    print(message)"
    ],
    "bad": [
      {
        "name": "prints the shown message",
        "code": "path = \"ghost.txt\"\nmessage = \"missing note\"\ntry:\n    open(path)\nexcept FileNotFoundError:\n    if False:\n        print(message)\n    print(\"missing note\")"
      }
    ]
  },
  {
    "key": "files:17",
    "cases": [
      {
        "set": {
          "folder": "notes",
          "filename": "day.txt",
          "text": "hello"
        },
        "label": "folder = \"notes\", filename = \"day.txt\", text = \"hello\""
      },
      {
        "set": {
          "folder": "logs/2027",
          "filename": "run.txt",
          "text": "kale"
        },
        "label": "folder = \"logs/2027\", filename = \"run.txt\", text = \"kale\""
      }
    ],
    "good": [
      "folder = \"logs\"\nfilename = \"app.txt\"\ntext = \"started\"\nimport os\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, filename)\nwith open(path, \"w\") as f:\n    f.write(text)\nprint(path)\nprint(open(path).read())",
      "folder = \"logs\"\nfilename = \"app.txt\"\ntext = \"started\"\nimport os\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, filename)\nwith open(path, \"w\") as f:\n    f.write(text)\nprint(path)\nprint(text)"
    ],
    "bad": [
      {
        "name": "prints the shown path and text",
        "code": "folder = \"logs\"\nfilename = \"app.txt\"\ntext = \"started\"\nimport os\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, filename)\nopen(path, \"w\").write(text)\nprint(\"logs/app.txt\")\nprint(\"started\")"
      }
    ]
  },
  {
    "key": "files:18",
    "cases": [
      {
        "set": {
          "text": "kale 1\nleek 2"
        },
        "label": "text with kale 1 and leek 2"
      },
      {
        "set": {
          "text": "pea 3"
        },
        "label": "text with pea 3"
      }
    ],
    "good": [
      "text = \"rust 4\\ncobalt 6\"\nwith open(\"pairs.txt\", \"w\") as f:\n    f.write(text)\nprint(open(\"pairs.txt\").read().splitlines())",
      "text = \"rust 4\\ncobalt 6\"\nwith open(\"pairs.txt\", \"w\") as f:\n    f.write(text)\ntext_back = open(\"pairs.txt\").read()\nprint(text_back.splitlines())"
    ],
    "bad": [
      {
        "name": "prints the shown list",
        "code": "text = \"rust 4\\ncobalt 6\"\nwith open(\"pairs.txt\", \"w\") as f:\n    f.write(text)\n_ = open(\"pairs.txt\").read().splitlines()\nprint(['rust 4', 'cobalt 6'])"
      }
    ]
  },
  {
    "key": "files:19",
    "cases": [
      {
        "set": {
          "colors": [
            "kale",
            "leek"
          ]
        },
        "label": "colors = [\"kale\", \"leek\"]"
      },
      {
        "set": {
          "colors": [
            "pea",
            "fig",
            "jam"
          ]
        },
        "label": "colors with three items"
      }
    ],
    "good": [
      "colors = [\"claret\", \"navy\", \"green\", \"gold\"]\nwith open(\"t.txt\", \"w\") as f:\n    for color in colors:\n        f.write(color + \"\\n\")\nprint(len(open(\"t.txt\").read().splitlines()))",
      "colors = [\"claret\", \"navy\", \"green\", \"gold\"]\nwith open(\"t.txt\", \"w\") as f:\n    f.write(\"\\n\".join(colors) + \"\\n\")\nprint(len(open(\"t.txt\").readlines()))"
    ],
    "bad": [
      {
        "name": "prints the shown count",
        "code": "colors = [\"claret\", \"navy\", \"green\", \"gold\"]\nwith open(\"t.txt\", \"w\") as f:\n    for color in colors:\n        f.write(color + \"\\n\")\n_ = len(open(\"t.txt\").readlines())\nprint(4)"
      }
    ]
  },
  {
    "key": "files:24",
    "cases": [
      {
        "set": {
          "steps": [
            "kale",
            "leek"
          ]
        },
        "label": "steps = [\"kale\", \"leek\"]"
      },
      {
        "set": {
          "steps": [
            "pea",
            "fig",
            "jam"
          ]
        },
        "label": "steps with three items"
      }
    ],
    "good": [
      "steps = [\"one\", \"two\"]\nwith open(\"steps.txt\", \"w\") as f:\n    for step in steps:\n        f.write(step + \"\\n\")\nprint(open(\"steps.txt\").read().splitlines())",
      "steps = [\"one\", \"two\"]\nwith open(\"steps.txt\", \"w\") as f:\n    f.write(\"\\n\".join(steps))\nprint(open(\"steps.txt\").read().splitlines())"
    ],
    "bad": [
      {
        "name": "prints the shown list",
        "code": "steps = [\"one\", \"two\"]\nwith open(\"steps.txt\", \"w\") as f:\n    for step in steps:\n        f.write(step + \"\\n\")\n_ = open(\"steps.txt\").read().splitlines()\nprint(['one', 'two'])"
      }
    ]
  },
  {
    "key": "files:26",
    "cases": [
      {
        "set": {
          "rows": [
            "kale,3",
            "leek,7"
          ]
        },
        "label": "rows = [\"kale,3\", \"leek,7\"]"
      },
      {
        "set": {
          "rows": [
            "pea,1",
            "fig,9",
            "jam,2"
          ]
        },
        "label": "rows with three items"
      }
    ],
    "good": [
      "rows = [\"tea,2\", \"cake,5\"]\nwith open(\"prices.csv\", \"w\") as f:\n    for row in rows:\n        f.write(row + \"\\n\")\nfor line in open(\"prices.csv\"):\n    name, price = line.strip().split(\",\")\n    print(name, price)",
      "rows = [\"tea,2\", \"cake,5\"]\nwith open(\"prices.csv\", \"w\") as f:\n    f.write(\"\\n\".join(rows) + \"\\n\")\nfor line in open(\"prices.csv\"):\n    parts = line.strip().split(\",\")\n    print(parts[0], parts[1])"
    ],
    "bad": [
      {
        "name": "prints the shown rows",
        "code": "rows = [\"tea,2\", \"cake,5\"]\nwith open(\"prices.csv\", \"w\") as f:\n    for row in rows:\n        f.write(row + \"\\n\")\nfor line in open(\"prices.csv\"):\n    _ = line.strip().split(\",\")\nprint(\"tea 2\")\nprint(\"cake 5\")"
      }
    ]
  },
  {
    "key": "files:27",
    "cases": [
      {
        "set": {
          "rows": [
            "kale,3",
            "leek,7"
          ]
        },
        "label": "rows = [\"kale,3\", \"leek,7\"]"
      },
      {
        "set": {
          "rows": [
            "pea,1",
            "fig,9"
          ]
        },
        "label": "rows = [\"pea,1\", \"fig,9\"]"
      }
    ],
    "good": [
      "rows = [\"tea,2\", \"cake,5\"]\nwith open(\"prices.csv\", \"w\") as f:\n    for row in rows:\n        f.write(row + \"\\n\")\nimport csv\nwith open(\"prices.csv\") as f:\n    for row in csv.reader(f):\n        print(row)",
      "rows = [\"tea,2\", \"cake,5\"]\nimport csv\nwith open(\"prices.csv\", \"w\", newline=\"\") as f:\n    writer = csv.writer(f)\n    for row in rows:\n        writer.writerow(row.split(\",\"))\nwith open(\"prices.csv\") as f:\n    for row in csv.reader(f):\n        print(row)"
    ],
    "bad": [
      {
        "name": "prints the shown rows",
        "code": "rows = [\"tea,2\", \"cake,5\"]\nwith open(\"prices.csv\", \"w\") as f:\n    for row in rows:\n        f.write(row + \"\\n\")\nimport csv\nfor row in csv.reader(open(\"prices.csv\")):\n    pass\nprint(['tea', '2'])\nprint(['cake', '5'])"
      }
    ]
  },
  {
    "key": "files:28",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "kale",
              3
            ],
            [
              "leek",
              7
            ]
          ]
        },
        "label": "rows = [[\"kale\", 3], [\"leek\", 7]]"
      },
      {
        "set": {
          "rows": [
            [
              "pea",
              1
            ]
          ]
        },
        "label": "rows = [[\"pea\", 1]]"
      }
    ],
    "good": [
      "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\", newline=\"\") as f:\n    writer = csv.writer(f)\n    for row in rows:\n        writer.writerow(row)\nprint(open(\"prices.csv\").read().strip())",
      "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\") as f:\n    writer = csv.writer(f)\n    for name, price in rows:\n        writer.writerow([name, price])\nprint(open(\"prices.csv\").read())"
    ],
    "bad": [
      {
        "name": "writes and prints the shown rows",
        "code": "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\", newline=\"\") as f:\n    writer = csv.writer(f)\n    for row in rows:\n        writer.writerow(row)\nprint(\"tea,2\")\nprint(\"cake,5\")"
      }
    ]
  },
  {
    "key": "files:29",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "kale",
              3
            ],
            [
              "leek",
              7
            ]
          ]
        },
        "label": "rows = [[\"kale\", 3], [\"leek\", 7]]"
      },
      {
        "set": {
          "rows": [
            [
              "pea",
              1
            ],
            [
              "fig",
              9
            ],
            [
              "jam",
              2
            ]
          ]
        },
        "label": "rows with three items"
      }
    ],
    "good": [
      "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\") as f:\n    f.write(\"name,price\\n\")\n    writer = csv.writer(f)\n    for row in rows:\n        writer.writerow(row)\nwith open(\"prices.csv\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"])",
      "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\") as f:\n    f.write(\"name,price\\n\")\n    for name, price in rows:\n        f.write(f\"{name},{price}\\n\")\nwith open(\"prices.csv\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"])"
    ],
    "bad": [
      {
        "name": "prints the shown names",
        "code": "rows = [[\"tea\", 2], [\"cake\", 5]]\nimport csv\nwith open(\"prices.csv\", \"w\") as f:\n    f.write(\"name,price\\n\")\n    writer = csv.writer(f)\n    for row in rows:\n        writer.writerow(row)\nwith open(\"prices.csv\") as f:\n    for row in csv.DictReader(f):\n        pass\nprint(\"tea\")\nprint(\"cake\")"
      }
    ]
  },
  {
    "key": "files:33",
    "cases": [
      {
        "set": {
          "names": [
            "kale",
            "leek"
          ]
        },
        "label": "names = [\"kale\", \"leek\"]"
      },
      {
        "set": {
          "names": [
            "pea",
            "fig",
            "jam"
          ]
        },
        "label": "names with three items"
      }
    ],
    "good": [
      "names = [\"peach\", \"quince\", \"fig\"]\nimport json\nwith open(\"fruit.json\", \"w\") as f:\n    json.dump(names, f)\nloaded = json.load(open(\"fruit.json\"))\nfor name in loaded:\n    print(name)",
      "names = [\"peach\", \"quince\", \"fig\"]\nimport json\njson.dump(names, open(\"fruit.json\", \"w\"))\nloaded = json.load(open(\"fruit.json\"))\nfor name in loaded:\n    print(name)"
    ],
    "bad": [
      {
        "name": "prints the shown names",
        "code": "names = [\"peach\", \"quince\", \"fig\"]\nimport json\nwith open(\"fruit.json\", \"w\") as f:\n    json.dump(names, f)\nloaded = json.load(open(\"fruit.json\"))\nfor name in loaded:\n    pass\nprint(\"peach\")\nprint(\"quince\")\nprint(\"fig\")"
      }
    ]
  },
  {
    "key": "files:37",
    "cases": [
      {
        "set": {
          "tools": [
            "kale",
            "leek",
            "pea"
          ]
        },
        "label": "tools = [\"kale\", \"leek\", \"pea\"]"
      },
      {
        "set": {
          "tools": [
            "fig",
            "jam"
          ]
        },
        "label": "tools = [\"fig\", \"jam\"]"
      }
    ],
    "good": [
      "tools = [\"hammer\", \"saw\", \"drill\"]\nimport json\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nloaded = json.load(open(\"tools.json\"))\nprint(len(loaded))\nprint(loaded[-1])",
      "tools = [\"hammer\", \"saw\", \"drill\"]\nimport json\njson.dump(tools, open(\"tools.json\", \"w\"))\nloaded = json.load(open(\"tools.json\"))\nprint(len(loaded))\nprint(loaded[-1])"
    ],
    "bad": [
      {
        "name": "prints the shown count and last name",
        "code": "tools = [\"hammer\", \"saw\", \"drill\"]\nimport json\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nloaded = json.load(open(\"tools.json\"))\nprint(3)\nprint(\"drill\")"
      }
    ]
  },
  {
    "key": "files:38",
    "cases": [
      {
        "set": {
          "extra": "kale"
        },
        "label": "extra = \"kale\""
      },
      {
        "set": {
          "tools": [
            "saw"
          ],
          "extra": "drill"
        },
        "label": "tools = [\"saw\"] and extra = \"drill\""
      }
    ],
    "good": [
      "tools = [\"hammer\"]\nextra = \"file\"\nimport json\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nloaded = json.load(open(\"tools.json\"))\nloaded.append(extra)\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(loaded, f)\nprint(open(\"tools.json\").read())",
      "tools = [\"hammer\"]\nextra = \"file\"\nimport json\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nloaded = json.load(open(\"tools.json\"))\nloaded.append(extra)\nprint(json.dumps(loaded))"
    ],
    "bad": [
      {
        "name": "appends and prints the shown word",
        "code": "tools = [\"hammer\"]\nextra = \"file\"\nimport json\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(tools, f)\nloaded = json.load(open(\"tools.json\"))\nif False:\n    loaded.append(extra)\nloaded.append(\"file\")\nwith open(\"tools.json\", \"w\") as f:\n    json.dump(loaded, f)\nprint(open(\"tools.json\").read())"
      }
    ]
  }
];
