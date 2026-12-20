// Projects IV: six projects using regex, JSON, recursion, classes, dataclasses and Pandas.
// 24 lessons, a challenge after each of the first five projects, and the exit ticket last.
// Every lesson adds one item to the Projects IV reference tab.

export const PROJ4_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "emails and phones from messy text",
    "ref": {
      "title": "regex findall",
      "text": "findall(pattern, text) returns a list of every match in the text. \\w+ for an email and \\d{3}-\\d{4} for a phone number.",
      "code": "import re\nregister = \"Ada <ada@math.org> 555-0101\"\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", register)\nphones = re.findall(r\"\\d{3}-\\d{4}\", register)\nprint(emails, phones)",
      "line": "Findall(pattern, text) returns a list of every match in the text"
    },
    "lesson": {
      "lead": "Project 1 cleans a messy contact list. Start with the easiest fields: emails and phone numbers. Copied text has extra words around them, so use regex to find the shapes.",
      "steps": [
        "Import re and put the copied text in a string.",
        "Find emails with re.findall and a pattern for word@site.ext.",
        "Find phones with a pattern for three digits, a dash, four digits."
      ],
      "code": "import re\n\nroster = \"Ada <ada@math.org> 555-0101. Sam <sam@example.com> 555-0199.\"\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", roster)\nphones = re.findall(r\"\\d{3}-\\d{4}\", roster)\nprint(\"emails:\", emails)\nprint(\"phones:\", phones)",
      "tip": "findall gives you a list in the order the matches appear. The extra words and punctuation are ignored.",
      "output": "emails: ['ada@math.org', 'sam@example.com']\nphones: ['555-0101', '555-0199']"
    },
    "task": "Set {{v:briefing}} to {{s:\"write mina@leaf.org or theo@pond.net. call 555-0142 or 555-0188.\"}}. Use {{fn:re.findall}} with the email pattern and the phone pattern {{s:\"\\d{3}-\\d{4}\"}} to find every email and phone in {{v:briefing}}. Print {{s:\"emails:\"}} with {{v:emails}} and {{s:\"phones:\"}} with {{v:phones}}.\nThe output is:\n{{out:emails: ['mina@leaf.org', 'theo@pond.net']\\nphones: ['555-0142', '555-0188']}}",
    "expected": "emails: ['mina@leaf.org', 'theo@pond.net']\nphones: ['555-0142', '555-0188']",
    "hint": "Import re. Use re.findall with r\"[\\w.+-]+@[\\w.-]+\\.\\w+\" for emails and r\"\\d{3}-\\d{4}\" for phones. Print both labelled lists.",
    "require": {
      "re": /(?=[\s\S]*import\s+re)(?=[\s\S]*re\.findall)(?=[\s\S]*"emails:")(?=[\s\S]*"phones:")/,
      "message": "Use re.findall to collect the emails and phones, then print both labelled lists."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "names, emails and phone numbers",
    "ref": {
      "title": "pull three fields",
      "text": "Use one regex per field. Names are two capital words: [A-Z][a-z]+ [A-Z][a-z]+.",
      "code": "names = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", raw)\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", raw)\nphones = re.findall(r\"\\d{3}-\\d{4}\", raw)\nprint(names, emails, phones)",
      "line": "Use one regex per field"
    },
    "lesson": {
      "lead": "Now pull all three fields from one messy block: name, email and phone. Each field needs its own pattern. In clean sample text, the three lists line up in the same order.",
      "steps": [
        "Find names with a pattern for two capital words.",
        "Find emails and phones with the patterns from lesson 1.",
        "Print each list and check that the counts match."
      ],
      "code": "import re\n\nfolio = \"Ada Lovelace <ada@math.org> 555-0101. Sam Lee: sam@example.com 555-0199.\"\nnames = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", folio)\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", folio)\nphones = re.findall(r\"\\d{3}-\\d{4}\", folio)\nprint(\"names:\", names)\nprint(\"emails:\", emails)\nprint(\"phones:\", phones)",
      "tip": "Three fields, three lists. The name pattern only matches capital words, so it skips words like call and write.",
      "output": "names: ['Ada Lovelace', 'Sam Lee']\nemails: ['ada@math.org', 'sam@example.com']\nphones: ['555-0101', '555-0199']"
    },
    "task": "Set {{v:digest}} to {{s:\"Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191.\"}}. Use {{fn:re.findall}} with three patterns: bulletin of two capital words, emails, and phones. Print {{s:\"names:\"}} with {{v:bulletin}}, {{s:\"emails:\"}} with {{v:emails}}, and {{s:\"phones:\"}} with {{v:phones}}.\nThe output is:\n{{out:names: ['nora bell', 'eli stone']\\nemails: ['nora@bell.org', 'eli@stone.net']\\nphones: ['555-0120', '555-0191']}}",
    "expected": "names: ['nora bell', 'eli stone']\nemails: ['nora@bell.org', 'eli@stone.net']\nphones: ['555-0120', '555-0191']",
    "hint": "Names are two capital words: r\"[A-Z][a-z]+ [A-Z][a-z]+\". Reuse the email and phone patterns from lesson 1, then print all three lists.",
    "require": {
      "re": /(?=[\s\S]*import\s+re)(?=[\s\S]*re\.findall[\s\S]*re\.findall[\s\S]*re\.findall)(?=[\s\S]*"names:")(?=[\s\S]*"emails:")(?=[\s\S]*"phones:")/,
      "message": "Use one re.findall for each field, then print the three labelled lists."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "one Person class per contact",
    "ref": {
      "title": "Person class",
      "text": "Make a class Person with name, email and phone stored in __init__. A method line(self) returns one clean text line.",
      "code": "class Person:\n    def __init__(self, name, email, phone):\n        self.name = name\n        self.email = email\n        self.phone = phone\n    def line(self):\n        return f\"{self.name} | {self.email} | {self.phone}\"\nnote = Person(\"Ada\", \"ada@math.org\", \"555-0101\")\nprint(note.line())",
      "line": "Make a class Person with name, email and phone stored in __init__"
    },
    "lesson": {
      "lead": "Now store each contact as an object. Write a Person class with name, email and phone. Loop over the three lists together and make one Person for each contact.",
      "steps": [
        "Define class Person with __init__ for the three fields.",
        "Add a line method that returns name, email and phone with bars between them.",
        "Use zip to make one Person per contact and print each line."
      ],
      "code": "import re\n\nclass Person:\n    def __init__(self, name, email, phone):\n        self.name = name\n        self.email = email\n        self.phone = phone\n\n    def line(self):\n        return f\"{self.name} | {self.email} | {self.phone}\"\n\nchest = \"Ada Lovelace <ada@math.org> 555-0101. Sam Lee: sam@example.com 555-0199.\"\nnames = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", chest)\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", chest)\nphones = re.findall(r\"\\d{3}-\\d{4}\", chest)\npeople = [Person(atlas, outline, draft) for atlas, outline, draft in zip(names, emails, phones)]\nprint(\"count:\", len(people))\nfor person in people:\n    print(person.line())",
      "tip": "zip stops at the shortest list. Here the three lists have the same length, so each person gets all three fields.",
      "output": "count: 2\nAda Lovelace | ada@math.org | 555-0101\nSam Lee | sam@example.com | 555-0199"
    },
    "task": "Define a class {{fn:Person}} whose {{fn:__init__}} stores {{v:name}}, {{v:email}} and {{v:phone}}. Add a {{fn:line}} method that returns the three fields separated by bars, like {{s:\"{self.name} | {self.email} | {self.phone}\"}}. For {{v:dossier}} set to {{s:\"Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191.\"}}, find names, emails and phones with {{fn:re.findall}}, build {{v:people}} with {{fn:zip}}, print {{s:\"count:\"}} with the length of {{v:people}}, then print each {{fn:person.line}}.\nThe output is:\n{{out:count: 2\\nnora bell | nora@bell.org | 555-0120\\neli stone | eli@stone.net | 555-0191}}",
    "expected": "count: 2\nnora bell | nora@bell.org | 555-0120\neli stone | eli@stone.net | 555-0191",
    "hint": "Store all three fields in __init__. In line, use an f-string with a bar between each field. Build each Person from the zipped lists, then print the count and every line.",
    "require": {
      "re": /(?=[\s\S]*class\s+Person)(?=[\s\S]*def\s+__init__\(self,\s*name,\s*email,\s*phone\))(?=[\s\S]*def\s+line\(self\))(?=[\s\S]*zip\(names,\s*emails,\s*phones\))(?=[\s\S]*"count:")/,
      "message": "Write the Person class with line(), build people with zip, and print the count and each line."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "print contacts in a fixed order",
    "ref": {
      "title": "sort contacts",
      "text": "Messy text can list people in any order. Print the contacts in a fixed order: sort the Person objects by name. Use name.lower() so capital letters do not change the order.",
      "code": "people = [Person(\"Sam Lee\", \"sam@example.com\", \"555-0199\"), Person(\"Ada Lovelace\", \"ada@math.org\", \"555-0101\")]\nfor p in sorted(people, key=lambda p: p.name.lower()):\n    print(p.line())",
      "line": "Messy text can list people in any order"
    },
    "lesson": {
      "lead": "Messy text can list people in any order. Print the contacts in a fixed order: sort the Person objects by name. Use name.lower() so capital letters do not change the order.",
      "steps": [
        "Parse the messy text into Person objects as in lesson 3.",
        "Sort the list with sorted and key=lambda p: p.name.lower().",
        "Print one clean line per person."
      ],
      "code": "import re\n\nclass Person:\n    def __init__(self, name, email, phone):\n        self.name = name\n        self.email = email\n        self.phone = phone\n\n    def line(self):\n        return f\"{self.name} | {self.email} | {self.phone}\"\n\nmy_digest = \"Sam Lee: sam@example.com 555-0199. Ada Lovelace <ada@math.org> 555-0101.\"\nmy_bulletin = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", my_digest)\nemails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", my_digest)\nphones = re.findall(r\"\\d{3}-\\d{4}\", my_digest)\npeople = [Person(my_invoice, my_ledger, p) for my_invoice, my_ledger, p in zip(my_bulletin, emails, phones)]\nfor person in sorted(people, key=lambda p: p.name.lower()):\n    print(person.line())",
      "tip": "sorted returns a new list. The original people list keeps its first order.",
      "output": "Ada Lovelace | ada@math.org | 555-0101\nSam Lee | sam@example.com | 555-0199"
    },
    "task": "Reuse the {{fn:Person}} class from the previous lesson. Parse {{v:review}} set to {{s:\"Eli Stone: eli@stone.net 555-0191. Nora Bell <nora@bell.org> 555-0120.\"}} into {{v:people}}, sort them by lowercase name with {{fn:sorted}}, and print each {{fn:person.line}}.\nThe output is:\n{{out:eli stone | eli@stone.net | 555-0191\\nnora bell | nora@bell.org | 555-0120}}",
    "expected": "eli stone | eli@stone.net | 555-0191\nnora bell | nora@bell.org | 555-0120",
    "hint": "Use key=lambda p: p.name.lower() inside sorted. Eli Stone comes before Nora Bell in the raw text, so sorting must put Nora Bell first.",
    "require": {
      "re": /(?=[\s\S]*class\s+Person)(?=[\s\S]*re\.findall)(?=[\s\S]*sorted\(people,\s*key=lambda\s+p:\s*p\.name\.lower\(\)\))(?=[\s\S]*print\(person\.line\(\)\))/,
      "message": "Parse the text into Person objects, sort by lowercase name, and print each line."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "noisy contacts to sorted people",
    "intro": "No new words. Turn your own noisy contact text into sorted Person objects.",
    "task": "Write your own noisy contact text with three people. Give each person a name of two capitalised words, an email, and a phone shaped like {{s:\"555-0143\"}}, like {{s:\"Zara Quinn <zara@quinn.org> 555-0143\"}}. Write a function {{fn:clean_contacts}} that finds every name, email and phone with {{fn:re.findall}}, builds {{fn:Person}} objects with {{fn:zip}}, and returns them sorted by lowercase name. Give {{fn:Person}} a {{fn:line}} method that returns name, email and phone separated by bars. Pick your own names, emails and phones, print each person line, print {{s:\"count:\"}} with the number of people, and print {{s:\"What you built: three contacts sorted by name from noisy text\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+re)(?=[\s\S]*class\s+Person)(?=[\s\S]*def\s+clean_contacts\s*\()(?=[\s\S]*re\.findall)(?=[\s\S]*zip\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*def\s+line\s*\()/,
      "message": "Write Person with line(), clean_contacts with re.findall, zip and sorted."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "a saved JSON response",
    "ref": {
      "title": "json.loads",
      "text": "A saved API answer is JSON text. loads(text) to turn it into dicts and lists.",
      "code": "import json\nfeed_text = \"\"\"{\"order\": \"A-104\", \"customer\": \"Ada\", \"items\": [{\"name\": \"pen\", \"qty\": 3, \"price\": 2.5}]}\"\"\"\nmy_logbook = json.loads(feed_text)\nprint(my_logbook[\"order\"])\nprint(len(my_logbook[\"items\"]))",
      "line": "A saved API answer is JSON text"
    },
    "lesson": {
      "lead": "Project 2 reads a saved order feed. The feed is a sample JSON response held in the code as a string. json.loads turns it into normal Python dicts and lists.",
      "steps": [
        "Import json and store the sample response in a string.",
        "Call json.loads on the string to get a dict.",
        "Print the order name, the customer and the number of items."
      ],
      "code": "import json\n\nfeed_text = \"\"\"\n{\"order\": \"A-104\", \"customer\": \"Ada\", \"items\": [\n  {\"name\": \"pen\", \"qty\": 3, \"price\": 2.5},\n  {\"name\": \"book\", \"qty\": 1, \"price\": 12.0}\n]}\n\"\"\"\nmy_roster = json.loads(feed_text)\nprint(\"order:\", my_roster[\"order\"])\nprint(\"customer:\", my_roster[\"customer\"])\nprint(\"items:\", len(my_roster[\"items\"]))\nprint(\"first item:\", my_roster[\"items\"][0][\"name\"])",
      "tip": "JSON looks like Python dicts and lists, but it is text until you call json.loads.",
      "output": "order: A-104\ncustomer: Ada\nitems: 2\nfirst item: pen"
    },
    "task": "Set {{v:feed_text}} to JSON text for order {{s:\"T-310\"}} from customer {{s:\"Mina\"}} with two items named {{s:\"tea\"}} and {{s:\"cake\"}}. Parse it with {{fn:json.loads}}. Print {{s:\"order:\"}} with the order, {{s:\"customer:\"}} with the customer, {{s:\"items:\"}} with the number of items, and {{s:\"first:\"}} with the first item name.\nThe output is:\n{{out:order: t-310\\ncustomer: mina\\nitems: 2\\nfirst: tea}}",
    "expected": "order: t-310\ncustomer: mina\nitems: 2\nfirst: tea",
    "hint": "Put the JSON text in feed_text. json.loads turns it into a dictionary. Read data[\"order\"], data[\"customer\"], len(data[\"items\"]) and the first item name.",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*json\.loads\(feed_text\))(?=[\s\S]*data\["order"\])(?=[\s\S]*data\["customer"\])(?=[\s\S]*len\(data\["items"\]\))(?=[\s\S]*"first:")/,
      "message": "Parse the JSON text with json.loads, then print the order, customer, item count and first item name."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "total each order item",
    "ref": {
      "title": "total per item",
      "text": "Each item in data[\"items\"] is a dict with name, qty and price. A loop reads each item and computes total = qty * price.",
      "code": "for item in data[\"items\"]:\n    qty = item[\"qty\"]\n    price = item[\"price\"]\n    total = qty * price\n    print(item[\"name\"], \"x\", qty, \"=\", round(total, 2))",
      "line": "Each item in data[\"items\"] is a dict with name, qty and price"
    },
    "lesson": {
      "lead": "Now loop over the items in the parsed feed. For each item, multiply qty by price and print one line with the name and the item total.",
      "steps": [
        "Parse the feed with json.loads as in lesson 6.",
        "Loop over data[\"items\"].",
        "Read qty and price from each item, multiply them, and print the line."
      ],
      "code": "import json\n\nfeed_text = \"\"\"\n{\"order\": \"A-104\", \"customer\": \"Ada\", \"items\": [\n  {\"name\": \"pen\", \"qty\": 3, \"price\": 2.5},\n  {\"name\": \"book\", \"qty\": 1, \"price\": 12.0}\n]}\n\"\"\"\ndata = json.loads(feed_text)\nfor item in data[\"items\"]:\n    qty = item[\"qty\"]\n    price = item[\"price\"]\n    total = qty * price\n    print(item[\"name\"], \"x\", qty, \"=\", round(total, 2))",
      "tip": "round(total, 2) keeps money amounts to two decimal places in the print line.",
      "output": "pen x 3 = 7.5\nbook x 1 = 12.0"
    },
    "task": "Set {{v:feed_text}} to JSON for an order with items {{s:\"cake\"}} with qty {{n:2}} and price {{n:4.5}}, and {{s:\"tea\"}} with qty {{n:3}} and price {{n:2.0}}. Parse it with {{fn:json.loads}} and loop over the items. For each item, print its name, {{s:\"x\"}}, its qty, {{s:\"=\"}} and its total rounded to two places.\nThe output is:\n{{out:cake x 2 = 9.0\\ntea x 3 = 6.0}}",
    "expected": "cake x 2 = 9.0\ntea x 3 = 6.0",
    "hint": "Inside the loop read qty and price from the item, multiply them, and print the name, x, qty, equals sign and round(qty * price, 2).",
    "require": {
      "re": /(?=[\s\S]*json\.loads\(feed_text\))(?=[\s\S]*for\s+item\s+in\s+data\["items"\]\s*:)(?=[\s\S]*item\["qty"\])(?=[\s\S]*item\["price"\])(?=[\s\S]*round\()/,
      "message": "Loop over the parsed items and print one line per item with its qty and rounded total."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "missing fields with get and a default",
    "ref": {
      "title": "get and default",
      "text": "get(\"qty\", 1) returns qty if the key is there, and 1 if it is missing. get(\"price\", 0) returns 0 for a missing price.",
      "code": "qty = item.get(\"qty\", 1)\nprice = item.get(\"price\", 0)\ntotal = qty * price\ngrand = grand + total",
      "line": "Get(\"qty\", 1) returns qty if the key is there, and 1 if it is missing"
    },
    "lesson": {
      "lead": "A real feed may miss a field. Do not let that stop the report. Use item.get with a default for qty and price, add each total to a grand total, and print both.",
      "steps": [
        "Use item.get(\"qty\", 1) and item.get(\"price\", 0).",
        "Start grand = 0 before the loop and add each item total.",
        "Print one line per item, then the grand total."
      ],
      "code": "import json\n\nfeed_text = \"\"\"\n{\"order\": \"A-104\", \"customer\": \"Ada\", \"items\": [\n  {\"name\": \"pen\", \"qty\": 3, \"price\": 2.5},\n  {\"name\": \"book\", \"qty\": 1},\n  {\"name\": \"bag\", \"price\": 4.0}\n]}\n\"\"\"\nmy_journal = json.loads(feed_text)\ngrand = 0\nfor item in my_journal[\"items\"]:\n    qty = item.get(\"qty\", 1)\n    price = item.get(\"price\", 0)\n    total = qty * price\n    grand = grand + total\n    print(item.get(\"name\", \"unknown\"), \"x\", qty, \"=\", round(total, 2))\nprint(\"grand total:\", round(grand, 2))",
      "tip": "The default qty is 1 and the default price is 0. A missing price adds 0, and a missing qty counts as one item.",
      "output": "pen x 3 = 7.5\nbook x 1 = 0\nbag x 1 = 4.0\ngrand total: 11.5"
    },
    "task": "Use a JSON feed with items {{s:\"pen\"}} qty {{n:4}} price {{n:1.5}}, {{s:\"book\"}} qty {{n:2}} with no price, and {{s:\"bag\"}} with no qty and price {{n:6.0}}. Parse it with {{fn:json.loads}}. Loop with {{fn:item.get}} defaults of {{n:1}} for qty and {{n:0}} for price. Print each item line, add each total to {{v:grand}}, then print {{s:\"grand total:\"}} with the rounded grand total.\nThe output is:\n{{out:pen x 4 = 6.0\\nbook x 2 = 0\\nbag x 1 = 6.0\\ngrand total: 12.0}}",
    "expected": "pen x 4 = 6.0\nbook x 2 = 0\nbag x 1 = 6.0\ngrand total: 12.0",
    "hint": "Put qty = item.get(\"qty\", 1) and price = item.get(\"price\", 0) inside the loop. Add each total to grand before you print it, and use get for the name too.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\(feed_text\))(?=[\s\S]*item\.get\("qty",\s*1\))(?=[\s\S]*item\.get\("price",\s*0\))(?=[\s\S]*grand\s*=\s*grand\s*\+\s*total)(?=[\s\S]*"grand total:")/,
      "message": "Use get with defaults for qty and price, add each total to grand, and print the item lines and grand total."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "an order report class",
    "ref": {
      "title": "OrderReport class",
      "text": "A report class keeps the parsed order, customer and items together. item_lines returns one text line per item using get defaults.",
      "code": "class OrderReport:\n    def __init__(self, order, customer, items):\n        self.order = order\n        self.customer = customer\n        self.items = items\n    def grand_total(self):\n        total = 0\n        for item in self.items:\n            total = total + item.get(\"qty\", 1) * item.get(\"price\", 0)\n        return total",
      "line": "A report class keeps the parsed order, customer and items together"
    },
    "lesson": {
      "lead": "Put the report in a small class. It takes the order name, customer and items from the parsed feed. Methods print the item lines and return the grand total.",
      "steps": [
        "Define class OrderReport with __init__ storing order, customer and items.",
        "Add item_lines(self) returning one formatted line per item, with get defaults.",
        "Add grand_total(self) that sums the same item totals."
      ],
      "code": "import json\n\nclass OrderReport:\n    def __init__(self, order, customer, items):\n        self.order = order\n        self.customer = customer\n        self.items = items\n\n    def item_lines(self):\n        lines = []\n        for item in self.items:\n            qty = item.get(\"qty\", 1)\n            price = item.get(\"price\", 0)\n            lines.append(f\"{item.get('name', 'unknown')} x {qty} = {round(qty * price, 2)}\")\n        return lines\n\n    def grand_total(self):\n        total = 0\n        for item in self.items:\n            total = total + item.get(\"qty\", 1) * item.get(\"price\", 0)\n        return total\n\nfeed_text = \"\"\"\n{\"order\": \"A-104\", \"customer\": \"Ada\", \"items\": [\n  {\"name\": \"pen\", \"qty\": 3, \"price\": 2.5},\n  {\"name\": \"book\", \"qty\": 1}\n]}\n\"\"\"\nmy_docket = json.loads(feed_text)\nreport = OrderReport(my_docket[\"order\"], my_docket[\"customer\"], my_docket[\"items\"])\nprint(f\"order: {report.order} for {report.customer}\")\nfor line in report.item_lines():\n    print(line)\nprint(\"grand total:\", round(report.grand_total(), 2))",
      "tip": "Both methods use the same get defaults, so the lines and the grand total always agree.",
      "output": "order: A-104 for Ada\npen x 3 = 7.5\nbook x 1 = 0\ngrand total: 7.5"
    },
    "task": "Define a class {{fn:OrderReport}} that stores {{v:order}}, {{v:customer}} and {{v:memo}}. Give it {{fn:item_lines}} returning one formatted line per item with safe defaults, and {{fn:grand_total}} returning the sum of qty times price. Parse a feed for order {{s:\"K-210\"}} and customer {{s:\"Owen\"}} with memo {{s:\"tea\"}} qty {{n:3}} price {{n:2.0}}, and {{s:\"cup\"}} qty {{n:2}} price {{n:5.0}}. Make {{v:report}}, print {{s:\"order:\"}} with the order, {{s:\"customer:\"}} with the customer, each line from {{fn:report.item_lines}}, and {{s:\"grand total:\"}} with the rounded total.\nThe output is:\n{{out:order: k-210 customer: owen\\ntea x 3 = 6.0\\ncup x 2 = 10.0\\ngrand total: 16.0}}",
    "expected": "order: k-210 customer: owen\ntea x 3 = 6.0\ncup x 2 = 10.0\ngrand total: 16.0",
    "hint": "In item_lines, append one f-string per item. In grand_total, add item.get(\"qty\", 1) * item.get(\"price\", 0) to total. Print the header on one line with order and customer.",
    "require": {
      "re": /(?=[\s\S]*class\s+OrderReport)(?=[\s\S]*def\s+item_lines\(self\))(?=[\s\S]*def\s+grand_total\(self\))(?=[\s\S]*item\.get\("qty",\s*1\))(?=[\s\S]*item\.get\("price",\s*0\))(?=[\s\S]*report\.item_lines\(\))(?=[\s\S]*report\.grand_total\(\))(?=[\s\S]*"grand total:")/,
      "message": "Write the OrderReport class with item_lines and grand_total, parse the feed, build the report, and print the header, lines and total."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "saved order report with defaults",
    "intro": "No new words. Parse your own order JSON and report with safe defaults.",
    "task": "Set {{v:feed}} to your own JSON text with an order code, a customer name, and an {{s:\"items\"}} list of at least two objects. Some items have {{s:\"qty\"}} and some do not; some have {{s:\"price\"}} and some do not. Define class {{fn:OrderReport}} that stores {{v:order}}, {{v:customer}} and {{v:items}}. Give it {{fn:item_lines}} returning one line per item shaped {{s:\"name x qty = total\"}} with qty defaulting to {{n:1}} and price defaulting to {{n:0}}, and {{fn:grand_total}} returning the sum of all item totals. Parse {{v:feed}} with {{fn:json.loads}}, make {{v:report}} with {{fn:OrderReport}}, print {{s:\"order:\"}} with the order, {{s:\"customer:\"}} with the customer, each line from {{fn:report.item_lines}}, {{s:\"grand total:\"}} with the total, then print {{s:\"What you built: an order report with safe defaults from saved JSON\"}}. Pick your own order, customer, items and prices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*class\s+OrderReport)(?=[\s\S]*def\s+item_lines)(?=[\s\S]*\.get\s*\(\s*["']qty["']\s*,\s*1\s*\))(?=[\s\S]*\.get\s*\(\s*["']price["']\s*,\s*0)(?=[\s\S]*def\s+grand_total)(?=[\s\S]*json\.loads)/,
      "message": "Write OrderReport with item_lines, get defaults for qty and price, grand_total and json.loads."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a hidden mine grid",
    "ref": {
      "title": "a grid of mines",
      "text": "A small board is a grid of cells. A set stores the mine positions, and every cell starts hidden as a question mark.",
      "code": "mines = {(0, 3), (3, 0)}\nboard = [[\"?\" for my_shipment in range(4)] for my_batch in range(4)]",
      "line": "A small board is a grid of cells"
    },
    "lesson": {
      "lead": "Project 3 is Minesweeper-lite. Start with a small hidden grid and a set of mine positions.",
      "steps": [
        "Make a 4 by 4 board of question marks.",
        "Store two mines in a set.",
        "Print the board rows and the mine count."
      ],
      "code": "mines = {(0, 3), (3, 0)}\nmy_voucher = 4\nboard = [[\"?\" for my_ticket in range(my_voucher)] for my_parcel in range(my_voucher)]\nfor row in board:\n    print(\" \".join(row))\nprint(\"mines:\", len(mines))",
      "tip": "Each row is a list of cells. The set makes it quick to check whether a cell holds a mine.",
      "output": "? ? ? ?\n? ? ? ?\n? ? ? ?\n? ? ? ?\nmines: 2"
    },
    "task": "Make a {{n:3}} by {{n:3}} board of {{s:\"?\"}} cells. Store mines at row {{n:0}}, column {{n:2}} and row {{n:2}}, column {{n:0}} in a set, print the board rows with {{fn:print}}, then print the mine count: {{out:? ? ?\\n? ? ?\\n? ? ?\\nmines: 2}}",
    "expected": "? ? ?\n? ? ?\n? ? ?\nmines: 2",
    "hint": "Build the board with a list of rows, print each row with join, then print len(mines).",
    "require": {
      "re": /(?=[\s\S]*for\s+row\s+in\s+board)(?=[\s\S]*len\s*\(\s*mines\s*\))/,
      "message": "Print each board row and print len(mines) for the mine count."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "count nearby mines",
    "ref": {
      "title": "count nearby mines",
      "text": "For a safe cell, check its eight neighbours and count how many are in the mines set.",
      "code": "my_folder = sum((r + dr, c + dc) in mines for dr in (-1, 0, 1) for dc in (-1, 0, 1) if dr != 0 or dc != 0)",
      "line": "For a safe cell, check its eight neighbours and count how many are in the mines set"
    },
    "lesson": {
      "lead": "Now count how many mines touch each cell. A number tells the player how many mines hide in the eight neighbours.",
      "steps": [
        "Make a 3 by 3 board with mines at row 0, column 2 and row 2, column 0.",
        "For each mine, append a star; for each safe cell, count mines in its eight neighbours.",
        "Print each row of the count board."
      ],
      "code": "mines = {(0, 2), (2, 0)}\nmy_bundle = 3\nfor my_crate in range(my_bundle):\n    row = []\n    for my_chest in range(my_bundle):\n        if (my_crate, my_chest) in mines:\n            row.append(\"*\")\n        else:\n            my_tray = 0\n            for dr in (-1, 0, 1):\n                for dc in (-1, 0, 1):\n                    if (dr != 0 or dc != 0) and (my_crate + dr, my_chest + dc) in mines:\n                        my_tray += 1\n            row.append(str(my_tray))\n    print(\" \".join(row))",
      "tip": "Check all eight neighbour offsets but skip the cell itself. A mine cell shows a star instead of a count.",
      "output": "0 1 *\n1 2 1\n* 1 0"
    },
    "task": "Set {{v:size}} = {{n:4}} and {{v:mines}} = [({{n:0}}, {{n:3}}), ({{n:3}}, {{n:0}})]. For each cell print {{s:\"*\"}} when it is a mine; otherwise count the mines in its eight neighbours with the offset loops and print the count. Print every row. Output: {{out:0 0 1 *\\n0 0 1 1\\n1 1 0 0\\n* 1 0 0}}",
    "expected": "0 0 1 *\n0 0 1 1\n1 1 0 0\n* 1 0 0",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bsize\s*=\s*\d+)(?=[\s\S]*\bmines\s*=\s*\[)(?=[\s\S]*for\s+r\s+in\s+range\s*\(\s*size\s*\))(?=[\s\S]*for\s+c\s+in\s+range\s*\(\s*size\s*\))(?=[\s\S]*for\s+dr\s+in\s+)(?=[\s\S]*for\s+dc\s+in\s+)(?=[\s\S]*in\s+mines)(?=[\s\S]*print\s*\()/,
      "message": "Use the two offset loops over dr and dc and count neighbours in mines."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "open the empty area",
    "ref": {
      "title": "recursive reveal",
      "text": "Open a safe cell. If no mine is nearby, call reveal on each neighbour so the empty area opens in one pick.",
      "code": "def reveal(main_briefing, main_digest):\n    if (main_briefing, main_digest) in mines or board[main_briefing][main_digest] != \"?\":\n        return\n    ...",
      "line": "Open a safe cell"
    },
    "lesson": {
      "lead": "A pick should open more than one cell. When a cell has no nearby mines, reveal opens its neighbours too, using recursion.",
      "steps": [
        "Set the 4 by 4 mines and build the counts table with nearby.",
        "Define reveal: stop on a mine or open cell; write a dot for zero and recurse on neighbours; write a number otherwise.",
        "Call reveal for row 0, column 0 and print the board rows."
      ],
      "code": "mines = {(0, 3), (3, 0)}\nmy_atlas = 4\nboard = [[\"?\" for my_outline in range(my_atlas)] for row in range(my_atlas)]\n\ndef nearby(my_draft, my_sketch, mines):\n    my_note = 0\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if (dr != 0 or dc != 0) and (my_draft + dr, my_sketch + dc) in mines:\n                my_note += 1\n    return my_note\n\ncounts = {}\nfor my_draft in range(my_atlas):\n    for my_sketch in range(my_atlas):\n        if (my_draft, my_sketch) not in mines:\n            counts[(my_draft, my_sketch)] = nearby(my_draft, my_sketch, mines)\n\ndef reveal(my_draft, my_sketch):\n    if my_draft < 0 or my_draft >= my_atlas or my_sketch < 0 or my_sketch >= my_atlas:\n        return\n    if (my_draft, my_sketch) in mines or board[my_draft][my_sketch] != \"?\":\n        return\n    if counts[(my_draft, my_sketch)] == 0:\n        board[my_draft][my_sketch] = \".\"\n        for dr in (-1, 0, 1):\n            for dc in (-1, 0, 1):\n                if dr != 0 or dc != 0:\n                    reveal(my_draft + dr, my_sketch + dc)\n    else:\n        board[my_draft][my_sketch] = str(counts[(my_draft, my_sketch)])\n\nreveal(0, 0)\nfor row in board:\n    print(\" \".join(row))",
      "tip": "Recursion stops at numbered cells and mines. Only a zero cell asks its neighbours to open too.",
      "output": ". . 1 ?\n. . 1 1\n1 1 . .\n? 1 . ."
    },
    "task": "Set {{v:size}} = {{n:4}}, {{v:mines}} = [({{n:0}}, {{n:3}}), ({{n:2}}, {{n:1}}), ({{n:3}}, {{n:3}})] and {{v:start}} = ({{n:0}}, {{n:0}}). Build {{v:statement}} with {{fn:nearby}}, define {{fn:reveal}} to open a cell with no nearby mines and recurse on its neighbours, call reveal with start, and print the board rows. Output: {{out:. . 1 ?\\n1 1 2 ?\\n? ? ? ?\\n? ? ? ?}}",
    "expected": ". . 1 ?\n1 1 2 ?\n? ? ? ?\n? ? ? ?",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bsize\s*=\s*\d+)(?=[\s\S]*\bmines\s*=\s*\[)(?=[\s\S]*\bstart\s*=\s*\()(?=[\s\S]*\bstatement\s*=\s*\[)(?=[\s\S]*def\s+nearby\s*\()(?=[\s\S]*def\s+reveal\s*\()(?=[\s\S]*reveal\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define reveal with a recursive call on neighbouring cells, then call reveal with start and print the board."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the minesweeper game",
    "ref": {
      "title": "the minesweeper result",
      "text": "A game reads each pick, opens safe cells with reveal, shows the board one row at a time and prints a win or boom line.",
      "code": "for pick in picks:\n    reveal(pick[0], pick[1])\nfor row in board:\n    print(\" \".join(row))",
      "line": "A game reads each pick, opens safe cells with reveal, shows the board one row at a time and…"
    },
    "lesson": {
      "lead": "Finish Minesweeper-lite: take a list of picks, open safe cells, stop on a mine, show the board and print the result.",
      "steps": [
        "Set the mines and a picks list with row and column pairs.",
        "Loop over picks: boom on a mine, otherwise reveal the cell and print a safe line.",
        "Print the board rows and a win, boom or try-again line."
      ],
      "code": "mines = {(0, 3), (3, 0)}\nmain_bulletin = 4\nboard = [[\"?\" for main_dossier in range(main_bulletin)] for row in range(main_bulletin)]\n\ndef nearby(main_review, main_memo, mines):\n    main_statement = 0\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if (dr != 0 or dc != 0) and (main_review + dr, main_memo + dc) in mines:\n                main_statement += 1\n    return main_statement\n\ndef reveal(main_review, main_memo):\n    if main_review < 0 or main_review >= main_bulletin or main_memo < 0 or main_memo >= main_bulletin:\n        return\n    if (main_review, main_memo) in mines or board[main_review][main_memo] != \"?\":\n        return\n    if main_invoice[(main_review, main_memo)] == 0:\n        board[main_review][main_memo] = \".\"\n        for dr in (-1, 0, 1):\n            for dc in (-1, 0, 1):\n                if dr != 0 or dc != 0:\n                    reveal(main_review + dr, main_memo + dc)\n    else:\n        board[main_review][main_memo] = str(main_invoice[(main_review, main_memo)])\n\nmain_invoice = {}\nfor main_review in range(main_bulletin):\n    for main_memo in range(main_bulletin):\n        if (main_review, main_memo) not in mines:\n            main_invoice[(main_review, main_memo)] = nearby(main_review, main_memo, mines)\npicks = [(0, 0)]\nsafe_cells = main_bulletin * main_bulletin - len(mines)\nstepped = 0\nboom = False\nhit = None\nfor pick in picks:\n    stepped += 1\n    main_review, main_memo = pick\n    if (main_review, main_memo) in mines:\n        board[main_review][main_memo] = \"*\"\n        boom = True\n        hit = (main_review, main_memo)\n        print(f\"pick {stepped}: ({main_review}, {main_memo}) -> boom!\")\n        break\n    reveal(main_review, main_memo)\n    print(f\"pick {stepped}: ({main_review}, {main_memo}) is safe.\")\n\nopened = 0\nfor row in board:\n    for cell in row:\n        if cell != \"?\" and cell != \"*\":\n            opened += 1\n\nfor row in board:\n    print(\" \".join(row))\n\nif boom:\n    print(f\"boom! you hit a mine at ({hit[0]}, {hit[1]}).\")\nelif opened == safe_cells:\n    print(f\"you win! safe cells open: {opened}\")\nelse:\n    print(f\"you opened {opened} of {safe_cells} safe cells. try again.\")",
      "tip": "A zero cell opens its whole empty area at once. All safe cells must be open to win.",
      "output": "pick 1: (0, 0) is safe.\n. . 1 ?\n. . 1 1\n1 1 . .\n? 1 . .\nyou win! safe cells open: 14"
    },
    "task": "Build the {{s:\"Minesweeper-lite\"}} game on the {{n:4}} by {{n:4}} board with mines at row {{n:0}}, column {{n:3}} and row {{n:3}}, column {{n:0}}. Open only the cells at row {{n:0}}, column {{n:2}} and row {{n:1}}, column {{n:2}}. Print each pick line, the board rows and the result line: {{out:pick 1: (0, 2) is safe.\\npick 2: (1, 2) is safe.\\n? ? 1 ?\\n? ? 1 ?\\n? ? ? ?\\n? ? ? ?\\nyou opened 2 of 14 safe cells. try again.}}",
    "expected": "pick 1: (0, 2) is safe.\npick 2: (1, 2) is safe.\n? ? 1 ?\n? ? 1 ?\n? ? ? ?\n? ? ? ?\nyou opened 2 of 14 safe cells. try again.",
    "hint": "Use the game loop from the demo, set picks to the two safe cells, and print each pick line, the board and the result line.",
    "require": {
      "re": /(?=[\s\S]*for\s+pick\s+in\s+picks)(?=[\s\S]*reveal\s*\(\s*r\s*,\s*c\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Loop over picks, call reveal on safe cells, and print the board and result line."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "play Minesweeper-lite",
    "intro": "How to play: change picks near the top of the code and press Run. A safe cell opens itself and its empty neighbours; a mine prints boom. Clear all 14 safe cells to win.",
    "task": "Pick your own cells to play {{s:\"Minesweeper-lite\"}} on the {{n:4}} by {{n:4}} board with mines at row {{n:0}}, column {{n:3}} and row {{n:3}}, column {{n:0}}. Build the game with {{fn:nearby}} and {{fn:reveal}} so safe cells open and empty neighbours open too. Change {{v:picks}} to the cells you choose and press Run: a safe cell must print a safe line, a mine must print {{s:\"boom\"}}, and clearing all {{n:14}} safe cells must print a win line. Choose your own safe list, partial list or mine pick and try it.",
    "expected": "",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*def\s+reveal\s*\()(?=[\s\S]*for\s+pick\s+in\s+picks)(?=[\s\S]*print\s*\()/,
      "message": "Keep the recursive reveal and the picks loop, and print the board and result."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "read the feed again",
    "ref": {
      "title": "feed check first",
      "text": "loads. Print the order name and how many items it holds.",
      "code": "import json\ndata = json.loads(feed_text)\nprint(data[\"order\"])\nprint(\"items:\", len(data[\"items\"]))",
      "line": "Loads"
    },
    "lesson": {
      "lead": "Project 4 checks prices from the order feed and never crashes on bad data. Start by reading the feed again. Look at the item count before you check any price.",
      "steps": [
        "Store a sample feed with mixed prices in feed_text.",
        "Call json.loads to turn it into a dict.",
        "Print the order name and the number of items with len."
      ],
      "code": "import json\n\nfeed_text = \"\"\"\n{\"order\": \"P-500\", \"items\": [\n  {\"name\": \"pen\", \"price\": \"2.5\"},\n  {\"name\": \"book\", \"price\": \"bad\"},\n  {\"name\": \"bag\"},\n  {\"name\": \"cup\", \"price\": 4.0}\n]}\n\"\"\"\ndata = json.loads(feed_text)\nprint(\"order:\", data[\"order\"])\nprint(\"items:\", len(data[\"items\"]))\nprint(\"names:\", [item.get(\"name\", \"unknown\") for item in data[\"items\"]])",
      "tip": "Reading text is safe. The danger starts when you try to use a missing or bad price as a number.",
      "output": "order: P-500\nitems: 4\nnames: ['pen', 'book', 'bag', 'cup']"
    },
    "task": "Set {{v:feed_text}} to JSON for order {{s:\"Q-505\"}} with four items named {{s:\"ink\"}}, {{s:\"pad\"}}, {{s:\"clip\"}} and {{s:\"box\"}}. Parse it with {{fn:json.loads}}. Print {{s:\"order:\"}} with the order, {{s:\"items:\"}} with the number of items, and {{s:\"names:\"}} with the list of item names read with {{fn:item.get}}.\nThe output is:\n{{out:order: q-505\\nitems: 4\\nnames: ['ink', 'pad', 'clip', 'box']}}",
    "expected": "order: q-505\nitems: 4\nnames: ['ink', 'pad', 'clip', 'box']",
    "hint": "Use json.loads, then read data[\"order\"] and len(data[\"items\"]). Build the names list with item.get(\"name\", \"unknown\") for each item.",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*json\.loads\(feed_text\))(?=[\s\S]*data\["order"\])(?=[\s\S]*len\(data\["items"\]\))(?=[\s\S]*item\.get\("name",\s*"unknown"\))(?=[\s\S]*"names:")/,
      "message": "Parse the feed, print the order and item count, and print the item names read with get."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "skip a missing price",
    "ref": {
      "title": "try and except",
      "text": "Build a PriceChecker class. Its check method turns the price into a number. If the price is missing, float raises TypeError. Catch it, count the item as skipped, and keep going.",
      "code": "class PriceChecker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n    def check(self, item):\n        try:\n            price = float(item.get(\"price\"))\n        except TypeError:\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": item.get(\"name\", \"unknown\"), \"price\": price})",
      "line": "Build a PriceChecker class"
    },
    "lesson": {
      "lead": "Build a PriceChecker class. Its check method turns the price into a number. If the price is missing, float raises TypeError. Catch it, count the item as skipped, and keep going.",
      "steps": [
        "Start rows as an empty list and skipped at 0 in __init__.",
        "In check, put float(item.get(\"price\")) inside try.",
        "Catch TypeError, add 1 to skipped, and return. Append good rows to self.rows."
      ],
      "code": "import json\n\nclass PriceChecker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n\n    def check(self, item):\n        try:\n            price = float(item.get(\"price\"))\n        except TypeError:\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": item.get(\"name\", \"unknown\"), \"price\": price})\n\nfeed_text = \"\"\"\n{\"order\": \"P-500\", \"items\": [{\"name\": \"pen\", \"price\": \"2.5\"}, {\"name\": \"bag\"}, {\"name\": \"cup\", \"price\": 4.0}]}\n\"\"\"\nmain_logbook = json.loads(feed_text)\nchecker = PriceChecker()\nfor item in main_logbook[\"items\"]:\n    checker.check(item)\nprint(\"rows:\", checker.rows)\nprint(\"skipped:\", checker.skipped)",
      "tip": "The missing price is skipped in the except block. The loop continues with the next item.",
      "output": "rows: [{'name': 'pen', 'price': 2.5}, {'name': 'cup', 'price': 4.0}]\nskipped: 1"
    },
    "task": "Define a class {{fn:PriceChecker}} that starts with an empty {{v:rows}} list and {{v:skipped}} at {{n:0}}. Its {{fn:check}} method turns the item's {{s:\"price\"}} into a number with {{fn:float}}. Catch {{fn:TypeError}} for a missing price, add {{n:1}} to {{v:skipped}} and return. Store each good item as a dictionary with {{s:\"name\"}} and {{s:\"price\"}} in {{v:rows}}. Parse a feed with {{s:\"apricot\"}} priced {{s:\"3.0\"}}, {{s:\"nectarine\"}} with no price and {{s:\"quince\"}} priced {{n:1.5}}. Call {{fn:checker.check}} for each item, then print {{s:\"rows:\"}} with the rows and {{s:\"skipped:\"}} with the count.\nThe output is:\n{{out:rows: [{'name': 'apricot', 'price': 3.0}, {'name': 'quince', 'price': 1.5}]\\nskipped: 1}}",
    "expected": "rows: [{'name': 'apricot', 'price': 3.0}, {'name': 'quince', 'price': 1.5}]\nskipped: 1",
    "hint": "item.get(\"price\") returns None for a missing price. float(None) raises TypeError, so catch TypeError, count the item and return before appending.",
    "require": {
      "re": /(?=[\s\S]*class\s+PriceChecker)(?=[\s\S]*self\.rows\s*=\s*\[\])(?=[\s\S]*self\.skipped\s*=\s*0)(?=[\s\S]*float\(item\.get\("price"\)\))(?=[\s\S]*except\s+TypeError:)(?=[\s\S]*self\.skipped\s*=\s*self\.skipped\s*\+\s*1)(?=[\s\S]*"rows:")(?=[\s\S]*"skipped:")/,
      "message": "Catch TypeError for a missing price, count it as skipped, and print the kept rows and skipped count."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "skip a bad number and count it",
    "ref": {
      "title": "catch ValueError",
      "text": "float(\"bad\") raises ValueError, while float(None) raises TypeError. Catch both with except (TypeError, ValueError).",
      "code": "try:\n    price = float(item.get(\"price\"))\nexcept (TypeError, ValueError):\n    self.skipped = self.skipped + 1\n    return",
      "line": "Float(\"bad\") raises ValueError, while float(None) raises TypeError"
    },
    "lesson": {
      "lead": "A price can be missing or a bad word like \"bad\". Both must be skipped. Catch both error types in one except line, add to skipped, and let the loop continue.",
      "steps": [
        "Use PriceChecker from lesson 17.",
        "Change the except to catch both TypeError and ValueError.",
        "Check a feed with one good price and one bad word, then print the kept names and skipped count."
      ],
      "code": "import json\n\nclass PriceChecker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n\n    def check(self, item):\n        try:\n            price = float(item.get(\"price\"))\n        except (TypeError, ValueError):\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": item.get(\"name\", \"unknown\"), \"price\": price})\n\nfeed_text = \"\"\"\n{\"order\": \"P-502\", \"items\": [{\"name\": \"tea\", \"price\": \"3.0\"}, {\"name\": \"cake\", \"price\": \"oops\"}, {\"name\": \"cup\", \"price\": 5.0}]}\n\"\"\"\nmain_journal = json.loads(feed_text)\nchecker = PriceChecker()\nfor item in main_journal[\"items\"]:\n    checker.check(item)\nprint(\"kept:\", [main_folio[\"name\"] for main_folio in checker.rows])\nprint(\"skipped:\", checker.skipped)",
      "tip": "The string \"oops\" is not a number, so float raises ValueError. The except block counts it and returns.",
      "output": "kept: ['tea', 'cup']\nskipped: 1"
    },
    "task": "Use {{fn:PriceChecker}} with a {{fn:check}} method that catches both {{fn:TypeError}} and {{fn:ValueError}} so missing prices and bad words are skipped. Parse a feed with items {{s:\"tea\"}} priced {{s:\"2.5\"}}, {{s:\"cake\"}} priced {{s:\"nope\"}}, {{s:\"mug\"}} priced {{n:6.0}} and {{s:\"lid\"}} with no price. Feed every item to {{fn:checker.check}}. Print {{s:\"kept:\"}} with the names in {{v:checker.rows}} and {{s:\"skipped:\"}} with the skipped count.\nThe output is:\n{{out:kept: ['tea', 'mug']\\nskipped: 2}}",
    "expected": "kept: ['tea', 'mug']\nskipped: 2",
    "hint": "Write except (TypeError, ValueError): so a missing price and a word that is not a number are both counted. Keep the good names in order.",
    "require": {
      "re": /(?=[\s\S]*class\s+PriceChecker)(?=[\s\S]*except\s+\(TypeError,\s*ValueError\):)(?=[\s\S]*self\.skipped\s*=\s*self\.skipped\s*\+\s*1)(?=[\s\S]*checker\.check\(item\))(?=[\s\S]*"kept:")(?=[\s\S]*"skipped:")/,
      "message": "Catch TypeError and ValueError, feed each item to check, then print the kept names and skipped count."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "print a clean table",
    "ref": {
      "title": "checker to DataFrame",
      "text": "Finish the price checker with a clean table. Add a method that turns the good rows into a Pandas DataFrame. Print the table, the skipped count and the grand total of the good prices.",
      "code": "import pandas as pd\ndef table(self):\n    return pd.DataFrame(self.rows)\nprint(checker.table())\nprint(\"skipped:\", checker.skipped)",
      "line": "Finish the price checker with a clean table"
    },
    "lesson": {
      "lead": "Finish the price checker with a clean table. Add a method that turns the good rows into a Pandas DataFrame. Print the table, the skipped count and the grand total of the good prices.",
      "steps": [
        "Add table(self) returning pd.DataFrame(self.rows).",
        "Loop over the feed with checker.check(item).",
        "Print checker.table(), print \"skipped:\", checker.skipped, and print the sum of good prices."
      ],
      "code": "import json\nimport pandas as pd\n\nclass PriceChecker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n\n    def check(self, item):\n        try:\n            price = float(item.get(\"price\"))\n        except (TypeError, ValueError):\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": item.get(\"name\", \"unknown\"), \"price\": price})\n\n    def table(self):\n        return pd.DataFrame(self.rows)\n\nfeed_text = \"\"\"\n{\"order\": \"P-500\", \"items\": [\n  {\"name\": \"pen\", \"price\": \"2.5\"},\n  {\"name\": \"book\", \"price\": \"bad\"},\n  {\"name\": \"bag\"},\n  {\"name\": \"cup\", \"price\": 4.0},\n  {\"name\": \"hat\", \"price\": null}\n]}\n\"\"\"\nmain_docket = json.loads(feed_text)\nchecker = PriceChecker()\nfor item in main_docket[\"items\"]:\n    checker.check(item)\nprint(checker.table())\nprint(\"skipped:\", checker.skipped)\nprint(\"good total:\", checker.table()[\"price\"].sum())",
      "tip": "The table shows only pen and cup. Three bad rows are counted in skipped. The loop runs to the end.",
      "output": "  name  price\n0  pen    2.5\n1  cup    4.0\nskipped: 3\ngood total: 6.5"
    },
    "task": "Give {{fn:PriceChecker}} a {{fn:table}} method that returns {{fn:pd.DataFrame}} of its rows. Parse a feed with items {{s:\"fork\"}} priced {{s:\"1.5\"}}, {{s:\"plate\"}} priced {{s:\"oops\"}}, {{s:\"spoon\"}} with no price, {{s:\"mug\"}} priced {{n:4.0}} and {{s:\"tray\"}} priced null. Call {{fn:checker.check}} for each item. Print the table, print {{s:\"skipped:\"}} with the skipped count, and print {{s:\"good total:\"}} with the sum of prices in the table.\nThe output is:\n{{out:name price\\n0 fork 1.5\\n1 mug 4.0\\nskipped: 3\\ngood total: 5.5}}",
    "expected": "name price\n0 fork 1.5\n1 mug 4.0\nskipped: 3\ngood total: 5.5",
    "hint": "The bad rows never enter self.rows. table returns pd.DataFrame(self.rows). Print checker.table(), then skipped, then checker.table()[\"price\"].sum().",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*class\s+PriceChecker)(?=[\s\S]*except\s+\(TypeError,\s*ValueError\):)(?=[\s\S]*def\s+table\(self\))(?=[\s\S]*pd\.DataFrame\(self\.rows\))(?=[\s\S]*checker\.table\(\))(?=[\s\S]*"skipped:")(?=[\s\S]*"good total:")/,
      "message": "Add table with pd.DataFrame, check every item, then print the clean table, skipped count and good total."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "price check table with skipped rows",
    "intro": "No new words. Skip bad prices in your own JSON feed and report the good rows.",
    "task": "Set {{v:feed}} to your own JSON text with an order code and an {{s:\"items\"}} list of at least four objects. Some items have good {{s:\"price\"}} values as text or number, and some have missing, null or bad text prices. Define class {{fn:PriceChecker}} with {{v:rows}} as an empty list and {{v:skipped}} at {{n:0}}. Its {{fn:check}} method turns the item's {{s:\"price\"}} into a float and catches {{fn:TypeError}} and {{fn:ValueError}} to skip bad rows and add {{n:1}} to {{v:skipped}}. Give it a {{fn:table}} method returning a {{fn:pd.DataFrame}} of its rows. Import {{fn:json}} and pandas as {{v:pd}}. Parse the feed with {{fn:json.loads}}, check every item, print the table, {{s:\"skipped:\"}} with the skipped count, {{s:\"good total:\"}} with the sum of the kept prices, then print {{s:\"What you built: a price table that skips bad rows\"}}. Pick your own order, items and prices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+PriceChecker)(?=[\s\S]*self\.rows\s*=\s*\[\s*\])(?=[\s\S]*self\.skipped\s*=\s*0)(?=[\s\S]*def\s+check\s*\(\s*self)(?=[\s\S]*except\s*\(\s*TypeError\s*,\s*ValueError\s*\))(?=[\s\S]*def\s+table\s*\(\s*self)(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*json\.loads)/,
      "message": "Write PriceChecker with rows, skipped, check catching TypeError and ValueError, table, and json.loads."
    },
    "open": true
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a dataclass for one row",
    "ref": {
      "title": "row dataclass",
      "text": "A dataclass holds one row with named fields and types. @dataclass writes __init__ and __repr__ for you.",
      "code": "from dataclasses import dataclass\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\nrow = Sale(\"nectarine\", \"fruit\", 2.0)\nprint(row)",
      "line": "A dataclass holds one row with named fields and types"
    },
    "lesson": {
      "lead": "Project 5 puts rows in a small data class and turns them into a Pandas table. Start with one dataclass for one row: item, category and price.",
      "steps": [
        "Import dataclass from dataclasses.",
        "Write @dataclass class Sale with the three typed fields.",
        "Make one Sale object and print it to see the free repr."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\n\nrow = Sale(\"nectarine\", \"fruit\", 2.0)\nprint(row)\nprint(\"category:\", row.category)",
      "tip": "The field order is the order you pass values. The repr shows every field in one line.",
      "output": "Sale(item='nectarine', category='fruit', price=2.0)\ncategory: fruit"
    },
    "task": "Decorate class {{fn:Expense}} with {{fn:dataclass}} and give it typed fields {{v:invoice}} of type {{fn:str}}, {{v:category}} of type {{fn:str}} and {{v:amount}} of type {{fn:float}}. Make one {{fn:Expense}} row for your own small purchase, then print the row with {{fn:print}} and print {{s:\"amount:\"}} with its {{v:amount}}.",
    "expected": "",
    "open": true,
    "hint": "Import dataclass from dataclasses. Write @dataclass above the class and list invoice: str, category: str and amount: float. For example use Expense(\"bus\", \"travel\", 3.5).",
    "require": {
      "re": /(?=[\s\S]*from\s+dataclasses\s+import\s+dataclass)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Expense)(?=[\s\S]*invoice:\s*str)(?=[\s\S]*category:\s*str)(?=[\s\S]*amount:\s*float)(?=[\s\S]*print\()/,
      "message": "Write the Expense dataclass with three typed fields, make one row, and print the row and its amount."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "a DataFrame from the rows",
    "ref": {
      "title": "rows to DataFrame",
      "text": "Make one Sale object per raw row with a list comprehension. DataFrame turns the list of dicts into a table.",
      "code": "rows = [Sale(item, category, price) for item, category, price in raw]\ndf = pd.DataFrame([asdict(r) for r in rows])\nprint(df)",
      "line": "Make one Sale object per raw row with a list comprehension"
    },
    "lesson": {
      "lead": "Build a list of Sale objects from plain rows, then turn the list into a Pandas DataFrame. asdict turns each object into a dict with the column names as keys.",
      "steps": [
        "Start with raw as a list of item, category and price tuples.",
        "Build rows = [Sale(item, category, price) for item, category, price in raw].",
        "Make df = pd.DataFrame([asdict(r) for r in rows]) and print it."
      ],
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\n\nraw = [(\"peach\", \"fruit\", 2.0), (\"cherry\", \"fruit\", 3.0), (\"tea\", \"drink\", 4.0), (\"juice\", \"drink\", 6.0), (\"nuts\", \"snack\", 5.0)]\nrows = [Sale(item, category, price) for item, category, price in raw]\ndf = pd.DataFrame([asdict(r) for r in rows])\nprint(df)",
      "tip": "The DataFrame has three columns: item, category and price. Each row came from one Sale object.",
      "output": "    item category  price\n0  peach    fruit    2.0\n1   cherry    fruit    3.0\n2    tea    drink    4.0\n3  juice    drink    6.0\n4   nuts    snack    5.0"
    },
    "task": "Use a dataclass {{fn:Sale}} with typed fields {{v:item}}, {{v:category}} and {{v:price}}. Set {{v:rows}} to [({{s:\"peach\"}}, {{s:\"fruit\"}}, {{n:1.5}}), ({{s:\"cherry\"}}, {{s:\"fruit\"}}, {{n:2.5}}), ({{s:\"tea\"}}, {{s:\"drink\"}}, {{n:3.0}}), ({{s:\"juice\"}}, {{s:\"drink\"}}, {{n:5.0}}), ({{s:\"nuts\"}}, {{s:\"snack\"}}, {{n:4.0}}), ({{s:\"chips\"}}, {{s:\"snack\"}}, {{n:3.5}})]. Build the Sale rows with a comprehension from rows, turn them into a DataFrame with {{fn:asdict}}, and print the table. Output: {{out:     item category  price\\n0   peach    fruit    1.5\\n1  cherry    fruit    2.5\\n2     tea    drink    3.0\\n3   juice    drink    5.0\\n4    nuts    snack    4.0\\n5   chips    snack    3.5}}",
    "expected": "     item category  price\n0   peach    fruit    1.5\n1  cherry    fruit    2.5\n2     tea    drink    3.0\n3   juice    drink    5.0\n4    nuts    snack    4.0\n5   chips    snack    3.5",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*item\s*:\s*str)(?=[\s\S]*category\s*:\s*str)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*Sale\s*\(\s*\*row\s*\)\s+for\s+row\s+in\s+rows)(?=[\s\S]*asdict\s*\()(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build the Sale rows from the raw tuples, convert them with asdict into a DataFrame, and print the table."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a mean per category",
    "ref": {
      "title": "groupby mean",
      "text": "mean() splits the rows by category, takes the price column, and computes one mean per group. The result is a Pandas Series with the category names as labels.",
      "code": "df = pd.DataFrame([asdict(main_shipment) for main_shipment in rows])\nmeans = df.groupby(\"category\")[\"price\"].mean()\nprint(means)",
      "line": "Mean() splits the rows by category, takes the price column, and computes one mean per group"
    },
    "lesson": {
      "lead": "Now ask a question about the table: what is the mean price in each category? Pandas groupby makes one group per category and computes the mean for you.",
      "steps": [
        "Build the Sale DataFrame as in lesson 22.",
        "Call df.groupby(\"category\")[\"price\"].mean().",
        "Print the Series and read one category mean by its label."
      ],
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Sale:\n    main_voucher: str\n    category: str\n    price: float\n\nmain_ticket = [(\"cherry\", \"fruit\", 2.0), (\"damson\", \"fruit\", 3.0), (\"tea\", \"drink\", 4.0), (\"juice\", \"drink\", 6.0), (\"nuts\", \"snack\", 5.0)]\nrows = [Sale(main_voucher, category, price) for main_voucher, category, price in main_ticket]\ndf = pd.DataFrame([asdict(main_parcel) for main_parcel in rows])\nmeans = df.groupby(\"category\")[\"price\"].mean()\nprint(means)\nprint(\"fruit mean:\", means[\"fruit\"])",
      "tip": "Fruit has 2.0 and 3.0, so its mean is 2.5. Drink has 4.0 and 6.0, so its mean is 5.0.",
      "output": "category\ndrink    5.0\nfruit    2.5\nsnack    5.0\nName: price, dtype: float64\nfruit mean: 2.5"
    },
    "task": "Use {{fn:Sale}} and set {{v:rows}} to [({{s:\"peach\"}}, {{s:\"fruit\"}}, {{n:1.5}}), ({{s:\"cherry\"}}, {{s:\"fruit\"}}, {{n:2.5}}), ({{s:\"tea\"}}, {{s:\"drink\"}}, {{n:3.0}}), ({{s:\"juice\"}}, {{s:\"drink\"}}, {{n:5.0}}), ({{s:\"nuts\"}}, {{s:\"snack\"}}, {{n:4.0}}), ({{s:\"chips\"}}, {{s:\"snack\"}}, {{n:3.5}})]. Build the Sale DataFrame from rows. Set {{v:means}} to {{fn:df.groupby}} of {{s:\"category\"}} and {{s:\"price\"}} with {{fn:mean}}. Print the means, then print {{s:\"fruit mean:\"}} with the fruit value from means. Output: {{out:category\\ndrink    4.00\\nfruit    2.00\\nsnack    3.75\\nName: price, dtype: float64\\nfruit mean: 2.0}}",
    "expected": "category\ndrink    4.00\nfruit    2.00\nsnack    3.75\nName: price, dtype: float64\nfruit mean: 2.0",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\)\s*\[\s*["']price["']\s*\]\.mean\s*\(\s*\))(?=[\s\S]*\bmeans\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Build the table, compute the mean price per category with groupby, and print the Series and the fruit mean."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "filter rows above a threshold",
    "ref": {
      "title": "filter a table",
      "text": "df[df[\"price\"] > cut] keeps only the rows whose price is greater than cut. The inner df[\"price\"] > cut makes a True or False for each row.",
      "code": "cut = 5.0\nover = df[df[\"price\"] > cut]\nprint(over)\nprint(\"over count:\", len(over))",
      "line": "Df[df[\"price\"] > cut] keeps only the rows whose price is greater than cut"
    },
    "lesson": {
      "lead": "A threshold filter answers a simple question: which rows are above a value? Keep the rows where price is above cut, then print the filtered table and its count.",
      "steps": [
        "Build the Sale DataFrame as in lesson 22.",
        "Set cut = 5.0 and make over = df[df[\"price\"] > cut].",
        "Print over and print \"over count:\", len(over)."
      ],
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\n\nmain_batch = [(\"damson\", \"fruit\", 2.0), (\"greengage\", \"fruit\", 3.0), (\"tea\", \"drink\", 4.0), (\"juice\", \"drink\", 6.0), (\"nuts\", \"snack\", 5.0)]\nrows = [Sale(item, category, price) for item, category, price in main_batch]\ndf = pd.DataFrame([asdict(main_bundle) for main_bundle in rows])\ncut = 5.0\nover = df[df[\"price\"] > cut]\nprint(over)\nprint(\"over count:\", len(over))",
      "tip": "Only juice at 6.0 is strictly above 5.0. nuts at 5.0 is not above, because the filter uses >.",
      "output": "    item category  price\n3  juice    drink    6.0\nover count: 1"
    },
    "task": "Use {{fn:Sale}} and set {{v:rows}} to [({{s:\"peach\"}}, {{s:\"fruit\"}}, {{n:1.5}}), ({{s:\"cherry\"}}, {{s:\"fruit\"}}, {{n:2.5}}), ({{s:\"tea\"}}, {{s:\"drink\"}}, {{n:3.0}}), ({{s:\"juice\"}}, {{s:\"drink\"}}, {{n:5.0}}), ({{s:\"nuts\"}}, {{s:\"snack\"}}, {{n:4.0}}), ({{s:\"chips\"}}, {{s:\"snack\"}}, {{n:3.5}})] and {{v:cut}} = {{n:4.0}}. Build the Sale DataFrame from rows, keep only rows whose price is greater than cut in {{v:over}}, print over and print {{s:\"over count:\"}} with its length. Output: {{out:    item category  price\\n3  juice    drink    5.0\\nover count: 1}}",
    "expected": "    item category  price\n3  juice    drink    5.0\nover count: 1",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bcut\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*>\s*cut)(?=[\s\S]*\bover\s*=)(?=[\s\S]*len\s*\(\s*over\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build the table, filter rows with price above cut, and print the filtered table and its count."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "sale table by category and cut",
    "intro": "No new words. Build your own sale table with category means and a cut filter.",
    "task": "Use a dataclass {{fn:Sale}} with fields {{v:item}}, {{v:category}} and {{v:price}} typed as text, text and float. Pick your own at least four sale rows across two or more categories, and choose your own price cut. Import pandas as {{v:pd}}, {{fn:dataclass}} and {{fn:asdict}}. Build {{v:df}} from your rows using asdict, print it, print the mean price per category, set {{v:cut}} to your cut, filter rows above {{v:cut}} keeping columns item and price, print the filtered table, {{s:\"over count:\"}} with its row count, then print {{s:\"What you built: a sale table with category means and a cut filter\"}}. Pick your own items, categories, prices and cut.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*item\s*:\s*str)(?=[\s\S]*category\s*:\s*str)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*>\s*cut)(?=[\s\S]*over count:)/,
      "message": "Write the dataclass Sale, build and print the DataFrame, print the category means, filter above cut, and print the count and summary."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "test projects 1 and 2",
    "ref": {
      "title": "test blocks",
      "text": "A test block makes its own small data and checks one normal case and one edge case. Print pass when the result matches what you expect, and fail when it does not.",
      "code": "def test_project1():\n    got = contacts(\"Ada Lovelace <ada@math.org>\")\n    print(\"project 1 normal:\", \"pass\" if len(got) == 1 else \"fail\")\ndef test_project2():\n    got = line_total({\"qty\": 2, \"price\": 4.0})\n    print(\"project 2 normal:\", \"pass\" if got == 8.0 else \"fail\")",
      "line": "A test block makes its own small data and checks one normal case and one edge case"
    },
    "lesson": {
      "lead": "Project 6 ships the five projects with tests. Start with test blocks for projects 1 and 2. Each block checks one normal case and one edge case.",
      "steps": [
        "Write a small contacts(raw) function using regex and a line_total(item) function using get defaults.",
        "Write test_project1() with a normal raw text and an edge text with no contacts.",
        "Write test_project2() with a normal item and an edge item with no fields. Call both tests."
      ],
      "code": "import json\nimport re\n\ndef contacts(raw):\n    names = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", raw)\n    emails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", raw)\n    return [n + \" <\" + main_folder + \">\" for n, main_folder in zip(names, emails)]\n\ndef line_total(item):\n    return item.get(\"qty\", 1) * item.get(\"price\", 0)\n\ndef test_project1():\n    normal = contacts(\"Ada Lovelace <ada@math.org>\")\n    edge = contacts(\"just noise 123\")\n    print(\"project 1 normal:\", \"pass\" if len(normal) == 1 else \"fail\")\n    print(\"project 1 edge:\", \"pass\" if edge == [] else \"fail\")\n\ndef test_project2():\n    data = json.loads('{\"items\": [{\"name\": \"pen\", \"qty\": 3, \"price\": 2.5}, {\"name\": \"book\"}]}')\n    normal = line_total(data[\"items\"][0])\n    edge = line_total(data[\"items\"][1])\n    print(\"project 2 normal:\", \"pass\" if normal == 7.5 else \"fail\")\n    print(\"project 2 edge:\", \"pass\" if edge == 0 else \"fail\")\n\ntest_project1()\ntest_project2()",
      "tip": "The edge case for project 1 has no contact, so it expects []. The edge case for project 2 has no price or qty, so it expects 0.",
      "output": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass"
    },
    "task": "Write a helper {{fn:contacts}} that finds names and emails with regex and returns text pairs, and a helper {{fn:line_total}} that returns {{fn:item.get}} of qty times {{fn:item.get}} of price. Write {{fn:test_project1}} to check that one contact is found in normal text and that noise text gives an empty list. Write {{fn:test_project2}} to parse a JSON item with qty {{n:3}} and price {{n:2.5}} and check its total is {{s:\"7.5\"}}, then check that an item with no fields gives {{s:\"0\"}}. Print the normal and edge labels with {{s:\"pass\"}} or {{s:\"fail\"}}, then call both tests.\nThe output is:\n{{out:project 1 normal: pass\\nproject 1 edge: pass\\nproject 2 normal: pass\\nproject 2 edge: pass}}",
    "expected": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass",
    "hint": "For project 1 edge, contacts(\"just noise 123\") returns []. For project 2 edge, line_total({}) returns 0. Each test prints two labelled lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*import\s+re)(?=[\s\S]*def\s+contacts\(raw\))(?=[\s\S]*re\.findall)(?=[\s\S]*def\s+line_total\(item\))(?=[\s\S]*item\.get\("qty",\s*1\))(?=[\s\S]*item\.get\("price",\s*0\))(?=[\s\S]*def\s+test_project1\(\))(?=[\s\S]*def\s+test_project2\(\))(?=[\s\S]*"project 1 normal:")(?=[\s\S]*"project 1 edge:")(?=[\s\S]*"project 2 normal:")(?=[\s\S]*"project 2 edge:")(?=[\s\S]*test_project1\(\))(?=[\s\S]*test_project2\(\))/,
      "message": "Write the two helpers and two test blocks, print pass or fail for normal and edge cases, and call both tests."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "test project 3",
    "ref": {
      "title": "test a mine counter",
      "text": "Test the mine counter with two cases. A real board checks one cell beside a mine, and an empty board checks that the count is zero.",
      "code": "def test_project3():\n    mines = {(0, 3), (3, 0)}\n    print(\"project 3 normal:\", \"pass\" if nearby(2, 0, mines) == 1 else \"fail\")\n    print(\"project 3 edge:\", \"pass\" if nearby(1, 1, set()) == 0 else \"fail\")",
      "line": "Test the mine counter with two cases"
    },
    "lesson": {
      "lead": "Test the Minesweeper-lite mine counter with two cases: a cell next to one mine and an empty board with no mines.",
      "steps": [
        "Write nearby using the eight neighbour offsets and the mines set.",
        "Check a cell beside a mine on a real board.",
        "Check a cell on an empty board and print both pass lines."
      ],
      "code": "def nearby(main_atlas, main_outline, mines):\n    main_draft = 0\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if (dr != 0 or dc != 0) and (main_atlas + dr, main_outline + dc) in mines:\n                main_draft += 1\n    return main_draft\n\ndef test_project3():\n    mines = {(0, 3), (3, 0)}\n    print(\"project 3 normal:\", \"pass\" if nearby(2, 0, mines) == 1 else \"fail\")\n    print(\"project 3 edge:\", \"pass\" if nearby(1, 1, set()) == 0 else \"fail\")\n\ntest_project3()",
      "tip": "Use fresh data inside each test. The first case checks a count of one; the edge case checks that no mines gives zero.",
      "output": "project 3 normal: pass\nproject 3 edge: pass"
    },
    "task": "Write {{fn:nearby}} returning the number of mines in the eight neighbour cells. In {{fn:test_project3}}, use mines at row {{n:0}}, column {{n:3}} and row {{n:3}}, column {{n:0}}. Check that the cell at row {{n:2}}, column {{n:0}} has count {{n:1}}, and check that a board with no mines at row {{n:1}}, column {{n:1}} gives count {{n:0}}. Print {{s:\"project 3 normal:\"}} and {{s:\"project 3 edge:\"}} with {{s:\"pass\"}} or {{s:\"fail\"}}, then call the test.\nThe output is:\n{{out:project 3 normal: pass\\nproject 3 edge: pass}}",
    "expected": "project 3 normal: pass\nproject 3 edge: pass",
    "hint": "Loop over the eight offsets, count neighbours in mines, then print the two pass lines for nearby(2, 0, mines) and nearby(1, 1, set()).",
    "require": {
      "re": /(?=[\s\S]*def\s+nearby\s*\()(?=[\s\S]*test_project3\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define nearby, run test_project3 for both cases, and print the pass or fail lines."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "test projects 4 and 5",
    "ref": {
      "title": "test checker and table",
      "text": "Test the price checker with one good price and one bad word. Test the dataclass table with one mean per category and one threshold filter.",
      "code": "def test_project4():\n    good = Checker()\n    good.check({\"name\": \"pen\", \"price\": \"2.5\"})\n    print(\"project 4 normal:\", \"pass\" if len(good.rows) == 1 else \"fail\")\ndef test_project5():\n    raw_dossier = pd.DataFrame([asdict(raw_review) for raw_review in rows])\n    print(\"project 5 normal:\", \"pass\" if round(raw_dossier[\"price\"].mean(), 2) == 4.0 else \"fail\")",
      "line": "Test the price checker with one good price and one bad word"
    },
    "lesson": {
      "lead": "Add test blocks for projects 4 and 5. Project 4 checks a good row and a bad price. Project 5 checks a category mean and a filtered table.",
      "steps": [
        "Write class Checker with rows, skipped, and a check method that catches TypeError and ValueError.",
        "Define @dataclass class Sale with category and price.",
        "Write test_project4() and test_project5() with normal and edge cases, print pass or fail, and call both."
      ],
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\nclass Checker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n\n    def check(self, main_sketch):\n        try:\n            price = float(main_sketch.get(\"price\"))\n        except (TypeError, ValueError):\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": main_sketch.get(\"name\", \"unknown\"), \"price\": price})\n\n@dataclass\nclass Sale:\n    category: str\n    price: float\n\ndef test_project4():\n    good = Checker()\n    good.check({\"name\": \"pen\", \"price\": \"2.5\"})\n    bad = Checker()\n    bad.check({\"name\": \"book\", \"price\": \"bad\"})\n    print(\"project 4 normal:\", \"pass\" if len(good.rows) == 1 and good.skipped == 0 else \"fail\")\n    print(\"project 4 edge:\", \"pass\" if bad.rows == [] and bad.skipped == 1 else \"fail\")\n\ndef test_project5():\n    rows = [Sale(\"fruit\", 2.0), Sale(\"fruit\", 4.0), Sale(\"drink\", 6.0)]\n    raw_briefing = pd.DataFrame([asdict(raw_digest) for raw_digest in rows])\n    means = raw_briefing.groupby(\"category\")[\"price\"].mean()\n    over = raw_briefing[raw_briefing[\"price\"] > 5.0]\n    print(\"project 5 normal:\", \"pass\" if round(float(means[\"fruit\"]), 2) == 3.0 else \"fail\")\n    print(\"project 5 edge:\", \"pass\" if len(over) == 1 and over.iloc[0][\"category\"] == \"drink\" else \"fail\")\n\ntest_project4()\ntest_project5()",
      "tip": "The bad price \"bad\" is a bad word, so float raises ValueError and the checker counts one skipped row.",
      "output": "project 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass"
    },
    "task": "Write class {{fn:Checker}} with {{v:rows}}, {{v:skipped}} and a {{fn:check}} method that catches {{fn:TypeError}} and {{fn:ValueError}}. Write a dataclass {{fn:Sale}} with typed fields {{v:category}} and {{v:price}}. Write {{fn:test_project4}} to check that a good price keeps one row and a bad word skips one row. Write {{fn:test_project5}} with {{fn:Sale}} rows for fruit at {{n:2.0}}, fruit at {{n:4.0}} and drink at {{n:6.0}}, checking that the fruit mean is {{s:\"3.0\"}} and that filtering above {{n:5.0}} leaves one drink row. Print the normal and edge labels with {{s:\"pass\"}} or {{s:\"fail\"}}, then call both tests.\nThe output is:\n{{out:project 4 normal: pass\\nproject 4 edge: pass\\nproject 5 normal: pass\\nproject 5 edge: pass}}",
    "expected": "project 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass",
    "hint": "Project 4 normal has one row and no skips; edge has no rows and one skip. Project 5 normal checks the fruit mean; edge checks the number of rows above the cut.",
    "require": {
      "re": /(?=[\s\S]*class\s+Checker)(?=[\s\S]*self\.rows\s*=\s*\[\])(?=[\s\S]*self\.skipped\s*=\s*0)(?=[\s\S]*def\s+check\(self,\s*item\))(?=[\s\S]*except\s+\(TypeError,\s*ValueError\):)(?=[\s\S]*from\s+dataclasses\s+import\s+dataclass,\s*asdict)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*def\s+test_project4\(\))(?=[\s\S]*def\s+test_project5\(\))(?=[\s\S]*df\.groupby\("category"\)\["price"\]\.mean\(\))(?=[\s\S]*df\["price"\]\s*>\s*5\.0)(?=[\s\S]*"project 4 normal:")(?=[\s\S]*"project 4 edge:")(?=[\s\S]*"project 5 normal:")(?=[\s\S]*"project 5 edge:")(?=[\s\S]*test_project4\(\))(?=[\s\S]*test_project5\(\))/,
      "message": "Write Checker and Sale, write the two test blocks with normal and edge cases, print pass or fail, and call both tests."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "one run for all five tests",
    "ref": {
      "title": "all projects pass",
      "text": "Put the five test blocks in one script. Each test checks one normal case and one edge case.",
      "code": "run_all()\nprint(\"all projects pass\")",
      "line": "Put the five test blocks in one script"
    },
    "lesson": {
      "lead": "Put the five project tests in one script. Each test checks one normal case and one edge case for its project, including the Minesweeper-lite mine counter.",
      "steps": [
        "Define a small helper for each project, including nearby for Minesweeper-lite.",
        "Write five test blocks that print pass or fail for a normal case and an edge case.",
        "Call all five tests in order, then print all projects pass."
      ],
      "code": "import json\nimport re\nimport pandas as pd\nfrom dataclasses import dataclass, asdict\n\ndef nearby(raw_memo, raw_statement, mines):\n    raw_invoice = 0\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if (dr != 0 or dc != 0) and (raw_memo + dr, raw_statement + dc) in mines:\n                raw_invoice += 1\n    return raw_invoice\n\ndef contacts(raw_ledger):\n    raw_roster = re.findall(r\"[A-Z][a-z]+ [A-Z][a-z]+\", raw_ledger)\n    emails = re.findall(r\"[\\w.+-]+@[\\w.-]+\\.\\w+\", raw_ledger)\n    return [n + \" <\" + raw_journal + \">\" for n, raw_journal in zip(raw_roster, emails)]\n\ndef line_total(item):\n    return item.get(\"qty\", 1) * item.get(\"price\", 0)\n\nclass Checker:\n    def __init__(self):\n        self.rows = []\n        self.skipped = 0\n\n    def check(self, item):\n        try:\n            price = float(item.get(\"price\"))\n        except (TypeError, ValueError):\n            self.skipped = self.skipped + 1\n            return\n        self.rows.append({\"name\": item.get(\"name\", \"unknown\"), \"price\": price})\n\n@dataclass\nclass Sale:\n    category: str\n    price: float\n\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\n\ndef test_project1():\n    check(\"project 1 normal:\", len(contacts(\"Ada Lovelace <ada@math.org>\")) == 1)\n    check(\"project 1 edge:\", contacts(\"just noise 123\") == [])\n\ndef test_project2():\n    data = json.loads('{\"items\": [{\"name\": \"pen\", \"qty\": 3, \"price\": 2.5}, {\"name\": \"book\"}]}')\n    check(\"project 2 normal:\", line_total(data[\"items\"][0]) == 7.5)\n    check(\"project 2 edge:\", line_total(data[\"items\"][1]) == 0)\n\ndef test_project3():\n    mines = {(0, 3), (3, 0)}\n    check(\"project 3 normal:\", nearby(2, 0, mines) == 1)\n    check(\"project 3 edge:\", nearby(1, 1, set()) == 0)\n\ndef test_project4():\n    good = Checker()\n    good.check({\"name\": \"pen\", \"price\": \"2.5\"})\n    bad = Checker()\n    bad.check({\"name\": \"book\", \"price\": \"bad\"})\n    check(\"project 4 normal:\", len(good.rows) == 1 and good.skipped == 0)\n    check(\"project 4 edge:\", bad.rows == [] and bad.skipped == 1)\n\ndef test_project5():\n    rows = [Sale(\"fruit\", 2.0), Sale(\"fruit\", 4.0), Sale(\"drink\", 6.0)]\n    raw_voucher = pd.DataFrame([asdict(raw_memo) for raw_memo in rows])\n    means = raw_voucher.groupby(\"category\")[\"price\"].mean()\n    check(\"project 5 normal:\", round(float(means[\"fruit\"]), 2) == 3.0)\n    check(\"project 5 edge:\", len(raw_voucher[raw_voucher[\"price\"] > 5.0]) == 1)\n\ntest_project1()\ntest_project2()\ntest_project3()\ntest_project4()\ntest_project5()\nprint(\"all projects pass\")",
      "tip": "Run each test on fresh data so one test cannot change another. Every line should say pass.",
      "output": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass\nproject 3 normal: pass\nproject 3 edge: pass\nproject 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass\nall projects pass"
    },
    "task": "Write small helpers for all five projects: {{fn:contacts}}, {{fn:line_total}}, {{fn:nearby}} for counting nearby mines, class {{fn:Checker}} and dataclass {{fn:Sale}}. Write {{fn:test_project1}} through {{fn:test_project5}}, each checking one normal case and one edge case with {{fn:check}} so it prints {{s:\"pass\"}}. For the first project check one contact and no contact; for the second check qty {{n:3}} at price {{n:2.5}} and a missing-field item; for the third check that row {{n:2}}, column {{n:0}} has count {{n:1}} on a board with mines at row {{n:0}}, column {{n:3}} and row {{n:3}}, column {{n:0}}, and that an empty board gives count {{n:0}} at row {{n:1}}, column {{n:1}}; for the fourth check a good price and a bad word; for the fifth check fruit rows at {{n:2.0}} and {{n:4.0}} with a drink row {{n:6.0}} for the mean and a filter above {{n:5.0}}. Call all five tests in order, then print {{s:\"all projects pass\"}}.\nThe output is:\n{{out:project 1 normal: pass\\nproject 1 edge: pass\\nproject 2 normal: pass\\nproject 2 edge: pass\\nproject 3 normal: pass\\nproject 3 edge: pass\\nproject 4 normal: pass\\nproject 4 edge: pass\\nproject 5 normal: pass\\nproject 5 edge: pass\\nall projects pass}}",
    "expected": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass\nproject 3 normal: pass\nproject 3 edge: pass\nproject 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass\nall projects pass",
    "hint": "Define check(label, ok) to print the label and pass or fail. Keep each test small and use fresh data inside it. For project 3 test nearby on real mines and on an empty board, then run all five tests and print all projects pass.",
    "require": {
      "re": /(?=[\s\S]*def\s+nearby\s*\()(?=[\s\S]*test_project3\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define nearby and all five tests, call every test, and print the summary line."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "five helpers, one fresh audit",
    "intro": "No new words. Test your own five helpers and print one fresh audit.",
    "task": "Build a runner for five helpers that you test with your own cases: {{fn:contacts}} (regex names and emails, returns text pairs), {{fn:order_total}} (uses item.get defaults), {{fn:nearby}} (counts mines in 8 neighbours), class {{fn:Checker}} with {{v:rows}}, {{v:skipped}} and {{fn:check}} catching {{fn:TypeError}} and {{fn:ValueError}}, and dataclass {{fn:Sale}} with {{v:category}} and {{v:price}}. Pick your own cases: a contact text with a name and email and one without; two order items, one with qty and price and one empty; a mine board and cell you choose; a good price text and a bad price text; and at least two sale rows in two categories with a cut you choose. Print the results after {{s:\"contacts:\"}}, {{s:\"order:\"}}, {{s:\"mines:\"}}, {{s:\"prices:\"}}, {{s:\"sales:\"}}, then print {{s:\"What you built: five checked helpers\"}} and {{s:\"all checks pass\"}}. Pick your own values and wording.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+re)(?=[\s\S]*def\s+contacts)(?=[\s\S]*def\s+order_total)(?=[\s\S]*\.get\s*\()(?=[\s\S]*def\s+nearby)(?=[\s\S]*class\s+Checker)(?=[\s\S]*except\s*\(\s*TypeError\s*,\s*ValueError\s*\))(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Sale)(?=[\s\S]*groupby)(?=[\s\S]*all checks pass)/,
      "message": "Write contacts, order_total with get, nearby, Checker catching TypeEror and ValueError, dataclass Sale, groupby and the final lines."
    },
    "open": true
  }
];
