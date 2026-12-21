// Regex for real text: patterns, search and match, dot and escaping,
// character classes, anchors, quantifiers, groups and named groups,
// findall and finditer, sub and subn, non-greedy matches, lookaheads,
// dates, times, emails, phones, postcodes, prices, hashtags and urls,
// splitting, cleaning, field dicts, counting, validation, compile,
// flags, plain string methods and csv or json parsing.
// 33 lessons, six challenges and the exit last.

export const REGEXTEXT_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "patterns are rules",
    "ref": {
      "title": "patterns are rules",
      "text": "A regex pattern is a small rule for text. A raw string like r\"cat\" keeps backslashes for the pattern.",
      "code": "import re\npattern = r\"cat\"\ntext = \"The cat sat.\"\nmatch = re.search(pattern, text)\nprint(\"found:\", match.group())",
      "line": "A regex pattern is a small rule for text"
    },
    "lesson": {
      "lead": "A regex pattern is a small rule for text. A raw string like r\"cat\" keeps backslashes for the pattern. re.search scans the whole string and returns a match object, or None when nothing fits.",
      "steps": [
        "Store a short fixed sentence and a raw pattern.",
        "Search the sentence with re.search and print the matched text, span and count.",
        "Print the pattern and the number of matches from re.findall."
      ],
      "code": "import re\ntext = \"The cat sat. A cat ran.\"\npattern = r\"cat\"\nmatch = re.search(pattern, text)\nprint(\"pattern:\", pattern)\nprint(\"found:\", match.group())\nprint(\"span:\", match.span())\nprint(\"count:\", len(re.findall(pattern, text)))",
      "tip": "A raw string starts with r before the quote. search stops at the first match; findall returns a list of every match.",
      "output": "pattern: cat\nfound: cat\nspan: (4, 7)\ncount: 2\n"
    },
    "task": "Set {{v:sentence}} to {{s:\"Rain falls. Rain stops.\"}} and {{v:pattern}} to {{s:\"Rain\"}}. Find {{v:match}} with {{fn:re.search}} and print the pattern, the found text, the span, and the count from {{fn:re.findall}}. Show this output: {{out:pattern: rain\\nfound: rain\\nspan: (0, 4)\\ncount: 2}}.",
    "expected": "pattern: rain\nfound: rain\nspan: (0, 4)\ncount: 2",
    "hint": "A match object has group for the matched text and span for its start and end positions.",
    "require": {
      "re": /^(?=[\s\S]*import\s+re)(?=[\s\S]*sentence\s*=\s*["']Rain falls\. Rain stops\.["'])(?=[\s\S]*re\.search\s*\()(?=[\s\S]*match\.group\s*\(\))(?=[\s\S]*match\.span\s*\(\))(?=[\s\S]*re\.findall\s*\()/,
      "message": "Use a raw pattern with re.search and re.findall on the fixed sentence, then print the pattern, first match, span and count."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "search anywhere",
    "ref": {
      "title": "search anywhere",
      "text": "search looks anywhere in the text and returns the first match. Use span() for its start and end positions and group() for the matched text.",
      "code": "import re\ntext = \"id=42; next id=57\"\nmatch = re.search(r\"id=\\d+\", text)\nprint(match.group(), match.span())",
      "line": "Search looks anywhere in the text and returns the first match"
    },
    "lesson": {
      "lead": "re.search looks anywhere in the text and returns the first match. Use span() for its start and end positions and group() for the matched text. It returns None when nothing matches.",
      "steps": [
        "Search a fixed string for a code made of a label and digits.",
        "Print the first match and its span.",
        "Search a second string that has no match and print None."
      ],
      "code": "import re\ntext = \"id=42; next id=57\"\nmatch = re.search(r\"id=\\d+\", text)\nprint(\"first:\", match.group(), match.span())\nprint(\"missing:\", re.search(r\"id=\\d+\", \"no code here\"))",
      "tip": "search stops at the first fit, even when more matches follow. Use findall or finditer when you need every match.",
      "output": "first: id=42 (0, 5)\nmissing: None\n"
    },
    "task": "Set {{v:sentence}} to {{s:\"parcel 21 on shelf 4, parcel 22 on shelf 9\"}}. Search with pattern {{s:\"parcel \\d+\"}} using {{fn:re.search}}, print the first match sentence and span, then search {{s:\"no parcels\"}} with the same pattern and print the missing result. Show this output: {{out:found: parcel 21\\nspan: (0, 9)\\nmissing: none}}.",
    "expected": "found: parcel 21\nspan: (0, 9)\nmissing: none",
    "hint": "When nothing fits, re.search returns None. Calling group on None would stop the program, so print the result directly.",
    "require": {
      "re": /^(?=[\s\S]*import\s+re)(?=[\s\S]*sentence\s*=\s*["']parcel 21 on shelf 4, parcel 22 on shelf 9["'])(?=[\s\S]*re\.search\s*\([\s\S]*re\.search\s*\()/,
      "message": "Use re.search on the fixed parcel sentence and print the first match, its span and a missing search result."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "match from the start",
    "ref": {
      "title": "match from the start",
      "text": "match only checks at the start of the text. fullmatch checks that the whole text fits the pattern.",
      "code": "import re\nprint(bool(re.match(r\"ab-\\d{3}\", \"ab-123\")))\nprint(bool(re.match(r\"ab-\\d{3}\", \"x ab-123\")))\nprint(bool(re.fullmatch(r\"ab-\\d{3}\", \"ab-1234\")))",
      "line": "Match only checks at the start of the text"
    },
    "lesson": {
      "lead": "re.match only checks at the start of the text. re.fullmatch checks that the whole text fits the pattern. Use fullmatch when you validate one field.",
      "steps": [
        "Check one fixed code with re.match and re.fullmatch.",
        "Compare a code at the start, a code with extra text before it, and a code with extra text after it.",
        "Print both booleans for every value."
      ],
      "code": "import re\nvalues = [\"ab-123\", \"x ab-123\", \"ab-1234\"]\nfor value in values:\n    starts = bool(re.match(r\"ab-\\d{3}\", value))\n    whole = bool(re.fullmatch(r\"ab-\\d{3}\", value))\n    print(value, \"match:\", starts, \"fullmatch:\", whole)",
      "tip": "match can accept a string with extra text after the pattern. fullmatch accepts only a string that fits from start to end.",
      "output": "ab-123 match: True fullmatch: True\nx ab-123 match: False fullmatch: False\nab-1234 match: True fullmatch: False\n"
    },
    "task": "Set {{v:values}} to a list holding {{s:\"xy-045\"}}, {{s:\"pre xy-045\"}}, and {{s:\"xy-0459\"}}. Loop over the values with pattern {{s:\"xy-\\d{3}\"}} and print each value with the boolean results from {{fn:re.match}} and {{fn:re.fullmatch}}. Show this output: {{out:xy-045 match: true fullmatch: true\\npre xy-045 match: false fullmatch: false\\nxy-0459 match: true fullmatch: false}}.",
    "expected": "xy-045 match: true fullmatch: true\npre xy-045 match: false fullmatch: false\nxy-0459 match: true fullmatch: false",
    "hint": "Wrap each match object in bool so the output shows True or False instead of a match object.",
    "require": {
      "re": /^(?=[\s\S]*values\s*=\s*\[[\s\S]*xy-0459[\s\S]*bool\s*\(\s*re\.match[\s\S]*bool\s*\(\s*re\.fullmatch)/,
      "message": "Use re.match and re.fullmatch on each fixed code value and print both boolean results."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "dot and escaping",
    "ref": {
      "title": "dot and escaping",
      "text": "A dot matches any one character except a newline by default. Put a backslash before a dot when you mean a real dot.",
      "code": "import re\ntext = \"version 3.14 and 3x14\"\nprint(re.findall(r\"3.14\", text))\nprint(re.findall(r\"3\\.14\", text))\nprint(re.escape(\"a.txt\"))",
      "line": "A dot matches any one character except a newline by default"
    },
    "lesson": {
      "lead": "A dot matches any one character except a newline by default. Put a backslash before a dot when you mean a real dot. re.escape turns literal text into a safe pattern.",
      "steps": [
        "Store a fixed text with a dotted price, a look-alike code and a file name.",
        "Compare a pattern with an unescaped dot and a pattern with an escaped dot.",
        "Print re.escape on the file name and show what it matches."
      ],
      "code": "import re\ntext = \"price 9.99, code 9x99, file a.txt\"\nprint(\"dot:\", re.findall(r\"9.99\", text))\nprint(\"escaped:\", re.findall(r\"9\\.99\", text))\nprint(\"file pattern:\", re.escape(\"a.txt\"))\nprint(\"file matches:\", re.findall(re.escape(\"a.txt\"), text))",
      "tip": "The dot is a wildcard. Escape it when the text must contain a real dot, as in a version, price or file name.",
      "output": "dot: ['9.99', '9x99']\nescaped: ['9.99']\nfile pattern: a\\.txt\nfile matches: ['a.txt']\n"
    },
    "task": "Set {{v:text}} to {{s:\"price 4.25, code 4x25, file b.csv\"}}. Print the matches for patterns {{s:\"4.25\"}} and {{s:\"4\\.25\"}} using {{fn:re.findall}}, then print {{fn:re.escape}} of {{s:\"b.csv\"}} and its matches in the text. Show this output: {{out:dot: ['4.25', '4x25']\\nescaped: ['4.25']\\nfile pattern: b\\.csv\\nfile matches: ['b.csv']}}.",
    "expected": "dot: ['4.25', '4x25']\nescaped: ['4.25']\nfile pattern: b\\.csv\nfile matches: ['b.csv']",
    "hint": "In the raw string r\"4\\.25\" the backslash escapes the dot. Without it, the pattern also matches 4x25.",
    "require": {
      "re": /^(?=[\s\S]*text\s*=\s*["']price 4\.25, code 4x25, file b\.csv["'])(?=[\s\S]*re\.findall\s*\(r?["']4\.25["'])(?=[\s\S]*re\.findall\s*\(r?["']4\\\.25["'])(?=[\s\S]*re\.escape\s*\(["']b\.csv["']\))/,
      "message": "Compare an unescaped dot pattern, an escaped dot pattern and re.escape for a literal file name on fixed text."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "character classes",
    "ref": {
      "title": "character classes",
      "text": "A character class matches one character from a set. [abc] matches a, b or c.",
      "code": "import re\nmy_stanza = \"Room 12, floor 3\"\nprint(re.findall(r\"\\d\", my_stanza))\nprint(re.findall(r\"[a-zA-Z]+\", my_stanza))\nprint(re.findall(r\"[^0-9\\s,]+\", my_stanza))",
      "line": "A character class matches one character from a set"
    },
    "lesson": {
      "lead": "A character class matches one character from a set. [abc] matches a, b or c. [0-9] matches a digit, and [^0-9] matches anything except a digit. Shorthand classes include \\d, \\w and \\s.",
      "steps": [
        "Store a short fixed line with letters and digits.",
        "Find every digit and every letter token with character classes.",
        "Find lower case letters and letter-digit pairs, then print the counts."
      ],
      "code": "import re\nline = \"A1 b2 C3 d4\"\nprint(\"digits:\", re.findall(r\"\\d\", line))\nprint(\"letters:\", re.findall(r\"[A-Za-z]\", line))\nprint(\"lower:\", re.findall(r\"[a-z]\", line))\nprint(\"pairs:\", re.findall(r\"[A-Za-z]\\d\", line))\nprint(\"counts:\", len(re.findall(r\"\\d\", line)), len(re.findall(r\"[a-z]\", line)))",
      "tip": "A class matches exactly one character unless a quantifier follows it. Put a caret first inside brackets to negate the set.",
      "output": "digits: ['1', '2', '3', '4']\nletters: ['A', 'b', 'C', 'd']\nlower: ['b', 'd']\npairs: ['A1', 'b2', 'C3', 'd4']\ncounts: 4 2\n"
    },
    "task": "Set {{v:phrase}} to {{s:\"X5 y7 Z2 w9\"}}. Use {{fn:re.findall}} with patterns {{s:\"\\d\"}}, {{s:\"[A-Za-z]\"}}, {{s:\"[a-z]\"}}, and {{s:\"[A-Za-z]\\d\"}} to print the digits, letters, lower letters, and pairs. Also print the counts of digits and lower letters. Show this output: {{out:digits: ['5', '7', '2', '9']\\nletters: ['x', 'y', 'z', 'w']\\nlower: ['y', 'w']\\npairs: ['x5', 'y7', 'z2', 'w9']\\ncounts: 4 2}}.",
    "expected": "digits: ['5', '7', '2', '9']\nletters: ['x', 'y', 'z', 'w']\nlower: ['y', 'w']\npairs: ['x5', 'y7', 'z2', 'w9']\ncounts: 4 2",
    "hint": "A range inside brackets uses a hyphen. A pattern like [a-z] matches one letter at a time.",
    "require": {
      "re": /^(?=[\s\S]*phrase\s*=\s*["']X5 y7 Z2 w9["'])(?=[\s\S]*re\.findall\s*\([\s\S]*re\.findall\s*\([\s\S]*re\.findall\s*\([\s\S]*re\.findall\s*\([\s\S]*len\s*\()/,
      "message": "Use digit and letter-range classes on the fixed phrase, then print the matches and counts."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "pattern audit with your line",
    "intro": "Pick your own messy line and count its words, digit runs, spaces and punctuation marks.",
    "task": "Set {{v:passage}} = {{s:\"  Ticket: 7 notes, fee $12.75; ref CD-88  \"}}. Use {{fn:re.findall}} to collect words with {{s:\"[A-Za-z]+\"}}, digit runs with {{s:\"\\d+\"}}, spaces with {{s:\"\\s\"}}, and punctuation marks with {{s:\"[^\\w\\s]\"}}. Print {{s:\"words:\"}} with the word count, {{s:\"word tokens:\"}} with the word list in lower case, {{s:\"numbers:\"}} with the digit runs, {{s:\"digit count:\"}} with how many digit runs, {{s:\"spaces:\"}} with the space count, {{s:\"marks:\"}} with the punctuation list, {{s:\"marks count:\"}} with how many marks, and the fixed sentence {{s:\"what you built: a pattern audit that counts words, digits, spaces and punctuation marks in one messy line.\"}}: {{out:words: 5\\nword tokens: ['ticket', 'notes', 'fee', 'ref', 'cd']\\nnumbers: ['7', '12', '75', '88']\\ndigit count: 4\\nspaces: 10\\nmarks: [':', ',', '$', '.', ';', '-']\\nmarks count: 6\\nwhat you built: a pattern audit that counts words, digits, spaces and punctuation marks in one messy line.}}",
    "expected": "words: 5\nword tokens: ['ticket', 'notes', 'fee', 'ref', 'cd']\nnumbers: ['7', '12', '75', '88']\ndigit count: 4\nspaces: 10\nmarks: [':', ',', '$', '.', ';', '-']\nmarks count: 6\nwhat you built: a pattern audit that counts words, digits, spaces and punctuation marks in one messy line.",
    "require": {
      "re": /(?=[\s\S]*\bpassage\s*=\s*["'])(?=[\s\S]*import\s+re)(?=[\s\S]*re\.findall\s*\(\s*r?["']\[A-Za-z\]\+["'])(?=[\s\S]*re\.findall\s*\(\s*r?["']\\d\+["'])(?=[\s\S]*re\.findall\s*\(\s*r?["']\\s["'])(?=[\s\S]*re\.findall\s*\(\s*r?["']\[\^\\w\\s\]["'])(?=[\s\S]*\.lower\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Import re, use re.findall four times for words, digits, spaces and punctuation marks, and print the counts and what you built."
    },
    "hint": "Set passage, call re.findall four times for words, digits, spaces and punctuation marks, lower the words, then print the counts, lists and fixed sentence."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "anchors",
    "ref": {
      "title": "anchors",
      "text": "Anchors fix a match to a position. The caret marks the start of the text and the dollar sign marks the end.",
      "code": "import re\nprint(bool(re.search(r\"^id-\\d+$\", \"id-42\")))\nprint(bool(re.search(r\"^id-\\d+$\", \"x id-42\")))\nprint(bool(re.search(r\"^id-\\d+$\", \"id-42x\")))",
      "line": "Anchors fix a match to a position"
    },
    "lesson": {
      "lead": "Anchors fix a match to a position. The caret marks the start of the text and the dollar sign marks the end. Together they check that a whole field has the right shape.",
      "steps": [
        "Store four short code strings.",
        "Check each code against a pattern with a start anchor and an end anchor.",
        "Print the code and the boolean result for each one."
      ],
      "code": "import re\nlines = [\"ab-12\", \"x ab-12\", \"ab-12x\", \"ab-123\"]\nfor line in lines:\n    ok = bool(re.search(r\"^[a-z]{2}-\\d{2}$\", line))\n    print(line, ok)",
      "tip": "Without anchors a pattern can match a small part of a longer string. Add both anchors when the whole field must fit.",
      "output": "ab-12 True\nx ab-12 False\nab-12x False\nab-123 False\n"
    },
    "task": "Set {{v:lines}} to a list holding {{s:\"kk-34\"}}, {{s:\"pre kk-34\"}}, {{s:\"kk-34end\"}}, and {{s:\"kk-345\"}}. Loop over the lines, check each against {{s:\"^[a-z]{2}-\\d{2}$\"}} with {{fn:re.search}}, and print the line and its boolean result. Show this output: {{out:kk-34 true\\npre kk-34 false\\nkk-34end false\\nkk-345 false}}.",
    "expected": "kk-34 true\npre kk-34 false\nkk-34end false\nkk-345 false",
    "hint": "The anchors are inside the pattern string. Add both anchors when the whole field must fit.",
    "require": {
      "re": /^(?=[\s\S]*lines\s*=\s*\[[\s\S]*kk-345[\s\S]*for\s+line\s+in\s+lines)(?=[\s\S]*re\.search\s*\(r?["']\^\[a-z\]\{2\}-\\d\{2\}\$["'])(?=[\s\S]*bool\s*\()(?=[\s\S]*print\s*\(line,\s*ok\))/,
      "message": "Check each fixed code against a pattern with start and end anchors and print the line with its boolean result."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "quantifiers",
    "ref": {
      "title": "quantifiers",
      "text": "Quantifiers set how many times the item before them repeats. Star means zero or more, plus means one or more, question mark means zero or one, and braces set an exact count or a range.",
      "code": "import re\nmy_column = \"a ab abb abbb\"\nprint(re.findall(r\"ab*\", my_column))\nprint(re.findall(r\"ab+\", my_column))\nprint(re.findall(r\"ab{2,3}\", my_column))",
      "line": "Quantifiers set how many times the item before them repeats"
    },
    "lesson": {
      "lead": "Quantifiers set how many times the item before them repeats. Star means zero or more, plus means one or more, question mark means zero or one, and braces set an exact count or a range.",
      "steps": [
        "Store a fixed string of numbers separated by commas.",
        "Find runs of digits with a plus quantifier and tokens with two to four digits using braces.",
        "Print both lists and the number of matches."
      ],
      "code": "import re\nmy_message = \"1, 12, 123, 1234, 12345\"\nruns = re.findall(r\"\\d+\", my_message)\nsized = re.findall(r\"\\b\\d{2,4}\\b\", my_message)\nprint(\"runs:\", runs)\nprint(\"two to four:\", sized)\nprint(\"counts:\", len(runs), len(sized))",
      "tip": "A quantifier applies to the item just before it. Use braces with word boundaries when you want whole tokens of a set length.",
      "output": "runs: ['1', '12', '123', '1234', '12345']\ntwo to four: ['12', '123', '1234']\ncounts: 5 3\n"
    },
    "task": "Set {{v:paragraph}} to {{s:\"3, 45, 678, 9101, 11223\"}}. Find all digit runs with {{s:\"\\d+\"}} and all whole numbers of two to four digits with {{s:\"\\b\\d{2,4}\\b\"}} using {{fn:re.findall}}. Print the runs, the sized tokens, and both counts. Show this output: {{out:runs: ['3', '45', '678', '9101', '11223']\\ntwo to four: ['45', '678', '9101']\\ncounts: 5 3}}.",
    "expected": "runs: ['3', '45', '678', '9101', '11223']\ntwo to four: ['45', '678', '9101']\ncounts: 5 3",
    "hint": "Braces take one number for an exact count or two numbers for a range. With two numbers, both ends count.",
    "require": {
      "re": /^(?=[\s\S]*paragraph\s*=\s*["']3, 45, 678, 9101, 11223["'])(?=[\s\S]*re\.findall\s*\(r?["']\\d\+["'])(?=[\s\S]*\{2,4\})(?=[\s\S]*print\s*\(["']counts:["'])/,
      "message": "Use plus and brace quantifiers on the fixed number string and print the digit runs, sized tokens and counts."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "groups",
    "ref": {
      "title": "groups",
      "text": "Parentheses group part of a pattern and capture what matched. group(1), group(2) and group(3) give each piece.",
      "code": "import re\nmy_fable = \"date 2026-03-04\"\nmatch = re.search(r\"(\\d{4})-(\\d{2})-(\\d{2})\", my_fable)\nprint(match.groups())",
      "line": "Parentheses group part of a pattern and capture what matched"
    },
    "lesson": {
      "lead": "Parentheses group part of a pattern and capture what matched. group(1), group(2) and group(3) give each piece. groups() returns all captured pieces as a tuple.",
      "steps": [
        "Store a fixed date string.",
        "Match a date pattern with three groups for year, month and day.",
        "Print the tuple of groups and each group by its number."
      ],
      "code": "import re\nmy_essay = \"date 2026-03-04\"\nmatch = re.search(r\"(\\d{4})-(\\d{2})-(\\d{2})\", my_essay)\nprint(\"groups:\", match.groups())\nprint(\"year:\", match.group(1))\nprint(\"month:\", match.group(2))\nprint(\"day:\", match.group(3))",
      "tip": "Groups are numbered from left to right, starting at 1. group(0) is the whole match.",
      "output": "groups: ('2026', '03', '04')\nyear: 2026\nmonth: 03\nday: 04\n"
    },
    "task": "Set {{v:caption}} to {{s:\"log 2025-08-17\"}}. Find {{v:match}} with {{fn:re.search}} using pattern {{s:\"(\\d{4})-(\\d{2})-(\\d{2})\"}}, then print the tuple of groups, the year, the month, the day, and the groups joined with {{s:\"/\"}}. Show this output: {{out:groups: ('2025', '08', '17')\\nyear: 2025\\nmonth: 08\\nday: 17\\nslash: 2025/08/17}}.",
    "expected": "groups: ('2025', '08', '17')\nyear: 2025\nmonth: 08\nday: 17\nslash: 2025/08/17",
    "hint": "Each pair of parentheses adds one group, numbered from left to right.",
    "require": {
      "re": /^(?=[\s\S]*match\s*=\s*re\.search\s*\(r?["']\(\\d\{4\}\)-\(\\d\{2\}\)-\(\\d\{2\}\)["'])(?=[\s\S]*match\.groups\s*\(\))(?=[\s\S]*match\.group\s*\(\s*1\s*\))(?=[\s\S]*match\.group\s*\(\s*3\s*\))(?=[\s\S]*join\s*\(match\.groups\s*\(\)\))/,
      "message": "Capture year, month and day with three groups, then print the tuple, each group and the joined values."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "named groups",
    "ref": {
      "title": "named groups",
      "text": "A named group gives a capture a clear label. Write it as a question mark, P, the name in angle brackets, then the pattern.",
      "code": "import re\npattern = r\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"\nmatch = re.search(pattern, \"date 2026-03-04\")\nprint(match.groupdict())",
      "line": "A named group gives a capture a clear label"
    },
    "lesson": {
      "lead": "A named group gives a capture a clear label. Write it as a question mark, P, the name in angle brackets, then the pattern. groupdict() returns a dict with those names.",
      "steps": [
        "Build a pattern with named year, month and day groups.",
        "Match a fixed date and read the dict from groupdict.",
        "Print the dict, the year and the day by name."
      ],
      "code": "import re\npattern = r\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"\nmatch = re.search(pattern, \"date 2026-03-04\")\nparts = match.groupdict()\nprint(\"parts:\", parts)\nprint(\"year:\", parts[\"year\"], \"day:\", parts[\"day\"])",
      "tip": "Named groups make later code easier to read. Use parts[\"year\"] instead of remembering that group 1 is the year.",
      "output": "parts: {'year': '2026', 'month': '03', 'day': '04'}\nyear: 2026 day: 04\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"}}. Set {{v:log}} to {{s:\"event 2027-02-14\"}}. Search {{v:log}} with {{fn:re.search}}, store {{fn:match.groupdict}} in {{v:parts}}, and print the parts dict plus the year, month, and day by name. Show this output: {{out:parts: {'year': '2027', 'month': '02', 'day': '14'}\\nyear: 2027\\nmonth: 02\\nday: 14}}.",
    "expected": "parts: {'year': '2027', 'month': '02', 'day': '14'}\nyear: 2027\nmonth: 02\nday: 14",
    "hint": "The label goes right after the question mark: (?P<year>...). groupdict keeps the labels as keys.",
    "require": {
      "re": /^(?=[\s\S]*pattern\s*=\s*r?["']\(\?P<year>[\s\S]*?groupdict\s*\(\))(?=[\s\S]*\blog\s*=)(?=[\s\S]*parts\s*\[\s*["']year["']\s*\])(?=[\s\S]*parts\s*\[\s*["']day["']\s*\])/, 
      "message": "Use named year, month and day groups on the fixed date and print the groupdict values."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "findall and finditer",
    "ref": {
      "title": "findall and finditer",
      "text": "findall returns a list of matches as strings, or tuples when the pattern has groups. finditer returns match objects one by one, with group and span information.",
      "code": "import re\ntext = \"id=3 id=17 id=8\"\nprint(re.findall(r\"id=(\\d+)\", text))\nfor match in re.finditer(r\"id=(\\d+)\", text):\n    print(match.group(1), match.span())",
      "line": "Findall returns a list of matches as strings, or tuples when the pattern has groups"
    },
    "lesson": {
      "lead": "findall returns a list of matches as strings, or tuples when the pattern has groups. finditer returns match objects one by one, with group and span information.",
      "steps": [
        "Store a fixed line with three tags.",
        "Use findall to get the captured tag names.",
        "Use finditer to print each tag name and its span."
      ],
      "code": "import re\ntext = \"tag: crimson, tag: indigo, tag: green\"\nprint(\"findall:\", re.findall(r\"tag: (\\w+)\", text))\nfor index, match in enumerate(re.finditer(r\"tag: (\\w+)\", text), 1):\n    print(\"match\", index, \"value:\", match.group(1), \"span:\", match.span())",
      "tip": "findall is short when you only need the text. Use finditer when you need positions or work one match at a time.",
      "output": "findall: ['crimson', 'indigo', 'green']\nmatch 1 value: crimson span: (0, 8)\nmatch 2 value: indigo span: (10, 19)\nmatch 3 value: green span: (21, 31)\n"
    },
    "task": "Set {{v:headline}} to {{s:\"tag: oak, tag: pine, tag: ash\"}}. Print the captured names from {{fn:re.findall}} with pattern {{s:\"tag: (\\w+)\"}}. Then loop over {{fn:re.finditer}} with {{fn:enumerate}} starting at {{n:1}} and print each index, captured value, and span. Show this output: {{out:findall: ['oak', 'pine', 'ash']\\nmatch 1 value: oak span: (0, 8)\\nmatch 2 value: pine span: (10, 19)\\nmatch 3 value: ash span: (21, 29)}}.",
    "expected": "findall: ['oak', 'pine', 'ash']\nmatch 1 value: oak span: (0, 8)\nmatch 2 value: pine span: (10, 19)\nmatch 3 value: ash span: (21, 29)",
    "hint": "With one group, findall returns the captured headline. finditer gives match objects, so use group one for the captured name.",
    "require": {
      "re": /^(?=[\s\S]*headline\s*=\s*["']tag: oak, tag: pine, tag: ash["'])(?=[\s\S]*re\.findall\s*\(pattern,\s*headline\))(?=[\s\S]*re\.finditer\s*\(pattern,\s*headline\))(?=[\s\S]*enumerate\s*\([\s\S]*match\.group\s*\(\s*1\s*\))(?=[\s\S]*match\.span\s*\(\))/,
      "message": "Use findall and finditer with the fixed tag line, then print the captured names and each span."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "named groups on your orders",
    "intro": "Write your own order lines and pull code, book, count and cost with named groups.",
    "task": "Set {{v:blurb}} = [{{s:\"code=501; book=atlas; count=2; cost=9.75\"}}, {{s:\"code=777; book=orbit; count=4; cost=12.50\"}}, {{s:\"code=210; book=map; count=1; cost=4.99\"}}, {{s:\"code=999; book=lost; count=two; cost=3.00\"}}] and {{v:pattern}} = {{s:\"code=(?P<code>\\d+); book=(?P<book>\\w+); count=(?P<count>\\d+); cost=(?P<cost>\\d+\\.\\d{2})\"}}. Use {{fn:re.fullmatch}} on each line. For a match, build a dict with integer {{s:\"code\"}}, {{s:\"book\"}}, integer {{s:\"count\"}} and float {{s:\"cost\"}} from {{fn:groupdict}}; otherwise append the raw line to {{v:rejected}}. Print {{s:\"records:\"}} with your dicts, {{s:\"rejected:\"}} with the bad lines, {{s:\"total count:\"}} with the sum of counts in the records, and the fixed sentence {{s:\"what you built: a named group extractor that turns order lines into clean records and rejects lines that do not fit the pattern.\"}}: {{out:records: [{'code': 501, 'book': 'atlas', 'count': 2, 'cost': 9.75}, {'code': 777, 'book': 'orbit', 'count': 4, 'cost': 12.5}, {'code': 210, 'book': 'map', 'count': 1, 'cost': 4.99}]\\nrejected: ['code=999; book=lost; count=two; cost=3.00']\\ntotal count: 7\\nwhat you built: a named group extractor that turns order lines into clean records and rejects lines that do not fit the pattern.}}",
    "expected": "records: [{'code': 501, 'book': 'atlas', 'count': 2, 'cost': 9.75}, {'code': 777, 'book': 'orbit', 'count': 4, 'cost': 12.5}, {'code': 210, 'book': 'map', 'count': 1, 'cost': 4.99}]\nrejected: ['code=999; book=lost; count=two; cost=3.00']\ntotal count: 7\nwhat you built: a named group extractor that turns order lines into clean records and rejects lines that do not fit the pattern.",
    "require": {
      "re": /(?=[\s\S]*\bblurb\s*=\s*\[)(?=[\s\S]*\bpattern\s*=\s*r?["'].*\?P<code>)(?=[\s\S]*\brecords\s*=\s*\[)(?=[\s\S]*\brejected\s*=\s*\[)(?=[\s\S]*re\.fullmatch\s*\()(?=[\s\S]*groupdict\s*\()(?=[\s\S]*int\s*\()(?=[\s\S]*float\s*\()(?=[\s\S]*rejected\.append\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use a named group pattern with re.fullmatch on each line, build dicts from groupdict, append bad lines to rejected, and print records, rejected and total count."
    },
    "hint": "Set blurb and pattern, loop lines with re.fullmatch, convert groupdict values to int or float, append bad lines to rejected, then print records, rejected, total count and fixed sentence."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "mask your own numbers",
    "ref": {
      "title": "substitute matches",
      "text": "sub replaces every match with a new string and returns the changed text. Use it to redact private parts, fix spacing or swap one marker for another.",
      "code": "import re\ntext = \"call 555-0100 or 555-0200\"\nclean = re.sub(r\"555-\\d{4}\", \"[redacted]\", text)\nprint(clean)",
      "line": "Sub replaces every match with a new string and returns the changed text"
    },
    "lesson": {
      "lead": "re.sub replaces every match with a new string and returns the changed text. Use it to redact private parts, fix spacing or swap one marker for another.",
      "steps": [
        "Store a fixed line with an order number and a price.",
        "Replace every digit with an asterisk using re.sub.",
        "Print the original line and the masked line."
      ],
      "code": "import re\ntext = \"order 42 cost 19.50\"\nmasked = re.sub(r\"\\d\", \"*\", text)\nprint(\"before:\", text)\nprint(\"after:\", masked)",
      "tip": "re.sub takes the pattern, the replacement and the text. It returns a new string and leaves the original string unchanged.",
      "output": "before: order 42 cost 19.50\nafter: order ** cost **.**\n"
    },
    "task": "Set {{v:text}} = {{s:\"order 42 cost 19.50\"}}, {{v:pattern}} = {{s:\"\\d\"}} and {{v:replacement}} = {{s:\"*\"}}. Replace matching parts with {{fn:re.sub}} and print the line before and after, then print the fixed note {{s:\"note: digits and amounts were replaced\"}}: {{out:before: order 42 cost 19.50\\nafter: order ** cost **.**\\nnote: digits and amounts were replaced}}",
    "expected": "before: order 42 cost 19.50\nafter: order ** cost **.**\nnote: digits and amounts were replaced",
    "hint": "Set text, pattern and replacement, call re.sub(pattern, replacement, text), then print before, after and the fixed note line.",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'])(?=[\s\S]*\bpattern\s*=\s*r?["'])(?=[\s\S]*\breplacement\s*=\s*["'])(?=[\s\S]*re\.sub\s*\(\s*pattern\s*,\s*replacement\s*,\s*text\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use re.sub() on the text."
    },
    "intro": "Choose your own line and replacement, then hide its digits with re.sub."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "substitute and count",
    "ref": {
      "title": "substitute and count",
      "text": "sub, but returns a pair: the new text and the number of replacements. It is useful when the report must show how many changes were made.",
      "code": "import re\ntext = \"scarlet fish, teal fish, green fish\"\nnew_text, count = re.subn(r\"\\w+ fish\", \"item\", text)\nprint(new_text, count)",
      "line": "Sub, but returns a pair: the new text and the number of replacements"
    },
    "lesson": {
      "lead": "re.subn does the same work as re.sub, but returns a pair: the new text and the number of replacements. It is useful when the report must show how many changes were made.",
      "steps": [
        "Store a fixed line with three tags.",
        "Replace the numbered tag names with the plain word tag using re.subn.",
        "Print the changed text and the count, then show the count for a pattern with no match."
      ],
      "code": "import re\ntext = \"tag1 tag2 tag3\"\nchanged, replaced = re.subn(r\"tag\\d\", \"tag\", text)\nsame, missing = re.subn(r\"zzz\", \"tag\", text)\nprint(\"changed:\", changed)\nprint(\"replaced:\", replaced)\nprint(\"missing count:\", missing)\nprint(\"unchanged:\", same)",
      "tip": "The second item in the tuple is the count. A pattern with no match returns the original text and a count of zero.",
      "output": "changed: tag tag tag\nreplaced: 3\nmissing count: 0\nunchanged: tag1 tag2 tag3\n"
    },
    "task": "Set {{v:snippet}} to {{s:\"code7 code8 code9\"}}. Use {{fn:re.subn}} with {{s:\"code\\d\"}} and replacement {{s:\"code\"}} to store {{v:changed}} and {{v:replaced}}. Use it again with {{s:\"xxx\"}} to store {{v:same}} and {{v:missing}}. Print the changed snippet, the replaced count, the missing count, and the unchanged snippet. Show this output: {{out:changed: code code code\\nreplaced: 3\\nmissing count: 0\\nunchanged: code7 code8 code9}}.",
    "expected": "changed: code code code\nreplaced: 3\nmissing count: 0\nunchanged: code7 code8 code9",
    "hint": "Unpack the two results on one line. The count tells you whether the pattern found anything.",
    "require": {
      "re": /^(?=[\s\S]*snippet\s*=\s*["']code7 code8 code9["'])(?=[\s\S]*re\.subn\s*\([\s\S]*re\.subn\s*\()(?=[\s\S]*missing count:)/,
      "message": "Use re.subn on the fixed tag line and on a pattern that cannot match, then print the changed snippet and counts."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "non-greedy matches",
    "ref": {
      "title": "non-greedy matches",
      "text": "A star or plus quantifier is greedy by default and takes as much text as it can.",
      "code": "import re\ntext = \"<b>one</b> and <b>two</b>\"\nprint(\"greedy:\", re.findall(r\"<b>.*</b>\", text))\nprint(\"short:\", re.findall(r\"<b>.*?</b>\", text))",
      "line": "A star or plus quantifier is greedy by default and takes as much text as it can"
    },
    "lesson": {
      "lead": "A star or plus quantifier is greedy by default and takes as much text as it can. Add a question mark after it to make it non-greedy, so it stops at the first place the rest of the pattern can match.",
      "steps": [
        "Store a fixed line with three bracketed labels.",
        "Compare a greedy bracketed pattern with a non-greedy one.",
        "Print both lists and their lengths."
      ],
      "code": "import re\ntext = \"[a] first [b] second [c]\"\ngreedy = re.findall(r\"\\[.*\\]\", text)\nshort = re.findall(r\"\\[.*?\\]\", text)\nprint(\"greedy:\", greedy)\nprint(\"non-greedy:\", short)\nprint(\"counts:\", len(greedy), len(short))",
      "tip": "The question mark after star changes the repeat from greedy to non-greedy. It does not make the whole group optional unless it follows a group.",
      "output": "greedy: ['[a] first [b] second [c]']\nnon-greedy: ['[a]', '[b]', '[c]']\ncounts: 1 3\n"
    },
    "task": "Set {{v:excerpt}} to {{s:\"{a} first {b} second {c}\"}}. Find {{v:greedy}} with pattern {{s:\"\\{.*\\}\"}} and {{v:short}} with pattern {{s:\"\\{.*?\\}\"}} using {{fn:re.findall}}. Print both lists and both counts. Show this output: {{out:greedy: ['{a} first {b} second {c}']\\nnon-greedy: ['{a}', '{b}', '{c}']\\ncounts: 1 3}}.",
    "expected": "greedy: ['{a} first {b} second {c}']\nnon-greedy: ['{a}', '{b}', '{c}']\ncounts: 1 3",
    "hint": "Escape square or curly brackets when you mean literal brackets. The lazy star stops at the earliest closing bracket.",
    "require": {
      "re": /^(?=[\s\S]*excerpt\s*=\s*["']\{a\} first \{b\} second \{c\}["'])(?=[\s\S]*greedy\s*=\s*re\.findall\s*\(r?["']\\\{\.\*\\\}["'])(?=[\s\S]*short\s*=\s*re\.findall\s*\(r?["']\\\{\.\*\?\\\}["'])/,
      "message": "Compare a greedy and a non-greedy bracket pattern on the fixed excerpt and print both lists and counts."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "lookahead light",
    "ref": {
      "title": "lookahead light",
      "text": "A lookahead checks what comes next without consuming it. A positive lookahead is written with a question mark and an equals sign.",
      "code": "import re\ntext = \"10 kg, 20 lb, 30 kg\"\nprint(\"kg:\", re.findall(r\"\\d+(?= kg)\", text))\nprint(\"not kg:\", re.findall(r\"\\b\\d+\\b(?! kg)\", text))",
      "line": "A lookahead checks what comes next without consuming it"
    },
    "lesson": {
      "lead": "A lookahead checks what comes next without consuming it. A positive lookahead is written with a question mark and an equals sign. A negative lookahead uses an exclamation mark and rejects a following part.",
      "steps": [
        "Store a fixed list of weights with units.",
        "Use a positive lookahead to find numbers followed by kg.",
        "Use a negative lookahead to find whole numbers that are not followed by kg."
      ],
      "code": "import re\ntext = \"5 kg, 8 lb, 12 kg, 3 lb\"\nkg = re.findall(r\"\\d+(?= kg)\", text)\nlb = re.findall(r\"\\d+(?= lb)\", text)\nnot_kg = re.findall(r\"\\b\\d+\\b(?! kg)\", text)\nprint(\"kg:\", kg)\nprint(\"lb:\", lb)\nprint(\"not kg:\", not_kg)\nprint(\"counts:\", len(kg), len(lb), len(not_kg))",
      "tip": "A lookahead tests the text ahead but leaves it for the next match. Keep lookaheads light and simple, or use normal capture groups when the pattern grows.",
      "output": "kg: ['5', '12']\nlb: ['8', '3']\nnot kg: ['8', '3']\ncounts: 2 2 2\n"
    },
    "task": "Set {{v:quotation}} to {{s:\"4 kg, 9 lb, 15 kg, 2 lb\"}}. Use {{fn:re.findall}} to find numbers before {{s:\" kg\"}} with {{s:\"\\d+(?= kg)\"}}, numbers before {{s:\" lb\"}} with {{s:\"\\d+(?= lb)\"}}, and numbers not followed by {{s:\" kg\"}} with {{s:\"\\b\\d+\\b(?! kg)\"}}. Print the kg list, lb list, not kg list, and the three counts. Show this output: {{out:kg: ['4', '15']\\nlb: ['9', '2']\\nnot kg: ['9', '2']\\ncounts: 2 2 2}}.",
    "expected": "kg: ['4', '15']\nlb: ['9', '2']\nnot kg: ['9', '2']\ncounts: 2 2 2",
    "hint": "A lookahead is not part of the match, so the returned quotation is just the number.",
    "require": {
      "re": /^(?=[\s\S]*quotation\s*=\s*["']4 kg, 9 lb, 15 kg, 2 lb["'])(?=[\s\S]*re\.findall\s*\(r?["']\\d\+\(\?= kg\)["'])(?=[\s\S]*\(\?= lb\))(?=[\s\S]*\(\?! kg\))/,
      "message": "Use positive and negative lookaheads on the fixed weights and print each number list and the counts."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "dates in fixed shape",
    "ref": {
      "title": "dates in fixed shape",
      "text": "Dates in text often follow a fixed shape. Use digit counts and literal separators to match a year, month and day.",
      "code": "import re\npattern = r\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"\ntext = \"sent 2026-03-04, due 2026-04-12\"\nprint(re.findall(pattern, text))",
      "line": "Dates in text often follow a fixed shape"
    },
    "lesson": {
      "lead": "Dates in text often follow a fixed shape. Use digit counts and literal separators to match a year, month and day. A pattern can check the shape while named groups give you each part.",
      "steps": [
        "Store a fixed text with two dates and one bad date shape.",
        "Use a named date pattern and loop over finditer.",
        "Print each date in year-month-day form and the total count."
      ],
      "code": "import re\ntext = \"sent 2026-03-04, due 2026-04-12, typo 2026-3-9\"\npattern = r\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"\ndates = []\nfor match in re.finditer(pattern, text):\n    parts = match.groupdict()\n    dates.append(parts[\"year\"] + \"-\" + parts[\"month\"] + \"-\" + parts[\"day\"])\nprint(\"dates:\", dates)\nprint(\"count:\", len(dates))",
      "tip": "The pattern checks the shape only. Check month and day ranges with code when the data must be a real calendar date.",
      "output": "dates: ['2026-03-04', '2026-04-12']\ncount: 2\n"
    },
    "task": "Set {{v:refrain}} to {{s:\"start 2024-11-05, end 2025-01-30, typo 2024-3-7\"}} and {{v:pattern}} to {{s:\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\"}}. Loop over {{fn:re.finditer}}, build each year-month-day string with hyphens from {{fn:groupdict}}, and collect the years. Print the dates, the count, and the years. Show this output: {{out:dates: ['2024-11-05', '2025-01-30']\\ncount: 2\\nyears: ['2024', '2025']}}.",
    "expected": "dates: ['2024-11-05', '2025-01-30']\ncount: 2\nyears: ['2024', '2025']",
    "hint": "The four-digit year part of the pattern cannot match the short year in the typo.",
    "require": {
      "re": /^(?=[\s\S]*refrain\s*=\s*["']start 2024-11-05, end 2025-01-30, typo 2024-3-7["'])(?=[\s\S]*re\.finditer\s*\(pattern,\s*refrain\))(?=[\s\S]*groupdict\s*\(\))(?=[\s\S]*dates\.append)(?=[\s\S]*years\.append)/,
      "message": "Use finditer with the named date pattern, build each date string from groupdict, and print dates, count and years."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "date and time lines you write",
    "intro": "Write your own lines, extract date and time groups, check ranges and list rejects.",
    "task": "Set {{v:verse}} = [{{s:\"2025-02-03 08:45, room A\"}}, {{s:\"2024-11-19 23:10, room B\"}}, {{s:\"no time here, room C\"}}, {{s:\"2025-13-03 08:45, room D\"}}, {{s:\"2025-02-03 25:00, room E\"}}] and {{v:pattern}} = {{s:\"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2}) (?P<hour>\\d{2}):(?P<minute>\\d{2})\"}} with {{fn:re.search}}. Reject a row as a tuple of raw row and {{s:\"no date time\"}} when there is no match. Check month from {{n:1}} to {{n:12}}, day from {{n:1}} to {{n:31}}, hour from {{n:0}} to {{n:23}}, and minute from {{n:0}} to {{n:59}}; reject as a tuple of raw row and {{s:\"out of range\"}} if any check fails. Keep each good row as a dict with keys {{s:\"date\"}} and {{s:\"time\"}} from the groups. Print {{s:\"kept:\"}}, {{s:\"rejected:\"}}, the two counts on one line, and the fixed sentence {{s:\"what you built: a date and time report that extracts dates and times, checks their ranges, and counts rejected rows.\"}}: {{out:kept: [{'date': '2025-02-03', 'time': '08:45'}, {'date': '2024-11-19', 'time': '23:10'}]\\nrejected: [('no time here, room C', 'no date time'), ('2025-13-03 08:45, room D', 'out of range'), ('2025-02-03 25:00, room E', 'out of range')]\\ncounts: 2 3\\nwhat you built: a date and time report that extracts dates and times, checks their ranges, and counts rejected rows.}}",
    "expected": "kept: [{'date': '2025-02-03', 'time': '08:45'}, {'date': '2024-11-19', 'time': '23:10'}]\nrejected: [('no time here, room C', 'no date time'), ('2025-13-03 08:45, room D', 'out of range'), ('2025-02-03 25:00, room E', 'out of range')]\ncounts: 2 3\nwhat you built: a date and time report that extracts dates and times, checks their ranges, and counts rejected rows.",
    "require": {
      "re": /(?=[\s\S]*\bverse\s*=\s*\[)(?=[\s\S]*\bpattern\s*=\s*r?["'].*\?P<year>)(?=[\s\S]*\bkept\s*=\s*\[)(?=[\s\S]*\brejected\s*=\s*\[)(?=[\s\S]*re\.search\s*\()(?=[\s\S]*groupdict\s*\()(?=[\s\S]*<=\s*12)(?=[\s\S]*<=\s*23)(?=[\s\S]*<=\s*59)(?=[\s\S]*no date time)(?=[\s\S]*out of range)(?=[\s\S]*kept\.append\s*\()(?=[\s\S]*rejected\.append\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use re.search with named groups, groupdict, range checks (<= 12, <= 23, <= 59), reject with no date time or out of range, and print kept, rejected and counts."
    },
    "hint": "Set verse and pattern, loop with re.search, append no date time or out of range tuples to rejected, keep date and time dicts, then print kept, rejected, counts and fixed sentence."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "times in 24 hours",
    "ref": {
      "title": "times in 24 hours",
      "text": "A 24-hour time uses two digits for the hour and two for the minute. The hour runs from 00 to 23 and the minute from 00 to 59.",
      "code": "import re\npattern = r\"\\b(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d)?\\b\"\nmain_postcard = \"starts 09:30, ends 17:45:10, bad 25:00 and 12:60\"\nprint(re.findall(pattern, main_postcard))",
      "line": "A 24-hour time uses two digits for the hour and two for the minute"
    },
    "lesson": {
      "lead": "A 24-hour time uses two digits for the hour and two for the minute. The hour runs from 00 to 23 and the minute from 00 to 59. A small pattern can include an optional seconds part.",
      "steps": [
        "Store a fixed line with three good times and two bad ones.",
        "Find all times with the 24-hour pattern and print the list and count.",
        "Check a good and a bad time with fullmatch."
      ],
      "code": "import re\npattern = r\"\\b(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d)?\\b\"\nmain_chorus = \"open 08:00 close 18:30 break 12:15:45 bad 24:10\"\nfound = re.findall(pattern, main_chorus)\nprint(\"times:\", found)\nprint(\"count:\", len(found))\nprint(\"good:\", bool(re.fullmatch(pattern, \"23:59\")))\nprint(\"bad:\", bool(re.fullmatch(pattern, \"24:00\")))",
      "tip": "The alternation [01]\\d or 2[0-3] keeps the hour in range. The minute class [0-5]\\d does the same job for minutes.",
      "output": "times: ['08:00', '18:30', '12:15:45']\ncount: 3\ngood: True\nbad: False\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"\\b(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d)?\\b\"}} and {{v:stanza}} to {{s:\"meet 09:05, lunch 12:40, log 07:15:30, bad 24:01\"}}. Find {{v:found}} with {{fn:re.findall}}. Print the times, the count, whether {{s:\"23:59\"}} is a full match as {{s:\"good\"}}, and whether {{s:\"24:00\"}} is a full match as {{s:\"bad\"}}. Show this output: {{out:times: ['09:05', '12:40', '07:15:30']\\ncount: 3\\ngood: true\\nbad: false}}.",
    "expected": "times: ['09:05', '12:40', '07:15:30']\ncount: 3\ngood: true\nbad: false",
    "hint": "Word boundaries keep the pattern from matching part of a longer number. The optional seconds part uses a question mark on the group.",
    "require": {
      "re": /^(?=[\s\S]*2\[0-3\])(?=[\s\S]*re\.findall\s*\(pattern,\s*stanza\))(?=[\s\S]*re\.fullmatch\s*\(pattern,\s*["']23:59["']\))(?=[\s\S]*re\.fullmatch\s*\(pattern,\s*["']24:00["']\))/,
      "message": "Use the twenty-four hour pattern on the fixed line and print the matches plus the fullmatch checks for good and bad times."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "emails loosely",
    "ref": {
      "title": "emails loosely",
      "text": "A loose email pattern finds common addresses without proving that a mailbox exists. Use word characters, dots, plus and hyphen before the at sign, then a domain with at least one dot.",
      "code": "import re\npattern = r\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"\nmain_article = \"write ada@example.com or ben.student@school.test\"\nprint(re.findall(pattern, main_article))",
      "line": "A loose email pattern finds common addresses without proving that a mailbox exists"
    },
    "lesson": {
      "lead": "A loose email pattern finds common addresses without proving that a mailbox exists. Use word characters, dots, plus and hyphen before the at sign, then a domain with at least one dot.",
      "steps": [
        "Store a fixed line with good addresses and one bad value.",
        "Find email shapes with the loose pattern and lower case the results.",
        "Print the raw matches, the sorted clean list and the count."
      ],
      "code": "import re\npattern = r\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"\nmain_memo = \"write ada@example.com or ben.student@school.test, not a@b\"\nfound = re.findall(pattern, main_memo)\nclean = sorted(set(main_dispatch.lower() for main_dispatch in found))\nprint(\"raw:\", found)\nprint(\"clean:\", clean)\nprint(\"count:\", len(clean))",
      "tip": "This pattern is for finding and cleaning, not for proving an address is real. A real check needs a message sent to the address or a stricter rule from your data source.",
      "output": "raw: ['ada@example.com', 'ben.student@school.test']\nclean: ['ada@example.com', 'ben.student@school.test']\ncount: 2\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"}} and {{v:chorus}} to {{s:\"contacts: mia@example.com, Zoe@School.Org, bad@@y, help@shop.test.\"}}. Find {{v:found}} with {{fn:re.findall}}, lower case every match, remove duplicates with a set, sort them into {{v:clean}}, and print the raw matches, cleaned list, and cleaned count. Show this output: {{out:raw: ['mia@example.com', 'zoe@school.org', 'help@shop.test']\\nclean: ['help@shop.test', 'mia@example.com', 'zoe@school.org']\\ncount: 3}}.",
    "expected": "raw: ['mia@example.com', 'zoe@school.org', 'help@shop.test']\nclean: ['help@shop.test', 'mia@example.com', 'zoe@school.org']\ncount: 3",
    "hint": "The trailing dot after an address is not part of the pattern, so it stays out of the match. Lower case addresses before you compare duplicates.",
    "require": {
      "re": /^(?=[\s\S]*re\.findall\s*\(pattern,\s*chorus\))(?=[\s\S]*set\s*\()(?=[\s\S]*lower\s*\(\))(?=[\s\S]*sorted\s*\()/,
      "message": "Find email-like addresses on the fixed chorus, lower case and deduplicate them, then print raw matches, clean addresses and count."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "phone numbers",
    "ref": {
      "title": "phone numbers",
      "text": "Phone numbers can arrive with hyphens, spaces or brackets. A pattern can allow optional separators and capture the digit groups, then code can strip separators to a clean digit string.",
      "code": "import re\npattern = r\"\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}\"\nmain_poem = \"call 555-010-1000, 555 010 1001 or (555) 010-1002\"\nprint(re.findall(pattern, main_poem))",
      "line": "Phone numbers can arrive with hyphens, spaces or brackets"
    },
    "lesson": {
      "lead": "Phone numbers can arrive with hyphens, spaces or brackets. A pattern can allow optional separators and capture the digit groups, then code can strip separators to a clean digit string.",
      "steps": [
        "Store a fixed line with three phone formats and one short number.",
        "Find full phone shapes with optional separators.",
        "Strip non-digits from each match and print both lists and the count."
      ],
      "code": "import re\npattern = r\"\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}\"\nmain_story = \"Call 555-010-2000, 555 010 2001 or (555) 010-2002. Not 555-010.\"\nfound = re.findall(pattern, main_story)\ndigits = [re.sub(r\"\\D\", \"\", main_fable) for main_fable in found]\nprint(\"found:\", found)\nprint(\"digits:\", digits)\nprint(\"count:\", len(found))",
      "tip": "The question mark after a bracket or separator means it is optional. Use re.sub with a negated digit class to remove every non-digit before storing the number.",
      "output": "found: ['555-010-2000', '555 010 2001', '(555) 010-2002']\ndigits: ['5550102000', '5550102001', '5550102002']\ncount: 3\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}\"}} and {{v:letter}} to {{s:\"call 555.020.4000 or (555) 020-4001; short 555-020\"}}. Find {{v:found}} with {{fn:re.findall}} and normalize each match by removing non-digits with {{fn:re.sub}} into {{v:digits}}. Print the found matches, the digit strings, and the found count. Show this output: {{out:found: ['555.020.4000', '(555) 020-4001']\\ndigits: ['5550204000', '5550204001']\\ncount: 2}}.",
    "expected": "found: ['555.020.4000', '(555) 020-4001']\ndigits: ['5550204000', '5550204001']\ncount: 2",
    "hint": "Keep a loose pattern for finding numbers in mixed letter, then normalize the digits.",
    "require": {
      "re": /^(?=[\s\S]*letter\s*=\s*["']call 555\.020\.4000 or \(555\) 020-4001; short 555-020["'])(?=[\s\S]*re\.findall\s*\(pattern,\s*letter\))(?=[\s\S]*re\.sub\s*\(r?["']\\D["'])(?=[\s\S]*print\s*\(["']found:["'])/,
      "message": "Find phone-like matches on the fixed line, strip non-digits with re.sub, and print the matches, digit strings and count."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "postcodes",
    "ref": {
      "title": "postcodes",
      "text": "A postcode pattern matches a short fixed shape, such as letters, a digit, an optional letter or digit, an optional space, then more letters and digits.",
      "code": "import re\npattern = r\"\\b[a-z]{1,2}\\d[a-z\\d]?\\s?\\d[a-z]{2}\\b\"\nmain_bulletin = \"offices: sw1a 1aa, m1 1ae, b33 8th\"\nprint(re.findall(pattern, main_bulletin, re.IGNORECASE))",
      "line": "A postcode pattern matches a short fixed shape, such as letters, a digit, an optional letter…"
    },
    "lesson": {
      "lead": "A postcode pattern matches a short fixed shape, such as letters, a digit, an optional letter or digit, an optional space, then more letters and digits. The IGNORECASE flag lets it match either case.",
      "steps": [
        "Store a fixed line with three postcodes and an unrelated number.",
        "Find postcode shapes using re.IGNORECASE.",
        "Remove spaces, upper case each match, and print the results and count."
      ],
      "code": "import re\npattern = r\"\\b[a-z]{1,2}\\d[a-z\\d]?\\s?\\d[a-z]{2}\\b\"\nmain_script = \"offices: sw1a 1aa, m1 1ae, ec1a 1bb, not 12345\"\nfound = re.findall(pattern, main_script, re.IGNORECASE)\nclean = [re.sub(r\"\\s+\", \"\", main_note).upper() for main_note in found]\nprint(\"found:\", found)\nprint(\"clean:\", clean)\nprint(\"count:\", len(clean))",
      "tip": "The pattern is a loose shape check, not a full list of real postcodes. Normalize spaces and case before you compare two values.",
      "output": "found: ['sw1a 1aa', 'm1 1ae', 'ec1a 1bb']\nclean: ['SW1A1AA', 'M11AE', 'EC1A1BB']\ncount: 3\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"\\b[a-z]{1,2}\\d[a-z\\d]?\\s?\\d[a-z]{2}\\b\"}} and {{v:postcard}} to {{s:\"sites: se1 7pb, b2 4ad, w1a 0ax, not 99999\"}}. Find {{v:found}} with {{fn:re.findall}} using {{v:re.IGNORECASE}}, then build {{v:clean}} by removing spaces and upper casing each match. Print the found matches, the clean postcodes, and the clean count. Show this output: {{out:found: ['se1 7pb', 'b2 4ad', 'w1a 0ax']\\nclean: ['se17pb', 'b24ad', 'w1a0ax']\\ncount: 3}}.",
    "expected": "found: ['se1 7pb', 'b2 4ad', 'w1a 0ax']\nclean: ['se17pb', 'b24ad', 'w1a0ax']\ncount: 3",
    "hint": "The optional space and optional middle letter keep the pattern flexible. A loose shape check still needs a real source of postcodes if accuracy matters.",
    "require": {
      "re": /^(?=[\s\S]*re\.findall\s*\(pattern,\s*postcard,\s*re\.IGNORECASE\))(?=[\s\S]*re\.sub\s*\(r?["']\\s\+["'])(?=[\s\S]*\.upper\s*\(\))(?=[\s\S]*print\s*\(["']clean:["'])/,
      "message": "Find postcode-like matches with re.IGNORECASE, remove spaces and upper case them, then print found, clean and count."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "prices with a dollar sign",
    "ref": {
      "title": "prices with a dollar sign",
      "text": "Prices in text often start with a dollar sign. Escape the dollar sign so it means a literal character, then match whole dollars and optional cents.",
      "code": "import re\npattern = r\"\\$\\d+(?:\\.\\d{2})?\"\ntext = \"tea $4.50, mug $8, cake $12.25\"\nprint(re.findall(pattern, text))",
      "line": "Prices in text often start with a dollar sign"
    },
    "lesson": {
      "lead": "Prices in text often start with a dollar sign. Escape the dollar sign so it means a literal character, then match whole dollars and optional cents. Convert the matched text to a number only after you find it.",
      "steps": [
        "Store a fixed line with three dollar prices.",
        "Find the prices with the dollar pattern and convert each match to a float.",
        "Print the matches, values and rounded total with two decimals."
      ],
      "code": "import re\npattern = r\"\\$\\d+(?:\\.\\d{2})?\"\ntext = \"items: $12.50 + $7 + $1.25\"\nfound = re.findall(pattern, text)\nvalues = [float(raw_passage.replace(\"$\", \"\")) for raw_passage in found]\ntotal = round(sum(values), 2)\nprint(\"found:\", found)\nprint(\"values:\", values)\nprint(\"total:\", total)\nprint(\"formatted:\", \"$\" + format(total, \".2f\"))",
      "tip": "In a regex pattern the dollar sign is an anchor, so escape it with a backslash to match a real dollar sign. Round only when you format the final money value.",
      "output": "found: ['$12.50', '$7', '$1.25']\nvalues: [12.5, 7.0, 1.25]\ntotal: 20.75\nformatted: $20.75\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"\\$\\d+(?:\\.\\d{2})?\"}} and {{v:telegram}} to {{s:\"basket: $9.50 + $4 + $2.25\"}}. Find {{v:found}} with {{fn:re.findall}}, convert each match to a float in {{v:memo}}, and compute the rounded {{v:total}}. Print the found matches, memo, total, and the total formatted with a dollar sign and two decimals. Show this output: {{out:found: ['$9.50', '$4', '$2.25']\\nvalues: [9.5, 4.0, 2.25]\\ntotal: 15.75\\nformatted: $15.75}}.",
    "expected": "found: ['$9.50', '$4', '$2.25']\nvalues: [9.5, 4.0, 2.25]\ntotal: 15.75\nformatted: $15.75",
    "hint": "The optional cents group uses a non-capturing group so it does not add an extra capture. Keep the matched telegram for the report, and use floats for the sum.",
    "require": {
      "re": /^(?=[\s\S]*re\.findall\s*\(pattern,\s*telegram\))(?=[\s\S]*float\s*\()(?=[\s\S]*round\s*\(sum\s*\()(?=[\s\S]*format\s*\(total,\s*["']\.2f["']\))/,
      "message": "Find dollar prices, convert them to floats, round the sum, and print the matches, memo, total and formatted total."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "contact finder on your message",
    "intro": "Write your own message with contact details and a dollar total, then pull each value out.",
    "task": "Set {{v:message}} = {{s:\"refund to lee@example.org, phone 555.020.7000, postcode ne2 3ab, total $18.25\"}}. Use these patterns: email {{s:\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"}}, phone {{s:\"\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}\"}}, postcode {{s:\"\\b[a-z]{1,2}\\d[a-z\\d]?\\s?\\d[a-z]{2}\\b\"}} with {{fn:re.IGNORECASE}}, and price {{s:\"total\\s+\\$(?P<amount>\\d+(?:\\.\\d{2})?)\"}}. Find the email and lower case it, strip non-digits from the phone, remove spaces and upper case the postcode, and make the price a float. Print {{s:\"email:\"}}, {{s:\"phone:\"}}, {{s:\"postcode:\"}}, {{s:\"price:\"}}, and the fixed sentence {{s:\"what you built: a contact and price finder that pulls an email, phone, postcode and dollar price from one message.\"}}: {{out:email: lee@example.org\\nphone: 5550207000\\npostcode: NE23AB\\nprice: 18.25\\nwhat you built: a contact and price finder that pulls an email, phone, postcode and dollar price from one message.}}",
    "expected": "email: lee@example.org\nphone: 5550207000\npostcode: NE23AB\nprice: 18.25\nwhat you built: a contact and price finder that pulls an email, phone, postcode and dollar price from one message.",
    "require": {
      "re": /(?=[\s\S]*\bmessage\s*=\s*["'])(?=[\s\S]*re\.IGNORECASE)(?=[\s\S]*group\s*\(\s*["']amount["']\s*\))(?=[\s\S]*\.lower\s*\()(?=[\s\S]*re\.sub\s*\(\s*r?["']\\D["'])(?=[\s\S]*\.upper\s*\()(?=[\s\S]*float\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use re.IGNORECASE, group(\"amount\"), .lower() and re.sub(r\"\\D\", ...) to pull and clean email, phone, postcode and price, then print them."
    },
    "hint": "Set message, find email and lower it, strip non-digits from the phone with re.sub(r\"\\D\", \"\", ...), remove spaces and upper case the postcode, take group(\"amount\") as a float, then print the five lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "hashtags",
    "ref": {
      "title": "hashtags",
      "text": "A hashtag starts with a hash sign and continues with letters, digits or underscores. A pattern that needs a letter right after the hash skips bare hashes and number-only tags.",
      "code": "import re\nraw_blurb = \"Ready #Python and #data_2026, repeat #Python, not #!\"\ntags = re.findall(r\"#[A-Za-z]\\w*\", raw_blurb)\nprint(tags)",
      "line": "A hashtag starts with a hash sign and continues with letters, digits or underscores"
    },
    "lesson": {
      "lead": "A hashtag starts with a hash sign and continues with letters, digits or underscores. A pattern that needs a letter right after the hash skips bare hashes and number-only tags. Lower case the tags before you compare them.",
      "steps": [
        "Store a fixed line with repeated hashtags and two values that are not tags.",
        "Find the hashtag shapes with a pattern that starts with a letter after the hash.",
        "Normalize the tags to lower case and print the raw list, unique list and count."
      ],
      "code": "import re\nraw_caption = \"tags: #CleanData, #regex, #CleanData, #2026, #_bad\"\nfound = re.findall(r\"#[A-Za-z]\\w*\", raw_caption)\nclean = [tag.lower() for tag in found]\nprint(\"found:\", found)\nprint(\"unique:\", sorted(set(clean)))\nprint(\"count:\", len(found))",
      "tip": "The pattern needs a letter right after the hash, so #2026 and #_bad are not tags. Lower case tags before removing duplicates.",
      "output": "found: ['#CleanData', '#regex', '#CleanData']\nunique: ['#cleandata', '#regex']\ncount: 3\n"
    },
    "task": "Set {{v:dispatch}} to {{s:\"topics: #DataClean, #python, #DataClean, #99, #_x\"}}. Find {{v:found}} with {{fn:re.findall}} using pattern {{s:\"#[A-Za-z]\\w*\"}}, lower case every tag into {{v:clean}}, and print the found tags, the sorted unique tags, and the found count. Show this output: {{out:found: ['#dataclean', '#python', '#dataclean']\\nunique: ['#dataclean', '#python']\\ncount: 3}}.",
    "expected": "found: ['#dataclean', '#python', '#dataclean']\nunique: ['#dataclean', '#python']\ncount: 3",
    "hint": "Word characters include letters, digits and underscore. Starting the pattern with a letter after the hash skips bare hashes and number-only tags.",
    "require": {
      "re": /^(?=[\s\S]*dispatch\s*=\s*["']topics: #DataClean, #python, #DataClean, #99, #_x["'])(?=[\s\S]*re\.findall\s*\(r?["']#\[A-Za-z\]\\w\*["'])(?=[\s\S]*\.lower\s*\(\))(?=[\s\S]*sorted\s*\(set\s*\()/,
      "message": "Extract hashtags with the letter-first pattern, lower case them, and print found tags, sorted unique tags and count."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "urls loosely",
    "ref": {
      "title": "urls loosely",
      "text": "A loose url pattern finds links in text without proving that a page exists. Match the scheme, the colon and slashes, then read non-space characters until the next gap.",
      "code": "import re\ntext = \"see https://example.com/a, and https://shop.test/item?x=1.\"\nraw = re.findall(r\"https?://[^\\s]+\", text)\nprint(raw)",
      "line": "A loose url pattern finds links in text without proving that a page exists"
    },
    "lesson": {
      "lead": "A loose url pattern finds links in text without proving that a page exists. Match the scheme, the colon and slashes, then read non-space characters until the next gap. Strip trailing punctuation before you use a link.",
      "steps": [
        "Store a fixed line with two links followed by punctuation.",
        "Find the raw link strings with a loose pattern.",
        "Strip trailing punctuation, extract each domain, and print both lists and the count."
      ],
      "code": "import re\ntext = \"visit https://example.com/start, or https://docs.example.org/guide; done\"\nraw = re.findall(r\"https?://[^\\s]+\", text)\nclean = [url.rstrip(\".,);\") for url in raw]\ndomains = [re.match(r\"https?://([^/]+)\", url).group(1) for url in clean]\nprint(\"raw:\", raw)\nprint(\"clean:\", clean)\nprint(\"domains:\", domains)\nprint(\"count:\", len(clean))",
      "tip": "The negated space class takes the whole link until whitespace. It also takes a comma or period that touches the link, so strip those marks first.",
      "output": "raw: ['https://example.com/start,', 'https://docs.example.org/guide;']\nclean: ['https://example.com/start', 'https://docs.example.org/guide']\ndomains: ['example.com', 'docs.example.org']\ncount: 2\n"
    },
    "task": "Set {{v:column}} to {{s:\"see http://a.example.com/home, and https://b.example.org/list; done\"}}. Find {{v:raw}} with {{fn:re.findall}} using pattern {{s:\"https?://[^\\s]+\"}}, strip trailing dots, commas, closing parentheses and semicolons into {{v:clean}}, and pull each domain with {{fn:re.match}} using {{s:\"https?://([^/]+)\"}}. Print the raw matches, clean urls, domains, and clean count. Show this output: {{out:raw: ['http://a.example.com/home,', 'https://b.example.org/list;']\\nclean: ['http://a.example.com/home', 'https://b.example.org/list']\\ndomains: ['a.example.com', 'b.example.org']\\ncount: 2}}.",
    "expected": "raw: ['http://a.example.com/home,', 'https://b.example.org/list;']\nclean: ['http://a.example.com/home', 'https://b.example.org/list']\ndomains: ['a.example.com', 'b.example.org']\ncount: 2",
    "hint": "The pattern is only a finder. Use a proper url parser and your own allow list before you open or trust a link from user column.",
    "require": {
      "re": /^(?=[\s\S]*re\.findall\s*\(r?["']https\?:\/\/\[\^\\s\]\+["'])(?=[\s\S]*\.rstrip\s*\(["']\.,\)\;["']\))(?=[\s\S]*re\.match\s*\(r?["']https\?:\/\/\(\[\^\/\]\+\)["'])/,
      "message": "Find urls, strip trailing punctuation, pull each domain with re.match, and print raw links, clean links, domains and count."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "splitting text",
    "ref": {
      "title": "splitting text",
      "text": "split cuts text at every match and returns a list of pieces. A class of separators lets you split on spaces, commas, semicolons and colons in one pass.",
      "code": "import re\ntext = \"alpha, beta; gamma:delta  epsilon\"\ntokens = [part for part in re.split(r\"[\\s,;:]+\", text.strip()) if part]\nprint(tokens)",
      "line": "Split cuts text at every match and returns a list of pieces"
    },
    "lesson": {
      "lead": "re.split cuts text at every match and returns a list of pieces. A class of separators lets you split on spaces, commas, semicolons and colons in one pass. Drop empty pieces at the edges.",
      "steps": [
        "Store a fixed line with mixed separators.",
        "Split on one or more spaces or punctuation marks with re.split.",
        "Drop empty parts, then print the tokens, count and sorted copy."
      ],
      "code": "import re\ntext = \"rust,green; cobalt : yellow  purple\"\ntokens = [part for part in re.split(r\"\\s*[,;:]\\s*|\\s+\", text.strip()) if part]\nprint(\"tokens:\", tokens)\nprint(\"count:\", len(tokens))\nprint(\"sorted:\", sorted(tokens))",
      "tip": "Use a negated class or an escaped list of separators. Filtering out empty strings keeps the token list clean when separators sit next to each other.",
      "output": "tokens: ['rust', 'green', 'cobalt', 'yellow', 'purple']\ncount: 5\nsorted: ['cobalt', 'green', 'purple', 'rust', 'yellow']\n"
    },
    "task": "Set {{v:article}} to {{s:\"north,east; south : west  up\"}}. Split with {{fn:re.split}} using pattern {{s:\"\\s*[,;:]\\s*|\\s+\"}} on the stripped article, drop empty parts into {{v:tokens}}, and print the tokens, the count, and the sorted tokens. Show this output: {{out:tokens: ['north', 'east', 'south', 'west', 'up']\\ncount: 5\\nsorted: ['east', 'north', 'south', 'up', 'west']}}.",
    "expected": "tokens: ['north', 'east', 'south', 'west', 'up']\ncount: 5\nsorted: ['east', 'north', 'south', 'up', 'west']",
    "hint": "Put the alternatives in one split pattern with a vertical bar. The whitespace alternative handles plain spaces, while the punctuation part handles optional spaces around a mark.",
    "require": {
      "re": /^(?=[\s\S]*article\s*=\s*["']north,east; south : west  up["'])(?=[\s\S]*re\.split\s*\(r?["']\\s\*\[,;:\]\\s\*\|\\s\+["'])(?=[\s\S]*\.strip\s*\(\))(?=[\s\S]*sorted\s*\(tokens\))/,
      "message": "Split the fixed article on punctuation or whitespace, drop empty parts, and print tokens, count and sorted tokens."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "clean a messy line",
    "ref": {
      "title": "clean a messy line",
      "text": "Messy lines often have extra spaces around words and punctuation. sub to collapse whitespace, trim the ends, then put one space around separators.",
      "code": "import re\ntext = \"  code :  A1 ;   note,  has   spaces  \"\nclean = re.sub(r\"\\s+\", \" \", text).strip()\nprint(clean)",
      "line": "Messy lines often have extra spaces around words and punctuation"
    },
    "lesson": {
      "lead": "Messy lines often have extra spaces around words and punctuation. Use re.sub to collapse whitespace, trim the ends, then put one space around separators. Keep the original text for an audit.",
      "steps": [
        "Store a fixed line with extra spaces around a colon, semicolon and comma.",
        "Collapse all whitespace to one space and strip the ends.",
        "Normalize spacing around the separators, then print before, after and word count."
      ],
      "code": "import re\ntext = \"  name :  Ada  ;  city,  north   \"\nclean = re.sub(r\"\\s+\", \" \", text).strip()\nclean = re.sub(r\"\\s*:\\s*\", \": \", clean)\nclean = re.sub(r\"\\s*;\\s*\", \"; \", clean)\nclean = re.sub(r\"\\s*,\\s*\", \", \", clean)\nprint(\"before:\", text)\nprint(\"after:\", clean)\nprint(\"words:\", len(clean.split(\" \")))",
      "tip": "Clean spaces before you split fields. A pass with \\s+ turns runs of spaces or tabs into one plain space, then separator passes fix the punctuation spacing.",
      "output": "before:   name :  Ada  ;  city,  north   \nafter: name: Ada; city, north\nwords: 4\n"
    },
    "task": "Set {{v:text}} = {{s:\"  today   went   to   the   park  \"}}. Clean it with {{fn:re.sub}} so extra spaces collapse to one and the ends are trimmed with {{fn:str.strip}}. Print only the cleaned sentence: {{out:today went to the park}}",
    "expected": "today went to the park",
    "hint": "Set text, use re.sub(r\"\\s+\", \" \", text).strip(), then print the cleaned sentence.",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'])(?=[\s\S]*re\.sub\s*\(\s*r?["']\\s\+["']\s*,\s*["'] ["'])(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Collapse extra spaces with re.sub, trim the ends with strip, and print the cleaned sentence."
    },
    "open": false
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "fields into a dict",
    "ref": {
      "title": "fields into a dict",
      "text": "Named groups turn a fixed key and value line into a dict. Use groupdict() for the text, convert numbers with int or float, and reject a line that does not fit the whole pattern.",
      "code": "import re\nline = \"name: Ada; score: 91\"\npattern = r\"name:\\s*(?P<name>\\w+);\\s*score:\\s*(?P<score>\\d+)\"\nprint(re.search(pattern, line).groupdict())",
      "line": "Named groups turn a fixed key and value line into a dict"
    },
    "lesson": {
      "lead": "Named groups turn a fixed key and value line into a dict. Use groupdict() for the text, convert numbers with int or float, and reject a line that does not fit the whole pattern.",
      "steps": [
        "Store three fixed item lines, one with a bad quantity.",
        "Match with a named pattern and build a dict with a lower case item and integer quantity.",
        "Reject lines that do not fit, then print records, rejected lines and the total quantity."
      ],
      "code": "import re\nlines = [\"name: Ada; score: 91\", \"name: Ben; score: 84\", \"name: bad; score: --\"]\npattern = r\"name:\\s*(?P<name>\\w+);\\s*score:\\s*(?P<score>\\d+)\"\nrecords = []\nrejected = []\nfor line in lines:\n    match = re.search(pattern, line)\n    if match is None:\n        rejected.append(line)\n        continue\n    parts = match.groupdict()\n    records.append({\"name\": parts[\"name\"].lower(), \"score\": int(parts[\"score\"])})\nprint(\"records:\", records)\nprint(\"rejected:\", rejected)\nprint(\"total score:\", sum(raw_article[\"score\"] for raw_article in records))",
      "tip": "Use groupdict when the field names in the pattern are already the keys you want. Convert numeric text before you sum it.",
      "output": "records: [{'name': 'ada', 'score': 91}, {'name': 'ben', 'score': 84}]\nrejected: ['name: bad; score: --']\ntotal score: 175\n"
    },
    "task": "Set {{v:essay}} to {{s:\"book: atlas; pages: 320\"}}, {{s:\"book: novel; pages: 180\"}}, and {{s:\"book: torn; pages: none\"}}, and set {{v:pattern}} to {{s:\"book:\\s*(?P<book>\\w+);\\s*pages:\\s*(?P<pages>\\d+)\"}}. For each line use {{fn:re.search}}; build a dict with lower case book and integer pages, or append the raw line to {{v:rejected}}. Print the records, rejected essay, and total pages. Show this output: {{out:records: [{'book': 'atlas', 'pages': 320}, {'book': 'novel', 'pages': 180}]\\nrejected: ['book: torn; pages: none']\\ntotal pages: 500}}.",
    "expected": "records: [{'book': 'atlas', 'pages': 320}, {'book': 'novel', 'pages': 180}]\nrejected: ['book: torn; pages: none']\ntotal pages: 500",
    "hint": "The named groups do the field splitting for you. Keep the rejected essay beside the good records so a later report can show how many were dropped.",
    "require": {
      "re": /^(?=[\s\S]*import\s+re)(?=[\s\S]*essay\s*=\s*\[[\s\S]*book: torn; pages: none)(?=[\s\S]*pattern\s*=\s*r?["']book:\\s\*\(\?P<book>)(?=[\s\S]*re\.search\s*\(pattern,\s*line\))(?=[\s\S]*groupdict\s*\(\))(?=[\s\S]*rejected\.append\s*\(line\))(?=[\s\S]*total pages:)/,
      "message": "Parse fixed field essay with named groups, keep dicts with integer pages, reject bad essay, and print records, rejected and total pages."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your hashtags and links",
    "intro": "Write your own story with hashtags and links, count tags and clean each link and domain.",
    "task": "Set {{v:story}} = {{s:\"Post #FastCode with #tips at https://news.example.com/p, then #FastCode at https://docs.test/q?x=2.\"}}. Use tag pattern {{s:\"#[A-Za-z]\\w*\"}} and url pattern {{s:\"https?://[^\\s]+\"}}. Find tags, lower case them, and count them with {{fn:Counter}} into {{v:tag_counts}}. Find raw urls, strip trailing punctuation with {{fn:url.rstrip}}, and pull each domain with {{fn:re.match}} using {{s:\"https?://([^/]+)\"}}. Print {{s:\"tags:\"}} with the sorted tag count items, {{s:\"urls:\"}} with the clean urls, {{s:\"domains:\"}} with the domains, and the fixed sentence {{s:\"what you built: a hashtag and url report that finds tags and links, strips trailing punctuation, and counts each tag.\"}}: {{out:tags: [('#fastcode', 2), ('#tips', 1)]\\nurls: ['https://news.example.com/p', 'https://docs.test/q?x=2']\\ndomains: ['news.example.com', 'docs.test']\\nwhat you built: a hashtag and url report that finds tags and links, strips trailing punctuation, and counts each tag.}}",
    "expected": "tags: [('#fastcode', 2), ('#tips', 1)]\nurls: ['https://news.example.com/p', 'https://docs.test/q?x=2']\ndomains: ['news.example.com', 'docs.test']\nwhat you built: a hashtag and url report that finds tags and links, strips trailing punctuation, and counts each tag.",
    "require": {
      "re": /(?=[\s\S]*from\s+collections\s+import\s+Counter)(?=[\s\S]*\bstory\s*=\s*["'])(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\.lower\s*\()(?=[\s\S]*Counter\s*\()(?=[\s\S]*\.rstrip\s*\()(?=[\s\S]*re\.match\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Import Counter, find tags and urls with re.findall, lower and count tags, clean urls with .rstrip, pull domains with re.match, and print tags, urls, domains and what you built."
    },
    "hint": "Set story, find tags and urls with re.findall, lower each tag and count with Counter, strip trailing punctuation with rstrip, get domains with re.match, then print tags, urls, domains and fixed sentence."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "counting occurrences",
    "ref": {
      "title": "counting occurrences",
      "text": "To count repeated tokens, find them with a pattern, then use a Counter. Sort the counts when you print so the output is stable and easy to compare between runs.",
      "code": "import re\nfrom collections import Counter\nraw_poem = \"claret navy claret green navy claret\"\ncounts = Counter(re.findall(r\"[a-z]+\", raw_poem))\nprint(sorted(counts.items()))",
      "line": "To count repeated tokens, find them with a pattern, then use a Counter"
    },
    "lesson": {
      "lead": "To count repeated tokens, find them with a pattern, then use a Counter. Sort the counts when you print so the output is stable and easy to compare between runs.",
      "steps": [
        "Store a fixed line with repeated tokens.",
        "Find all tokens with a simple pattern and count them in a Counter.",
        "Print the token list, sorted counts, total and the count for one token."
      ],
      "code": "import re\nfrom collections import Counter\nraw_fable = \"a1 a2 b1 a1 b2 a1\"\ntokens = re.findall(r\"[a-z]\\d\", raw_fable)\ncounts = Counter(tokens)\nprint(\"tokens:\", tokens)\nprint(\"counts:\", sorted(counts.items()))\nprint(\"total:\", len(tokens))\nprint(\"a1:\", counts[\"a1\"])",
      "tip": "Find the tokens with one pattern, then let Counter do the counting. Sorting the pairs keeps the printout deterministic across runs.",
      "output": "tokens: ['a1', 'a2', 'b1', 'a1', 'b2', 'a1']\ncounts: [('a1', 3), ('a2', 1), ('b1', 1), ('b2', 1)]\ntotal: 6\na1: 3\n"
    },
    "task": "Set {{v:fable}} to {{s:\"x1 x2 y1 x1 y2 x1\"}}. Find {{v:tokens}} with {{fn:re.findall}} using pattern {{s:\"[a-z]\\d\"}}, count them with {{fn:Counter}} into {{v:tale}}, and print the tokens, the sorted count items, the total, and the count for {{s:\"x1\"}}. Show this output: {{out:tokens: ['x1', 'x2', 'y1', 'x1', 'y2', 'x1']\\ncounts: [('x1', 3), ('x2', 1), ('y1', 1), ('y2', 1)]\\ntotal: 6\\nx1: 3}}.",
    "expected": "tokens: ['x1', 'x2', 'y1', 'x1', 'y2', 'x1']\ncounts: [('x1', 3), ('x2', 1), ('y1', 1), ('y2', 1)]\ntotal: 6\nx1: 3",
    "hint": "The Counter takes the list and returns tale. Keep the original token list too when the report should show the full order.",
    "require": {
      "re": /^(?=[\s\S]*from collections import Counter)(?=[\s\S]*tokens\s*=\s*re\.findall\s*\(r?["']\[a-z\]\\d["'],\s*fable\))(?=[\s\S]*tale\s*=\s*Counter\s*\(tokens\))(?=[\s\S]*sorted\s*\(tale\.items\s*\(\)\))(?=[\s\S]*tale\s*\[\s*["']x1["']\s*\])/,
      "message": "Find the fixed tokens, count them with Counter, and print tokens, sorted tale, total and the x1 count."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "validate and reject rows",
    "ref": {
      "title": "validate and reject rows",
      "text": "Validating a row means checking every field and keeping only rows that pass. Use fullmatch for field shapes, add plain range checks when needed, and store one reason for each rejected row.",
      "code": "import re\ndef valid_date(raw_bulletin):\n    match = re.fullmatch(r\"(\\d{4})-(\\d{2})-(\\d{2})\", raw_bulletin)\n    if match is None: return False\n    year, month, day = map(int, match.groups())\n    return 1 <= month <= 12 and 1 <= day <= 31",
      "line": "Validating a row means checking every field and keeping only rows that pass"
    },
    "lesson": {
      "lead": "Validating a row means checking every field and keeping only rows that pass. Use fullmatch for field shapes, add plain range checks when needed, and store one reason for each rejected row.",
      "steps": [
        "Store five fixed comma-separated rows with a date, email and price.",
        "Check row length, date shape and range, email shape and price shape.",
        "Keep good rows, reject bad rows with a reason, and print both lists and counts."
      ],
      "code": "import re\ndef valid_date(raw_script):\n    match = re.fullmatch(r\"(\\d{4})-(\\d{2})-(\\d{2})\", raw_script)\n    if match is None:\n        return False\n    year, month, day = map(int, match.groups())\n    return 1 <= month <= 12 and 1 <= day <= 31\n\ndef valid_email(raw_script):\n    return bool(re.fullmatch(r\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\", raw_script))\n\ndef valid_price(raw_script):\n    return bool(re.fullmatch(r\"\\d+\\.\\d{2}\", raw_script))\n\nrows = [\n    \"2026-03-04, ada@example.com, 12.50\",\n    \"2026-13-04, ben@example.com, 8.00\",\n    \"2026-03-05, bad-email, 4.00\",\n    \"2026-03-06, cy@example.org, 7.5\",\n    \"2026-03-07, dan@example.net, 6.25\",\n]\nkept = []\nrejected = []\nfor index, row in enumerate(rows, 1):\n    parts = [part.strip() for part in row.split(\",\")]\n    if len(parts) != 3:\n        rejected.append((index, \"wrong field count\"))\n        continue\n    date_text, email_text, price_text = parts\n    if not valid_date(date_text):\n        rejected.append((index, \"bad date\"))\n        continue\n    if not valid_email(email_text):\n        rejected.append((index, \"bad email\"))\n        continue\n    if not valid_price(price_text):\n        rejected.append((index, \"bad price\"))\n        continue\n    kept.append({\"date\": date_text, \"email\": email_text.lower(), \"price\": float(price_text)})\nprint(\"kept:\", kept)\nprint(\"rejected:\", rejected)\nprint(\"counts:\", len(kept), len(rejected))",
      "tip": "Check field shapes with fullmatch, and check ranges with code. Store a short reason when a row fails so the final report can explain every dropped row.",
      "output": "kept: [{'date': '2026-03-04', 'email': 'ada@example.com', 'price': 12.5}, {'date': '2026-03-07', 'email': 'dan@example.net', 'price': 6.25}]\nrejected: [(2, 'bad date'), (3, 'bad email'), (4, 'bad price')]\ncounts: 2 3\n"
    },
    "task": "Define {{fn:valid_date}} with {{fn:re.fullmatch}} on {{s:\"(\\d{4})-(\\d{2})-(\\d{2})\"}} and month {{n:1}} to {{n:12}}, day {{n:1}} to {{n:31}}; define {{fn:valid_email}} with fullmatch on {{s:\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"}}; and define {{fn:valid_price}} with fullmatch on {{s:\"\\d+\\.\\d{2}\"}}. Set {{v:poem}} to {{s:\"2025-06-01, mia@example.com, 14.00\"}}, {{s:\"2025-15-02, leo@example.com, 6.00\"}}, {{s:\"2025-06-03, bad-email, 9.00\"}}, and {{s:\"2025-06-04, ivy@example.org, 5.5\"}}. Split each row on commas and strip the parts; check field count and then date, email, and price in that order. Keep a dict with date, lower email, and float price, or reject the tuple of row index and reason {{s:\"wrong field count\"}}, {{s:\"bad date\"}}, {{s:\"bad email\"}}, or {{s:\"bad price\"}}. Print the kept list, rejected list, and both counts. Show this output: {{out:kept: [{'date': '2025-06-01', 'email': 'mia@example.com', 'price': 14.0}]\\nrejected: [(2, 'bad date'), (3, 'bad email'), (4, 'bad price')]\\ncounts: 1 3}}.",
    "expected": "kept: [{'date': '2025-06-01', 'email': 'mia@example.com', 'price': 14.0}]\nrejected: [(2, 'bad date'), (3, 'bad email'), (4, 'bad price')]\ncounts: 1 3",
    "hint": "Give each failed check its own reason and use continue so the rest of that row is skipped. Lower case the email only after the row passes.",
    "require": {
      "re": /^(?=[\s\S]*def valid_date\s*\(value\))(?=[\s\S]*def valid_email\s*\(value\))(?=[\s\S]*def valid_price\s*\(value\))(?=[\s\S]*re\.fullmatch\s*\(r?["']\(\\d\{4\}\)-)(?=[\s\S]*poem\s*=\s*\[[\s\S]*2025-06-04, ivy@example\.org, 5\.5)(?=[\s\S]*wrong field count)(?=[\s\S]*bad date)(?=[\s\S]*bad email)(?=[\s\S]*bad price)(?=[\s\S]*continue)/,
      "message": "Define the three fullmatch validators, process the fixed poem with ordered checks and reasons, keep good dicts, and print kept, rejected and counts."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "csv cleanup with regex",
    "ref": {
      "title": "csv cleanup with regex",
      "text": "reader for the row and field structure, and use regex for the shape of each field. That split keeps quoted commas safe while patterns check emails, dates and prices.",
      "code": "import re\nimport csv, io\nrows = list(csv.reader(io.StringIO(csv_text)))\nemail_ok = bool(re.fullmatch(r\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\", email))\nprice_ok = bool(re.fullmatch(r\"\\d+\\.\\d{2}\", price))",
      "line": "Reader for the row and field structure, and use regex for the shape of each field"
    },
    "lesson": {
      "lead": "Use csv.reader for the row and field structure, and use regex for the shape of each field. That split keeps quoted commas safe while patterns check emails, dates and prices.",
      "steps": [
        "Store a fixed csv string with a header and five data rows.",
        "Read rows with csv.reader from StringIO and strip each field.",
        "Check order id, email, date and price shapes, then print kept rows, rejected rows and total spend."
      ],
      "code": "import re\nimport csv\nimport io\ncsv_text = \"\"\"order_id,email,order_date,price\na-101, Ada@Example.com ,2026-03-04,12.50\na-102,ben@example.com,2026-03-05,8.00\na-103,oops,2026-04-01,5.00\na-104,cy@example.org,2026-04-02,7.5\na-105,dan@example.net,2026-04-03,6.25\n\"\"\"\n\ndef valid_date(next_passage):\n    match = re.fullmatch(r\"(\\d{4})-(\\d{2})-(\\d{2})\", next_passage)\n    if match is None:\n        return False\n    year, month, day = map(int, match.groups())\n    return 1 <= month <= 12 and 1 <= day <= 31\n\nrows = list(csv.reader(io.StringIO(csv_text)))\nheader = rows[0]\nkept = []\nrejected = []\nfor index, row in enumerate(rows[1:], 1):\n    if len(row) != len(header):\n        rejected.append((index, \"wrong field count\"))\n        continue\n    order_id, email_text, date_text, price_text = [part.strip() for part in row]\n    if not re.fullmatch(r\"a-\\d{3}\", order_id):\n        rejected.append((index, \"bad id\"))\n        continue\n    if not re.fullmatch(r\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\", email_text):\n        rejected.append((index, \"bad email\"))\n        continue\n    if not valid_date(date_text):\n        rejected.append((index, \"bad date\"))\n        continue\n    if not re.fullmatch(r\"\\d+\\.\\d{2}\", price_text):\n        rejected.append((index, \"bad price\"))\n        continue\n    kept.append({\"order_id\": order_id, \"email\": email_text.lower(), \"order_date\": date_text, \"price\": float(price_text)})\ntotal = round(sum(row[\"price\"] for row in kept), 2)\nprint(\"kept:\", kept)\nprint(\"rejected:\", rejected)\nprint(\"counts:\", len(kept), len(rejected))\nprint(\"total:\", total)",
      "tip": "Let csv.reader handle commas and quotes. Use re.fullmatch on each cleaned field, then convert the price only after it passes the shape check.",
      "output": "kept: [{'order_id': 'a-101', 'email': 'ada@example.com', 'order_date': '2026-03-04', 'price': 12.5}, {'order_id': 'a-102', 'email': 'ben@example.com', 'order_date': '2026-03-05', 'price': 8.0}, {'order_id': 'a-105', 'email': 'dan@example.net', 'order_date': '2026-04-03', 'price': 6.25}]\nrejected: [(3, 'bad email'), (4, 'bad price')]\ncounts: 3 2\ntotal: 26.75\n"
    },
    "task": "Set {{v:csv_text}} with header {{s:\"order_id,email,order_date,price\"}} and rows {{s:\"c-301, Mia@Example.com ,2025-07-01,15.00\"}}; {{s:\"c-302,leo@example.com,2025-07-02,bad\"}}; {{s:\"c-303,ivy@example.org,2025-07-03,3.5\"}}; {{s:\"c-304,bad-email,2025-07-04,6.00\"}}; {{s:\"c-305,max@example.net,2025-07-05,4.25\"}}. Read with {{fn:csv.reader}} and {{fn:io.StringIO}}, use the header length, strip fields, and check field count, order id with {{s:\"c-\\d{3}\"}}, email with the loose email pattern, date with fullmatch and range check, and price with {{s:\"\\d+\\.\\d{2}\"}} in that order. Keep a dict per good row with order_id, lower email, order_date, and float price; reject the tuple of row index and reason {{s:\"wrong field count\"}}, {{s:\"bad id\"}}, {{s:\"bad email\"}}, {{s:\"bad date\"}}, or {{s:\"bad price\"}}. Print the kept list, rejected list, both counts, and the rounded price total. Show this output: {{out:kept: [{'order_id': 'c-301', 'email': 'mia@example.com', 'order_date': '2025-07-01', 'price': 15.0}, {'order_id': 'c-305', 'email': 'max@example.net', 'order_date': '2025-07-05', 'price': 4.25}]\\nrejected: [(2, 'bad price'), (3, 'bad price'), (4, 'bad email')]\\ncounts: 2 3\\ntotal: 19.25}}.",
    "expected": "kept: [{'order_id': 'c-301', 'email': 'mia@example.com', 'order_date': '2025-07-01', 'price': 15.0}, {'order_id': 'c-305', 'email': 'max@example.net', 'order_date': '2025-07-05', 'price': 4.25}]\nrejected: [(2, 'bad price'), (3, 'bad price'), (4, 'bad email')]\ncounts: 2 3\ntotal: 19.25",
    "hint": "The csv module keeps the field boundaries right. The regex checks then test one field at a time, which is easier to debug than one large pattern for the whole file.",
    "require": {
      "re": /^(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*csv\.reader\s*\(io\.StringIO\s*\(csv_text\)\))(?=[\s\S]*c-301, Mia@Example\.com)(?=[\s\S]*re\.fullmatch\s*\(r?["']c-\\d\{3\}["'])(?=[\s\S]*valid_date\s*\()(?=[\s\S]*bad price)(?=[\s\S]*round\s*\(sum\s*\()/,
      "message": "Read the fixed csv text with csv.reader, validate fields with regex and date ranges, reject with reasons, then print kept, rejected, counts and total."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "compiled patterns",
    "ref": {
      "title": "compiled patterns",
      "text": "compile builds a pattern object once. Use that object in search, fullmatch, findall or sub many times, especially inside a loop.",
      "code": "import re\ndate_re = re.compile(r\"\\d{4}-\\d{2}-\\d{2}\")\nprint(date_re.pattern)\nprint(date_re.findall(\"due 2026-03-04 and 2026-03-05\"))",
      "line": "Compile builds a pattern object once"
    },
    "lesson": {
      "lead": "re.compile builds a pattern object once. Use that object in search, fullmatch, findall or sub many times, especially inside a loop. You still get the same answers, without rebuilding the pattern on every row.",
      "steps": [
        "Compile a price pattern and a code pattern once.",
        "Use the price pattern with findall on a fixed line.",
        "Use the code pattern with fullmatch and findall, then print the compiled pattern text and results."
      ],
      "code": "import re\nprice_re = re.compile(r\"\\$\\d+\\.\\d{2}\")\ncode_re = re.compile(r\"[a-z]{2}\\d{3}\")\ntext = \"total $12.50, code ab123, $8.00\"\nprint(\"price pattern:\", price_re.pattern)\nprint(\"prices:\", price_re.findall(text))\nprint(\"code ok:\", bool(code_re.fullmatch(\"ab123\")))\nprint(\"code short:\", bool(code_re.fullmatch(\"ab12\")))\nprint(\"codes:\", code_re.findall(\"ab123 cd456\"))",
      "tip": "Compiling does not change what the pattern means. It gives you one reusable rule object, which is cleaner when many fixed rows need the same check.",
      "output": "price pattern: \\$\\d+\\.\\d{2}\nprices: ['$12.50', '$8.00']\ncode ok: True\ncode short: False\ncodes: ['ab123', 'cd456']\n"
    },
    "task": "Set {{v:price_re}} to {{fn:re.compile}} of {{s:\"\\$\\d+\\.\\d{2}\"}} and {{v:code_re}} to {{fn:re.compile}} of {{s:\"[a-z]{2}\\d{3}\"}}. Use {{v:lyric}} {{s:\"total $5.50, code xy789, $9.00\"}}. Print the price pattern, the prices from {{fn:price_re.findall}}, whether {{s:\"xy789\"}} is a full match, whether {{s:\"xy78\"}} is a full match, and the codes in {{s:\"xy789 zw456\"}}. Show this output: {{out:price pattern: \\$\\d+\\.\\d{2}\\nprices: ['$5.50', '$9.00']\\ncode ok: true\\ncode short: false\\ncodes: ['xy789', 'zw456']}}.",
    "expected": "price pattern: \\$\\d+\\.\\d{2}\nprices: ['$5.50', '$9.00']\ncode ok: true\ncode short: false\ncodes: ['xy789', 'zw456']",
    "hint": "Put re.compile outside a loop. Calling re.compile inside a loop repeats the same work for every row, which wastes time on large inputs.",
    "require": {
      "re": /^(?=[\s\S]*price_re\s*=\s*re\.compile\s*\(r?["']\\\$\\d\+\\\.\\d\{2\}["']\))(?=[\s\S]*code_re\s*=\s*re\.compile\s*\(r?["']\[a-z\]\{2\}\\d\{3\}["']\))(?=[\s\S]*price_re\.pattern)(?=[\s\S]*price_re\.findall\s*\(lyric\))(?=[\s\S]*code_re\.fullmatch\s*\(["']xy789["']\))(?=[\s\S]*code_re\.fullmatch\s*\(["']xy78["']\))(?=[\s\S]*code_re\.findall\s*\(["']xy789 zw456["']\))/,
      "message": "Compile both patterns once, then print the compiled price pattern, price matches, fullmatch checks and code matches."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "ignore case flag",
    "ref": {
      "title": "ignore case flag",
      "text": "The IGNORECASE flag lets a pattern match either case. compile.",
      "code": "import re\npattern = r\"tag:\\s*(\\w+)\"\ntext = \"Tag: Python, tag: Mixed, TAG: data\"\nprint(re.findall(pattern, text, re.IGNORECASE))",
      "line": "The IGNORECASE flag lets a pattern match either case"
    },
    "lesson": {
      "lead": "The IGNORECASE flag lets a pattern match either case. Pass it to re.search, re.findall, re.fullmatch or re.compile. The matched text keeps its original case, so normalize it yourself when you compare values.",
      "steps": [
        "Store a fixed status line with mixed case values.",
        "Search with the status pattern without the flag and then with re.IGNORECASE.",
        "Lower case the matches and print both lists and the count."
      ],
      "code": "import re\npattern = r\"status:\\s*(ok|warn)\"\ntext = \"status: OK, status: warn, status: ok\"\nplain = re.findall(pattern, text)\nflexible = re.findall(pattern, text, re.IGNORECASE)\nclean = [next_verse.lower() for next_verse in flexible]\nprint(\"plain:\", plain)\nprint(\"ignore case:\", flexible)\nprint(\"clean:\", clean)\nprint(\"count:\", len(clean))",
      "tip": "Without the flag, the pattern sees capital letters as different characters. With re.IGNORECASE, tag and Tag both match, but the captured text still shows the original case.",
      "output": "plain: ['warn', 'ok']\nignore case: ['OK', 'warn', 'ok']\nclean: ['ok', 'warn', 'ok']\ncount: 3\n"
    },
    "task": "Set {{v:pattern}} to {{s:\"state:\\s*(ready|hold)\"}} and {{v:script}} to {{s:\"state: READY, state: hold, state: ready\"}}. Find {{v:plain}} with {{fn:re.findall}}, find {{v:flexible}} with the same pattern using {{v:re.IGNORECASE}}, and build {{v:clean}} by lower casing each flexible match. Print the plain matches, the flexible matches, the clean list, and the clean count. Show this output: {{out:plain: ['hold', 'ready']\\nignore case: ['ready', 'hold', 'ready']\\nclean: ['ready', 'hold', 'ready']\\ncount: 3}}.",
    "expected": "plain: ['hold', 'ready']\nignore case: ['ready', 'hold', 'ready']\nclean: ['ready', 'hold', 'ready']\ncount: 3",
    "hint": "The flag belongs in the re call or in re.compile, not inside the pattern string. Lower case captured values before counting or grouping them.",
    "require": {
      "re": /^(?=[\s\S]*pattern\s*=\s*r?["']state:\\s\*\(ready\|hold\)["'])(?=[\s\S]*re\.findall\s*\(pattern,\s*script\))(?=[\s\S]*re\.findall\s*\(pattern,\s*script,\s*re\.IGNORECASE\))(?=[\s\S]*\.lower\s*\(\))/,
      "message": "Compare a case-sensitive search and an IGNORECASE search on the fixed states, lower case the flexible matches, and print all lists and count."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "compiled cleanup report",
    "intro": "A compiled set of field patterns makes a row cleaner fast and easy to read. Read fixed csv text with csv.reader, validate each field, reject bad rows with a reason, drop older duplicates, and report totals by status.",
    "task": "Set {{v:csv_text}} with header {{s:\"id,email,order_date,spend,status\"}} and rows {{s:\"2001, Mia@Example.com ,2025-08-01,15.00,Paid\"}}; {{s:\"2002,leo@example.com,2025-08-02,7.50,paid\"}}; {{s:\"2003,oops,2025-08-03,5.00,paid\"}}; {{s:\"2004,ivy@example.org,2025-08-04,4.5,Paid\"}}; {{s:\"2005,max@example.net,bad-date,6.25,paid\"}}; {{s:\"2006,nina@example.com,2025-08-06,8.00,Hold\"}}; {{s:\"2002,Leo@Example.Com,2025-08-07,9.50,paid\"}}; {{s:\"2007,ora@example.org,2025-08-08,3.75,Due\"}}. Compile id {{s:\"\\d{4}\"}}, email {{s:\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"}} with {{v:re.IGNORECASE}}, date {{s:\"(\\d{4})-(\\d{2})-(\\d{2})\"}}, spend {{s:\"\\d+\\.\\d{2}\"}}, and status {{s:\"(paid|due)\"}} with {{v:re.IGNORECASE}}. Read with {{fn:csv.reader}} and {{fn:io.StringIO}}, check field count, then id, email, date shape and range, spend, and status fullmatches in that order. Store good rows with integer id, lower email, date text, float spend, and lower status. Dedupe by id, keep the latest date and add {{s:\"duplicate older\"}} for each dropped duplicate. Print kept count and skipped count, sorted reason counts, a {{s:\"row:\"}} line for each kept row, sorted status totals as a list with count and spend sum per status, and {{s:\"what you built: a compiled cleanup report that reads fixed csv text, checks each field with patterns, keeps good rows and lists rejected reasons.\"}}. Show this output: {{out:kept: 3 skipped: 5\\nreasons: [('bad date', 1), ('bad email', 1), ('bad spend', 1), ('bad status', 1), ('duplicate older', 1)]\\nrow: {'id': 2001, 'email': 'mia@example.com', 'date': '2025-08-01', 'spend': 15.0, 'status': 'paid'}\\nrow: {'id': 2002, 'email': 'leo@example.com', 'date': '2025-08-07', 'spend': 9.5, 'status': 'paid'}\\nrow: {'id': 2007, 'email': 'ora@example.org', 'date': '2025-08-08', 'spend': 3.75, 'status': 'due'}\\ntotals: [('due', [1, 3.75]), ('paid', [2, 24.5])]\\nwhat you built: a compiled cleanup report that reads fixed csv text, checks each field with patterns, keeps good rows and lists rejected reasons.}}.",
    "expected": "kept: 3 skipped: 5\nreasons: [('bad date', 1), ('bad email', 1), ('bad spend', 1), ('bad status', 1), ('duplicate older', 1)]\nrow: {'id': 2001, 'email': 'mia@example.com', 'date': '2025-08-01', 'spend': 15.0, 'status': 'paid'}\nrow: {'id': 2002, 'email': 'leo@example.com', 'date': '2025-08-07', 'spend': 9.5, 'status': 'paid'}\nrow: {'id': 2007, 'email': 'ora@example.org', 'date': '2025-08-08', 'spend': 3.75, 'status': 'due'}\ntotals: [('due', [1, 3.75]), ('paid', [2, 24.5])]\nwhat you built: a compiled cleanup report that reads fixed csv text, checks each field with patterns, keeps good rows and lists rejected reasons.",
    "require": {
      "re": /^(?=[\s\S]*from collections import Counter)(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*id_re\s*=\s*re\.compile)(?=[\s\S]*email_re\s*=\s*re\.compile[\s\S]*re\.IGNORECASE)(?=[\s\S]*date_re\s*=\s*re\.compile)(?=[\s\S]*spend_re\s*=\s*re\.compile)(?=[\s\S]*status_re\s*=\s*re\.compile[\s\S]*re\.IGNORECASE)(?=[\s\S]*csv\.reader\s*\(io\.StringIO\s*\(csv_text\)\))(?=[\s\S]*duplicate older)(?=[\s\S]*Counter\s*\(reasons\))(?=[\s\S]*what you built: a compiled cleanup report)/,
      "message": "Compile the field patterns, read the fixed csv rows, validate in order, dedupe by id keeping the latest date, count skip reasons and status totals, and print the report."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "multiline flag",
    "ref": {
      "title": "multiline flag",
      "text": "By default the start and end anchors look at the whole text. The MULTILINE flag makes them match the start and end of every line.",
      "code": "import re\ntext = \"start one\\nstart two\\nstop\"\nprint(re.findall(r\"^start.*$\", text))\nprint(re.findall(r\"^start.*$\", text, re.MULTILINE))",
      "line": "By default the start and end anchors look at the whole text"
    },
    "lesson": {
      "lead": "By default the start and end anchors look at the whole text. The MULTILINE flag makes them match the start and end of every line. It is useful for line-based notes, logs and fixed lists.",
      "steps": [
        "Store a fixed multiline text with two note lines and one skip line.",
        "Search for lines that start with note without the flag and then with re.MULTILINE.",
        "Print both lists and the count with the flag."
      ],
      "code": "import re\ntext = \"note one\\nskip\\nnote two\"\nplain = re.findall(r\"^note.*$\", text)\nmulti = re.findall(r\"^note.*$\", text, re.MULTILINE)\nprint(\"plain:\", plain)\nprint(\"multiline:\", multi)\nprint(\"count:\", len(multi))",
      "tip": "MULTILINE changes only the anchors. It does not make the dot cross newlines; that is a different flag, and you often do not need it.",
      "output": "plain: []\nmultiline: ['note one', 'note two']\ncount: 2\n"
    },
    "task": "Set {{v:notice}} to {{s:\"todo one\\nskip\\ntodo two\"}}. Find {{v:plain}} with {{fn:re.findall}} using pattern {{s:\"^todo.*$\"}}, then find {{v:multi}} with the same pattern and {{v:re.MULTILINE}}. Print the plain matches, the multiline matches, and the multiline count. Show this output: {{out:plain: []\\nmultiline: ['todo one', 'todo two']\\ncount: 2}}.",
    "expected": "plain: []\nmultiline: ['todo one', 'todo two']\ncount: 2",
    "hint": "Without MULTILINE the start anchor has only one place to match: the start of the whole string. With it, every line start is a candidate.",
    "require": {
      "re": /^(?=[\s\S]*notice\s*=\s*["']todo one\\nskip\\ntodo two["'])(?=[\s\S]*re\.findall\s*\(r?["']\^todo\.\*\$["'],\s*notice\))(?=[\s\S]*re\.findall\s*\(r?["']\^todo\.\*\$["'],\s*notice,\s*re\.MULTILINE\))/,
      "message": "Compare the caret pattern with and without re.MULTILINE on the fixed multiline notice, then print both lists and the count."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "plain string methods",
    "ref": {
      "title": "plain string methods",
      "text": "When the job is a simple check or change, plain string methods are easier to read than a pattern. Use endswith, startswith, in, strip, lower and replace for exact text work.",
      "code": "import re\nname = \"report_2026.csv\"\nprint(name.endswith(\".csv\"))\nprint(name.startswith(\"report_\"))\nprint(name.split(\"_\"))",
      "line": "When the job is a simple check or change, plain string methods are easier to read than a pattern"
    },
    "lesson": {
      "lead": "When the job is a simple check or change, plain string methods are easier to read than a pattern. Use endswith, startswith, in, strip, lower and replace for exact text work.",
      "steps": [
        "Store a fixed file name.",
        "Check its start and end with string methods.",
        "Split it on underscores, count them, replace the extension, and print the results."
      ],
      "code": "import re\nname = \"notes_2026_03.txt\"\nprint(\"ends txt:\", name.endswith(\".txt\"))\nprint(\"starts notes:\", name.startswith(\"notes\"))\nprint(\"underscores:\", name.count(\"_\"))\nprint(\"parts:\", name.split(\"_\"))\nprint(\"renamed:\", name.replace(\".txt\", \".md\"))",
      "tip": "Use regex when the shape varies or when you need to find a pattern inside mixed text. For a fixed check, a string method is shorter and clearer.",
      "output": "ends txt: True\nstarts notes: True\nunderscores: 2\nparts: ['notes', '2026', '03.txt']\nrenamed: notes_2026_03.md\n"
    },
    "task": "Set {{v:name}} to {{s:\"report_2025_10.csv\"}}. Print whether it ends with csv, whether it starts with report, the underscore count, the parts from splitting on underscore, and the name with csv replaced by txt. Show this output: {{out:ends csv: true\\nstarts report: true\\nunderscores: 2\\nparts: ['report', '2025', '10.csv']\\nrenamed: report_2025_10.txt}}.",
    "expected": "ends csv: true\nstarts report: true\nunderscores: 2\nparts: ['report', '2025', '10.csv']\nrenamed: report_2025_10.txt",
    "hint": "A fixed prefix or suffix is a plain string check. Reserve regex for shapes such as three digits, a date or an optional separator.",
    "require": {
      "re": /^(?=[\s\S]*name\s*=\s*["']report_2025_10\.csv["'])(?=[\s\S]*\.endswith\s*\(["']\.csv["']\))(?=[\s\S]*\.startswith\s*\(["']report["']\))(?=[\s\S]*\.count\s*\(["']_["']\))(?=[\s\S]*\.split\s*\(["']_["']\))(?=[\s\S]*\.replace\s*\(["']\.csv["'],\s*["']\.txt["']\))/,
      "message": "Use endswith, startswith, count, split and replace on the fixed file name, then print all five results."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "use csv or json",
    "ref": {
      "title": "use csv or json",
      "text": "Structured text already has a parser. DictReader for csv.",
      "code": "import re\nimport csv, io, json\nrecord = json.loads('{\"name\": \"ada\", \"score\": 91}')\nprint(record[\"name\"], record[\"score\"])",
      "line": "Structured text already has a parser"
    },
    "lesson": {
      "lead": "Structured text already has a parser. Use json.loads for json and csv.reader or csv.DictReader for csv. Those tools handle quotes, commas, nesting and missing keys better than a pattern.",
      "steps": [
        "Parse a fixed json object with json.loads and read its fields.",
        "Read fixed csv text with csv.DictReader from StringIO.",
        "Print the json values, the csv rows and the total quantity."
      ],
      "code": "import re\nimport csv\nimport io\nimport json\njson_text = '{\"id\": 7, \"tags\": [\"coral\", \"azure\"]}'\nrecord = json.loads(json_text)\nprint(\"id:\", record[\"id\"], \"tags:\", record[\"tags\"], \"tag count:\", len(record[\"tags\"]))\ncsv_text = \"item,qty\\ntea,2\\nmug,3\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nprint(\"rows:\", rows)\nprint(\"total qty:\", sum(int(next_memo[\"qty\"]) for next_memo in rows))",
      "tip": "Use a parser first for real json or csv. Then use regex only on the individual field values that still need cleanup or checking, such as a date or tag.",
      "output": "id: 7 tags: ['coral', 'azure'] tag count: 2\nrows: [{'item': 'tea', 'qty': '2'}, {'item': 'mug', 'qty': '3'}]\ntotal qty: 5\n"
    },
    "task": "Set {{v:json_text}} to {{s:'{\"id\": 9, \"tags\": [\"green\", \"gold\"]}'}} and parse {{v:record}} with {{fn:json.loads}}. Set {{v:csv_text}} to {{s:\"item,qty\\npen,4\\nink,5\"}} and build {{v:note}} with {{fn:csv.DictReader}} and {{fn:io.StringIO}}. Print the id, tags, tag count, note, and total qty. Show this output: {{out:id: 9 tags: ['green', 'gold'] tag count: 2\\nrows: [{'item': 'pen', 'qty': '4'}, {'item': 'ink', 'qty': '5'}]\\ntotal qty: 9}}.",
    "expected": "id: 9 tags: ['green', 'gold'] tag count: 2\nrows: [{'item': 'pen', 'qty': '4'}, {'item': 'ink', 'qty': '5'}]\ntotal qty: 9",
    "hint": "Use the json parser for nested braces and the csv reader for table note. Apply small pattern checks only to field values that need them.",
    "require": {
      "re": /^(?=[\s\S]*import json)(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*json\.loads\s*\(json_text\))(?=[\s\S]*csv\.DictReader\s*\(io\.StringIO\s*\(csv_text\)\))(?=[\s\S]*sum\s*\(int\s*\(row\[["']qty["']\]\))/,
      "message": "Parse the fixed json text with json.loads and the fixed csv text with csv.DictReader, then print fields, note and total quantity."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "regex report exit",
    "intro": "Put the unit together on one messy fixed csv table. Use csv.reader for rows, compiled patterns for fields, range checks for dates, tag extraction for counts, and a clear report of kept rows, rejected reasons and the final total.",
    "task": "Set {{v:raw_text}} to this fixed csv text with header {{s:\"order_id,email,order_date,price,tags,status,note\"}} and rows: {{s:'B-201, Mia@Example.com ,2025-09-01,$13.50,#FreshData #deal,Paid,\"ok, then paid\"'}}; {{s:\"B-202,leo@example.com,2025-15-02,$9.00,#data,paid,bad month\"}}; {{s:\"B-203,ivy@example.org,2025-09-03,$6.25,#deal,Paid,ok\"}}; {{s:\"B-204,bad-email,2025-09-04,$8.00,#data,Due,bad email\"}}; {{s:\"B-205,max@example.net,2025-09-05,$7.5,#data,paid,bad price\"}}; {{s:\"B-206,nina@example.com,2025-09-06,$10.00,#NewTag #data,Hold,bad status\"}}; {{s:\"B-207,ora@example.org,2025-09-07,$4.50,#data #deal,paid,ok\"}}. Compile these patterns: id {{s:\"[a-z]-\\d{3}\"}} with {{v:re.IGNORECASE}}; email {{s:\"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\"}}; date {{s:\"(\\d{4})-(\\d{2})-(\\d{2})\"}}; price {{s:\"\\$(?P<amount>\\d+\\.\\d{2})\"}}; status {{s:\"(paid|due)\"}} with {{v:re.IGNORECASE}}; and tag {{s:\"#[A-Za-z]\\w*\"}}. Read rows with {{fn:csv.reader}} and {{fn:io.StringIO}} and set {{v:header}} to the first row. For each data row check field count, then id, email, date shape and month {{n:1}} to {{n:12}} and day {{n:1}} to {{n:31}}, price, and status fullmatches in that order. Clean the note with {{fn:re.sub}} to collapse whitespace and strip it. Extract tags, lower case them, and sort them. Keep dicts with order_id, lower email, order_date, float price, lower status, tags, and note; reject the tuple of row index and reason {{s:\"wrong field count\"}}, {{s:\"bad id\"}}, {{s:\"bad email\"}}, {{s:\"bad date\"}}, {{s:\"bad price\"}}, or {{s:\"bad status\"}}. Print the kept count and rejected count, sorted reason counts, the kept rows list, sorted tag counts, total spend formatted with a dollar sign and two decimals, and {{s:\"what you built: a text cleanup report that reads fixed csv text, checks fields with compiled patterns, extracts tags, counts kept and rejected rows, and prints the final total.\"}}. Show this output: {{out:kept: 3 rejected: 4\\nreasons: [('bad date', 1), ('bad email', 1), ('bad price', 1), ('bad status', 1)]\\nkept rows: [{'order_id': 'b-201', 'email': 'mia@example.com', 'order_date': '2025-09-01', 'price': 13.5, 'status': 'paid', 'tags': ['#deal', '#freshdata'], 'note': 'ok, then paid'}, {'order_id': 'b-203', 'email': 'ivy@example.org', 'order_date': '2025-09-03', 'price': 6.25, 'status': 'paid', 'tags': ['#deal'], 'note': 'ok'}, {'order_id': 'b-207', 'email': 'ora@example.org', 'order_date': '2025-09-07', 'price': 4.5, 'status': 'paid', 'tags': ['#data', '#deal'], 'note': 'ok'}]\\ntag counts: [('#data', 1), ('#deal', 3), ('#freshdata', 1)]\\ntotal spend: $24.25\\nwhat you built: a text cleanup report that reads fixed csv text, checks fields with compiled patterns, extracts tags, counts kept and rejected rows, and prints the final total.}}.",
    "expected": "kept: 3 rejected: 4\nreasons: [('bad date', 1), ('bad email', 1), ('bad price', 1), ('bad status', 1)]\nkept rows: [{'order_id': 'b-201', 'email': 'mia@example.com', 'order_date': '2025-09-01', 'price': 13.5, 'status': 'paid', 'tags': ['#deal', '#freshdata'], 'note': 'ok, then paid'}, {'order_id': 'b-203', 'email': 'ivy@example.org', 'order_date': '2025-09-03', 'price': 6.25, 'status': 'paid', 'tags': ['#deal'], 'note': 'ok'}, {'order_id': 'b-207', 'email': 'ora@example.org', 'order_date': '2025-09-07', 'price': 4.5, 'status': 'paid', 'tags': ['#data', '#deal'], 'note': 'ok'}]\ntag counts: [('#data', 1), ('#deal', 3), ('#freshdata', 1)]\ntotal spend: $24.25\nwhat you built: a text cleanup report that reads fixed csv text, checks fields with compiled patterns, extracts tags, counts kept and rejected rows, and prints the final total.",
    "require": {
      "re": /^(?=[\s\S]*from collections import Counter)(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*id_re\s*=\s*re\.compile[\s\S]*re\.IGNORECASE)(?=[\s\S]*email_re\s*=\s*re\.compile)(?=[\s\S]*date_re\s*=\s*re\.compile)(?=[\s\S]*price_re\s*=\s*re\.compile)(?=[\s\S]*status_re\s*=\s*re\.compile[\s\S]*re\.IGNORECASE)(?=[\s\S]*tag_re\s*=\s*re\.compile)(?=[\s\S]*csv\.reader\s*\(io\.StringIO\s*\(raw_text\)\))(?=[\s\S]*bad status)(?=[\s\S]*re\.sub\s*\(r?["']\\s\+["'])(?=[\s\S]*tag_counts\s*=\s*Counter)(?=[\s\S]*total spend:)(?=[\s\S]*what you built: a text cleanup report)/,
      "message": "Read the fixed csv table, compile field patterns, validate rows in order with reasons, clean notes, extract and count tags, and print the full report."
    }
  }
];
