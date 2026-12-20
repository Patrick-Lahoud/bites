// Joining Data From Two Tables: hard-coded order and customer tables,
// lookup dict joins, missing keys, key repeats, city totals, sorted reports,
// composite tuple keys, join checks and a small 8-customer project.
// 33 lessons, six challenges and the exit last. All tables are fixed.

export const JOINS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "orders and customers",
    "ref": {
      "title": "two list tables",
      "text": "A table can be a list of dicts. Each order dict has order_id, customer_id, total and month; each customer dict has id and city.",
      "code": "order = {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"}\ncustomer = {\"id\": 1, \"city\": \"Bristol\"}\nprint(order[\"customer_id\"], customer[\"city\"])",
      "line": "A table can be a list of dicts"
    },
    "lesson": {
      "lead": "A table can be a list of dicts. Each order dict has order_id, customer_id, total and month. Each customer dict has id and city. The customer_id value links an order to one customer.",
      "steps": [
        "Store 6 orders in a list called orders.",
        "Store 4 customers in a list called customers.",
        "Print both counts, the first order row and the keys of a customer row."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Bristol\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Bristol\"},\n    {\"id\": 4, \"city\": \"Ely\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nprint(\"customers:\", len(customers))\nprint(\"orders:\", len(orders))\nprint(\"first order:\", orders[0])\nprint(\"order keys:\", list(orders[0].keys()))",
      "tip": "The order stores customer_id 1, not the city. The customer table stores id 1 with its city. The shared value 1 is the key for the join.",
      "output": "customers: 4\norders: 6\nfirst order: {'order_id': 101, 'customer_id': 1, 'total': 30, 'month': '2026-01'}\norder keys: ['order_id', 'customer_id', 'total', 'month']\n"
    },
    "task": "Store the {{n:6}} orders and {{n:4}} customers as lists of dicts. Print the customer count, order count, first order and the keys of the first customer. Required output: {{out:customers: 4\\norders: 6\\nfirst order: {'order_id': 101, 'customer_id': 1, 'total': 30, 'month': '2026-01'}\\ncustomer keys: ['id', 'city']}}.",
    "expected": "customers: 4\norders: 6\nfirst order: {'order_id': 101, 'customer_id': 1, 'total': 30, 'month': '2026-01'}\ncustomer keys: ['id', 'city']",
    "hint": "Copy the two lists exactly. Each order links to a customer through customer_id, and the customer row stores the city.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*print\("customers:", len\(customers\)\))(?=[^]*print\("orders:", len\(orders\)\))(?=[^]*print\("first order:", orders\[0\]\))(?=[^]*print\("customer keys:", list\(customers\[0\]\.keys\(\)\)\))/,
      "message": "Store the fixed order and customer tables and print their counts, the first order and customer keys.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "lookup dict by id",
    "ref": {
      "title": "lookup dict by id",
      "text": "A dict built with {c[\"id\"]: c for c in customers} maps each customer id to its whole dict. One lookup by hand is lookup[2][\"city\"], which gives Bath without a loop.",
      "code": "lookup = {c[\"id\"]: c for c in customers}\nprint(lookup[2])\nprint(lookup[2][\"city\"])",
      "line": "A dict built with {c[\"id\"]: c for c in customers} maps each customer id to its whole dict"
    },
    "lesson": {
      "lead": "A dict comprehension turns the customer list into a lookup keyed by id. Then one lookup by hand reaches a customer directly: lookup[2][\"city\"].",
      "steps": [
        "Store the customers and build lookup = {c[\"id\"]: c for c in customers}.",
        "Print the sorted lookup ids.",
        "Look up customer 2 by hand and print the whole dict and its city."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Norwich\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Norwich\"},\n    {\"id\": 4, \"city\": \"Wells\"}\n]\nlookup = {c[\"id\"]: c for c in customers}\nprint(\"lookup ids:\", sorted(lookup))\nprint(\"customer 2:\", lookup[2])\nprint(\"city by hand:\", lookup[2][\"city\"])",
      "tip": "lookup[2] is one lookup by hand: the key 2 returns the whole customer dict. lookup[2][\"city\"] then returns Bath.",
      "output": "lookup ids: [1, 2, 3, 4]\ncustomer 2: {'id': 2, 'city': 'Bath'}\ncity by hand: Bath\n"
    },
    "task": "Use the same {{v:customers}} list. Build {{v:lookup}} keyed by customer id, print its size, the full row for id {{n:3}} and that customer's city under {{s:\"city by hand:\"}}. Required output: {{out:lookup size: 4\\ncustomer 3: {'id': 3, 'city': 'Norwich'}\\ncity by hand: Norwich}}.",
    "expected": "lookup size: 4\ncustomer 3: {'id': 3, 'city': 'Norwich'}\ncity by hand: Norwich",
    "hint": "Build the dict with a comprehension from the customers list. Read customer 3 with square brackets.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*print\("lookup size:", len\(lookup\)\))(?=[^]*print\("customer 3:", lookup\[3\]\))(?=[^]*print\("city by hand:", lookup\[3\]\["city"\]\))/,
      "message": "Build the customer lookup dict by id and print one lookup by hand.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "attach city in a loop",
    "ref": {
      "title": "join loop and row",
      "text": "A join loop reads one order at a time, looks up the matching customer and copies the fields into a new joined dict. The joined row has keys order_id, customer_id, city, total and month.",
      "code": "for order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city})",
      "line": "A join loop reads one order at a time, looks up the matching customer and copies the fields…"
    },
    "lesson": {
      "lead": "A join loop reads one order at a time, looks up the matching customer and copies the fields into a new joined dict. The joined row keeps the order fields and adds city.",
      "steps": [
        "Store the customers and orders, then build lookup = {c[\"id\"]: c for c in customers}.",
        "Loop over orders and append one joined dict per order with order_id, customer_id, city, total and month.",
        "Print the joined count, the row keys, the first row and the last row."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Exeter\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Exeter\"},\n    {\"id\": 4, \"city\": \"Ripon\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {c[\"id\"]: c for c in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"joined:\", len(joined))\nprint(\"row keys:\", list(joined[0].keys()))\nprint(\"first row:\", joined[0])\nprint(\"last row:\", joined[-1])",
      "tip": "The first row joins order 101 with customer 1 and adds Exeter. The last row joins order 106 with customer 2 and adds Bath. The joined table has one row per order.",
      "output": "joined: 6\nrow keys: ['order_id', 'customer_id', 'city', 'total', 'month']\nfirst row: {'order_id': 101, 'customer_id': 1, 'city': 'Exeter', 'total': 30, 'month': '2026-01'}\nlast row: {'order_id': 106, 'customer_id': 2, 'city': 'Bath', 'total': 35, 'month': '2026-02'}\n"
    },
    "task": "Use the same {{v:customers}} and {{v:orders}}. Build {{v:lookup}} and join each order to its city in {{v:joined}}, keeping keys order_id, customer_id, city, total and month. Print the row count, joined keys, first row and last row. Required output: {{out:rows: 6\\nkeys: ['order_id', 'customer_id', 'city', 'total', 'month']\\nfirst: {'order_id': 101, 'customer_id': 1, 'city': 'Exeter', 'total': 30, 'month': '2026-01'}\\nlast: {'order_id': 106, 'customer_id': 2, 'city': 'bath', 'total': 35, 'month': '2026-02'} }}.",
    "expected": "rows: 6\nkeys: ['order_id', 'customer_id', 'city', 'total', 'month']\nfirst: {'order_id': 101, 'customer_id': 1, 'city': 'Exeter', 'total': 30, 'month': '2026-01'}\nlast: {'order_id': 106, 'customer_id': 2, 'city': 'bath', 'total': 35, 'month': '2026-02'}",
    "hint": "Look up lookup[order['customer_id']]['city'] for each order. Copy all five keys in the order shown.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*for order in orders:)(?=[^]*city = lookup\[order\["customer_id"\]\]\["city"\])(?=[^]*joined\.append\(\{)(?=[^]*"order_id": order\["order_id"\])(?=[^]*"customer_id": order\["customer_id"\])(?=[^]*"city": city)(?=[^]*"total": order\["total"\])(?=[^]*"month": order\["month"\])(?=[^]*print\("rows:", len\(joined\)\))(?=[^]*print\("keys:", list\(joined\[0\]\.keys\(\)\)\))(?=[^]*print\("first:", joined\[0\]\))(?=[^]*print\("last:", joined\[-1\]\))/,
      "message": "Loop over orders, attach the city from the lookup dict and print the joined row shape and ends.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "missing key with get",
    "ref": {
      "title": "dict.get with default",
      "text": "get(key, default) returns the value when the key exists and the default when it does not.",
      "code": "customer = lookup.get(order[\"customer_id\"], {\"city\": \"missing\"})\nprint(\"city:\", customer[\"city\"])",
      "line": "Get(key, default) returns the value when the key exists and the default when it does not"
    },
    "lesson": {
      "lead": "One order points at customer id 9, which is not in the customers list. dict.get takes a default customer dict, so the join keeps the row and marks the city as missing instead of crashing.",
      "steps": [
        "Store the customers and the 7 orders that include order 107 with customer_id 9.",
        "Build lookup and loop with customer = lookup.get(order[\"customer_id\"], {\"city\": \"missing\"}).",
        "Append the joined row, then print the row count, the last row and its city."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Durham\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Durham\"},\n    {\"id\": 4, \"city\": \"Truro\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {shoppers[\"id\"]: shoppers for shoppers in customers}\njoined = []\nfor order in orders:\n    customer = lookup.get(order[\"customer_id\"], {\"city\": \"missing\"})\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": customer[\"city\"],\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"rows:\", len(joined))\nprint(\"last row:\", joined[-1])\nprint(\"last city:\", joined[-1][\"city\"])",
      "tip": "Order 107 has customer_id 9. The default dict gives city missing, so the loop completes with 7 rows. The default keeps the code running; it does not fix the bad key.",
      "output": "rows: 7\nlast row: {'order_id': 107, 'customer_id': 9, 'city': 'missing', 'total': 40, 'month': '2026-02'}\nlast city: missing\n"
    },
    "task": "Use the same {{v:customers}} and the {{n:7}} orders that include customer id {{n:9}}. Join with {{fn:lookup.get}} and default city {{s:\"missing\"}}, keeping the same five keys. Print the row count, last row and last city. Required output: {{out:rows: 7\\nlast row: {'order_id': 107, 'customer_id': 9, 'city': 'missing', 'total': 40, 'month': '2026-02'}\\nlast city: missing}}.",
    "expected": "rows: 7\nlast row: {'order_id': 107, 'customer_id': 9, 'city': 'missing', 'total': 40, 'month': '2026-02'}\nlast city: missing",
    "hint": "Pass the default dict as the second argument to get. Order 107 stays in joined with city missing.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*customer = lookup\.get\(order\["customer_id"\], \{"city": "missing"\}\))(?=[^]*print\("rows:", len\(joined\)\))(?=[^]*print\("last row:", joined\[-1\]\))(?=[^]*print\("last city:", joined\[-1\]\["city"\]\))/,
      "message": "Join rows with dict.get and a missing default, keeping the missing order in the joined list and printing it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "report with try and KeyError",
    "ref": {
      "title": "try and KeyError",
      "text": "A direct lookup lookup[id] raises KeyError when the id is missing.",
      "code": "try:\n    city = lookup[order[\"customer_id\"]][\"city\"]\nexcept KeyError:\n    bad.append(order[\"order_id\"])\n    continue",
      "line": "A direct lookup lookup[id] raises KeyError when the id is missing"
    },
    "lesson": {
      "lead": "A direct lookup lookup[id] raises KeyError when the id is missing. A try block catches KeyError, records the order id in a bad list and skips the row, so the bad order is reported instead of hidden behind a default.",
      "steps": [
        "Store the customers and the 7 orders with the missing customer 9.",
        "Try the direct lookup lookup[order[\"customer_id\"]][\"city\"] and catch KeyError to add the order id to bad and continue.",
        "Append every matched joined row and print the joined count, bad order ids and the first joined row."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Chester\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Chester\"},\n    {\"id\": 4, \"city\": \"Salisbury\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {vendors[\"id\"]: vendors for vendors in customers}\njoined = []\nbad = []\nfor order in orders:\n    try:\n        city = lookup[order[\"customer_id\"]][\"city\"]\n    except KeyError:\n        bad.append(order[\"order_id\"])\n        continue\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"joined:\", len(joined))\nprint(\"bad order ids:\", bad)\nprint(\"first joined:\", joined[0])",
      "tip": "Order 107 raises KeyError because customer 9 is not in lookup. The except block reports [107] and skips that row; 6 clean rows remain.",
      "output": "joined: 6\nbad order ids: [107]\nfirst joined: {'order_id': 101, 'customer_id': 1, 'city': 'Chester', 'total': 30, 'month': '2026-01'}\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Join with a direct lookup inside a try block, catch {{fn:KeyError}}, record bad order ids in {{v:bad}} and keep matched rows in {{v:joined}}. Print the joined count, bad order ids and last joined row. Required output: {{out:joined: 6\\nbad order ids: [107]\\nlast joined: {'order_id': 106, 'customer_id': 2, 'city': 'bath', 'total': 35, 'month': '2026-02'} }}.",
    "expected": "joined: 6\nbad order ids: [107]\nlast joined: {'order_id': 106, 'customer_id': 2, 'city': 'bath', 'total': 35, 'month': '2026-02'}",
    "hint": "Put the lookup inside try. In the except block, append order['order_id'] to bad and continue before appending a row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*try:)(?=[^]*city = lookup\[order\["customer_id"\]\]\["city"\])(?=[^]*except KeyError:)(?=[^]*bad\.append\(order\["order_id"\]\))(?=[^]*continue)(?=[^]*joined\.append\(\{)(?=[^]*print\("joined:", len\(joined\)\))(?=[^]*print\("bad order ids:", bad\))(?=[^]*print\("last joined:", joined\[-1\]\))/,
      "message": "Report a missing key with try and KeyError, skip that row, collect bad order ids and print the joined summary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your lookup join with try",
    "intro": "No new words. Pick your own customers and orders, then join them with a try block.",
    "task": "Pick your own customer list {{v:customers}} with at least three rows, each a dict with {{s:\"id\"}} and {{s:\"city\"}}. Pick your own order list {{v:orders}} with at least four rows, each a dict with {{s:\"order_id\"}}, {{s:\"customer_id\"}} and {{s:\"total\"}}. Include at least one order whose customer id is not in customers. Build {{v:lookup}} keyed by customer id, join each order with a direct lookup inside a try block, catch {{fn:KeyError}}, add the missing order id to {{v:bad}} and continue. Print the first customer city after {{s:\"lookup city:\"}}, the joined count after {{s:\"joined:\"}}, the bad order ids after {{s:\"bad order ids:\"}}, and one line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bcustomers\s*=\s*\[)(?=[\s\S]*\borders\s*=\s*\[)(?=[\s\S]*lookup\s*=)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+KeyError\s*:)(?=[\s\S]*bad\.append\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make customers and orders lists, a lookup dict, a try block that catches KeyError, and print the results."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "silent default hides bad",
    "ref": {
      "title": "default hides a miss",
      "text": "A default city keeps every order row, so a simple row count still matches the order count. The miss is hidden as a string value; the count alone cannot tell you the join is incomplete.",
      "code": "customer = lookup.get(cid, {\"city\": \"unknown\"})\njoined.append({... \"city\": customer[\"city\"] ...})\nprint(\"rows:\", len(joined), \"matches orders:\", len(joined) == len(orders))",
      "line": "A default city keeps every order row, so a simple row count still matches the order count"
    },
    "lesson": {
      "lead": "A default city lets the join finish with one row for every order. The row count matches the order count, but one row holds the placeholder unknown instead of a real city. A count alone looks fine while the data is wrong.",
      "steps": [
        "Store the customers and the 7 orders with the missing customer 9.",
        "Join with lookup.get(order[\"customer_id\"], {\"city\": \"unknown\"}) so every order keeps a row.",
        "Print the joined count, whether it matches the order count and the last city."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Lincoln\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Lincoln\"},\n    {\"id\": 4, \"city\": \"Hereford\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {sellers[\"id\"]: sellers for sellers in customers}\njoined = []\nfor order in orders:\n    customer = lookup.get(order[\"customer_id\"], {\"city\": \"unknown\"})\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": customer[\"city\"],\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"rows:\", len(joined))\nprint(\"row count matches:\", len(joined) == len(orders))\nprint(\"last city:\", joined[-1][\"city\"])",
      "tip": "The join has 7 rows for 7 orders, so a row count check passes. The last row is still wrong: city is unknown because customer 9 is absent. The next lesson counts these misses directly.",
      "output": "rows: 7\nrow count matches: True\nlast city: unknown\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Join with default city {{s:\"unknown\"}} and keep every row. Print the row count, whether it matches the order count, and the last row. Required output: {{out:rows: 7\\nrow count matches: true\\nlast row: {'order_id': 107, 'customer_id': 9, 'city': 'unknown', 'total': 40, 'month': '2026-02'} }}.",
    "expected": "rows: 7\nrow count matches: true\nlast row: {'order_id': 107, 'customer_id': 9, 'city': 'unknown', 'total': 40, 'month': '2026-02'}",
    "hint": "The default dict is the second argument to get. The row count check passes even though one city is unknown.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*customer = lookup\.get\(order\["customer_id"\], \{"city": "unknown"\}\))(?=[^]*print\("rows:", len\(joined\)\))(?=[^]*print\("row count matches:", len\(joined\) == len\(orders\)\))(?=[^]*print\("last row:", joined\[-1\]\))/,
      "message": "Show how a silent default keeps a row count equal while one joined city is unknown.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "count misses with none",
    "ref": {
      "title": "count the misses",
      "text": "get(cid) with no default gives None when the key is absent. Check for None, add the order id to a misses list and skip the row.",
      "code": "customer = lookup.get(order[\"customer_id\"])\nif customer is None:\n    misses.append(order[\"order_id\"])\n    continue",
      "line": "Get(cid) with no default gives None when the key is absent"
    },
    "lesson": {
      "lead": "lookup.get(cid) with no default gives None when the key is absent. Check for None, add the order id to a misses list and skip the row. Then kept plus misses equals the order count, and the report names every miss.",
      "steps": [
        "Store the customers and 7 orders, then build lookup.",
        "Loop with customer = lookup.get(order[\"customer_id\"]); if it is None, append the order id to misses and continue.",
        "Append matched rows, then print joined count, misses, kept plus misses and the order count."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Derby\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Derby\"},\n    {\"id\": 4, \"city\": \"Lichfield\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {dealers[\"id\"]: dealers for dealers in customers}\njoined = []\nmisses = []\nfor order in orders:\n    customer = lookup.get(order[\"customer_id\"])\n    if customer is None:\n        misses.append(order[\"order_id\"])\n        continue\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": customer[\"city\"],\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"joined:\", len(joined))\nprint(\"misses:\", misses)\nprint(\"kept plus misses:\", len(joined) + len(misses))\nprint(\"orders:\", len(orders))",
      "tip": "There are 6 joined rows and 1 missed order, 107. 6 + 1 = 7 orders, so every order is accounted for and the miss is named.",
      "output": "joined: 6\nmisses: [107]\nkept plus misses: 7\norders: 7\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Call {{fn:lookup.get}} with one argument, and when the result is None add the order id to {{v:misses}} and continue. Print the joined count, misses, the sum of joined and misses, and the order count. Required output: {{out:joined: 6\\nmisses: [107]\\nkept plus misses: 7\\norders: 7}}.",
    "expected": "joined: 6\nmisses: [107]\nkept plus misses: 7\norders: 7",
    "hint": "Calling get with one argument returns None for a missing key. Check for None before using the customer row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*customer = lookup\.get\(order\["customer_id"\]\))(?=[^]*if customer is None:)(?=[^]*misses\.append\(order\["order_id"\]\))(?=[^]*continue)(?=[^]*joined\.append\(\{)(?=[^]*print\("joined:", len\(joined\)\))(?=[^]*print\("misses:", misses\))(?=[^]*print\("kept plus misses:", len\(joined\) \+ len\(misses\)\))(?=[^]*print\("orders:", len\(orders\)\))/,
      "message": "Count missed customer keys in a list with a None check and show that kept plus misses equals the orders count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "one customer two orders",
    "ref": {
      "title": "one key repeats",
      "text": "A customer key can repeat in the orders list. One customer with two orders produces two joined rows, because the loop joins each order separately.",
      "code": "same_customer = [row for row in joined if row[\"customer_id\"] == 1]\nprint(\"customer 1 rows:\", len(same_customer))\nprint(\"order ids:\", [row[\"order_id\"] for row in same_customer])",
      "line": "A customer key can repeat in the orders list"
    },
    "lesson": {
      "lead": "Customer 1 has two orders, 101 and 103. The join loop reads both orders, so customer 1 appears in two joined rows. A repeated key on the order side expands the joined table to one row per order.",
      "steps": [
        "Store the 4 customers and 6 orders, then build lookup and joined.",
        "Filter joined rows where customer_id is 1.",
        "Print the joined count, customer 1 row count, its order ids and its cities."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Preston\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Preston\"},\n    {\"id\": 4, \"city\": \"Winchester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {staff[\"id\"]: staff for staff in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nsame_customer = [row for row in joined if row[\"customer_id\"] == 1]\nprint(\"joined:\", len(joined))\nprint(\"customer 1 rows:\", len(same_customer))\nprint(\"customer 1 order ids:\", [row[\"order_id\"] for row in same_customer])\nprint(\"cities:\", [row[\"city\"] for row in same_customer])",
      "tip": "Customer 1 appears in two rows, orders 101 and 103, and both rows get city Preston. The joined table has 6 rows for 6 orders and only 4 distinct customers.",
      "output": "joined: 6\ncustomer 1 rows: 2\ncustomer 1 order ids: [101, 103]\ncities: ['Preston', 'Preston']\n"
    },
    "task": "Use the same tables. Join orders and filter rows for customer id {{n:2}}. Print the joined count, how many rows that customer has, their order ids and their cities. Required output: {{out:joined: 6\\ncustomer 2 rows: 2\\norder ids: [102, 106]\\ncities: ['bath', 'bath']}}.",
    "expected": "joined: 6\ncustomer 2 rows: 2\norder ids: [102, 106]\ncities: ['bath', 'bath']",
    "hint": "Filter with a list comprehension: row['customer_id'] == 2. Then read order_id and city from those rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*joined\.append\(\{)(?=[^]*same_customer = \[row for row in joined if row\["customer_id"\] == 2\])(?=[^]*print\("joined:", len\(joined\)\))(?=[^]*print\("customer 2 rows:", len\(same_customer\)\))(?=[^]*print\("order ids:", \[row\["order_id"\] for row in same_customer\]\))(?=[^]*print\("cities:", \[row\["city"\] for row in same_customer\]\))/,
      "message": "Show that one customer with two orders produces two joined rows and print that customer's order ids and cities.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "duplicate key last wins",
    "ref": {
      "title": "duplicate key last wins",
      "text": "When the customers list has the same id twice, the dict comprehension keeps the last dict for that key. The earlier entry is overwritten and disappears from the lookup.",
      "code": "lookup = {c[\"id\"]: c for c in customers}\nprint(lookup[2])\nprint(\"last wins:\", lookup[2][\"city\"] == \"Worcester\")",
      "line": "When the customers list has the same id twice, the dict comprehension keeps the last dict for…"
    },
    "lesson": {
      "lead": "One duplicate id in the customers list can test the lookup. The dict comprehension reads left to right, so the second dict for id 2 overwrites the first. The lookup keeps last one wins.",
      "steps": [
        "Store the 4 customers and add a second customer with id 2 and city Worcester.",
        "Build lookup = {c[\"id\"]: c for c in customers}.",
        "Print the ids in the list, the lookup for id 2 and whether the last city wins."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Bristol\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Bristol\"},\n    {\"id\": 4, \"city\": \"Worcester\"},\n    {\"id\": 2, \"city\": \"Worcester\"}\n]\nlookup = {c[\"id\"]: c for c in customers}\nprint(\"ids in list:\", [c[\"id\"] for c in customers])\nprint(\"lookup 2:\", lookup[2])\nprint(\"last wins:\", lookup[2][\"city\"] == \"Worcester\")",
      "tip": "The ids list has 2 twice. lookup[2] is the later dict with city Worcester, so Bath is overwritten. Last one wins is a quiet rule: the lookup has 4 keys from 5 customer dicts.",
      "output": "ids in list: [1, 2, 3, 4, 2]\nlookup 2: {'id': 2, 'city': 'Worcester'}\nlast wins: True\n"
    },
    "task": "Use {{v:customers}} with {{n:5}} rows where id {{n:2}} appears twice and the last city is Worcester. Build {{v:lookup}} and print the lookup size, the kept row for id {{n:2}} and whether the last city won. Required output: {{out:lookup size: 4\\nlookup 2: {'id': 2, 'city': 'Worcester'}\\nlast wins: true}}.",
    "expected": "lookup size: 4\nlookup 2: {'id': 2, 'city': 'Worcester'}\nlast wins: true",
    "hint": "Build the comprehension over the whole list. The later duplicate replaces the earlier value for key 2.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*\{"id": 2, "city": "Worcester"\})(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*print\("lookup size:", len\(lookup\)\))(?=[^]*print\("lookup 2:", lookup\[2\]\))(?=[^]*print\("last wins:", lookup\[2\]\["city"\] == "Worcester"\))/,
      "message": "Show that a duplicate customer id keeps the last dict in the lookup dict and print the result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "count rows before and after",
    "ref": {
      "title": "row counts match",
      "text": "Compare the order count before the join with the joined row count after it. When every order has a matching customer, the counts match.",
      "code": "print(\"orders:\", len(orders), \"joined:\", len(joined), \"misses:\", len(misses))\nprint(\"counts match:\", len(joined) == len(orders))\nprint(\"kept plus misses equals orders:\", len(joined) + len(misses) == len(orders))",
      "line": "Compare the order count before the join with the joined row count after it"
    },
    "lesson": {
      "lead": "Compare the order count before the join with the joined row count after it. When every order has a matching customer, the counts match. With a miss, joined plus misses equals orders, not joined alone.",
      "steps": [
        "Store the 4 customers and 6 complete orders, then build lookup and joined with no misses.",
        "Count orders before, joined rows after and misses.",
        "Print whether joined count matches orders count and whether kept plus misses matches orders."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Norwich\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Norwich\"},\n    {\"id\": 4, \"city\": \"Ely\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {outlets[\"id\"]: outlets for outlets in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\nmisses = []\nprint(\"orders:\", len(orders))\nprint(\"joined:\", len(joined))\nprint(\"misses:\", len(misses))\nprint(\"counts match:\", len(joined) == len(orders))\nprint(\"kept plus misses equals orders:\", len(joined) + len(misses) == len(orders))",
      "tip": "All 6 orders match, so before 6 and after 6 match. The second check is also True because misses is empty. The count should match when every order has a customer and the customer keys are unique.",
      "output": "orders: 6\njoined: 6\nmisses: 0\ncounts match: True\nkept plus misses equals orders: True\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders with missing customer {{n:9}}. Join matched rows only, collect missed order ids in {{v:misses}}, and print the order count, joined count, misses, the count-match check and the kept-plus-misses check. Required output: {{out:orders: 7\\njoined: 6\\nmisses: [107]\\ncounts match: false\\nkept plus misses equals orders: true}}.",
    "expected": "orders: 7\njoined: 6\nmisses: [107]\ncounts match: false\nkept plus misses equals orders: true",
    "hint": "Collect an order id when its customer lookup fails. Compare len(joined) with len(orders), then len(joined) + len(misses) with len(orders).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*joined = \[\])(?=[^]*misses = \[\])(?=[^]*if customer is None:)(?=[^]*misses\.append\(order\["order_id"\]\))(?=[^]*print\("orders:", len\(orders\)\))(?=[^]*print\("joined:", len\(joined\)\))(?=[^]*print\("misses:", misses\))(?=[^]*print\("counts match:", len\(joined\) == len\(orders\)\))(?=[^]*print\("kept plus misses equals orders:", len\(joined\) \+ len\(misses\) == len\(orders\)\))/,
      "message": "Join matched rows, count misses and print row counts before and after plus both count checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "duplicate seller join check",
    "intro": "No new words. Pick your own sellers with one repeated id and sales with one missing seller.",
    "task": "Choose your own seller list {{v:sellers}} with at least four rows (each a dict with {{s:\"id\"}} and {{s:\"city\"}}) and make one seller id appear twice. Choose your own sales list {{v:sales}} with at least five rows (each a dict with {{s:\"order_id\"}}, {{s:\"seller_id\"}} and {{s:\"total\"}}) and include one sale whose seller id is missing. Build {{v:lookup}} keyed by seller id, count ids in {{v:id_counts}} and list repeated ids in {{v:duplicates}}. For each sale get {{v:seller}} = {{fn:lookup.get}} of its seller id; if it is None, add the order id to {{v:misses}} and continue; else append a joined row with the city to {{v:joined}}. Print duplicates, lookup size, joined count, misses, whether joined equals sales, whether joined plus misses equals sales, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*lookup\s*=)(?=[\s\S]*id_counts\s*=)(?=[\s\S]*duplicates\s*=)(?=[\s\S]*lookup\.get\s*\([^)]*seller)(?=[\s\S]*misses\.append\s*\()(?=[\s\S]*joined\.append\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use lookup.get on each seller id, collect misses, build joined rows and print the checks."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "city totals from your own rows",
    "ref": {
      "title": "totals per city",
      "text": "After the join, each row carries city and total. get(city, 0).",
      "code": "totals[city] = totals.get(city, 0) + row[\"total\"]\nprint(\"totals:\", totals)",
      "line": "After the join, each row carries city and total"
    },
    "lesson": {
      "lead": "After the join, each row carries city and total. Loop over the joined rows, add each total to totals[city], and start missing cities at 0 with totals.get(city, 0). A plain dict holds the result.",
      "steps": [
        "Join the 6 orders with the 4 customers to build joined rows.",
        "Loop over joined and add each total to totals[row[\"city\"]] using totals.get(city, 0).",
        "Print the totals dict and the sum of all city totals."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Exeter\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Exeter\"},\n    {\"id\": 4, \"city\": \"Wells\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {stores[\"id\"]: stores for stores in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\ntotals = {}\nfor row in joined:\n    city = row[\"city\"]\n    totals[city] = totals.get(city, 0) + row[\"total\"]\nprint(\"totals:\", totals)\nprint(\"all totals:\", sum(totals.values()))",
      "tip": "Exeter has 30 + 20 + 50 = 100, Bath has 45 + 35 = 80 and Wells has 25. The three totals add to 205, the sum of all 6 order totals.",
      "output": "totals: {'Exeter': 100, 'Bath': 80, 'Wells': 25}\nall totals: 205\n"
    },
    "task": "Choose your own {{v:customers}} list with at least three customers in two cities and your own {{v:orders}} list with at least four orders. Build {{v:lookup}} keyed by id, join each order to its city, sum totals per city in {{v:totals}} and print each city with its total from your own data. The numbers and cities are up to you.",
    "expected": "",
    "hint": "Pick two or three cities and a few order totals. Join with lookup, add totals with totals.get(city, 0), then print each city and total.",
    "intro": "Choose your own customers and orders, join them and print a total for each city.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "sort totals high to low",
    "ref": {
      "title": "sorted totals by value",
      "text": "sorted(items, key=lambda kv: kv[1], reverse=True) puts the biggest total first. items() list.",
      "code": "ordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\nprint(\"high to low:\", ordered)\nprint(\"top city:\", ordered[0][0])",
      "line": "Sorted(items, key=lambda kv: kv[1], reverse=True) puts the biggest total first"
    },
    "lesson": {
      "lead": "sorted(items, key=lambda kv: kv[1], reverse=True) puts the biggest total first. Each item is a city and total pair from the dict's .items() list.",
      "steps": [
        "Join the tables and build totals per city in a plain dict.",
        "Sort totals.items() with key=lambda kv: kv[1] and reverse=True.",
        "Print the sorted pairs and the top city with its total."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Durham\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Durham\"},\n    {\"id\": 4, \"city\": \"Ripon\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {kiosks[\"id\"]: kiosks for kiosks in customers}\ntotals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\nordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\nprint(\"high to low:\", ordered)\nprint(\"top city:\", ordered[0][0], ordered[0][1])\nprint(\"last city:\", ordered[-1][0], ordered[-1][1])",
      "tip": "The sorted list is Durham 100, Bath 80, Ripon 25. The key function picks item[1], the total, and reverse=True puts the largest value first.",
      "output": "high to low: [('Durham', 100), ('Bath', 80), ('Ripon', 25)]\ntop city: Durham 100\nlast city: Ripon 25\n"
    },
    "task": "Use the same tables. Build city totals and sort the pairs high to low with {{fn:sorted}} using the total as the key. Print the sorted pairs, the top city with its total and the last city with its total. Required output: {{out:high to low: [('Durham', 100), ('bath', 80), ('Ripon', 25)]\\ntop city: Durham 100\\nlast city: Ripon 25}}.",
    "expected": "high to low: [('Durham', 100), ('bath', 80), ('Ripon', 25)]\ntop city: Durham 100\nlast city: Ripon 25",
    "hint": "totals.items() gives city and total pairs. A key function that returns the total tells sorted to compare the number, not the city name.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ order\["total"\])(?=[^]*ordered = sorted\(totals\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*print\("high to low:", ordered\))(?=[^]*print\("top city:", ordered\[0\]\[0\], ordered\[0\]\[1\]\))(?=[^]*print\("last city:", ordered\[-1\]\[0\], ordered\[-1\]\[1\]\))/,
      "message": "Sort city totals highest first with sorted and a key function, then print the ordered pairs and top and last cities.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "bar chart per city",
    "ref": {
      "title": "bar chart per city",
      "text": "A bar chart shows one bar per city from the joined totals. bar for the x axis and totals for the y axis.",
      "code": "fig, ax = plt.subplots(figsize=(6, 3))\nax.bar(cities, values, color=\"#f6ac3c\")\nax.set_xlabel(\"City\")\nax.set_ylabel(\"Total\")\nax.set_title(\"Order totals by city\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "A bar chart shows one bar per city from the joined totals"
    },
    "lesson": {
      "lead": "A bar chart shows one bar per city from the joined totals. Pass city names to ax.bar for the x axis and totals for the y axis. Label both axes, add a title, save to a buffer, close the figure and never call plt.show().",
      "steps": [
        "Join the tables and build totals per city in a plain dict.",
        "Set cities = list(totals.keys()) and values = [totals[city] for city in cities].",
        "Draw a bar chart with labelled axes and a title, save to io.BytesIO with fig.savefig(buf, format=\"png\"), close the figure and print the bar count, totals and saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ncustomers = [\n    {\"id\": 1, \"city\": \"Chester\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Chester\"},\n    {\"id\": 4, \"city\": \"Truro\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {counters[\"id\"]: counters for counters in customers}\ntotals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\ncities = list(totals.keys())\nvalues = [totals[city] for city in cities]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(cities, values, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.set_title(\"Order totals by city\")\nax.set_xlabel(\"City\")\nax.set_ylabel(\"Total\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bars:\", len(cities))\nprint(\"totals:\", totals)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The chart has 3 bars: Chester 100, Bath 80 and Truro 25. The buffers save works with no window and no plt.show() call.",
      "output": "bars: 3\ntotals: {'Chester': 100, 'Bath': 80, 'Truro': 25}\nsaved in memory: True\n"
    },
    "task": "Use the same tables. Build city totals and draw a bar chart of totals per city with axes labelled {{s:\"City\"}} and {{s:\"Total\"}} and a title. Save the figure to a {{fn:io.BytesIO}} buffer and close it. Print the bar count, sorted city names and whether the image was saved in memory. Required output: {{out:bars: 3\\ncities: ['bath', 'Chester', 'Truro']\\nsaved in memory: true}}.",
    "expected": "bars: 3\ncities: ['bath', 'Chester', 'Truro']\nsaved in memory: true",
    "hint": "Use ax.bar(cities, values) and set both axis labels. Call fig.savefig with format png and close the figure; do not use plt.show().",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ order\["total"\])(?=[^]*cities = list\(totals\.keys\(\)\))(?=[^]*values = \[totals\[city\] for city in cities\])(?=[^]*plt\.subplots\()(?=[^]*ax\.bar\(cities, values)(?=[^]*ax\.set_title\()(?=[^]*ax\.set_xlabel\("City"\))(?=[^]*ax\.set_ylabel\("Total"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\("bars:", len\(cities\)\))(?=[^]*print\("cities:", sorted\(cities\)\))(?=[^]*print\("saved in memory:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Join city totals, draw a labelled bar chart per city, save it to a buffer and close the figure.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "number and string keys",
    "ref": {
      "title": "numbers and string keys",
      "text": "Dict keys compare by value and type. The number 7 and the string \"7\" are different keys, so lookup[7] finds a numeric key and lookup[\"7\"] does not.",
      "code": "print(7 in lookup, \"7\" in lookup)\nprint(\"7\" == 7)\nprint(lookup.get(\"7\", \"missing\"))\nprint(lookup.get(int(\"7\"), \"missing\"))",
      "line": "Dict keys compare by value and type"
    },
    "lesson": {
      "lead": "Dict keys compare by value and type. The number 7 and the string \"7\" are different keys, so lookup[7] finds a numeric key and lookup[\"7\"] does not. Convert the key with int() or str() to match the table.",
      "steps": [
        "Build a small lookup with numeric keys 1 and 7.",
        "Test 7 in lookup, \"7\" in lookup and \"7\" == 7.",
        "Look up customer id as the string \"7\", then convert with int(\"7\") and look up again."
      ],
      "code": "lookup = {1: {\"city\": \"Carlisle\"}, 7: {\"city\": \"Bath\"}}\nprint(\"7 in lookup:\", 7 in lookup)\nprint(\"'7' in lookup:\", \"7\" in lookup)\nprint(\"'7' == 7:\", \"7\" == 7)\ncustomer_id = \"7\"\nprint(\"raw lookup:\", lookup.get(customer_id, \"missing\"))\nprint(\"fixed lookup:\", lookup.get(int(customer_id), \"missing\")[\"city\"])",
      "tip": "7 is in lookup, but the text \"7\" is not. The raw lookup gives missing; int(customer_id) turns the text into 7 and finds Bath.",
      "output": "7 in lookup: True\n'7' in lookup: False\n'7' == 7: False\nraw lookup: missing\nfixed lookup: Bath\n"
    },
    "task": "Use {{v:lookup}} = {{{n:3}}: {{s:\"Carlisle\"}}, {{n:5}}: {{s:\"Salisbury\"}}} and {{v:customer_id}} set to {{s:\"5\"}}. Print whether {{n:5}} is in lookup, whether the string key is in lookup, the raw lookup result and the result after converting with {{fn:int}}. Required output: {{out:5 in lookup: true\\n'5' in lookup: false\\nraw lookup: missing\\nfixed lookup: Salisbury}}.",
    "expected": "5 in lookup: true\n'5' in lookup: false\nraw lookup: missing\nfixed lookup: Salisbury",
    "hint": "The fix is int(customer_id). It turns the string into the number 5 before the lookup.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*lookup = \{3: \{"city": "Carlisle"\}, 5: \{"city": "Salisbury"\}\})(?=[^]*customer_id = "5")(?=[^]*print\("5 in lookup:", 5 in lookup\))(?=[^]*print\("'5' in lookup:", "5" in lookup\))(?=[^]*raw lookup:)(?=[^]*lookup\.get\(customer_id, "missing"\))(?=[^]*int\(customer_id\))(?=[^]*print\("fixed lookup:", lookup\.get\(int\(customer_id\), "missing"\)\["city"\]\))/,
      "message": "Show that number and string keys do not match and convert the key with int() before lookup.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "average order per city",
    "ref": {
      "title": "average order per city",
      "text": "The average order per city is the city total divided by the number of orders in that city. Keep totals and counts in two plain dicts, then divide totals[city] / counts[city] for each city.",
      "code": "totals[city] = totals.get(city, 0) + order[\"total\"]\ncounts[city] = counts.get(city, 0) + 1\naverage = totals[city] / counts[city]",
      "line": "The average order per city is the city total divided by the number of orders in that city"
    },
    "lesson": {
      "lead": "The average order per city is the city total divided by the number of orders in that city. Keep totals and counts in two plain dicts, then divide totals[city] / counts[city] for each city.",
      "steps": [
        "Join the 6 orders with the 4 customers.",
        "Build totals and counts per city in plain dicts.",
        "Print each city with its total, order count and rounded average."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Lincoln\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Lincoln\"},\n    {\"id\": 4, \"city\": \"Chichester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {tickets[\"id\"]: tickets for tickets in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\ntotals = {}\ncounts = {}\nfor invoices in joined:\n    city = invoices[\"city\"]\n    totals[city] = totals.get(city, 0) + invoices[\"total\"]\n    counts[city] = counts.get(city, 0) + 1\nfor city in sorted(totals):\n    print(city, \"total:\", totals[city], \"orders:\", counts[city], \"average:\", round(totals[city] / counts[city], 2))",
      "tip": "Lincoln has 3 orders worth 100, so the average is 33.33. Bath has 2 orders worth 80, average 40.0. Chichester has 1 order worth 25, average 25.0.",
      "output": "Bath total: 80 orders: 2 average: 40.0\nLincoln total: 100 orders: 3 average: 33.33\nChichester total: 25 orders: 1 average: 25.0\n"
    },
    "task": "Use the same tables. Join the rows and build buyers and clients per city in {{v:buyers}} and {{v:clients}}. Compute the average order per city and print the averages dict with values rounded to {{n:2}} decimals and keys sorted by city. Required output: {{out:averages: {'bath': 40.0, 'Lincoln': 33.33, 'Chichester': 25.0} }}.",
    "expected": "averages: {'bath': 40.0, 'Lincoln': 33.33, 'Chichester': 25.0}",
    "hint": "Count one order per joined row in clients[city]. Divide the city total by that count.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*joined\.append\(\{)(?=[^]*buyers = \{\})(?=[^]*clients = \{\})(?=[^]*buyers\[city\] = buyers\.get\(city, 0\) \+ row\["total"\])(?=[^]*clients\[city\] = clients\.get\(city, 0\) \+ 1)(?=[^]*round\(buyers\[city\] \/ clients\[city\], 2\))(?=[^]*print\("averages:", \{city: round\(buyers\[city\] \/ clients\[city\], 2\) for city in sorted\(buyers\)\}\))/,
      "message": "Join rows, build city buyers and order clients, and print the average order per city.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your join totals chart",
    "intro": "No new words. Pick your own customers and orders, join them and chart the city totals.",
    "task": "Pick your own customer list {{v:customers}} with at least three rows (each a dict with {{s:\"id\"}} and {{s:\"city\"}}) and order list {{v:orders}} with at least four rows (each a dict with {{s:\"customer_id\"}} and {{s:\"total\"}}). Build {{v:lookup}}, join every order, add totals per city in {{v:patrons}} and counts in {{v:guests}}, sort city totals high to low in {{v:ordered}}, and compute rounded averages in {{v:averages}}. Draw a labelled bar chart of the city totals with {{v:fig}}, {{v:ax}} = {{fn:plt.subplots}} and {{fn:ax.bar}}, title {{s:\"Your order totals\"}}, axes {{s:\"City\"}} and {{s:\"Total\"}}, save it to {{fn:io.BytesIO}} and close it. Print totals, high-to-low pairs, averages, bar count, whether the buffer has bytes, and a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+io)(?=[\s\S]*matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*lookup\s*=)(?=[\s\S]*\.get\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*ax\.bar\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*close\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Join your rows, totalled by city, then draw and save a bar chart in memory."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "pairs from your own orders",
    "ref": {
      "title": "tuple pair for two fields",
      "text": "A tuple groups two values into one key. (city, month) is a hashable tuple, so a dict can use the pair as one key.",
      "code": "pair = (city, order[\"month\"])\npairs.append(pair)\nprint(pairs[0])",
      "line": "A tuple groups two values into one key"
    },
    "lesson": {
      "lead": "A tuple groups two values into one key. (city, month) is a hashable tuple, so a dict can use the pair as one key. Build the pair for each joined order and keep it in a list.",
      "steps": [
        "Join the 6 orders with the 4 customers so each row has city and month.",
        "For each order, make pair = (city, order[\"month\"]) and append it to pairs.",
        "Print all pairs, the first pair and the last pair."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Preston\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Preston\"},\n    {\"id\": 4, \"city\": \"Lichfield\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {parcels[\"id\"]: parcels for parcels in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\npairs = []\nfor order in orders:\n    pair = (city, order[\"month\"])\n    pairs.append(pair)\nprint(\"pairs:\", pairs)\nprint(\"first pair:\", pairs[0])\nprint(\"last pair:\", pairs[-1])",
      "tip": "The first pair is (Preston, 2026-01) and the last is (Bath, 2026-02). The tuple holds city first and month second, so the order inside the tuple matters.",
      "output": "pairs: [('Bath', '2026-01'), ('Bath', '2026-01'), ('Bath', '2026-02'), ('Bath', '2026-02'), ('Bath', '2026-01'), ('Bath', '2026-02')]\nfirst pair: ('Bath', '2026-01')\nlast pair: ('Bath', '2026-02')\n"
    },
    "task": "Choose your own {{v:customers}} and {{v:orders}} with at least two months. Build {{v:lookup}}, join each order to its city and build the list {{v:pairs}} of city and month tuples. Print the pair count and the sorted pairs from your own data.",
    "expected": "",
    "hint": "Use two or three months. Append (city, month) for each joined order, sort the list and print its length and the list.",
    "intro": "Choose your own customers and orders, then print sorted city and month pairs.",
    "open": true
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "totals keyed by city and month",
    "ref": {
      "title": "dict keyed by a tuple",
      "text": "Use the tuple (city, month) as a dict key. Key = (city, order[\"month\"]) groups totals by two fields at once, and one lookup month_totals[(\"Bristol\", \"2026-01\")] reads one group by hand.",
      "code": "key = (city, order[\"month\"])\nmonth_totals[key] = month_totals.get(key, 0) + order[\"total\"]\nprint(month_totals[(\"Bristol\", \"2026-01\")])",
      "line": "Use the tuple (city, month) as a dict key"
    },
    "lesson": {
      "lead": "Use the tuple (city, month) as a dict key. Key = (city, order[\"month\"]) groups totals by two fields at once, and one lookup month_totals[(\"Bristol\", \"2026-01\")] reads one group by hand.",
      "steps": [
        "Join the 6 orders with the 4 customers, or look up city inside the loop.",
        "Build month_totals with key = (city, order[\"month\"]) and month_totals[key] = month_totals.get(key, 0) + order[\"total\"].",
        "Print the number of keys, one lookup by hand for Bristol in January and the full dict."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Bristol\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Bristol\"},\n    {\"id\": 4, \"city\": \"Winchester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {bookings[\"id\"]: bookings for bookings in customers}\nmonth_totals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    key = (city, order[\"month\"])\n    month_totals[key] = month_totals.get(key, 0) + order[\"total\"]\nprint(\"keys:\", len(month_totals))\nprint(\"Bristol Jan:\", month_totals[(\"Bristol\", \"2026-01\")])\nprint(\"all:\", month_totals)",
      "tip": "There are 5 composite keys from 6 orders. month_totals[(\"Bristol\", \"2026-01\")] is 30. Bristol February is 20 + 50 = 70 because two orders share that tuple key.",
      "output": "keys: 5\nBristol Jan: 30\nall: {('Bristol', '2026-01'): 30, ('Bath', '2026-01'): 45, ('Bristol', '2026-02'): 70, ('Winchester', '2026-01'): 25, ('Bath', '2026-02'): 35}\n"
    },
    "task": "Use the same tables. Build {{v:month_totals}} keyed by city and month tuples. Print the key count, the total for {{s:\"Bath\"}} and {{s:\"2026-01\"}}, and the whole dict. Required output: {{out:keys: 5\\nbath jan: 45\\nall: {('Bristol', '2026-01'): 30, ('bath', '2026-01'): 45, ('Bristol', '2026-02'): 70, ('Winchester', '2026-01'): 25, ('bath', '2026-02'): 35} }}.",
    "expected": "keys: 5\nbath jan: 45\nall: {('Bristol', '2026-01'): 30, ('bath', '2026-01'): 45, ('Bristol', '2026-02'): 70, ('Winchester', '2026-01'): 25, ('bath', '2026-02'): 35}",
    "hint": "The key is the tuple of city and order month. Use square brackets with a tuple to read one group by hand.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*month_totals = \{\})(?=[^]*key = \(city, order\["month"\]\))(?=[^]*month_totals\[key\] = month_totals\.get\(key, 0\) \+ order\["total"\])(?=[^]*print\("keys:", len\(month_totals\)\))(?=[^]*print\("Bath Jan:", month_totals\[\("Bath", "2026-01"\)\]\))(?=[^]*print\("all:", month_totals\))/,
      "message": "Build a dict keyed by (city, month) tuples, accumulate totals and print one tuple lookup by hand.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "count orders by city and month",
    "ref": {
      "title": "counts with tuple keys",
      "text": "Tuple keys also count rows in each group.",
      "code": "counts[key] = counts.get(key, 0) + 1\nprint(\"rows:\", len(orders), \"keys:\", len(counts))\nprint(counts[(\"Norwich\", \"2026-02\")])",
      "line": "Tuple keys also count rows in each group"
    },
    "lesson": {
      "lead": "Tuple keys also count rows in each group. Two orders in the same city and month share one tuple key, so the key count can be smaller than the order count while the counts add back to the rows.",
      "steps": [
        "Join each order to its city from lookup.",
        "Count rows per key = (city, order[\"month\"]) with counts[key] = counts.get(key, 0) + 1.",
        "Print the row count, key count, the Norwich February count and the counts dict."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Norwich\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Norwich\"},\n    {\"id\": 4, \"city\": \"Worcester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {logs[\"id\"]: logs for logs in customers}\ncounts = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    key = (city, order[\"month\"])\n    counts[key] = counts.get(key, 0) + 1\nprint(\"rows:\", len(orders))\nprint(\"keys:\", len(counts))\nprint(\"Norwich Feb count:\", counts[(\"Norwich\", \"2026-02\")])\nprint(\"counts:\", counts)",
      "tip": "There are 6 rows and 5 tuple keys. counts[(\"Norwich\", \"2026-02\")] is 2, and the counts add back to 6 rows. A tuple key groups two columns into one bucket.",
      "output": "rows: 6\nkeys: 5\nNorwich Feb count: 2\ncounts: {('Norwich', '2026-01'): 1, ('Bath', '2026-01'): 1, ('Norwich', '2026-02'): 2, ('Worcester', '2026-01'): 1, ('Bath', '2026-02'): 1}\n"
    },
    "task": "Use the same tables. Count orders per city and month tuple in {{v:visitors}}. Print the row count, key count, count for the {{s:\"Bath\"}} {{s:\"2026-01\"}} tuple, maximum count and visitors dict. Required output: {{out:rows: 6\\nkeys: 5\\nbath jan count: 1\\nmax count: 2\\ncounts: {('Norwich', '2026-01'): 1, ('bath', '2026-01'): 1, ('Norwich', '2026-02'): 2, ('Worcester', '2026-01'): 1, ('bath', '2026-02'): 1} }}.",
    "expected": "rows: 6\nkeys: 5\nbath jan count: 1\nmax count: 2\ncounts: {('Norwich', '2026-01'): 1, ('bath', '2026-01'): 1, ('Norwich', '2026-02'): 2, ('Worcester', '2026-01'): 1, ('bath', '2026-02'): 1}",
    "hint": "Use visitors[key] = visitors.get(key, 0) + 1 inside the loop. The key is a tuple of city and month.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*visitors = \{\})(?=[^]*key = \(city, order\["month"\]\))(?=[^]*visitors\[key\] = visitors\.get\(key, 0\) \+ 1)(?=[^]*print\("rows:", len\(orders\)\))(?=[^]*print\("keys:", len\(visitors\)\))(?=[^]*print\("Bath Jan count:", visitors\[\("Bath", "2026-01"\)\]\))(?=[^]*print\("max count:", max\(visitors\.values\(\)\)\))(?=[^]*print\("counts:", visitors\))/,
      "message": "Count rows per (city, month) tuple key and print row count, key count, a hand lookup and max count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "lookup tuple with default",
    "ref": {
      "title": "missing tuple default",
      "text": "Square brackets read a known tuple key and raise KeyError when the tuple is absent. get(missing_key, 0) gives a safe default for a pair that has no orders.",
      "code": "key = (\"Bath\", \"2026-01\")\nprint(month_totals[key])\nmissing_key = (\"Ely\", \"2026-02\")\nprint(\"missing default:\", month_totals.get(missing_key, 0))\nprint(\"has key:\", missing_key in month_totals)",
      "line": "Square brackets read a known tuple key and raise KeyError when the tuple is absent"
    },
    "lesson": {
      "lead": "Square brackets read a known tuple key and raise KeyError when the tuple is absent. month_totals.get(missing_key, 0) gives a safe default for a pair that has no orders.",
      "steps": [
        "Build month_totals keyed by (city, order[\"month\"]).",
        "Read the known key (\"Bath\", \"2026-01\") with square brackets.",
        "Use missing_key = (\"Ely\", \"2026-02\") with month_totals.get(missing_key, 0) and print whether the key is in the dict."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Exeter\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Exeter\"},\n    {\"id\": 4, \"city\": \"Ely\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {events[\"id\"]: events for events in customers}\nmonth_totals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    key = (city, order[\"month\"])\n    month_totals[key] = month_totals.get(key, 0) + order[\"total\"]\nkey = (\"Bath\", \"2026-01\")\nprint(\"found:\", month_totals[key])\nmissing_key = (\"Ely\", \"2026-02\")\nprint(\"missing default:\", month_totals.get(missing_key, 0))\nprint(\"has key:\", missing_key in month_totals)",
      "tip": "Bath in January has 45, so the direct tuple lookup gives 45. Ely in February has no order: get gives 0 and missing_key in month_totals is False.",
      "output": "found: 45\nmissing default: 0\nhas key: False\n"
    },
    "task": "Use the same tables. Build tuple-keyed {{v:month_totals}}. Read the {{s:\"Exeter\"}} {{s:\"2026-02\"}} key with square brackets, then read the missing {{s:\"Bath\"}} {{s:\"2026-03\"}} key with {{fn:month_totals.get}} and default {{n:0}}. Print the found total, the missing default and whether the missing key exists. Required output: {{out:found: 70\\nmissing default: 0\\nhas key: false}}.",
    "expected": "found: 70\nmissing default: 0\nhas key: false",
    "hint": "Use square brackets for the tuple you know exists and get with a zero default for the missing tuple.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*month_totals = \{\})(?=[^]*key = \(city, order\["month"\]\))(?=[^]*month_totals\[key\] = month_totals\.get\(key, 0\) \+ order\["total"\])(?=[^]*key = \("Exeter", "2026-02"\))(?=[^]*print\("found:", month_totals\[key\]\))(?=[^]*missing_key = \("Bath", "2026-03"\))(?=[^]*print\("missing default:", month_totals\.get\(missing_key, 0\)\))(?=[^]*print\("has key:", missing_key in month_totals\))/,
      "message": "Look up one known (city, month) tuple key and use dict.get with a zero default for a missing tuple key.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "sort tuple keys",
    "ref": {
      "title": "sort by tuple key",
      "text": "sorted(month_totals.items(), key=lambda kv: kv[0]) compares tuples as keys. Python compares the first value city first, then the second value month, so the pairs come out in city and month order.",
      "code": "ordered = sorted(month_totals.items(), key=lambda kv: kv[0])\nprint(ordered)\nprint(ordered[0][0], ordered[-1][0])",
      "line": "sorted(month_totals.items(), key=lambda kv: kv[0]) compares tuples as keys"
    },
    "lesson": {
      "lead": "sorted(month_totals.items(), key=lambda kv: kv[0]) compares tuples as keys. Python compares the first value city first, then the second value month, so the pairs come out in city and month order.",
      "steps": [
        "Build month_totals keyed by (city, order[\"month\"]).",
        "Sort month_totals.items() with key=lambda kv: kv[0].",
        "Print the sorted key and total pairs, the first key and the last key."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Durham\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Durham\"},\n    {\"id\": 4, \"city\": \"Wells\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {entries[\"id\"]: entries for entries in customers}\nmonth_totals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    key = (city, order[\"month\"])\n    month_totals[key] = month_totals.get(key, 0) + order[\"total\"]\nordered = sorted(month_totals.items(), key=lambda kv: kv[0])\nprint(\"sorted:\", ordered)\nprint(\"first key:\", ordered[0][0])\nprint(\"last key:\", ordered[-1][0])",
      "tip": "The sorted pairs start with (Bath, 2026-01) and end with (Wells, 2026-01). Tuple comparison checks city first and month second, so Bath comes before Durham and January before February.",
      "output": "sorted: [(('Bath', '2026-01'), 45), (('Bath', '2026-02'), 35), (('Durham', '2026-01'), 30), (('Durham', '2026-02'), 70), (('Wells', '2026-01'), 25)]\nfirst key: ('Bath', '2026-01')\nlast key: ('Wells', '2026-01')\n"
    },
    "task": "Use the same tables. Build tuple-keyed {{v:month_totals}} and sort the items by tuple key with {{fn:sorted}}. Print the sorted pairs, first key and last key. Required output: {{out:sorted: [(('bath', '2026-01'), 45), (('bath', '2026-02'), 35), (('Durham', '2026-01'), 30), (('Durham', '2026-02'), 70), (('Wells', '2026-01'), 25)]\\nfirst key: ('bath', '2026-01')\\nlast key: ('Wells', '2026-01')}}.",
    "expected": "sorted: [(('bath', '2026-01'), 45), (('bath', '2026-02'), 35), (('Durham', '2026-01'), 30), (('Durham', '2026-02'), 70), (('Wells', '2026-01'), 25)]\nfirst key: ('bath', '2026-01')\nlast key: ('Wells', '2026-01')",
    "hint": "Sort with a key function that returns kv[0], the tuple itself. Do not sort by the total here.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*month_totals = \{\})(?=[^]*key = \(city, order\["month"\]\))(?=[^]*ordered = sorted\(month_totals\.items\(\), key=lambda kv: kv\[0\]\))(?=[^]*print\("sorted:", ordered\))(?=[^]*print\("first key:", ordered\[0\]\[0\]\))(?=[^]*print\("last key:", ordered\[-1\]\[0\]\))/,
      "message": "Sort composite tuple keys by city then month with sorted key lambda kv: kv[0].",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "composite key challenge",
    "intro": "No new words. Pick your own customers and orders and total them by city and month tuples.",
    "task": "Choose your own customer list {{v:customers}} with at least three rows (each with {{s:\"id\"}} and {{s:\"city\"}}) and order list {{v:orders}} with at least five rows (each with {{s:\"customer_id\"}}, {{s:\"total\"}} and {{s:\"month\"}}). Build {{v:lookup}} and a {{v:month_totals}} dict keyed by {{v:city}} and {{v:month}} tuples, adding each order total. Read one tuple key that exists into {{v:found}}. Choose a different tuple key that is missing and read it with default {{n:0}} into {{v:missing_value}}. Sort the tuple-keyed items in {{v:ordered}}. Print the number of month total entries, found total, missing default, whether the missing key is in month_totals, sorted items, and a line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*lookup\s*=)(?=[\s\S]*month_totals\s*=\s*\{\})(?=[\s\S]*=\s*\(\s*[^)]*city[^)]*,\s*[^)]*month[^)]*\))(?=[\s\S]*\.get\s*\([^)]*,[^)]*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Key month_totals by (city, month) tuples, use get for a missing key, sort the items and print the results."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "lookup by hand loop",
    "ref": {
      "title": "lookup by hand vs dict",
      "text": "A lookup by hand scans the customer list with a loop until c[\"id\"] matches. It finds the same customer as lookup[cid] but takes one step per row.",
      "code": "for c in customers:\n    if c[\"id\"] == cid:\n        found = c\n        break\nprint(found)\nprint(lookup[cid])",
      "line": "A lookup by hand scans the customer list with a loop until c[\"id\"] matches"
    },
    "lesson": {
      "lead": "A lookup by hand scans the customer list with a loop until c[\"id\"] matches. It finds the same customer as lookup[cid] but takes one step per row. The dict lookup replaces that scan.",
      "steps": [
        "Store the customers and build lookup = {c[\"id\"]: c for c in customers}.",
        "Find customer 2 with a manual for loop over customers and a break when c[\"id\"] == 2.",
        "Print the manual result, the dict lookup result and whether they match."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Carlisle\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Carlisle\"},\n    {\"id\": 4, \"city\": \"Truro\"}\n]\nlookup = {c[\"id\"]: c for c in customers}\ncid = 2\nfound = None\nfor c in customers:\n    if c[\"id\"] == cid:\n        found = c\n        break\nprint(\"by hand:\", found)\nprint(\"by dict:\", lookup[cid])\nprint(\"same result:\", found == lookup[cid])",
      "tip": "The loop checks the list from the start until id 2 matches. The dict lookup jumps straight to key 2. Both give the same dict, and found == lookup[cid] is True.",
      "output": "by hand: {'id': 2, 'city': 'Bath'}\nby dict: {'id': 2, 'city': 'Bath'}\nsame result: True\n"
    },
    "task": "Use the same {{v:customers}}. Find customer {{n:3}} with a manual loop that breaks when the id matches, and also build {{v:lookup}}. Print the manual city, the dict city and whether the results match. Required output: {{out:manual city: Carlisle\\ndict city: Carlisle\\nsame result: true}}.",
    "expected": "manual city: Carlisle\ndict city: Carlisle\nsame result: true",
    "hint": "Start found as None before the loop. Inside the loop, set found to the matching row and break.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*found = None)(?=[^]*for c in customers:)(?=[^]*if c\["id"\] == 3:)(?=[^]*found = c)(?=[^]*break)(?=[^]*print\("manual city:", found\["city"\]\))(?=[^]*print\("dict city:", lookup\[3\]\["city"\]\))(?=[^]*print\("same result:", found == lookup\[3\]\))/,
      "message": "Find one customer by hand with a loop and compare it with the dict lookup by id.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "order ids stay unique",
    "ref": {
      "title": "order ids stay unique",
      "text": "A lookup join matches each order to at most one customer dict, because a dict has one value per key.",
      "code": "order_ids = [row[\"order_id\"] for row in joined]\nprint(\"rows:\", len(order_ids), \"unique:\", len(set(order_ids)))\nprint(\"all unique:\", len(order_ids) == len(set(order_ids)))",
      "line": "A lookup join matches each order to at most one customer dict, because a dict has one value…"
    },
    "lesson": {
      "lead": "A lookup join matches each order to at most one customer dict, because a dict has one value per key. The joined table keeps one row per order, so the order id list has no repeats and its length equals the set length.",
      "steps": [
        "Join the 4 customers and 6 orders into joined rows.",
        "Build order_ids from joined with a list comprehension.",
        "Print the row count, unique id count and whether all order ids are unique."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Lincoln\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Lincoln\"},\n    {\"id\": 4, \"city\": \"Salisbury\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_customers[\"id\"]: my_customers for my_customers in customers}\njoined = []\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\norder_ids = [row[\"order_id\"] for row in joined]\nprint(\"rows:\", len(order_ids))\nprint(\"unique:\", len(set(order_ids)))\nprint(\"all unique:\", len(order_ids) == len(set(order_ids)))",
      "tip": "There are 6 joined rows and 6 unique order ids, so all unique is True. Even customer 1 with two orders gives two different order ids, 101 and 103, so no order row repeats.",
      "output": "rows: 6\nunique: 6\nall unique: True\n"
    },
    "task": "Use the same tables. Join the orders and collect order ids in {{v:order_ids}}. Print the row count, number of unique ids and whether all ids are unique. Required output: {{out:rows: 6\\nunique: 6\\nall unique: true}}.",
    "expected": "rows: 6\nunique: 6\nall unique: true",
    "hint": "Compare len(order_ids) with len(set(order_ids)). Equal lengths mean every order id appears once.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*joined\.append\(\{)(?=[^]*order_ids = \[row\["order_id"\] for row in joined\])(?=[^]*print\("rows:", len\(order_ids\)\))(?=[^]*print\("unique:", len\(set\(order_ids\)\)\))(?=[^]*print\("all unique:", len\(order_ids\) == len\(set\(order_ids\)\)\))/,
      "message": "Join orders and check that every order id appears once by comparing the list length with the set length.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "find duplicate customer ids",
    "ref": {
      "title": "find duplicate ids",
      "text": "Count how often each customer id occurs before building the lookup. Ids with a count above 1 are duplicates.",
      "code": "id_counts[id] = id_counts.get(id, 0) + 1\nduplicates = sorted([customers for customers, v in id_counts.items() if v > 1])\nprint(\"duplicates:\", duplicates)",
      "line": "Count how often each customer id occurs before building the lookup"
    },
    "lesson": {
      "lead": "Count how often each customer id occurs before building the lookup. Ids with a count above 1 are duplicates. A loop shows the duplicate ids, and the dict comprehension keeps the last dict for each of them.",
      "steps": [
        "Store the 4 customers plus a second id 2 with city Chichester at the end.",
        "Count each id in id_counts with id_counts[id] = id_counts.get(id, 0) + 1.",
        "List sorted duplicate ids with count above 1, build lookup and print the kept city."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Derby\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Derby\"},\n    {\"id\": 4, \"city\": \"Chichester\"},\n    {\"id\": 2, \"city\": \"Chichester\"}\n]\nid_counts = {}\nfor my_buyers in customers:\n    id_counts[my_buyers[\"id\"]] = id_counts.get(my_buyers[\"id\"], 0) + 1\nduplicates = sorted([my_clients for my_clients, v in id_counts.items() if v > 1])\nlookup = {my_buyers[\"id\"]: my_buyers for my_buyers in customers}\nprint(\"id counts:\", id_counts)\nprint(\"duplicates:\", duplicates)\nprint(\"kept city for 2:\", lookup[2][\"city\"])",
      "tip": "id_counts shows id 2 twice, so duplicates is [2]. The lookup keeps the last dict for id 2, city Chichester. Count first so a duplicate does not pass by unseen.",
      "output": "id counts: {1: 1, 2: 2, 3: 1, 4: 1}\nduplicates: [2]\nkept city for 2: Chichester\n"
    },
    "task": "Use the same {{n:5}} customer rows. Count ids in {{v:id_counts}}, list duplicate ids sorted in {{v:duplicates}}, build {{v:lookup}} and print duplicates, the count for id {{n:2}} and the kept city for id {{n:2}}. Required output: {{out:duplicates: [2]\\ncount for 2: 2\\nkept city for 2: Chichester}}.",
    "expected": "duplicates: [2]\ncount for 2: 2\nkept city for 2: Chichester",
    "hint": "Count each id with id_counts.get(id, 0) + 1. Keep ids whose count is above 1 and sort them.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*\{"id": 2, "city": "Chichester"\})(?=[^]*id_counts = \{\})(?=[^]*id_counts\[c\["id"\]\] = id_counts\.get\(c\["id"\], 0\) \+ 1)(?=[^]*duplicates = sorted\(\[k for k, v in id_counts\.items\(\) if v > 1\]\))(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*print\("duplicates:", duplicates\))(?=[^]*print\("count for 2:", id_counts\[2\]\))(?=[^]*print\("kept city for 2:", lookup\[2\]\["city"\]\))/,
      "message": "Count customer ids to list duplicate ids and show which city the last-wins lookup keeps.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "check the total after join",
    "ref": {
      "title": "total before and after",
      "text": "The sum of matched order totals before the join should equal the sum of joined row totals after it. Compare before and after with == to catch a join that drops or duplicates money.",
      "code": "before = sum(order[\"total\"] for order in matched_orders)\nafter = sum(row[\"total\"] for row in joined)\nprint(\"same total:\", before == after)",
      "line": "The sum of matched order totals before the join should equal the sum of joined row totals…"
    },
    "lesson": {
      "lead": "The sum of matched order totals before the join should equal the sum of joined row totals after it. Compare before and after with == to catch a join that drops or duplicates money.",
      "steps": [
        "Store the customers and 6 orders, build lookup and keep matched orders whose customer exists.",
        "Join those matched orders into joined rows.",
        "Print the total before the join, the total after the join and whether they are equal."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Preston\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Preston\"},\n    {\"id\": 4, \"city\": \"Hereford\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_callers[\"id\"]: my_callers for my_callers in customers}\nmatched_orders = [order for order in orders if order[\"customer_id\"] in lookup]\njoined = []\nfor order in matched_orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\nbefore = sum(order[\"total\"] for order in matched_orders)\nafter = sum(row[\"total\"] for row in joined)\nprint(\"before:\", before)\nprint(\"after:\", after)\nprint(\"same total:\", before == after)",
      "tip": "Before is 205 and after is 205, so same total is True. If a join duplicated a row, after would be larger; if it dropped a row, after would be smaller.",
      "output": "before: 205\nafter: 205\nsame total: True\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Keep only orders whose customer id is in {{v:lookup}}, join them, and print the total before the join, the total after and whether the totals match. Required output: {{out:before: 205\\nafter: 205\\nsame total: true}}.",
    "expected": "before: 205\nafter: 205\nsame total: true",
    "hint": "Filter matched orders with customer_id in lookup. Sum order totals before joining and sum joined totals after.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*matched_orders = \[order for order in orders if order\["customer_id"\] in lookup\])(?=[^]*joined\.append\(\{)(?=[^]*before = sum\(order\["total"\] for order in matched_orders\))(?=[^]*after = sum\(row\["total"\] for row in joined\))(?=[^]*print\("before:", before\))(?=[^]*print\("after:", after\))(?=[^]*print\("same total:", before == after\))/,
      "message": "Join matched orders and check that the order total before the join equals the total after the join.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "unknown city bucket",
    "ref": {
      "title": "explicit unknown bucket",
      "text": "A default bucket can be safe when it is named and counted. get(\"unknown\", 0) makes the missing money visible instead of hiding it inside a real city.",
      "code": "customer = lookup.get(cid, {\"city\": \"unknown\"})\ntotals[city] = totals.get(city, 0) + order[\"total\"]\nprint(\"unknown total:\", totals.get(\"unknown\", 0))",
      "line": "A default bucket can be safe when it is named and counted"
    },
    "lesson": {
      "lead": "A default bucket can be safe when it is named and counted. Keep unmatched orders with city unknown, then totals.get(\"unknown\", 0) makes the missing money visible instead of hiding it inside a real city.",
      "steps": [
        "Store the customers and 7 orders with the missing customer 9.",
        "Join with lookup.get(cid, {\"city\": \"unknown\"}) and add every order total to totals by city.",
        "Print totals, the unknown total and the order count."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Bristol\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Bristol\"},\n    {\"id\": 4, \"city\": \"Lichfield\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {my_members[\"id\"]: my_members for my_members in customers}\ntotals = {}\nrows = 0\nfor order in orders:\n    customer = lookup.get(order[\"customer_id\"], {\"city\": \"unknown\"})\n    city = customer[\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\n    rows += 1\nprint(\"rows:\", rows)\nprint(\"totals:\", totals)\nprint(\"unknown total:\", totals.get(\"unknown\", 0))",
      "tip": "Order 107 with total 40 lands in the unknown bucket. The real city totals stay 100, 80 and 25, and unknown total 40 shows the missing money in plain sight.",
      "output": "rows: 7\ntotals: {'Bristol': 100, 'Bath': 80, 'Lichfield': 25, 'unknown': 40}\nunknown total: 40\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Join with default city unknown, add every order total to {{v:members}} and print the row count, members dict, unknown total and order count. Required output: {{out:rows: 7\\ntotals: {'Bristol': 100, 'bath': 80, 'Lichfield': 25, 'unknown': 40}\\nunknown total: 40\\norders: 7}}.",
    "expected": "rows: 7\ntotals: {'Bristol': 100, 'bath': 80, 'Lichfield': 25, 'unknown': 40}\nunknown total: 40\norders: 7",
    "hint": "Use a default dict with city unknown in get. Add every order total to members under its joined city, including unknown.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*customer = lookup\.get\(order\["customer_id"\], \{"city": "unknown"\}\))(?=[^]*members\[city\] = members\.get\(city, 0\) \+ order\["total"\])(?=[^]*print\("rows:", rows\))(?=[^]*print\("totals:", members\))(?=[^]*print\("unknown total:", members\.get\("unknown", 0\)\))(?=[^]*print\("orders:", len\(orders\)\))/,
      "message": "Keep unmatched rows in an explicit unknown city bucket and print the visible unknown total.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "sales report with tuple keys",
    "intro": "No new words. Pick your own sellers with a repeat and sales with a missing seller, then report.",
    "task": "Choose your own seller list {{v:sellers}} with at least four rows (each with {{s:\"id\"}} and {{s:\"city\"}}) and make one seller id repeat. Choose your own sales list {{v:sales}} with at least five rows (each with {{s:\"order_id\"}}, {{s:\"seller_id\"}}, {{s:\"total\"}} and {{s:\"month\"}}) and include one sale with a missing seller id. Build {{v:lookup}}, find repeated seller ids, join matched sales into {{v:joined}} and list missing order ids in {{v:misses}}. Check that joined order ids are unique, compare total sales before and after the join, build city totals and averages, name the top average city, add every sale to {{v:all_totals}} with default city {{s:\"unknown\"}}, and sort city-month pairs. Print duplicates, whether order ids are unique, joined count, misses, before and after totals and whether they match, city totals, top city with its average, unknown total, sorted pairs, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*lookup\s*=)(?=[\s\S]*duplicates\s*=)(?=[\s\S]*joined\.append\s*\()(?=[\s\S]*misses\s*=)(?=[\s\S]*averages\s*=)(?=[\s\S]*unknown)(?=[\s\S]*pairs\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Build lookup, duplicates, joined rows, misses, totals, averages, an unknown bucket and sorted city-month pairs."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "report counts line",
    "ref": {
      "title": "counts line with f-string",
      "text": "One f-string can build a whole report line. Put the joined count, the order count and the misses list in an f-string so the line shows both how many rows joined and which orders missed.",
      "code": "line = f\"joined {len(joined)} of {len(orders)} orders; misses: {misses}\"\nprint(line)",
      "line": "One f-string can build a whole report line"
    },
    "lesson": {
      "lead": "One f-string can build a whole report line. Put the joined count, the order count and the misses list in an f-string so the line shows both how many rows joined and which orders missed.",
      "steps": [
        "Store the customers and 7 orders with the missing customer 9.",
        "Join matched rows with lookup.get and collect missed order ids in misses.",
        "Print f\"joined {len(joined)} of {len(orders)} orders; misses: {misses}\"."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Norwich\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Norwich\"},\n    {\"id\": 4, \"city\": \"Winchester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 107, \"customer_id\": 9, \"total\": 40, \"month\": \"2026-02\"}\n]\nlookup = {my_shoppers[\"id\"]: my_shoppers for my_shoppers in customers}\njoined = []\nmisses = []\nfor order in orders:\n    customer = lookup.get(order[\"customer_id\"])\n    if customer is None:\n        misses.append(order[\"order_id\"])\n        continue\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": customer[\"city\"], \"total\": order[\"total\"], \"month\": order[\"month\"]})\nline = f\"joined {len(joined)} of {len(orders)} orders; misses: {misses}\"\nprint(line)",
      "tip": "The line is joined 6 of 7 orders; misses: [107]. The f-string puts the counts and the actual miss list on one readable line.",
      "output": "joined 6 of 7 orders; misses: [107]\n"
    },
    "task": "Use the same {{v:customers}} and {{n:7}} orders. Join with {{fn:lookup.get}}, collect misses in {{v:misses}} and print one f-string line with joined count, order count and misses. Required output: {{out:joined 6 of 7 orders; misses: [107]}}.",
    "expected": "joined 6 of 7 orders; misses: [107]",
    "hint": "Use an f-string with braces around len(joined), len(orders) and misses.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*customer = lookup\.get\(order\["customer_id"\]\))(?=[^]*if customer is None:)(?=[^]*misses\.append\(order\["order_id"\]\))(?=[^]*continue)(?=[^]*line = f"joined \{len\(joined\)\} of \{len\(orders\)\} orders; misses: \{misses\}")(?=[^]*print\(line\))/,
      "message": "Join matched rows, collect misses and print one f-string counts line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "report totals line",
    "ref": {
      "title": "totals line from pairs",
      "text": "A generator inside join turns sorted city and total pairs into one line. f\"{city}: {total}\" formats each pair and \", \".join(...) puts the pieces together in order.",
      "code": "line = \", \".join(f\"{city}: {total}\" for city, total in ordered)\nprint(line)",
      "line": "A generator inside join turns sorted city and total pairs into one line"
    },
    "lesson": {
      "lead": "A generator inside join turns sorted city and total pairs into one line. f\"{city}: {total}\" formats each pair and \", \".join(...) puts the pieces together in order.",
      "steps": [
        "Join the 6 complete orders, build totals per city and sort with sorted(totals.items(), key=lambda kv: kv[1], reverse=True).",
        "Build line = \", \".join(f\"{city}: {total}\" for city, total in ordered).",
        "Print the totals line."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Exeter\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Exeter\"},\n    {\"id\": 4, \"city\": \"Worcester\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_vendors[\"id\"]: my_vendors for my_vendors in customers}\ntotals = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\nordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\nline = \", \".join(f\"{city}: {total}\" for city, total in ordered)\nprint(line)",
      "tip": "The line is Exeter: 100, Bath: 80, Worcester: 25. The sorted pairs stay in high to low order because ordered is already sorted.",
      "output": "Exeter: 100, Bath: 80, Worcester: 25\n"
    },
    "task": "Use the same {{n:4}} customers and {{n:6}} complete orders. Build city totals, sort them high to low and print one comma-separated line of city and total pairs. Required output: {{out:Exeter: 100, bath: 80, Worcester: 25}}.",
    "expected": "Exeter: 100, bath: 80, Worcester: 25",
    "hint": "Sort totals.items() by value in reverse order, format each pair inside an f-string and join the strings with a comma and space.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*totals = \{\})(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ order\["total"\])(?=[^]*ordered = sorted\(totals\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*line = ", "\.join\(f"\{city\}: \{total\}" for city, total in ordered\))(?=[^]*print\(line\))/,
      "message": "Sort city totals high to low and print them as one comma-separated line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "report averages line",
    "ref": {
      "title": "averages line two decimals",
      "text": "Format each average to two decimals inside an f-string. The format code {value:.2f} turns 40.0 into 40.00, which keeps decimal places lined up in a report line.",
      "code": "line = \", \".join(f\"{city}: {averages[city]:.2f}\" for city in sorted(averages))\nprint(line)",
      "line": "Format each average to two decimals inside an f-string"
    },
    "lesson": {
      "lead": "Format each average to two decimals inside an f-string. The format code {value:.2f} turns 40.0 into 40.00, which keeps decimal places lined up in a report line.",
      "steps": [
        "Join the 6 complete orders and build totals and counts per city.",
        "Build averages[city] = totals[city] / counts[city] for each city.",
        "Print \", \".join(f\"{city}: {averages[city]:.2f}\" for city in sorted(averages))."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Durham\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Durham\"},\n    {\"id\": 4, \"city\": \"Ely\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_suppliers[\"id\"]: my_suppliers for my_suppliers in customers}\ntotals = {}\ncounts = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\n    counts[city] = counts.get(city, 0) + 1\naverages = {city: totals[city] / counts[city] for city in totals}\nline = \", \".join(f\"{city}: {averages[city]:.2f}\" for city in sorted(averages))\nprint(line)",
      "tip": "The line is Bath: 40.00, Durham: 33.33, Ely: 25.00. The format code :.2f shows two decimals for every city, including the whole number 40 and 25.",
      "output": "Bath: 40.00, Durham: 33.33, Ely: 25.00\n"
    },
    "task": "Use the same tables and {{n:6}} complete orders. Build city totals, counts and averages. Print one comma-separated line of city averages with {{n:2}} decimals, sorted by city. Required output: {{out:bath: 40.00, Durham: 33.33, Ely: 25.00}}.",
    "expected": "bath: 40.00, Durham: 33.33, Ely: 25.00",
    "hint": "Divide each city total by its count. Format each average with two decimals inside an f-string and join the entries.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*totals = \{\})(?=[^]*counts = \{\})(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ order\["total"\])(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*averages = \{city: totals\[city\] \/ counts\[city\] for city in totals\})(?=[^]*print\(", "\.join\(f"\{city\}: \{averages\[city\]:\.2f\}" for city in sorted\(averages\)\)\))/,
      "message": "Compute average order per city and print a comma-separated averages line with two decimals.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "top average city",
    "ref": {
      "title": "top average city",
      "text": "Sort the averages dict by value, highest first, and take the first pair. The average uses total divided by count, so a small city with one large order can beat a larger city.",
      "code": "ranked = sorted(averages.items(), key=lambda kv: kv[1], reverse=True)\nprint(\"top average city:\", ranked[0][0], ranked[0][1])\nprint(\"top average:\", round(ranked[0][1], 2))",
      "line": "Sort the averages dict by value, highest first, and take the first pair"
    },
    "lesson": {
      "lead": "Sort the averages dict by value, highest first, and take the first pair. The average uses total divided by count, so a small city with one large order can beat a larger city.",
      "steps": [
        "Join the 6 complete orders and build totals, counts and averages per city.",
        "Sort averages.items() with key=lambda kv: kv[1] and reverse=True.",
        "Print the top average city and its rounded average."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Chester\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Chester\"},\n    {\"id\": 4, \"city\": \"Wells\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_dealers[\"id\"]: my_dealers for my_dealers in customers}\ntotals = {}\ncounts = {}\nfor order in orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    totals[city] = totals.get(city, 0) + order[\"total\"]\n    counts[city] = counts.get(city, 0) + 1\naverages = {city: totals[city] / counts[city] for city in totals}\nranked = sorted(averages.items(), key=lambda kv: kv[1], reverse=True)\nprint(\"ranked averages:\", ranked)\nprint(\"top average city:\", ranked[0][0], ranked[0][1])\nprint(\"top average:\", round(ranked[0][1], 2))",
      "tip": "Bath has the top average: 80 divided by 2 is 40.0. Chester has the top total at 100, but its average is 33.33. Total and average can pick different winners.",
      "output": "ranked averages: [('Bath', 40.0), ('Chester', 33.333333333333336), ('Wells', 25.0)]\ntop average city: Bath 40.0\ntop average: 40.0\n"
    },
    "task": "Use the same tables and {{n:6}} orders. Build averages per city and rank them high to low. Print the ranked pairs, the top average city with its average, and the rounded top average. Required output: {{out:ranked averages: [('bath', 40.0), ('Chester', 33.333333333333336), ('Wells', 25.0)]\\ntop average city: bath 40.0\\ntop average: 40.0}}.",
    "expected": "ranked averages: [('bath', 40.0), ('Chester', 33.333333333333336), ('Wells', 25.0)]\ntop average city: bath 40.0\ntop average: 40.0",
    "hint": "Sort averages.items(), not totals.items(). The highest average is at position zero.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*totals = \{\})(?=[^]*counts = \{\})(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ order\["total"\])(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*averages = \{city: totals\[city\] \/ counts\[city\] for city in totals\})(?=[^]*ranked = sorted\(averages\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*print\("ranked averages:", ranked\))(?=[^]*print\("top average city:", ranked\[0\]\[0\], ranked\[0\]\[1\]\))(?=[^]*print\("top average:", round\(ranked\[0\]\[1\], 2\)\))/,
      "message": "Sort city averages high to low and print the top average city and value.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "checks pass line",
    "ref": {
      "title": "join checks in one line",
      "text": "A good report states its checks. Build three booleans for unique order ids, a matching before and after total, and accounted orders; print them together on one summary line.",
      "code": "ok_ids = len(order_ids) == len(set(order_ids))\nok_total = before == after\nok_rows = len(joined) + len(misses) == len(orders)\nprint(f\"order ids unique: {ok_ids}; total match: {ok_total}; orders accounted: {ok_rows}\")",
      "line": "A good report states its checks"
    },
    "lesson": {
      "lead": "A good report states its checks. Build three booleans for unique order ids, a matching before and after total, and accounted orders; print them together on one summary line.",
      "steps": [
        "Store the 4 customers and 6 complete orders, build lookup and join the matched orders.",
        "Compute order_ids, before and after totals, and a misses list that is empty.",
        "Build ok_ids, ok_total and ok_rows booleans, then print them together on one f-string line."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Carlisle\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Carlisle\"},\n    {\"id\": 4, \"city\": \"Ripon\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 1, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 3, \"total\": 50, \"month\": \"2026-02\"},\n    {\"order_id\": 105, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 106, \"customer_id\": 2, \"total\": 35, \"month\": \"2026-02\"}\n]\nlookup = {my_clerks[\"id\"]: my_clerks for my_clerks in customers}\nmatched_orders = [order for order in orders if order[\"customer_id\"] in lookup]\njoined = []\nfor order in matched_orders:\n    city = lookup[order[\"customer_id\"]][\"city\"]\n    joined.append({\"order_id\": order[\"order_id\"], \"customer_id\": order[\"customer_id\"], \"city\": city, \"total\": order[\"total\"], \"month\": order[\"month\"]})\nmisses = [order[\"order_id\"] for order in orders if order[\"customer_id\"] not in lookup]\norder_ids = [row[\"order_id\"] for row in joined]\nbefore = sum(order[\"total\"] for order in matched_orders)\nafter = sum(row[\"total\"] for row in joined)\nok_ids = len(order_ids) == len(set(order_ids))\nok_total = before == after\nok_rows = len(joined) + len(misses) == len(orders)\nprint(f\"order ids unique: {ok_ids}; total match: {ok_total}; orders accounted: {ok_rows}\")",
      "tip": "All three checks are True for the complete join. The line stays one short sentence while covering duplicates, money and row accounting.",
      "output": "order ids unique: True; total match: True; orders accounted: True\n"
    },
    "task": "Use the same {{n:4}} customers and {{n:7}} orders. Join matched rows, collect misses, then check unique order ids, total match and row accounting. Print one summary line with the three booleans. Required output: {{out:order ids unique: true; total match: true; orders accounted: true}}.",
    "expected": "order ids unique: true; total match: true; orders accounted: true",
    "hint": "Row accounting compares joined plus misses with orders. For seven orders, six joined and one miss gives True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*orders = \[)(?=[^]*\{"order_id": 107, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*matched_orders = \[order for order in orders if order\["customer_id"\] in lookup\])(?=[^]*misses = \[order\["order_id"\] for order in orders if order\["customer_id"\] not in lookup\])(?=[^]*order_ids = \[row\["order_id"\] for row in joined\])(?=[^]*before = sum\(order\["total"\] for order in matched_orders\))(?=[^]*after = sum\(row\["total"\] for row in joined\))(?=[^]*ok_ids = len\(order_ids\) == len\(set\(order_ids\)\))(?=[^]*ok_total = before == after)(?=[^]*ok_rows = len\(joined\) \+ len\(misses\) == len\(orders\))(?=[^]*print\(f"order ids unique: \{ok_ids\}; total match: \{ok_total\}; orders accounted: \{ok_rows\}"\))/,
      "message": "Join matched rows, collect misses and print one summary line with three boolean join checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your join report lines",
    "intro": "No new words. Pick your own customers and orders, join them and print short report lines.",
    "task": "Pick your own customer list {{v:customers}} with at least three rows (each with {{s:\"id\"}} and {{s:\"city\"}}) and order list {{v:orders}} with at least five rows (each with {{s:\"customer_id\"}} and {{s:\"total\"}}), including one order with a missing customer id. Build {{v:lookup}}, join with {{fn:lookup.get}}, collect missing order ids in {{v:misses}} and matched rows in {{v:joined}}. Build totals and counts per city, ordered totals high to low, averages, and ranked averages. Print a counts line, a sorted totals line, an averages line with two decimals, the top average city with its average, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*lookup\s*=)(?=[\s\S]*lookup\.get\s*\()(?=[\s\S]*misses\.append\s*\()(?=[\s\S]*totals\s*=\s*\{\})(?=[\s\S]*counts\s*=\s*\{\})(?=[\s\S]*averages\s*=)(?=[\s\S]*reverse\s*=\s*True)(?=[\s\S]*print\s*\()/,
      "message": "Use lookup.get to join, keep misses, build totals and averages, sort high to low and print the report lines."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: load and join",
    "ref": {
      "title": "project data and join",
      "text": "The project has 8 customers and 12 orders. Order 112 points at customer id 9, which is not in the customer table.",
      "code": "try:\n    city = lookup[order[\"customer_id\"]][\"city\"]\nexcept KeyError:\n    misses.append(order[\"order_id\"])\n    continue\njoined.append({\"order_id\": order[\"order_id\"], ... \"city\": city ...})",
      "line": "The project has 8 customers and 12 orders"
    },
    "lesson": {
      "lead": "The project has 8 customers and 12 orders. Order 112 points at customer id 9, which is not in the customer table. A try and KeyError join keeps 11 matched rows and a misses list with the bad order id.",
      "steps": [
        "Store the 8 project customers and 12 project orders exactly as given.",
        "Build lookup = {c[\"id\"]: c for c in customers}. Loop over orders with a direct lookup inside try; on KeyError append the order id to misses and continue.",
        "Append matched rows with keys order_id, customer_id, city, total and month, then print customer count, order count, joined count, misses and the last joined row."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Derby\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Derby\"},\n    {\"id\": 4, \"city\": \"Truro\"},\n    {\"id\": 5, \"city\": \"Bath\"},\n    {\"id\": 6, \"city\": \"Derby\"},\n    {\"id\": 7, \"city\": \"Truro\"},\n    {\"id\": 8, \"city\": \"Bath\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 3, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 105, \"customer_id\": 5, \"total\": 15, \"month\": \"2026-02\"},\n    {\"order_id\": 106, \"customer_id\": 6, \"total\": 40, \"month\": \"2026-01\"},\n    {\"order_id\": 107, \"customer_id\": 7, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 108, \"customer_id\": 8, \"total\": 10, \"month\": \"2026-01\"},\n    {\"order_id\": 109, \"customer_id\": 1, \"total\": 22, \"month\": \"2026-02\"},\n    {\"order_id\": 110, \"customer_id\": 5, \"total\": 18, \"month\": \"2026-02\"},\n    {\"order_id\": 111, \"customer_id\": 2, \"total\": 12, \"month\": \"2026-02\"},\n    {\"order_id\": 112, \"customer_id\": 9, \"total\": 50, \"month\": \"2026-02\"}\n]\nlookup = {c[\"id\"]: c for c in customers}\njoined = []\nmisses = []\nfor order in orders:\n    try:\n        city = lookup[order[\"customer_id\"]][\"city\"]\n    except KeyError:\n        misses.append(order[\"order_id\"])\n        continue\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\nprint(\"customers:\", len(customers))\nprint(\"orders:\", len(orders))\nprint(\"joined:\", len(joined))\nprint(\"misses:\", misses)\nprint(\"first joined:\", joined[0])\nprint(\"last joined:\", joined[-1])",
      "tip": "There are 8 customers, 12 orders, 11 joined rows and misses [112]. The last joined row is order 111 with customer 2 and city Bath.",
      "output": "customers: 8\norders: 12\njoined: 11\nmisses: [112]\nfirst joined: {'order_id': 101, 'customer_id': 1, 'city': 'Derby', 'total': 30, 'month': '2026-01'}\nlast joined: {'order_id': 111, 'customer_id': 2, 'city': 'Bath', 'total': 12, 'month': '2026-02'}\n"
    },
    "task": "Use the same {{n:8}} customers and {{n:12}} orders. Build {{v:lookup}} and join with a try block and {{fn:KeyError}}, collecting misses. Print the customer count, order count, joined count, misses and last joined row. Required output: {{out:customers: 8\\norders: 12\\njoined: 11\\nmisses: [112]\\nlast joined: {'order_id': 111, 'customer_id': 2, 'city': 'bath', 'total': 12, 'month': '2026-02'} }}.",
    "expected": "customers: 8\norders: 12\njoined: 11\nmisses: [112]\nlast joined: {'order_id': 111, 'customer_id': 2, 'city': 'bath', 'total': 12, 'month': '2026-02'}",
    "hint": "The missing customer id is 9 on order 112. Add 112 to misses in the except block and continue before appending a row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*\{"id": 8, "city": "Bath"\})(?=[^]*orders = \[)(?=[^]*\{"order_id": 112, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*try:)(?=[^]*city = lookup\[order\["customer_id"\]\]\["city"\])(?=[^]*except KeyError:)(?=[^]*misses\.append\(order\["order_id"\]\))(?=[^]*continue)(?=[^]*joined\.append\(\{)(?=[^]*print\("customers:", len\(customers\)\))(?=[^]*print\("orders:", len\(orders\)\))(?=[^]*print\("joined:", len\(joined\)\))(?=[^]*print\("misses:", misses\))(?=[^]*print\("last joined:", joined\[-1\]\))/,
      "message": "Hard-code the 8 project customers and 12 project orders, join with try and KeyError, collect misses and print counts and the last row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: totals and averages",
    "ref": {
      "title": "project totals and averages",
      "text": "From the matched project rows, build totals and counts per city. Sort totals high to low with sorted(totals.items(), key=lambda kv: kv[1], reverse=True), then compute averages[city] = round(totals[city] / counts[city], 2).",
      "code": "ordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\naverages = {city: round(totals[city] / counts[city], 2) for city in sorted(totals)}\nprint(\"sorted totals:\", ordered)\nprint(\"averages:\", averages)",
      "line": "From the matched project rows, build totals and counts per city"
    },
    "lesson": {
      "lead": "From the matched project rows, build totals and counts per city. Sort totals high to low with sorted(totals.items(), key=lambda kv: kv[1], reverse=True), then compute averages[city] = round(totals[city] / counts[city], 2).",
      "steps": [
        "Store the 8 project customers and 12 project orders, then join matched rows and collect misses.",
        "Build totals and counts per city from joined rows.",
        "Sort totals high to low, build the sorted averages dict rounded to 2 decimals, and print both plus the top average city."
      ],
      "code": "customers = [\n    {\"id\": 1, \"city\": \"Preston\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Preston\"},\n    {\"id\": 4, \"city\": \"Salisbury\"},\n    {\"id\": 5, \"city\": \"Bath\"},\n    {\"id\": 6, \"city\": \"Preston\"},\n    {\"id\": 7, \"city\": \"Salisbury\"},\n    {\"id\": 8, \"city\": \"Bath\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 3, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 105, \"customer_id\": 5, \"total\": 15, \"month\": \"2026-02\"},\n    {\"order_id\": 106, \"customer_id\": 6, \"total\": 40, \"month\": \"2026-01\"},\n    {\"order_id\": 107, \"customer_id\": 7, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 108, \"customer_id\": 8, \"total\": 10, \"month\": \"2026-01\"},\n    {\"order_id\": 109, \"customer_id\": 1, \"total\": 22, \"month\": \"2026-02\"},\n    {\"order_id\": 110, \"customer_id\": 5, \"total\": 18, \"month\": \"2026-02\"},\n    {\"order_id\": 111, \"customer_id\": 2, \"total\": 12, \"month\": \"2026-02\"},\n    {\"order_id\": 112, \"customer_id\": 9, \"total\": 50, \"month\": \"2026-02\"}\n]\nlookup = {my_outlets[\"id\"]: my_outlets for my_outlets in customers}\njoined = []\nmisses = []\nfor order in orders:\n    try:\n        city = lookup[order[\"customer_id\"]][\"city\"]\n    except KeyError:\n        misses.append(order[\"order_id\"])\n        continue\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\ntotals = {}\ncounts = {}\nfor my_stores in joined:\n    city = my_stores[\"city\"]\n    totals[city] = totals.get(city, 0) + my_stores[\"total\"]\n    counts[city] = counts.get(city, 0) + 1\nordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\naverages = {city: round(totals[city] / counts[city], 2) for city in sorted(totals)}\nranked = sorted(averages.items(), key=lambda kv: kv[1], reverse=True)\nprint(\"sorted totals:\", ordered)\nprint(\"averages:\", averages)\nprint(\"top average city:\", ranked[0][0], ranked[0][1])",
      "tip": "Preston totals 112 from 4 orders, Bath 100 from 5 orders and Salisbury 60 from 2 orders, so sorted totals are Preston, Bath, Salisbury. Averages are Bath 20.0, Preston 28.0 and Salisbury 30.0, so Salisbury has the top average.",
      "output": "sorted totals: [('Preston', 112), ('Bath', 100), ('Salisbury', 60)]\naverages: {'Bath': 20.0, 'Preston': 28.0, 'Salisbury': 30.0}\ntop average city: Salisbury 30.0\n"
    },
    "task": "Use the same project tables. Join matched rows, build totals and counts, sort totals high to low in {{v:ordered}}, compute averages rounded to {{n:2}} decimals sorted by city, and rank averages high to low. Print the sorted totals, averages dict and top average city with its value. Required output: {{out:sorted totals: [('Preston', 112), ('bath', 100), ('Salisbury', 60)]\\naverages: {'bath': 20.0, 'Preston': 28.0, 'Salisbury': 30.0}\\ntop average city: Salisbury 30.0}}.",
    "expected": "sorted totals: [('Preston', 112), ('bath', 100), ('Salisbury', 60)]\naverages: {'bath': 20.0, 'Preston': 28.0, 'Salisbury': 30.0}\ntop average city: Salisbury 30.0",
    "hint": "The averages dict is ordered by city name, not value. Use a separate ranked list for the top average city.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*customers = \[)(?=[^]*\{"id": 8, "city": "Bath"\})(?=[^]*orders = \[)(?=[^]*\{"order_id": 112, "customer_id": 9)(?=[^]*totals = \{\})(?=[^]*counts = \{\})(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ row\["total"\])(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*ordered = sorted\(totals\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*averages = \{city: round\(totals\[city\] \/ counts\[city\], 2\) for city in sorted\(totals\)\})(?=[^]*ranked = sorted\(averages\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*print\("sorted totals:", ordered\))(?=[^]*print\("averages:", averages\))(?=[^]*print\("top average city:", ranked\[0\]\[0\], ranked\[0\]\[1\]\))/,
      "message": "Join the project tables, build sorted city totals, rounded averages per city and print the top average city.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project: report and chart",
    "ref": {
      "title": "project report and chart",
      "text": "The project finishes with a 4-line report and one bar chart. The report gives joined count and misses, city totals high to low, averages per city and the chart save check.",
      "code": "print(f\"joined {len(joined)} of {len(orders)} orders; misses: {misses}\")\nprint(\"city totals high to low:\", ordered)\nprint(\"average order per city:\", averages)\nprint(\"bar chart saved:\", len(buf.getvalue()) > 0)",
      "line": "The project finishes with a 4-line report and one bar chart"
    },
    "lesson": {
      "lead": "The project finishes with a 4-line report and one bar chart. The report gives joined count and misses, city totals high to low, averages per city and the chart save check. The bar chart uses joined city totals with labelled axes, saves to io.BytesIO, closes the figure and never calls plt.show().",
      "steps": [
        "Store the 8 project customers and 12 project orders, then join matched rows with try and KeyError and collect misses.",
        "Build totals, counts, ordered totals high to low and averages rounded to 2 decimals sorted by city.",
        "Draw a labelled bar chart of city totals, save to buf with fig.savefig(buf, format=\"png\") and close with plt.close(fig). Print the 4-line report with the chart save check as line 4."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ncustomers = [\n    {\"id\": 1, \"city\": \"Bristol\"},\n    {\"id\": 2, \"city\": \"Bath\"},\n    {\"id\": 3, \"city\": \"Bristol\"},\n    {\"id\": 4, \"city\": \"Chichester\"},\n    {\"id\": 5, \"city\": \"Bath\"},\n    {\"id\": 6, \"city\": \"Bristol\"},\n    {\"id\": 7, \"city\": \"Chichester\"},\n    {\"id\": 8, \"city\": \"Bath\"}\n]\norders = [\n    {\"order_id\": 101, \"customer_id\": 1, \"total\": 30, \"month\": \"2026-01\"},\n    {\"order_id\": 102, \"customer_id\": 2, \"total\": 45, \"month\": \"2026-01\"},\n    {\"order_id\": 103, \"customer_id\": 3, \"total\": 20, \"month\": \"2026-02\"},\n    {\"order_id\": 104, \"customer_id\": 4, \"total\": 25, \"month\": \"2026-01\"},\n    {\"order_id\": 105, \"customer_id\": 5, \"total\": 15, \"month\": \"2026-02\"},\n    {\"order_id\": 106, \"customer_id\": 6, \"total\": 40, \"month\": \"2026-01\"},\n    {\"order_id\": 107, \"customer_id\": 7, \"total\": 35, \"month\": \"2026-02\"},\n    {\"order_id\": 108, \"customer_id\": 8, \"total\": 10, \"month\": \"2026-01\"},\n    {\"order_id\": 109, \"customer_id\": 1, \"total\": 22, \"month\": \"2026-02\"},\n    {\"order_id\": 110, \"customer_id\": 5, \"total\": 18, \"month\": \"2026-02\"},\n    {\"order_id\": 111, \"customer_id\": 2, \"total\": 12, \"month\": \"2026-02\"},\n    {\"order_id\": 112, \"customer_id\": 9, \"total\": 50, \"month\": \"2026-02\"}\n]\nlookup = {my_stalls[\"id\"]: my_stalls for my_stalls in customers}\njoined = []\nmisses = []\nfor order in orders:\n    try:\n        city = lookup[order[\"customer_id\"]][\"city\"]\n    except KeyError:\n        misses.append(order[\"order_id\"])\n        continue\n    joined.append({\n        \"order_id\": order[\"order_id\"],\n        \"customer_id\": order[\"customer_id\"],\n        \"city\": city,\n        \"total\": order[\"total\"],\n        \"month\": order[\"month\"]\n    })\ntotals = {}\ncounts = {}\nfor my_kiosks in joined:\n    city = my_kiosks[\"city\"]\n    totals[city] = totals.get(city, 0) + my_kiosks[\"total\"]\n    counts[city] = counts.get(city, 0) + 1\nordered = sorted(totals.items(), key=lambda kv: kv[1], reverse=True)\naverages = {city: round(totals[city] / counts[city], 2) for city in sorted(totals)}\ncities = [city for city, total in ordered]\nmy_invoices = [total for city, total in ordered]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(cities, my_invoices, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.set_title(\"Project order totals by city\")\nax.set_xlabel(\"City\")\nax.set_ylabel(\"Total\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(f\"joined {len(joined)} of {len(orders)} orders; misses: {misses}\")\nprint(\"city totals high to low:\", ordered)\nprint(\"average order per city:\", averages)\nprint(\"bar chart saved:\", len(buf.getvalue()) > 0)",
      "tip": "The report has 4 lines: joined 11 of 12 orders with misses [112]; totals Bristol 112, Bath 100, Chichester 60; averages Bath 20.0, Bristol 28.0, Chichester 30.0; and bar chart saved True. The bar chart has 3 bars in total order.",
      "output": "joined 11 of 12 orders; misses: [112]\ncity totals high to low: [('Bristol', 112), ('Bath', 100), ('Chichester', 60)]\naverage order per city: {'Bath': 20.0, 'Bristol': 28.0, 'Chichester': 30.0}\nbar chart saved: True\n"
    },
    "task": "Use the same {{n:8}} customers and {{n:12}} orders. Join matched rows with a try block and {{fn:KeyError}}, collecting misses. Build totals, counts, ordered totals high to low and averages rounded to {{n:2}} decimals. Draw a labelled bar chart of city totals, save it to {{v:buf}} and close the figure. Print the four lines shown: counts, sorted totals, average order per city and the chart-saved check. Required output: {{out:joined 11 of 12 orders; misses: [112]\\ncity totals high to low: [('Bristol', 112), ('bath', 100), ('Chichester', 60)]\\naverage order per city: {'bath': 20.0, 'Bristol': 28.0, 'Chichester': 30.0}\\nbar chart saved: true}}.",
    "expected": "joined 11 of 12 orders; misses: [112]\ncity totals high to low: [('Bristol', 112), ('bath', 100), ('Chichester', 60)]\naverage order per city: {'bath': 20.0, 'Bristol': 28.0, 'Chichester': 30.0}\nbar chart saved: true",
    "hint": "Keep exactly four print calls and do not print a closing summary. Call fig.savefig(buf, format='png') and plt.close(fig).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*customers = \[)(?=[^]*\{"id": 8, "city": "Bath"\})(?=[^]*orders = \[)(?=[^]*\{"order_id": 112, "customer_id": 9)(?=[^]*lookup = \{c\["id"\]: c for c in customers\})(?=[^]*try:)(?=[^]*except KeyError:)(?=[^]*misses\.append\(order\["order_id"\]\))(?=[^]*continue)(?=[^]*totals = \{\})(?=[^]*counts = \{\})(?=[^]*totals\[city\] = totals\.get\(city, 0\) \+ row\["total"\])(?=[^]*counts\[city\] = counts\.get\(city, 0\) \+ 1)(?=[^]*ordered = sorted\(totals\.items\(\), key=lambda kv: kv\[1\], reverse=True\))(?=[^]*averages = \{city: round\(totals\[city\] \/ counts\[city\], 2\) for city in sorted\(totals\)\})(?=[^]*plt\.subplots\()(?=[^]*ax\.bar\(cities, values)(?=[^]*ax\.set_title\()(?=[^]*ax\.set_xlabel\("City"\))(?=[^]*ax\.set_ylabel\("Total"\))(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*print\(f"joined \{len\(joined\)\} of \{len\(orders\)\} orders; misses: \{misses\}"\))(?=[^]*print\("city totals high to low:", ordered\))(?=[^]*print\("average order per city:", averages\))(?=[^]*print\("bar chart saved:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Finish the project with the join, counted misses, sorted totals, city averages, one labelled bar chart saved in memory and a 4-line report.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|\brandom\b|plt\.show))/,
        "message": "Use only hard-coded tables and standard Python or matplotlib. Do not use random, read the clock, open files, use the network, run shell commands or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "joining data exit ticket",
    "intro": "One last join. Pick your own customers and orders, then report totals and chart them.",
    "steps": [
      "Hard-code the 8 project customers and 12 project orders with order 112 pointing at missing customer 9.",
      "Build lookup = {c[\"id\"]: c for c in customers} and join with try and KeyError: append the missing order id to misses and continue; append 11 matched rows to joined.",
      "From joined, build totals and counts per city. Sort totals high to low with key=lambda kv: kv[1], reverse=True. Compute averages = {city: round(totals[city] / counts[city], 2) for city in sorted(totals)}.",
      "Draw one bar chart of city totals with labelled axes City and Total, save it to io.BytesIO with fig.savefig(buf, format=\"png\") and close it with plt.close(fig).",
      "Print the counts line, the totals line and the averages line, then end with the closing sentence. Do not print a chart receipt line: the closing sentence is line 4."
    ],
    "task": "Pick your own customer list {{v:customers}} with at least four rows (each with {{s:\"id\"}} and {{s:\"city\"}}) and order list {{v:orders}} with at least five rows (each with {{s:\"order_id\"}}, {{s:\"customer_id\"}} and {{s:\"total\"}}). Include at least one order whose customer id is missing. Build {{v:lookup}}, join matched orders with a try block on {{fn:KeyError}} (inside try read the city from lookup; on KeyError add the order id to {{v:misses}} and continue), and append joined rows. Build city totals, counts, ordered totals high to low and rounded averages. Draw a bar chart of the city totals with {{fn:plt.subplots}} and {{fn:ax.bar}}, title {{s:\"Your order totals\"}}, axes {{s:\"City\"}} and {{s:\"Total\"}}, save it to {{fn:io.BytesIO}} and close it. Print only a counts line with joined count and misses, the city totals high-to-low line, the average order per city line, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+io)(?=[\s\S]*matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*lookup\s*=)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+KeyError\s*:)(?=[\s\S]*misses\.append\s*\()(?=[\s\S]*totals\s*=\s*\{\})(?=[\s\S]*ax\.bar\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Join with try and KeyError, collect misses, build totals and averages, draw and save the chart, and print the report."
    },
    "open": true
  }
];
