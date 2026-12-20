// Hiding What Should Stay Private: fixed fake rows, dropped identifiers,
// fake id maps, sha256 short ids, salts, masked phones, hidden small groups,
// rounding, seeded shuffles, public-row checks, age bands, safe json and
// a checked six-person project with four clean report lines.
// 33 lessons, six challenges and the exit last. All tables are fixed.

export const ANONYMISE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "report fields",
    "ref": {
      "title": "what a report needs",
      "text": "A raw row can hold a name, a phone number and a score. A report usually needs the score, not the direct identifiers.",
      "code": "person = {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"score\": 78}\nneeded = [\"score\"]\nprint(\"report needs:\", needed)\nprint(\"leave out:\", [cover for cover in person if cover not in needed])",
      "line": "A raw row can hold a name, a phone number and a score"
    },
    "lesson": {
      "lead": "A raw row can hold a name, a phone number and a score. A report usually needs the score, not the direct identifiers. Decide which fields the report really needs before you share anything.",
      "steps": [
        "Store a row with a fake name, a fake phone number and a score.",
        "Make needed = [\"score\"].",
        "Print the row keys, the needed fields and the keys to leave out."
      ],
      "code": "person = {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"score\": 78}\nneeded = [\"score\"]\nprint(\"row keys:\", list(person.keys()))\nprint(\"report needs:\", needed)\nprint(\"leave out:\", [cloak for cloak in person if cloak not in needed])",
      "tip": "The row has three keys. The report needs only score. The name and phone number are direct identifiers, so they are left out before the row goes into a report.",
      "output": "row keys: ['name', 'phone', 'score']\nreport needs: ['score']\nleave out: ['name', 'phone']\n"
    },
    "task": "Use {{v:person}} with name {{s:\"Casey Sample\"}}, phone {{s:\"555-0100-6006\"}} and score {{n:84}}. Set {{v:needed}} to a list with only the score key. Print the person keys, the needed fields and the keys to leave out using a comprehension over {{v:person}}. {{out:keys: ['name', 'phone', 'score']\\nreport needs: ['score']\\nleave out: ['name', 'phone']}}",
    "expected": "keys: ['name', 'phone', 'score']\nreport needs: ['score']\nleave out: ['name', 'phone']",
    "hint": "The score field is the only report field. Build leave out from keys that are not in needed.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*person = \{"name": "Casey Sample", "phone": "555-0100-6006", "score": 84\})(?=[^]*needed = \["score"\])(?=[^]*\[k for k in person if k not in needed\])/,
      "message": "Store a fake row, choose the report fields and print which keys to leave out.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "drop a field",
    "ref": {
      "title": "drop with a dict comprehension",
      "text": "Build a new dict without one field: {k: v for k, v in person.items() if k != \"name\"}. The old dict stays unchanged, so the raw row is still there if you need it.",
      "code": "public = {k: v for k, v in person.items() if k != \"name\"}\nprint(public)\nprint(\"name\" in public)",
      "line": "Build a new dict without one field: {k: v for k, v in person.items() if k != \"name\"}"
    },
    "lesson": {
      "lead": "Build a new dict without one field: {k: v for k, v in person.items() if k != \"name\"}. The old dict stays unchanged, so the raw row is still there if you need it.",
      "steps": [
        "Store the fake row with name, phone and score.",
        "Build public = {k: v for k, v in person.items() if k != \"name\"}.",
        "Print public, whether name is still in public and whether score is kept."
      ],
      "code": "person = {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"score\": 78}\npublic = {k: v for k, v in person.items() if k != \"name\"}\nprint(\"public:\", public)\nprint(\"has name:\", \"name\" in public)\nprint(\"score kept:\", public[\"score\"])",
      "tip": "The new dict copies every key except name. The raw person still has all three keys. The comprehension never changes the original row, so the drop is easy to check.",
      "output": "public: {'phone': '555-0100-1001', 'score': 78}\nhas name: False\nscore kept: 78\n"
    },
    "task": "Use {{v:person}} with name {{s:\"Drew Sample\"}}, phone {{s:\"555-0100-7007\"}} and score {{n:77}}. Build {{v:public}} with a dict comprehension that drops the phone key. Print the public dict, whether phone is still present and the score value. {{out:public: {'name': 'drew sample', 'score': 77}\\nhas phone: false\\nscore kept: 77}}",
    "expected": "public: {'name': 'drew sample', 'score': 77}\nhas phone: false\nscore kept: 77",
    "hint": "The comprehension keeps items where the key is not phone. Leave the original person dict unchanged.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*person = \{"name": "Drew Sample", "phone": "555-0100-7007", "score": 77\})(?=[^]*public = \{k: v for k, v in person\.items\(\) if k != "phone"\})(?=[^]*print\("has phone:", "phone" in public\))/,
      "message": "Drop one key with a dict comprehension and print the public dict and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "fake id map",
    "ref": {
      "title": "map fake ids to numbers",
      "text": "A hard-coded fake id list such as [\"u1\", \"u2\", \"u3\", \"u4\"] can be mapped to numbers once: {fake_id: i + 1 for i, fake_id in enumerate(ids)}.",
      "code": "ids = [\"u1\", \"u2\", \"u3\", \"u4\"]\nid_map = {fake_id: i + 1 for i, fake_id in enumerate(ids)}\nprint(id_map)\nprint([id_map[i] for i in ids])",
      "line": "A hard-coded fake id list such as [\"u1\", \"u2\", \"u3\", \"u4\"] can be mapped to numbers once:…"
    },
    "lesson": {
      "lead": "A hard-coded fake id list such as [\"u1\", \"u2\", \"u3\", \"u4\"] can be mapped to numbers once: {fake_id: i + 1 for i, fake_id in enumerate(ids)}. Use the same mapping every time, so a row keeps the same number.",
      "steps": [
        "Store ids = [\"u1\", \"u2\", \"u3\", \"u4\"].",
        "Build id_map with a dict comprehension over enumerate(ids), starting the numbers at 1.",
        "Use the same map twice to get two number lists, print the map, the first use and whether both uses match."
      ],
      "code": "ids = [\"u1\", \"u2\", \"u3\", \"u4\"]\nid_map = {fake_id: i + 1 for i, fake_id in enumerate(ids)}\nfirst_use = [id_map[fake_id] for fake_id in ids]\nsecond_use = [id_map[fake_id] for fake_id in ids]\nprint(\"id map:\", id_map)\nprint(\"first use:\", first_use)\nprint(\"second use:\", second_use)\nprint(\"used twice same:\", first_use == second_use)",
      "tip": "The map is {'u1': 1, 'u2': 2, 'u3': 3, 'u4': 4}. Both uses look up the same map, so both give [1, 2, 3, 4]. Building the map once keeps the numbers stable across joins and reports.",
      "output": "id map: {'u1': 1, 'u2': 2, 'u3': 3, 'u4': 4}\nfirst use: [1, 2, 3, 4]\nsecond use: [1, 2, 3, 4]\nused twice same: True\n"
    },
    "task": "Use {{v:ids}} equal to {{s:\"u21\"}}, {{s:\"u22\"}}, {{s:\"u23\"}} and {{s:\"u24\"}}. Build {{v:id_map}} with {{fn:enumerate}} starting the numbers at {{n:1}}. Build {{v:first_use}} and {{v:second_use}} from the same map, then print the map, both uses and whether they are equal. {{out:id map: {'u21': 1, 'u22': 2, 'u23': 3, 'u24': 4}\\nfirst use: [1, 2, 3, 4]\\nsecond use: [1, 2, 3, 4]\\nused twice same: true}}",
    "expected": "id map: {'u21': 1, 'u22': 2, 'u23': 3, 'u24': 4}\nfirst use: [1, 2, 3, 4]\nsecond use: [1, 2, 3, 4]\nused twice same: true",
    "hint": "The dict comprehension maps each fake id to i + 1. Use two separate list comprehensions over the same ids list.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*ids = \["u21", "u22", "u23", "u24"\])(?=[^]*id_map = \{fake_id: i \+ 1 for i, fake_id in enumerate\(ids\)\})(?=[^]*first_use = \[id_map\[fake_id\] for fake_id in ids\])(?=[^]*used twice same:)(?=[^]*print\("id map:", id_map\))/,
      "message": "Map fake ids to fixed numbers once and show that using the map twice gives the same numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "hash your own short id",
    "ref": {
      "title": "sha256 to a short id",
      "text": "hexdigest() turns a hard-coded string into a 64-character hex string. The first 8 characters make a short id that is easy to print and compare.",
      "code": "digest = hashlib.sha256(text.encode(\"utf-8\")).hexdigest()\nshort = digest[:8]\nprint(len(digest), short, len(short))",
      "line": "Hexdigest() turns a hard-coded string into a 64-character hex string"
    },
    "lesson": {
      "lead": "hashlib.sha256(text.encode(\"utf-8\")).hexdigest() turns a hard-coded string into a 64-character hex string. The first 8 characters make a short id that is easy to print and compare.",
      "steps": [
        "Import hashlib and set text = \"avery@example.test\".",
        "Compute digest = hashlib.sha256(text.encode(\"utf-8\")).hexdigest() and short = digest[:8].",
        "Print the full digest length, the short id and its length."
      ],
      "code": "import hashlib\ntext = \"avery@example.test\"\ndigest = hashlib.sha256(text.encode(\"utf-8\")).hexdigest()\nshort = digest[:8]\nprint(\"full length:\", len(digest))\nprint(\"short id:\", short)\nprint(\"short length:\", len(short))",
      "tip": "The full digest has 64 hex characters. Slicing [:8] keeps the first 8, which is enough for a small table of fake rows. The short id is made from the email, so the email itself is never printed.",
      "output": "full length: 64\nshort id: dda8edb4\nshort length: 8\n"
    },
    "task": "Pick your own short text, such as an email address, and store it in {{v:mine}}. Import {{v:hashlib}}, encode {{v:mine}} as {{s:\"utf-8\"}}, compute its SHA {{n:256}} hex digest, keep the first {{n:8}} characters as {{v:short_id}} and print {{v:short_id}} with its length using {{fn:print}}.",
    "expected": "",
    "hint": "Encode your text with .encode(\"utf-8\") before hashing. Take hexdigest()[:8] for the short id.",
    "require": {
      "re": /(?=[\s\S]*\bmine\s*=)(?=[\s\S]*hashlib)(?=[\s\S]*sha256)(?=[\s\S]*hexdigest\s*\(\s*\))(?=[\s\S]*\[\s*:\s*8\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Use hashlib.sha256 on the encoded text, take hexdigest()[:8] and print the short id with its length."
    },
    "intro": "Hash your own email text and print the first eight characters of its digest.",
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "plain hash repeats",
    "ref": {
      "title": "same email, same hash",
      "text": "A plain hash of an email is not safe on its own: the same email always gives the same hash. Anyone with a list of common emails can hash them and match the short ids.",
      "code": "hashes = [hashlib.sha256(badge.encode(\"utf-8\")).hexdigest()[:8] for badge in emails]\nprint(\"same email same hash:\", hashes[0] == hashes[1])",
      "line": "A plain hash of an email is not safe on its own: the same email always gives the same hash"
    },
    "lesson": {
      "lead": "A plain hash of an email is not safe on its own: the same email always gives the same hash. Anyone with a list of common emails can hash them and match the short ids. Repeats also show that two rows belong to the same email.",
      "steps": [
        "Import hashlib and store emails with the same fake email twice.",
        "Build hashes with a list comprehension using sha256 and [:8].",
        "Print the hashes, whether the two match and that a plain email hash is not safe on its own."
      ],
      "code": "import hashlib\nemails = [\"avery@example.test\", \"avery@example.test\"]\nhashes = [hashlib.sha256(sieve.encode(\"utf-8\")).hexdigest()[:8] for sieve in emails]\nprint(\"hashes:\", hashes)\nprint(\"same email same hash:\", hashes[0] == hashes[1])\nprint(\"safe on its own:\", False)",
      "tip": "Both copies of avery@example.test give the same 8 characters. The match proves the two rows share an email without showing it. That is also the risk: a guessed email can be hashed and checked. Lesson 7 adds a secret salt.",
      "output": "hashes: ['dda8edb4', 'dda8edb4']\nsame email same hash: True\nsafe on its own: False\n"
    },
    "task": "Use {{v:emails}} with {{s:\"casey@example.test\"}} twice. Import {{v:hashlib}} and build {{v:hashes}} with a list comprehension that takes the first {{n:8}} hex characters of each SHA {{n:256}} digest. Print the hashes, whether the two match, and the safe-on-its-own flag as false. {{out:hashes: ['d4ccfa84', 'd4ccfa84']\\nsame email same hash: true\\nsafe on its own: false}}",
    "expected": "hashes: ['d4ccfa84', 'd4ccfa84']\nsame email same hash: true\nsafe on its own: false",
    "hint": "The same email gives the same digest every time. A plain email hash can be matched by anyone with a guess list.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*emails = \["casey@example\.test", "casey@example\.test"\])(?=[^]*hashes = \[hashlib\.sha256\(e\.encode\("utf-8"\)\)\.hexdigest\(\)\[:8\] for e in emails\])(?=[^]*print\("same email same hash:", hashes\[0\] == hashes\[1\]\))(?=[^]*print\("safe on its own:", False\))/,
      "message": "Show that two copies of the same email hash to the same short id and that a plain hash is not safe alone.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your fields and hash check",
    "intro": "No new words. Pick your own fake rows, drop identifiers and hash the emails.",
    "task": "Pick your own three fake rows, each a dict with {{s:\"fake_id\"}}, {{s:\"name\"}}, {{s:\"phone\"}}, {{s:\"email\"}} and {{s:\"score\"}}. Make the first and third rows share the same email. Set {{v:ids}} to the three fake ids. Import {{v:hashlib}}, build {{v:id_map}} with {{fn:enumerate}} starting at {{n:1}}, build {{v:sheets}} by dropping name and phone from each row with a dict comprehension, and compute the first {{n:8}} sha256 hash characters of each email into {{v:short_ids}}. Print the id map, row count, first sheet, first short id, whether the first and third emails match, whether the id map used twice gives the same value, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+hashlib)(?=[\s\S]*hashlib\.sha256\s*\()(?=[\s\S]*enumerate\s*\()(?=[\s\S]*not\s+in\s+\[?\s*["']name["'])(?=[\s\S]*print\s*\()/,
      "message": "Use hashlib.sha256, map ids with enumerate, drop name and phone with a comprehension, and print the results."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "salt before hash",
    "ref": {
      "title": "add a salt",
      "text": "A salt is a hard-coded secret string added before hashing: sha256(secret + email).",
      "code": "plain = hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\nsalted = hashlib.sha256((secret + email).encode(\"utf-8\")).hexdigest()[:8]\nprint(\"changed:\", plain != salted)",
      "line": "A salt is a hard-coded secret string added before hashing: sha256(secret + email)"
    },
    "lesson": {
      "lead": "A salt is a hard-coded secret string added before hashing: sha256(secret + email). A guessed email no longer matches a pre-built table of plain email hashes, because the guess needs the secret too. The salt itself must never be printed or committed.",
      "steps": [
        "Import hashlib. Set email = \"avery@example.test\" and secret = \"fixed-demo-salt\".",
        "Compute plain with sha256 of the email, and salted with sha256 of secret + email. Keep 8 characters from each.",
        "Print plain, salted and whether the salt changed the short id."
      ],
      "code": "import hashlib\nemail = \"avery@example.test\"\nsecret = \"fixed-demo-salt\"\nplain = hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\nsalted = hashlib.sha256((secret + email).encode(\"utf-8\")).hexdigest()[:8]\nprint(\"plain:\", plain)\nprint(\"salted:\", salted)\nprint(\"changed:\", plain != salted)",
      "tip": "The plain hash starts from the email alone. The salted hash starts from the secret plus the email, so the same email gives a different short id. A table built from plain emails will not match.",
      "output": "plain: dda8edb4\nsalted: d3edd6e6\nchanged: True\n"
    },
    "task": "Use {{v:email}} set to {{s:\"drew@example.test\"}} and {{v:secret}} set to {{s:\"unit63-task-salt\"}}. Import {{v:hashlib}}, compute the plain short hash as {{v:plain}} and the salted short hash of the secret followed by the email as {{v:salted}}. Print both and whether the salt changed the id. {{out:plain: 021686f1\\nsalted: 5869d4d2\\nchanged: true}}",
    "expected": "plain: 021686f1\nsalted: 5869d4d2\nchanged: true",
    "hint": "Put secret before email in one string before encoding. Take the first 8 characters of each hexdigest.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*email = "drew@example\.test")(?=[^]*secret = "unit63-task-salt")(?=[^]*plain = hashlib\.sha256\(email\.encode\("utf-8"\)\)\.hexdigest\(\)\[:8\])(?=[^]*salted = hashlib\.sha256\(\(secret \+ email\)\.encode\("utf-8"\)\)\.hexdigest\(\)\[:8\])(?=[^]*print\("changed:", plain != salted\))/,
      "message": "Add a secret salt before hashing an email and compare the plain and salted short ids.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "shared salt matching",
    "ref": {
      "title": "one salt for every row",
      "text": "With one shared salt, the same email still gives the same salted hash in every row. That lets you match repeat rows later without keeping the email.",
      "code": "hashes = [hashlib.sha256((secret + ticket).encode(\"utf-8\")).hexdigest()[:8] for ticket in emails]\nprint(\"row 0 matches row 2:\", hashes[0] == hashes[2])",
      "line": "With one shared salt, the same email still gives the same salted hash in every row"
    },
    "lesson": {
      "lead": "With one shared salt, the same email still gives the same salted hash in every row. That lets you match repeat rows later without keeping the email. A shared salt hides the email from outsiders, but it still links rows that share an email.",
      "steps": [
        "Import hashlib and set secret = \"fixed-demo-salt\".",
        "Store emails with the first fake email repeated in row 2.",
        "Hash each email with the shared salt, print the hashes, whether row 0 matches row 2 and the matching row numbers."
      ],
      "code": "import hashlib\nsecret = \"fixed-demo-salt\"\nemails = [\"avery@example.test\", \"blake@example.test\", \"avery@example.test\"]\nhashes = [hashlib.sha256((secret + token).encode(\"utf-8\")).hexdigest()[:8] for token in emails]\nmatching = [permit for permit in range(len(hashes)) if hashes[permit] == hashes[0]]\nprint(\"hashes:\", hashes)\nprint(\"row 0 matches row 2:\", hashes[0] == hashes[2])\nprint(\"matching rows:\", matching)",
      "tip": "Rows 0 and 2 have the same email and the same salt, so they get the same short id. The matching rows are [0, 2]. One shared salt still lets you match rows; it does not stop someone from seeing that two rows belong together.",
      "output": "hashes: ['d3edd6e6', '92f9ef63', 'd3edd6e6']\nrow 0 matches row 2: True\nmatching rows: [0, 2]\n"
    },
    "task": "Use five emails: {{s:\"drew@example.test\"}}, {{s:\"ellis@example.test\"}}, {{s:\"drew@example.test\"}}, {{s:\"finley@example.test\"}} and {{s:\"drew@example.test\"}}. Set {{v:secret}} to {{s:\"fixed-demo-salt\"}}. Build {{v:hashes}} with a shared salted SHA {{n:256}} short id for each email, find the indices that match the first hash as {{v:matching}}, and print the hashes, matching rows and match count. {{out:hashes: ['b60cb133', 'c71645ce', 'b60cb133', '2e90ed5c', 'b60cb133']\\nmatching rows: [0, 2, 4]\\nmatch count: 3}}",
    "expected": "hashes: ['b60cb133', 'c71645ce', 'b60cb133', '2e90ed5c', 'b60cb133']\nmatching rows: [0, 2, 4]\nmatch count: 3",
    "hint": "Hash secret plus email for every row. List comprehension with range lets you keep the row numbers of matches.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*emails = \["drew@example\.test", "ellis@example\.test", "drew@example\.test", "finley@example\.test", "drew@example\.test"\])(?=[^]*secret = "fixed-demo-salt")(?=[^]*matching = \[i for i in range\(len\(hashes\)\) if hashes\[i\] == hashes\[0\]\])(?=[^]*print\("match count:", len\(matching\)\))/,
      "message": "Hash emails with one shared salt, find which rows share an email and print their row numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "per-row salt",
    "ref": {
      "title": "per-row salt stops matching",
      "text": "A per-row salt adds the row id as well: sha256(secret + id + email). Now two rows with the same email get different hashes, so the hash cannot link them.",
      "code": "shared = [hashlib.sha256((secret + coupon[\"email\"]).encode(\"utf-8\")).hexdigest()[:8] for coupon in rows]\nper_row = [hashlib.sha256((secret + coupon[\"id\"] + coupon[\"email\"]).encode(\"utf-8\")).hexdigest()[:8] for coupon in rows]\nprint(shared[0] == shared[1], per_row[0] == per_row[1])",
      "line": "A per-row salt adds the row id as well: sha256(secret + id + email)"
    },
    "lesson": {
      "lead": "A per-row salt adds the row id as well: sha256(secret + id + email). Now two rows with the same email get different hashes, so the hash cannot link them. Shared salt lets you match rows; per-row salt does not, unless you keep each row's salt.",
      "steps": [
        "Import hashlib and set secret = \"fixed-demo-salt\".",
        "Store two fake rows with different ids and the same email.",
        "Build shared hashes with secret + email and per-row hashes with secret + id + email. Print both lists, whether each pair matches and which one lets you match rows."
      ],
      "code": "import hashlib\nsecret = \"fixed-demo-salt\"\nrows = [\n    {\"id\": \"u1\", \"email\": \"avery@example.test\"},\n    {\"id\": \"u2\", \"email\": \"avery@example.test\"}\n]\nshared = [hashlib.sha256((secret + voucher[\"email\"]).encode(\"utf-8\")).hexdigest()[:8] for voucher in rows]\nper_row = [hashlib.sha256((secret + voucher[\"id\"] + voucher[\"email\"]).encode(\"utf-8\")).hexdigest()[:8] for voucher in rows]\nprint(\"shared salt:\", shared, \"same:\", shared[0] == shared[1])\nprint(\"per-row salt:\", per_row, \"same:\", per_row[0] == per_row[1])\nprint(\"shared salt lets you match rows:\", shared[0] == shared[1])",
      "tip": "The shared salt gives the same hash for both rows, so they can be matched. The per-row salt includes u1 or u2, so the two hashes differ and cannot be matched. Choose the salt rule from the job: matching repeats or breaking links.",
      "output": "shared salt: ['d3edd6e6', 'd3edd6e6'] same: True\nper-row salt: ['89add658', 'd034d810'] same: False\nshared salt lets you match rows: True\n"
    },
    "task": "Use three rows with ids {{s:\"u11\"}} and {{s:\"u12\"}} both holding {{s:\"drew@example.test\"}}, and id {{s:\"u13\"}} holding {{s:\"ellis@example.test\"}}. Set {{v:secret}} to {{s:\"fixed-demo-salt\"}}. Build {{v:shared}} hashes from the secret and email, and {{v:per_row}} hashes from the secret, row id and email. Print whether the first two shared hashes match, whether the first two per-row hashes match, and whether the shared salt lets you match rows. {{out:shared same first two: true\\nper-row same first two: false\\nshared salt lets you match rows: true}}",
    "expected": "shared same first two: true\nper-row same first two: false\nshared salt lets you match rows: true",
    "hint": "Shared salt keeps the same hash for repeat emails. Adding the row id makes each hash different.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*secret = "fixed-demo-salt")(?=[^]*shared = \[hashlib\.sha256\(\(secret \+ r\["email"\]\)\.encode\("utf-8"\)\)\.hexdigest\(\)\[:8\] for r in rows\])(?=[^]*per_row = \[hashlib\.sha256\(\(secret \+ r\["id"\] \+ r\["email"\]\)\.encode\("utf-8"\)\)\.hexdigest\(\)\[:8\] for r in rows\])(?=[^]*print\("per-row same first two:", per_row\[0\] == per_row\[1\]\))/,
      "message": "Compare one shared salt with a per-row salt on rows that share an email.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "masked phone slice",
    "ref": {
      "title": "mask a phone with slicing",
      "text": "A masked phone number keeps the last 2 digits and replaces the rest with stars. Slice the tail with phone[-2:], then make the stars with \"*\" * (len(phone) - 2).",
      "code": "masked = \"*\" * (len(phone) - 2) + phone[-2:]\nprint(masked)",
      "line": "A masked phone number keeps the last 2 digits and replaces the rest with stars"
    },
    "lesson": {
      "lead": "A masked phone number keeps the last 2 digits and replaces the rest with stars. Slice the tail with phone[-2:], then make the stars with \"*\" * (len(phone) - 2). Join them with +.",
      "steps": [
        "Set phone = \"555-0100-1001\".",
        "Compute tail = phone[-2:] and stars = \"*\" * (len(phone) - 2).",
        "Join masked = stars + tail and print the length, tail and masked phone."
      ],
      "code": "phone = \"555-0100-1001\"\ntail = phone[-2:]\nstars = \"*\" * (len(phone) - 2)\nmasked = stars + tail\nprint(\"length:\", len(phone))\nprint(\"last two:\", tail)\nprint(\"masked:\", masked)",
      "tip": "The phone has 13 characters. The last two are 01, and 11 stars cover the rest. The masked value keeps the same length as the raw phone but hides everything except the final two digits.",
      "output": "length: 13\nlast two: 01\nmasked: ***********01\n"
    },
    "task": "Use {{v:phone}} set to {{s:\"555-0100-6006\"}}. Slice the last two digits into {{v:alias}} and build {{v:stars}} with a star repeated the phone length minus two times. Join them as {{v:masked}}. Print the phone length, the last two digits and the masked phone. {{out:length: 13\\nlast two: 06\\nmasked: ***********06}}",
    "expected": "length: 13\nlast two: 06\nmasked: ***********06",
    "hint": "phone[-2:] gives the tail. Use \"*\" * (len(phone) - 2) for the stars.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*phone = "555-0100-6006")(?=[^]*alias = phone\[-2:\])(?=[^]*stars = "\*" \* \(len\(phone\) - 2\))(?=[^]*masked = stars \+ alias)/,
      "message": "Mask a phone number so only the last two digits remain visible.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "mask phone list",
    "ref": {
      "title": "mask a list of phones",
      "text": "Wrap the slice in a small function mask_phone(phone), then apply it to every phone in a list with a comprehension.",
      "code": "def mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\nmasked = [mask_phone(p) for p in phones]",
      "line": "Wrap the slice in a small function mask_phone(phone), then apply it to every phone in a list…"
    },
    "lesson": {
      "lead": "Wrap the slice in a small function mask_phone(phone), then apply it to every phone in a list with a comprehension. Each masked phone in the table has stars for every digit except the last two.",
      "steps": [
        "Store phones as a list of three fake numbers.",
        "Write def mask_phone(phone): that returns \"*\" * (len(phone) - 2) + phone[-2:].",
        "Build masked = [mask_phone(p) for p in phones] and print the row count, the masked list and the last two digits of each."
      ],
      "code": "phones = [\"555-0100-1001\", \"555-0100-2002\", \"555-0100-3003\"]\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\nmasked = [mask_phone(p) for p in phones]\nprint(\"rows:\", len(masked))\nprint(\"masked:\", masked)\nprint(\"last two:\", [stub[-2:] for stub in masked])",
      "tip": "Each phone becomes 11 stars plus its last two digits. The masked list keeps the same row order as the raw list. The helper is easy to reuse for any table of phones.",
      "output": "rows: 3\nmasked: ['***********01', '***********02', '***********03']\nlast two: ['01', '02', '03']\n"
    },
    "task": "Use {{v:phones}} with {{s:\"555-0100-6006\"}}, {{s:\"555-0100-7007\"}} and {{s:\"555-0100-8008\"}}. Write {{fn:mask_phone}} that keeps the last two digits and replaces the rest with stars. Build {{v:masked}} with a list comprehension and print the row count, masked list and last two digits of each masked value. {{out:rows: 3\\nmasked: ['***********06', '***********07', '***********08']\\nlast two: ['06', '07', '08']}}",
    "expected": "rows: 3\nmasked: ['***********06', '***********07', '***********08']\nlast two: ['06', '07', '08']",
    "hint": "Return the stars joined with phone[-2:] from mask_phone. Apply the function to each phone in a list comprehension.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def mask_phone\(phone\):)(?=[^]*return "\*" \* \(len\(phone\) - 2\) \+ phone\[-2:\])(?=[^]*masked = \[mask_phone\(p\) for p in phones\])(?=[^]*print\("last two:", \[m\[-2:\] for m in masked\]\))/,
      "message": "Wrap a phone mask in a function and apply it to a list of numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "salts and mask challenge",
    "intro": "No new words. Pick your own rows and salt, then compare shared and per-row hashes.",
    "task": "Pick your own three rows, each a dict with {{s:\"id\"}}, {{s:\"email\"}} and {{s:\"phone\"}}, and make the first two rows share the same email. Set {{v:secret}} to your own salt text. Import {{v:hashlib}} and build {{v:shared}} salted hashes from secret and email, {{v:per_row}} hashes from secret, id and email, and {{v:masked}} phones that show only the last two digits. Print whether the first two shared hashes match, whether the first two per-row hashes match, the shared matching row numbers, the masked phones, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+hashlib)(?=[\s\S]*hashlib\.sha256\s*\()(?=[\s\S]*secret\s*\+)(?=[\s\S]*\*\s*\(\s*len\s*\([^)]*\)\s*-\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Hash with a secret salt, mask each phone to its last two digits, and print the comparisons."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "count rows per city",
    "ref": {
      "title": "count rows per city",
      "text": "get(city, 0) + 1. The counts show how many rows sit in each group before any report hides a small group.",
      "code": "counts = {}\nfor seal in rows:\n    city = seal[\"city\"]\n    counts[city] = counts.get(city, 0) + 1\nprint(counts)",
      "line": "Get(city, 0) + 1"
    },
    "lesson": {
      "lead": "Count rows per city in a plain dict: counts[city] = counts.get(city, 0) + 1. The counts show how many rows sit in each group before any report hides a small group.",
      "steps": [
        "Store 6 fake rows with a city and a score.",
        "Loop over rows and count each city in counts with counts.get(city, 0) + 1.",
        "Print the counts, the number of rows and the sorted city names."
      ],
      "code": "rows = [\n    {\"city\": \"North\", \"score\": 72},\n    {\"city\": \"North\", \"score\": 80},\n    {\"city\": \"South\", \"score\": 65},\n    {\"city\": \"North\", \"score\": 88},\n    {\"city\": \"South\", \"score\": 70},\n    {\"city\": \"North\", \"score\": 95}\n]\ncounts = {}\nfor docket in rows:\n    city = docket[\"city\"]\n    counts[city] = counts.get(city, 0) + 1\nprint(\"counts:\", counts)\nprint(\"rows:\", len(rows))\nprint(\"cities:\", sorted(counts))",
      "tip": "The counts are {'North': 4, 'South': 2}. North has 4 rows and South has 2. The sorted city list is ['North', 'South']. The counts add up to the 6 rows.",
      "output": "counts: {'North': 4, 'South': 2}\nrows: 6\ncities: ['North', 'South']\n"
    },
    "task": "Use nine new rows: four East rows, three West rows and two North rows, each with a city and a score. Count each city in {{v:counts}} with a plain dict update. Print the counts, the row count and the sorted city names. {{out:counts: {'east': 4, 'west': 3, 'north': 2}\\nrows: 9\\ncities: ['east', 'north', 'west']}}",
    "expected": "counts: {'east': 4, 'west': 3, 'north': 2}\nrows: 9\ncities: ['east', 'north', 'west']",
    "hint": "Start with an empty dict and update counts[city] = counts.get(city, 0) + 1 for every row. sorted(counts) sorts the keys.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*counts = \{\})(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("cities:", sorted\(counts\)\))/,
      "message": "Count rows per city in a plain dict and print the counts, row total and sorted city names.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "hide groups under 5",
    "ref": {
      "title": "hide groups under five",
      "text": "A small group under 5 can let someone pick out a person. In the printed report, keep counts of 5 or more and replace any smaller count with \"hidden\".",
      "code": "report = {}\nhidden = 0\nfor city in sorted(counts):\n    if counts[city] < 5:\n        report[city] = \"hidden\"\n        hidden += 1\n    else:\n        report[city] = counts[city]\nprint(report, hidden)",
      "line": "A small group under 5 can let someone pick out a person"
    },
    "lesson": {
      "lead": "A small group under 5 can let someone pick out a person. In the printed report, keep counts of 5 or more and replace any smaller count with \"hidden\". Also print how many groups were hidden.",
      "steps": [
        "Store the 11 fake rows with North 5, South 2 and East 4.",
        "Count rows per city in counts. Build report over sorted(counts): counts under 5 become \"hidden\" and add 1 to hidden.",
        "Print the raw counts, the printed report and the number of hidden groups."
      ],
      "code": "rows = [\n    {\"city\": \"North\", \"score\": 72},\n    {\"city\": \"North\", \"score\": 80},\n    {\"city\": \"North\", \"score\": 88},\n    {\"city\": \"North\", \"score\": 95},\n    {\"city\": \"North\", \"score\": 84},\n    {\"city\": \"South\", \"score\": 65},\n    {\"city\": \"South\", \"score\": 70},\n    {\"city\": \"East\", \"score\": 60},\n    {\"city\": \"East\", \"score\": 74},\n    {\"city\": \"East\", \"score\": 69},\n    {\"city\": \"East\", \"score\": 77}\n]\ncounts = {}\nfor stamp in rows:\n    city = stamp[\"city\"]\n    counts[city] = counts.get(city, 0) + 1\nreport = {}\nhidden = 0\nfor city in sorted(counts):\n    if counts[city] < 5:\n        report[city] = \"hidden\"\n        hidden += 1\n    else:\n        report[city] = counts[city]\nprint(\"counts:\", counts)\nprint(\"report:\", report)\nprint(\"hidden groups:\", hidden)",
      "tip": "North has 5 rows and stays visible. South has 2 and East has 4, so both become hidden and hidden groups is 2. The report is {'East': 'hidden', 'North': 5, 'South': 'hidden'}. Hiding small groups protects the people inside them.",
      "output": "counts: {'North': 5, 'South': 2, 'East': 4}\nreport: {'East': 'hidden', 'North': 5, 'South': 'hidden'}\nhidden groups: 2\n"
    },
    "task": "Use thirteen new rows for city mask: six River rows, two Hill rows, four Lake rows and one Peak row. Count each city in {{v:mask}}. Build {{v:report}} over sorted cities so mask of {{n:5}} or more stay as numbers and smaller mask become {{s:\"hidden\"}}, while counting those groups in {{v:hidden}}. Print the raw mask, the report and the hidden group count. {{out:counts: {'river': 6, 'hill': 2, 'lake': 4, 'peak': 1}\\nreport: {'hill': 'hidden', 'lake': 'hidden', 'peak': 'hidden', 'river': 6}\\nhidden groups: 3}}",
    "expected": "counts: {'river': 6, 'hill': 2, 'lake': 4, 'peak': 1}\nreport: {'hill': 'hidden', 'lake': 'hidden', 'peak': 'hidden', 'river': 6}\nhidden groups: 3",
    "hint": "Check mask[city] >= 5 for visible groups. A group of exactly 5 stays visible; 4 or less is hidden.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*mask = \{\})(?=[^]*for city in sorted\(mask\):)(?=[^]*if mask\[city\] >= 5:)(?=[^]*report\[city\] = "hidden")(?=[^]*hidden \+= 1)(?=[^]*print\("hidden groups:", hidden\))/,
      "message": "Hide city groups under five rows in a report and count how many groups were hidden.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "round before print",
    "ref": {
      "title": "round before printing",
      "text": "A very exact summary number can point at one person. Round it before printing: round(mean, 1) keeps one decimal place and round(mean) gives a whole number.",
      "code": "mean = sum(scores) / len(scores)\nprint(mean)\nprint(round(mean, 1))\nprint(round(mean))",
      "line": "A very exact summary number can point at one person"
    },
    "lesson": {
      "lead": "A very exact summary number can point at one person. Round it before printing: round(mean, 1) keeps one decimal place and round(mean) gives a whole number. The raw mean stays in memory for the maths.",
      "steps": [
        "Store scores = [72, 81, 77, 90, 84].",
        "Compute mean = sum(scores) / len(scores).",
        "Print the exact mean, round(mean, 1) and round(mean)."
      ],
      "code": "scores = [72, 81, 77, 90, 84]\nmean = sum(scores) / len(scores)\nprint(\"exact mean:\", mean)\nprint(\"rounded 1 dp:\", round(mean, 1))\nprint(\"rounded whole:\", round(mean))",
      "tip": "The exact mean is 80.8. One decimal place gives 80.8 and the whole number is 81. Rounding hides the extra digits that could make a small group easier to narrow down.",
      "output": "exact mean: 80.8\nrounded 1 dp: 80.8\nrounded whole: 81\n"
    },
    "task": "Use five scores: {{n:66}}, {{n:73}}, {{n:79}}, {{n:68}} and {{n:85}}. Compute the exact mean as {{v:mean}}. Print the exact mean, the mean rounded to {{n:1}} decimal place and the mean rounded to a whole number. {{out:exact mean: 74.2\\nrounded 1 dp: 74.2\\nrounded whole: 74}}",
    "expected": "exact mean: 74.2\nrounded 1 dp: 74.2\nrounded whole: 74",
    "hint": "Divide the sum by len(scores). round(mean, 1) keeps one decimal and round(mean) gives the nearest whole number.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*scores = \[66, 73, 79, 68, 85\])(?=[^]*mean = sum\(scores\) \/ len\(scores\))(?=[^]*print\("rounded 1 dp:", round\(mean, 1\)\))(?=[^]*print\("rounded whole:", round\(mean\)\))/,
      "message": "Compute a mean and print it exact, rounded to one decimal and rounded to a whole number.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "shuffle with seed",
    "ref": {
      "title": "seat shuffle with seed 11",
      "text": "Shuffling hides row order, because the first row is no longer the first person. shuffle(rows) so the shuffle is reproducible.",
      "code": "rng = random.Random(11)\nrng.shuffle(rows)\nprint(rows)",
      "line": "Shuffling hides row order, because the first row is no longer the first person"
    },
    "lesson": {
      "lead": "Shuffling hides row order, because the first row is no longer the first person. Use random.Random(11).shuffle(rows) so the shuffle is reproducible. Never call random.shuffle directly, because that uses a global generator you cannot reproduce.",
      "steps": [
        "Import random and store rows = [\"row a\", \"row b\", \"row c\", \"row d\", \"row e\"].",
        "Create rng = random.Random(11) and call rng.shuffle(rows).",
        "Shuffle a fresh copy of the same list with random.Random(11).shuffle and print the order and whether both orders match."
      ],
      "code": "import random\nrows = [\"row a\", \"row b\", \"row c\", \"row d\", \"row e\"]\nrng = random.Random(11)\nrng.shuffle(rows)\nrows2 = [\"row a\", \"row b\", \"row c\", \"row d\", \"row e\"]\nrandom.Random(11).shuffle(rows2)\nprint(\"order:\", rows)\nprint(\"same seed same order:\", rows == rows2)",
      "tip": "The seed 11 gives one fixed order, so every run prints the same list. A fresh Random(11) makes the same order again. Shuffling stops row order from telling a reader anything about the people in the table.",
      "output": "order: ['row c', 'row a', 'row b', 'row e', 'row d']\nsame seed same order: True\n"
    },
    "task": "Use six new row labels: {{s:\"p7\"}}, {{s:\"p8\"}}, {{s:\"p9\"}}, {{s:\"p10\"}}, {{s:\"p11\"}} and {{s:\"p12\"}}. Import {{v:random}} and shuffle the list with {{fn:random.Random}} seeded at {{n:11}}. Shuffle a fresh copy of the same list with the same seed. Print the shuffled order and whether both orders match. {{out:order: ['p9', 'p7', 'p8', 'p12', 'p11', 'p10']\\nsame seed same order: true}}",
    "expected": "order: ['p9', 'p7', 'p8', 'p12', 'p11', 'p10']\nsame seed same order: true",
    "hint": "Create rng = random.Random(11) and call rng.shuffle(rows). Do not call random.shuffle directly.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \["p7", "p8", "p9", "p10", "p11", "p12"\])(?=[^]*rng = random\.Random\(11\))(?=[^]*rng\.shuffle\(rows\))(?=[^]*random\.Random\(11\)\.shuffle\(rows2\))(?=[^]*print\("same seed same order:", rows == rows2\))/,
      "message": "Shuffle a list with a seeded random generator and show that the same seed repeats the order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "what not to print",
    "ref": {
      "title": "what never goes in a report",
      "text": "Keep a plain-text list of what must never be printed: names, phone numbers, emails, raw rows, and live keys or secrets.",
      "code": "rules = [\n    \"never print a name, phone number or email\",\n    \"never print a live key, password or secret\",\n    \"never print a raw row when a public row will do\",\n    \"hide any group with fewer than 5 rows\"\n]\nfor rule in rules:\n    print(\"- \" + rule)",
      "line": "Keep a plain-text list of what must never be printed: names, phone numbers, emails, raw rows,…"
    },
    "lesson": {
      "lead": "Keep a plain-text list of what must never be printed: names, phone numbers, emails, raw rows, and live keys or secrets. Print the rules as words, never print a live key or a real secret value.",
      "steps": [
        "Store the 4 safety rules as plain strings in a list called rules, including one about a live key.",
        "Print the rule count.",
        "Loop over rules and print each rule after a dash."
      ],
      "code": "rules = [\n    \"never print a name, phone number or email\",\n    \"never print a live key, password or secret\",\n    \"never print a raw row when a public row will do\",\n    \"hide any group with fewer than 5 rows\"\n]\nprint(\"rules:\", len(rules))\nfor rule in rules:\n    print(\"-\", rule)",
      "tip": "The report states the rules in plain words. It never prints a live key or secret value, because a printed key is no longer secret. Printing the rule text helps a reader remember what to leave out.",
      "output": "rules: 4\n- never print a name, phone number or email\n- never print a live key, password or secret\n- never print a raw row when a public row will do\n- hide any group with fewer than 5 rows\n"
    },
    "task": "Write your own list of at least three privacy rules in {{v:rules}}. Print the number of rules, then loop over them and print each rule after a dash.",
    "expected": "",
    "hint": "Write short rule sentences in a list, for example about keys and raw values. Use a for loop to print each one.",
    "require": {
      "re": /^(?=[^]*rules\s*=\s*\[)(?=[^]*len\s*\(\s*rules\s*\))(?=[^]*for\s+\w+\s+in\s+rules\s*:\s*print\s*\()/,
      "message": "Print a plain list of privacy rules with one dash-led line per rule.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    },
    "open": true
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "small groups challenge",
    "intro": "No new words. Pick your own city rows with small groups, hide them and shuffle with a seed.",
    "task": "Pick your own rows with {{s:\"city\"}} and {{s:\"score\"}} across at least three cities, and make at least one city have fewer than {{n:5}} rows and at least one city have {{n:5}} or more rows. Count cities in {{v:counts}}, build {{v:report}} with groups under {{n:5}} set to {{s:\"hidden\"}}, count hidden groups, and compute {{v:averages}} only for visible groups rounded to {{n:1}} decimal. Import {{v:random}}, shuffle a list of your city names with {{fn:random.Random}} using a seed of your choice, and make a {{v:rules}} list of at least three privacy rules of your own. Print counts, report, hidden group count, visible averages, shuffled cities, rule count, each rule after a dash, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*>=\s*5)(?=[\s\S]*round\s*\([^\n]*,\s*1\s*\))(?=[\s\S]*random\.Random\s*\(\s*\d+\s*\)\.shuffle\s*\()(?=[\s\S]*for\s+\w+\s+in\s+rules\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Hide groups under five, average only visible groups, shuffle with a seeded Random and print your rules."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "keep allowed fields",
    "ref": {
      "title": "keep only allowed fields",
      "text": "Instead of dropping one key at a time, list the keys a report allows and build a new dict with {k: row[k] for k in allowed}. Any key not in allowed never enters the public row.",
      "code": "allowed = [\"score\", \"city\"]\npublic = {k: row[k] for k in allowed}\nprint(public)",
      "line": "Instead of dropping one key at a time, list the keys a report allows and build a new dict with…"
    },
    "lesson": {
      "lead": "Instead of dropping one key at a time, list the keys a report allows and build a new dict with {k: row[k] for k in allowed}. Any key not in allowed never enters the public row.",
      "steps": [
        "Store a fake raw row with name, phone, email, age, score and city.",
        "Set allowed = [\"score\", \"city\"].",
        "Build public = {k: row[k] for k in allowed}. Print the allowed keys, public and the sorted keys in public."
      ],
      "code": "row = {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"email\": \"avery@example.test\", \"age\": 34, \"score\": 78, \"city\": \"North\"}\nallowed = [\"score\", \"city\"]\npublic = {k: row[k] for k in allowed}\nprint(\"allowed:\", allowed)\nprint(\"public:\", public)\nprint(\"keys:\", sorted(public))",
      "tip": "The allowed list has two keys, so public has exactly score and city. Name, phone, email and age never enter public. Listing allowed keys is safer than trying to remember every key to drop.",
      "output": "allowed: ['score', 'city']\npublic: {'score': 78, 'city': 'North'}\nkeys: ['city', 'score']\n"
    },
    "task": "Use a raw row with name {{s:\"Casey Sample\"}}, phone {{s:\"555-0100-6006\"}}, email {{s:\"casey@example.test\"}}, age {{n:31}}, score {{n:84}} and city {{s:\"North\"}}. Set {{v:allowed}} to a list with city and score only. Build {{v:public}} as a dict comprehension over allowed keys. Print the allowed keys, the public dict and the sorted public keys. {{out:allowed: ['city', 'score']\\npublic: {'city': 'north', 'score': 84}\\nkeys: ['city', 'score']}}",
    "expected": "allowed: ['city', 'score']\npublic: {'city': 'north', 'score': 84}\nkeys: ['city', 'score']",
    "hint": "Use {k: row[k] for k in allowed}. Keys that are not in allowed never enter the new dict.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*row = \{"name": "Casey Sample", "phone": "555-0100-6006", "email": "casey@example\.test", "age": 31, "score": 84, "city": "North"\})(?=[^]*allowed = \["city", "score"\])(?=[^]*public = \{k: row\[k\] for k in allowed\})(?=[^]*print\("keys:", sorted\(public\.keys\(\)\)\))/,
      "message": "Keep only allowed fields in a public dict and print the result and its sorted keys.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "age band",
    "ref": {
      "title": "age band instead of age",
      "text": "An exact age can point at one person. Replace it with a band: under 18, 18-29, 30-49, 50 and over.",
      "code": "def age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"",
      "line": "An exact age can point at one person"
    },
    "lesson": {
      "lead": "An exact age can point at one person. Replace it with a band: under 18, 18-29, 30-49, 50 and over. A small function with if checks turns each age into its band.",
      "steps": [
        "Store ages = [16, 27, 34, 45, 58].",
        "Write def age_band(age): with checks for under 18, under 30 and under 50, then return \"50 and over\".",
        "Build bands = [age_band(a) for a in ages] and print bands, the first age with its band and the last age with its band."
      ],
      "code": "def age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\nages = [16, 27, 34, 45, 58]\nbands = [age_band(a) for a in ages]\nprint(\"bands:\", bands)\nprint(\"first:\", ages[0], \"->\", bands[0])\nprint(\"last:\", ages[-1], \"->\", bands[-1])",
      "tip": "16 becomes under 18, 27 becomes 18-29, 34 and 45 become 30-49, and 58 becomes 50 and over. The public table no longer needs the exact age, so one person is harder to pick out.",
      "output": "bands: ['under 18', '18-29', '30-49', '30-49', '50 and over']\nfirst: 16 -> under 18\nlast: 58 -> 50 and over\n"
    },
    "task": "Use seven ages: {{n:14}}, {{n:19}}, {{n:29}}, {{n:30}}, {{n:49}}, {{n:50}} and {{n:71}}. Write {{fn:age_band}} with bands under {{n:18}}, {{s:\"18-29\"}}, {{s:\"30-49\"}} and {{s:\"50 and over\"}}. Build {{v:bands}} with a list comprehension and print the full bands list, the first age with its band and the last age with its band. {{out:bands: ['under 18', '18-29', '18-29', '30-49', '30-49', '50 and over', '50 and over']\\nfirst: 14 -> under 18\\nlast: 71 -> 50 and over}}",
    "expected": "bands: ['under 18', '18-29', '18-29', '30-49', '30-49', '50 and over', '50 and over']\nfirst: 14 -> under 18\nlast: 71 -> 50 and over",
    "hint": "Use if checks from the youngest boundary upward and return the 50 and over band at the end. Age 30 starts the 30-49 band.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*ages = \[14, 19, 29, 30, 49, 50, 71\])(?=[^]*def age_band\(age\):)(?=[^]*if age < 18:)(?=[^]*if age < 30:)(?=[^]*if age < 50:)(?=[^]*return "50 and over")/,
      "message": "Turn exact ages into age bands with if checks and print the bands for a new list.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "to_public_row function",
    "ref": {
      "title": "to_public_row",
      "text": "to_public_row(row) keeps 3 fields and adds a short hashed id. It returns id from the email hash, masked_phone, age_band and city.",
      "code": "def to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }",
      "line": "To_public_row(row) keeps 3 fields and adds a short hashed id"
    },
    "lesson": {
      "lead": "to_public_row(row) keeps 3 fields and adds a short hashed id. It returns id from the email hash, masked_phone, age_band and city. The keys name, phone, email and age are not in the result.",
      "steps": [
        "Import hashlib and write short_id(email), mask_phone(phone), age_band(age) and to_public_row(row).",
        "to_public_row returns id, masked_phone, age_band and city; the id is the first 8 characters of sha256 of the email.",
        "Build public = to_public_row(row) for the fake row and print its keys, the public dict and the number of kept fields."
      ],
      "code": "import hashlib\ndef short_id(email):\n    return hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\n\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\ndef age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\n\ndef to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }\n\ndef check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\nrow = {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"email\": \"avery@example.test\", \"age\": 34, \"score\": 78, \"city\": \"North\"}\npublic = to_public_row(row)\nprint(\"keys:\", list(public.keys()))\nprint(\"public:\", public)\nprint(\"kept fields:\", len(public) - 1)",
      "tip": "The public dict has id plus three kept fields: masked_phone, age_band and city. The masked phone keeps only 01 at the end, and the age band hides the exact age 34. The name, raw phone, email and exact age are gone.",
      "output": "keys: ['id', 'masked_phone', 'age_band', 'city']\npublic: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': '30-49', 'city': 'North'}\nkept fields: 3\n"
    },
    "task": "Use one fake row with name {{s:\"Casey Sample\"}}, phone {{s:\"555-0100-6006\"}}, email {{s:\"casey@example.test\"}}, age {{n:31}}, score {{n:90}} and city {{s:\"North\"}}. Write {{fn:short_id}}, {{fn:mask_phone}}, {{fn:age_band}} and {{fn:to_public_row}}. Build {{v:public}} with to_public_row and print its keys, the public dict and the number of kept fields. {{out:keys: ['id', 'masked_phone', 'age_band', 'city']\\npublic: {'id': 'd4ccfa84', 'masked_phone': '***********06', 'age_band': '30-49', 'city': 'north'}\\nkept fields: 4}}",
    "expected": "keys: ['id', 'masked_phone', 'age_band', 'city']\npublic: {'id': 'd4ccfa84', 'masked_phone': '***********06', 'age_band': '30-49', 'city': 'north'}\nkept fields: 4",
    "hint": "to_public_row returns exactly four keys: id, masked_phone, age_band and city. The id is the first 8 characters of the email SHA 256 digest.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def short_id\(email\):)(?=[^]*def mask_phone\(phone\):)(?=[^]*def age_band\(age\):)(?=[^]*def to_public_row\(row\):)(?=[^]*public = to_public_row\(row\))(?=[^]*print\("kept fields:", len\(public\)\))/,
      "message": "Build a public row with a hashed id, masked phone, age band and city, dropping all direct identifiers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "public rows comprehension",
    "ref": {
      "title": "apply to every row",
      "text": "Apply to_public_row to a whole table with a list comprehension: public_rows = [to_public_row(r) for r in rows]. The raw rows stay separate, and the public list has one safe dict per person.",
      "code": "public_rows = [to_public_row(r) for r in rows]\nprint(len(public_rows))\nprint(public_rows[0])",
      "line": "Apply to_public_row to a whole table with a list comprehension: public_rows =…"
    },
    "lesson": {
      "lead": "Apply to_public_row to a whole table with a list comprehension: public_rows = [to_public_row(r) for r in rows]. The raw rows stay separate, and the public list has one safe dict per person.",
      "steps": [
        "Store 3 fake people rows with name, phone, email, age, score and city.",
        "Write the helpers and to_public_row as in the last lesson.",
        "Build public_rows = [to_public_row(r) for r in rows] and print the row count, the first public row and whether any public row has a name key."
      ],
      "code": "import hashlib\ndef short_id(email):\n    return hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\n\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\ndef age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\n\ndef to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }\n\ndef check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\nrows = [\n    {\"name\": \"Avery Fake\", \"phone\": \"555-0100-1001\", \"email\": \"avery@example.test\", \"age\": 34, \"score\": 78, \"city\": \"North\"},\n    {\"name\": \"Blake Sample\", \"phone\": \"555-0100-2002\", \"email\": \"blake@example.test\", \"age\": 27, \"score\": 91, \"city\": \"South\"},\n    {\"name\": \"Casey Demo\", \"phone\": \"555-0100-3003\", \"email\": \"casey@example.test\", \"age\": 17, \"score\": 65, \"city\": \"North\"}\n]\npublic_rows = [to_public_row(r) for r in rows]\nprint(\"rows:\", len(public_rows))\nprint(\"first:\", public_rows[0])\nprint(\"no name key:\", all(\"name\" not in r for r in public_rows))",
      "tip": "The public list has 3 rows, one for each fake person. The first row has the short id, masked phone, age band and city. No public row has a name key, and the raw rows are still untouched in rows.",
      "output": "rows: 3\nfirst: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': '30-49', 'city': 'North'}\nno name key: True\n"
    },
    "task": "Use three fake people: name {{s:\"Drew Example\"}}, phone {{s:\"555-0100-4004\"}}, email {{s:\"drew@example.test\"}}, age {{n:45}}, score {{n:81}}, city {{s:\"East\"}}; name {{s:\"Ellis Mock\"}}, phone {{s:\"555-0100-5005\"}}, email {{s:\"ellis@example.test\"}}, age {{n:23}}, score {{n:74}}, city {{s:\"West\"}}; and name {{s:\"Finley Test\"}}, phone {{s:\"555-0100-6006\"}}, email {{s:\"finley@example.test\"}}, age {{n:58}}, score {{n:88}}, city {{s:\"East\"}}. Use the helpers and {{fn:to_public_row}} from the lesson to build {{v:public_rows}} with a list comprehension. Print the row count, the first public row and whether any row has a name key. {{out:rows: 3\\nfirst: {'id': '021686f1', 'masked_phone': '***********04', 'age_band': '30-49', 'city': 'east'}\\nno name key: true}}",
    "expected": "rows: 3\nfirst: {'id': '021686f1', 'masked_phone': '***********04', 'age_band': '30-49', 'city': 'east'}\nno name key: true",
    "hint": "Apply to_public_row to each raw row in a list comprehension. The public rows never contain name or phone keys.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \[)(?=[^]*def to_public_row\(row\):)(?=[^]*public_rows = \[to_public_row\(r\) for r in rows\])(?=[^]*print\("rows:", len\(public_rows\)\))(?=[^]*print\("first:", public_rows\[0\]\))(?=[^]*print\("no name key:", all\("name" not in r for r in public_rows\)\))/,
      "message": "Apply to_public_row to a whole table with a list comprehension and check that no name key remains.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "check public row",
    "ref": {
      "title": "a loud check on public rows",
      "text": "Write a tiny check_public(row) that fails loudly if a public row still has a name or a phone key. It raises ValueError with a clear message.",
      "code": "def check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True",
      "line": "Write a tiny check_public(row) that fails loudly if a public row still has a name or a phone key"
    },
    "lesson": {
      "lead": "Write a tiny check_public(row) that fails loudly if a public row still has a name or a phone key. It raises ValueError with a clear message. Silent bad data is worse than a stopped program.",
      "steps": [
        "Write def check_public(row): that raises ValueError when \"name\" is in row or when \"phone\" is in row, and returns True otherwise.",
        "Make a good public row and a bad row that still has a phone key.",
        "Print whether the good row passes, catch ValueError for the bad row and print the error, then print that the program keeps running."
      ],
      "code": "def check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\ngood = {\"id\": \"abc12345\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"}\nbad = {\"id\": \"abc12345\", \"phone\": \"555-0100-1001\", \"city\": \"North\"}\nprint(\"good row passes:\", check_public(good))\ntry:\n    check_public(bad)\nexcept ValueError as err:\n    print(\"bad row stopped:\", err)\nprint(\"still running after check:\", True)",
      "tip": "The good row has masked_phone, not phone, so it passes. The bad row still has a phone key, so check_public raises ValueError with the message public row still has a phone key. The try block catches it and the program keeps running.",
      "output": "good row passes: True\nbad row stopped: public row still has a phone key\nstill running after check: True\n"
    },
    "task": "Use a good public row with id {{s:\"g1h2i3j4\"}}, masked phone, age band {{s:\"18-29\"}} and city {{s:\"North\"}}. Use a bad row with id {{s:\"bad1\"}}, a name key, masked phone and city. Write {{fn:check_public}} that raises {{v:ValueError}} when name or phone is present and returns true otherwise. Print whether the good row passes. Call the check on the bad row inside a try block, catch ValueError and print the message after {{s:\"bad row stopped:\"}}. Then print that the program is still running. {{out:good row passes: true\\nbad row stopped: public row still has a name key\\nstill running after check: true}}",
    "expected": "good row passes: true\nbad row stopped: public row still has a name key\nstill running after check: true",
    "hint": "Raise ValueError with the message public row still has a name key when name is in the row. Return True when both checks pass.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def check_public\(row\):)(?=[^]*raise ValueError\("public row still has a name key"\))(?=[^]*raise ValueError\("public row still has a phone key"\))(?=[^]*print\("good row passes:", check_public\(good\)\))(?=[^]*except ValueError as err:)(?=[^]*print\("still running after check:", True\))/,
      "message": "Write a loud public-row check that raises ValueError on a name key, catch it and show the program continues.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "public view challenge",
    "intro": "No new words. Pick your own four people, build a public view and catch a bad row.",
    "task": "Pick your own four people, each a dict with {{s:\"name\"}}, {{s:\"phone\"}}, {{s:\"email\"}}, {{s:\"age\"}}, {{s:\"score\"}} and {{s:\"city\"}}. Write helpers {{fn:short_id}} (first {{n:8}} sha256 characters of email), {{fn:mask_phone}} (stars then last two digits), {{fn:age_band}} (under 18, 18-29, 30-49, 50 and over), {{fn:to_public_row}} and {{fn:check_public}} that raises when name or phone is present. Build {{v:public_rows}} and run {{fn:check_public}} on every row. Make a bad row with {{s:\"id\"}} and a name key, catch its error and record the message. Print row count, first public row, checked count, bad row message, whether no raw keys remain, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+short_id\s*\()(?=[\s\S]*def\s+mask_phone\s*\()(?=[\s\S]*def\s+age_band\s*\()(?=[\s\S]*def\s+to_public_row\s*\()(?=[\s\S]*def\s+check_public\s*\()(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*to_public_row\(r\))(?=[\s\S]*\ball\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write the public-view helpers, raise on a bad row, check every row and print the summary."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "check every row",
    "ref": {
      "title": "check every public row",
      "text": "Run check_public on every row in the public list with a loop. Count the rows that pass.",
      "code": "checked = 0\nfor row in public_rows:\n    check_public(row)\n    checked += 1\nprint(checked == len(public_rows))",
      "line": "Run check_public on every row in the public list with a loop"
    },
    "lesson": {
      "lead": "Run check_public on every row in the public list with a loop. Count the rows that pass. If one row still has a name or phone key, the ValueError stops the report before anyone sees it.",
      "steps": [
        "Write def check_public(row): that raises ValueError for a name key or a phone key.",
        "Store 2 safe public rows with id, masked_phone, age_band and city.",
        "Loop over public_rows, call check_public(row) and add 1 to checked. Print the row count, checked rows and whether every row was checked."
      ],
      "code": "def check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\npublic_rows = [\n    {\"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"},\n    {\"id\": \"e5f6a7b8\", \"masked_phone\": \"***********02\", \"age_band\": \"18-29\", \"city\": \"South\"}\n]\nchecked = 0\nfor row in public_rows:\n    check_public(row)\n    checked += 1\nprint(\"public rows:\", len(public_rows))\nprint(\"checked rows:\", checked)\nprint(\"all checked:\", checked == len(public_rows))",
      "tip": "Both public rows pass the check, so checked rows is 2 and all checked is True. The loop gives the same check to every row, so one unsafe row cannot slip through at the end of the table.",
      "output": "public rows: 2\nchecked rows: 2\nall checked: True\n"
    },
    "task": "Use four safe public rows with ids {{s:\"m1n2o3p4\"}}, {{s:\"q5r6s7t8\"}}, {{s:\"u9v0w1x2\"}} and {{s:\"y3z4a5b6\"}}, each with a masked phone, age band and city. Write {{fn:check_public}} that raises ValueError for name or phone keys and returns true otherwise. Loop over {{v:public_rows}}, call check_public and count the rows. Print the public row count, checked row count and whether all rows were checked. {{out:public rows: 4\\nchecked rows: 4\\nall checked: true}}",
    "expected": "public rows: 4\nchecked rows: 4\nall checked: true",
    "hint": "Set checked = 0 before the loop. Call check_public inside the loop, then add 1 to checked.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*def check_public\(row\):)(?=[^]*public_rows = \[)(?=[^]*checked = 0)(?=[^]*check_public\(row\))(?=[^]*print\("all checked:", checked == len\(public_rows\)\))/,
      "message": "Check every row in a list of safe public rows and print how many rows passed the check.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "bad row test",
    "ref": {
      "title": "the check stops both leaks",
      "text": "Test the check with two bad rows: one still has a name key and one still has a phone key. Each call raises ValueError, and try/except catches the error.",
      "code": "for label, bad in [(\"name\", bad_name), (\"phone\", bad_phone)]:\n    try:\n        check_public(bad)\n    except ValueError as err:\n        print(label, \"stopped:\", err)",
      "line": "Test the check with two bad rows: one still has a name key and one still has a phone key"
    },
    "lesson": {
      "lead": "Test the check with two bad rows: one still has a name key and one still has a phone key. Each call raises ValueError, and try/except catches the error. A loud failure tells you which key is wrong before a report goes out.",
      "steps": [
        "Write def check_public(row): that raises ValueError for a name key or a phone key.",
        "Make bad_name with a name key and bad_phone with a phone key.",
        "Loop over both bad rows in try/except ValueError, print the label and error, and count how many rows were stopped."
      ],
      "code": "def check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\nbad_name = {\"id\": \"bad00001\", \"name\": \"Avery Fake\", \"masked_phone\": \"***********01\", \"city\": \"North\"}\nbad_phone = {\"id\": \"bad00002\", \"phone\": \"555-0100-1001\", \"masked_phone\": \"***********02\", \"city\": \"South\"}\nstopped = 0\nfor label, bad in [(\"name\", bad_name), (\"phone\", bad_phone)]:\n    try:\n        check_public(bad)\n    except ValueError as err:\n        print(label, \"stopped:\", err)\n        stopped += 1\nprint(\"stopped rows:\", stopped)",
      "tip": "bad_name stops with public row still has a name key. bad_phone stops with public row still has a phone key. stopped rows is 2. The check covers both leaks, so a masked_phone key is fine but a raw phone key is not.",
      "output": "name stopped: public row still has a name key\nphone stopped: public row still has a phone key\nstopped rows: 2\n"
    },
    "task": "Use two bad rows: {{v:bad_name}} with id {{s:\"bad00013\"}}, a name key, masked phone and city {{s:\"North\"}}; and {{v:bad_phone}} with id {{s:\"bad00014\"}}, a phone key, masked phone and city {{s:\"East\"}}. Write {{fn:check_public}} with checks for name and phone. Loop over pairs for {{s:\"name\"}} and {{s:\"phone\"}} in a try block, catch ValueError and print the label, the word stopped and the error. Count how many rows were stopped and print the count. {{out:name stopped: public row still has a name key\\nphone stopped: public row still has a phone key\\nstopped rows: 2}}",
    "expected": "name stopped: public row still has a name key\nphone stopped: public row still has a phone key\nstopped rows: 2",
    "hint": "Check the name key before the phone key. The two error messages are the same as the lesson and the loop stops each row with one error.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*bad_name = \{)(?=[^]*bad_phone = \{)(?=[^]*def check_public\(row\):)(?=[^]*for label, row in \[\("name", bad_name\), \("phone", bad_phone\)\]:)(?=[^]*except ValueError as err:)(?=[^]*print\("stopped rows:", stopped\))/,
      "message": "Test the public-row check with a bad name row and a bad phone row, catching each error.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "json public rows",
    "ref": {
      "title": "public rows as json lines",
      "text": "dumps(row, sort_keys=True) turns a public dict into one text line with keys in a fixed order. It is easy to check by eye, and only the keys in the dict can appear.",
      "code": "import json\nlines = [json.dumps(r, sort_keys=True) for r in public_rows]\nprint(lines[0])",
      "line": "Dumps(row, sort_keys=True) turns a public dict into one text line with keys in a fixed order"
    },
    "lesson": {
      "lead": "json.dumps(row, sort_keys=True) turns a public dict into one text line with keys in a fixed order. It is easy to check by eye, and only the keys in the dict can appear. Never build a line by pasting a raw row.",
      "steps": [
        "Import json and store 2 safe public rows with id, masked_phone, age_band and city.",
        "Build lines = [json.dumps(r, sort_keys=True) for r in public_rows].",
        "Print the line count, the first line and whether the joined text has a name key."
      ],
      "code": "import json\npublic_rows = [\n    {\"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"},\n    {\"id\": \"e5f6a7b8\", \"masked_phone\": \"***********02\", \"age_band\": \"18-29\", \"city\": \"South\"}\n]\nlines = [json.dumps(r, sort_keys=True) for r in public_rows]\nprint(\"json rows:\", len(lines))\nprint(\"first line:\", lines[0])\nprint(\"no name text:\", \"name\" not in \" \".join(lines))",
      "tip": "Each row becomes one json line. sort_keys puts age_band, city, id and masked_phone in the same order every run. The joined text has no name key, so only the public fields can be seen.",
      "output": "json rows: 2\nfirst line: {\"age_band\": \"30-49\", \"city\": \"North\", \"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\"}\nno name text: True\n"
    },
    "task": "Use three safe public rows with ids {{s:\"a1b2c3d4\"}}, {{s:\"e5f6a7b8\"}} and {{s:\"i9j0k1l2\"}}, each with masked phone, age band and city. Import {{v:json}} and build {{v:shield}} with {{fn:json.dumps}} using sort_keys true for each row. Print the line count, the first line and whether the joined shield contain the text name. {{out:json rows: 3\\nfirst line: {\"age_band\": \"18-29\", \"city\": \"east\", \"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\"}\\nno name text: true}}",
    "expected": "json rows: 3\nfirst line: {\"age_band\": \"18-29\", \"city\": \"east\", \"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\"}\nno name text: true",
    "hint": "json.dumps with sort_keys=True puts keys in alphabetical order. Join the lines with a space before the text check.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*import json)(?=[^]*public_rows = \[)(?=[^]*shield = \[json\.dumps\(r, sort_keys=True\) for r in public_rows\])(?=[^]*print\("json rows:", len\(shield\)\))(?=[^]*print\("no name text:", "name" not in " "\.join\(shield\)\))/,
      "message": "Convert safe public rows to sorted-key JSON shield and check that no name text appears.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "visible city totals",
    "ref": {
      "title": "visible totals only",
      "text": "From a list of public rows, count rows per city and keep only the totals of 5 or more. Put the visible totals in one dict and count how many city groups were hidden.",
      "code": "visible = {}\nhidden = 0\nfor city in sorted(counts):\n    if counts[city] >= 5:\n        visible[city] = counts[city]\n    else:\n        hidden += 1\nprint(visible, hidden)",
      "line": "From a list of public rows, count rows per city and keep only the totals of 5 or more"
    },
    "lesson": {
      "lead": "From a list of public rows, count rows per city and keep only the totals of 5 or more. Put the visible totals in one dict and count how many city groups were hidden. Small groups never show a number in the report.",
      "steps": [
        "Store 9 safe public rows: North 5, South 3 and East 1, each with id and city.",
        "Count rows per city in counts, then build visible with counts of 5 or more and count hidden groups.",
        "Print all city counts, the visible totals and the hidden group count."
      ],
      "code": "public_rows = [\n    {\"id\": \"r0000001\", \"city\": \"North\"},\n    {\"id\": \"r0000002\", \"city\": \"North\"},\n    {\"id\": \"r0000003\", \"city\": \"North\"},\n    {\"id\": \"r0000004\", \"city\": \"North\"},\n    {\"id\": \"r0000005\", \"city\": \"North\"},\n    {\"id\": \"r0000006\", \"city\": \"South\"},\n    {\"id\": \"r0000007\", \"city\": \"South\"},\n    {\"id\": \"r0000008\", \"city\": \"South\"},\n    {\"id\": \"r0000009\", \"city\": \"East\"}\n]\ncounts = {}\nfor packet in public_rows:\n    city = packet[\"city\"]\n    counts[city] = counts.get(city, 0) + 1\nvisible = {}\nhidden = 0\nfor city in sorted(counts):\n    if counts[city] >= 5:\n        visible[city] = counts[city]\n    else:\n        hidden += 1\nprint(\"counts:\", counts)\nprint(\"visible totals:\", visible)\nprint(\"hidden groups:\", hidden)",
      "tip": "North has 5 rows and is visible. South with 3 and East with 1 are hidden, so hidden groups is 2. The report shows only {'North': 5}. The hidden groups have no number in the report, so nobody in them can be picked out.",
      "output": "counts: {'North': 5, 'South': 3, 'East': 1}\nvisible totals: {'North': 5}\nhidden groups: 2\n"
    },
    "task": "Set {{v:public_rows}} to twelve safe public rows with ids {{v:r1000001}} to {{v:r1000012}}: five North rows, three West rows, one East row and three South rows, each a dict with id and city. Count rows per city, build {{v:visible}} with only totals of {{n:5}} or more, and count hidden groups. Print all city counts, the visible totals and the hidden group count. {{out:counts: {'north': 5, 'west': 3, 'east': 1, 'south': 3}\\nvisible totals: {'north': 5}\\nhidden groups: 3}}",
    "expected": "counts: {'north': 5, 'west': 3, 'east': 1, 'south': 3}\nvisible totals: {'north': 5}\nhidden groups: 3",
    "hint": "Count all cities first, then keep only counts that are at least 5. A city with 4 or fewer rows adds 1 to hidden.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*public_rows = \[)(?=[^]*counts = \{\})(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*if (?:counts\[city\]|count) >= 5:)(?=[^]*visible\[city\] = (?:counts\[city\]|count))(?=[^]*hidden \+= 1)(?=[^]*print\("hidden groups:", hidden\))/,
      "message": "Count public rows per city, show only totals of five or more and count hidden groups.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "visible averages",
    "ref": {
      "title": "visible group averages",
      "text": "Only visible groups get an average. For each city with at least 5 rows, divide its total by its count and round to 1 decimal place.",
      "code": "averages = {city: round(sum(dossier[\"score\"] for dossier in rows if dossier[\"city\"] == city) / counts[city], 1)\n            for city in sorted(counts) if counts[city] >= 5}\nprint(averages)",
      "line": "Only visible groups get an average"
    },
    "lesson": {
      "lead": "Only visible groups get an average. For each city with at least 5 rows, divide its total by its count and round to 1 decimal place. Hidden groups get no average at all, so a tiny group cannot expose one person's score.",
      "steps": [
        "Store 11 fake rows with city and score (North 5, South 2, East 4).",
        "Count rows per city in counts and count how many groups are under 5.",
        "Build averages with a dict comprehension over sorted(counts), only when counts[city] >= 5, rounded to 1 decimal. Print counts, visible averages and hidden groups."
      ],
      "code": "rows = [\n    {\"city\": \"North\", \"score\": 72},\n    {\"city\": \"North\", \"score\": 80},\n    {\"city\": \"North\", \"score\": 88},\n    {\"city\": \"North\", \"score\": 95},\n    {\"city\": \"North\", \"score\": 84},\n    {\"city\": \"South\", \"score\": 65},\n    {\"city\": \"South\", \"score\": 70},\n    {\"city\": \"East\", \"score\": 60},\n    {\"city\": \"East\", \"score\": 74},\n    {\"city\": \"East\", \"score\": 69},\n    {\"city\": \"East\", \"score\": 77}\n]\ncounts = {}\nfor folder in rows:\n    city = folder[\"city\"]\n    counts[city] = counts.get(city, 0) + 1\naverages = {city: round(sum(folder[\"score\"] for folder in rows if folder[\"city\"] == city) / counts[city], 1) for city in sorted(counts) if counts[city] >= 5}\nhidden = sum(1 for city in counts if counts[city] < 5)\nprint(\"counts:\", counts)\nprint(\"visible averages:\", averages)\nprint(\"hidden groups:\", hidden)",
      "tip": "Only North has at least 5 rows. Its mean is 419 / 5 = 83.8, rounded to one decimal. South and East are hidden, so they get no average. The visible averages dict is {'North': 83.8} and hidden groups is 2.",
      "output": "counts: {'North': 5, 'South': 2, 'East': 4}\nvisible averages: {'North': 83.8}\nhidden groups: 2\n"
    },
    "task": "Use ten fake rows with city and score: six West rows with scores {{n:62}}, {{n:68}}, {{n:71}}, {{n:75}}, {{n:79}} and {{n:88}}; two East rows with scores {{n:50}} and {{n:58}}; and one North row with score {{n:91}}. Count rows per city and count hidden groups under {{n:5}}. Build {{v:averages}} over sorted cities only for groups of {{n:5}} or more, rounded to {{n:1}} decimal. Print the visible averages and hidden group count. {{out:visible averages: {'west': 73.8}\\nhidden groups: 2}}",
    "expected": "visible averages: {'west': 73.8}\nhidden groups: 2",
    "hint": "Only West has enough rows for an average. Compute its average from its six scores and hide the East and North groups entirely.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*rows = \()(?=[^]*if counts\[city\] >= 5:)(?=[^]*averages\[city\] = round\(sum\(vals\) \/ len\(vals\), 1\))(?=[^]*hidden = sum\(1 for city in counts if counts\[city\] < 5\))(?=[^]*print\("visible averages:", averages\))/,
      "message": "Average only city groups of five or more rows and print the hidden group count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "public report for six people",
    "intro": "No new words. Pick your own six people, build a checked public view and hide small cities.",
    "task": "Pick your own six people, each a dict with {{s:\"name\"}}, {{s:\"phone\"}}, {{s:\"email\"}}, {{s:\"age\"}} and {{s:\"city\"}}, and put {{n:5}} of them in one city and one in a smaller city. Write {{fn:short_id}}, {{fn:mask_phone}}, {{fn:age_band}}, {{fn:to_public_row}} and {{fn:check_public}}. Build {{v:public_rows}} with a list comprehension and check every row. Print row count, checked count, the first public row as sorted-key JSON with {{fn:json.dumps}}, the visible city totals of {{n:5}} or more, hidden group count, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+short_id\s*\()(?=[\s\S]*def\s+mask_phone\s*\()(?=[\s\S]*def\s+age_band\s*\()(?=[\s\S]*def\s+to_public_row\s*\()(?=[\s\S]*def\s+check_public\s*\()(?=[\s\S]*json\.dumps\s*\([^)]*sort_keys\s*=\s*True)(?=[\s\S]*>=\s*5)(?=[\s\S]*hidden)(?=[\s\S]*print\s*\()/,
      "message": "Write the public-view helpers, check every row, print sorted-key JSON, visible totals of five or more and the hidden count."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "exact public keys",
    "ref": {
      "title": "only the expected keys",
      "text": "A public row should have exactly four keys: id, masked_phone, age_band and city. Compare set(row.keys()) with a set of allowed keys. Any extra key, such as name or phone, shows up at once.",
      "code": "allowed = {\"id\", \"masked_phone\", \"age_band\", \"city\"}\nbad_rows = [r for r in public_rows if set(r.keys()) != allowed]\nprint(len(bad_rows) == 0)",
      "line": "A public row should have exactly four keys: id, masked_phone, age_band and city"
    },
    "lesson": {
      "lead": "A public row should have exactly four keys: id, masked_phone, age_band and city. Compare set(row.keys()) with a set of allowed keys. Any extra key, such as name or phone, shows up at once.",
      "steps": [
        "Store allowed = {\"id\", \"masked_phone\", \"age_band\", \"city\"} and 3 safe public rows.",
        "Build bad_rows = [r for r in public_rows if set(r.keys()) != allowed].",
        "Print the row count, the sorted allowed keys, the bad row count and whether only expected keys are present."
      ],
      "code": "allowed = {\"id\", \"masked_phone\", \"age_band\", \"city\"}\npublic_rows = [\n    {\"id\": \"r1000001\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"},\n    {\"id\": \"r1000002\", \"masked_phone\": \"***********02\", \"age_band\": \"18-29\", \"city\": \"South\"},\n    {\"id\": \"r1000003\", \"masked_phone\": \"***********03\", \"age_band\": \"50 and over\", \"city\": \"North\"}\n]\nbad_rows = [r for r in public_rows if set(r.keys()) != allowed]\nprint(\"rows:\", len(public_rows))\nprint(\"allowed keys:\", sorted(allowed))\nprint(\"bad key rows:\", len(bad_rows))\nprint(\"only expected keys:\", len(bad_rows) == 0)",
      "tip": "Each public row has the same four keys, so bad_rows is empty and only expected keys is True. A raw row with name or phone would have a different key set and land in bad_rows. Then the report stops before printing it.",
      "output": "rows: 3\nallowed keys: ['age_band', 'city', 'id', 'masked_phone']\nbad key rows: 0\nonly expected keys: True\n"
    },
    "task": "Set {{v:allowed}} to a set with id, masked_phone, age_band and city. Use three safe public rows with ids {{v:r2000001}}, {{v:r2000002}} and {{v:r2000003}}. Build {{v:bad_rows}} with rows whose key set differs from allowed. Print the row count, sorted allowed keys, bad key row count and whether only expected keys are present. {{out:rows: 3\\nallowed keys: ['age_band', 'city', 'id', 'masked_phone']\\nbad key rows: 0\\nonly expected keys: true}}",
    "expected": "rows: 3\nallowed keys: ['age_band', 'city', 'id', 'masked_phone']\nbad key rows: 0\nonly expected keys: true",
    "hint": "Compare set(row.keys()) with allowed for each row. An empty bad_rows list means every row has the exact allowed keys.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*allowed = \{"id", "masked_phone", "age_band", "city"\})(?=[^]*bad_rows = \[r for r in public_rows if set\(r\.keys\(\)\) != allowed\])(?=[^]*print\("allowed keys:", sorted\(allowed\)\))(?=[^]*print\("only expected keys:", len\(bad_rows\) == 0\))/,
      "message": "Check that public rows have exactly the four allowed keys and print the key check result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "json first and last",
    "ref": {
      "title": "first and last json lines",
      "text": "When a public table is printed as json lines, check the first line and the last line.",
      "code": "lines = [json.dumps(r, sort_keys=True) for r in public_rows]\nprint(lines[0])\nprint(lines[-1])",
      "line": "When a public table is printed as json lines, check the first line and the last line"
    },
    "lesson": {
      "lead": "When a public table is printed as json lines, check the first line and the last line. A fixed key order with sort_keys=True lets you see the fields at a glance, and the line count shows every row made it.",
      "steps": [
        "Import json and store 3 safe public rows.",
        "Build lines = [json.dumps(r, sort_keys=True) for r in public_rows].",
        "Print the first line, the last line and the line count."
      ],
      "code": "import json\npublic_rows = [\n    {\"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"},\n    {\"id\": \"e5f6a7b8\", \"masked_phone\": \"***********02\", \"age_band\": \"18-29\", \"city\": \"South\"},\n    {\"id\": \"i9j0k1l2\", \"masked_phone\": \"***********03\", \"age_band\": \"50 and over\", \"city\": \"East\"}\n]\nlines = [json.dumps(r, sort_keys=True) for r in public_rows]\nprint(\"first line:\", lines[0])\nprint(\"last line:\", lines[-1])\nprint(\"line count:\", len(lines))",
      "tip": "The first line starts with age_band because sort_keys puts the keys in alphabetical order: age_band, city, id, masked_phone. The last line shows the last public row, and line count is 3. Every line has only safe fields.",
      "output": "first line: {\"age_band\": \"30-49\", \"city\": \"North\", \"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\"}\nlast line: {\"age_band\": \"50 and over\", \"city\": \"East\", \"id\": \"i9j0k1l2\", \"masked_phone\": \"***********03\"}\nline count: 3\n"
    },
    "task": "Use four safe public rows with ids {{v:p1000001}} to {{v:p1000004}}. Row one has age band under {{n:18}}, city North and masked phone ending {{s:\"01\"}}; row two has age band {{s:\"18-29\"}}, city East and masked phone ending {{s:\"02\"}}; row three has age band {{s:\"30-49\"}}, city North and masked phone ending {{s:\"03\"}}; row four has age band {{n:50}} and over, city West and masked phone ending {{s:\"04\"}}. Import {{v:json}} and build {{v:veil}} with {{fn:json.dumps}} using sort_keys true. Print the first line, last line and line count. {{out:first line: {\"age_band\": \"under 18\", \"city\": \"north\", \"id\": \"p1000001\", \"masked_phone\": \"***********01\"}\\nlast line: {\"age_band\": \"50 and over\", \"city\": \"west\", \"id\": \"p1000004\", \"masked_phone\": \"***********04\"}\\nline count: 4}}",
    "expected": "first line: {\"age_band\": \"under 18\", \"city\": \"north\", \"id\": \"p1000001\", \"masked_phone\": \"***********01\"}\nlast line: {\"age_band\": \"50 and over\", \"city\": \"west\", \"id\": \"p1000004\", \"masked_phone\": \"***********04\"}\nline count: 4",
    "hint": "Build rows in order with keys id, masked_phone, age_band and city, then let sort_keys put the JSON keys in order. The last input row is veil[-1].",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*import json)(?=[^]*public_rows = \[)(?=[^]*"id": "p1000001")(?=[^]*"id": "p1000004")(?=[^]*veil = \[json\.dumps\(r, sort_keys=True\) for r in public_rows\])(?=[^]*print\("last line:", veil\[-1\]\))/,
      "message": "Turn four safe public rows into sorted-key JSON veil and print the first, last and count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "scan output for raw values",
    "ref": {
      "title": "scan the output for raw values",
      "text": "Before sharing, scan the joined output for any raw value you know was in the input, such as a fake name or a fake phone. If the raw text is found, the output is not clean yet.",
      "code": "text = \"\\n\".join(lines)\nprint(raw_name in text, raw_phone in text)\nprint(\"clean output:\", raw_name not in text and raw_phone not in text)",
      "line": "Before sharing, scan the joined output for any raw value you know was in the input, such as a…"
    },
    "lesson": {
      "lead": "Before sharing, scan the joined output for any raw value you know was in the input, such as a fake name or a fake phone. If the raw text is found, the output is not clean yet.",
      "steps": [
        "Import json and store 2 safe public rows.",
        "Set raw_name = \"Avery Fake\" and raw_phone = \"555-0100-1001\" from the raw row you cleaned.",
        "Join the json lines into text and print whether raw_name is in text, whether raw_phone is in text, and whether the output is clean."
      ],
      "code": "import json\npublic_rows = [\n    {\"id\": \"a1b2c3d4\", \"masked_phone\": \"***********01\", \"age_band\": \"30-49\", \"city\": \"North\"},\n    {\"id\": \"e5f6a7b8\", \"masked_phone\": \"***********02\", \"age_band\": \"18-29\", \"city\": \"South\"}\n]\nlines = [json.dumps(ledger, sort_keys=True) for ledger in public_rows]\nraw_name = \"Avery Fake\"\nraw_phone = \"555-0100-1001\"\ntext = \"\\n\".join(lines)\nprint(\"has raw name:\", raw_name in text)\nprint(\"has raw phone:\", raw_phone in text)\nprint(\"clean output:\", raw_name not in text and raw_phone not in text)",
      "tip": "The joined text has the masked phone ending in 01, not the raw phone, and no name. Both raw checks are False, so clean output is True. This scan is a simple last guard before you paste a report anywhere.",
      "output": "has raw name: False\nhas raw phone: False\nclean output: True\n"
    },
    "task": "Use three safe public rows with ids {{v:c1000001}}, {{v:c1000002}} and {{v:c1000003}}. Set {{v:raw_name}} to {{s:\"Casey Sample\"}} and {{v:raw_phone}} to {{s:\"555-0100-6006\"}}. Import {{v:json}}, build the sorted-key JSON lines and join them into {{v:text}}. Print whether the raw name is in the text, whether the raw phone is in the text and whether the output is clean. {{out:has raw name: false\\nhas raw phone: false\\nclean output: true}}",
    "expected": "has raw name: false\nhas raw phone: false\nclean output: true",
    "hint": "Join the JSON lines with a space before searching. The clean flag is true only when neither raw value is found.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*raw_name = "Casey Sample")(?=[^]*raw_phone = "555-0100-6006")(?=[^]*text = " "\.join\(\[json\.dumps\(r, sort_keys=True\) for r in public_rows\]\))(?=[^]*print\("has raw name:", raw_name in text\))(?=[^]*print\("clean output:", raw_name not in text and raw_phone not in text\))/,
      "message": "Scan joined JSON public rows for a raw name and phone and print whether the output is clean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "shuffle public rows",
    "ref": {
      "title": "shuffle the public rows",
      "text": "Shuffle the public rows before you print them, so the original order gives nothing away. shuffle on the list; a second Random(11) gives the same order again.",
      "code": "random.Random(11).shuffle(public_rows)\nprint([my_shield[\"id\"] for my_shield in public_rows])",
      "line": "Shuffle the public rows before you print them, so the original order gives nothing away"
    },
    "lesson": {
      "lead": "Shuffle the public rows before you print them, so the original order gives nothing away. Use random.Random(11).shuffle on the list; a second Random(11) gives the same order again. Never shuffle the raw rows, only the public copy.",
      "steps": [
        "Import random and store 5 safe public rows with ids s0000001 to s0000005.",
        "Shuffle public_rows with random.Random(11).shuffle(public_rows).",
        "Make a fresh list of the same ids, shuffle it with Random(11) and print the id order and whether both orders match."
      ],
      "code": "import random\npublic_rows = [\n    {\"id\": \"s0000001\", \"city\": \"North\"},\n    {\"id\": \"s0000002\", \"city\": \"South\"},\n    {\"id\": \"s0000003\", \"city\": \"East\"},\n    {\"id\": \"s0000004\", \"city\": \"West\"},\n    {\"id\": \"s0000005\", \"city\": \"North\"}\n]\nrandom.Random(11).shuffle(public_rows)\norder = [my_mask[\"id\"] for my_mask in public_rows]\nids = [\"s0000001\", \"s0000002\", \"s0000003\", \"s0000004\", \"s0000005\"]\nids2 = list(ids)\nrandom.Random(11).shuffle(ids2)\nrandom.Random(11).shuffle(ids)\nprint(\"id order:\", order)\nprint(\"same seed same order:\", order == ids)",
      "tip": "Seed 11 gives one fixed order of the five ids. Shuffling a fresh id list with the same seed gives the same order, so the report is reproducible. The raw row order is no longer visible in the public list.",
      "output": "id order: ['s0000003', 's0000001', 's0000002', 's0000005', 's0000004']\nsame seed same order: True\n"
    },
    "task": "Use five safe public rows with ids {{v:t1000001}} to {{v:t1000005}} and city values. Import {{v:random}}, shuffle {{v:public_rows}} with {{fn:random.Random}} seeded at {{n:11}}, and store the ids in order as {{v:order}}. Shuffle a fresh copy of the same id list {{v:ids2}} with the same seed. Print the id order and whether both orders match. {{out:id order: ['t1000003', 't1000001', 't1000002', 't1000005', 't1000004']\\nsame seed same order: true}}",
    "expected": "id order: ['t1000003', 't1000001', 't1000002', 't1000005', 't1000004']\nsame seed same order: true",
    "hint": "Shuffle only the public rows, not raw rows. Build ids2 as a new list of the five ids before shuffling it with Random(11).",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*public_rows = \[)(?=[^]*random\.Random\(11\)\.shuffle\(public_rows\))(?=[^]*order = \[r\["id"\] for r in public_rows\])(?=[^]*ids2 = \["t1000001", "t1000002", "t1000003", "t1000004", "t1000005"\])(?=[^]*print\("same seed same order:", order == ids2\))/,
      "message": "Shuffle public rows with a fixed seed and show that the id order repeats.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "clean report lines",
    "ref": {
      "title": "three clean report lines",
      "text": "Print a short public report with clear lines: the row count, the visible city totals and the number of hidden groups.",
      "code": "lines = [\n    f\"public rows: {len(public_rows)}\",\n    f\"visible city totals: {visible}\",\n    f\"hidden groups: {hidden}\"\n]\nfor line in lines:\n    print(line)",
      "line": "Print a short public report with clear lines: the row count, the visible city totals and the…"
    },
    "lesson": {
      "lead": "Print a short public report with clear lines: the row count, the visible city totals and the number of hidden groups. Use f-strings and print each line from a list, so the report stays easy to read and free of raw values.",
      "steps": [
        "Store 10 safe public rows: North 6, South 3 and West 1, with ids r3000001 to r3000010.",
        "Count rows per city, build visible with groups of 5 or more and count hidden groups.",
        "Build 3 f-string lines for public rows, visible city totals and hidden groups, then print each line in a loop."
      ],
      "code": "public_rows = [\n    {\"id\": \"r3000001\", \"city\": \"North\"},\n    {\"id\": \"r3000002\", \"city\": \"North\"},\n    {\"id\": \"r3000003\", \"city\": \"North\"},\n    {\"id\": \"r3000004\", \"city\": \"North\"},\n    {\"id\": \"r3000005\", \"city\": \"North\"},\n    {\"id\": \"r3000006\", \"city\": \"North\"},\n    {\"id\": \"r3000007\", \"city\": \"South\"},\n    {\"id\": \"r3000008\", \"city\": \"South\"},\n    {\"id\": \"r3000009\", \"city\": \"South\"},\n    {\"id\": \"r3000010\", \"city\": \"West\"}\n]\nmy_veil = {}\nfor my_cloak in public_rows:\n    city = my_cloak[\"city\"]\n    my_veil[city] = my_veil.get(city, 0) + 1\nvisible = {}\nhidden = 0\nfor city in sorted(my_veil):\n    if my_veil[city] >= 5:\n        visible[city] = my_veil[city]\n    else:\n        hidden += 1\nlines = [\n    f\"public rows: {len(public_rows)}\",\n    f\"visible city totals: {visible}\",\n    f\"hidden groups: {hidden}\"\n]\nfor line in lines:\n    print(line)",
      "tip": "The three lines are public rows: 10, visible city totals: {'North': 6} and hidden groups: 2. South and West have no numbers in the report. The lines contain only totals, so no person can be picked out.",
      "output": "public rows: 10\nvisible city totals: {'North': 6}\nhidden groups: 2\n"
    },
    "task": "Set {{v:public_rows}} to ten safe public rows with ids {{v:s2000001}} to {{v:s2000010}}: six East rows, two West rows and two North rows, each a dict with id and city. Count rows per city, keep {{v:visible}} for groups of {{n:5}} or more and count hidden groups. Build three lines for the public row count, the visible city totals and the hidden group count, then print each line. {{out:public rows: 10\\nvisible city totals: {'east': 6}\\nhidden groups: 2}}",
    "expected": "public rows: 10\nvisible city totals: {'east': 6}\nhidden groups: 2",
    "hint": "East stays visible with 6 rows while West and North are hidden. Build the lines as f-strings and print them in a for loop.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*public_rows = \[)(?=[^]*if (?:counts\[city\]|count) >= 5:)(?=[^]*f"public rows: \{len\(public_rows\)\}")(?=[^]*f"visible city totals: \{visible\}")(?=[^]*for line in lines:)/,
      "message": "Build and print clean report lines with the row total, visible city totals and hidden group count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "seeded shuffle and privacy rules",
    "intro": "No new words. Pick your own four people, shuffle three cities with a seed and print your rules.",
    "task": "Pick your own four people, each a dict with {{s:\"name\"}}, {{s:\"phone\"}}, {{s:\"email\"}}, {{s:\"age\"}} and {{s:\"city\"}}, across three different cities with fewer than {{n:5}} people in each. Write {{fn:short_id}}, {{fn:mask_phone}}, {{fn:age_band}}, {{fn:to_public_row}} and {{fn:check_public}}. Build and check {{v:public_rows}}. Print row and checked counts, first JSON line with {{fn:json.dumps}} and sort_keys true, visible totals of {{n:5}} or more with hidden group count, your three city names shuffled with {{fn:random.Random}} using your own seed, then {{n:2}} or more privacy rules of your own each after a dash, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+short_id\s*\()(?=[\s\S]*def\s+mask_phone\s*\()(?=[\s\S]*def\s+age_band\s*\()(?=[\s\S]*def\s+to_public_row\s*\()(?=[\s\S]*def\s+check_public\s*\()(?=[\s\S]*json\.dumps\s*\([^)]*sort_keys\s*=\s*True)(?=[\s\S]*Random\s*\(\s*\d+\s*\)\s*\.shuffle\s*\()(?=[\s\S]*for\s+\w+\s+in\s+rules\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Write the public-view helpers, print sorted-key JSON, shuffle cities with a seeded Random, and print your rules."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project people rows",
    "ref": {
      "title": "six fake people",
      "text": "The project starts with 6 hard-coded fake people. Each raw row has a name, a phone, an email, an age, a score and a city.",
      "code": "print(\"people:\", len(people))\nprint(\"raw keys:\", list(people[0].keys()))\nprint(\"bands:\", [age_band(my_badge[\"age\"]) for my_badge in people])",
      "line": "The project starts with 6 hard-coded fake people"
    },
    "lesson": {
      "lead": "The project starts with 6 hard-coded fake people. Each raw row has a name, a phone, an email, an age, a score and a city. The helpers make a short id, mask a phone and turn an age into an age band.",
      "steps": [
        "Store the 6 fake people rows with name, phone, email, age, score and city.",
        "Write short_id(email), mask_phone(phone), age_band(age), to_public_row(row) and check_public(row).",
        "Print the people count, the sorted city names and the age band for each person."
      ],
      "code": "import hashlib\ndef short_id(email):\n    return hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\n\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\ndef age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\n\ndef to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }\n\ndef check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\npeople = [\n    {\"name\": \"Avery Fake\", \"phone\": \"555-0300-0001\", \"email\": \"avery@example.test\", \"age\": 17, \"score\": 72, \"city\": \"North\"},\n    {\"name\": \"Blake Sample\", \"phone\": \"555-0300-0002\", \"email\": \"blake@example.test\", \"age\": 23, \"score\": 84, \"city\": \"North\"},\n    {\"name\": \"Casey Demo\", \"phone\": \"555-0300-0003\", \"email\": \"casey@example.test\", \"age\": 35, \"score\": 78, \"city\": \"North\"},\n    {\"name\": \"Drew Example\", \"phone\": \"555-0300-0004\", \"email\": \"drew@example.test\", \"age\": 48, \"score\": 91, \"city\": \"North\"},\n    {\"name\": \"Ellis Mock\", \"phone\": \"555-0300-0005\", \"email\": \"ellis@example.test\", \"age\": 29, \"score\": 66, \"city\": \"North\"},\n    {\"name\": \"Finley Test\", \"phone\": \"555-0300-0006\", \"email\": \"finley@example.test\", \"age\": 55, \"score\": 88, \"city\": \"South\"}\n]\nprint(\"people:\", len(people))\nprint(\"cities:\", sorted({my_screen[\"city\"] for my_screen in people}))\nprint(\"bands:\", [age_band(my_screen[\"age\"]) for my_screen in people])",
      "tip": "There are 6 people in two cities: North and South. Their bands are under 18, 18-29, 30-49, 30-49, 18-29 and 50 and over. These helpers are ready for the public view.",
      "output": "people: 6\ncities: ['North', 'South']\nbands: ['under 18', '18-29', '30-49', '30-49', '18-29', '50 and over']\n"
    },
    "task": "Use the six project people from the lesson with names, phones, emails, ages, scores and cities. Write the lesson helpers {{fn:short_id}}, {{fn:mask_phone}}, {{fn:age_band}}, {{fn:to_public_row}} and {{fn:check_public}}. Print the people count, the sorted city names and the age band for each person. {{out:people: 6\\ncities: ['north', 'south']\\nbands: ['under 18', '18-29', '30-49', '30-49', '18-29', '50 and over']}}",
    "expected": "people: 6\ncities: ['north', 'south']\nbands: ['under 18', '18-29', '30-49', '30-49', '18-29', '50 and over']",
    "hint": "The six people are five North rows and one South row. Build a set of city names before sorting it.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*people = \[)(?=[^]*def age_band\(age\):)(?=[^]*def to_public_row\(row\):)(?=[^]*print\("people:", len\(people\)\))(?=[^]*print\("cities:", sorted\(\{p\["city"\] for p in people\}\)\))(?=[^]*print\("bands:", \[age_band\(p\["age"\]\) for p in people\]\))/,
      "message": "Set up the six project people and helpers, then print the people count, cities and age bands.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project public view",
    "ref": {
      "title": "build the public view",
      "text": "Build public_rows = [to_public_row(p) for p in people]. Then check every output row with check_public in a loop and count the rows.",
      "code": "public_rows = [to_public_row(p) for p in people]\nfor my_permit in public_rows:\n    check_public(my_permit)\n    checked += 1",
      "line": "Build public_rows = [to_public_row(p) for p in people]"
    },
    "lesson": {
      "lead": "Build public_rows = [to_public_row(p) for p in people]. Then check every output row with check_public in a loop and count the rows. Each public row has an id, a masked phone, an age band and a city.",
      "steps": [
        "Store the 6 project people and helpers.",
        "Build public_rows with a list comprehension and run check_public on every row, counting checked.",
        "Print the public row count, the checked row count and whether any public row has a name or phone key."
      ],
      "code": "import hashlib\ndef short_id(email):\n    return hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\n\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\ndef age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\n\ndef to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }\n\ndef check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\npeople = [\n    {\"name\": \"Avery Fake\", \"phone\": \"555-0300-0001\", \"email\": \"avery@example.test\", \"age\": 17, \"score\": 72, \"city\": \"North\"},\n    {\"name\": \"Blake Sample\", \"phone\": \"555-0300-0002\", \"email\": \"blake@example.test\", \"age\": 23, \"score\": 84, \"city\": \"North\"},\n    {\"name\": \"Casey Demo\", \"phone\": \"555-0300-0003\", \"email\": \"casey@example.test\", \"age\": 35, \"score\": 78, \"city\": \"North\"},\n    {\"name\": \"Drew Example\", \"phone\": \"555-0300-0004\", \"email\": \"drew@example.test\", \"age\": 48, \"score\": 91, \"city\": \"North\"},\n    {\"name\": \"Ellis Mock\", \"phone\": \"555-0300-0005\", \"email\": \"ellis@example.test\", \"age\": 29, \"score\": 66, \"city\": \"North\"},\n    {\"name\": \"Finley Test\", \"phone\": \"555-0300-0006\", \"email\": \"finley@example.test\", \"age\": 55, \"score\": 88, \"city\": \"South\"}\n]\npublic_rows = [to_public_row(p) for p in people]\nchecked = 0\nfor my_token in public_rows:\n    check_public(my_token)\n    checked += 1\nprint(\"public rows:\", len(public_rows))\nprint(\"checked rows:\", checked)\nprint(\"no raw keys:\", all(\"name\" not in my_token and \"phone\" not in my_token for my_token in public_rows))",
      "tip": "The public list has 6 rows and all 6 pass the check. Each row has the hashed id, masked phone, age band and city. No public row has a name or phone key, so the public view is safe to report.",
      "output": "public rows: 6\nchecked rows: 6\nno raw keys: True\n"
    },
    "task": "Use the same six project people and helpers. Build {{v:public_rows}} with a list comprehension over the people. Run {{fn:check_public}} on every public row and count the checked rows. Print the public row count, checked row count and whether no public row has a name or phone key. {{out:public rows: 6\\nchecked rows: 6\\nno raw keys: true}}",
    "expected": "public rows: 6\nchecked rows: 6\nno raw keys: true",
    "hint": "Loop over public_rows and call check_public inside the loop. The no-raw-keys check uses all with \"name\" not in r and \"phone\" not in r.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*public_rows = \[to_public_row\(p\) for p in people\])(?=[^]*checked = 0)(?=[^]*for r in public_rows:)(?=[^]*check_public\(r\))(?=[^]*print\("no raw keys:", all\("name" not in r and "phone" not in r for r in public_rows\)\))/,
      "message": "Build the project public view, check every row and print the clean-key summary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project report",
    "ref": {
      "title": "four clean report lines",
      "text": "Finish the project with 4 clean printed lines: public rows, checked public rows, visible city totals with hidden groups, and the first public row.",
      "code": "lines = [\n    f\"public rows: {len(public_rows)}\",\n    f\"checked public rows: {checked}\",\n    f\"visible city totals: {visible}; hidden groups: {hidden}\",\n    f\"first public row: {public_rows[0]}\"\n]\nfor line in lines:\n    print(line)",
      "line": "Finish the project with 4 clean printed lines: public rows, checked public rows, visible city…"
    },
    "lesson": {
      "lead": "Finish the project with 4 clean printed lines: public rows, checked public rows, visible city totals with hidden groups, and the first public row. North has 5 rows and stays visible; South has 1 and is hidden.",
      "steps": [
        "Store the 6 people and helpers, build public_rows and check every row.",
        "Count rows per city from public_rows, keep visible totals of 5 or more and count hidden groups.",
        "Build the 4 f-string lines for public rows, checked public rows, visible city totals with hidden groups, and first public row. Print each line with for line in lines: print(line)."
      ],
      "code": "import hashlib\ndef short_id(email):\n    return hashlib.sha256(email.encode(\"utf-8\")).hexdigest()[:8]\n\ndef mask_phone(phone):\n    return \"*\" * (len(phone) - 2) + phone[-2:]\n\ndef age_band(age):\n    if age < 18:\n        return \"under 18\"\n    if age < 30:\n        return \"18-29\"\n    if age < 50:\n        return \"30-49\"\n    return \"50 and over\"\n\ndef to_public_row(row):\n    return {\n        \"id\": short_id(row[\"email\"]),\n        \"masked_phone\": mask_phone(row[\"phone\"]),\n        \"age_band\": age_band(row[\"age\"]),\n        \"city\": row[\"city\"]\n    }\n\ndef check_public(row):\n    if \"name\" in row:\n        raise ValueError(\"public row still has a name key\")\n    if \"phone\" in row:\n        raise ValueError(\"public row still has a phone key\")\n    return True\n\npeople = [\n    {\"name\": \"Avery Fake\", \"phone\": \"555-0300-0001\", \"email\": \"avery@example.test\", \"age\": 17, \"score\": 72, \"city\": \"North\"},\n    {\"name\": \"Blake Sample\", \"phone\": \"555-0300-0002\", \"email\": \"blake@example.test\", \"age\": 23, \"score\": 84, \"city\": \"North\"},\n    {\"name\": \"Casey Demo\", \"phone\": \"555-0300-0003\", \"email\": \"casey@example.test\", \"age\": 35, \"score\": 78, \"city\": \"North\"},\n    {\"name\": \"Drew Example\", \"phone\": \"555-0300-0004\", \"email\": \"drew@example.test\", \"age\": 48, \"score\": 91, \"city\": \"North\"},\n    {\"name\": \"Ellis Mock\", \"phone\": \"555-0300-0005\", \"email\": \"ellis@example.test\", \"age\": 29, \"score\": 66, \"city\": \"North\"},\n    {\"name\": \"Finley Test\", \"phone\": \"555-0300-0006\", \"email\": \"finley@example.test\", \"age\": 55, \"score\": 88, \"city\": \"South\"}\n]\npublic_rows = [to_public_row(my_voucher) for my_voucher in people]\nchecked = 0\nfor my_coupon in public_rows:\n    check_public(my_coupon)\n    checked += 1\nmy_stub = {}\nfor my_coupon in public_rows:\n    city = my_coupon[\"city\"]\n    my_stub[city] = my_stub.get(city, 0) + 1\nvisible = {}\nhidden = 0\nfor city in sorted(my_stub):\n    if my_stub[city] >= 5:\n        visible[city] = my_stub[city]\n    else:\n        hidden += 1\nlines = [\n    f\"public rows: {len(public_rows)}\",\n    f\"checked public rows: {checked}\",\n    f\"visible city totals: {visible}; hidden groups: {hidden}\",\n    f\"first public row: {public_rows[0]}\"\n]\nfor line in lines:\n    print(line)",
      "tip": "The four lines show 6 public rows, 6 checked rows, visible city totals {'North': 5} with 1 hidden group, and the first safe row with its hashed id, masked phone ending in 01, band under 18 and city North. No raw name, phone or email is printed.",
      "output": "public rows: 6\nchecked public rows: 6\nvisible city totals: {'North': 5}; hidden groups: 1\nfirst public row: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': 'under 18', 'city': 'North'}\n"
    },
    "task": "Use the same six project people and helpers to build and check public rows. Count rows per city, build {{v:visible}} for groups of {{n:5}} or more and count hidden groups. Build four lines: public rows, checked public rows, visible city totals with hidden groups on one line, and the first public row. Print each line with a loop. {{out:public rows: 6\\nchecked public rows: 6\\nvisible city totals: {'north': 5}; hidden groups: 1\\nfirst public row: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': 'under 18', 'city': 'north'} }}",
    "expected": "public rows: 6\nchecked public rows: 6\nvisible city totals: {'north': 5}; hidden groups: 1\nfirst public row: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': 'under 18', 'city': 'north'}",
    "hint": "Join the visible totals and hidden group count with a semicolon on the third line. The first public row is a dict printed directly.",
    "require": {
      "re": /^(?=[^]*print\()(?=[^]*public_rows = \[to_public_row\(p\) for p in people\])(?=[^]*checked \+= 1)(?=[^]*if count >= 5:)(?=[^]*visible\[city\] = count)(?=[^]*lines = \[)(?=[^]*for line in lines:)/,
      "message": "Build and check project public rows, hide small city groups and print four clean report lines.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\bmatplotlib\b|\bplt\.|\brandom\.(?!Random\b)|\bfrom\s+random\s+import\b|(?:^|[^.\w])shuffle\s*\(|\bimport\s+secrets\b))/,
        "message": "Use only fixed tables and the standard library (hashlib, json, random.Random). Do not use module-level random, read the clock, open files, use the network or print a live key."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "exit ticket: privacy",
    "intro": "One last privacy pass. Pick your own six people, build a public view and shuffle the ids.",
    "steps": [
      "Store the 6 fake people and the helpers short_id, mask_phone, age_band, to_public_row and check_public.",
      "Build public_rows with a list comprehension and run check_public on every row, counting checked.",
      "Count rows per city from public_rows, keep totals of 5 or more in visible and count hidden groups.",
      "Print the public row count, the checked count, and the visible totals with hidden groups. Then print the closing sentence as the fourth line."
    ],
    "task": "Pick your own six people, each a dict with {{s:\"name\"}}, {{s:\"phone\"}}, {{s:\"email\"}}, {{s:\"age\"}} and {{s:\"city\"}}, and put {{n:5}} of them in one city and the last one in another city. Reuse helpers for a short hashed id (first {{n:8}} sha256 characters), a masked phone (last two digits shown), an age band, a public row and a public check. Build {{v:public_rows}}, check every row, count rows per city, and build the first public row as sorted-key JSON with {{fn:json.dumps}}. Print public row count, checked count, first JSON line, visible city totals with at least {{n:5}} rows and hidden group count, public ids shuffled with {{fn:random.Random}} using your own seed, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+short_id\s*\()(?=[\s\S]*def\s+mask_phone\s*\()(?=[\s\S]*def\s+age_band\s*\()(?=[\s\S]*def\s+to_public_row\s*\()(?=[\s\S]*def\s+check_public\s*\()(?=[\s\S]*hashlib\.sha256\s*\()(?=[\s\S]*json\.dumps\s*\([^)]*sort_keys\s*=\s*True)(?=[\s\S]*>=\s*5)(?=[\s\S]*Random\s*\(\s*\d+\s*\)\s*\.shuffle\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use the privacy helpers, hide small cities, print sorted-key JSON, and shuffle public ids with a seeded Random."
    },
    "open": true
  }
];
