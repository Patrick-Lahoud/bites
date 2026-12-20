// Projects XI: six fixed, deterministic projects. 1) an orders table with a
// load and check, city counts, totals and an aligned printout; 2) an inner
// join of two tables by key with unmatched rows counted, turned into Order Pairs, a memory matching game; 3) a feature table
// from dates and a category column, rolling average, lag, missing rows
// dropped and lengths checked; 4) an honest train and test split scaled from
// train rows only; 5) a nearest-neighbour vote with a distance check; 6) a
// setting grid scored on the same rows with a short report.
// 24 lessons, five challenges and the exit last. All tables are fixed.

export const PROJECTS11_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "orders and goal",
    "ref": {
      "title": "fixed order rows",
      "text": "This project reads a small table of orders. Each order has a code, a city, a unit count and a price.",
      "code": "rows = [{\"order\": \"A01\", \"city\": \"Bristol\", \"units\": 3, \"price\": 4.5}]\nprint(\"rows:\", len(rows), \"columns:\", list(rows[0].keys()))",
      "line": "This project reads a small table of orders"
    },
    "lesson": {
      "lead": "The job is to read a small table of orders: check every row, count orders by city, total the units and money, and print one small aligned table. The data is hard-coded as a list of dicts, so no file is opened and every run is the same.",
      "steps": [
        "Store 8 hard-coded orders with order, city, units and price.",
        "Print the row count, the column names and the first order code.",
        "Notice that the order code and city are text, while units and price are numbers."
      ],
      "code": "rows = [\n    {\"order\": \"A01\", \"city\": \"Bristol\", \"units\": 3, \"price\": 4.5},\n    {\"order\": \"A02\", \"city\": \"Ely\", \"units\": 2, \"price\": 6.0},\n    {\"order\": \"A03\", \"city\": \"Bristol\", \"units\": 5, \"price\": 3.0},\n    {\"order\": \"A04\", \"city\": \"Hull\", \"units\": 1, \"price\": 9.5},\n    {\"order\": \"A05\", \"city\": \"Ely\", \"units\": 4, \"price\": 4.0},\n    {\"order\": \"A06\", \"city\": \"Bristol\", \"units\": 2, \"price\": 7.5},\n    {\"order\": \"A07\", \"city\": \"Hull\", \"units\": 6, \"price\": 2.5},\n    {\"order\": \"A08\", \"city\": \"Ely\", \"units\": 3, \"price\": 5.0}\n]\nprint(\"rows:\", len(rows))\nprint(\"columns:\", list(rows[0].keys()))\nprint(\"first order:\", rows[0][\"order\"])",
      "tip": "The table has 8 rows and 4 named columns. Keep the data fixed so the printout can be compared on every run. The next lessons add the check, the totals and the aligned table.",
      "output": "rows: 8\ncolumns: ['order', 'city', 'units', 'price']\nfirst order: A01\n"
    },
    "task": "Store five fixed orders as a list named {{v:briefing}}: {{s:\"B01\"}} Bristol {{n:2}} at {{n:5}}; {{s:\"B02\"}} Ely {{n:4}} at {{n:3.5}}; {{s:\"B03\"}} Hull {{n:1}} at {{n:8}}; {{s:\"B04\"}} Bristol {{n:3}} at {{n:2.5}}; {{s:\"B05\"}} Ely {{n:2}} at {{n:6.5}}. Give each dict the keys {{v:order}}, {{v:city}}, {{v:units}} and {{v:price}}. Print the row count, the column list from the first row and the first order code. Show the exact output: {{out:rows: 5\\ncolumns: ['order', 'city', 'units', 'price']\\nfirst order: b01}}.",
    "expected": "rows: 5\ncolumns: ['order', 'city', 'units', 'price']\nfirst order: b01",
    "hint": "Build briefing = [{\"order\": \"B01\", \"city\": \"Bristol\", \"units\": 2, \"price\": 5.0}, ...]. Print len(briefing), list(briefing[0].keys()) and briefing[0][\"order\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*"order": "B01")(?=[^]*"order": "B05")(?=[^]*print\("rows:", len\(briefing\)\))(?=[^]*print\("columns:", list\(briefing\[0\]\.keys\(\)\)\))(?=[^]*print\("first order:", briefing\[0\]\["order"\]\))/,
      "message": "Store the five fixed orders as dicts and print the row count, columns and first order code.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "load and check",
    "ref": {
      "title": "load and check rows",
      "text": "A load function calls a check function before it returns the rows.",
      "code": "required = [\"order\", \"city\", \"units\", \"price\"]\ndef check_rows(rows):\n    if len(rows) == 0:\n        raise ValueError(\"rows must not be empty\")\n    for folio in rows:\n        for docket in required:\n            if docket not in folio:\n                raise ValueError(\"missing column: \" + docket)",
      "line": "A load function calls a check function before it returns the rows"
    },
    "lesson": {
      "lead": "The load function is the gate into the project. It calls check_rows first and returns the rows only when the table passes. check_rows raises ValueError for an empty table, a missing column, a unit count of zero or less, and a blank order or city.",
      "steps": [
        "Write required with the four column names.",
        "In check_rows, raise ValueError for each bad condition.",
        "In load, call check_rows(rows) and return rows. Catch one bad row to see the message."
      ],
      "code": "rows = [\n    {\"order\": \"A01\", \"city\": \"Norwich\", \"units\": 3, \"price\": 4.5},\n    {\"order\": \"A02\", \"city\": \"Wells\", \"units\": 2, \"price\": 6.0},\n    {\"order\": \"A03\", \"city\": \"Norwich\", \"units\": 5, \"price\": 3.0},\n    {\"order\": \"A04\", \"city\": \"Hull\", \"units\": 1, \"price\": 9.5},\n    {\"order\": \"A05\", \"city\": \"Wells\", \"units\": 4, \"price\": 4.0},\n    {\"order\": \"A06\", \"city\": \"Norwich\", \"units\": 2, \"price\": 7.5},\n    {\"order\": \"A07\", \"city\": \"Hull\", \"units\": 6, \"price\": 2.5},\n    {\"order\": \"A08\", \"city\": \"Wells\", \"units\": 3, \"price\": 5.0}\n]\nrequired = [\"order\", \"city\", \"units\", \"price\"]\ndef check_rows(rows):\n    if len(rows) == 0:\n        raise ValueError(\"rows must not be empty\")\n    for register in rows:\n        for journal in required:\n            if journal not in register:\n                raise ValueError(\"missing column: \" + journal)\n        if register[\"units\"] <= 0:\n            raise ValueError(\"units must be positive\")\n        if register[\"order\"] == \"\" or register[\"city\"] == \"\":\n            raise ValueError(\"order and city must be filled\")\ndef load(rows):\n    check_rows(rows)\n    return rows\nloaded = load(rows)\nprint(\"loaded:\", len(loaded))\nprint(\"first city:\", loaded[0][\"city\"])\ntry:\n    load([{\"order\": \"X1\", \"city\": \"Norwich\", \"units\": 0, \"price\": 2.0}])\nexcept ValueError as err:\n    print(\"caught:\", err)",
      "tip": "A loud error stops bad data before the totals run. The good table loads and prints 8 rows. The bad row has units 0, so check_rows raises ValueError with the message units must be positive.",
      "output": "loaded: 8\nfirst city: Bristol\ncaught: units must be positive\n"
    },
    "task": "Set {{v:rows}} to the five fixed B orders from lesson one. Write {{fn:check_rows}} and {{fn:load}} with the same loud checks, then print the loaded row count and first city. Try to load one bad row with zero units and print the caught error message. Show the exact output: {{out:loaded: 5\\nfirst city: Bristol\\ncaught: units must be positive}}.",
    "expected": "loaded: 5\nfirst city: Bristol\ncaught: units must be positive",
    "hint": "Define required, then check_rows(rows) with the empty, missing-column, units <= 0 and blank-text checks. Make load(rows) call check_rows and return rows. Catch ValueError as err and print \"caught:\", err.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def check_rows\(rows\):)(?=[^]*if len\(rows\) == 0:)(?=[^]*raise ValueError\("missing column: " \+ name\))(?=[^]*if r\["units"\] <= 0:)(?=[^]*raise ValueError\("units must be positive"\))(?=[^]*def load\(rows\):)(?=[^]*loaded = load\(rows\))(?=[^]*print\("caught:", err\))/,
      "message": "Write check_rows and load with loud checks, load the five fixed orders and catch one bad unit row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "counts and totals",
    "ref": {
      "title": "counts and totals",
      "text": "A line total is units times price, rounded to two places. Count orders per city in a dict, add all units and add all line totals.",
      "code": "line = round(3 * 4.5, 2)\ncounts = {}\ncounts[\"Exeter\"] = counts.get(\"Exeter\", 0) + 1\nprint(line, counts)",
      "line": "A line total is units times price, rounded to two places"
    },
    "lesson": {
      "lead": "The order table gives three useful totals. Count orders in each city with a dict. Add every unit count. Add every line total, where a line total is units times price rounded to two places. Print the cities sorted so the output stays fixed.",
      "steps": [
        "Compute line totals for all rows.",
        "Count orders per city with counts.get(city, 0) + 1.",
        "Print city counts sorted, total units, total money and the highest line total."
      ],
      "code": "rows = [\n    {\"order\": \"A01\", \"city\": \"Exeter\", \"units\": 3, \"price\": 4.5},\n    {\"order\": \"A02\", \"city\": \"Ripon\", \"units\": 2, \"price\": 6.0},\n    {\"order\": \"A03\", \"city\": \"Exeter\", \"units\": 5, \"price\": 3.0},\n    {\"order\": \"A04\", \"city\": \"Hull\", \"units\": 1, \"price\": 9.5},\n    {\"order\": \"A05\", \"city\": \"Ripon\", \"units\": 4, \"price\": 4.0},\n    {\"order\": \"A06\", \"city\": \"Exeter\", \"units\": 2, \"price\": 7.5},\n    {\"order\": \"A07\", \"city\": \"Hull\", \"units\": 6, \"price\": 2.5},\n    {\"order\": \"A08\", \"city\": \"Ripon\", \"units\": 3, \"price\": 5.0}\n]\ntotals = [round(voucher[\"units\"] * voucher[\"price\"], 2) for voucher in rows]\ncity_counts = {}\nfor voucher in rows:\n    city_counts[voucher[\"city\"]] = city_counts.get(voucher[\"city\"], 0) + 1\nprint(\"city counts:\", {ticket: city_counts[ticket] for ticket in sorted(city_counts)})\nprint(\"total units:\", sum(voucher[\"units\"] for voucher in rows))\nprint(\"total money:\", round(sum(totals), 2))\nprint(\"highest line:\", max(totals))",
      "tip": "The fixed table has 26 units across 8 orders, worth 111.0 in total. Hull has 2 orders, Exeter 3 and Ripon 3. The highest single line is 16.0 from 4 units at 4.0.",
      "output": "city counts: {'Hull': 2, 'Exeter': 3, 'Ripon': 3}\ntotal units: 26\ntotal money: 111.0\nhighest line: 16.0\n"
    },
    "task": "Set {{v:rows}} to the five B orders from lesson one. Using {{v:rows}}, compute each line total as units times price rounded to two places. Count orders by city, sum units, sum line totals and find the largest line total. Print the sorted city counts, total units, total money and highest line. Show the exact output: {{out:city counts: {'Bristol': 2, 'Ely': 2, 'Hull': 1}\\ntotal units: 12\\ntotal money: 52.5\\nhighest line: 14.0}}.",
    "expected": "city counts: {'Bristol': 2, 'Ely': 2, 'Hull': 1}\ntotal units: 12\ntotal money: 52.5\nhighest line: 14.0",
    "hint": "Build totals = [round(r[\"units\"] * r[\"price\"], 2) for r in rows]. Count cities with counts.get(city, 0) + 1 and print the dict with keys sorted.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*totals = \[round\(r\["units"\] \* r\["price"\], 2\) for r in rows\])(?=[^]*city_counts\[r\["city"\]\] = city_counts\.get\(r\["city"\], 0\) \+ 1)(?=[^]*print\("city counts:", \{k: city_counts\[k\] for k in sorted\(city_counts\)\}\))(?=[^]*print\("total units:", sum\(r\["units"\] for r in rows\)\))(?=[^]*print\("total money:", round\(sum\(totals\), 2\)\))(?=[^]*print\("highest line:", max\(totals\)\))/,
      "message": "Total line money, units and city counts for the five B orders and print the four summary lines.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "your own order table",
    "ref": {
      "title": "aligned order table",
      "text": "A small table is easy to compare when the columns line up. Print a header, then one line per order with ljust() for the order code and rjust() for units and line total.",
      "code": "row = {\"order\": \"A01\", \"units\": 3, \"price\": 4.5}\nprint(\"order\".ljust(6) + \"units\".rjust(6) + \"total\".rjust(8))\nprint(str(row[\"order\"]).ljust(6) + str(row[\"units\"]).rjust(6) + str(round(row[\"units\"] * row[\"price\"], 2)).rjust(8))",
      "line": "A small table is easy to compare when the columns line up"
    },
    "lesson": {
      "lead": "The final printout is one small aligned table. The order code sits on the left, while units and line totals are pushed right. Each row uses the same widths, and the total money line closes the table.",
      "steps": [
        "Print the header with order, units and total at widths 6, 6 and 8.",
        "Loop over the orders and print each code, unit count and line total.",
        "Add the line totals and print the final money total."
      ],
      "code": "parcel = [\n    {\"order\": \"A01\", \"city\": \"Durham\", \"units\": 3, \"price\": 4.5},\n    {\"order\": \"A02\", \"city\": \"Truro\", \"units\": 2, \"price\": 6.0},\n    {\"order\": \"A03\", \"city\": \"Durham\", \"units\": 5, \"price\": 3.0},\n    {\"order\": \"A04\", \"city\": \"Hull\", \"units\": 1, \"price\": 9.5},\n    {\"order\": \"A05\", \"city\": \"Truro\", \"units\": 4, \"price\": 4.0},\n    {\"order\": \"A06\", \"city\": \"Durham\", \"units\": 2, \"price\": 7.5},\n    {\"order\": \"A07\", \"city\": \"Hull\", \"units\": 6, \"price\": 2.5},\n    {\"order\": \"A08\", \"city\": \"Truro\", \"units\": 3, \"price\": 5.0}\n]\nprint(\"order\".ljust(6) + \"units\".rjust(6) + \"total\".rjust(8))\ntotal = 0.0\nfor shipment in parcel:\n    line = round(shipment[\"units\"] * shipment[\"price\"], 2)\n    total = total + line\n    print(str(shipment[\"order\"]).ljust(6) + str(shipment[\"units\"]).rjust(6) + str(line).rjust(8))\nprint(\"total money:\", round(total, 2))",
      "tip": "The header uses the same widths as each row: 6 for the order code, 6 for units and 8 for the line total. The total money line sums the rounded line totals and prints 111.0.",
      "output": "order  units   total\nA01        3    13.5\nA02        2    12.0\nA03        5    15.0\nA04        1     9.5\nA05        4    16.0\nA06        2    15.0\nA07        6    15.0\nA08        3    15.0\ntotal money: 111.0\n"
    },
    "task": "Build your own list of at least three orders as dicts with {{v:order}}, {{v:city}}, {{v:units}} and {{v:price}} using your own values. Print an aligned table with order, units and the rounded line total for each order, then print the total money.",
    "expected": "",
    "hint": "Make rows = [{\"order\": ..., \"city\": ..., \"units\": ..., \"price\": ...}, ...], loop over them, print each line and keep a running total.",
    "intro": "Build your own orders, then print an aligned table with a running total.",
    "open": true
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "your orders reader",
    "intro": "No new words. Pick your own five orders, validate them and print a short table.",
    "task": "Pick your own five orders, each a dict with {{s:\"order\"}}, {{s:\"city\"}}, {{s:\"units\"}} and {{s:\"price\"}}. Write {{fn:check_rows}} to raise {{fn:ValueError}} when units are not positive, and {{fn:load}} to call it on every row and return the rows. Load {{v:rows}} with {{fn:load}} and print row count, city counts, total units, total money rounded to {{n:1}} decimal, an aligned table header and one row per order with order in width {{n:6}}, units right-aligned in width {{n:6}} and line total right-aligned in width {{n:8}}, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+check_rows\s*\()(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*def\s+load\s*\()(?=[\s\S]*load\s*\(\s*rows\s*\))(?=[\s\S]*ljust\s*\(\s*6\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write check_rows that raises ValueError, load the rows with load(rows), print the totals and aligned table."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "two tables and a deck",
    "ref": {
      "title": "two fixed tables",
      "text": "This project joins an orders table to a customers table by the customer key. Both tables are small and hard-coded.",
      "code": "orders = [{\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3}]\ncustomers = [{\"customer\": \"c1\", \"city\": \"Bath\", \"tier\": \"gold\"}]\nprint(orders[0][\"customer\"], customers[0][\"city\"])",
      "line": "This project joins an orders table to a customers table by the customer key"
    },
    "lesson": {
      "lead": "This project is a memory matching game built from two small fixed tables. Orders carry the order code, customer key and units. Customers carry the customer key, city and tier. A third fixed table, the deck, lays cards face down: each card says which table it comes from and which row it shows.",
      "steps": [
        "Store the 5 fixed orders and 5 fixed customers.",
        "Store the 10-card deck: four matching order and customer pairs plus two cards with unmatched keys.",
        "Print the row counts, deck size and the side and row of the first and last card."
      ],
      "code": "orders = [\n    {\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3},\n    {\"order\": \"A02\", \"customer\": \"c2\", \"units\": 2},\n    {\"order\": \"A03\", \"customer\": \"c3\", \"units\": 5},\n    {\"order\": \"A04\", \"customer\": \"c4\", \"units\": 1},\n    {\"order\": \"A05\", \"customer\": \"c9\", \"units\": 4}\n]\ncustomers = [\n    {\"customer\": \"c1\", \"city\": \"Bath\", \"tier\": \"gold\"},\n    {\"customer\": \"c2\", \"city\": \"Chichester\", \"tier\": \"silver\"},\n    {\"customer\": \"c3\", \"city\": \"Hull\", \"tier\": \"gold\"},\n    {\"customer\": \"c4\", \"city\": \"Bath\", \"tier\": \"silver\"},\n    {\"customer\": \"c5\", \"city\": \"Hull\", \"tier\": \"bronze\"}\n]\ndeck = [\n    {\"side\": \"order\", \"row\": 0},\n    {\"side\": \"customer\", \"row\": 1},\n    {\"side\": \"order\", \"row\": 1},\n    {\"side\": \"customer\", \"row\": 0},\n    {\"side\": \"order\", \"row\": 2},\n    {\"side\": \"customer\", \"row\": 3},\n    {\"side\": \"order\", \"row\": 3},\n    {\"side\": \"customer\", \"row\": 2},\n    {\"side\": \"order\", \"row\": 4},\n    {\"side\": \"customer\", \"row\": 4}\n]\nprint(\"orders:\", len(orders))\nprint(\"customers:\", len(customers))\nprint(\"deck:\", len(deck))\nprint(\"first card:\", deck[0][\"side\"], deck[0][\"row\"])\nprint(\"last card:\", deck[-1][\"side\"], deck[-1][\"row\"])",
      "tip": "The deck has 10 cards: four matching pairs, one order card for A05 with missing key c9, and one customer card for c5 with no order. Both tables are fixed, so every run sees the same faces.",
      "output": "orders: 5\ncustomers: 5\ndeck: 10\nfirst card: order 0\nlast card: customer 4\n"
    },
    "task": "Store four fixed orders as dicts with {{v:order}}, {{v:customer}} and {{v:units}}: {{s:\"B01\"}} {{s:\"k1\"}} {{n:3}}; {{s:\"B02\"}} {{s:\"k2\"}} {{n:2}}; {{s:\"B03\"}} {{s:\"k3\"}} {{n:4}}; {{s:\"B04\"}} {{s:\"k9\"}} {{n:1}}. Store four fixed customers with {{v:customer}} and {{v:city}}: {{s:\"k1\"}} Bath, {{s:\"k2\"}} Chichester, {{s:\"k3\"}} Hull and {{s:\"k4\"}} Bath. Build the eight-card {{v:deck}} in order: order row {{n:0}}, customer row {{n:1}}, order row {{n:1}}, customer row {{n:0}}, order row {{n:2}}, customer row {{n:3}}, order row {{n:3}}, customer row {{n:2}}. Print the row counts, deck size, first card and last card. Show the exact output: {{out:orders: 4\\ncustomers: 4\\ndeck: 8\\nfirst card: order 0\\nlast card: customer 2}}.",
    "expected": "orders: 4\ncustomers: 4\ndeck: 8\nfirst card: order 0\nlast card: customer 2",
    "hint": "Build orders and customers as lists of dicts. Append each deck card as {\"side\": \"order\" or \"customer\", \"row\": index}. Print len(orders), len(customers), len(deck), deck[0] fields and deck[-1] fields.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*"order": "B01")(?=[^]*"customer": "k1")(?=[^]*deck\s*=\s*\[)(?=[^]*print\("orders:", len\(orders\)\))(?=[^]*print\("first card:", deck\[0\]\["side"\], deck\[0\]\["row"\]\))/,
      "message": "Store the four B orders, four customers and eight-card deck, then print the counts and first and last card."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "join a flipped pair",
    "ref": {
      "title": "inner join by dict",
      "text": "An inner join keeps only rows whose key appears in both tables. Build a dict from the customer table keyed by customer code, then loop over orders.",
      "code": "customers = [{\"customer\": \"c1\", \"city\": \"Carlisle\"}]\nby_customer = {c[\"customer\"]: c for c in customers}\norder = {\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3}\nprint(order[\"customer\"] in by_customer)",
      "line": "An inner join keeps only rows whose key appears in both tables"
    },
    "lesson": {
      "lead": "A pick flips two cards. To test a match, join the order card to the customer table by the customer key. Build by_customer once with a dict lookup. Take the order row and the customer row, look up the order's customer key and check that both cards share that key.",
      "steps": [
        "Build by_customer = {c[\"customer\"]: c for c in customers}.",
        "Flip pick (0, 3): one order card and one customer card.",
        "Join the order key to the customer row and print the joined city and match result."
      ],
      "code": "orders = [\n    {\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3},\n    {\"order\": \"A02\", \"customer\": \"c2\", \"units\": 2},\n    {\"order\": \"A03\", \"customer\": \"c3\", \"units\": 5},\n    {\"order\": \"A04\", \"customer\": \"c4\", \"units\": 1},\n    {\"order\": \"A05\", \"customer\": \"c9\", \"units\": 4}\n]\ncustomers = [\n    {\"customer\": \"c1\", \"city\": \"Carlisle\", \"tier\": \"gold\"},\n    {\"customer\": \"c2\", \"city\": \"Hereford\", \"tier\": \"silver\"},\n    {\"customer\": \"c3\", \"city\": \"Hull\", \"tier\": \"gold\"},\n    {\"customer\": \"c4\", \"city\": \"Carlisle\", \"tier\": \"silver\"},\n    {\"customer\": \"c5\", \"city\": \"Hull\", \"tier\": \"bronze\"}\n]\ndeck = [\n    {\"side\": \"order\", \"row\": 0},\n    {\"side\": \"customer\", \"row\": 1},\n    {\"side\": \"order\", \"row\": 1},\n    {\"side\": \"customer\", \"row\": 0},\n    {\"side\": \"order\", \"row\": 2},\n    {\"side\": \"customer\", \"row\": 3},\n    {\"side\": \"order\", \"row\": 3},\n    {\"side\": \"customer\", \"row\": 2},\n    {\"side\": \"order\", \"row\": 4},\n    {\"side\": \"customer\", \"row\": 4}\n]\nby_customer = {c[\"customer\"]: c for c in customers}\npick = (0, 3)\na = deck[pick[0]]\nbatch = deck[pick[1]]\nif a[\"side\"] == \"order\":\n    order_card = a\n    customer_card = batch\nelse:\n    order_card = batch\n    customer_card = a\norder_row = orders[order_card[\"row\"]]\ncustomer_row = customers[customer_card[\"row\"]]\njoined = by_customer.get(order_row[\"customer\"])\nmatch = joined is not None and joined[\"customer\"] == customer_row[\"customer\"]\nprint(\"pick:\", pick)\nprint(\"cards:\", order_row[\"order\"], \"and\", customer_row[\"customer\"])\nprint(\"joined city:\", joined[\"city\"])\nprint(\"match:\", match)",
      "tip": "Card 0 is order A01 with key c1. Card 3 is customer c1 from Carlisle. The dict lookup finds c1 in both tables, so the pair matches and joins to Carlisle.",
      "output": "pick: (0, 3)\ncards: A01 and c1\njoined city: Carlisle\nmatch: True\n"
    },
    "task": "Use the four orders, four customers and eight-card deck from lesson six. Build {{v:by_customer}} as a dict keyed by {{v:customer}}. Flip {{v:pick}} = ({{n:4}}, {{n:7}}), pair the order card with the customer card, join by customer key and print the pick, both card labels, joined city and match result. Show the exact output: {{out:pick: (4, 7)\\ncards: b03 and k3\\njoined city: hull\\nmatch: true}}.",
    "expected": "pick: (4, 7)\ncards: b03 and k3\njoined city: hull\nmatch: true",
    "hint": "Build by_customer = {c[\"customer\"]: c for c in customers}. Choose the order card and customer card from the deck pick, look up joined = by_customer.get(order_row[\"customer\"]), then check joined is not None and the customer keys are equal.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*by_customer = \{c\["customer"\]: c for c in customers\})(?=[^]*pick = \(4, 7\))(?=[^]*\.get\(order_row\["customer"\]\))(?=[^]*match = joined is not None and joined\["customer"\] == customer_row\["customer"\])(?=[^]*print\("joined city:", joined\["city"\]\))(?=[^]*print\("match:", match\))/,
      "message": "Build the customer lookup, flip the pick, join the order card to its customer card and print the joined city and match result."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "keys that miss",
    "ref": {
      "title": "unmatched keys",
      "text": "An inner join drops keys that appear on only one side.",
      "code": "orders = [{\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3}, {\"order\": \"A04\", \"customer\": \"c9\", \"units\": 1}]\ncustomers = [{\"customer\": \"c1\", \"city\": \"Lincoln\"}]\nby_customer = {binder[\"customer\"]: binder for binder in customers}\nmissed = [album[\"order\"] for album in orders if album[\"customer\"] not in by_customer]\nprint(missed)",
      "line": "An inner join drops keys that appear on only one side"
    },
    "lesson": {
      "lead": "Some cards cannot match. In the two tables, order A05 points at customer c9, which is not in the customer table, and customer c5 has no order. Find both kinds of unmatched key with loops, then print the miss counts and lists. In the game these cards are the unmatched cards that never score a pair.",
      "steps": [
        "Build by_customer and order_keys from the two tables.",
        "Collect missed order codes where the customer key is not in the lookup and missed customer keys that never appear in the orders.",
        "Print both counts with their lists."
      ],
      "code": "orders = [\n    {\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3},\n    {\"order\": \"A02\", \"customer\": \"c2\", \"units\": 2},\n    {\"order\": \"A03\", \"customer\": \"c3\", \"units\": 5},\n    {\"order\": \"A04\", \"customer\": \"c4\", \"units\": 1},\n    {\"order\": \"A05\", \"customer\": \"c9\", \"units\": 4}\n]\ncustomers = [\n    {\"customer\": \"c1\", \"city\": \"Lincoln\", \"tier\": \"gold\"},\n    {\"customer\": \"c2\", \"city\": \"Lichfield\", \"tier\": \"silver\"},\n    {\"customer\": \"c3\", \"city\": \"Hull\", \"tier\": \"gold\"},\n    {\"customer\": \"c4\", \"city\": \"Lincoln\", \"tier\": \"silver\"},\n    {\"customer\": \"c5\", \"city\": \"Hull\", \"tier\": \"bronze\"}\n]\nby_customer = {bundle[\"customer\"]: bundle for bundle in customers}\norder_keys = {folder[\"customer\"] for folder in orders}\nmissed_orders = []\nfor folder in orders:\n    if folder[\"customer\"] not in by_customer:\n        missed_orders.append(folder[\"order\"])\nmissed_customers = []\nfor bundle in customers:\n    if bundle[\"customer\"] not in order_keys:\n        missed_customers.append(bundle[\"customer\"])\nprint(\"order misses:\", len(missed_orders), missed_orders)\nprint(\"customer misses:\", len(missed_customers), missed_customers)",
      "tip": "A05 has key c9 and c5 has no order. Both are dropped by an inner join, and both sit in the deck as cards that can never match. The two miss lists explain the unmatched keys on each side.",
      "output": "order misses: 1 ['A05']\ncustomer misses: 1 ['c5']\n"
    },
    "task": "Use the four orders and four customers from lesson six. Build {{v:by_customer}} and {{v:order_keys}}. Collect missed order codes whose customer key is not in the lookup and missed customer keys that never appear in the orders. Print both counts with their lists. Show the exact output: {{out:order misses: 1 ['b04']\\ncustomer misses: 1 ['k4']}}.",
    "expected": "order misses: 1 ['b04']\ncustomer misses: 1 ['k4']",
    "hint": "Build order_keys = {o[\"customer\"] for o in orders}. Append o[\"order\"] when the customer is missing from by_customer, and append c[\"customer\"] when it is missing from order_keys.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*by_customer = \{c\["customer"\]: c for c in customers\})(?=[^]*order_keys = \{o\["customer"\] for o in orders\})(?=[^]*if o\["customer"\] not in by_customer:)(?=[^]*missed_orders\.append\(o\["order"\]\))(?=[^]*if c\["customer"\] not in order_keys:)(?=[^]*missed_customers\.append\(c\["customer"\]\))(?=[^]*print\("order misses:", len\(missed_orders\), missed_orders\))(?=[^]*print\("customer misses:", len\(missed_customers\), missed_customers\))/,
      "message": "Find and print the unmatched order codes and unmatched customer keys for the B and k tables."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "pairs match game",
    "ref": {
      "title": "join count report",
      "text": "The join report puts the counts on four short lines: joined rows, order misses, customer misses and matched customer keys. One joined row shows the shape of the result.",
      "code": "joined = [{\"order\": \"A01\", \"city\": \"Derby\"}]\nprint(\"joined rows:\", len(joined), \"order misses:\", 2, \"customer misses:\", 1)",
      "line": "The join report puts the counts on four short lines: joined rows, order misses, customer…"
    },
    "lesson": {
      "lead": "Now play the full Order Pairs game. A picks list at the top holds pairs of card positions. Each pick flips two cards, checks the join by customer key and either marks the pair matched or counts a pick miss. The report prints matched pairs, pick misses, unmatched cards, unmatched keys and a win line. Change picks at the top and run again to play another round.",
      "steps": [
        "Store the 5 orders, 5 customers and 10-card deck from lesson six.",
        "For each pick, label both cards and use try_pair with the dict join; skip cards already matched.",
        "Print every pick result and the game report, then change picks and run again to play."
      ],
      "code": "orders = [\n    {\"order\": \"A01\", \"customer\": \"c1\", \"units\": 3},\n    {\"order\": \"A02\", \"customer\": \"c2\", \"units\": 2},\n    {\"order\": \"A03\", \"customer\": \"c3\", \"units\": 5},\n    {\"order\": \"A04\", \"customer\": \"c4\", \"units\": 1},\n    {\"order\": \"A05\", \"customer\": \"c9\", \"units\": 4}\n]\ncustomers = [\n    {\"customer\": \"c1\", \"city\": \"Derby\", \"tier\": \"gold\"},\n    {\"customer\": \"c2\", \"city\": \"Winchester\", \"tier\": \"silver\"},\n    {\"customer\": \"c3\", \"city\": \"Hull\", \"tier\": \"gold\"},\n    {\"customer\": \"c4\", \"city\": \"Derby\", \"tier\": \"silver\"},\n    {\"customer\": \"c5\", \"city\": \"Hull\", \"tier\": \"bronze\"}\n]\ndeck = [\n    {\"side\": \"order\", \"row\": 0},\n    {\"side\": \"customer\", \"row\": 1},\n    {\"side\": \"order\", \"row\": 1},\n    {\"side\": \"customer\", \"row\": 0},\n    {\"side\": \"order\", \"row\": 2},\n    {\"side\": \"customer\", \"row\": 3},\n    {\"side\": \"order\", \"row\": 3},\n    {\"side\": \"customer\", \"row\": 2},\n    {\"side\": \"order\", \"row\": 4},\n    {\"side\": \"customer\", \"row\": 4}\n]\npicks = [(0, 3), (1, 2), (4, 7), (5, 6), (8, 9)]\nby_customer = {atlas[\"customer\"]: atlas for atlas in customers}\ndef card_label(card):\n    if card[\"side\"] == \"order\":\n        return orders[card[\"row\"]][\"order\"]\n    return customers[card[\"row\"]][\"customer\"]\ndef try_pair(card_a, card_b):\n    if card_a[\"side\"] == card_b[\"side\"]:\n        return None\n    if card_a[\"side\"] == \"order\":\n        order_card = card_a\n        customer_card = card_b\n    else:\n        order_card = card_b\n        customer_card = card_a\n    order_row = orders[order_card[\"row\"]]\n    customer_row = customers[customer_card[\"row\"]]\n    joined = by_customer.get(order_row[\"customer\"])\n    if joined is not None and joined[\"customer\"] == customer_row[\"customer\"]:\n        return {\"order\": order_row[\"order\"], \"customer\": joined[\"customer\"], \"city\": joined[\"city\"]}\n    return None\norder_keys = {outline[\"customer\"] for outline in orders}\nmissed_orders = [outline[\"order\"] for outline in orders if outline[\"customer\"] not in by_customer]\nmissed_customers = [atlas[\"customer\"] for atlas in customers if atlas[\"customer\"] not in order_keys]\nmatched = set()\njoined_rows = []\nmisses = 0\nfor pick in picks:\n    a, draft = pick\n    card_a = deck[a]\n    card_b = deck[draft]\n    label = card_label(card_a) + \" + \" + card_label(card_b)\n    if a in matched or draft in matched:\n        print(f\"pick {pick}: {label} -> already matched\")\n        continue\n    joined = try_pair(card_a, card_b)\n    if joined is None:\n        misses += 1\n        print(f\"pick {pick}: {label} -> no match\")\n    else:\n        matched.add(a)\n        matched.add(draft)\n        joined_rows.append(joined)\n        print(f\"pick {pick}: {label} -> match in {joined['city']}\")\nprint(\"matched pairs:\", len(joined_rows))\nprint(\"pick misses:\", misses)\nprint(\"unmatched cards:\", len(deck) - len(matched))\nprint(\"unmatched keys:\", len(missed_orders) + len(missed_customers))\ngoal = len(orders) - len(missed_orders)\nif len(joined_rows) == goal:\n    print(\"you win! all pairs matched.\")\nelse:\n    print(\"try again. matched pairs:\", len(joined_rows), \"of\", goal)",
      "tip": "The demo picks match all four real pairs, then flips the two orphan cards to show a miss. Change picks to play again: four matched pairs wins, and the two unmatched cards never score.",
      "output": "pick (0, 3): A01 + c1 -> match in Derby\npick (1, 2): c2 + A02 -> match in Winchester\npick (4, 7): A03 + c3 -> match in Hull\npick (5, 6): c4 + A04 -> match in Derby\npick (8, 9): A05 + c5 -> no match\nmatched pairs: 4\npick misses: 1\nunmatched cards: 2\nunmatched keys: 2\nyou win! all pairs matched.\n"
    },
    "task": "Build the full Order Pairs game with the four orders, four customers and eight-card deck from lesson six. Set {{v:picks}} = [({{n:0}}, {{n:3}}), ({{n:1}}, {{n:2}}), ({{n:4}}, {{n:7}}), ({{n:5}}, {{n:6}})]. Write {{fn:card_label}} and {{fn:try_pair}} to join a flipped pair by customer key, skip already matched cards and count pick misses. Print each pick and the final report. Show the exact output: {{out:pick (0, 3): b01 + k1 -> match in Derby\\npick (1, 2): k2 + b02 -> match in Winchester\\npick (4, 7): b03 + k3 -> match in hull\\npick (5, 6): k4 + b04 -> no match\\nmatched pairs: 3\\npick misses: 1\\nunmatched cards: 2\\nunmatched keys: 2\\nyou win! all pairs matched.}}.",
    "expected": "pick (0, 3): b01 + k1 -> match in Derby\npick (1, 2): k2 + b02 -> match in Winchester\npick (4, 7): b03 + k3 -> match in hull\npick (5, 6): k4 + b04 -> no match\nmatched pairs: 3\npick misses: 1\nunmatched cards: 2\nunmatched keys: 2\nyou win! all pairs matched.",
    "hint": "Use by_customer = {c[\"customer\"]: c for c in customers} inside try_pair. Return a joined dict when the sides differ and the order key finds the same customer. Track matched with a set and count misses. Print the report and win when matched pairs equals orders minus missed orders.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*by_customer = \{c\["customer"\]: c for c in customers\})(?=[^]*def card_label\(card\):)(?=[^]*def try_pair\(card_a, card_b\):)(?=[^]*for pick in picks:)(?=[^]*pick misses:)(?=[^]*unmatched cards:)(?=[^]*unmatched keys:)(?=[^]*you win! all pairs matched\.)/,
      "message": "Run the Order Pairs game on the B tables and deck, printing each pick and the full report."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "order pairs challenge",
    "intro": "No new words. Pick your own orders, customers and picks for the Order Pairs game.",
    "task": "Pick your own five orders and five customers for the Order Pairs memory game. Each order is a dict with {{s:\"order\"}}, {{s:\"customer\"}} and {{s:\"units\"}}; each customer is a dict with {{s:\"id\"}} and {{s:\"city\"}}. Pick four matching order-customer pairs and leave one order and one customer unmatched. Make a ten-card deck and set {{v:picks}} to a list of card-position pairs of your choice. Build {{v:by_customer}} keyed by customer id, join each flipped pair with a lookup, skip cards already matched, and print a line for every pick plus matched pairs, pick misses, unmatched cards, unmatched keys and a win or try-again line. Choose your own data and picks; a clean run prints {{s:\"you win! all pairs matched.\"}}. Print a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*\bpicks\s*=\s*\[)(?=[\s\S]*by_customer\s*=)(?=[\s\S]*by_customer\.get\s*\()(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+picks\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Build by_customer, loop over your picks, join flipped pairs with by_customer.get and print the game result."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "feature job and dates",
    "ref": {
      "title": "dated rows to parts",
      "text": "This project turns fixed dated rows into a small feature table. Each raw row has a date text, a category word and an order count.",
      "code": "sheet = \"2026-01-19\"\nprint(\"month:\", int(sheet[5:7]), \"day:\", int(sheet[8:10]))",
      "line": "This project turns fixed dated rows into a small feature table"
    },
    "lesson": {
      "lead": "The job is to build one clean feature table from dated rows. The raw rows hold a date, a channel and an order count. First turn each date text into two number columns, month and day, using slices and int(); no clock is read.",
      "steps": [
        "Store the 10 hard-coded rows with date, channel and orders.",
        "Loop over the rows and make a feature row with month and day slices plus orders and channel.",
        "Print the row count and the first two feature rows."
      ],
      "code": "raw = [\n    {\"date\": \"2026-01-05\", \"channel\": \"web\", \"orders\": 10},\n    {\"date\": \"2026-01-12\", \"channel\": \"shop\", \"orders\": 12},\n    {\"date\": \"2026-01-19\", \"channel\": \"web\", \"orders\": 14},\n    {\"date\": \"2026-01-26\", \"channel\": \"post\", \"orders\": 13},\n    {\"date\": \"2026-02-02\", \"channel\": \"shop\", \"orders\": 16},\n    {\"date\": \"2026-02-09\", \"channel\": \"web\", \"orders\": 18},\n    {\"date\": \"2026-02-16\", \"channel\": \"post\", \"orders\": 20},\n    {\"date\": \"2026-02-23\", \"channel\": \"web\", \"orders\": 19},\n    {\"date\": \"2026-03-02\", \"channel\": \"shop\", \"orders\": 22},\n    {\"date\": \"2026-03-09\", \"channel\": \"web\", \"orders\": 24}\n]\nfeature_rows = []\nfor note in raw:\n    feature_rows.append({\n        \"month\": int(note[\"date\"][5:7]),\n        \"day\": int(note[\"date\"][8:10]),\n        \"channel\": note[\"channel\"],\n        \"orders\": note[\"orders\"]\n    })\nprint(\"rows:\", len(feature_rows))\nprint(\"first:\", feature_rows[0])\nprint(\"second:\", feature_rows[1])",
      "tip": "The first row is January 5, so month is 1 and day is 5. The date text itself is not kept as an input. The channel word is still text for now, and the next lesson turns it into number columns.",
      "output": "rows: 10\nfirst: {'month': 1, 'day': 5, 'channel': 'web', 'orders': 10}\nsecond: {'month': 1, 'day': 12, 'channel': 'shop', 'orders': 12}\n"
    },
    "task": "Build {{v:feature_rows}} from six fixed rows: {{s:\"2026-03-02\"}} web {{n:9}}; {{s:\"2026-03-09\"}} shop {{n:11}}; {{s:\"2026-03-16\"}} web {{n:13}}; {{s:\"2026-03-23\"}} post {{n:12}}; {{s:\"2026-03-30\"}} shop {{n:15}}; {{s:\"2026-04-06\"}} web {{n:17}}. Set {{v:raw}} to those six raw rows. Give each feature row {{v:month}}, {{v:day}}, {{v:channel}} and {{v:orders}}. Print the row count, first feature row and last day value. Show the exact output: {{out:rows: 6\\nfirst: {'month': 3, 'day': 2, 'channel': 'web', 'orders': 9}\\nlast day: 6}}.",
    "expected": "rows: 6\nfirst: {'month': 3, 'day': 2, 'channel': 'web', 'orders': 9}\nlast day: 6",
    "hint": "Slice the date text: month = int(r[\"date\"][5:7]) and day = int(r[\"date\"][8:10]). Append one dict per raw row, then print len(feature_rows), feature_rows[0] and feature_rows[-1][\"day\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*"month": int\(r\["date"\]\[5:7\]\))(?=[^]*"day": int\(r\["date"\]\[8:10\]\))(?=[^]*print\("rows:", len\(feature_rows\)\))(?=[^]*print\("first:", feature_rows\[0\]\))(?=[^]*print\("last day:", feature_rows\[-1\]\["day"\]\))/,
      "message": "Build feature rows with month and day slices for the six dated rows and print the counts and first row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "category flags",
    "ref": {
      "title": "category flags by loop",
      "text": "The channel column has three values: web, shop and post. Turn it into one 0 or 1 column per value.",
      "code": "values = [\"web\", \"shop\", \"post\"]\nrow = {\"channel\": \"web\"}\nfor value in values:\n    print(\"channel_\" + value, 1 if row[\"channel\"] == value else 0)",
      "line": "The channel column has three values: web, shop and post"
    },
    "lesson": {
      "lead": "A category column with three values must become number columns. List the values web, shop and post. For every row, loop over the values and set channel_web, channel_shop and channel_post to 1 or 0. The row still keeps month, day and orders.",
      "steps": [
        "List values = [\"web\", \"shop\", \"post\"].",
        "Loop over the raw rows and build the date parts plus orders.",
        "Loop over the values and add one channel_ column for each value, then print the first two rows."
      ],
      "code": "raw = [\n    {\"date\": \"2026-01-05\", \"channel\": \"web\", \"orders\": 10},\n    {\"date\": \"2026-01-12\", \"channel\": \"shop\", \"orders\": 12},\n    {\"date\": \"2026-01-19\", \"channel\": \"web\", \"orders\": 14},\n    {\"date\": \"2026-01-26\", \"channel\": \"post\", \"orders\": 13},\n    {\"date\": \"2026-02-02\", \"channel\": \"shop\", \"orders\": 16},\n    {\"date\": \"2026-02-09\", \"channel\": \"web\", \"orders\": 18},\n    {\"date\": \"2026-02-16\", \"channel\": \"post\", \"orders\": 20},\n    {\"date\": \"2026-02-23\", \"channel\": \"web\", \"orders\": 19},\n    {\"date\": \"2026-03-02\", \"channel\": \"shop\", \"orders\": 22},\n    {\"date\": \"2026-03-09\", \"channel\": \"web\", \"orders\": 24}\n]\nvalues = [\"web\", \"shop\", \"post\"]\nrows = []\nfor chart in raw:\n    out = {\"month\": int(chart[\"date\"][5:7]), \"day\": int(chart[\"date\"][8:10]), \"orders\": chart[\"orders\"]}\n    for value in values:\n        out[\"channel_\" + value] = 1 if chart[\"channel\"] == value else 0\n    rows.append(out)\nprint(\"first:\", rows[0])\nprint(\"second:\", rows[1])\nprint(\"flag columns:\", [\"channel_\" + v for v in values])",
      "tip": "Row 0 is web, so channel_web is 1 and the other two flags are 0. Row 1 is shop, so channel_shop is 1. Each row gets exactly one 1 across the three channel columns, and no text is left in the inputs.",
      "output": "first: {'month': 1, 'day': 5, 'orders': 10, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0}\nsecond: {'month': 1, 'day': 12, 'orders': 12, 'channel_web': 0, 'channel_shop': 1, 'channel_post': 0}\nflag columns: ['channel_web', 'channel_shop', 'channel_post']\n"
    },
    "task": "Use the six dated rows from lesson eleven and {{v:digest}} = [{{s:\"web\"}}, {{s:\"shop\"}}, {{s:\"post\"}}]. Build feature rows with month, day, orders and the three channel flags. Print the first two rows and the flag column names. Show the exact output: {{out:first: {'month': 3, 'day': 2, 'orders': 9, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0}\\nsecond: {'month': 3, 'day': 9, 'orders': 11, 'channel_web': 0, 'channel_shop': 1, 'channel_post': 0}\\nflag columns: ['channel_web', 'channel_shop', 'channel_post']}}.",
    "expected": "first: {'month': 3, 'day': 2, 'orders': 9, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0}\nsecond: {'month': 3, 'day': 9, 'orders': 11, 'channel_web': 0, 'channel_shop': 1, 'channel_post': 0}\nflag columns: ['channel_web', 'channel_shop', 'channel_post']",
    "hint": "For each raw row, start an output dict with month, day and orders. Loop over digest and set out[\"channel_\" + value] = 1 if r[\"channel\"] == value else 0. Print the two rows and [\"channel_\" + v for v in digest].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*digest = \["web", "shop", "post"\])(?=[^]*out\["channel_" \+ value\] = 1 if r\["channel"\] == value else 0)(?=[^]*print\("first:", rows\[0\]\))(?=[^]*print\("second:", rows\[1\]\))(?=[^]*print\("flag columns:", \["channel_" \+ v for v in digest\]\))/,
      "message": "Turn the channel word into three 0 or 1 columns with a loop and print the first two rows and flag names.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "rolling and lag",
    "ref": {
      "title": "rolling and lag columns",
      "text": "A 3-row moving average uses the current order count and the two before it. The first two rows have no full window, so their rolling value is None.",
      "code": "orders = [10, 12, 14, 13, 16]\nrolling = [None, None, round(sum(orders[0:3]) / 3, 2), round(sum(orders[1:4]) / 3, 2), round(sum(orders[2:5]) / 3, 2)]\nlags = [None] + orders[:-1]\nprint(rolling, lags)",
      "line": "A 3-row moving average uses the current order count and the two before it"
    },
    "lesson": {
      "lead": "Two window features come from the orders column. Build rolling3 with two None values and a loop from position 2 that averages orders[i-2:i+1]. Build lag1 as [None] + orders[:-1]. Both lists have the same length as the orders list.",
      "steps": [
        "Collect orders from the raw rows into a list.",
        "Build rolling3 with [None, None] and a loop from 2.",
        "Build lag1 with None at the front, then print the first values and the None checks."
      ],
      "code": "orders = [10, 12, 14, 13, 16, 18, 20, 19, 22, 24]\nrolling = [None, None]\nfor i in range(2, len(orders)):\n    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))\nlags = [None] + orders[:-1]\nprint(\"rolling3:\", rolling[:5])\nprint(\"lag1:\", lags[:5])\nprint(\"first rolling None:\", rolling[0] is None, rolling[1] is None)\nprint(\"first lag None:\", lags[0] is None)",
      "tip": "Position 0 and 1 have rolling3 None because there are not three counts yet. Position 0 has lag1 None because there is no row before it. From position 2 on, both features hold numbers copied or averaged from earlier rows.",
      "output": "rolling3: [None, None, 12.0, 13.0, 14.33]\nlag1: [None, 10, 12, 14, 13]\nfirst rolling None: True True\nfirst lag None: True\n"
    },
    "task": "Start with {{v:orders}} = [{{n:8}}, {{n:10}}, {{n:12}}, {{n:13}}, {{n:15}}]. Build {{v:rolling3}} using two missing values and a loop from position two. Build {{v:lag1}} with one missing value followed by the orders without the last item. Print both lists and their value at position two. Show the exact output: {{out:rolling3: [none, none, 10.0, 11.67, 13.33]\\nlag1: [none, 8, 10, 12, 13]\\nrow 2: 10.0 10}}.",
    "expected": "rolling3: [none, none, 10.0, 11.67, 13.33]\nlag1: [none, 8, 10, 12, 13]\nrow 2: 10.0 10",
    "hint": "Start rolling = [None, None] and append round(sum(orders[i-2:i+1]) / 3, 2) for i in range(2, len(orders)). Build lags = [None] + orders[:-1]. Print the lists and their index 2 values.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rolling = \[None, None\])(?=[^]*for i in range\(2, len\(orders\)\):)(?=[^]*rolling\.append\(round\(sum\(orders\[i-2:i\+1\]\) \/ 3, 2\)\))(?=[^]*lags = \[None\] \+ orders\[:-1\])(?=[^]*print\("rolling3:", rolling\))(?=[^]*print\("lag1:", lags\))(?=[^]*print\("row 2:", rolling\[2\], lags\[2\]\))/,
      "message": "Build rolling3 and lag1 for the five counts and print both lists and row 2 values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "drop and check",
    "ref": {
      "title": "drop missing and check",
      "text": "Put all the feature columns together, drop any row with None in an input, keep labels lined up, and check that rows and labels have the same length.",
      "code": "def check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\nrows = [{\"day\": 19}, {\"day\": 26}]\nlabels = [0, 1]\ncheck_lengths(rows, labels)\nprint(\"ok\", len(rows))",
      "line": "Put all the feature columns together, drop any row with None in an input, keep labels lined…"
    },
    "lesson": {
      "lead": "The complete feature table needs the date parts, the channel flags, rolling3 and lag1. List every input name in inputs. Drop rows with None in any input while keeping each row's label from labels. check_lengths raises ValueError if the two lengths differ, so the table cannot silently slip out of line.",
      "steps": [
        "Build feature_rows with month, day, orders, rolling3, lag1 and the three channel flags.",
        "Keep rows and labels together where every input is not None.",
        "Call check_lengths, then print rows kept, labels kept, dropped and the first kept row."
      ],
      "code": "raw = [\n    {\"date\": \"2026-01-05\", \"channel\": \"web\", \"orders\": 10},\n    {\"date\": \"2026-01-12\", \"channel\": \"shop\", \"orders\": 12},\n    {\"date\": \"2026-01-19\", \"channel\": \"web\", \"orders\": 14},\n    {\"date\": \"2026-01-26\", \"channel\": \"post\", \"orders\": 13},\n    {\"date\": \"2026-02-02\", \"channel\": \"shop\", \"orders\": 16},\n    {\"date\": \"2026-02-09\", \"channel\": \"web\", \"orders\": 18},\n    {\"date\": \"2026-02-16\", \"channel\": \"post\", \"orders\": 20},\n    {\"date\": \"2026-02-23\", \"channel\": \"web\", \"orders\": 19},\n    {\"date\": \"2026-03-02\", \"channel\": \"shop\", \"orders\": 22},\n    {\"date\": \"2026-03-09\", \"channel\": \"web\", \"orders\": 24}\n]\nlabels = [1, 0, 1, 0, 1, 1, 0, 1, 1, 1]\nfeature_rows = []\norders = [my_digest[\"orders\"] for my_digest in raw]\nrolling = [None, None]\nfor my_bulletin in range(2, len(orders)):\n    rolling.append(round(sum(orders[my_bulletin-2:my_bulletin+1]) / 3, 2))\nlags = [None] + orders[:-1]\nmy_dossier = [\"web\", \"shop\", \"post\"]\nfor my_bulletin in range(len(raw)):\n    my_digest = raw[my_bulletin]\n    out = {\n        \"month\": int(my_digest[\"date\"][5:7]),\n        \"day\": int(my_digest[\"date\"][8:10]),\n        \"orders\": my_digest[\"orders\"],\n        \"rolling3\": rolling[my_bulletin],\n        \"lag1\": lags[my_bulletin]\n    }\n    for my_review in my_dossier:\n        out[\"channel_\" + my_review] = 1 if my_digest[\"channel\"] == my_review else 0\n    feature_rows.append(out)\ninputs = [\"month\", \"day\", \"orders\", \"rolling3\", \"lag1\", \"channel_web\", \"channel_shop\", \"channel_post\"]\ndef check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\nkept_rows = []\nkept_labels = []\nfor my_bulletin in range(len(feature_rows)):\n    if all(feature_rows[my_bulletin][name] is not None for name in inputs):\n        kept_rows.append(feature_rows[my_bulletin])\n        kept_labels.append(labels[my_bulletin])\ncheck_lengths(kept_rows, kept_labels)\nprint(\"rows kept:\", len(kept_rows))\nprint(\"labels kept:\", len(kept_labels))\nprint(\"dropped:\", len(feature_rows) - len(kept_rows))\nprint(\"first kept:\", kept_rows[0])",
      "tip": "The first two raw rows have rolling3 and lag1 None, so they drop with labels[0] and labels[1]. Eight rows and eight labels remain. The first kept row comes from 2026-01-19 and has month 1, day 19 and channel_web 1.",
      "output": "rows kept: 8\nlabels kept: 8\ndropped: 2\nfirst kept: {'month': 1, 'day': 19, 'orders': 14, 'rolling3': 12.0, 'lag1': 12, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0}\n"
    },
    "task": "Set {{v:raw}} to the six dated rows from lesson eleven. Use {{v:raw}} and {{v:labels}} = [{{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}]. Build all date, channel, rolling and lag features. Keep rows and labels where every input is present, call {{fn:check_lengths}}, and print the kept row count, kept label count, dropped count and first kept row. Show the exact output: {{out:rows kept: 4\\nlabels kept: 4\\ndropped: 2\\nfirst kept: {'month': 3, 'day': 16, 'orders': 13, 'rolling3': 11.0, 'lag1': 11, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0} }}.",
    "expected": "rows kept: 4\nlabels kept: 4\ndropped: 2\nfirst kept: {'month': 3, 'day': 16, 'orders': 13, 'rolling3': 11.0, 'lag1': 11, 'channel_web': 1, 'channel_shop': 0, 'channel_post': 0}",
    "hint": "Build rolling with [None, None] and lags with [None] + orders[:-1]. Append full feature rows and then keep rows where all(feature_rows[i][name] is not None for name in inputs), keeping labels at the same index. Call check_lengths(kept_rows, kept_labels).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*inputs = \["month", "day", "orders", "rolling3", "lag1", "channel_web", "channel_shop", "channel_post"\])(?=[^]*def check_lengths\(rows, labels\):)(?=[^]*raise ValueError\("rows and labels must have the same length"\))(?=[^]*kept_rows\.append\(feature_rows\[i\]\))(?=[^]*kept_labels\.append\(labels\[i\]\))(?=[^]*check_lengths\(kept_rows, kept_labels\))(?=[^]*print\("rows kept:", len\(kept_rows\)\))(?=[^]*print\("labels kept:", len\(kept_labels\)\))(?=[^]*print\("dropped:", len\(feature_rows\) - len\(kept_rows\)\))(?=[^]*print\("first kept:", kept_rows\[0\]\))/,
      "message": "Build the six-row feature table, drop missing rows with labels kept, check lengths and print the counts and first kept row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "your feature table",
    "intro": "No new words. Pick your own dated rows and labels, add flags, rolling and lag features.",
    "task": "Pick your own eight dated rows, each a dict with {{s:\"date\"}}, {{s:\"channel\"}} and {{s:\"orders\"}}, and pick your own list of eight {{s:\"label\"}} values. Build month and day from the date slices, three channel flags for {{s:\"web\"}}, {{s:\"shop\"}} and {{s:\"post\"}}, a three-row rolling average and a one-row lag. Keep rows and labels where every input is present, call {{fn:check_lengths}}, and print kept row count, kept label count, dropped count, whether lengths match, first kept row, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*values\s*=\s*\[\s*["']web["'],\s*["']shop["'],\s*["']post["']\s*\])(?=[\s\S]*out\s*\[\s*["']channel_["']\s*\+\s*value\s*\])(?=[\s\S]*rolling\s*=\s*\[\s*None\s*,\s*None\s*\])(?=[\s\S]*lags\s*=\s*\[\s*None\s*\]\s*\+)(?=[\s\S]*def\s+check_lengths\s*\()(?=[\s\S]*check_lengths\s*\(\s*kept_rows\s*,\s*kept_labels\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build channel flag columns with a loop, date parts, rolling and lag features, drop missing rows and check lengths."
    },
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "rows and split goal",
    "ref": {
      "title": "split by position",
      "text": "This project splits fixed rows into training rows and test rows by position. The first rows in the list become train; the rows at the end become test.",
      "code": "rows = [{\"orders\": 10, \"spend\": 20.0, \"label\": 0}, {\"orders\": 12, \"spend\": 22.0, \"label\": 0}]\ntrain = rows[:1]\ntest = rows[1:]\nprint(\"train:\", len(train), \"test:\", len(test))",
      "line": "This project splits fixed rows into training rows and test rows by position"
    },
    "lesson": {
      "lead": "The job is to split the fixed rows honestly and scale only from the training rows. Each row has orders, spend and a label. Split by position: the first 7 rows are train and the last 3 rows are test. The split is fixed, with no shuffle and no drawn choice.",
      "steps": [
        "Store the 10 hard-coded rows with orders, spend and label.",
        "Set train = rows[:7] and test = rows[7:].",
        "Print the total size, train size, test size and the first test row."
      ],
      "code": "rows = [\n    {\"orders\": 10, \"spend\": 20.0, \"label\": 0},\n    {\"orders\": 12, \"spend\": 22.0, \"label\": 0},\n    {\"orders\": 14, \"spend\": 24.0, \"label\": 1},\n    {\"orders\": 13, \"spend\": 26.0, \"label\": 0},\n    {\"orders\": 16, \"spend\": 28.0, \"label\": 1},\n    {\"orders\": 18, \"spend\": 30.0, \"label\": 1},\n    {\"orders\": 20, \"spend\": 32.0, \"label\": 1},\n    {\"orders\": 22, \"spend\": 36.0, \"label\": 1},\n    {\"orders\": 24, \"spend\": 38.0, \"label\": 1},\n    {\"orders\": 30, \"spend\": 50.0, \"label\": 1}\n]\ntrain = rows[:7]\ntest = rows[7:]\nprint(\"rows:\", len(rows))\nprint(\"train rows:\", len(train))\nprint(\"test rows:\", len(test))\nprint(\"first test:\", test[0])",
      "tip": "Positions 0 to 6 make the 7 training rows. Positions 7 to 9 make the 3 test rows. The split never changes because the rows stay in the same fixed order, and the test rows never join the training rows.",
      "output": "rows: 10\ntrain rows: 7\ntest rows: 3\nfirst test: {'orders': 22, 'spend': 36.0, 'label': 1}\n"
    },
    "task": "Store eight fixed bulletin as dicts with {{v:orders}}, {{v:spend}} and {{v:label}}: {{s:\"8\"}} {{n:16}} label {{n:0}}; {{s:\"10\"}} {{n:18}} label {{n:0}}; {{s:\"12\"}} {{n:20}} label {{n:1}}; {{s:\"11\"}} {{n:22}} label {{n:0}}; {{s:\"14\"}} {{n:24}} label {{n:1}}; {{s:\"16\"}} {{n:28}} label {{n:1}}; {{s:\"20\"}} {{n:32}} label {{n:1}}; {{s:\"24\"}} {{n:40}} label {{n:1}}. Split {{v:train}} = {{v:bulletin}}[:{{n:5}}] and {{v:test}} = {{v:bulletin}}[{{n:5}}:]. Print the total, train and test row counts, first test orders and last train label. Show the exact output: {{out:rows: 8\\ntrain rows: 5\\ntest rows: 3\\nfirst test orders: 16\\nlast train label: 1}}.",
    "expected": "rows: 8\ntrain rows: 5\ntest rows: 3\nfirst test orders: 16\nlast train label: 1",
    "hint": "Build bulletin = [{\"orders\": 8, \"spend\": 16.0, \"label\": 0}, ...]. Use bulletin[:5] and bulletin[5:], then print test[0][\"orders\"] and train[-1][\"label\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*bulletin = \[)(?=[^]*train = bulletin\[:5\])(?=[^]*test = bulletin\[5:\])(?=[^]*print\("rows:", len\(bulletin\)\))(?=[^]*print\("train rows:", len\(train\)\))(?=[^]*print\("test rows:", len\(test\)\))(?=[^]*print\("first test orders:", test\[0\]\["orders"\]\))(?=[^]*print\("last train label:", train\[-1\]\["label"\]\))/,
      "message": "Store the eight bulletin, split first five as train and last three as test, and print the sizes and two field values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "train mean and sd",
    "ref": {
      "title": "train stats only",
      "text": "Scaling needs a mean and a standard deviation (sd). Take them from the train rows only.",
      "code": "train = [10, 12, 14]\nmy_ledger = sum(train) / len(train)\nmy_roster = (sum((v - my_ledger) ** 2 for v in train) / len(train)) ** 0.5\nprint(round(my_ledger, 2), round(my_roster, 2))",
      "line": "Scaling needs a mean and a standard deviation (sd)"
    },
    "lesson": {
      "lead": "The scale for each number column comes from the training rows only. Write small mean and sd helpers, set train = rows[:7], and compute the mean and sd for orders and spend on train. The test rows are set aside until the scale numbers are fixed.",
      "steps": [
        "Split train = rows[:7] and test = rows[7:].",
        "Write mean(vals) and sd(vals).",
        "For orders and for spend, compute the train mean and sd and print them."
      ],
      "code": "rows = [\n    {\"orders\": 10, \"spend\": 20.0, \"label\": 0},\n    {\"orders\": 12, \"spend\": 22.0, \"label\": 0},\n    {\"orders\": 14, \"spend\": 24.0, \"label\": 1},\n    {\"orders\": 13, \"spend\": 26.0, \"label\": 0},\n    {\"orders\": 16, \"spend\": 28.0, \"label\": 1},\n    {\"orders\": 18, \"spend\": 30.0, \"label\": 1},\n    {\"orders\": 20, \"spend\": 32.0, \"label\": 1},\n    {\"orders\": 22, \"spend\": 36.0, \"label\": 1},\n    {\"orders\": 24, \"spend\": 38.0, \"label\": 1},\n    {\"orders\": 30, \"spend\": 50.0, \"label\": 1}\n]\ntrain = rows[:7]\ntest = rows[7:]\ndef mean(vals):\n    return sum(vals) / len(vals)\ndef sd(vals):\n    my_memo = mean(vals)\n    return (sum((v - my_memo) ** 2 for v in vals) / len(vals)) ** 0.5\nfor my_statement in [\"orders\", \"spend\"]:\n    vals = [my_invoice[my_statement] for my_invoice in train]\n    print(my_statement, \"train mean:\", round(mean(vals), 2), \"sd:\", round(sd(vals), 2))\nprint(\"train rows used:\", len(train))",
      "tip": "The orders train mean is 14.71 and its sd is about 3.24. The spend train mean is 26.0 and its sd is 4.0. Only the 7 train values enter the sums; the 3 test rows do not touch either number.",
      "output": "orders train mean: 14.71 sd: 3.24\nspend train mean: 26.0 sd: 4.0\ntrain rows used: 7\n"
    },
    "task": "Using the eight dossier from lesson sixteen, set {{v:train}} = {{v:dossier}}[:{{n:5}}] and {{v:test}} = {{v:dossier}}[{{n:5}}:]. Write {{fn:mean}} and {{fn:sd}}. Print the training mean and standard deviation for orders and spend, then the train row count. Show the exact output: {{out:orders train mean: 11.0\\norders train sd: 2.0\\nspend train mean: 20.0\\nspend train sd: 2.83\\ntrain rows: 5}}.",
    "expected": "orders train mean: 11.0\norders train sd: 2.0\nspend train mean: 20.0\nspend train sd: 2.83\ntrain rows: 5",
    "hint": "Compute vals = [r[\"orders\"] for r in train] and the same for spend. Use mean = sum(vals) / len(vals) and sd = (sum((x - mean) ** 2 for x in vals) / len(vals)) ** 0.5, rounded to two places.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train = dossier\[:5\])(?=[^]*def mean\(vals\):)(?=[^]*def sd\(vals\):)(?=[^]*vals = \[r\["orders"\] for r in train\])(?=[^]*vals = \[r\["spend"\] for r in train\])(?=[^]*print\("orders train mean:")(?=[^]*print\("orders train sd:")(?=[^]*print\("spend train mean:")(?=[^]*print\("spend train sd:")(?=[^]*print\("train rows:", len\(train\)\))/,
      "message": "Split the eight dossier and print the train mean and sd for orders and spend using train dossier only.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "scale train and test",
    "ref": {
      "title": "same train scale",
      "text": "To scale a value, subtract the train mean and divide by the train sd. Use the same train numbers for train rows and test rows.",
      "code": "train = [10, 12, 14]\nmy_voucher = sum(train) / 3\nmy_ticket = (sum((v - my_voucher) ** 2 for v in train) / 3) ** 0.5\nprint(round((10 - my_voucher) / my_ticket, 2), round((14 - my_voucher) / my_ticket, 2))",
      "line": "To scale a value, subtract the train mean and divide by the train sd"
    },
    "lesson": {
      "lead": "Scaling applies the train mean and train sd to both sets. For orders and for spend, get the train mean and sd first. Then loop over every row, train and test, and store round((value - mean) / sd, 2) in orders_scaled or spend_scaled.",
      "steps": [
        "Split train and test by position.",
        "Compute train mean and sd for orders and spend.",
        "Scale every row with those train numbers and print the first train and first test scaled rows."
      ],
      "code": "rows = [\n    {\"orders\": 10, \"spend\": 20.0, \"label\": 0},\n    {\"orders\": 12, \"spend\": 22.0, \"label\": 0},\n    {\"orders\": 14, \"spend\": 24.0, \"label\": 1},\n    {\"orders\": 13, \"spend\": 26.0, \"label\": 0},\n    {\"orders\": 16, \"spend\": 28.0, \"label\": 1},\n    {\"orders\": 18, \"spend\": 30.0, \"label\": 1},\n    {\"orders\": 20, \"spend\": 32.0, \"label\": 1},\n    {\"orders\": 22, \"spend\": 36.0, \"label\": 1},\n    {\"orders\": 24, \"spend\": 38.0, \"label\": 1},\n    {\"orders\": 30, \"spend\": 50.0, \"label\": 1}\n]\ntrain = rows[:7]\ntest = rows[7:]\ndef mean(my_logbook):\n    return sum(my_logbook) / len(my_logbook)\ndef sd(my_logbook):\n    my_register = mean(my_logbook)\n    return (sum((v - my_register) ** 2 for v in my_logbook) / len(my_logbook)) ** 0.5\nfor my_journal in [\"orders\", \"spend\"]:\n    my_logbook = [my_folio[my_journal] for my_folio in train]\n    my_register = mean(my_logbook)\n    my_docket = sd(my_logbook)\n    for my_folio in rows:\n        my_folio[my_journal + \"_scaled\"] = round((my_folio[my_journal] - my_register) / my_docket, 2)\nprint(\"first train scaled:\", rows[0][\"orders_scaled\"], rows[0][\"spend_scaled\"])\nprint(\"first test scaled:\", rows[7][\"orders_scaled\"], rows[7][\"spend_scaled\"])\nprint(\"scaled train means:\", round(mean([my_folio[\"orders_scaled\"] for my_folio in train]), 2), round(mean([my_folio[\"spend_scaled\"] for my_folio in train]), 2))",
      "tip": "Rows 0 and 7 use the same train mean and sd for each column. The scaled train means are near 0 because train rows set the scale. A high test row gets a positive scaled value, which shows it sits above the training average.",
      "output": "first train scaled: -1.46 -1.5\nfirst test scaled: 2.25 2.5\nscaled train means: -0.0 0.0\n"
    },
    "task": "Using the eight review from lesson sixteen, set {{v:train}} = {{v:review}}[:{{n:5}}]. Scale {{v:orders}} and {{v:spend}} with the training mean and standard deviation only, and store {{v:orders_scaled}} and {{v:spend_scaled}} on every row. Print the first scaled train row, first scaled test row and train row count. Show the exact output: {{out:first train scaled: -1.5 -1.41\\nfirst test scaled: 2.5 2.83\\ntrain rows: 5}}.",
    "expected": "first train scaled: -1.5 -1.41\nfirst test scaled: 2.5 2.83\ntrain rows: 5",
    "hint": "For each col in [\"orders\", \"spend\"], compute m and s from train review only. Then loop over every row in review and set r[col + \"_scaled\"] = round((r[col] - m) / s, 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train = review\[:5\])(?=[^]*test = review\[5:\])(?=[^]*for col in \["orders", "spend"\]:)(?=[^]*for r in review:)(?=[^]*r\[col \+ "_scaled"\] = round\(\(r\[col\] - m\) \/ s, 2\))(?=[^]*print\("first train scaled:", review\[0\]\["orders_scaled"\], review\[0\]\["spend_scaled"\]\))(?=[^]*print\("first test scaled:", test\[0\]\["orders_scaled"\], test\[0\]\["spend_scaled"\]\))(?=[^]*print\("train rows:", len\(train\)\))/,
      "message": "Scale both columns with the train mean and sd only and print the first train and test scaled review.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "split report",
    "ref": {
      "title": "split size report",
      "text": "The final report checks the split and the scale in a few lines. Print the total rows, train size, test size and whether the sizes add up.",
      "code": "rows = [{\"orders\": 10}, {\"orders\": 12}, {\"orders\": 30}]\ntrain = rows[:2]\ntest = rows[2:]\nprint(len(train), len(test), len(train) + len(test) == len(rows))",
      "line": "The final report checks the split and the scale in a few lines"
    },
    "lesson": {
      "lead": "The split report makes the honest split visible. Print the total row count, the train size and the test size. Check that train size plus test size equals the total. Show the train orders mean and test orders mean, plus the first scaled test row.",
      "steps": [
        "Split the rows and compute the train scale.",
        "Add orders_scaled and spend_scaled to every row.",
        "Print total, train, test, the add-up check, the two orders means and the first scaled test row."
      ],
      "code": "rows = [\n    {\"orders\": 10, \"spend\": 20.0, \"label\": 0},\n    {\"orders\": 12, \"spend\": 22.0, \"label\": 0},\n    {\"orders\": 14, \"spend\": 24.0, \"label\": 1},\n    {\"orders\": 13, \"spend\": 26.0, \"label\": 0},\n    {\"orders\": 16, \"spend\": 28.0, \"label\": 1},\n    {\"orders\": 18, \"spend\": 30.0, \"label\": 1},\n    {\"orders\": 20, \"spend\": 32.0, \"label\": 1},\n    {\"orders\": 22, \"spend\": 36.0, \"label\": 1},\n    {\"orders\": 24, \"spend\": 38.0, \"label\": 1},\n    {\"orders\": 30, \"spend\": 50.0, \"label\": 1}\n]\ntrain = rows[:7]\ntest = rows[7:]\ndef mean(my_parcel):\n    return sum(my_parcel) / len(my_parcel)\ndef sd(my_parcel):\n    my_shipment = mean(my_parcel)\n    return (sum((my_batch - my_shipment) ** 2 for my_batch in my_parcel) / len(my_parcel)) ** 0.5\nfor my_bundle in [\"orders\", \"spend\"]:\n    my_parcel = [my_folder[my_bundle] for my_folder in train]\n    my_shipment = mean(my_parcel)\n    my_binder = sd(my_parcel)\n    for my_folder in rows:\n        my_folder[my_bundle + \"_scaled\"] = round((my_folder[my_bundle] - my_shipment) / my_binder, 2)\nprint(\"rows:\", len(rows))\nprint(\"train rows:\", len(train))\nprint(\"test rows:\", len(test))\nprint(\"sizes add up:\", len(train) + len(test) == len(rows))\nprint(\"train orders mean:\", round(mean([my_folder[\"orders\"] for my_folder in train]), 2))\nprint(\"test orders mean:\", round(mean([my_folder[\"orders\"] for my_folder in test]), 2))\nprint(\"first test scaled:\", test[0][\"orders_scaled\"], test[0][\"spend_scaled\"])",
      "tip": "The sizes add up to 10, so every row sits in exactly one set. Train and test orders means are different, which is normal. The first test row is scaled with the train numbers, not with its own set.",
      "output": "rows: 10\ntrain rows: 7\ntest rows: 3\nsizes add up: True\ntrain orders mean: 14.71\ntest orders mean: 25.33\nfirst test scaled: 2.25 2.5\n"
    },
    "task": "Set {{v:rows}} to the eight rows from lesson sixteen. Split the first five as train and the rest as test. Scale both number columns from train only. Print the total, train and test row counts, whether the sizes add up, the train and test orders means, and the first scaled test row. Show the exact output: {{out:rows: 8\\ntrain rows: 5\\ntest rows: 3\\nsizes add up: true\\ntrain orders mean: 11.0\\ntest orders mean: 20.0\\nfirst test scaled: 2.5 2.83}}.",
    "expected": "rows: 8\ntrain rows: 5\ntest rows: 3\nsizes add up: true\ntrain orders mean: 11.0\ntest orders mean: 20.0\nfirst test scaled: 2.5 2.83",
    "hint": "Scale orders and spend on every row using train mean and sd, then print len(rows), len(train), len(test), len(train) + len(test) == len(rows), mean([r[\"orders\"] for r in train]), the test mean and test[0] scaled values.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train = rows\[:5\])(?=[^]*test = rows\[5:\])(?=[^]*r\[col \+ "_scaled"\] = round\(\(r\[col\] - m\) \/ s, 2\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("train rows:", len\(train\)\))(?=[^]*print\("test rows:", len\(test\)\))(?=[^]*print\("sizes add up:", len\(train\) \+ len\(test\) == len\(rows\)\))(?=[^]*print\("train orders mean:", round\(mean\(\[r\["orders"\] for r in train\]\), 2\)\))(?=[^]*print\("test orders mean:", round\(mean\(\[r\["orders"\] for r in test\]\), 2\)\))(?=[^]*print\("first test scaled:", test\[0\]\["orders_scaled"\], test\[0\]\["spend_scaled"\]\))/,
      "message": "Print the split report for the eight rows with sizes, means and first scaled test row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "honest split challenge",
    "intro": "No new words. Pick your own rows, split train first and test last, and scale from train only.",
    "task": "Pick your own list of at least eight rows for {{v:memo}}, each a dict with {{s:\"orders\"}}, {{s:\"spend\"}} and {{s:\"label\"}}. Split {{v:train}} = {{v:memo}}[:{{n:6}}] and {{v:test}} = {{v:memo}}[{{n:6}}:] (or another split that keeps train first). Write {{fn:mean}} and {{fn:sd}}, scale orders and spend from train only and store both scaled columns on every row. Print row counts, train rows, test rows, whether sizes add up, train orders and spend means rounded to {{n:2}} places, first test row scaled orders and spend, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bmemo\s*=\s*\[)(?=[\s\S]*train\s*=\s*memo\s*\[\s*:\s*6\s*\])(?=[\s\S]*test\s*=\s*memo\s*\[\s*6\s*:\s*\])(?=[\s\S]*def\s+mean\s*\()(?=[\s\S]*def\s+sd\s*\()(?=[\s\S]*\[\s*r\s*\[\s*col\s*\]\s*for\s+r\s+in\s+train\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Split memo into train and test, write mean and sd, scale both columns with train values only, and print the split report."
    },
    "open": true
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "points and query",
    "ref": {
      "title": "fixed points and query",
      "text": "This project makes one nearest-neighbour prediction from a handful of fixed points. Each point has x, y and a label.",
      "code": "points = [{\"x\": 1, \"y\": 2, \"label\": 0}, {\"x\": 5, \"y\": 4, \"label\": 1}]\nheld = {\"x\": 3, \"y\": 3, \"label\": 0}\nprint(\"points:\", len(points), \"held:\", held)",
      "line": "This project makes one nearest-neighbour prediction from a handful of fixed points"
    },
    "lesson": {
      "lead": "The job is to predict one held-out row from a handful of points. Each point has two numbers, x and y, and a label of 0 or 1. The held-out row also has a true label so the predictions can be checked. All points are fixed, with no drawn choice.",
      "steps": [
        "Store the 7 hard-coded points with x, y and label.",
        "Store the held-out row with x, y and label.",
        "Print the point count, the counts of each label and the held-out row."
      ],
      "code": "points = [\n    {\"x\": 1, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 4, \"label\": 0},\n    {\"x\": 3, \"y\": 4, \"label\": 1},\n    {\"x\": 5, \"y\": 4, \"label\": 1},\n    {\"x\": 6, \"y\": 1, \"label\": 1},\n    {\"x\": 6, \"y\": 6, \"label\": 1}\n]\nheld = {\"x\": 3, \"y\": 3, \"label\": 0}\nlabel_counts = {}\nfor my_album in points:\n    label_counts[my_album[\"label\"]] = label_counts.get(my_album[\"label\"], 0) + 1\nprint(\"points:\", len(points))\nprint(\"label counts:\", {my_atlas: label_counts[my_atlas] for my_atlas in sorted(label_counts)})\nprint(\"held:\", held)",
      "tip": "The 7 points have 3 zeros and 4 ones. The held-out row sits at x 3 and y 3 with true label 0. Keep the true label aside for the final comparison; it must not be used when the neighbours vote.",
      "output": "points: 7\nlabel counts: {0: 3, 1: 4}\nheld: {'x': 3, 'y': 3, 'label': 0}\n"
    },
    "task": "Store five fixed points as dicts with {{v:x}}, {{v:y}} and {{v:label}}: ({{n:1}}, {{n:1}}) label {{n:0}}; ({{n:2}}, {{n:2}}) label {{n:0}}; ({{n:2}}, {{n:4}}) label {{n:0}}; ({{n:3}}, {{n:4}}) label {{n:1}}; ({{n:5}}, {{n:4}}) label {{n:1}}. Set {{v:held}} = {x: {{n:3}}, y: {{n:3}}, label: {{n:0}}}. Print the point count, sorted label counts and the held row. Show the exact output: {{out:points: 5\\nlabel counts: {0: 3, 1: 2}\\nheld: {'x': 3, 'y': 3, 'label': 0} }}.",
    "expected": "points: 5\nlabel counts: {0: 3, 1: 2}\nheld: {'x': 3, 'y': 3, 'label': 0}",
    "hint": "Build points as a list of dicts and held = {\"x\": 3, \"y\": 3, \"label\": 0}. Count labels in a plain dict with counts.get(p[\"label\"], 0) + 1 and print the sorted keys.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*\{"x": 1, "y": 1, "label": 0\})(?=[^]*\{"x": 5, "y": 4, "label": 1\})(?=[^]*held = \{"x": 3, "y": 3, "label": 0\})(?=[^]*print\("points:", len\(points\)\))(?=[^]*print\("label counts:")(?=[^]*print\("held:", held\))/,
      "message": "Store the five fixed points and held-out row, then print the point count, label counts and held row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "distances by loop",
    "ref": {
      "title": "distance by loop",
      "text": "The distance between a point and the held row uses the differences in x and y. Square each difference, add them and take the square root.",
      "code": "dx = 1 - 3\ndy = 2 - 3\nmy_note = (dx * dx + dy * dy) ** 0.5\nprint(round(my_note, 2))",
      "line": "The distance between a point and the held row uses the differences in x and y"
    },
    "lesson": {
      "lead": "A distance check compares each point with the held row. The difference in x and the difference in y are squared and added, then the square root gives the distance. A loop builds one ranked row per point, and sorting puts the closest points first.",
      "steps": [
        "Loop over points and compute dx, dy and dist = (dx * dx + dy * dy) ** 0.5.",
        "Store x, y, label and dist in a new ranked row.",
        "Sort by dist and print the first four ranked rows and the closest label."
      ],
      "code": "points = [\n    {\"x\": 1, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 4, \"label\": 0},\n    {\"x\": 3, \"y\": 4, \"label\": 1},\n    {\"x\": 5, \"y\": 4, \"label\": 1},\n    {\"x\": 6, \"y\": 1, \"label\": 1},\n    {\"x\": 6, \"y\": 6, \"label\": 1}\n]\nheld = {\"x\": 3, \"y\": 3, \"label\": 0}\nranked = []\nfor my_outline in points:\n    dx = my_outline[\"x\"] - held[\"x\"]\n    dy = my_outline[\"y\"] - held[\"y\"]\n    dist = (dx * dx + dy * dy) ** 0.5\n    ranked.append({\"x\": my_outline[\"x\"], \"y\": my_outline[\"y\"], \"label\": my_outline[\"label\"], \"dist\": dist})\nranked.sort(key=lambda my_sketch: my_sketch[\"dist\"])\nfor my_sketch in ranked[:4]:\n    print(\"x:\", my_sketch[\"x\"], \"y:\", my_sketch[\"y\"], \"label:\", my_sketch[\"label\"], \"dist:\", round(my_sketch[\"dist\"], 2))\nprint(\"closest label:\", ranked[0][\"label\"])",
      "tip": "The closest point is (3, 4) at distance 1.0. The next two are (2, 2) and (2, 4) at distance about 1.41. Sorting by the raw distance keeps ties in the original list order, so the ranking is repeatable.",
      "output": "x: 3 y: 4 label: 1 dist: 1.0\nx: 2 y: 2 label: 0 dist: 1.41\nx: 2 y: 4 label: 0 dist: 1.41\nx: 1 y: 2 label: 0 dist: 2.24\nclosest label: 1\n"
    },
    "task": "Use the five points and held row from lesson twenty-one. Build {{v:ranked}} with x, y, label and distance from a loop, then sort by distance. Print the first three ranked rows with rounded distance, then the closest label. Show the exact output: {{out:x: 3 y: 4 label: 1 dist: 1.0\\nx: 2 y: 2 label: 0 dist: 1.41\\nx: 2 y: 4 label: 0 dist: 1.41\\nclosest label: 1}}.",
    "expected": "x: 3 y: 4 label: 1 dist: 1.0\nx: 2 y: 2 label: 0 dist: 1.41\nx: 2 y: 4 label: 0 dist: 1.41\nclosest label: 1",
    "hint": "Use dx = p[\"x\"] - held[\"x\"], dy = p[\"y\"] - held[\"y\"] and dist = (dx * dx + dy * dy) ** 0.5. Sort with ranked.sort(key=lambda r: r[\"dist\"]). Print the first three rows and ranked[0][\"label\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for p in points:)(?=[^]*dx = p\["x"\] - held\["x"\])(?=[^]*dy = p\["y"\] - held\["y"\])(?=[^]*dist = \(dx \* dx \+ dy \* dy\) \*\* 0\.5)(?=[^]*ranked\.sort\(key=lambda r: r\["dist"\]\))(?=[^]*for r in ranked\[:3\]:)(?=[^]*print\("closest label:", ranked\[0\]\["label"\]\))/,
      "message": "Compute distances in a loop, sort by distance and print the three closest rows and closest label.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "closest three vote",
    "ref": {
      "title": "three-neighbour vote",
      "text": "The closest 3 rows vote on the answer. Take nearest = ranked[:3], list their labels, count each label in a dict and pick the label with the most votes.",
      "code": "labels = [1, 0, 0]\ncounts = {}\nfor lab in labels:\n    counts[lab] = counts.get(lab, 0) + 1\nprint(counts, max(sorted(counts), key=lambda lab: counts[lab]))",
      "line": "The closest 3 rows vote on the answer"
    },
    "lesson": {
      "lead": "The prediction comes from the three closest points. Each of the three labels is one vote. Count votes in a plain dict and choose the label with the largest count. Using max(sorted(counts), key=lambda lab: counts[lab]) gives a fixed answer if two labels tie.",
      "steps": [
        "Rank the points by distance to the held row.",
        "Take nearest = ranked[:3] and collect their labels.",
        "Count votes in a dict, choose the label with the most votes and print labels, votes and prediction."
      ],
      "code": "points = [\n    {\"x\": 1, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 4, \"label\": 0},\n    {\"x\": 3, \"y\": 4, \"label\": 1},\n    {\"x\": 5, \"y\": 4, \"label\": 1},\n    {\"x\": 6, \"y\": 1, \"label\": 1},\n    {\"x\": 6, \"y\": 6, \"label\": 1}\n]\nheld = {\"x\": 3, \"y\": 3, \"label\": 0}\nranked = []\nfor my_chart in points:\n    dx = my_chart[\"x\"] - held[\"x\"]\n    dy = my_chart[\"y\"] - held[\"y\"]\n    dist = (dx * dx + dy * dy) ** 0.5\n    ranked.append({\"x\": my_chart[\"x\"], \"y\": my_chart[\"y\"], \"label\": my_chart[\"label\"], \"dist\": dist})\nranked.sort(key=lambda main_briefing: main_briefing[\"dist\"])\nnearest = ranked[:3]\nlabels = [main_briefing[\"label\"] for main_briefing in nearest]\ncounts = {}\nfor lab in labels:\n    counts[lab] = counts.get(lab, 0) + 1\npred = max(sorted(counts), key=lambda lab: counts[lab])\nprint(\"labels:\", labels)\nprint(\"votes:\", {main_digest: counts[main_digest] for main_digest in sorted(counts)})\nprint(\"prediction:\", pred)",
      "tip": "The three closest labels are 1, 0 and 0, so 0 gets two votes and 1 gets one vote. The prediction is 0. The held-out row's true label is 0 too, so this 3-neighbour prediction is correct.",
      "output": "labels: [1, 0, 0]\nvotes: {0: 2, 1: 1}\nprediction: 0\n"
    },
    "task": "Using the five points and held row from lesson twenty-one, build and sort {{v:ranked}}. Take the three nearest rows, collect their labels, count the votes and pick the prediction with the sorted tie rule. Print the three labels, sorted vote counts and prediction. Show the exact output: {{out:labels: [1, 0, 0]\\nvotes: {0: 2, 1: 1}\\nprediction: 0}}.",
    "expected": "labels: [1, 0, 0]\nvotes: {0: 2, 1: 1}\nprediction: 0",
    "hint": "Take labels = [r[\"label\"] for r in ranked[:3]]. Count them in counts, then choose max(sorted(counts), key=lambda lab: counts[lab]).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*nearest = ranked\[:3\])(?=[^]*labels = \[r\["label"\] for r in nearest\])(?=[^]*counts\[lab\] = counts\.get\(lab, 0\) \+ 1)(?=[^]*pred = max\(sorted\(counts\), key=lambda lab: counts\[lab\]\))(?=[^]*print\("labels:", labels\))(?=[^]*print\("votes:", \{k: counts\[k\] for k in sorted\(counts\)\}\))(?=[^]*print\("prediction:", pred\))/,
      "message": "Take the closest three rows, count their label votes and print the labels, votes and winning prediction.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "predict both ways",
    "ref": {
      "title": "one query two ways",
      "text": "One held-out row can be predicted two ways: by the single closest point (k = 1) and by the closest three points voting (k = 3). Compare both with the true label.",
      "code": "pred1 = 1\npred3 = 0\ntrue = 0\nprint(pred1 == true, pred3 == true)",
      "line": "One held-out row can be predicted two ways: by the single closest point (k = 1) and by the…"
    },
    "lesson": {
      "lead": "The final check predicts the held-out row by one neighbour and by three neighbours. The k = 1 answer is simply the label of ranked[0]. The k = 3 answer is the vote from the closest 3. Compare both with held[\"label\"] and print each correctness result.",
      "steps": [
        "Build ranked, sort it, and take the closest 3 labels.",
        "Compute pred1 = ranked[0][\"label\"] and pred3 from the closest 3 vote.",
        "Print the true label, both predictions and whether each is correct."
      ],
      "code": "points = [\n    {\"x\": 1, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 2, \"y\": 4, \"label\": 0},\n    {\"x\": 3, \"y\": 4, \"label\": 1},\n    {\"x\": 5, \"y\": 4, \"label\": 1},\n    {\"x\": 6, \"y\": 1, \"label\": 1},\n    {\"x\": 6, \"y\": 6, \"label\": 1}\n]\nheld = {\"x\": 3, \"y\": 3, \"label\": 0}\nranked = []\nfor main_review in points:\n    dx = main_review[\"x\"] - held[\"x\"]\n    dy = main_review[\"y\"] - held[\"y\"]\n    dist = (dx * dx + dy * dy) ** 0.5\n    ranked.append({\"x\": main_review[\"x\"], \"y\": main_review[\"y\"], \"label\": main_review[\"label\"], \"dist\": dist})\nranked.sort(key=lambda main_statement: main_statement[\"dist\"])\nnearest = ranked[:3]\nlabels = [main_statement[\"label\"] for main_statement in nearest]\nmain_invoice = {}\nfor lab in labels:\n    main_invoice[lab] = main_invoice.get(lab, 0) + 1\npred3 = max(sorted(main_invoice), key=lambda lab: main_invoice[lab])\npred1 = ranked[0][\"label\"]\nprint(\"true label:\", held[\"label\"])\nprint(\"predict k=1:\", pred1)\nprint(\"predict k=3:\", pred3)\nprint(\"k=1 correct:\", pred1 == held[\"label\"])\nprint(\"k=3 correct:\", pred3 == held[\"label\"])",
      "tip": "The closest single point has label 1, so k = 1 says 1 and misses the true label 0. The closest three labels are 1, 0 and 0, so k = 3 says 0 and is correct. The vote smooths one close point that points the other way.",
      "output": "true label: 0\npredict k=1: 1\npredict k=3: 0\nk=1 correct: False\nk=3 correct: True\n"
    },
    "task": "Using the five points and held row from lesson twenty-one, compute {{v:pred1}} from the closest row and {{v:pred3}} from a vote by the closest three. Print the true label, both predictions and whether each is correct. Show the exact output: {{out:true label: 0\\npredict k=1: 1\\npredict k=3: 0\\nk=1 correct: false\\nk=3 correct: true}}.",
    "expected": "true label: 0\npredict k=1: 1\npredict k=3: 0\nk=1 correct: false\nk=3 correct: true",
    "hint": "Set pred1 = ranked[0][\"label\"]. For pred3 count votes from ranked[:3] labels and use max(sorted(counts), key=lambda lab: counts[lab]). Compare both with held[\"label\"].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*nearest = ranked\[:3\])(?=[^]*pred3 = max\(sorted\(counts\), key=lambda lab: counts\[lab\]\))(?=[^]*pred1 = ranked\[0\]\["label"\])(?=[^]*print\("true label:", held\["label"\]\))(?=[^]*print\("predict k=1:", pred1\))(?=[^]*print\("predict k=3:", pred3\))(?=[^]*print\("k=1 correct:", pred1 == held\["label"\]\))(?=[^]*print\("k=3 correct:", pred3 == held\["label"\]\))/,
      "message": "Predict the held-out row with k = 1 and k = 3, then print both answers and correctness against the true label.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "neighbour vote challenge",
    "intro": "No new words. Pick your own labelled points and one held row, then compare k of 1 and k of 3.",
    "task": "Pick your own seven points as dicts with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}} and one held-out row {{v:held}} with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}}. Build {{v:ranked}} by computing distance from a loop and sort it by distance. Take the closest three, count their labels and compute {{v:pred1}} and {{v:pred3}}. Print the closest three labels, votes, both predictions, true label, whether each prediction is correct, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bpoints\s*=\s*\[)(?=[\s\S]*\bheld\s*=\s*\{)(?=[\s\S]*for\s+p\s+in\s+points\s*:)(?=[\s\S]*dx\s*=\s*p\[\s*["']x["']\s*\]\s*-\s*held)(?=[\s\S]*dy\s*=\s*p\[\s*["']y["']\s*\]\s*-\s*held)(?=[\s\S]*ranked\.sort\s*\(\s*key\s*=)(?=[\s\S]*ranked\s*\[\s*:\s*3\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Loop over your points to compute distances, sort ranked by distance, take the closest three and print both predictions."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "grid and score goal",
    "ref": {
      "title": "fixed grid rows",
      "text": "This project picks the best pair from a small grid of two settings. Each row has two inputs x and y and a label.",
      "code": "a_values = [2, 3]\nb_values = [2, 3]\npairs = [(a, b) for a in a_values for b in b_values]\nprint(pairs)",
      "line": "This project picks the best pair from a small grid of two settings"
    },
    "lesson": {
      "lead": "The job is to pick the best pair from a small grid of two settings and print a short report with the setting and its score. The fixed rows carry x, y and a label. Settings a and b each have two candidates, so the grid has four pairs, and every pair is scored on the same rows.",
      "steps": [
        "Store the 9 hard-coded rows with x, y and label.",
        "List a_values = [2, 3] and b_values = [2, 3].",
        "Build all pairs with a nested comprehension and print the row count, pairs and count of settings tried."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 3, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 3, \"label\": 0},\n    {\"x\": 3, \"y\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 2, \"label\": 1},\n    {\"x\": 3, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 4, \"label\": 0}\n]\na_values = [2, 3]\nb_values = [2, 3]\npairs = [(a, b) for a in a_values for b in b_values]\nprint(\"rows:\", len(rows))\nprint(\"pairs:\", pairs)\nprint(\"settings tried:\", len(pairs))",
      "tip": "The grid has four pairs: (2, 2), (2, 3), (3, 2) and (3, 3). Every pair will be judged on all 9 rows, so the score comparison is fair. Keep the row list fixed for every pair.",
      "output": "rows: 9\npairs: [(2, 2), (2, 3), (3, 2), (3, 3)]\nsettings tried: 4\n"
    },
    "task": "Store six fixed rows as dicts with {{v:x}}, {{v:y}} and {{v:label}}: ({{n:1}}, {{n:1}}) label {{n:0}}; ({{n:2}}, {{n:1}}) label {{n:0}}; ({{n:1}}, {{n:2}}) label {{n:0}}; ({{n:2}}, {{n:2}}) label {{n:1}}; ({{n:3}}, {{n:2}}) label {{n:1}}; ({{n:3}}, {{n:3}}) label {{n:0}}. Set {{v:a_values}} = [{{n:1}}, {{n:2}}] and {{v:b_values}} = [{{n:1}}, {{n:2}}]. Build {{v:pairs}} with a nested comprehension and print the row count, pairs and settings count. Show the exact output: {{out:rows: 6\\npairs: [(1, 1), (1, 2), (2, 1), (2, 2)]\\nsettings tried: 4}}.",
    "expected": "rows: 6\npairs: [(1, 1), (1, 2), (2, 1), (2, 2)]\nsettings tried: 4",
    "hint": "Build pairs = [(a, b) for a in a_values for b in b_values]. Print len(rows), pairs and len(pairs).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*a_values = \[1, 2\])(?=[^]*b_values = \[1, 2\])(?=[^]*pairs = \[\(a, b\) for a in a_values for b in b_values\])(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("pairs:", pairs\))(?=[^]*print\("settings tried:", len\(pairs\)\))/,
      "message": "Store the six rows and the two setting lists, build the four pairs and print the grid.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "score one pair",
    "ref": {
      "title": "score a setting",
      "text": "A setting pair (a, b) predicts label 1 when x is at least a and y is at least b. Otherwise it predicts 0.",
      "code": "def predict(row, a, b):\n    if row[\"x\"] >= a and row[\"y\"] >= b:\n        return 1\n    return 0\nprint(predict({\"x\": 3, \"y\": 2, \"label\": 1}, 3, 2))",
      "line": "A setting pair (a, b) predicts label 1 when x is at least a and y is at least b"
    },
    "lesson": {
      "lead": "The rule for one pair is simple. predict(row, a, b) returns 1 only when both inputs pass their cutoffs. score(rows, a, b) loops over all rows, counts correct predictions, and returns correct / len(rows) rounded to two places.",
      "steps": [
        "Write predict(row, a, b) with the two >= checks.",
        "Write score(rows, a, b) to count matches with the true label.",
        "Print one prediction and the scores for a=3 b=2 and a=2 b=3."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 3, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 3, \"label\": 0},\n    {\"x\": 3, \"y\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 2, \"label\": 1},\n    {\"x\": 3, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 4, \"label\": 0}\n]\ndef predict(row, a, b):\n    if row[\"x\"] >= a and row[\"y\"] >= b:\n        return 1\n    return 0\ndef score(rows, a, b):\n    correct = 0\n    for main_ledger in rows:\n        if predict(main_ledger, a, b) == main_ledger[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nprint(\"first prediction:\", predict(rows[0], 3, 2))\nprint(\"score a=3 b=2:\", score(rows, 3, 2))\nprint(\"score a=2 b=3:\", score(rows, 2, 3))",
      "tip": "Pair (3, 2) predicts eight of the nine rows correctly, so its score is 0.89. Pair (2, 3) gets only five right, so its score is 0.56. The same rows and the same score rule are used for both pairs.",
      "output": "first prediction: 0\nscore a=3 b=2: 0.89\nscore a=2 b=3: 0.56\n"
    },
    "task": "Use the six rows from lesson twenty-six. Write {{fn:predict}} to return one when both inputs pass their cutoffs, and {{fn:score}} to return the rounded fraction correct. Print the first prediction and the scores for settings {{v:a}}={{n:2}} {{v:ledger}}={{n:2}} and {{v:a}}={{n:1}} {{v:ledger}}={{n:1}}. Show the exact output: {{out:first prediction: 0\\nscore a=2 b=2: 0.83\\nscore a=1 b=1: 0.33}}.",
    "expected": "first prediction: 0\nscore a=2 b=2: 0.83\nscore a=1 b=1: 0.33",
    "hint": "In predict, return 1 if row[\"x\"] >= a and row[\"y\"] >= ledger else 0. In score, count rows where predict matches r[\"label\"] and return round(correct / len(rows), 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict\(row, a, ledger\):)(?=[^]*if row\["x"\] >= a and row\["y"\] >= ledger:)(?=[^]*def score\(rows, a, ledger\):)(?=[^]*if predict\(r, a, ledger\) == r\["label"\]:)(?=[^]*return round\(correct \/ len\(rows\), 2\))(?=[^]*print\("first prediction:", predict\(rows\[0\], 2, 2\)\))(?=[^]*print\("score a=2 b=2:", score\(rows, 2, 2\)\))(?=[^]*print\("score a=1 b=1:", score\(rows, 1, 1\)\))/,
      "message": "Write predict and score helpers, then print one prediction and two setting scores on the six rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "score whole grid",
    "ref": {
      "title": "grid search best",
      "text": "Score every pair in the grid on the same rows. Store the scores in a dict keyed by the pair (a, b).",
      "code": "scores = {(2, 2): 0.67, (2, 3): 0.56, (3, 2): 0.89, (3, 3): 0.67}\nbest = max(sorted(scores), key=lambda main_ticket: scores[main_ticket])\nprint(best, scores[best])",
      "line": "Score every pair in the grid on the same rows"
    },
    "lesson": {
      "lead": "The grid search scores all four pairs and keeps the result in one dict. Sorting the pairs before max makes the tie break fixed. Print every pair and its score, then print the best pair and its score.",
      "steps": [
        "Write predict and score with the same rule.",
        "Loop over a_values and b_values and store scores[(a, b)] = score(rows, a, b).",
        "Print each pair and score sorted, then print best setting and best score."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 3, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 3, \"label\": 0},\n    {\"x\": 3, \"y\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 2, \"label\": 1},\n    {\"x\": 3, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 4, \"label\": 0}\n]\na_values = [2, 3]\nb_values = [2, 3]\ndef predict(main_register, a, b):\n    if main_register[\"x\"] >= a and main_register[\"y\"] >= b:\n        return 1\n    return 0\ndef score(rows, a, b):\n    correct = 0\n    for main_journal in rows:\n        if predict(main_journal, a, b) == main_journal[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nscores = {}\nfor a in a_values:\n    for b in b_values:\n        scores[(a, b)] = score(rows, a, b)\nfor pair in sorted(scores):\n    print(\"setting:\", pair, \"score:\", scores[pair])\nbest = max(sorted(scores), key=lambda main_docket: scores[main_docket])\nprint(\"best setting:\", best)\nprint(\"best score:\", scores[best])",
      "tip": "The four scores are 0.67 for (2, 2), 0.56 for (2, 3), 0.89 for (3, 2) and 0.67 for (3, 3). Pair (3, 2) has the highest score, so it wins without a tie break. Every pair was scored on all 9 rows.",
      "output": "setting: (2, 2) score: 0.67\nsetting: (2, 3) score: 0.56\nsetting: (3, 2) score: 0.89\nsetting: (3, 3) score: 0.67\nbest setting: (3, 2)\nbest score: 0.89\n"
    },
    "task": "Use the six rows and two setting lists from lesson twenty-six. Write {{fn:predict}} and {{fn:score}}. Fill {{v:scores}} for all four pairs with a nested loop. Print every sorted setting with its score, then the best setting and its score using a fixed tie order. Show the exact output: {{out:setting: (1, 1) score: 0.33\\nsetting: (1, 2) score: 0.67\\nsetting: (2, 1) score: 0.67\\nsetting: (2, 2) score: 0.83\\nbest setting: (2, 2)\\nbest score: 0.83}}.",
    "expected": "setting: (1, 1) score: 0.33\nsetting: (1, 2) score: 0.67\nsetting: (2, 1) score: 0.67\nsetting: (2, 2) score: 0.83\nbest setting: (2, 2)\nbest score: 0.83",
    "hint": "Set scores[(a, b)] = score(rows, a, b). Loop over sorted(scores) to print each setting and score. Choose best = max(sorted(scores), key=lambda p: scores[p]).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scores = \{\})(?=[^]*for a in a_values:)(?=[^]*for b in b_values:)(?=[^]*scores\[\(a, b\)\] = score\(rows, a, b\))(?=[^]*for pair in sorted\(scores\):)(?=[^]*print\("setting:", pair, "score:", scores\[pair\]\))(?=[^]*best = max\(sorted\(scores\), key=lambda p: scores\[p\]\))(?=[^]*print\("best setting:", best\))(?=[^]*print\("best score:", scores\[best\]\))/,
      "message": "Score all four setting pairs on the six rows, print each pair and choose the best pair with its score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "pick and report",
    "ref": {
      "title": "setting report",
      "text": "The final report is short: row count, settings tried, the best pair and its score.",
      "code": "scores = {(2, 2): 0.67, (2, 3): 0.56, (3, 2): 0.89, (3, 3): 0.67}\nbest = max(sorted(scores), key=lambda p: scores[p])\nprint(\"best setting: a=\" + str(best[0]) + \" b=\" + str(best[1]))\nprint(\"best score:\", scores[best])",
      "line": "The final report is short: row count, settings tried, the best pair and its score"
    },
    "lesson": {
      "lead": "The report closes the project. It prints the number of rows, the number of pairs tried, the best setting with a and b labelled, and the best score. The same fixed rows and score rule produce the same report every time.",
      "steps": [
        "Score every pair in the grid on the same rows.",
        "Choose best = max(sorted(scores), key=lambda p: scores[p]).",
        "Print rows, settings tried, best setting with a and b, and best score."
      ],
      "code": "rows = [\n    {\"x\": 1, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 2, \"label\": 0},\n    {\"x\": 3, \"y\": 1, \"label\": 0},\n    {\"x\": 2, \"y\": 3, \"label\": 0},\n    {\"x\": 3, \"y\": 2, \"label\": 1},\n    {\"x\": 4, \"y\": 2, \"label\": 1},\n    {\"x\": 3, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 3, \"label\": 1},\n    {\"x\": 4, \"y\": 4, \"label\": 0}\n]\na_values = [2, 3]\nb_values = [2, 3]\ndef predict(row, a, b):\n    if row[\"x\"] >= a and row[\"y\"] >= b:\n        return 1\n    return 0\ndef score(rows, a, b):\n    correct = 0\n    for main_batch in rows:\n        if predict(main_batch, a, b) == main_batch[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nscores = {}\nfor a in a_values:\n    for b in b_values:\n        scores[(a, b)] = score(rows, a, b)\nbest = max(sorted(scores), key=lambda p: scores[p])\nprint(\"rows:\", len(rows))\nprint(\"settings tried:\", len(scores))\nprint(\"best setting: a=\" + str(best[0]) + \" b=\" + str(best[1]))\nprint(\"best score:\", scores[best])",
      "tip": "The report says the best setting is a=3 b=2 with score 0.89 out of 9 rows and 4 settings tried. The pair is chosen on the same rows for every candidate, and the printed a and b values show exactly which setting won.",
      "output": "rows: 9\nsettings tried: 4\nbest setting: a=3 b=2\nbest score: 0.89\n"
    },
    "task": "Use the six rows and two setting lists from lesson twenty-six. Score every pair and pick the best pair with a fixed tie order. Print the row count, number of settings tried, best setting with a and b labelled, and best score. Show the exact output: {{out:rows: 6\\nsettings tried: 4\\nbest setting: a=2 b=2\\nbest score: 0.83}}.",
    "expected": "rows: 6\nsettings tried: 4\nbest setting: a=2 b=2\nbest score: 0.83",
    "hint": "Reuse the scores dict and best line. Print \"best setting: a=\" + str(best[0]) + \" b=\" + str(best[1]) and scores[best].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scores\[\(a, b\)\] = score\(rows, a, b\))(?=[^]*best = max\(sorted\(scores\), key=lambda p: scores\[p\]\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("settings tried:", len\(scores\)\))(?=[^]*print\("best setting: a=" \+ str\(best\[0\]\) \+ " b=" \+ str\(best\[1\]\)\))(?=[^]*print\("best score:", scores\[best\]\))/,
      "message": "Run the grid search on the six rows and print the short report with the best setting and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and the allowed Python imports. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "exit ticket: setting report",
    "intro": "One last setting report. Pick your own rows and threshold lists, score every pair and pick the best.",
    "steps": [
      "Store the 10 fixed rows with x, y and label.",
      "Write predict(row, a, b) and score(rows, a, b).",
      "Try every pair from a_values = [2, 3] and b_values = [2, 3] on the same rows and store scores[(a, b)].",
      "Pick best = max(sorted(scores), key=lambda p: scores[p]) and print rows, settings tried, best setting with a and b, and the best score. Then print the closing sentence."
    ],
    "task": "Pick your own ten rows as dicts with {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"label\"}} (0 or 1), and pick your own lists {{v:a_values}} and {{v:b_values}} of threshold values. Write {{fn:predict}} for a rule that returns {{n:1}} when x is at least a and y is at least b, and {{fn:score}} for the rounded fraction correct. Fill {{v:scores}} for every pair, pick the best pair with a fixed tie order, and print row count, settings tried, best setting with a and b labelled, best score, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*a_values\s*=\s*\[)(?=[\s\S]*b_values\s*=\s*\[)(?=[\s\S]*def\s+predict\s*\(\s*row\s*,\s*a\s*,\s*b\s*\))(?=[\s\S]*row\[\s*["']x["']\s*\]\s*>=\s*a\s+and\s+row\[\s*["']y["']\s*\]\s*>=\s*b)(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*scores\s*\[\s*\(\s*a\s*,\s*b\s*\)\s*\]\s*=\s*score\s*\()(?=[\s\S]*max\s*\(\s*sorted\s*\(\s*scores\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Predict with x >= a and y >= b, score every pair in your grid, pick the best pair with sorted tie order and print the report."
    },
    "open": true
  }
];
