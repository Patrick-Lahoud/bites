export const SPECS = [
  {
    key: "text:1",
    cases: [
      {
        set: { messages: ["all good", "card failed", "parcel lost", "error at gate", "order ok"] },
        label: "five messages, three with a problem word"
      },
      {
        set: { messages: ["order ok", "everything is wonderful"] },
        label: "two messages, none with a problem word"
      },
      {
        set: { messages: ["lost parcel", "failed card", "error one", "ok"] },
        label: "three caught messages first"
      }
    ],
    good: [
      'messages = ["order ok", "payment failed", "parcel lost", "address error"]\nfound = []\nfor line in messages:\n    if "failed" in line or "lost" in line or "error" in line:\n        found.append(line)\nprint("messages:", len(messages), "if checks:", 3, "caught:", found)'
    ],
    bad: [
      {
        name: "prints the default list for any input",
        code: 'messages = ["order ok", "payment failed", "parcel lost", "address error"]\nfound = []\nfor line in messages:\n    if "failed" in line or "lost" in line or "error" in line:\n        found.append(line)\nprint("messages:", 4, "if checks:", 3, "caught:", ["payment failed", "parcel lost", "address error"])'
      },
      {
        name: "catches any long line",
        code: 'messages = ["order ok", "payment failed", "parcel lost", "address error"]\nfound = []\nfor line in messages:\n    if "failed" in line or "lost" in line or len(line) > 12:\n        found.append(line)\nprint("messages:", len(messages), "if checks:", 3, "caught:", found)'
      }
    ]
  },
  {
    key: "text:3",
    cases: [
      { set: { passage: "please refund order 99" }, label: 'passage = "please refund order 99"' },
      { set: { passage: "nothing here" }, label: 'passage = "nothing here"' },
      { set: { passage: "refunds take time" }, label: 'passage = "refunds take time"' }
    ],
    good: [
      'import re\npassage = "order 99 shipped"\nm = re.search("refund", passage)\nprint("m is none:", m is None)\nif m is None:\n    print("no refund found")\nelse:\n    print("found:", m.group())'
    ],
    bad: [
      {
        name: "always says the match is none",
        code: 'import re\npassage = "order 99 shipped"\nm = re.search("refund", passage)\nprint("m is none:", True)\nif m is None:\n    print("no refund found")\nelse:\n    print("found:", m.group())'
      },
      {
        name: "always prints no refund found",
        code: 'import re\npassage = "order 99 shipped"\nm = re.search("refund", passage)\nprint("m is none:", m is None)\nprint("no refund found")'
      }
    ]
  },
  {
    key: "text:2",
    cases: [
      { set: {"sentence": "an order for tea"}, label: "sentence = \"an order for tea\"" },
      { set: {"sentence": "order again"}, label: "sentence = \"order again\"" }
    ],
    good: [
      "import re\nsentence = \"order 99 shipped\"\nphrase = re.search(\"order\", sentence)\nprint(\"match:\", phrase)\nprint(\"matched text:\", phrase.group())"
    ],
    bad: [
      { name: "prints the shown match for any sentence", code: "import re\nsentence = \"order 99 shipped\"\nphrase = re.search(\"order\", sentence)\nprint(\"match: <re.match object; span=(0, 5), match='order'>\")\nprint(\"matched text: order\")" }
    ]
  },
  {
    key: "text:4",
    cases: [
      { set: {"paragraph": "pan pot pot pan"}, label: "paragraph = \"pan pot pot pan\"" },
      { set: {"paragraph": "pot and pot and pot"}, label: "paragraph = \"pot and pot and pot\"" }
    ],
    good: [
      "import re\nparagraph = \"pot and pan and pot\"\nfirst = re.search(\"pot\", paragraph)\nprint(\"search:\", first.group(), \"span:\", first.span())\nmatches = re.findall(\"pot\", paragraph)\nprint(\"findall:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown search and list", code: "import re\nparagraph = \"pot and pan and pot\"\nfirst = re.search(\"pot\", paragraph)\nmatches = re.findall(\"pot\", paragraph)\nprint(\"search: pot span: (0, 3)\")\nprint(\"findall: ['pot', 'pot'] count: 2\")" }
    ]
  },
  {
    key: "text:5",
    cases: [
      { set: {"caption": "teapot and pot"}, label: "caption = \"teapot and pot\"" },
      { set: {"caption": "nothing here"}, label: "caption = \"nothing here\"" }
    ],
    good: [
      "import re\ncaption = \"pot and teapot\"\nmatches = re.findall(\"pot\", caption)\nprint(\"matches:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown list", code: "import re\ncaption = \"pot and teapot\"\nmatches = re.findall(\"pot\", caption)\nprint(\"matches: ['pot', 'pot'] count: 2\")" }
    ]
  },
  {
    key: "text:7",
    cases: [
      { set: {"headline": "bid bun box"}, label: "headline = \"bid bun box\"" },
      { set: {"headline": "box"}, label: "headline = \"box\"" }
    ],
    good: [
      "import re\nheadline = \"bad bed bid box\"\nmatches = re.findall(\"b.d\", headline)\nprint(\"matches:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown list", code: "import re\nheadline = \"bad bed bid box\"\nmatches = re.findall(\"b.d\", headline)\nprint(\"matches: ['bad', 'bed', 'bid'] count: 3\")" }
    ]
  },
  {
    key: "text:8",
    cases: [
      { set: {"blurb": "x9y"}, label: "blurb = \"x9y\"" },
      { set: {"blurb": "no digits"}, label: "blurb = \"no digits\"" },
      { set: {"blurb": "123"}, label: "blurb = \"123\"" }
    ],
    good: [
      "import re\nblurb = \"id 7A and 42B\"\ndigits = re.findall(\"[0-9]\", blurb)\nprint(\"digits:\", digits, \"count:\", len(digits))"
    ],
    bad: [
      { name: "prints the shown digits", code: "import re\nblurb = \"id 7A and 42B\"\ndigits = re.findall(\"[0-9]\", blurb)\nprint(\"digits: ['7', '4', '2'] count: 3\")" }
    ]
  },
  {
    key: "text:9",
    cases: [
      { set: {"snippet": "Z9 y"}, label: "snippet = \"Z9 y\"" },
      { set: {"snippet": "123"}, label: "snippet = \"123\"" }
    ],
    good: [
      "import re\nsnippet = \"A1 b2 C3\"\nletters = re.findall(\"[A-Za-z]\", snippet)\nprint(\"letters:\", letters, \"count:\", len(letters))"
    ],
    bad: [
      { name: "prints the shown letters", code: "import re\nsnippet = \"A1 b2 C3\"\nletters = re.findall(\"[A-Za-z]\", snippet)\nprint(\"letters: ['a', 'b', 'c'] count: 3\")" }
    ]
  },
  {
    key: "text:10",
    cases: [
      { set: {"excerpt": "AEIOU x"}, label: "excerpt = \"AEIOU x\"" },
      { set: {"excerpt": "rhythm"}, label: "excerpt = \"rhythm\"" }
    ],
    good: [
      "import re\nexcerpt = \"banana bread\"\nvowels = re.findall(\"[aeiou]\", excerpt)\nprint(\"vowels:\", vowels, \"count:\", len(vowels))"
    ],
    bad: [
      { name: "prints the shown vowels", code: "import re\nexcerpt = \"banana bread\"\nvowels = re.findall(\"[aeiou]\", excerpt)\nprint(\"vowels: ['a', 'a', 'a', 'e', 'a'] count: 5\")" }
    ]
  },
  {
    key: "text:11",
    cases: [
      { set: {"code": "123"}, label: "code = \"123\"" },
      { set: {"code": "a1b2c"}, label: "code = \"a1b2c\"" }
    ],
    good: [
      "import re\ncode = \"x7-y8\"\nchars = re.findall(\"[^0-9]\", code)\nprint(\"non-digits:\", chars, \"count:\", len(chars))"
    ],
    bad: [
      { name: "prints the shown characters", code: "import re\ncode = \"x7-y8\"\nchars = re.findall(\"[^0-9]\", code)\nprint(\"non-digits: ['x', '-', 'y'] count: 3\")" }
    ]
  },
  {
    key: "text:14",
    cases: [
      { set: {"quotation": "ab ac abb"}, label: "quotation = \"ab ac abb\"" },
      { set: {"quotation": "zzz"}, label: "quotation = \"zzz\"" }
    ],
    good: [
      "import re\nquotation = \"ab abb abbb ac\"\nmatches = re.findall(\"ab*\", quotation)\nprint(\"matches:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown matches", code: "import re\nquotation = \"ab abb abbb ac\"\nmatches = re.findall(\"ab*\", quotation)\nprint(\"matches: ['ab', 'abb', 'abbb', 'a'] count: 4\")" }
    ]
  },
  {
    key: "text:15",
    cases: [
      { set: {"refrain": "1234"}, label: "refrain = \"1234\"" },
      { set: {"refrain": "12 345 6789 000"}, label: "refrain = \"12 345 6789 000\"" }
    ],
    good: [
      "import re\nrefrain = \"7 123 45 6789\"\nmatches = re.findall(\"[0-9]{3}\", refrain)\nprint(\"three digits:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown matches", code: "import re\nrefrain = \"7 123 45 6789\"\nmatches = re.findall(\"[0-9]{3}\", refrain)\nprint(\"three digits: ['123', '678'] count: 2\")" }
    ]
  },
  {
    key: "text:16",
    cases: [
      { set: {"verse": "1 22 333 4444 55555"}, label: "verse = \"1 22 333 4444 55555\"" },
      { set: {"verse": "7"}, label: "verse = \"7\"" }
    ],
    good: [
      "import re\nverse = \"a 12 b 345 c 6789\"\nmatches = re.findall(\"[0-9]{2,4}\", verse)\nprint(\"two to four digits:\", matches, \"count:\", len(matches))"
    ],
    bad: [
      { name: "prints the shown matches", code: "import re\nverse = \"a 12 b 345 c 6789\"\nmatches = re.findall(\"[0-9]{2,4}\", verse)\nprint(\"two to four digits: ['12', '345', '6789'] count: 3\")" }
    ]
  },
  {
    key: "text:21",
    cases: [
      { set: {"stanza": "item mango"}, label: "stanza = \"item mango\"" },
      { set: {"stanza": "an item plum"}, label: "stanza = \"an item plum\"" }
    ],
    good: [
      "import re\nstanza = \"item quince\"\nm = re.search(\"item ([a-z]+)\", stanza)\nprint(\"whole:\", m.group())\nprint(\"captured:\", m.group(1))"
    ],
    bad: [
      { name: "prints the shown word", code: "import re\nstanza = \"item quince\"\nm = re.search(\"item ([a-z]+)\", stanza)\nprint(\"whole: item quince\")\nprint(\"captured: quince\")" }
    ]
  },
  {
    key: "text:22",
    cases: [
      { set: {"chorus": "AB-12"}, label: "chorus = \"AB-12\"" },
      { set: {"chorus": "ref Q-5"}, label: "chorus = \"ref Q-5\"" }
    ],
    good: [
      "import re\nchorus = \"ref XY-77\"\nm = re.search(\"([A-Z]+)-([0-9]+)\", chorus)\nprint(\"groups:\", m.groups())\nprint(\"first:\", m.group(1))\nprint(\"second:\", m.group(2))"
    ],
    bad: [
      { name: "prints the shown groups", code: "import re\nchorus = \"ref XY-77\"\nm = re.search(\"([A-Z]+)-([0-9]+)\", chorus)\n_ = (m.group(1), m.group(2))\nprint(\"groups: ('xy', '77')\")\nprint(\"first: xy\")\nprint(\"second: 77\")" }
    ]
  },
  {
    key: "text:23",
    cases: [
      { set: {"letter": "run 2h 5m"}, label: "letter = \"run 2h 5m\"" },
      { set: {"letter": "sit 12h 30m"}, label: "letter = \"sit 12h 30m\"" }
    ],
    good: [
      "import re\nletter = \"walk 1h 45m\"\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", letter)\nprint(\"hours:\", m.group(\"hours\"))\nprint(\"minutes:\", m.group(\"minutes\"))"
    ],
    bad: [
      { name: "prints the shown times", code: "import re\nletter = \"walk 1h 45m\"\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", letter)\n_ = m.group(\"hours\")\nprint(\"hours: 1\")\nprint(\"minutes: 45\")" }
    ]
  },
  {
    key: "text:25",
    cases: [
      { set: {"postcard": "ride 2h 7m"}, label: "postcard = \"ride 2h 7m\"" },
      { set: {"postcard": "go 10h 0m"}, label: "postcard = \"go 10h 0m\"" }
    ],
    good: [
      "import re\npostcard = \"walk 1h 45m\"\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", postcard)\nparts = m.groupdict()\nprint(\"dict:\", parts)\nprint(\"hours:\", parts[\"hours\"])\nprint(\"minutes:\", parts[\"minutes\"])"
    ],
    bad: [
      { name: "prints the shown dict", code: "import re\npostcard = \"walk 1h 45m\"\nm = re.search(\"(?P<hours>[0-9]+)h (?P<minutes>[0-9]+)m\", postcard)\nparts = m.groupdict()\nprint(\"dict: {'hours': '1', 'minutes': '45'}\")\nprint(\"hours: 1\")\nprint(\"minutes: 45\")" }
    ]
  },
  {
    key: "text:26",
    cases: [
      { set: {"telegram": "red;blue,green"}, label: "telegram = \"red;blue,green\"" },
      { set: {"telegram": "one"}, label: "telegram = \"one\"" }
    ],
    good: [
      "import re\ntelegram = \"crimson; green, indigo;yellow\"\nparts = re.split(\"[,;]\\s*\", telegram)\nprint(\"parts:\", parts, \"count:\", len(parts))"
    ],
    bad: [
      { name: "prints the shown parts", code: "import re\ntelegram = \"crimson; green, indigo;yellow\"\nparts = re.split(\"[,;]\\s*\", telegram)\nprint(\"parts: ['crimson', 'green', 'indigo', 'yellow'] count: 4\")" }
    ]
  },
  {
    key: "text:27",
    cases: [
      { set: {"text": "amber 7, rose 21"}, label: "text = \"amber 7, rose 21\"" },
      { set: {"text": "gold 1 blue"}, label: "text = \"gold 1 blue\"" }
    ],
    good: [
      "import re\ntext = \"scarlet 12, teal 3; green\"\nprint(\"split:\", re.split(\"[0-9]+\", text))\nprint(\"findall:\", re.findall(\"[a-z]+\", text))"
    ],
    bad: [
      { name: "prints the shown lists", code: "import re\ntext = \"scarlet 12, teal 3; green\"\n_ = re.split(\"[0-9]+\", text)\n_ = re.findall(\"[a-z]+\", text)\nprint(\"split: ['scarlet ', ', teal ', '; green']\")\nprint(\"findall: ['scarlet', 'teal', 'green']\")" }
    ]
  },
  {
    key: "text:28",
    cases: [
      { set: {"memo": "x   y  z"}, label: "memo = \"x   y  z\"" },
      { set: {"memo": "one    two"}, label: "memo = \"one    two\"" }
    ],
    good: [
      "import re\nmemo = \"a  b   c    d\"\nbefore = len(memo)\nclean = re.sub(r\"\\s+\", \" \", memo)\nprint(\"before length:\", before)\nprint(\"after length:\", len(clean))\nprint(\"after:\", repr(clean))"
    ],
    bad: [
      { name: "prints the shown lengths", code: "import re\nmemo = \"a  b   c    d\"\nbefore = len(memo)\nclean = re.sub(r\"\\s+\", \" \", memo)\n_ = (len(clean), repr(clean))\nprint(\"before length: 13\")\nprint(\"after length: 7\")\nprint(\"after: 'a b c d'\")" }
    ]
  },
  {
    key: "text:29",
    cases: [
      { set: {"phone": "123-45-6789"}, label: "phone = \"123-45-6789\"" },
      { set: {"phone": "no-dashes"}, label: "phone = \"no-dashes\"" }
    ],
    good: [
      "import re\nphone = \"555-987-6543\"\ndigits = re.sub(\"-\", \"\", phone)\nprint(\"before:\", phone)\nprint(\"after:\", digits)\nprint(\"length:\", len(digits))"
    ],
    bad: [
      { name: "prints the shown number", code: "import re\nphone = \"555-987-6543\"\ndigits = re.sub(\"-\", \"\", phone)\nprint(\"before: 555-987-6543\")\nprint(\"after: 5559876543\")\nprint(\"length: 10\")" }
    ]
  },
  {
    key: "text:31",
    cases: [
      { set: {"sentence": "box 10 and 5 and 100"}, label: "sentence = \"box 10 and 5 and 100\"" },
      { set: {"sentence": "no numbers here"}, label: "sentence = \"no numbers here\"" }
    ],
    good: [
      "import re\nsentence = \"Room 7 has 14 seats and 2 windows\"\nnumbers = re.findall(\"[0-9]+\", sentence)\nmessage = 0\nfor n in numbers:\n    message += int(n)\nprint(\"numbers:\", numbers, \"count:\", len(numbers), \"sum:\", message)"
    ],
    bad: [
      { name: "prints the shown numbers and sum", code: "import re\nsentence = \"Room 7 has 14 seats and 2 windows\"\nnumbers = re.findall(\"[0-9]+\", sentence)\nmessage = 0\nfor n in numbers:\n    message += int(n)\nprint(\"numbers: ['7', '14', '2'] count: 3 sum: 23\")" }
    ]
  },
  {
    key: "text:35",
    cases: [
      { set: {"cable": ["ref 8", "order 5", "call me", "order 77"]}, label: "cable with an order in the second row" },
      { set: {"cable": ["ref 8", "call me"]}, label: "cable with no order rows" }
    ],
    good: [
      "import pandas as pd\ncable = [\"order 12\", \"call me\", \"order 345\", \"ref 9\"]\ntable = pd.DataFrame({\"text\": cable})\nprint(\"orders only:\")\nprint(table[table[\"text\"].str.contains(\"order\")])\ntable[\"number\"] = table[\"text\"].str.extract(\"([0-9]+)\")\nprint(\"with number:\")\nprint(table)"
    ],
    bad: [
      { name: "prints the shown table for any cable", code: "import pandas as pd\ncable = [\"order 12\", \"call me\", \"order 345\", \"ref 9\"]\ntable = pd.DataFrame({\"text\": cable})\n_ = table[\"text\"].str.contains(\"order\")\n_ = table[\"text\"].str.extract(\"([0-9]+)\")\nprint(\"orders only:\")\nprint(\"text\")\nprint(\"0 order 12\")\nprint(\"2 order 345\")\nprint(\"with number:\")\nprint(\"text number\")\nprint(\"0 order 12 12\")\nprint(\"1 call me nan\")\nprint(\"2 order 345 345\")\nprint(\"3 ref 9 9\")" }
    ]
  },
  {
    key: "text:37",
    cases: [
      { set: {"report": ["Ann  Lee", "Bo Kim"], "phone": ["555.123.4567", "(555) 000 1111"]}, label: "two other rows" },
      { set: {"report": ["Cy  Dd"], "phone": ["12-34"]}, label: "one row with dashes" }
    ],
    good: [
      "import pandas as pd\nreport = [\"Mia Chen\", \"Leo Park\", \"Zoe Ali\"]\nphone = [\"555-111-2222\", \"(555) 333 4444\", \"555 666 7777\"]\ntable = pd.DataFrame({\"name\": report, \"phone\": phone})\nprint(\"before:\")\nprint(table)\ntable[\"name\"] = table[\"name\"].str.replace(r\"\\s+\", \" \", regex=True)\ntable[\"phone\"] = table[\"phone\"].str.replace(r\"[^0-9]\", \"\", regex=True)\nprint(\"after:\")\nprint(table)"
    ],
    bad: [
      { name: "prints the shown tables for any rows", code: "import pandas as pd\nreport = [\"Mia Chen\", \"Leo Park\", \"Zoe Ali\"]\nphone = [\"555-111-2222\", \"(555) 333 4444\", \"555 666 7777\"]\ntable = pd.DataFrame({\"name\": report, \"phone\": phone})\n_ = table[\"name\"].str.replace(r\"\\s+\", \" \", regex=True)\n_ = table[\"phone\"].str.replace(r\"[^0-9]\", \"\", regex=True)\nprint(\"before:\")\nprint(\"name phone\")\nprint(\"0 mia chen 555-111-2222\")\nprint(\"1 leo park (555) 333 4444\")\nprint(\"2 zoe ali 555 666 7777\")\nprint(\"after:\")\nprint(\"name phone\")\nprint(\"0 mia chen 5551112222\")\nprint(\"1 leo park 5553334444\")\nprint(\"2 zoe ali 5556667777\")" }
    ]
  },
  {
    key: "text:38",
    cases: [
      { set: {"text": "Row 10 ready; next 3"}, label: "text = \"Row 10 ready; next 3\"" },
      { set: {"text": "Code 404; retry; done 42"}, label: "text = \"Code 404; retry; done 42\"" }
    ],
    good: [
      "import re\ntext = \"Item 7 failed; code 4821\"\nnumbers = re.findall(\"[0-9]+\", text)\nparts = re.split(\";\\s*\", text)\nclean = re.sub(r\"\\s+\", \" \", \"a  b   c\")\nprint(\"numbers:\", numbers)\nprint(\"parts:\", parts)\nprint(\"clean:\", clean)"
    ],
    bad: [
      { name: "prints the shown lists", code: "import re\ntext = \"Item 7 failed; code 4821\"\nnumbers = re.findall(\"[0-9]+\", text)\n_ = re.split(\";\\s*\", text)\n_ = re.sub(r\"\\s+\", \" \", \"a  b   c\")\nprint(\"numbers: ['7', '4821']\")\nprint(\"parts: ['item 7 failed', 'code 4821']\")\nprint(\"clean: a b c\")" }
    ]
  },
  {
    key: "text:39",
    cases: [
      { set: {"bulletin": "red, blue, green, gold"}, label: "bulletin = \"red, blue, green, gold\"" },
      { set: {"bulletin": "solo"}, label: "bulletin = \"solo\"" }
    ],
    good: [
      "bulletin = \"rust, cobalt, green\"\nparts = bulletin.split(\", \")\nprint(\"plain split:\", parts)\nprint(\"parts:\", len(parts))\nprint(\"when not to use a regex: fixed separators are clearer with split() or a proper reader\")"
    ],
    bad: [
      { name: "prints the shown list", code: "bulletin = \"rust, cobalt, green\"\nparts = bulletin.split(\", \")\nprint(\"plain split: ['rust', 'cobalt', 'green']\")\nprint(\"parts: 3\")\nprint(\"when not to use a regex: fixed separators are clearer with split() or a proper reader\")" }
    ]
  },
{
  "key": "text:20",
  "cases": [
    {
      "set": {
        "pattern": "^[a-z]{2,4}$"
      },
      "label": "pattern = \"^[a-z]{2,4}$\""
    },
    {
      "set": {
        "pattern": "^[0-9]{1}$"
      },
      "label": "pattern = \"^[0-9]{1}$\""
    }
  ],
  "good": [
    "import re\npattern = \"^[0-9]{2,4}$\"\nfor value in [\"42\", \"4\", \"4821\", \"12345\"]:\n    print(f\"{value}:\", bool(re.search(pattern, value)))",
    "import re\npattern = \"^[0-9]{2,4}$\"\nresults = [(v, bool(re.search(pattern, v))) for v in [\"42\", \"4\", \"4821\", \"12345\"]]\nprint(\"\\n\".join(f\"{v}: {ok}\" for v, ok in results))"
  ],
  "bad": [
    {
      "name": "prints the shown results and keeps the pattern unused",
      "code": "import re\npattern = \"^[0-9]{2,4}$\"\nre.search(pattern, \"42\")\nprint(\"42: true\\n4: false\\n4821: true\\n12345: false\")"
    }
  ]
},
{
  "key": "text:33",
  "cases": [
    {
      "set": {
        "dispatch": [
          "Start 03/04/2026",
          "End 15/11/2027"
        ]
      },
      "label": "two other dates"
    },
    {
      "set": {
        "dispatch": [
          "Only 09/10/2025"
        ]
      },
      "label": "one line with one date"
    }
  ],
  "good": [
    "import re\ndispatch = [\"Start 01/02/2025\", \"End 28/12/2025\"]\ndates = []\nfor line in dispatch:\n    for day, month, year in re.findall(\"([0-9]{2})/([0-9]{2})/([0-9]{4})\", line):\n        dates.append(\"-\".join([year, month, day]))\nprint(\"dates:\", dates, \"count:\", len(dates), \"first:\", dates[0])",
    "import re\ndispatch = [\"Start 01/02/2025\", \"End 28/12/2025\"]\npattern = \"([0-9]{2})/([0-9]{2})/([0-9]{4})\"\ndates = [\"-\".join([y, m, d]) for line in dispatch for d, m, y in re.findall(pattern, line)]\nprint(\"dates:\", dates, \"count:\", len(dates), \"first:\", dates[0])"
  ],
  "bad": [
    {
      "name": "finds one date but prints fixed results",
      "code": "import re\ndispatch = [\"Start 01/02/2025\", \"End 28/12/2025\"]\nre.findall(\"([0-9]{2})/([0-9]{2})/([0-9]{4})\", dispatch[0])\ndates = [\"-\".join([\"2025\", \"02\", \"01\"]), \"-\".join([\"2025\", \"12\", \"28\"])]\nprint(\"dates:\", dates, \"count:\", len(dates), \"first:\", dates[0])"
    }
  ]
}
];
