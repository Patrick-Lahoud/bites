// Text and Regex: patterns, classes, groups, split, sub, checks and Pandas text columns.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Text and Regex reference tab.

export const TEXT_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "why patterns beat if chains",
    "ref": {
      "title": "why patterns beat long if checks",
      "text": "A long if chain lists every word you hope to catch, one by one. As the list grows, the check gets longer and easier to forget a case.",
      "code": "if \"failed\" in line or \"error\" in line or \"lost\" in line:\n    print(\"problem\")\n# a pattern can say the same thing in one short rule",
      "line": "A long if chain lists every word you hope to catch, one by one"
    },
    "lesson": {
      "lead": "You have a list of short messages. To flag the bad ones, you could write a long if chain with or for every word. It works, but the chain grows with every new case. A pattern lets you describe the shape once.",
      "steps": [
        "Start with four short messages.",
        "Check each message with an if chain that uses or.",
        "Count how many messages the chain catches. Next lesson will write the rule as a pattern."
      ],
      "code": "messages = [\"order ok\", \"payment failed\", \"parcel lost\", \"all good\"]\nfound = []\nfor column in messages:\n    if \"failed\" in column or \"lost\" in column or \"error\" in column:\n        found.append(column)\nprint(\"messages:\", len(messages))\nprint(\"if checks:\", 3)\nprint(\"caught:\", found)",
      "tip": "The if chain has one condition for each word. Every new word means another or. A pattern can cover many shapes in one short rule.",
      "output": "messages: 4\nif checks: 3\ncaught: ['payment failed', 'parcel lost']"
    },
    "task": "Loop over {{v:messages}} containing {{s:\"order ok\"}}, {{s:\"payment failed\"}}, {{s:\"parcel lost\"}} and {{s:\"address error\"}}. Add a message to {{v:found}} when it contains {{s:\"failed\"}}, {{s:\"lost\"}} or {{s:\"error\"}} using one {{fn:if}} check with or. Print the message count, the number {{n:3}} of words checked, and the caught list: {{out:messages: 4 if checks: 3 caught: ['payment failed', 'parcel lost', 'address error']}}",
    "expected": "messages: 4 if checks: 3 caught: ['payment failed', 'parcel lost', 'address error']",
    "hint": "Loop over the four messages, append each line that matches one of the three words, and print the count and the found list.",
    "require": {
      "re": /if\s+.*or\s+.*or/,
      "message": "Use one if statement with or checks inside the loop."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "import re and search",
    "ref": {
      "title": "import re and search one string",
      "text": "import re loads Python's regular expression module. search(pattern, text) looks through text for the first place the pattern matches.",
      "code": "import re\nstory = re.search(\"failed\", \"order 4821 failed\")\nprint(story)\nprint(story.group())",
      "line": "Import re loads Python's regular expression module"
    },
    "lesson": {
      "lead": "A regular expression, or pattern, is a short rule for text. Import the re module, then use re.search to find the first match in one string.",
      "steps": [
        "Import re.",
        "Call re.search with a pattern and a string.",
        "Print the match object and the text it matched with .group()."
      ],
      "code": "import re\ntext = \"order 4821 failed\"\nessay = re.search(\"failed\", text)\nprint(\"match:\", essay)\nprint(\"matched text:\", essay.group())",
      "tip": "re.search stops at the first match. The match object holds details about where the match was and what it matched.",
      "output": "match: <re.Match object; span=(11, 17), match='failed'>\nmatched text: failed"
    },
    "task": "Set {{v:sentence}} to {{s:\"order 99 shipped\"}}. Import {{v:re}} and find {{s:\"order\"}} with {{fn:re.search}}, storing the match in {{v:phrase}}. Print the match object and its matched sentence: {{out:match: <re.match object; span=(0, 5), match='order'>\\nmatched text: order}}",
    "expected": "match: <re.match object; span=(0, 5), match='order'>\nmatched text: order",
    "hint": "Import re, search for order, print phrase, then print phrase.group().",
    "require": {
      "re": /(?=[\s\S]*import\s+re)(?=[\s\S]*re\.search\s*\()/,
      "message": "Import re and call re.search()."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a match or None",
    "ref": {
      "title": "a match object or None",
      "text": "A match object is truthy: if m: runs when a match was found. search returns None.",
      "code": "m = re.search(\"error\", text)\nif m is None:\n    print(\"no match\")\nelse:\n    print(\"found:\", m.group())",
      "line": "A match object is truthy: if m: runs when a match was found"
    },
    "lesson": {
      "lead": "Not every string contains your pattern. When re.search finds nothing, it returns None instead of a match object. Always check for None before you call .group().",
      "steps": [
        "Search for a word that is in the text and print its match object.",
        "Search for a word that is not in the text.",
        "Check with if m is None and print a clear message."
      ],
      "code": "import re\ntext = \"order 4821 failed\"\nhit = re.search(\"failed\", text)\nmiss = re.search(\"refunded\", text)\nprint(\"hit:\", hit.group())\nprint(\"miss is None:\", miss is None)\nif miss is None:\n    print(\"no refund word found\")",
      "tip": "None means the pattern was not found. Check for None first; then you never call .group() on a missing match.",
      "output": "hit: failed\nmiss is None: True\nno refund word found"
    },
    "task": "Set {{v:passage}} to {{s:\"order 99 shipped\"}}. Search for {{s:\"refund\"}} with {{fn:re.search}} and store the result in {{v:m}}. Print whether {{v:m}} is {{v:None}}; when it is, print {{s:\"no refund found\"}} and otherwise print {{s:\"found:\"}} with {{fn:m.group}}: {{out:m is none: true\\nno refund found}}",
    "expected": "m is none: true\nno refund found",
    "hint": "Search for refund, print whether m is None, then branch to print the right message.",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*is\s+None)/,
      "message": "Search with re.search() and check the result with is None."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "findall and the difference",
    "ref": {
      "title": "findall and search compared",
      "text": "search returns the first match as a match object, so you get details like span() and groups. findall returns a list of every non-overlapping match as strings.",
      "code": "poem = re.search(\"cat\", \"cat and dog and cat\")\nhits = re.findall(\"cat\", \"cat and dog and cat\")\nprint(poem.group(), poem.span())\nprint(hits, len(hits))",
      "line": "Search returns the first match as a match object, so you get details like span() and groups"
    },
    "lesson": {
      "lead": "re.findall returns every match in the string, not just the first. Compare the two tools on the same text: search gives one match object, findall gives a list of strings.",
      "steps": [
        "Find the first cat with re.search and print its span.",
        "Find every cat with re.findall.",
        "Compare the single match with the full list and its length."
      ],
      "code": "import re\ntext = \"cat and dog and cat and cat\"\nfable = re.search(\"cat\", text)\nhits = re.findall(\"cat\", text)\nprint(\"search:\", fable.group(), \"span:\", fable.span())\nprint(\"findall:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "search gives the first match as a match object. findall gives every match as a list of strings.",
      "output": "search: cat span: (0, 3)\nfindall: ['cat', 'cat', 'cat']\ncount: 3"
    },
    "task": "Set {{v:paragraph}} to {{s:\"pot and pan and pot\"}}. Find the first {{s:\"pot\"}} with {{fn:re.search}} and print its matched paragraph and span. Find every {{s:\"pot\"}} with {{fn:re.findall}} and print the list and count: {{out:search: pot span: (0, 3)\\nfindall: ['pot', 'pot'] count: 2}}",
    "expected": "search: pot span: (0, 3)\nfindall: ['pot', 'pot'] count: 2",
    "hint": "Find the first pot with search, print its group and span, then list every pot with findall.",
    "require": {
      "re": /(?=[\s\S]*re\.search)(?=[\s\S]*re\.findall)/,
      "message": "Use both re.search() and re.findall() on the same paragraph."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a literal pattern",
    "ref": {
      "title": "a literal pattern",
      "text": "Letters and digits in a pattern match themselves. The pattern pot matches only the letters p, o, t in a row.",
      "code": "import re\nprint(re.findall(\"pot\", \"sweetcorn and pot\"))",
      "line": "Letters and digits in a pattern match themselves"
    },
    "lesson": {
      "lead": "Start with the simplest pattern: a literal string. Each character matches exactly itself. Watch how a literal matches inside a larger word too.",
      "steps": [
        "Make a short text with two words.",
        "Use re.findall with a literal pattern.",
        "Notice it matches inside a longer word."
      ],
      "code": "import re\ntext = \"sweetcorn pot and spot\"\nhits = re.findall(\"pot\", text)\nprint(\"pattern pot:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "A literal matches those exact characters wherever they appear, even inside another word.",
      "output": "pattern pot: ['pot', 'pot', 'pot']\ncount: 3"
    },
    "task": "Set {{v:caption}} to {{s:\"pot and teapot\"}}. Find every literal {{s:\"pot\"}} with {{fn:re.findall}} and print the matches and count: {{out:matches: ['pot', 'pot'] count: 2}}",
    "expected": "matches: ['pot', 'pot'] count: 2",
    "hint": "Call re.findall with the string pot on the text, then print the list and its length.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*"pot")/,
      "message": "Use re.findall() with the literal pattern pot."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "parcel tag lookup",
    "intro": "No new words. Search and count your own parcel tags with regex.",
    "task": "Set {{v:label}} to your own text with the word {{s:\"parcel\"}} twice and a number after each one, like {{s:\"parcel 42 and parcel 7\"}}. Search for your first parcel tag with {{fn:re.search}} and print its match text after {{s:\"first:\"}}. Check that searching for a missing word gives {{v:None}} and print the true or false result after {{s:\"none:\"}}. Find every {{s:\"parcel\"}} with {{fn:re.findall}} and print the list and its count after {{s:\"all parcel:\"}}. Pick your own numbers and wording, but keep {{s:\"parcel\"}} twice.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\.group\s*\(\s*\))(?=[\s\S]*\bfindall\s*\()/,
      "message": "Use re.search with group() and re.findall on your parcel text."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the dot wildcard",
    "ref": {
      "title": "the dot matches one character",
      "text": "A dot . in a pattern matches any one character, except by default a newline.",
      "code": "import re\nprint(re.findall(\"c.t\", \"cat cot cut c9t\"))",
      "line": "A dot"
    },
    "lesson": {
      "lead": "A dot is a wildcard. It matches any single character at that spot. Put it between letters to catch every word with that shape.",
      "steps": [
        "Use a pattern with a dot between two fixed letters.",
        "Run findall on a list of three-letter strings.",
        "Count the matches."
      ],
      "code": "import re\nscript = \"cat cot cut c9t cup\"\nhits = re.findall(\"c.t\", script)\nprint(\"pattern c.t:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "The dot takes the place of exactly one character. It may be a letter, a digit or a space.",
      "output": "pattern c.t: ['cat', 'cot', 'cut', 'c9t']\ncount: 4"
    },
    "task": "Set {{v:headline}} to {{s:\"bad bed bid box\"}}. Find every match for {{s:\"b.d\"}} with {{fn:re.findall}} and print the matches and count: {{out:matches: ['bad', 'bed', 'bid'] count: 3}}",
    "expected": "matches: ['bad', 'bed', 'bid'] count: 3",
    "hint": "Put a dot between b and d, call re.findall on the words, and print the matches and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*b\.d)/,
      "message": "Use re.findall() with the pattern b.d, where the dot matches one character."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a digit class",
    "ref": {
      "title": "a digit class",
      "text": "Square brackets make a character class: a set of characters that can match at one spot. [0-9] matches any one digit from 0 to 9.",
      "code": "import re\nprint(re.findall(\"[0-9]\", \"order 48 on 2026-05-12\"))",
      "line": "Square brackets make a character class: a set of characters that can match at one spot"
    },
    "lesson": {
      "lead": "A character class matches one character from a group. Use [0-9] or the shorthand \\d to match any single digit.",
      "steps": [
        "Write [0-9] in a pattern.",
        "Run findall on a text with letters and digits.",
        "See that each match is one digit."
      ],
      "code": "import re\ntext = \"order 48 on 2026-05-12\"\ndigits = re.findall(\"[0-9]\", text)\nprint(\"digits:\", digits)\nprint(\"count:\", len(digits))",
      "tip": "A class matches one character at a time. Use + later when you want a whole run of digits.",
      "output": "digits: ['4', '8', '2', '0', '2', '6', '0', '5', '1', '2']\ncount: 10"
    },
    "task": "Set {{v:blurb}} to {{s:\"id 7A and 42B\"}}. Find every digit with {{fn:re.findall}} using {{s:\"[0-9]\"}} and print the digits and count: {{out:digits: ['7', '4', '2'] count: 3}}",
    "expected": "digits: ['7', '4', '2'] count: 3",
    "hint": "Call re.findall with the digit class [0-9] on the text, then print the digits and the count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\[0-9\])/,
      "message": "Use re.findall() with the digit class [0-9]."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a letter class",
    "ref": {
      "title": "a letter class",
      "text": "[A-Za-z] matches any one letter, uppercase or lowercase. [a-z] matches only lowercase letters and [A-Z] only uppercase.",
      "code": "import re\nprint(re.findall(\"[A-Za-z]\", \"Hi 42 ok\"))",
      "line": "[A-Za-z] matches any one letter, uppercase or lowercase"
    },
    "lesson": {
      "lead": "Letters have their own ranges. [A-Za-z] matches one letter of either case. Use it to collect letters and skip digits and symbols.",
      "steps": [
        "Write [A-Za-z] as the pattern.",
        "Find every letter in a mixed string.",
        "Print the list and its length."
      ],
      "code": "import re\nmy_caption = \"Hi 42 ok\"\nletters = re.findall(\"[A-Za-z]\", my_caption)\nprint(\"letters:\", letters)\nprint(\"count:\", len(letters))",
      "tip": "The dash inside [A-Za-z] means from A to Z, then from a to z. The class matches one of those letters at a time.",
      "output": "letters: ['H', 'i', 'o', 'k']\ncount: 4"
    },
    "task": "Set {{v:snippet}} to {{s:\"A1 b2 C3\"}}. Find every letter with {{fn:re.findall}} using {{s:\"[A-Za-z]\"}} and print the letters and count: {{out:letters: ['a', 'b', 'c'] count: 3}}",
    "expected": "letters: ['a', 'b', 'c'] count: 3",
    "hint": "Find every letter in the mixed snippet with [A-Za-z], then print the list and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\[A-Za-z\])/,
      "message": "Use re.findall() with the letter class [A-Za-z]."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a set of characters",
    "ref": {
      "title": "a set of characters",
      "text": "List the characters you want between square brackets: [aeiou] matches one vowel. A set can hold letters, digits or symbols.",
      "code": "import re\nprint(re.findall(\"[aeiou]\", \"artichoke soup\"))",
      "line": "List the characters you want between square brackets: [aeiou] matches one vowel"
    },
    "lesson": {
      "lead": "A set lets you choose specific characters. [aeiou] matches any one vowel. Try it on a short phrase.",
      "steps": [
        "Write the vowels inside square brackets.",
        "Find every vowel in the phrase.",
        "Print the list and its count."
      ],
      "code": "import re\nmy_headline = \"artichoke soup\"\nvowels = re.findall(\"[aeiou]\", my_headline)\nprint(\"vowels:\", vowels)\nprint(\"count:\", len(vowels))",
      "tip": "A set matches one character from the list. Put only the characters you want inside the brackets.",
      "output": "vowels: ['o', 'a', 'o', 'o', 'u']\ncount: 5"
    },
    "task": "Set {{v:excerpt}} to {{s:\"banana bread\"}}. Find every vowel with {{fn:re.findall}} using {{s:\"[aeiou]\"}} and print the vowels and count: {{out:vowels: ['a', 'a', 'a', 'e', 'a'] count: 5}}",
    "expected": "vowels: ['a', 'a', 'a', 'e', 'a'] count: 5",
    "hint": "Call re.findall with [aeiou] on the text, then print the vowels and the count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\[aeiou\])/,
      "message": "Use re.findall() with the vowel set [aeiou]."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a negated set",
    "ref": {
      "title": "a negated set",
      "text": "Put ^ first inside square brackets to negate the set. [^0-9] matches any one character that is not a digit.",
      "code": "import re\nprint(re.findall(\"[^0-9]\", \"a1b2c3\"))",
      "line": "Put ^ first inside square brackets to negate the set"
    },
    "lesson": {
      "lead": "Sometimes it is easier to say what you do not want. Put ^ first inside a class. [^0-9] matches any single character that is not a digit.",
      "steps": [
        "Write [^0-9].",
        "Run findall on a short code.",
        "See every non-digit character."
      ],
      "code": "import re\ncode = \"a1b2c3\"\nothers = re.findall(\"[^0-9]\", code)\nprint(\"non-digits:\", others)\nprint(\"count:\", len(others))",
      "tip": "The ^ inside the brackets flips the set: match any character not in the set. It still matches only one character at a time.",
      "output": "non-digits: ['a', 'b', 'c']\ncount: 3"
    },
    "task": "Set {{v:code}} to {{s:\"x7-y8\"}}. Find every non-digit with {{fn:re.findall}} using {{s:\"[^0-9]\"}} and print the characters and count: {{out:non-digits: ['x', '-', 'y'] count: 3}}",
    "expected": "non-digits: ['x', '-', 'y'] count: 3",
    "hint": "Run re.findall with [^0-9] on the code, then print the non-digit characters and the count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\^0-9)/,
      "message": "Use re.findall() with the negated class [^0-9]."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "code string character scan",
    "intro": "No new words. Scan your own code with five regex patterns.",
    "task": "Set {{v:code}} to your own short code of lowercase letters and digits, at least five characters long, with at least one digit and one letter. Use {{fn:re.findall}} with these patterns and store each list: {{s:\"[a-z][0-9][a-z]\"}} in {{v:around}}, {{s:\"[0-9]\"}} in {{v:digits}}, {{s:\"[a-z]\"}} in {{v:letters}}, {{s:\"[aeiou]\"}} in {{v:vowels}}, and {{s:\"[^0-9]\"}} in {{v:others}}. Pick your own code, then print each list after its label {{s:\"around:\"}}, {{s:\"digits:\"}}, {{s:\"letters:\"}}, {{s:\"vowels:\"}} and {{s:\"others:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\[a-z\]\[0-9\]\[a-z\])(?=[\s\S]*\[a-z\])(?=[\s\S]*\[0-9\])(?=[\s\S]*\[aeiou\])(?=[\s\S]*\[\^0-9\])/,
      "message": "Use re.findall with [a-z][0-9][a-z], [0-9], [a-z], [aeiou] and [^0-9]."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "your own digit runs",
    "ref": {
      "title": "one or more: +",
      "text": "Put + after a class or character to match one or more of it in a row. [0-9]+ matches a whole run of digits like 4821 as one match.",
      "code": "import re\nprint(re.findall(\"[0-9]+\", \"order 48 on 2026-05-12\"))",
      "line": "Put + after a class or character to match one or more of it in a row"
    },
    "lesson": {
      "lead": "A class alone matches one character. Add + after it to match one or more characters in a row. [0-9]+ pulls out whole numbers.",
      "steps": [
        "Write [0-9]+ as the pattern.",
        "Run findall on a text with several numbers.",
        "See whole numbers instead of single digits."
      ],
      "code": "import re\ntext = \"order 48 on 2026-05-12\"\nnumbers = re.findall(\"[0-9]+\", text)\nprint(\"numbers:\", numbers)\nprint(\"count:\", len(numbers))",
      "tip": "The plus sign means at least one copy. A run of five digits becomes one match, not five.",
      "output": "numbers: ['48', '2026', '05', '12']\ncount: 4"
    },
    "task": "Write your own short message with at least two runs of digits, for example {{s:\"box 12 holds 305 parts\"}}. Find every run of digits with {{fn:re.findall}} using a pattern for one or more digits, then print the list of numbers and the count. Use only plain letters, spaces and digits in your message.",
    "expected": "",
    "hint": "Set your own text, call re.findall with [0-9]+, then print the list and len().",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\+)/,
      "message": "Use re.findall with a pattern that has +."
    },
    "intro": "Pick your own text with number runs and find them all.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "zero or more",
    "ref": {
      "title": "zero or more: *",
      "text": "Put * after a character to match zero or more of it. In ba*, the b is required and a* means zero or more a's.",
      "code": "import re\nprint(re.findall(\"ba*\", \"b ba baa bc\"))",
      "line": "Put * after a character to match zero or more of it"
    },
    "lesson": {
      "lead": "The star * means zero or more of the thing before it. That makes the repeated part optional, so the pattern can still match without it.",
      "steps": [
        "Write a pattern with * after a letter.",
        "Run findall on words with zero, one and two of that letter.",
        "Print each match."
      ],
      "code": "import re\nmy_blurb = \"b ba baa bc\"\nhits = re.findall(\"ba*\", my_blurb)\nprint(\"pattern ba*:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "The star can match zero copies, so ba* still matches a lone b. Use + when you need at least one.",
      "output": "pattern ba*: ['b', 'ba', 'baa', 'b']\ncount: 4"
    },
    "task": "Set {{v:quotation}} to {{s:\"ab abb abbb ac\"}}. Find every match for {{s:\"ab*\"}} with {{fn:re.findall}} and print the matches and count: {{out:matches: ['ab', 'abb', 'abbb', 'a'] count: 4}}",
    "expected": "matches: ['ab', 'abb', 'abbb', 'a'] count: 4",
    "hint": "Put * after the b in ab*, call findall on the words, and print the matches and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*ab\*)/,
      "message": "Use re.findall() with the star quantifier pattern ab*."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "exactly three",
    "ref": {
      "title": "exactly three: {3}",
      "text": "Put {3} after a class or character to match exactly three of it. [0-9]{3} matches a three-digit run.",
      "code": "import re\nprint(re.findall(\"[0-9]{3}\", \"12 345 6789 901\"))",
      "line": "Put {3} after a class or character to match exactly three of it"
    },
    "lesson": {
      "lead": "Curly brackets set an exact count. [0-9]{3} means exactly three digits in a row. It finds the three-digit pieces inside a longer text.",
      "steps": [
        "Write [0-9]{3}.",
        "Run findall on a text with short and long digit runs.",
        "Print the three-digit matches."
      ],
      "code": "import re\ntext = \"12 345 6789 901\"\nhits = re.findall(\"[0-9]{3}\", text)\nprint(\"three digits:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "With {3}, the count is exact. Two digits are too few and four digits give only the first three in each run.",
      "output": "three digits: ['345', '678', '901']\ncount: 3"
    },
    "task": "Set {{v:refrain}} to {{s:\"7 123 45 6789\"}}. Find every run of exactly {{n:3}} digits with {{fn:re.findall}} using {{s:\"[0-9]{3}\"}} and print the matches and count: {{out:three digits: ['123', '678'] count: 2}}",
    "expected": "three digits: ['123', '678'] count: 2",
    "hint": "Use the pattern [0-9]{3} on the text, then print the matches and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*\{3\})/,
      "message": "Use the quantifier {3} to match exactly three digits."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "between two and four",
    "ref": {
      "title": "between two and four: {2,4}",
      "text": "{2,4} matches between two and four copies of the thing before it. Quantifiers are greedy: they take as many as they can, up to the limit.",
      "code": "import re\nprint(re.findall(\"[0-9]{2,4}\", \"7 22 333 4444\"))",
      "line": "{2,4} matches between two and four copies of the thing before it"
    },
    "lesson": {
      "lead": "Use {2,4} when the length can vary inside a range. It matches at least two and at most four characters, taking as many as it can.",
      "steps": [
        "Write [0-9]{2,4}.",
        "Run findall on runs of one to four digits.",
        "See that the one-digit run is skipped and each longer run is matched in full."
      ],
      "code": "import re\nmy_snippet = \"7 22 333 4444\"\nhits = re.findall(\"[0-9]{2,4}\", my_snippet)\nprint(\"two to four digits:\", hits)\nprint(\"count:\", len(hits))",
      "tip": "The range starts at two, so a single digit is skipped. It stops at four, so a longer run is cut at four.",
      "output": "two to four digits: ['22', '333', '4444']\ncount: 3"
    },
    "task": "Set {{v:verse}} to {{s:\"a 12 b 345 c 6789\"}}. Find runs of {{n:2}} to {{n:4}} digits with {{fn:re.findall}} using {{s:\"[0-9]{2,4}\"}} and print the matches and count: {{out:two to four digits: ['12', '345', '6789'] count: 3}}",
    "expected": "two to four digits: ['12', '345', '6789'] count: 3",
    "hint": "Run findall with [0-9]{2,4} on the text, then print the matches and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*\{2,4\})/,
      "message": "Use the quantifier {2,4} to match between two and four digits."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the start anchor",
    "ref": {
      "title": "start of string: ^",
      "text": "Put ^ at the start of a pattern to match only at the beginning of the string. ^cat finds cat at the start, not in the middle.",
      "code": "import re\nprint(re.search(\"^cat\", \"cat nap\"))",
      "line": "Put ^ at the start of a pattern to match only at the beginning of the string"
    },
    "lesson": {
      "lead": "Patterns usually match anywhere in the string. Put ^ at the front to pin the pattern to the start. That stops a match from appearing in the middle of a line.",
      "steps": [
        "Search for ^cat in a string that starts with cat.",
        "Search for ^cat in a string that has cat later.",
        "Print whether each search found a match."
      ],
      "code": "import re\nstart = re.search(\"^cat\", \"cat nap\")\nmiddle = re.search(\"^cat\", \"the cat naps\")\nprint(\"starts with cat:\", start is not None)\nprint(\"later cat:\", middle is not None)",
      "tip": "The caret ^ in a pattern means start of string. It is not a character in the text.",
      "output": "starts with cat: True\nlater cat: False"
    },
    "task": "Set {{v:first_text}} to {{s:\"order 12\"}} and {{v:second_text}} to {{s:\"my order 12\"}}. Test the pattern {{s:\"^order\"}} with {{fn:re.search}} on {{v:first_text}} and on {{v:second_text}}. Print whether each search matches: {{out:first: true\\nsecond: false}}",
    "expected": "first: true\nsecond: false",
    "hint": "Search for ^order on both strings and print whether each one matches.",
    "require": {
      "re": /(?=[\s\S]*re\.search)(?=[\s\S]*\^order)/,
      "message": "Use the start anchor ^ at the front of the pattern."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "receipt counts and start check",
    "intro": "No new words. Count numbers of your own with three patterns and check the start.",
    "task": "Set {{v:text}} to a short line you make up that starts with {{s:\"Receipts\"}} and has three numbers of different lengths. Find numbers with {{fn:re.findall}} using {{s:\"[0-9]+\"}} in {{v:many}}, {{s:\"[0-9]{3}\"}} in {{v:exact}}, and {{s:\"[0-9]{2,4}\"}} in {{v:between}}. Check with {{fn:re.search}} whether the text starts with {{s:\"Receipts\"}} using {{s:\"^Receipts\"}} and print that result after {{s:\"starts with receipts:\"}}. Print the three lists after {{s:\"one or more:\"}}, {{s:\"exact three:\"}} and {{s:\"two to four:\"}}. Pick your own numbers and wording.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*\{3\})(?=[\s\S]*\{2,4\})(?=[\s\S]*\^Receipts)/,
      "message": "Use re.findall with the three number patterns and check ^Receipts."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "the end anchor",
    "ref": {
      "title": "end of string: $",
      "text": "Put $ at the end of a pattern to match only at the end of the string. done$ finds done at the end, not at the start or middle.",
      "code": "import re\nprint(re.search(\"done$\", \"all done\"))",
      "line": "Put $ at the end of a pattern to match only at the end of the string"
    },
    "lesson": {
      "lead": "The dollar anchor pins a pattern to the end of the string. Put $ after the pattern. It finds text only when nothing follows.",
      "steps": [
        "Search for done$ in a string that ends with done.",
        "Search for done$ in a string where done comes first.",
        "Print whether each search found a match."
      ],
      "code": "import re\nend = re.search(\"done$\", \"all done\")\nnot_end = re.search(\"done$\", \"done early\")\nprint(\"ends with done:\", end is not None)\nprint(\"done at front:\", not_end is not None)",
      "tip": "The dollar sign $ in a pattern means end of string. Escape it with a backslash when you want a literal dollar sign, as in prices.",
      "output": "ends with done: True\ndone at front: False"
    },
    "task": "Set {{v:first_text}} to {{s:\"all ready\"}} and {{v:second_text}} to {{s:\"ready now\"}}. Test the pattern {{s:\"ready$\"}} with {{fn:re.search}} on {{v:first_text}} and on {{v:second_text}}. Print whether each search matches: {{out:first: true\\nsecond: false}}",
    "expected": "first: true\nsecond: false",
    "hint": "Search for ready$ on both strings and print the two true or false results.",
    "require": {
      "re": /(?=[\s\S]*re\.search)(?=[\s\S]*ready\$)/,
      "message": "Use the end anchor $ at the end of the pattern."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "both anchors stop false matches",
    "ref": {
      "title": "both anchors together",
      "text": "Put ^ and $ around a pattern when the whole string must match. ^[0-9]{4}$ accepts 4821 but rejects 4821 extra and x4821.",
      "code": "import re\nprint(re.search(\"^[0-9]{4}$\", \"4821\"))",
      "line": "Put ^ and $ around a pattern when the whole string must match"
    },
    "lesson": {
      "lead": "A start anchor or an end anchor alone still lets extra text on the other side. Use both when the string must be only that pattern. This stops false matches inside longer text.",
      "steps": [
        "Wrap [0-9]{4} with ^ and $.",
        "Test a clean four-digit code.",
        "Test a code with extra text before and after."
      ],
      "code": "import re\npattern = \"^[0-9]{4}$\"\nprint(\"4821:\", bool(re.search(pattern, \"4821\")))\nprint(\"4821 extra:\", bool(re.search(pattern, \"4821 extra\")))\nprint(\"x4821:\", bool(re.search(pattern, \"x4821\")))",
      "tip": "Both anchors together mean the whole string must match. One missing anchor lets extra characters slip through.",
      "output": "4821: True\n4821 extra: False\nx4821: False"
    },
    "task": "Set {{v:pattern}} to {{s:\"^[0-9]{2,4}$\"}}. Test it with {{fn:re.search}} on {{s:\"42\"}}, {{s:\"4\"}}, {{s:\"4821\"}} and {{s:\"12345\"}}. Print whether each whole string matches: {{out:42: true\\n4: false\\n4821: true\\n12345: false}}",
    "expected": "42: true\n4: false\n4821: true\n12345: false",
    "hint": "Use the anchored pattern with re.search on each value and print whether the whole string matches.",
    "require": {
      "re": /(?=[\s\S]*re\.search)(?=[\s\S]*\^\[0-9\]\{2,4\}\$)/,
      "message": "Wrap the pattern with ^ and $ so the whole string must match."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "groups with brackets",
    "ref": {
      "title": "groups with brackets",
      "text": "Round brackets ( ) around part of a pattern make a group. The whole pattern still has to match, and the group marks the piece you want to keep.",
      "code": "import re\nmy_quotation = re.search(\"order ([0-9]+)\", \"order 4821\")\nprint(my_quotation.group(0))\nprint(my_quotation.group(1))",
      "line": "Round brackets ( ) around part of a pattern make a group"
    },
    "lesson": {
      "lead": "Brackets capture a piece of the match. Put them around the part you want to pull out. Then read that part with .group(1).",
      "steps": [
        "Search for a word followed by a number, with brackets around the number.",
        "Print the whole match with group(0).",
        "Print the captured number with group(1)."
      ],
      "code": "import re\nmy_excerpt = re.search(\"order ([0-9]+)\", \"order 4821\")\nprint(\"whole match:\", my_excerpt.group(0))\nprint(\"captured order:\", my_excerpt.group(1))",
      "tip": "The whole match is group 0. Each pair of brackets adds one capture group, numbered from 1 on the left.",
      "output": "whole match: order 4821\ncaptured order: 4821"
    },
    "task": "Set {{v:stanza}} to {{s:\"item quince\"}}. Search with the pattern {{s:\"item ([a-z]+)\"}} and print the whole match and the captured word: {{out:whole: item quince\\ncaptured: quince}}",
    "expected": "whole: item quince\ncaptured: quince",
    "hint": "Search for item followed by letters in brackets, then print group 0 and group 1.",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*\(\[a-z\]\+\))/,
      "message": "Put brackets around the part you want to capture, then read m.group(1)."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "two groups and their indexes",
    "ref": {
      "title": "two groups by index",
      "text": "One pattern can hold two groups. Each pair of brackets gets the next number: the first group is group(1), the second is group(2).",
      "code": "import re\nmy_verse = re.search(\"([A-Z]+)-([0-9]+)\", \"ref AB-123\")\nprint(my_verse.groups())\nprint(my_verse.group(1), my_verse.group(2))",
      "line": "One pattern can hold two groups"
    },
    "lesson": {
      "lead": "Put two groups in one pattern when you need two pieces from the same match. Read them by index: group(1) for the first pair of brackets, group(2) for the second.",
      "steps": [
        "Write a pattern with one group for letters and one for digits.",
        "Search a reference code.",
        "Print both groups as a tuple and one by one."
      ],
      "code": "import re\nmy_refrain = re.search(\"([A-Z]+)-([0-9]+)\", \"ref AB-123\")\nprint(\"groups:\", my_refrain.groups())\nprint(\"first:\", my_refrain.group(1))\nprint(\"second:\", my_refrain.group(2))",
      "tip": "Count the opening brackets from left to right: first ( is group 1, second ( is group 2. group(0) is still the whole match.",
      "output": "groups: ('AB', '123')\nfirst: AB\nsecond: 123"
    },
    "task": "Set {{v:chorus}} to {{s:\"ref XY-77\"}}. Search with the pattern {{s:\"([A-Z]+)-([0-9]+)\"}} and print all groups, the first group and the second group: {{out:groups: ('xy', '77')\\nfirst: xy\\nsecond: 77}}",
    "expected": "groups: ('xy', '77')\nfirst: xy\nsecond: 77",
    "hint": "Search for the letters-dash-digits pattern, then print m.groups(), m.group(1) and m.group(2).",
    "require": {
      "re": /(?=[\s\S]*re\.search)(?=[\s\S]*\(\[A-Z\]\+\))(?=[\s\S]*group\s*\(1\))(?=[\s\S]*group\s*\(2\))/,
      "message": "Use two bracket groups and read them with group(1) and group(2)."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "named groups",
    "ref": {
      "title": "named groups",
      "text": "Numbers are easy to forget when a pattern has several groups. Name each group with ?P<name> inside the brackets, then read it by name.",
      "code": "import re\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", \"2h 30m\")\nprint(m.group(\"hours\"), m.group(\"minutes\"))",
      "line": "Numbers are easy to forget when a pattern has several groups"
    },
    "lesson": {
      "lead": "Numbers are easy to forget when a pattern has several groups. Name each group with ?P<name> inside the brackets, then read it by name.",
      "steps": [
        "Write a pattern with named groups for hours and minutes.",
        "Search a short time string.",
        "Print each value with m.group(\"hours\") and m.group(\"minutes\")."
      ],
      "code": "import re\nmy_stanza = \"meeting 2h 30m\"\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", my_stanza)\nprint(\"hours:\", m.group(\"hours\"))\nprint(\"minutes:\", m.group(\"minutes\"))",
      "tip": "Named groups still have numbers too, but the name makes the code easier to read and to change.",
      "output": "hours: 2\nminutes: 30"
    },
    "task": "Set {{v:letter}} to {{s:\"walk 1h 45m\"}}. Search with the named pattern {{s:\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\"}} and print the hours and minutes by group name: {{out:hours: 1\\nminutes: 45}}",
    "expected": "hours: 1\nminutes: 45",
    "hint": "Use the named pattern on the text, then print each value by its group name.",
    "require": {
      "re": /(?=[\s\S]*\?P<hours>)(?=[\s\S]*\?P<minutes>)(?=[\s\S]*group\s*\()/,
      "message": "Name both groups with ?P<name> and read them with m.group(\"hours\")."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "slug ref with named groups",
    "intro": "No new words. Read your own slug with named groups and anchors.",
    "task": "Set {{v:row}} to your own line shaped like {{s:\"slug: PQ-408\"}}: a lowercase word, a colon, a space, uppercase letters, a dash and digits. Search with the named pattern {{s:\"(?P<letters>[A-Z]+)-(?P<digits>[0-9]+)\"}} and print the letters and digits groups in lowercase after {{s:\"letters:\"}} and {{s:\"digits:\"}}. Check with {{fn:re.search}} whether the whole line has the shape {{s:\"^[a-z]+: [A-Z]+-[0-9]+$\"}} and print that result after {{s:\"whole shape:\"}}. Pick your own word, letters and digits.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*\?P<letters>)(?=[\s\S]*\?P<digits>)(?=[\s\S]*\^\[a-z\]\+)(?=[\s\S]*\$)/,
      "message": "Use both named groups and the anchored whole-line pattern."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a match as a small dict",
    "ref": {
      "title": "match as a small dict",
      "text": "groupdict() turns named groups into a dictionary: the group names are keys and the matched text is the values. groupdict()[\"hours\"], loop over the keys, or pass the dict to other code.",
      "code": "parts = m.groupdict()\nprint(parts)\nprint(parts[\"hours\"])",
      "line": "Groupdict() turns named groups into a dictionary: the group names are keys and the matched…"
    },
    "lesson": {
      "lead": "When groups are named, one call turns a match into a small dictionary. groupdict() returns a dict of group name to matched text. That makes the pieces easy to look up or pass around.",
      "steps": [
        "Search a time string with named groups for hours and minutes.",
        "Convert the match to a dict with groupdict().",
        "Print the dict and one value by key."
      ],
      "code": "import re\ntext = \"meeting 2h 30m\"\npattern = \"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\"\nm = re.search(pattern, text)\nparts = m.groupdict()\nprint(\"dict:\", parts)\nprint(\"hours:\", parts[\"hours\"])\nprint(\"keys:\", list(parts.keys()))",
      "tip": "groupdict() gives a normal Python dict. Values are strings, so convert with int() before doing math.",
      "output": "dict: {'hours': '2', 'minutes': '30'}\nhours: 2\nkeys: ['hours', 'minutes']"
    },
    "task": "Set {{v:postcard}} to {{s:\"walk 1h 45m\"}}. Search with the named pattern {{s:\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\"}} and store {{fn:m.groupdict}} in {{v:parts}}. Print the dictionary, its hours value and its minutes value: {{out:dict: {'hours': '1', 'minutes': '45'} \\nhours: 1\\nminutes: 45}}",
    "expected": "dict: {'hours': '1', 'minutes': '45'}\nhours: 1\nminutes: 45",
    "hint": "Search with named groups, call m.groupdict(), and print the dictionary and its two values.",
    "require": {
      "re": /(?=[\s\S]*groupdict\s*\()(?=[\s\S]*hours)(?=[\s\S]*minutes)/,
      "message": "Use m.groupdict() to read the named groups as a dictionary."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "split with re.split",
    "ref": {
      "title": "split on a pattern",
      "text": "split(pattern, text) cuts text wherever the pattern matches and returns a list of the pieces.",
      "code": "import re\nprint(re.split(\"[,;]\\s*\", \"cat, dog; bird, fish\"))",
      "line": "Split(pattern, text) cuts text wherever the pattern matches and returns a list of the pieces"
    },
    "lesson": {
      "lead": "re.split breaks a string wherever a pattern matches. Unlike str.split, the separator can be a pattern that covers more than one form, like a comma or a semicolon with spaces.",
      "steps": [
        "Write a pattern for a comma or semicolon and any spaces after it.",
        "Pass it to re.split with a short list.",
        "Print the pieces."
      ],
      "code": "import re\ntext = \"cat, dog; bird,  fish\"\nparts = re.split(\"[,;]\\s*\", text)\nprint(\"parts:\", parts)\nprint(\"count:\", len(parts))",
      "tip": "re.split returns the text between the matches as a list. The separators themselves are removed.",
      "output": "parts: ['cat', 'dog', 'bird', 'fish']\ncount: 4"
    },
    "task": "Set {{v:telegram}} to {{s:\"crimson; green, indigo;yellow\"}}. Split it with {{fn:re.split}} using the pattern {{s:\"[,;]\\s*\"}} and store the result in {{v:parts}}. Print the parts and the count: {{out:parts: ['crimson', 'green', 'indigo', 'yellow'] count: 4}}",
    "expected": "parts: ['crimson', 'green', 'indigo', 'yellow'] count: 4",
    "hint": "Call re.split with [,;] and optional spaces on the text, then print the pieces and count.",
    "require": {
      "re": /(?=[\s\S]*re\.split\s*\()(?=[\s\S]*\[,;)/,
      "message": "Use re.split() with a character set for the separators."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "split compared with findall",
    "ref": {
      "title": "split or findall?",
      "text": "split keeps the text between matches, including spaces and punctuation; it returns the gaps. findall with [a-z]+ returns only the words that match.",
      "code": "text = \"cat 42, dog 7; bird\"\nprint(re.split(\"[0-9]+\", text))\nprint(re.findall(\"[a-z]+\", text))",
      "line": "Split keeps the text between matches, including spaces and punctuation; it returns the gaps"
    },
    "lesson": {
      "lead": "The same messy text can be taken apart two ways. split removes the matches and keeps the pieces around them. findall keeps the matches and drops everything else. Compare the results.",
      "steps": [
        "Split a text on its digit runs with re.split.",
        "Find the lowercase words with re.findall.",
        "Print both lists and see what each one keeps."
      ],
      "code": "import re\ntext = \"cat 42, dog 7; bird\"\ngaps = re.split(\"[0-9]+\", text)\nwords = re.findall(\"[a-z]+\", text)\nprint(\"split:\", gaps)\nprint(\"findall:\", words)",
      "tip": "split keeps the gaps and their punctuation. findall keeps only the matches. Pick the one that gives you the pieces you need.",
      "output": "split: ['cat ', ', dog ', '; bird']\nfindall: ['cat', 'dog', 'bird']"
    },
    "task": "Set {{v:text}} to {{s:\"scarlet 12, teal 3; green\"}}. Split the text on digit runs with {{fn:re.split}} and the pattern {{s:\"[0-9]+\"}}, and find every word with {{fn:re.findall}} and {{s:\"[a-z]+\"}}. Print both lists: {{out:split: ['scarlet ', ', teal ', '; green']\\nfindall: ['scarlet', 'teal', 'green']}}",
    "expected": "split: ['scarlet ', ', teal ', '; green']\nfindall: ['scarlet', 'teal', 'green']",
    "hint": "Call re.split and re.findall with the patterns from the task on the text, then print both lists.",
    "require": {
      "re": /(?=[\s\S]*re\.split\s*\()(?=[\s\S]*re\.findall\s*\()/,
      "message": "Use re.split() and re.findall() on the same text."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "re.sub extra spaces",
    "ref": {
      "title": "replace with re.sub",
      "text": "sub(pattern, replacement, text) replaces every match of pattern with replacement. To clean extra spaces, match one or more spaces with \\s+ and replace them with one space.",
      "code": "import re\nprint(re.sub(\"\\s+\", \" \", \"too   many    spaces\"))",
      "line": "Sub(pattern, replacement, text) replaces every match of pattern with replacement"
    },
    "lesson": {
      "lead": "re.sub finds every match and replaces it. Use it to collapse runs of spaces. Match one or more whitespace characters with the pattern \\s+ and replace the whole run with one space.",
      "steps": [
        "Write the pattern for one or more whitespace characters.",
        "Pass a single space as the replacement.",
        "Print the cleaned text."
      ],
      "code": "import re\ntext = \"too   many    spaces here\"\nclean = re.sub(\"\\s+\", \" \", text)\nprint(\"before:\", repr(text))\nprint(\"after:\", repr(clean))",
      "tip": "The pattern replaces a whole run of spaces, so three spaces and five spaces both become one.",
      "output": "before: 'too   many    spaces here'\nafter: 'too many spaces here'"
    },
    "task": "Set {{v:memo}} to {{s:\"a   b  c    d\"}}. Replace runs of whitespace with one space using {{fn:re.sub}} and the pattern {{s:\"\\s+\"}}, storing the result in {{v:clean}}. Print the length of {{v:memo}} before, the length of {{v:clean}} after, and {{fn:repr}} of {{v:clean}}: {{out:before length: 13\\nafter length: 7\\nafter: 'a b c d'}}",
    "expected": "before length: 13\nafter length: 7\nafter: 'a b c d'",
    "hint": "Call re.sub with the whitespace pattern and one space, then print the length before, the length after, and repr of the cleaned memo.",
    "require": {
      "re": /(?=[\s\S]*re\.sub\s*\()(?=[\s\S]*len\s*\()(?=[\s\S]*repr\s*\()/,
      "message": "Use re.sub() with the pattern for one or more spaces, then show the lengths and repr of the cleaned memo."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "remove phone dashes",
    "ref": {
      "title": "clean a phone number",
      "text": "sub to replace every dash in a phone number with an empty string. The pattern - matches one dash, and the replacement \"\" deletes it.",
      "code": "import re\nprint(re.sub(\"-\", \"\", \"555-123-4567\"))",
      "line": "Sub to replace every dash in a phone number with an empty string"
    },
    "lesson": {
      "lead": "re.sub is handy for cleaning one kind of character. To remove the dashes from a phone number, match a dash and replace it with an empty string. Every dash goes in one call.",
      "steps": [
        "Set a phone number with dashes.",
        "Call re.sub with a dash pattern and an empty replacement.",
        "Print the original and the cleaned number."
      ],
      "code": "import re\nphone = \"555-123-4567\"\ndigits = re.sub(\"-\", \"\", phone)\nprint(\"before:\", phone)\nprint(\"after:\", digits)\nprint(\"still digits:\", digits.isdigit())",
      "tip": "An empty replacement deletes each match. re.sub works on every dash, so you do not need a loop.",
      "output": "before: 555-123-4567\nafter: 5551234567\nstill digits: True"
    },
    "task": "Set {{v:phone}} to {{s:\"555-987-6543\"}}. Remove every dash with {{fn:re.sub}} using {{s:\"-\"}} and an empty replacement, storing the digits in {{v:digits}}. Print the original number, the cleaned digits and the digit count: {{out:before: 555-987-6543\\nafter: 5559876543\\nlength: 10}}",
    "expected": "before: 555-987-6543\nafter: 5559876543\nlength: 10",
    "hint": "Replace every dash with an empty string, then print the original, cleaned number and its length.",
    "require": {
      "re": /(?=[\s\S]*re\.sub\s*\()/,
      "message": "Use re.sub() with - as the pattern and an empty string as the replacement."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "contact cleanup with split and sub",
    "intro": "No new words. Clean your own contact line with split and sub.",
    "task": "Set {{v:line}} to your own contact line shaped like {{s:\"ana   lima; 333-444-5555; started 12-03-2027\"}}: a name with repeated spaces, a phone with dashes, and a note, separated by semicolons. Split it into {{v:parts}} with {{fn:re.split}} using {{s:\";\\s*\"}}. Collapse repeated spaces in the first part into {{v:name}} with {{fn:re.sub}} and remove the dashes from the second part into {{v:phone}} with {{fn:re.sub}}. Pick your own name, phone and note. Print the parts after {{s:\"parts:\"}}, the name after {{s:\"name:\"}} and the phone after {{s:\"phone:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.split\s*\()(?=[\s\S]*re\.sub\s*\()/,
      "message": "Use re.split on the semicolons and re.sub for the spaces and dashes."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "every number in a sentence",
    "ref": {
      "title": "every number in messy text",
      "text": "[0-9]+ finds every run of digits in a sentence, no matter what words or punctuation sit around it.",
      "code": "import re\nprint(re.findall(\"[0-9]+\", \"I paid 12 dollars for 3 apples and 250 grams\"))",
      "line": "[0-9]+ finds every run of digits in a sentence, no matter what words or punctuation sit around…"
    },
    "lesson": {
      "lead": "Real text is messy. Numbers sit inside words, spaces and punctuation. Use [0-9]+ with findall to pull every run of digits out of a sentence.",
      "steps": [
        "Write a sentence with several numbers inside it.",
        "Find every run of digits with re.findall.",
        "Print the list of number strings and how many there are."
      ],
      "code": "import re\nsentence = \"I paid 12 dollars for 3 apples and 250 grams\"\nnumbers = re.findall(\"[0-9]+\", sentence)\nprint(\"numbers:\", numbers)\nprint(\"count:\", len(numbers))\nprint(\"first as int:\", int(numbers[0]))",
      "tip": "findall returns strings, even when the match looks like a number. Use int() before adding or comparing them as numbers.",
      "output": "numbers: ['12', '3', '250']\ncount: 3\nfirst as int: 12"
    },
    "task": "Set {{v:sentence}} to {{s:\"Room 7 has 14 seats and 2 windows\"}}. Find every run of digits with {{fn:re.findall}} using {{s:\"[0-9]+\"}} and store the list in {{v:numbers}}. Add them with {{fn:int}} in a loop into {{v:message}} and print the numbers, count and sum: {{out:numbers: ['7', '14', '2'] count: 3 sum: 23}}",
    "expected": "numbers: ['7', '14', '2'] count: 3 sum: 23",
    "hint": "Find all digit runs, loop over the strings adding int(n) to message, then print the list, count and sum.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*int\s*\()(?=[\s\S]*for\s+n\s+in\s+numbers)/,
      "message": "Use re.findall() with [0-9]+ and convert each number with int() in a loop."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "every price with dollars and decimals",
    "ref": {
      "title": "prices with a dollar sign",
      "text": "A price has a dollar sign, digits, a decimal point and two cents digits. In a regex, a literal dollar sign is written \\$ and a literal dot is written \\.",
      "code": "import re\nprint(re.findall(\"\\$[0-9]+\\.[0-9]{2}\", \"apples $2.50, bread $3.25 and 1.5 kg\"))",
      "line": "A price has a dollar sign, digits, a decimal point and two cents digits"
    },
    "lesson": {
      "lead": "Prices have a clear shape: a dollar sign, digits, a decimal point and two cent digits. Escape the dollar sign and the dot so they match those literal characters, not the end of the string or any character.",
      "steps": [
        "Escape the dollar sign and the dot in the pattern.",
        "Allow one or more digits before the dot and exactly two after it.",
        "Find every price in a short text and print the list."
      ],
      "code": "import re\ntext = \"apples $2.50, bread $3.25 and 1.5 kg\"\nprices = re.findall(\"\\$[0-9]+\\.[0-9]{2}\", text)\nprint(\"prices:\", prices)\nprint(\"count:\", len(prices))",
      "tip": "Escape a regex symbol with a backslash when you want the literal character. Here a plain dot would match the decimal point or any other character, so the escape keeps the price pattern honest.",
      "output": "prices: ['$2.50', '$3.25']\ncount: 2"
    },
    "task": "Write your own short shopping line with at least three prices in dollars and cents, for example {{s:\"tea $1.80, cake $4.00 and $12.50\"}}. Find every price with {{fn:re.findall}} using a pattern for a dollar sign, digits, a dot and two cents digits, then print the list of prices and its count.",
    "expected": "",
    "hint": "Build the pattern for a dollar sign, one or more digits, an escaped dot and two cents digits; call re.findall, then print the list and count.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use re.findall() for the prices and print the list and count."
    },
    "open": true
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "dates out of lines",
    "ref": {
      "title": "pull dates and reformat",
      "text": "Put each date part in a group: ([0-9]{2})/([0-9]{2})/([0-9]{4}). With groups, findall returns a list of tuples.",
      "code": "import re\npattern = \"([0-9]{2})/([0-9]{2})/([0-9]{4})\"\nfound = re.findall(pattern, \"12/05/2026\")\nday, month, year = found[0]\nprint(\"day month year:\", day, month, year)\nprint(\"reformatted:\", \"-\".join([year, month, day]))",
      "line": "Put each date part in a group: ([0-9]{2})/([0-9]{2})/([0-9]{4})"
    },
    "lesson": {
      "lead": "Dates in real text arrive as day/month/year. Put each part in its own group, find every tuple on every line, then build a year-month-day string from the pieces.",
      "steps": [
        "Write a pattern with groups for day, month and year.",
        "Run findall on each line and collect the non-empty results.",
        "Reformat each tuple as year-month-day and print the new dates."
      ],
      "code": "import re\nlines = [\"Sent 12/05/2026\", \"Due 03/11/2026\", \"No date here\"]\npattern = \"([0-9]{2})/([0-9]{2})/([0-9]{4})\"\ndates = []\nfor line in lines:\n    for day, month, year in re.findall(pattern, line):\n        dates.append(\"-\".join([year, month, day]))\nprint(\"dates:\", dates)\nprint(\"count:\", len(dates))",
      "tip": "findall returns tuples when the pattern has groups. Each tuple holds the captured parts in bracket order.",
      "output": "dates: ['2026-05-12', '2026-11-03']\ncount: 2"
    },
    "task": "Use {{v:dispatch}} containing {{s:\"Start 01/02/2025\"}} and {{s:\"End 28/12/2025\"}}. Find each date with {{fn:re.findall}} using {{s:\"([0-9]{2})/([0-9]{2})/([0-9]{4})\"}} and reformat it as year-month-day in {{v:dates}} with {{fn:join}}. Print the dates list, its count and its first item: {{out:dates: ['2025-02-01', '2025-12-28'] count: 2 first: 2025-02-01}}",
    "expected": "dates: ['2025-02-01', '2025-12-28'] count: 2 first: 2025-02-01",
    "hint": "Loop over the two lines, find each day, month and year tuple, join year, month and day with dashes, and print the list, count and first.",
    "require": {
      "re": /(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*join\s*\()/,
      "message": "Use re.findall() with three groups and join() to reformat the date."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "simple checks and their limit",
    "ref": {
      "title": "simple shape checks",
      "text": "Regex can check whether text looks like an email, a postal code or a phone number. Anchor the whole pattern so extra text fails.",
      "code": "email = \"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$\"\npostal = \"^[0-9]{5}$\"\nphone = \"^[0-9]{3}-[0-9]{3}-[0-9]{4}$\"",
      "line": "Regex can check whether text looks like an email, a postal code or a phone number"
    },
    "lesson": {
      "lead": "Simple shape checks catch obvious typos. Write anchored patterns for an email, a five-digit postal code and a dashed phone number. Then remember the limit: these patterns test the look of the text, not whether it is real.",
      "steps": [
        "Write anchored patterns for email, postal code and phone.",
        "Test one good and one bad value for each.",
        "Print the results and a reminder that a regex check is not real validation."
      ],
      "code": "import re\nemail = \"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$\"\npostal = \"^[0-9]{5}$\"\nphone = \"^[0-9]{3}-[0-9]{3}-[0-9]{4}$\"\nprint(\"email good:\", bool(re.search(email, \"ann@example.com\")))\nprint(\"email bad:\", bool(re.search(email, \"ann@example\")))\nprint(\"postal good:\", bool(re.search(postal, \"12345\")))\nprint(\"postal bad:\", bool(re.search(postal, \"1234\")))\nprint(\"phone good:\", bool(re.search(phone, \"555-123-4567\")))\nprint(\"phone bad:\", bool(re.search(phone, \"5551234567\")))\nprint(\"shape only, not real validation\")",
      "tip": "These patterns check shape, not truth. A regex cannot know if an email address exists or if a phone number is in service.",
      "output": "email good: True\nemail bad: False\npostal good: True\npostal bad: False\nphone good: True\nphone bad: False\nshape only, not real validation"
    },
    "task": "Use the email, postal code and phone patterns from the lesson demo. Set {{v:email_good}} to {{s:\"bo@example.org\"}}, {{v:email_bad}} to {{s:\"bo@example\"}}, {{v:postal_good}} to {{s:\"90210\"}}, {{v:postal_bad}} to {{s:\"9021\"}}, {{v:phone_good}} to {{s:\"555-222-3333\"}} and {{v:phone_bad}} to {{s:\"555.222.3333\"}}. Test {{v:email_good}} and {{v:email_bad}} for email, {{v:postal_good}} and {{v:postal_bad}} for postal code, and {{v:phone_good}} and {{v:phone_bad}} for phone with {{fn:re.search}}. Print each good and bad result, then print {{s:\"shape only, not real validation\"}}: {{out:email good: true\\nemail bad: false\\npostal good: true\\npostal bad: false\\nphone good: true\\nphone bad: false\\nshape only, not real validation}}",
    "expected": "email good: true\nemail bad: false\npostal good: true\npostal bad: false\nphone good: true\nphone bad: false\nshape only, not real validation",
    "hint": "Use the same three anchored patterns, test the good and bad values with re.search, and print the reminder line last.",
    "require": {
      "re": /(?=[\s\S]*re\.search[\s\S]*email_good[\s\S]*email_bad[\s\S]*postal_good[\s\S]*postal_bad[\s\S]*phone_good[\s\S]*phone_bad[\s\S]*shape only, not real validation)/,
      "message": "Use re.search() for each shape check and print the reminder that a regex check is not real validation."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "Pandas contains and extract",
    "ref": {
      "title": "Pandas text columns",
      "text": "Pandas text columns have their own string tools under .str. str.contains makes a True/False mask to filter rows. str.extract pulls the part inside a capture group into a new column.",
      "code": "import pandas as pd\nmy_postcard = pd.DataFrame({\"text\": [\"order 4821\", \"hello\", \"order 99\", \"ref 7319\"]})\nmask = my_postcard[\"text\"].str.contains(\"order\")\nprint(my_postcard[mask])\nmy_postcard[\"number\"] = my_postcard[\"text\"].str.extract(\"([0-9]+)\")\nprint(my_postcard)",
      "line": "Pandas text columns have their own string tools under .str"
    },
    "lesson": {
      "lead": "Pandas text columns have their own string tools under .str. str.contains makes a True/False mask to filter rows. str.extract pulls the part inside a capture group into a new column.",
      "steps": [
        "Make a small table with a text column.",
        "Filter rows where text contains the word order with str.contains.",
        "Extract the first number from each row with str.extract into a new column and print the table."
      ],
      "code": "import pandas as pd\nmy_letter = pd.DataFrame({\n    \"text\": [\"order 4821\", \"hello\", \"order 99\", \"ref 7319\"]\n})\nmask = my_letter[\"text\"].str.contains(\"order\")\nprint(\"orders only:\")\nprint(my_letter[mask])\nmy_letter[\"number\"] = my_letter[\"text\"].str.extract(\"([0-9]+)\")\nprint(\"with number:\")\nprint(my_letter)",
      "tip": "str.contains accepts a regex pattern too, so you can filter on a shape, not only a fixed word. str.extract needs brackets around the part you want to keep.",
      "output": "orders only:\n         text\n0  order 4821\n2    order 99\nwith number:\n         text number\n0  order 4821   4821\n1       hello    NaN\n2    order 99     99\n3    ref 7319   7319"
    },
    "task": "Build a table with {{v:cable}} set to {{s:\"order 12\"}}, {{s:\"call me\"}}, {{s:\"order 345\"}} and {{s:\"ref 9\"}}. Filter rows containing {{s:\"order\"}} with {{fn:str.contains}}, print {{s:\"orders only:\"}} and the filtered rows, add a {{s:\"number\"}} column with {{fn:str.extract}} using {{s:\"([0-9]+)\"}}, then print {{s:\"with number:\"}} and the table: {{out:orders only:\\ntext\\n0 order 12\\n2 order 345\\nwith number:\\ntext number\\n0 order 12 12\\n1 call me nan\\n2 order 345 345\\n3 ref 9 9}}",
    "expected": "orders only:\ntext\n0 order 12\n2 order 345\nwith number:\ntext number\n0 order 12 12\n1 call me nan\n2 order 345 345\n3 ref 9 9",
    "hint": "Put the text list in a DataFrame, filter rows containing order, print them, then extract digits with brackets and print the table.",
    "require": {
      "re": /(?=[\s\S]*str\.contains\s*\()(?=[\s\S]*str\.extract\s*\()/,
      "message": "Use .str.contains() to filter rows and .str.extract() to make a new column."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "receipt audit and order table",
    "intro": "No new words. Audit your own receipt and order rows with regex and pandas.",
    "task": "Set {{v:line}} to your own receipt line shaped like {{s:\"paid $27.60 on 14/02/2027 for order 58\"}}. Print all digit runs with {{fn:re.findall}} using {{s:\"[0-9]+\"}} after {{s:\"numbers:\"}}, and all prices using {{s:\"\\$[0-9]+\\.[0-9]{2}\"}} after {{s:\"prices:\"}}. Find the date with {{fn:re.search}} using {{s:\"([0-9]{2})/([0-9]{2})/([0-9]{4})\"}}, unpack day, month and year, and print it as year-month-day after {{s:\"date:\"}}. Check whether your own email text matches the email shape {{s:\"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$\"}} and print that result after {{s:\"email shape:\"}}. Build a table with your own three text values, at least two containing the word {{s:\"order\"}}, print {{s:\"orders:\"}} with the number of order rows found with {{fn:str.contains}}, add a number column with {{fn:str.extract}} using {{s:\"([0-9]+)\"}}, print the table after {{s:\"table:\"}}, and finish with {{s:\"shape only, not real validation\"}}. Pick your own price, date, email and order texts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*re\.search)(?=[\s\S]*str\.contains)(?=[\s\S]*str\.extract)/,
      "message": "Use re.findall, re.search, str.contains and str.extract."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "clean a messy table",
    "ref": {
      "title": "clean a table with str.replace",
      "text": "Messy text columns often have extra spaces or punctuation. replace(r\"[^0-9]\", \"\", regex=True) removes every non-digit.",
      "code": "import pandas as pd\nmy_memo = pd.DataFrame({\n    \"name\": [\"Ann   Lee\", \"Bob  Smith\", \"Cara   Jones\"],\n    \"phone\": [\"555-123-4567\", \"(555) 234 5678\", \"555 345 6789\"]\n})\nprint(\"before:\")\nprint(my_memo)\nmy_memo[\"name\"] = my_memo[\"name\"].str.replace(r\"\\s+\", \" \", regex=True)\nmy_memo[\"phone\"] = my_memo[\"phone\"].str.replace(r\"[^0-9]\", \"\", regex=True)\nprint(\"after:\")\nprint(my_memo)",
      "line": "Messy text columns often have extra spaces or punctuation"
    },
    "lesson": {
      "lead": "Real tables are messy. Names carry extra spaces and phone numbers mix dashes, brackets and spaces. Clean each column with str.replace, then print the table before and after so you can see the difference.",
      "steps": [
        "Make a small table with messy name and phone columns.",
        "Print the table before cleaning.",
        "Use str.replace with regex=True to collapse name spaces and strip non-digits from phones, then print the table again."
      ],
      "code": "import pandas as pd\nmy_telegram = pd.DataFrame({\n    \"name\": [\"Ann   Lee\", \"Bob  Smith\", \"Cara   Jones\"],\n    \"phone\": [\"555-123-4567\", \"(555) 234 5678\", \"555 345 6789\"]\n})\nprint(\"before:\")\nprint(my_telegram)\nmy_telegram[\"name\"] = my_telegram[\"name\"].str.replace(r\"\\s+\", \" \", regex=True)\nmy_telegram[\"phone\"] = my_telegram[\"phone\"].str.replace(r\"[^0-9]\", \"\", regex=True)\nprint(\"after:\")\nprint(my_telegram)",
      "tip": "str.replace with regex=True is a Pandas version of re.sub for a whole column. Print before and after so the change is easy to check.",
      "output": "before:\n           name           phone\n0     Ann   Lee    555-123-4567\n1    Bob  Smith  (555) 234 5678\n2  Cara   Jones    555 345 6789\nafter:\n         name       phone\n0     Ann Lee  5551234567\n1   Bob Smith  5552345678\n2  Cara Jones  5553456789"
    },
    "task": "Build a table with {{v:report}} values {{s:\"Mia   Chen\"}}, {{s:\"Leo  Park\"}} and {{s:\"Zoe   Ali\"}}, and {{v:phone}} values {{s:\"555-111-2222\"}}, {{s:\"(555) 333 4444\"}} and {{s:\"555 666 7777\"}}. Print {{s:\"before:\"}} and the table. Replace runs of spaces in {{s:\"name\"}} with one space and non-digits in {{s:\"phone\"}} with an empty string using {{fn:str.replace}} with {{v:regex}} set to {{v:True}}. Print {{s:\"after:\"}} and the cleaned table: {{out:before:\\nname phone\\n0 mia chen 555-111-2222\\n1 leo park (555) 333 4444\\n2 zoe ali 555 666 7777\\nafter:\\nname phone\\n0 mia chen 5551112222\\n1 leo park 5553334444\\n2 zoe ali 5556667777}}",
    "expected": "before:\nname phone\n0 mia chen 555-111-2222\n1 leo park (555) 333 4444\n2 zoe ali 555 666 7777\nafter:\nname phone\n0 mia chen 5551112222\n1 leo park 5553334444\n2 zoe ali 5556667777",
    "hint": "Make the table, print it, replace repeated spaces in report with one space and non-digits in phone with an empty string, then print it again.",
    "require": {
      "re": /(?=[\s\S]*str\.replace)(?=[\s\S]*regex\s*=\s*True)/,
      "message": "Use .str.replace(..., regex=True) on both columns and print the table before and after."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: patterns for text",
    "ref": {
      "title": "a small regex toolkit",
      "text": "search finds the first match object; findall returns every match.",
      "code": "import re\ntext = \"Order 48 failed; ref 7319\"\nprint(re.findall(\"[0-9]+\", text))\nprint(re.split(\";\\s*\", text))\nprint(re.sub(\"\\s+\", \" \", \"too   much   space\"))",
      "line": "Search finds the first match object; findall returns every match"
    },
    "lesson": {
      "lead": "You have met the whole text toolkit. This recap runs findall, split and sub in one short script. Watch how each one takes the same messy text and returns something useful.",
      "steps": [
        "Find every number with re.findall.",
        "Split the text on the semicolon with re.split.",
        "Clean extra spaces with re.sub."
      ],
      "code": "import re\ntext = \"Order 48 failed; ref 7319\"\nprint(\"numbers:\", re.findall(\"[0-9]+\", text))\nprint(\"parts:\", re.split(\";\\s*\", text))\nprint(\"clean:\", re.sub(\"\\s+\", \" \", \"too   much   space\"))",
      "tip": "Patterns describe shapes, groups pull pieces out, split cuts text apart, and sub replaces matches. Pandas text columns apply the same ideas to every row.",
      "output": "numbers: ['48', '7319']\nparts: ['Order 48 failed', 'ref 7319']\nclean: too much space"
    },
    "task": "Set {{v:text}} to {{s:\"Item 7 failed; code 4821\"}}. Print all digit runs with {{fn:re.findall}} and {{s:\"[0-9]+\"}}, split the text on semicolons and optional spaces with {{fn:re.split}} and {{s:\";\\s*\"}}, and clean {{s:\"a   b    c\"}} with {{fn:re.sub}} and {{s:\"\\s+\"}}: {{out:numbers: ['7', '4821']\\nparts: ['item 7 failed', 'code 4821']\\nclean: a b c}}",
    "expected": "numbers: ['7', '4821']\nparts: ['item 7 failed', 'code 4821']\nclean: a b c",
    "hint": "Run the three calls on the text and on the messy space string, then print each result.",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*re\.split)(?=[\s\S]*re\.sub)/,
      "message": "Use re.findall(), re.split() and re.sub() in the recap."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "when not to use a regex",
    "ref": {
      "title": "when not to use a regex",
      "text": "Reach for a regex when the text has a shape you need to find, check or pull apart.",
      "code": "import re\ntext = \"cat, dog, cat\"\nprint(\"plain split:\", text.split(\", \"))\nprint(\"regex split:\", re.split(\", \", text))\nprint(\"when not to use a regex: fixed separators and structured files\")",
      "line": "Reach for a regex when the text has a shape you need to find, check or pull apart"
    },
    "lesson": {
      "lead": "A regex is a sharp tool, not always the right one. For a fixed separator, plain split is easier to read. For CSV, JSON or HTML, use the proper reader. Keep a regex for shape checks and messy text, and end with a simple rule for when to skip it.",
      "steps": [
        "Compare plain text.split with re.split on the same fixed separator.",
        "Print the results.",
        "Print one line that says when not to use a regex."
      ],
      "code": "import re\ntext = \"cat, dog, cat\"\nprint(\"plain split:\", text.split(\", \"))\nprint(\"regex split:\", re.split(\", \", text))\nprint(\"when not to use a regex: fixed separators and structured files are clearer with split() or a proper reader\")",
      "tip": "If a simple string method says it clearly, use it. Keep regex for text with changing shapes, and never use a regex check as proof that an email, postcode or phone number is real.",
      "output": "plain split: ['cat', 'dog', 'cat']\nregex split: ['cat', 'dog', 'cat']\nwhen not to use a regex: fixed separators and structured files are clearer with split() or a proper reader"
    },
    "task": "Set {{v:bulletin}} to {{s:\"rust, cobalt, green\"}}. split it with plain {{fn:split}} on {{s:\", \"}} and print the list and count. Then print the sentence {{s:\"when not to use a regex: fixed separators are clearer with split() or a proper reader\"}}: {{out:plain split: ['rust', 'cobalt', 'green']\\nparts: 3\\nwhen not to use a regex: fixed separators are clearer with split() or a proper reader}}",
    "expected": "plain split: ['rust', 'cobalt', 'green']\nparts: 3\nwhen not to use a regex: fixed separators are clearer with split() or a proper reader",
    "hint": "Split the text on a comma and space, print the list and its length, then print the sentence about fixed separators and proper readers.",
    "require": {
      "re": /(?=[\s\S]*split\s*\()(?=[\s\S]*when not to use a regex)/,
      "message": "Use split() for the fixed separator and print the line about when not to use a regex."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "customer line full audit",
    "intro": "No new words. Audit your own customer line with regex, split, sub and pandas.",
    "task": "Set {{v:line}} to your own receipt line shaped like {{s:\"paid $31.40 on 22/05/2027; ref QX-582\"}}. Lowercase the line first. Print all digit runs with {{fn:re.findall}} and {{s:\"[0-9]+\"}} after {{s:\"numbers:\"}}, and all prices with {{s:\"\\$[0-9]+\\.[0-9]{2}\"}} after {{s:\"prices:\"}}. Split the line with {{fn:re.split}} using {{s:\";\\s*\"}} and print the parts after {{s:\"parts:\"}}. Print the lowercase letters and digits groups from the named pattern {{s:\"(?P<letters>[A-Z]+)-(?P<digits>[0-9]+)\"}} after {{s:\"ref letters:\"}} and {{s:\"ref digits:\"}}. Find the date with {{s:\"([0-9]{2})/([0-9]{2})/([0-9]{4})\"}} and print it as year-month-day after {{s:\"date:\"}}. Clean a text of your choice with repeated spaces using {{fn:re.sub}} and {{s:\"\\s+\"}} and print it after {{s:\"clean line:\"}}. Build a DataFrame with two names you choose that have repeated spaces; replace repeated spaces with {{fn:str.replace}} and print the cleaned names list after {{s:\"names:\"}}. Finish with {{s:\"audit complete\"}}. Pick your own price, date, reference, text and names.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*re\.findall)(?=[\s\S]*re\.search)(?=[\s\S]*re\.split)(?=[\s\S]*re\.sub)(?=[\s\S]*str\.replace)/,
      "message": "Use re.findall, re.search, re.split, re.sub and str.replace."
    },
    "open": true
  }
];
