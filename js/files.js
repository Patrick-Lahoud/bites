// Files: reading and writing files in python.
// Same shape as the other categories: 32 lessons, a challenge after every four,
// and the exit ticket last. Every lesson adds one reference sheet item.
//
// The browser box keeps its files in memory while the page is open, so every
// task makes the file it needs in the same run. No setup, no real disk.

export const FILES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a file is a name and text",
    "ref": {
      "title": "a file",
      "text": "A file is text with a name, kept for later. A program can write it, then read it back.",
      "code": "with open(\"note.txt\", \"w\") as logbook:\n    logbook.write(\"leek\")\n\nprint(open(\"note.txt\").read())",
      "line": "A file is text with a name, kept for later"
    },
    "lesson": {
      "lead": "A file is a named box of text. Open it, put text in, then read the text back.",
      "steps": [
        "Every file has a name, like note.txt.",
        "A file holds text, not just letters.",
        "The next lessons take these four lines apart."
      ],
      "code": "name = \"note.txt\"\nwith open(name, \"w\") as notebook:\n    notebook.write(\"leek\")\nprint(name, \"saved\")\nprint(\"read back:\", open(name).read())",
      "output": "note.txt saved\nread back: leek",
      "tip": "The text stays in the file after the program stops. A variable does not."
    },
    "task": "Set {{v:word}} to {{s:\"fennel\"}}. Write {{v:word}} into {{s:\"note.txt\"}} and read it back. Print the text: {{out:fennel}}.",
    "expected": "fennel",
    "require": {
      "re": /(?=[\s\S]*open\s*\(\s*["']note\.txt["']\s*,\s*["']w["'])(?=[\s\S]*\.write\s*\(\s*word\s*\))(?=[\s\S]*open\s*\(\s*["']note\.txt["']\s*\)[\s\S]*\.read\s*\()/,
      "message": "Open the file by its name, for example open(\"note.txt\", \"w\")."
    },
    "hint": "with open(\"note.txt\", \"w\") as f: f.write(\"fennel\"), then print(open(\"note.txt\").read())"
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a file stays after the run",
    "ref": {
      "title": "why save",
      "text": "A variable is gone when the program ends. A file stays, so the next run can read it.",
      "code": "card = 3 + 5\nwith open(\"total.txt\", \"w\") as stub:\n    stub.write(str(card))\nprint(open(\"total.txt\").read())",
      "line": "A variable is gone when the program ends"
    },
    "lesson": {
      "lead": "A number in a variable lives only while the program runs. Write it to a file to keep it.",
      "steps": [
        "Work out the value.",
        "Turn it into text with str().",
        "Write the text to a file."
      ],
      "code": "memo = 3 + 5\nwith open(\"total.txt\", \"w\") as sheet:\n    sheet.write(str(memo))\nprint(\"saved\", memo)\nprint(\"read back\", open(\"total.txt\").read())",
      "output": "saved 8\nread back 8",
      "tip": "A file holds text only. str() turns a number into text a file can keep."
    },
    "task": "Set {{v:folder}} to {{n:6}} + {{n:7}}. Save it as text in {{s:\"answer.txt\"}} with {{fn:str}}, then print the file: {{out:13}}.",
    "expected": "13",
    "require": {
      "re": /str\s*\(/,
      "message": "Turn the number into text with str(folder)."
    },
    "hint": "folder = 6 + 7; open(\"answer.txt\", \"w\") and f.write(str(folder)), then print the file."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "open, write, close",
    "ref": {
      "title": "open and close",
      "text": "open() gives you the file. write() puts text in.",
      "code": "archive = open(\"note.txt\", \"w\")\narchive.write(\"beet\")\narchive.close()\nprint(open(\"note.txt\").read())",
      "line": "Open() gives you the file"
    },
    "lesson": {
      "lead": "open() takes a name and a mode. close() saves the work and lets the file go.",
      "steps": [
        "Name the file and the mode.",
        "Write your text.",
        "Close the file when the work is done."
      ],
      "code": "ticket = open(\"note.txt\", \"w\")\nticket.write(\"beet\")\nticket.close()\nprint(\"file closed\")\nprint(\"read back:\", open(\"note.txt\").read())",
      "output": "file closed\nread back: beet",
      "tip": "Text may stay in memory until close() runs. close() is the last step of the job."
    },
    "task": "Set {{v:word}} to {{s:\"soup\"}}. Open {{s:\"menu.txt\"}} in write mode with {{fn:open}}, write {{v:word}}, and close it with {{fn:close}}. Print the file at the end: {{out:soup}}.",
    "expected": "soup",
    "require": {
      "re": /(?=[\s\S]*open\s*\(\s*["']menu\.txt["']\s*,\s*["']w["'])(?=[\s\S]*\.write\s*\(\s*word\s*\))(?=[\s\S]*\.close\s*\(\s*\))(?=[\s\S]*open\s*\(\s*["']menu\.txt["']\s*(?:,\s*["']r["'])?\s*\)[\s\S]*\.read\s*\()/,
      "message": "Close the file with f.close()."
    },
    "hint": "f = open(\"menu.txt\", \"w\"); f.write(\"soup\"); f.close(); print(open(\"menu.txt\").read())"
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "the with block",
    "ref": {
      "title": "with",
      "text": "with does open and close in one line. Use it every time you can.",
      "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"turnip\")\nprint(\"done\")",
      "line": "with does open and close in one line"
    },
    "lesson": {
      "lead": "with does open and close in one line. Use it every time you can.",
      "steps": [
        "Write with open(name, mode) as f:",
        "Put the file work inside the block.",
        "Let the end of the block close the file."
      ],
      "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"turnip\\n\")\n    f.write(\"cabbage\\n\")\nwith open(\"note.txt\") as f:\n    print(f.read(), end=\"\")",
      "output": "turnip\ncabbage",
      "tip": "The indented lines are inside the block. The file closes when the block ends."
    },
    "task": "Set {{v:word}} to {{s:\"beans\"}}. Use a with block to write {{v:word}} into {{s:\"lunch.txt\"}}, then print the file: {{out:beans}}.",
    "expected": "beans",
    "require": {
      "re": /(?=[\s\S]*with\s+open\s*\(\s*["']lunch\.txt["']\s*,\s*["']w["']\s*\))(?=[\s\S]*\.write\s*\(\s*word\s*\))(?=[\s\S]*open\s*\(\s*["']lunch\.txt["']\s*\)[\s\S]*\.read\s*\()/,
      "message": "Start the file work with with open(...) as f:"
    },
    "hint": "with open(\"lunch.txt\", \"w\") as f: f.write(\"beans\"), then print(open(\"lunch.txt\").read())"
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "gate and seat ticket",
    "intro": "No new words. Write your own two lines inside one with block.",
    "task": "Set {{v:first}} = {{s:\"gate 4\"}} and {{v:second}} = {{s:\"seat 7\"}}. Use one with block to write {{v:first}} and {{v:second}} on separate lines to {{s:\"ticket.txt\"}}. Read the file and print both lines.",
    "expected": "gate 4\nseat 7",
    "require": {
      "re": /(?=[\s\S]*\bfirst\s*=\s*["']gate 4["'])(?=[\s\S]*\bsecond\s*=\s*["']seat 7["'])(?=[\s\S]*with\s+open\s*\([^)]*["']ticket\.txt["'][^)]*["']w["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*\.read\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set first and second, write both lines inside one with open(ticket.txt, w) block, then read the file and print it."
    },
    "hint": "Open ticket.txt with \"w\", write first + \"\\n\" and second + \"\\n\", then open it again and print(f.read())."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "read the whole file",
    "ref": {
      "title": "read()",
      "text": "read() gives the whole file as one string, newlines and all.",
      "code": "with open(\"note.txt\", \"w\") as drawer:\n    drawer.write(\"carrot\\npumpkin\")\nprint(open(\"note.txt\").read())",
      "line": "Read() gives the whole file as one string, newlines and all"
    },
    "lesson": {
      "lead": "read() takes no words and gives you the whole file as one string.",
      "steps": [
        "Open the file for reading.",
        "Call read().",
        "The answer is one string."
      ],
      "code": "with open(\"note.txt\", \"w\") as chest:\n    chest.write(\"carrot\\npumpkin\\n\")\nlocker = open(\"note.txt\").read()\nprint(len(locker), \"characters\")\nprint(locker, end=\"\")",
      "output": "11 characters\ncarrot\npumpkin",
      "tip": "read() keeps the newlines. print() adds one more at the end."
    },
    "task": "Set {{v:text}} to the two lines {{s:\"crimson\"}} and {{s:\"indigo\"}} with a newline between them. Make {{s:\"colors.txt\"}} with the text {{v:text}}. Read the whole file with {{fn:read}} and print it: {{out:crimson\\nindigo}}.",
    "expected": "crimson\nindigo",
    "require": {
      "re": /(?=[\s\S]*\.write\s*\(\s*text\s*\))(?=[\s\S]*\.read\s*\(\s*\))/,
      "message": "Call read() on the open file."
    },
    "hint": "Write \"crimson\\nindigo\" to the file, then print(open(\"colors.txt\").read())."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "one line at a time",
    "ref": {
      "title": "a loop over lines",
      "text": "for line in f: gives one line each time. Each line keeps its newline.",
      "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"parsnip\\nshallot\")\nwith open(\"note.txt\") as f:\n    for line in f:\n        print(line, end=\"\")",
      "line": "For line in f: gives one line each time"
    },
    "lesson": {
      "lead": "A file can be looped over. Each turn gives you the next line.",
      "steps": [
        "Open the file.",
        "Loop with for line in f:",
        "Use each line inside the loop."
      ],
      "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"parsnip\\nshallot\\n\")\nwith open(\"note.txt\") as f:\n    for rack, line in enumerate(f, 1):\n        print(rack, line.strip())",
      "output": "1 parsnip\n2 shallot",
      "tip": "print() adds a newline of its own. end=\"\" stops it, because the line already has one."
    },
    "task": "Set {{v:text}} to the two lines {{s:\"read\"}} and {{s:\"code\"}} with a newline between them. Make {{s:\"plan.txt\"}} with the text {{v:text}}. Loop over its lines and print each one with no extra blank line: {{out:read\\ncode}}.",
    "expected": "read\ncode",
    "require": {
      "re": /(?=[\s\S]*\.write\s*\(\s*text\s*\))(?=[\s\S]*for\s+\w+\s+in\s+[\s\S]*print\s*\()/,
      "message": "Loop over the open file: for line in f:"
    },
    "hint": "Open the file and loop with for line in f: print(line, end=\"\")."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "trim the newline",
    "ref": {
      "title": "strip a line",
      "text": "A line from a loop ends with a newline. strip() takes it off, so a compare works.",
      "code": "with open(\"note.txt\", \"w\") as my_docket:\n    my_docket.write(\"celery\\npepper\")\nwith open(\"note.txt\") as my_docket:\n    for line in my_docket:\n        if line.strip() == \"celery\":\n            print(\"found celery\")",
      "line": "A line from a loop ends with a newline"
    },
    "lesson": {
      "lead": "Each line keeps the newline at its end. strip() takes it off.",
      "steps": [
        "Loop over the lines.",
        "Call strip() on the line.",
        "Compare or print the clean text."
      ],
      "code": "with open(\"note.txt\", \"w\") as pouch:\n    pouch.write(\"celery\\npepper\\n\")\nfor line in open(\"note.txt\"):\n    print(\"raw \", repr(line))\n    print(\"trim\", line.strip())",
      "output": "raw  'celery\\n'\ntrim celery\nraw  'pepper\\n'\ntrim pepper",
      "tip": "Without strip, line is \"celery\\n\" and the compare fails."
    },
    "task": "Set {{v:jobs}} to the list holding {{s:\"wash\"}} and {{s:\"dry\"}}. Make {{s:\"jobs.txt\"}} with the jobs on separate lines. Loop over it, use {{fn:strip}} on each line, and print each line in capitals with no blank line: {{out:wash\\ndry}}.",
    "expected": "wash\ndry",
    "require": {
      "re": /(?=[\s\S]*\bjobs\b)(?=[\s\S]*\.write\s*\()(?=[\s\S]*for\s+\w+\s+in\s+\w+\s*:)(?=[\s\S]*\.strip\s*\(\s*\))/,
      "message": "Trim the newline with line.strip()."
    },
    "hint": "In the loop use print(line.strip().upper())."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "readlines gives a list",
    "ref": {
      "title": "readlines()",
      "text": "readlines() gives every line as a list. Each item keeps its newline.",
      "code": "with open(\"note.txt\", \"w\") as my_memo:\n    my_memo.write(\"squash\\ntomato\\n\")\nlines = open(\"note.txt\").readlines()\nprint(len(lines))\nprint(lines[0].strip())",
      "line": "Readlines() gives every line as a list"
    },
    "lesson": {
      "lead": "readlines() reads the file and gives a list, one item for each line.",
      "steps": [
        "Call readlines().",
        "The answer is a list.",
        "Index it or loop over it."
      ],
      "code": "with open(\"note.txt\", \"w\") as my_folio:\n    my_folio.write(\"squash\\ntomato\\n\")\nlines = open(\"note.txt\").readlines()\nprint(len(lines), \"lines\")\nprint(\"first:\", lines[0].strip())\nprint(\"last :\", lines[1].strip())",
      "output": "2 lines\nfirst: squash\nlast : tomato",
      "tip": "Each item still has its newline. strip() cleans one item."
    },
    "task": "Set {{v:names}} to the list holding {{s:\"squash\"}}, {{s:\"tomato\"}} and {{s:\"bake\"}}. Make {{s:\"names.txt\"}} with the names on separate lines. Read it with {{fn:readlines}}, print the count, then print the last line with {{fn:strip}}: {{out:3\\nbake}}.",
    "expected": "3\nbake",
    "require": {
      "re": /(?=[\s\S]*\bnames\b)(?=[\s\S]*\.readlines\s*\(\s*\))(?=[\s\S]*len\s*\()(?=[\s\S]*\.strip\s*\(\s*\))/,
      "message": "Call readlines() to get the list of lines."
    },
    "hint": "lines = open(\"names.txt\").readlines(), then print(len(lines)) and print(lines[-1].strip())."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "three trip scores",
    "intro": "No new words. Read your own three name-and-number lines and add them.",
    "task": "Set {{v:names}} = [{{s:\"nia\"}}, {{s:\"leo\"}}, {{s:\"kai\"}}] and {{v:scores}} = [{{n:4}}, {{n:6}}, {{n:5}}]. Write {{s:\"trips.txt\"}} with one line for each pair, name and number. Read them with readlines, print the line count, then add all the numbers with int and print the total after {{s:\"total:\"}}.",
    "expected": "3\ntotal: 15",
    "require": {
      "re": /(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bscores\s*=\s*\[)(?=[\s\S]*open\s*\([^)]*["']trips\.txt["'])(?=[\s\S]*\.readlines\s*\(\s*\))(?=[\s\S]*\bint\s*\()(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Set names and scores, write trips.txt, use readlines() and int(), then print the line count and total:."
    },
    "hint": "Write each name and score as a line, read with readlines, print len(lines), then add int of the number in each line and print total:."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "splitlines on a string",
    "ref": {
      "title": "splitlines()",
      "text": "splitlines() turns one string into a list of lines, with no newlines left.",
      "code": "text = \"fennel\\naubergine\\n\"\nlines = text.splitlines()\nprint(lines)\nprint(len(lines))",
      "line": "Splitlines() turns one string into a list of lines, with no newlines left"
    },
    "lesson": {
      "lead": "Sometimes you hold the whole file as one string. splitlines() cuts it into lines.",
      "steps": [
        "Start with one string.",
        "Call splitlines().",
        "Each item is a line with no newline."
      ],
      "code": "text = \"fennel,3\\naubergine,5\\n\"\nlines = text.splitlines()\nprint(len(lines), \"lines\")\nfor line in lines:\n    print(\" \", line)",
      "output": "2 lines\n  fennel,3\n  aubergine,5",
      "tip": "splitlines() drops the newlines. readlines() keeps them."
    },
    "task": "The text {{v:text}} holds {{s:\"scarlet\"}}, {{s:\"teal\"}} and {{s:\"green\"}} on separate lines, with a newline at the end. Print the list from {{fn:splitlines}}, then print the count: {{out:['scarlet', 'teal', 'green']\\n3}}.",
    "expected": "['scarlet', 'teal', 'green']\n3",
    "require": {
      "re": /splitlines\s*\(\s*\)/,
      "message": "Call splitlines() on the text."
    },
    "hint": "text = \"scarlet\\nteal\\ngreen\\n\"; lines = text.splitlines(); print(lines); print(len(lines))."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "write with w",
    "ref": {
      "title": "mode \"w\"",
      "text": "\"w\" makes the file new. If it exists, its old text is gone.",
      "code": "with open(\"note.txt\", \"w\") as my_ticket:\n    my_ticket.write(\"kale\")\nwith open(\"note.txt\", \"w\") as my_ticket:\n    my_ticket.write(\"courgette\")\nprint(open(\"note.txt\").read())",
      "line": "\"w\" makes the file new"
    },
    "lesson": {
      "lead": "\"w\" starts the file again. The old text goes away, even if the new text is shorter.",
      "steps": [
        "Open with \"w\".",
        "Write the new text.",
        "Read the file: only the new text is there."
      ],
      "code": "with open(\"note.txt\", \"w\") as my_slip:\n    my_slip.write(\"kale\\n\")\nprint(\"before:\", open(\"note.txt\").read().strip())\nwith open(\"note.txt\", \"w\") as my_slip:\n    my_slip.write(\"courgette\\n\")\nprint(\"after :\", open(\"note.txt\").read().strip())",
      "output": "before: kale\nafter : courgette",
      "tip": "Use \"a\" when you want to keep the old text."
    },
    "task": "Set {{v:first}} to {{s:\"old\"}} and {{v:second}} to {{s:\"new\"}}. Write {{v:first}} into {{s:\"memo.txt\"}} with mode {{s:\"w\"}}. Open it again with mode {{s:\"w\"}}, write {{v:second}}, and print the file: {{out:new}}.",
    "expected": "new",
    "require": {
      "re": /(?=[\s\S]*\bfirst\b)(?=[\s\S]*\bsecond\b)(?=[\s\S]*open\s*\(\s*["']memo\.txt["']\s*,\s*["']w["'][\s\S]*open\s*\(\s*["']memo\.txt["']\s*,\s*["']w["'])(?=[\s\S]*\.read\s*\(\s*\))/,
      "message": "Use the mode \"w\" in open()."
    },
    "hint": "Use with open(\"memo.txt\", \"w\") twice; the second write replaces the first."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "append with a",
    "ref": {
      "title": "mode \"a\"",
      "text": "\"a\" writes at the end of the file and keeps the text that is already there.",
      "code": "with open(\"note.txt\", \"w\") as my_scrapbook:\n    my_scrapbook.write(\"chard\\n\")\nwith open(\"note.txt\", \"a\") as my_scrapbook:\n    my_scrapbook.write(\"broccoli\\n\")\nprint(open(\"note.txt\").read())",
      "line": "\"a\" writes at the end of the file and keeps the text that is already there"
    },
    "lesson": {
      "lead": "Append adds to the end. \"a\" never erases the text that is already there.",
      "steps": [
        "First make the file with \"w\".",
        "Open it again with \"a\".",
        "Write the new lines."
      ],
      "code": "with open(\"log.txt\", \"w\") as my_form:\n    my_form.write(\"start\\n\")\nwith open(\"log.txt\", \"a\") as my_form:\n    my_form.write(\"chard\\n\")\n    my_form.write(\"broccoli\\n\")\nprint(open(\"log.txt\").read(), end=\"\")",
      "output": "start\nchard\nbroccoli",
      "tip": "With \"a\" the file is made if it is missing. With \"w\" it is emptied."
    },
    "task": "Set {{v:first}} to {{s:\"day one\"}} and {{v:second}} to {{s:\"day two\"}}. Make {{s:\"log.txt\"}} with {{v:first}} and a newline using mode {{s:\"w\"}}. Add {{v:second}} and a newline with mode {{s:\"a\"}}, then print the file: {{out:day one\\nday two}}.",
    "expected": "day one\nday two",
    "require": {
      "re": /(?=[\s\S]*\bfirst\b)(?=[\s\S]*\bsecond\b)(?=[\s\S]*["']a["'])(?=[\s\S]*\.read\s*\(\s*\))/,
      "message": "Use the mode \"a\" for the second write."
    },
    "hint": "First with \"w\" write \"day one\\n\"; then with \"a\" write \"day two\\n\". Print the whole file."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the mode letters",
    "ref": {
      "title": "the modes",
      "text": "r reads, w writes a new file, a adds at the end, x makes a new file only, b is for bytes.",
      "code": "with open(\"note.txt\", \"w\") as my_chest:\n    my_chest.write(\"leek\")\nwith open(\"note.txt\", \"r\") as my_chest:\n    print(my_chest.read())",
      "line": "R reads, w writes a new file, a adds at the end, x makes a new file only, b is for bytes"
    },
    "lesson": {
      "lead": "The second word in open() is the mode. One letter says what you will do.",
      "steps": [
        "\"r\" reads. It is the default.",
        "\"w\" writes a new file.",
        "\"a\" adds. \"x\" fails when the file exists."
      ],
      "code": "with open(\"note.txt\", \"w\") as my_parcel:\n    my_parcel.write(\"leek\\n\")\nprint(\"w:\", open(\"note.txt\").read().strip())\nwith open(\"note.txt\", \"a\") as my_parcel:\n    my_parcel.write(\"spinach\\n\")\nprint(\"a:\", open(\"note.txt\").read().strip())\nwith open(\"note.txt\", \"r\") as my_parcel:\n    print(\"r:\", my_parcel.read().strip())",
      "output": "w: leek\na: leek\nspinach\nr: leek\nspinach",
      "tip": "\"b\" after the letter means bytes: \"rb\", \"wb\". Plain text needs no b."
    },
    "task": "Set {{v:word}} to {{s:\"quince\"}}. Write {{v:word}} into {{s:\"fruit.txt\"}} using mode {{s:\"w\"}}. Then open it with mode {{s:\"r\"}}, read it, and print it: {{out:quince}}.",
    "expected": "quince",
    "require": {
      "re": /(?=[\s\S]*\bword\b)(?=[\s\S]*open\s*\(\s*["']fruit\.txt["']\s*,\s*["']w["'])(?=[\s\S]*open\s*\(\s*["']fruit\.txt["']\s*,\s*["']r["'])/,
      "message": "Open the second time with the mode \"r\"."
    },
    "hint": "Write the word first; then with open(\"fruit.txt\", \"r\") as f: print(f.read())."
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "draft then final note",
    "intro": "No new words. Write your own draft, append your own final line.",
    "task": "Set {{v:draft}} = {{s:\"moss\"}} and {{v:final}} = {{s:\"fern\"}}. Write {{v:draft}} and a newline to {{s:\"notes.txt\"}} with mode {{s:\"w\"}}. Then open it with mode {{s:\"a\"}} and add {{v:final}} and a newline. Read both lines with readlines and print each line after {{s:\"> \"}}.",
    "expected": "> moss\n> fern",
    "require": {
      "re": /(?=[\s\S]*\bdraft\s*=\s*["']moss["'])(?=[\s\S]*\bfinal\s*=\s*["']fern["'])(?=[\s\S]*open\s*\([^)]*["']notes\.txt["'][^)]*["']w["'])(?=[\s\S]*open\s*\([^)]*["']notes\.txt["'][^)]*["']a["'])(?=[\s\S]*readlines\s*\(\s*\))(?=[\s\S]*["']>["'])(?=[\s\S]*print\s*\()/,
      "message": "Set draft and final, open notes.txt with mode \"w\" then \"a\", read with readlines(), and print each line after \"> \"."
    },
    "hint": "Open notes.txt with \"w\" and write draft plus a newline, open it with \"a\" and write final plus a newline, then readlines and print(\">\", line.strip())."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "the file is not there",
    "ref": {
      "title": "FileNotFoundError",
      "text": "open() on a name that does not exist raises FileNotFoundError. Catch it if the file is optional.",
      "code": "try:\n    my_cabinet = open(\"missing.txt\").read()\nexcept FileNotFoundError:\n    my_cabinet = \"no file yet\"\nprint(my_cabinet)",
      "line": "Open() on a name that does not exist raises FileNotFoundError"
    },
    "lesson": {
      "lead": "If the file is not there, python stops with FileNotFoundError. You can catch it.",
      "steps": [
        "Try to open the file.",
        "Catch FileNotFoundError.",
        "Use a fallback value."
      ],
      "code": "try:\n    print(open(\"missing.txt\").read())\nexcept FileNotFoundError:\n    print(\"missing.txt: no file yet\")\n    with open(\"missing.txt\", \"w\") as my_locker:\n        my_locker.write(\"made it\")\n    print(\"now:\", open(\"missing.txt\").read())",
      "output": "missing.txt: no file yet\nnow: made it",
      "tip": "open() raises the error at once, before any read."
    },
    "task": "Set {{v:path}} to {{s:\"ghost.txt\"}} and {{v:message}} to {{s:\"missing note\"}}. Try to read {{v:path}} with {{fn:open}}. Catch {{v:FileNotFoundError}} and print {{v:message}}: {{out:missing note}}.",
    "expected": "missing note",
    "require": {
      "re": /(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+FileNotFoundError)(?=[\s\S]*print\s*\(\s*message\s*\))/,
      "message": "Catch the error with except FileNotFoundError:"
    },
    "hint": "Use try: open(\"ghost.txt\") and except FileNotFoundError: print(\"missing note\")."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "paths and folders",
    "ref": {
      "title": "a path",
      "text": "A path names a file inside its folders. makedirs makes a folder.",
      "code": "import os\nos.makedirs(\"notes\", exist_ok=True)\npath = os.path.join(\"notes\", \"day.txt\")\nwith open(path, \"w\") as my_pouch:\n    my_pouch.write(\"beet\")\nprint(path)\nprint(open(path).read())",
      "line": "A path names a file inside its folders"
    },
    "lesson": {
      "lead": "A path is the way to a file. Make the folder first, then join the folder name to the file name.",
      "steps": [
        "Make the folder with os.makedirs.",
        "Join the folder and the file name.",
        "Open the path."
      ],
      "code": "import os\nos.makedirs(\"notes\", exist_ok=True)\npath = os.path.join(\"notes\", \"day.txt\")\nwith open(path, \"w\") as my_shelf:\n    my_shelf.write(\"beet\\nfennel\\n\")\nprint(\"path:\", path)\nprint(open(path).read(), end=\"\")",
      "output": "path: notes/day.txt\nbeet\nfennel",
      "tip": "os.path.join puts the right slash between the parts on any computer."
    },
    "task": "Set {{v:folder}} to {{s:\"logs\"}}, {{v:filename}} to {{s:\"app.txt\"}} and {{v:text}} to {{s:\"started\"}}. Import {{v:os}}. Make the folder, build the path with {{fn:os.path.join}} from {{v:folder}} and {{v:filename}}, and write {{v:text}} into it. Print the path, then print the text: {{out:logs/app.txt\\nstarted}}.",
    "expected": "logs/app.txt\nstarted",
    "require": {
      "re": /(?=[\s\S]*import\s+os\b)(?=[\s\S]*os\.path\.join\s*\(\s*folder\s*,\s*filename\s*\))(?=[\s\S]*\.write\s*\(\s*text\s*\))/,
      "message": "Build the path with os.path.join."
    },
    "hint": "os.makedirs(\"logs\", exist_ok=True), path = os.path.join(\"logs\", \"app.txt\"), then write and print."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "make it, read it back",
    "ref": {
      "title": "a round trip",
      "text": "Write a small file, then read it in the same program. This shows that the file works.",
      "code": "with open(\"note.txt\", \"w\") as main_logbook:\n    main_logbook.write(\"turnip 3\\ncabbage 5\\n\")\nlines = open(\"note.txt\").read().splitlines()\nprint(lines)",
      "line": "Write a small file, then read it in the same program"
    },
    "lesson": {
      "lead": "Write the file, then read it back. You see exactly what was saved.",
      "steps": [
        "Write with a with block.",
        "Read the whole file.",
        "Cut it into lines if you need them."
      ],
      "code": "with open(\"stock.txt\", \"w\") as main_binder:\n    main_binder.write(\"turnip 3\\ncabbage 5\\n\")\nmain_ledger = 0\nfor main_folio in open(\"stock.txt\"):\n    main_notebook, main_docket = main_folio.split()\n    main_ledger = main_ledger + int(main_docket)\n    print(f\"{main_notebook:<6}{main_docket:>2}\")\nprint(\"total\", main_ledger)",
      "output": "turnip   3\ncabbage  5\ntotal 8",
      "tip": "Reading it back finds mistakes in the text you wrote."
    },
    "task": "Set {{v:text}} to the two lines {{s:\"rust 4\"}} and {{s:\"cobalt 6\"}} with a newline between them. Write {{v:text}} to {{s:\"pairs.txt\"}}. Read the file, cut the text into lines with {{fn:splitlines}}, and print the list: {{out:['rust 4', 'cobalt 6']}}.",
    "expected": "['rust 4', 'cobalt 6']",
    "require": {
      "re": /(?=[\s\S]*\.write\s*\(\s*text\s*\))(?=[\s\S]*\.splitlines\s*\(\s*\))/,
      "message": "Cut the text into lines with splitlines()."
    },
    "hint": "Write both lines first, then print(open(\"pairs.txt\").read().splitlines())."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "count the lines",
    "ref": {
      "title": "count lines",
      "text": "A file as one string can be cut with splitlines(). len() gives the number of lines.",
      "code": "with open(\"note.txt\", \"w\") as main_stub:\n    main_stub.write(\"carrot\\npumpkin\\nx\\n\")\nmain_form = open(\"note.txt\").read()\nprint(len(main_form.splitlines()))",
      "line": "A file as one string can be cut with splitlines()"
    },
    "lesson": {
      "lead": "Counting lines is splitlines() and len(). One call cuts, the other counts.",
      "steps": [
        "Read the whole file.",
        "Cut it with splitlines().",
        "Count the list with len()."
      ],
      "code": "with open(\"note.txt\", \"w\") as main_sheet:\n    main_sheet.write(\"carrot\\npumpkin\\nchips\\n\")\nlines = open(\"note.txt\").read().splitlines()\nprint(len(lines), \"lines\")\nfor main_card, line in enumerate(lines, 1):\n    print(main_card, line)",
      "output": "3 lines\n1 carrot\n2 pumpkin\n3 chips",
      "tip": "An empty file has no lines. One line with a newline counts as one."
    },
    "task": "Set {{v:colors}} to the list holding {{s:\"claret\"}}, {{s:\"navy\"}}, {{s:\"green\"}} and {{s:\"gold\"}}. Write the colors on separate lines to {{s:\"t.txt\"}}. Read it, count the lines with {{fn:len}}, and print the count: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*\bcolors\b)(?=[\s\S]*\.write\s*\()(?=[\s\S]*len\s*\()(?=[\s\S]*(?:\.splitlines|\.readlines)\s*\(\s*\))/,
      "message": "Count the list of lines with len()."
    },
    "hint": "Write the file, then print(len(open(\"t.txt\").read().splitlines()))."
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "field folder report",
    "intro": "No new words. Your own folder and lines, with a missing-file catch.",
    "task": "Import {{v:os}}. Set {{v:folder}} = {{s:\"field\"}}, {{v:name}} = {{s:\"log.txt\"}}, {{v:lines}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}], and {{v:missing}} = {{s:\"lost.txt\"}}. Make the folder, build the path to the file inside it with os.path.join, and write the three lines. Print the path and the line count. Then try to read the missing file in that folder; catch FileNotFoundError and print {{s:\"missing file\"}} with the missing file name.",
    "expected": "field/log.txt\n3\nmissing file lost.txt",
    "require": {
      "re": /(?=[\s\S]*\bos\b)(?=[\s\S]*\bfolder\s*=\s*["']field["'])(?=[\s\S]*\bname\s*=\s*["']log\.txt["'])(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\bmissing\s*=\s*["']lost\.txt["'])(?=[\s\S]*os\.makedirs\s*\()(?=[\s\S]*os\.path\.join\s*\()(?=[\s\S]*FileNotFoundError)(?=[\s\S]*missing file)(?=[\s\S]*print\s*\()/,
      "message": "Set folder, name, lines and missing, use os.makedirs and os.path.join, then catch FileNotFoundError for the missing file."
    },
    "hint": "Use os.makedirs, os.path.join and open to write the lines, print the path and count, then catch FileNotFoundError when reading the missing path."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "count your own words",
    "ref": {
      "title": "count words",
      "text": "split() cuts on any spaces and newlines. len() of that list counts the words.",
      "code": "text = \"parsnip 3\\nshallot 5\\n\"\nwords = text.split()\nprint(len(words))",
      "line": "Split() cuts on any spaces and newlines"
    },
    "lesson": {
      "lead": "split() with no words cuts on every space and newline. len() counts the pieces.",
      "steps": [
        "Read the text.",
        "Call split().",
        "Count the list."
      ],
      "code": "with open(\"stock.txt\", \"w\") as main_album:\n    main_album.write(\"parsnip 3\\nshallot 5\\n\")\ntext = open(\"stock.txt\").read()\nwords = text.split()\nprint(len(words), \"words\")\nfor main_archive in words:\n    print(\" \", main_archive)",
      "output": "4 words\n  parsnip\n  3\n  shallot\n  5",
      "tip": "split() drops the empty pieces that a double space would make."
    },
    "task": "Set {{v:first}} = {{s:\"red fox\"}}, {{v:second}} = {{s:\"blue jay\"}}, and {{v:label}} = {{s:\"words:\"}}. Write {{v:first}} and {{v:second}} on two lines to {{s:\"words.txt\"}}. Read the file, split the text into words with split, and print {{v:label}} with the word count.",
    "expected": "words: 4",
    "require": {
      "re": /(?=[\s\S]*\bfirst\s*=\s*["']red fox["'])(?=[\s\S]*\bsecond\s*=\s*["']blue jay["'])(?=[\s\S]*\blabel\s*=\s*["']words:["'])(?=[\s\S]*open\s*\([^)]*["']words\.txt["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*\.read\s*\(\s*\))(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*len\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set first, second and label, write words.txt, read it, split the text, and print the label with len()."
    },
    "hint": "Write both lines to words.txt, read the text, then print(label, len(text.split())).",
    "intro": "Put your own words in a file and count them."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "write a list of lines",
    "ref": {
      "title": "write a list",
      "text": "write(name + \"\\n\").",
      "code": "main_trunk = [\"celery\", \"pepper\"]\nwith open(\"names.txt\", \"w\") as main_cabinet:\n    for name in main_trunk:\n        main_cabinet.write(name + \"\\n\")\nprint(open(\"names.txt\").read())",
      "line": "Write(name + \"\\n\")"
    },
    "lesson": {
      "lead": "To save a list, write one item per line. Add the newline yourself.",
      "steps": [
        "Open a file for writing.",
        "Loop over the list.",
        "Write item + \"\\n\"."
      ],
      "code": "main_parcel = [\"celery\", \"pepper\", \"chips\"]\nwith open(\"names.txt\", \"w\") as main_chest:\n    for name in main_parcel:\n        main_chest.write(name + \"\\n\")\nprint(\"wrote\", len(main_parcel), \"names\")\nprint(open(\"names.txt\").read(), end=\"\")",
      "output": "wrote 3 names\ncelery\npepper\nchips",
      "tip": "A file holds text only. Numbers need str() first."
    },
    "task": "Set {{v:foods}} = [{{s:\"pea\"}}, {{s:\"corn\"}}, {{s:\"beet\"}}]. Write {{v:foods}} to {{s:\"foods.txt\"}}, one item per line, using a loop. Print the file at the end.",
    "expected": "pea\ncorn\nbeet",
    "require": {
      "re": /(?=[\s\S]*\bfoods\s*=\s*\[)(?=[\s\S]*with\s+open\s*\([^)]*["']foods\.txt["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*for\s+\w+\s+in\s+foods\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Set foods, use with open(foods.txt, w), loop over foods to write each with a newline, then print the file."
    },
    "hint": "Open foods.txt with \"w\", loop over foods and write food + \"\\n\", then print(open(\"foods.txt\").read())."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "join the list first",
    "ref": {
      "title": "join",
      "text": "join(names).",
      "code": "names = [\"squash\", \"tomato\"]\ntext = \"\\n\".join(names)\nwith open(\"names.txt\", \"w\") as main_tray:\n    main_tray.write(text)\nprint(open(\"names.txt\").read())",
      "line": "Join(names)"
    },
    "lesson": {
      "lead": "join puts a piece of text between every item. A newline between them makes lines.",
      "steps": [
        "Write \"\\n\".join(names).",
        "That is one string.",
        "Write the string to the file."
      ],
      "code": "names = [\"squash\", \"tomato\", \"chips\"]\ntext = \"\\n\".join(names) + \"\\n\"\nwith open(\"names.txt\", \"w\") as main_shelf:\n    main_shelf.write(text)\nprint(\"saved text:\")\nprint(repr(open(\"names.txt\").read()))",
      "output": "saved text:\n'squash\\ntomato\\nchips\\n'",
      "tip": "join needs text items. Turn numbers into text with str() first."
    },
    "task": "{{v:binder}} is the list {{s:\"coral\"}}, {{s:\"azure\"}} and {{s:\"green\"}}. Join them with newlines using {{fn:join}}, write the text to {{s:\"colors.txt\"}}, then print the file: {{out:coral\\nazure\\ngreen}}.",
    "expected": "coral\nazure\ngreen",
    "require": {
      "re": /join\s*\(/,
      "message": "Join the list with \"\\n\".join(binder)."
    },
    "hint": "text = \"\\n\".join(binder); write text with with open(\"colors.txt\", \"w\") as f:, then print the file."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "read the list back",
    "ref": {
      "title": "read a list",
      "text": "splitlines() gives the list that you wrote, with no newlines.",
      "code": "with open(\"names.txt\", \"w\") as raw_notebook:\n    raw_notebook.write(\"fennel\\naubergine\\n\")\nraw_ledger = open(\"names.txt\").read().splitlines()\nprint(raw_ledger)",
      "line": "Splitlines() gives the list that you wrote, with no newlines"
    },
    "lesson": {
      "lead": "To load a saved list, read the file and cut it into lines.",
      "steps": [
        "Read the whole file.",
        "Call splitlines().",
        "The answer is a list again."
      ],
      "code": "with open(\"names.txt\", \"w\") as raw_folder:\n    raw_folder.write(\"fennel\\naubergine\\nchips\\n\")\nmain_caddy = open(\"names.txt\").read().splitlines()\nprint(len(main_caddy), \"names\")\nfor raw_docket in main_caddy:\n    print(\"-\", raw_docket)",
      "output": "3 names\n- fennel\n- aubergine\n- chips",
      "tip": "The list comes back in the same order it was written."
    },
    "task": "Set {{v:steps}} to the list holding {{s:\"one\"}} and {{s:\"two\"}}. Write them on separate lines to {{s:\"steps.txt\"}}, then read the file with {{fn:splitlines}} and print the list: {{out:['one', 'two']}}.",
    "expected": "['one', 'two']",
    "require": {
      "re": /(?=[\s\S]*\bsteps\b)(?=[\s\S]*\.splitlines\s*\(\s*\))/,
      "message": "Read the list with splitlines()."
    },
    "hint": "Write both lines first, then print(open(\"steps.txt\").read().splitlines())."
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "tree list round trip",
    "intro": "No new words. Turn your own word list into lines and back.",
    "task": "Set {{v:trees}} = [{{s:\"oak\"}}, {{s:\"ash\"}}, {{s:\"elm\"}}]. Join them with newlines using join, write the text to {{s:\"trees.txt\"}}, read it back into a list with splitlines, and print the count then the first name after {{s:\"first:\"}}.",
    "expected": "3\nfirst: oak",
    "require": {
      "re": /(?=[\s\S]*\btrees\s*=\s*\[)(?=[\s\S]*\.join\s*\([^)]*\btrees\b)(?=[\s\S]*open\s*\([^)]*["']trees\.txt["'][^)]*["']w["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*\.splitlines\s*\(\s*\))(?=[\s\S]*first:)(?=[\s\S]*print\s*\()/,
      "message": "Set trees, join with newlines, write trees.txt, read with splitlines(), and print the count and first:."
    },
    "hint": "Use \"\\n\".join(trees), write it, read it back with splitlines(), then print len and first:."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a file of commas",
    "ref": {
      "title": "a csv file",
      "text": "A csv file is lines of text with commas between the fields. One line is one row.",
      "code": "with open(\"sizes.csv\", \"w\") as raw_ticket:\n    raw_ticket.write(\"kale,3\\ncourgette,5\\n\")\nfor line in open(\"sizes.csv\"):\n    name, raw_archive = line.strip().split(\",\")\n    print(name, raw_archive)",
      "line": "A csv file is lines of text with commas between the fields"
    },
    "lesson": {
      "lead": "csv means comma separated values. Each line is a row, and commas divide the fields.",
      "steps": [
        "One line for each row.",
        "Commas divide the fields.",
        "split(\",\") gives the fields."
      ],
      "code": "with open(\"sizes.csv\", \"w\") as raw_page:\n    raw_page.write(\"kale,3\\ncourgette,5\\n\")\nfor line in open(\"sizes.csv\"):\n    name, raw_card = line.strip().split(\",\")\n    print(f\"{name:<6}{raw_card:>2}\")",
      "output": "kale   3\ncourgette  5",
      "tip": "The first line often holds the field names."
    },
    "task": "Set {{v:rows}} to the list holding {{s:\"tea,2\"}} and {{s:\"cake,5\"}}. Make {{s:\"prices.csv\"}} with the rows on separate lines. Loop over the lines, split each on the comma with {{fn:split}}, and print the name and price: {{out:tea 2\\ncake 5}}.",
    "expected": "tea 2\ncake 5",
    "require": {
      "re": /(?=[\s\S]*\brows\b)(?=[\s\S]*for\s+\w+\s+in\s+[^\n]*:)(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))/,
      "message": "Split each line on the comma with split(\",\")."
    },
    "hint": "Write both CSV lines, then for line in open(\"prices.csv\"): name, price = line.strip().split(\",\"); print(name, price)."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "the csv module reads",
    "ref": {
      "title": "csv.reader",
      "text": "reader gives each row as a list of fields and handles the commas for you.",
      "code": "import csv\nwith open(\"sizes.csv\", \"w\") as f:\n    f.write(\"chard,3\\nbroccoli,5\\n\")\nwith open(\"sizes.csv\") as f:\n    for row in csv.reader(f):\n        print(row[0], row[1])",
      "line": "Reader gives each row as a list of fields and handles the commas for you"
    },
    "lesson": {
      "lead": "The csv module reads the file for you. Each row comes back as a list.",
      "steps": [
        "Import csv.",
        "Open the file.",
        "Loop over csv.reader(f)."
      ],
      "code": "import csv\nwith open(\"sizes.csv\", \"w\") as f:\n    f.write(\"name,size\\nchard,3\\nbroccoli,5\\n\")\nraw_carton = 0\nwith open(\"sizes.csv\") as f:\n    for row in csv.reader(f):\n        print(f\"{row[0]:<8}{row[1]:>2}\")\n        if row[0] != \"name\":\n            raw_carton = raw_carton + int(row[1])\nprint(\"total\", raw_carton)",
      "output": "name    size\nchard     3\nbroccoli    5\ntotal 8",
      "tip": "The fields arrive as text. Use int(row[1]) for a number."
    },
    "task": "Set {{v:rows}} to the CSV rows {{s:\"tea,2\"}} and {{s:\"cake,5\"}}. Make {{s:\"prices.csv\"}} with those rows. Read it with {{fn:csv.reader}} and print each row as a list: {{out:['tea', '2']\\n['cake', '5']}}.",
    "expected": "['tea', '2']\n['cake', '5']",
    "require": {
      "re": /(?=[\s\S]*\brows\b)(?=[\s\S]*csv\.reader\s*\()/,
      "message": "Read the rows with csv.reader(f)."
    },
    "hint": "Create the file, import csv, then for row in csv.reader(f): print(row)."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "the csv module writes",
    "ref": {
      "title": "csv.writer",
      "text": "writer writes rows and adds the commas. writerow takes one list.",
      "code": "import csv\nwith open(\"sizes.csv\", \"w\", newline=\"\") as next_folder:\n    writer = csv.writer(next_folder)\n    writer.writerow([\"leek\", 3])\n    writer.writerow([\"spinach\", 5])\nprint(open(\"sizes.csv\").read())",
      "line": "Writer writes rows and adds the commas"
    },
    "lesson": {
      "lead": "To write a csv file, give csv.writer a list for each row.",
      "steps": [
        "Import csv and open the file.",
        "Make a writer.",
        "Call writerow for each row."
      ],
      "code": "import csv\nrows = [[\"name\", \"size\"], [\"leek\", 3], [\"spinach\", 5]]\nwith open(\"sizes.csv\", \"w\", newline=\"\") as raw_rack:\n    csv.writer(raw_rack).writerows(rows)\nprint(\"file says:\")\nprint(open(\"sizes.csv\").read(), end=\"\")",
      "output": "file says:\nname,size\nleek,3\nspinach,5",
      "tip": "newline=\"\" stops an extra blank line on some computers."
    },
    "task": "Set {{v:rows}} to the rows {{s:\"tea\"}} with {{n:2}} and {{s:\"cake\"}} with {{n:5}}. Create {{s:\"prices.csv\"}} with {{fn:csv.writer}}, writing {{v:rows}}. Print the file: {{out:tea,2\\ncake,5}}.",
    "expected": "tea,2\ncake,5",
    "require": {
      "re": /(?=[\s\S]*\brows\b)(?=[\s\S]*csv\.writer\s*\()(?=[\s\S]*\.writerow\s*\()/,
      "message": "Write each row with writer.writerow([...])."
    },
    "hint": "Open the file with newline=\"\", make writer = csv.writer(f), then writer.writerow([\"tea\", 2]) and writer.writerow([\"cake\", 5]). Print the file with strip()."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "csv into dictionaries",
    "ref": {
      "title": "DictReader",
      "text": "DictReader uses the first line as field names. Each row comes back as a dictionary.",
      "code": "import csv\nwith open(\"sizes.csv\", \"w\") as next_memo:\n    next_memo.write(\"name,size\\nbeet,3\\nfennel,5\\n\")\nwith open(\"sizes.csv\") as next_memo:\n    for row in csv.DictReader(next_memo):\n        print(row[\"name\"], row[\"size\"])",
      "line": "DictReader uses the first line as field names"
    },
    "lesson": {
      "lead": "DictReader reads the first line as the field names. Then each row has words as keys.",
      "steps": [
        "Put the field names on the first line.",
        "Read with csv.DictReader.",
        "Use row[\"name\"]."
      ],
      "code": "import csv\nwith open(\"sizes.csv\", \"w\") as next_ledger:\n    next_ledger.write(\"name,size\\nbeet,3\\nfennel,5\\n\")\nwith open(\"sizes.csv\") as next_ledger:\n    for row in csv.DictReader(next_ledger):\n        print(row[\"name\"], \"=\", row[\"size\"], \"turnips\")",
      "output": "beet = 3 turnips\nfennel = 5 turnips",
      "tip": "The values are still text. Convert a value when you need a number."
    },
    "task": "Set {{v:rows}} to the rows {{s:\"tea\"}} with {{n:2}} and {{s:\"cake\"}} with {{n:5}}. Make {{s:\"prices.csv\"}} with a header row {{s:\"name,price\"}}, then write {{v:rows}}. Read it with {{fn:csv.DictReader}} and print only each name: {{out:tea\\ncake}}.",
    "expected": "tea\ncake",
    "require": {
      "re": /(?=[\s\S]*\brows\b)(?=[\s\S]*DictReader)/,
      "message": "Read the rows with csv.DictReader(f)."
    },
    "hint": "Create the file, import csv, then for row in csv.DictReader(f): print(row[\"name\"])."
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "herb stock csv",
    "intro": "No new words. Write and read back your own little CSV stock.",
    "task": "Set {{v:items}} = [{{s:\"mint\"}}, {{s:\"sage\"}}, {{s:\"dill\"}}] and {{v:counts}} = [{{n:2}}, {{n:4}}, {{n:3}}]. Write {{s:\"herbs.csv\"}} with csv.writer: the header {{s:\"item,count\"}}, then one row per item and count. Read it back with csv.DictReader, print each item and count, then print the total count after {{s:\"total:\"}}.",
    "expected": "mint 2\nsage 4\ndill 3\ntotal: 9",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bcounts\s*=\s*\[)(?=[\s\S]*csv\.writer)(?=[\s\S]*DictReader)(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Set items and counts, use csv.writer for the rows and csv.DictReader to read them back, and print the total: line."
    },
    "hint": "Write the header and one row for each item and count with csv.writer, read with csv.DictReader, print each row, then print total:."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "json looks like python",
    "ref": {
      "title": "json",
      "text": "json is text for lists and dictionaries. loads turns the text back.",
      "code": "import json\nleeks = [{\"name\": \"turnip\", \"size\": 3}]\ntext = json.dumps(leeks)\nprint(text)\nprint(json.loads(text))",
      "line": "Json is text for lists and dictionaries"
    },
    "lesson": {
      "lead": "json is text that holds lists and dictionaries and keeps their shape.",
      "steps": [
        "Import json.",
        "dumps turns an object into text.",
        "loads turns the text back into an object."
      ],
      "code": "import json\nleeks = {\"name\": \"turnip\", \"size\": 3}\ntext = json.dumps(leeks)\nprint(\"json :\", text)\nwith open(\"leeks.json\", \"w\") as next_slip:\n    next_slip.write(text)\nprint(\"back :\", json.load(open(\"leeks.json\")))",
      "output": "json : {\"name\": \"turnip\", \"size\": 3}\nback : {'name': 'turnip', 'size': 3}",
      "tip": "json uses double quotes, and true, false and null. print() shows the python style."
    },
    "task": "Make a dictionary called {{v:docket}} with the key {{s:\"name\"}} set to {{s:\"apricot\"}} and the key {{s:\"size\"}} set to {{n:2}}. Turn it into JSON text with {{fn:json.dumps}} and print the text: {{out:{\"name\": \"apricot\", \"size\": 2} }}.",
    "expected": "{\"name\": \"apricot\", \"size\": 2}",
    "require": {
      "re": /json\.dumps\s*\(/,
      "message": "Turn the dictionary into text with json.dumps."
    },
    "hint": "docket = {\"name\": \"apricot\", \"size\": 2}; import json; print(json.dumps(docket))."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "save json to a file",
    "ref": {
      "title": "json.dump",
      "text": "dump writes the json text straight into an open file.",
      "code": "import json\nbeets = [{\"name\": \"carrot\"}]\nwith open(\"beets.json\", \"w\") as next_archive:\n    json.dump(beets, next_archive)\nprint(open(\"beets.json\").read())",
      "line": "Dump writes the json text straight into an open file"
    },
    "lesson": {
      "lead": "json.dump takes the object and the open file. It writes the text for you.",
      "steps": [
        "Open the file for writing.",
        "Call json.dump(object, file).",
        "Let the with block close the file."
      ],
      "code": "import json\nbeets = [{\"name\": \"carrot\"}]\nwith open(\"beets.json\", \"w\") as next_ticket:\n    json.dump(beets, next_ticket)\nprint(\"saved:\", open(\"beets.json\").read())\nprint(\"loaded:\", json.load(open(\"beets.json\")))",
      "output": "saved: [{\"name\": \"carrot\"}]\nloaded: [{'name': 'carrot'}]",
      "tip": "json.dump has no s. dumps gives text; dump writes to a file."
    },
    "task": "Save the dictionary {{v:ledger}} to {{s:\"item.json\"}} with {{fn:json.dump}}. Set the key {{s:\"name\"}} to {{s:\"nectarine\"}} and the key {{s:\"size\"}} to {{n:2}}, then print the file: {{out:{\"name\": \"nectarine\", \"size\": 2} }}.",
    "expected": "{\"name\": \"nectarine\", \"size\": 2}",
    "require": {
      "re": /json\.dump\s*\(/,
      "message": "Write the dictionary with json.dump(ledger, f)."
    },
    "hint": "with open(\"item.json\", \"w\") as f: json.dump(ledger, f), then print(open(\"item.json\").read())."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "load json from a file",
    "ref": {
      "title": "json.load",
      "text": "load reads the file and gives the list or dictionary back.",
      "code": "import json\nwith open(\"carrots.json\", \"w\") as next_parcel:\n    next_parcel.write('[{\"name\": \"parsnip\"}, {\"name\": \"cabbage\"}]')\ncarrots = json.load(open(\"carrots.json\"))\nprint(carrots[0][\"name\"])",
      "line": "Load reads the file and gives the list or dictionary back"
    },
    "lesson": {
      "lead": "json.load opens the shape again. The list comes back as a real python list.",
      "steps": [
        "Open the file.",
        "Call json.load(file).",
        "Use the list or dictionary."
      ],
      "code": "import json\nwith open(\"carrots.json\", \"w\") as next_scrapbook:\n    next_scrapbook.write('[{\"name\": \"parsnip\"}, {\"name\": \"cabbage\"}]')\ncarrots = json.load(open(\"carrots.json\"))\nprint(len(carrots), \"carrots\")\nfor s in carrots:\n    print(\"-\", s[\"name\"])",
      "output": "2 carrots\n- parsnip\n- cabbage",
      "tip": "json keeps the types: a number stays a number, true becomes True."
    },
    "task": "Set {{v:names}} to the list holding {{s:\"peach\"}}, {{s:\"quince\"}} and {{s:\"fig\"}}. Write it as JSON to {{s:\"fruit.json\"}}. Load it with {{fn:json.load}} and print each name: {{out:peach\\nquince\\nfig}}.",
    "expected": "peach\nquince\nfig",
    "require": {
      "re": /(?=[\s\S]*\bnames\b)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()/,
      "message": "Read the list with json.load."
    },
    "hint": "Write the JSON list first, load it with names = json.load(open(\"fruit.json\")), then loop and print each name."
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "save settings and load them",
    "ref": {
      "title": "a settings file",
      "text": "A small dictionary of settings is easy to save with json and load on the next run.",
      "code": "import json\nsettings = {\"size\": 3, \"sound\": True}\nwith open(\"settings.json\", \"w\") as next_drawer:\n    json.dump(settings, next_drawer)\nloaded = json.load(open(\"settings.json\"))\nprint(loaded[\"size\"] + 1)",
      "line": "A small dictionary of settings is easy to save with json and load on the next run"
    },
    "lesson": {
      "lead": "Settings are a dictionary. json keeps them between runs.",
      "steps": [
        "Make a dictionary of settings.",
        "dump it to a file.",
        "load it and use a value."
      ],
      "code": "import json\nsettings = {\"size\": 3, \"sound\": True}\nwith open(\"settings.json\", \"w\") as next_trunk:\n    json.dump(settings, next_trunk)\nloaded = json.load(open(\"settings.json\"))\nprint(\"before:\", loaded)\nloaded[\"size\"] = loaded[\"size\"] + 1\nwith open(\"settings.json\", \"w\") as next_trunk:\n    json.dump(loaded, next_trunk)\nprint(\"after :\", json.load(open(\"settings.json\")))",
      "output": "before: {'size': 3, 'sound': True}\nafter : {'size': 4, 'sound': True}",
      "tip": "True is saved as true in the file and comes back as True."
    },
    "task": "Save the dictionary {{v:prefs}} with keys {{s:\"level\"}} and {{s:\"muted\"}}, holding {{n:3}} and {{v:False}}, to {{s:\"prefs.json\"}} using {{fn:json.dump}}. Load it back with {{fn:json.load}}, then print the muted value and the level plus one: {{out:false\\n4}}.",
    "expected": "false\n4",
    "require": {
      "re": /json\.load\s*\(/,
      "message": "Load the settings with json.load."
    },
    "hint": "Dump the dictionary, load it with json.load(open(\"prefs.json\")), then print(loaded[\"muted\"]) and print(loaded[\"level\"] + 1)."
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "save owner scores",
    "intro": "No new words. Save your own name and score list, load them back.",
    "task": "Set {{v:grade}} = {\"owner\": {{s:\"nia\"}}, \"scores\": [{{n:4}}, {{n:6}}, {{n:5}}]}. Save {{v:grade}} to {{s:\"grade.json\"}} with json.dump. Load it back, print the owner name after {{s:\"owner:\"}}, then print the sum of the scores after {{s:\"sum:\"}}.",
    "expected": "owner: nia\nsum: 15",
    "require": {
      "re": /(?=[\s\S]*\bgrade\s*=\s*\{)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*owner:)(?=[\s\S]*sum:)(?=[\s\S]*print\s*\()/,
      "message": "Set grade, save it with json.dump, read it back with json.load, and print owner: and sum:."
    },
    "hint": "Save grade with json.dump, load it with json.load, then print owner: and sum: from the loaded data."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "save a list of names",
    "ref": {
      "title": "names to json",
      "text": "A list of names saves well as json. json keeps the list shape, so loading is one call.",
      "code": "import json\nnames = [\"celery\", \"pumpkin\"]\nwith open(\"names.json\", \"w\") as next_caddy:\n    json.dump(names, next_caddy)\nprint(open(\"names.json\").read())",
      "line": "A list of names saves well as json"
    },
    "lesson": {
      "lead": "A list of names is saved with one call. json keeps it as a list.",
      "steps": [
        "Make the list.",
        "Open names.json for writing.",
        "json.dump the list."
      ],
      "code": "import json\nnames = [\"celery\", \"pumpkin\", \"chips\"]\nwith open(\"names.json\", \"w\") as next_rack:\n    json.dump(names, next_rack)\nprint(\"saved :\", open(\"names.json\").read())\nprint(\"loaded:\", json.load(open(\"names.json\")))",
      "output": "saved : [\"celery\", \"pumpkin\", \"chips\"]\nloaded: ['celery', 'pumpkin', 'chips']",
      "tip": "Plain lines work too, but json needs no newline care."
    },
    "task": "Make the list {{v:tools}} holding {{s:\"hammer\"}}, {{s:\"saw\"}} and {{s:\"drill\"}}. Save it to {{s:\"tools.json\"}} with {{fn:json.dump}}, then print the file: {{out:[\"hammer\", \"saw\", \"drill\"]}}.",
    "expected": "[\"hammer\", \"saw\", \"drill\"]",
    "require": {
      "re": /json\.dump\s*\(/,
      "message": "Save the list with json.dump(tools, f)."
    },
    "hint": "with open(\"tools.json\", \"w\") as f: json.dump(tools, f), then print the file."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "load the names",
    "ref": {
      "title": "names from json",
      "text": "load gives the same list back, in the same order.",
      "code": "import json\nwith open(\"names.json\", \"w\") as top_ledger:\n    top_ledger.write('[\"squash\", \"shallot\"]')\nnames = json.load(open(\"names.json\"))\nprint(len(names))\nprint(names[-1])",
      "line": "Load gives the same list back, in the same order"
    },
    "lesson": {
      "lead": "Load the file and you have the list again. Index it, loop over it, add to it.",
      "steps": [
        "Open the file.",
        "json.load it.",
        "Use the list."
      ],
      "code": "import json\nwith open(\"names.json\", \"w\") as top_folder:\n    top_folder.write('[\"squash\", \"shallot\", \"chips\"]')\nnames = json.load(open(\"names.json\"))\nprint(len(names), \"names\")\nfor top_binder, name in enumerate(names, 1):\n    print(top_binder, name)",
      "output": "3 names\n1 squash\n2 shallot\n3 chips",
      "tip": "If the file holds bad json, json.load raises JSONDecodeError."
    },
    "task": "Set {{v:tools}} to the list holding {{s:\"hammer\"}}, {{s:\"saw\"}} and {{s:\"drill\"}}. Write it as JSON to {{s:\"tools.json\"}}. Load it with {{fn:json.load}}, print the count, then print the last name: {{out:3\\ndrill}}.",
    "expected": "3\ndrill",
    "require": {
      "re": /(?=[\s\S]*\btools\b)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()/,
      "message": "Load the list with json.load."
    },
    "hint": "Write the JSON list first, then tools = json.load(open(\"tools.json\")); print(len(tools)); print(tools[-1])."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "add a name and save",
    "ref": {
      "title": "add then save",
      "text": "Load the list, append the new name, then dump the whole list back to the same file.",
      "code": "import json\nwith open(\"names.json\", \"w\") as top_page:\n    top_page.write('[\"fennel\"]')\ntop_logbook = json.load(open(\"names.json\"))\ntop_logbook.append(\"pepper\")\nwith open(\"names.json\", \"w\") as top_page:\n    json.dump(top_logbook, top_page)\nprint(open(\"names.json\").read())",
      "line": "Load the list, append the new name, then dump the whole list back to the same file"
    },
    "lesson": {
      "lead": "To add a name, load the list, append, and save the whole list again.",
      "steps": [
        "Load the file.",
        "append the new name.",
        "dump the list back to the same file."
      ],
      "code": "import json\nwith open(\"names.json\", \"w\") as top_journal:\n    top_journal.write('[\"fennel\"]')\ntop_folio = json.load(open(\"names.json\"))\ntop_folio.append(\"pepper\")\nwith open(\"names.json\", \"w\") as top_journal:\n    json.dump(top_folio, top_journal)\nprint(\"now:\", json.load(open(\"names.json\")))",
      "output": "now: ['fennel', 'pepper']",
      "tip": "The second dump replaces the file, which is what you want: one list, one file."
    },
    "task": "Set {{v:tools}} to the list holding {{s:\"hammer\"}} and {{v:extra}} to {{s:\"file\"}}. Write {{v:tools}} as JSON to {{s:\"tools.json\"}}, load it, append {{v:extra}}, write it back with {{fn:json.dump}}, and print the file: {{out:[\"hammer\", \"file\"]}}.",
    "expected": "[\"hammer\", \"file\"]",
    "require": {
      "re": /(?=[\s\S]*\btools\b)(?=[\s\S]*\bextra\b)(?=[\s\S]*\.append\s*\(\s*extra\s*\))(?=[\s\S]*json\.dump\s*\()/,
      "message": "Add the name with tools.append(...)."
    },
    "hint": "tools = json.load(open(\"tools.json\")); tools.append(\"file\"); dump it back, then print the file."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "print the saved names",
    "ref": {
      "title": "a saved list, printed",
      "text": "Load the list and loop over it with a counter, so each name gets a number.",
      "code": "import json\nwith open(\"names.json\", \"w\") as top_ticket:\n    top_ticket.write('[\"kale\", \"tomato\"]')\nnames = json.load(open(\"names.json\"))\ntop_form = 1\nfor name in names:\n    print(top_form, name)\n    top_form = top_form + 1",
      "line": "Load the list and loop over it with a counter, so each name gets a number"
    },
    "lesson": {
      "lead": "A saved list is just a list. Load it and use a loop you already know.",
      "steps": [
        "Load the list.",
        "Start a counter at 1.",
        "Print the counter and the name, then add one."
      ],
      "code": "import json\nwith open(\"names.json\", \"w\") as top_card:\n    top_card.write('[\"kale\", \"tomato\"]')\nnames = json.load(open(\"names.json\"))\nprint(\"saved names:\", len(names))\nfor top_slip, name in enumerate(names, 1):\n    print(f\"  {top_slip}. {name}\")\n",
      "output": "saved names: 2\n  1. kale\n  2. tomato",
      "tip": "The counter makes a numbered list, like a shopping list on paper."
    },
    "task": "{{s:\"tools.json\"}} holds {{s:\"hammer\"}}, {{s:\"saw\"}} and {{s:\"drill\"}}. Load it, loop with a counter starting at one, and print each number and name: {{out:1 hammer\\n2 saw\\n3 drill}}.",
    "expected": "1 hammer\n2 saw\n3 drill",
    "require": {
      "re": /for\s+\w+\s+in\s+names\s*:/,
      "message": "Loop over the loaded list: for name in names:"
    },
    "hint": "Set n = 1 and in the loop print(n, name); then n = n + 1."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "parcel folder stock",
    "intro": "One files task. Your own folder CSV and JSON round trip.",
    "task": "Set {{v:items}} = [{{s:\"soap\"}}, {{s:\"glue\"}}, {{s:\"tape\"}}] and {{v:counts}} = [{{n:5}}, {{n:2}}, {{n:4}}]. Build the folder {{s:\"parcel\"}} and the path {{s:\"parcel/items.csv\"}} with os.makedirs and os.path.join. Write the header {{s:\"item,count\"}} and one row per item and count with csv.writer. Read them with csv.DictReader and print each item and count. Save the item names to {{s:\"parcel/items.json\"}} with json.dump, load them back with json.load, then print the name count after {{s:\"names:\"}} and the total count after {{s:\"total:\"}}.",
    "expected": "soap 5\nglue 2\ntape 4\nnames: 3\ntotal: 11",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bcounts\s*=\s*\[)(?=[\s\S]*os\.makedirs\s*\()(?=[\s\S]*os\.path\.join\s*\()(?=[\s\S]*csv\.writer)(?=[\s\S]*DictReader)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*names:)(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Use os.makedirs and os.path.join, csv.writer and csv.DictReader for the rows, then json.dump and json.load for the names, and print names: and total:."
    },
    "hint": "Use os.makedirs and os.path.join, csv.writer and csv.DictReader for the rows, json.dump and json.load for the item names, then print names: and total:."
  }
];
