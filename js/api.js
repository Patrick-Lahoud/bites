// APIs and JSON: request parts, JSON text, nested answers, caching, tables, errors and the four steps.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the APIs and JSON reference tab.

export const API_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "what an API is",
    "ref": {
      "title": "what is an API?",
      "text": "An API is a way for one program to ask another program for data. You send a request to a web address.",
      "code": "url = \"https://api.example.com/price?item=quince\"\nprint(\"ask:\", url)\nprint(\"answer: text in JSON form\")",
      "line": "An API is a way for one program to ask another program for data"
    },
    "lesson": {
      "lead": "An API is a web address that answers a question with text. Your program asks; the server answers. You do not need to know how the server is built. You only need to know how to ask and how to read the answer.",
      "steps": [
        "Think of the web address as the question.",
        "The server sends back one response as text.",
        "The response often uses a text format called JSON."
      ],
      "code": "api_url = \"https://api.example.com/price?item=quince\"\nanswer = '{\"item\": \"quince\", \"price\": 1.2, \"currency\": \"USD\"}'\nprint(\"request:\", api_url)\nprint(\"response type: text\")\nprint(\"response:\", answer)",
      "tip": "This lesson uses a sample response stored in a string, not a real network call. The app works the same with no internet.",
      "output": "request: https://api.example.com/price?item=quince\nresponse type: text\nresponse: {\"item\": \"quince\", \"price\": 1.2, \"currency\": \"USD\"}"
    },
    "task": "Set {{v:url}} to {{s:\"https://api.example.com/weather?city=Lima\"}} and {{v:answer}} to {{s:'{\"city\": \"Lima\", \"temp_c\": 19.5}'}}. Print {{s:\"ask:\"}} and {{v:url}}, then {{s:\"got:\"}} and {{v:answer}}. Output: {{out:ask: https://api.example.com/weather?city=lima\\ngot: {\"city\": \"lima\", \"temp_c\": 19.5} }}",
    "expected": "ask: https://api.example.com/weather?city=lima\ngot: {\"city\": \"lima\", \"temp_c\": 19.5}",
    "hint": "Keep the request address and the answer as text, then print two labelled lines.",
    "require": {
      "re": /(?=[\s\S]*\burl\s*=\s*["']https:\/\/api\.example\.com\/weather\?city=Lima["'])(?=[\s\S]*\banswer\s*=\s*["']\{)(?=[\s\S]*print\s*\()/,
      "message": "Set url and answer as strings, then print both labelled lines."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a price answer in JSON",
    "ref": {
      "title": "a price response",
      "text": "Look at a small JSON answer for a price. Braces hold an object. Inside are keys and values separated by colons; pairs are separated by commas. Strings use double quotes; numbers do not.",
      "code": "answer = '{\"item\": \"apricot\", \"price\": 1.2, \"currency\": \"USD\"}'\nprint(answer)",
      "line": "Look at a small JSON answer for a price"
    },
    "lesson": {
      "lead": "Look at a small JSON answer for a price. Braces hold an object. Inside are keys and values separated by colons; pairs are separated by commas. Strings use double quotes; numbers do not.",
      "steps": [
        "Print the raw JSON text exactly as the API returned it.",
        "Point out the three keys: item, price and currency.",
        "Notice that price is a number, without quotes."
      ],
      "code": "answer = '{\"item\": \"apricot\", \"price\": 1.2, \"currency\": \"USD\"}'\nprint(\"raw answer:\", answer)\nprint(\"starts and ends with braces:\", answer[0] + answer[-1])\nprint(\"has price key:\", '\"price\"' in answer)",
      "tip": "JSON text is just characters in a string until you parse it. Lesson 7 shows json.loads.",
      "output": "raw answer: {\"item\": \"apricot\", \"price\": 1.2, \"currency\": \"USD\"}\nstarts and ends with braces: {}\nhas price key: True"
    },
    "task": "Set {{v:parcel}} to {{s:'{\"item\": \"bread\", \"price\": 3.5}'}}. Print the first and last characters of {{v:parcel}} joined together, then print whether {{s:\"price\"}} appears in {{v:parcel}}. Output: {{out:{}\\ntrue}}",
    "expected": "{}\ntrue",
    "hint": "Join parcel[0] and parcel[-1], then test \"price\" in parcel.",
    "require": {
      "re": /(?=[\s\S]*\bparcel\s*=\s*["']\{)(?=[\s\S]*parcel\s*\[\s*0\s*\])(?=[\s\S]*"price"\s+in\s+parcel)/,
      "message": "Set parcel to the JSON text, join its first and last characters, and test for the price key."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a weather answer in JSON",
    "ref": {
      "title": "a weather response",
      "text": "A weather response can nest values: the city object has a name and country; main holds the temperature. JSON allows this nesting because an object can hold another object.",
      "code": "answer = '''{\n  \"city\": {\"name\": \"Lima\", \"country\": \"PE\"},\n  \"main\": {\"temp_c\": 19.5, \"humidity\": 78},\n  \"weather\": [{\"description\": \"clouds\"}]\n}'''\nprint(answer)",
      "line": "A weather response can nest values: the city object has a name and country; main holds the…"
    },
    "lesson": {
      "lead": "Here is a small weather answer. It has an object for the place, an object for the main numbers, and a list with one weather report. Today you only look at the raw text.",
      "steps": [
        "Print the raw weather JSON.",
        "Notice the inner braces for city and main.",
        "Notice the square brackets around weather."
      ],
      "code": "answer = '''{\n  \"city\": {\"name\": \"Lima\", \"country\": \"PE\"},\n  \"main\": {\"temp_c\": 19.5, \"humidity\": 78},\n  \"weather\": [{\"description\": \"clouds\"}]\n}'''\nprint(answer)\nprint(\"lines:\", len(answer.splitlines()))",
      "tip": "The weather answer has objects inside an object and a list. You will walk down these levels in lessons 9 and 10.",
      "output": "{\n  \"city\": {\"name\": \"Lima\", \"country\": \"PE\"},\n  \"main\": {\"temp_c\": 19.5, \"humidity\": 78},\n  \"weather\": [{\"description\": \"clouds\"}]\n}\nlines: 5"
    },
    "task": "Set {{v:packet}} to {{s:'{\"city\": {\"name\": \"Quito\", \"country\": \"EC\"}, \"rain\": true}'}}. Print {{s:\"has city:\"}} and whether {{s:\"city\"}} is in {{v:packet}}, then print {{s:\"has snow:\"}} and whether {{s:\"snow\"}} is in {{v:packet}}. Output: {{out:has city: true\\nhas snow: false}}",
    "expected": "has city: true\nhas snow: false",
    "hint": "Keep the raw text as a string and use in to check for each word.",
    "require": {
      "re": /(?=[\s\S]*\bpacket\s*=\s*["']\{)(?=[\s\S]*"city"\s+in\s+packet)(?=[\s\S]*"snow"\s+in\s+packet)/,
      "message": "Set packet and test whether city and snow appear in the text."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "JSON looks like Python",
    "ref": {
      "title": "JSON and Python: what is the same",
      "text": "JSON uses curly braces for objects, square brackets for arrays, colons between keys and values, and commas between entries.",
      "code": "json_text = '{\"item\": \"nectarine\", \"price\": 1.2}'\npython_dict = {\"item\": \"nectarine\", \"price\": 1.2}\nprint(\"json text:\", json_text)\nprint(\"python dict:\", python_dict)",
      "line": "JSON uses curly braces for objects, square brackets for arrays, colons between keys and…"
    },
    "lesson": {
      "lead": "JSON and Python share the same basic shapes. Curly braces hold key-value pairs. Square brackets hold ordered items. Both use commas to separate entries. Compare the text with a Python dict.",
      "steps": [
        "Print a short JSON string.",
        "Print an equal Python dict.",
        "Notice the braces, colons and commas in both."
      ],
      "code": "json_text = '{\"item\": \"nectarine\", \"price\": 1.2}'\npython_dict = {\"item\": \"nectarine\", \"price\": 1.2}\nprint(\"json text:\", json_text)\nprint(\"python dict:\", python_dict)\nprint(\"same price type:\", type(python_dict[\"price\"]).__name__)",
      "tip": "The shapes look alike, but JSON is plain text with strict rules. Lesson 5 shows where Python and JSON differ.",
      "output": "json text: {\"item\": \"nectarine\", \"price\": 1.2}\npython dict: {'item': 'nectarine', 'price': 1.2}\nsame price type: float"
    },
    "task": "Set {{v:payload}} to {{s:'{\"town\": \"Bristol\", \"rain\": 4}'}} and make a Python dict {{v:envelope}} with {{s:\"town\"}} set to {{s:\"Bristol\"}} and {{s:\"rain\"}} set to {{n:4}}. Print {{s:\"raw:\"}} and {{v:payload}}, then {{s:\"keys:\"}} and {{fn:list}} of the keys of {{v:envelope}}. Output: {{out:raw: {\"town\": \"Bristol\", \"rain\": 4}\\nkeys: ['town', 'rain']}}",
    "expected": "raw: {\"town\": \"Bristol\", \"rain\": 4}\nkeys: ['town', 'rain']",
    "hint": "Print the JSON string, then print list of the dict keys.",
    "require": {
      "re": /(?=[\s\S]*\bpayload\s*=\s*["']\{)(?=[\s\S]*\benvelope\s*=\s*\{)(?=[\s\S]*list\s*\(\s*envelope\.keys\s*\(\s*\)\s*\))/,
      "message": "Make the JSON string and the matching dict, then print both and the keys."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "JSON is not Python",
    "ref": {
      "title": "JSON and Python: what is different",
      "text": "JSON is strict text, not Python code. Keys and strings must use double quotes.",
      "code": "print(\"python:\", True, False, None)\njson_text = '{\"ok\": true, \"note\": null}'\nprint(\"json:\", json_text)",
      "line": "JSON is strict text, not Python code"
    },
    "lesson": {
      "lead": "JSON looks like Python, but some words and rules differ. JSON uses lowercase true, false and null. It always uses double quotes for keys and strings. It does not allow comments or a comma after the last item.",
      "steps": [
        "Compare Python's True, False and None with JSON's true, false and null.",
        "Check the quotes and commas in a valid JSON line.",
        "Print a line showing each difference."
      ],
      "code": "python_values = [True, False, None]\njson_text = '{\"ok\": true, \"note\": null, \"items\": [\"a\", \"b\"]}'\nprint(\"python:\", python_values)\nprint(\"json:\", json_text)\nprint(\"json has true/null:\", \"true\" in json_text, \"null\" in json_text)\nprint(\"no comment or trailing comma:\", \"#\" not in json_text, not json_text.endswith(\",}\"))",
      "tip": "Python accepts shortcuts that JSON does not. When you write JSON text, use double quotes, true/false/null, and no trailing comma.",
      "output": "python: [True, False, None]\njson: {\"ok\": true, \"note\": null, \"items\": [\"a\", \"b\"]}\njson has true/null: True True\nno comment or trailing comma: True True"
    },
    "task": "Set {{v:message}} to {{s:'{\"ok\": true, \"note\": null, \"items\": [\"a\", \"b\"]}'}}. Print {{s:\"python none:\"}} and the Python value {{v:None}}, then print {{s:\"lower true:\"}} and whether {{s:\"true\"}} is in {{v:message}}, and {{s:\"upper true:\"}} and whether {{s:\"True\"}} is in {{v:message}}. Output: {{out:python none: none\\nlower true: true\\nupper true: false}}",
    "expected": "python none: none\nlower true: true\nupper true: false",
    "hint": "Print None, then test the lowercase and uppercase spellings in message.",
    "require": {
      "re": /(?=[\s\S]*\bmessage\s*=\s*["']\{)(?=[\s\S]*None)(?=[\s\S]*"true"\s+in\s+message)(?=[\s\S]*"True"\s+in\s+message)/,
      "message": "Print Python None and test both spellings of true in the JSON text."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "loan answer text check",
    "intro": "No new words. Check your own reply text for JSON braces and false spellings.",
    "task": "Set {{v:request}} = {{s:\"https://api.example.com/books?limit=5\"}} and {{v:reply}} = {{s:'{\"ok\": true, \"more\": false, \"count\": 5}'}}. Print {{s:\"request:\"}} and the request, then {{s:\"reply:\"}} and the reply. Print {{s:\"json braces:\"}} with whether the reply starts with {{s:\"{\"}}, {{s:\"lowercase false:\"}} with whether {{s:\"false\"}} is in the reply, and {{s:\"python False:\"}} with whether {{s:\"False\"}} is in the reply: {{out:request: https://api.example.com/books?limit=5\\nreply: {\"ok\": true, \"more\": false, \"count\": 5}\\njson braces: True\\nlowercase false: True\\npython False: False}}",
    "expected": "request: https://api.example.com/books?limit=5\nreply: {\"ok\": true, \"more\": false, \"count\": 5}\njson braces: true\nlowercase false: true\npython false: false",
    "require": {
      "re": /(?=[\s\S]*\brequest\s*=\s*["'])(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*\.startswith\s*\(\s*["']\{["']\s*\))(?=[\s\S]*["']false["']\s+in\s+reply)(?=[\s\S]*["']False["']\s+in\s+reply)(?=[\s\S]*print\s*\()/,
      "message": "Check startswith for the brace, then check both false spellings in the reply text."
    },
    "hint": "Set request and reply, check reply.startswith(\"{\"), then check \"false\" in reply and \"False\" in reply, and print all four parts."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "json.loads",
    "ref": {
      "title": "json.loads turns JSON text into Python data",
      "text": "loads turns JSON text into Python data. Pass a string of JSON; it returns a Python dict or list.",
      "code": "import json\nmain_beacon = '{\"item\": \"peach\", \"price\": 1.2}'\ndata = json.loads(main_beacon)\nprint(data)\nprint(type(data).__name__)",
      "line": "Loads turns JSON text into Python data"
    },
    "lesson": {
      "lead": "JSON arrives as text. Python cannot read keys from a string the way it reads a dict. json.loads parses the text and gives you a Python dict or list.",
      "steps": [
        "Import json.",
        "Pass the JSON string to json.loads.",
        "Print the result and its type."
      ],
      "code": "import json\nmain_message = '{\"item\": \"peach\", \"price\": 1.2, \"currency\": \"USD\"}'\ndata = json.loads(main_message)\nprint(\"dict:\", data)\nprint(\"type:\", type(data).__name__)",
      "tip": "json.loads reads text. It does not fetch anything from the internet.",
      "output": "dict: {'item': 'peach', 'price': 1.2, 'currency': 'USD'}\ntype: dict"
    },
    "task": "Set {{v:dispatch}} to {{s:'{\"town\": \"Norwich\", \"rain\": 4}'}}. Import {{v:json}} and parse {{v:dispatch}} into {{v:beacon}} with {{fn:json.loads}}. Print {{s:\"town:\"}} and the {{s:\"town\"}} value from {{v:beacon}}, then {{s:\"type:\"}} and the type name of {{v:beacon}}. Output: {{out:town: Norwich\\ntype: dict}}",
    "expected": "town: Norwich\ntype: dict",
    "hint": "Import json, call json.loads on dispatch, then print beacon[\"town\"] and type(beacon).__name__.",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\bbeacon\s*=)/,
      "message": "Import json and parse dispatch with json.loads."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "read a value by its key",
    "ref": {
      "title": "read a value by its key",
      "text": "Once JSON is parsed into a dict, read values with square brackets and the key: data[\"price\"]. The key is a string.",
      "code": "data = json.loads('{\"item\": \"cherry\", \"price\": 1.2}')\nprint(data[\"item\"])\nprint(data[\"price\"])",
      "line": "Once JSON is parsed into a dict, read values with square brackets and the key: data[\"price\"]"
    },
    "lesson": {
      "lead": "After json.loads you have a normal Python dict. Read a value by its key in square brackets. The key keeps its spelling and case.",
      "steps": [
        "Parse the price JSON.",
        "Read the item key and the price key.",
        "Print both values and check the type of price."
      ],
      "code": "import json\nmain_pulse = '{\"item\": \"cherry\", \"price\": 1.2, \"currency\": \"USD\"}'\ndata = json.loads(main_pulse)\nprint(\"item:\", data[\"item\"])\nprint(\"price:\", data[\"price\"])\nprint(\"currency:\", data[\"currency\"])\nprint(\"price type:\", type(data[\"price\"]).__name__)",
      "tip": "Use the key name exactly as it appears in the JSON, inside double quotes.",
      "output": "item: cherry\nprice: 1.2\ncurrency: USD\nprice type: float"
    },
    "task": "Set {{v:signal}} to {{s:'{\"town\": \"Exeter\", \"rain\": 4, \"wind\": 12}'}}. Parse it into {{v:pulse}} with {{fn:json.loads}}. Print {{s:\"rain:\"}} and the {{s:\"rain\"}} value, then {{s:\"wind:\"}} and the {{s:\"wind\"}} value. Output: {{out:rain: 4\\nwind: 12}}",
    "expected": "rain: 4\nwind: 12",
    "hint": "Parse signal, then read each value by its key in square brackets.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*pulse\s*\[\s*"rain"\s*\])(?=[\s\S]*pulse\s*\[\s*"wind"\s*\])/,
      "message": "Parse the JSON and read the rain and wind keys from the dict."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a dict inside a dict",
    "ref": {
      "title": "a dict inside a dict",
      "text": "A nested dict is a dict stored as a value under another key. Walk down one key at a time: data[\"main\"] gets the inner dict, then data[\"main\"][\"temp_c\"] gets the temperature.",
      "code": "data = json.loads('{\"main\": {\"temp_c\": 19.5}}')\ninner = data[\"main\"]\nprint(inner[\"temp_c\"])",
      "line": "A nested dict is a dict stored as a value under another key"
    },
    "lesson": {
      "lead": "Weather answers often put numbers inside a smaller object. First get the inner dict by its key, then read the key inside it. Two bracket steps walk down two levels.",
      "steps": [
        "Parse the weather sample.",
        "Set main = data[\"main\"].",
        "Read main[\"temp_c\"] and print it."
      ],
      "code": "import json\nmain_ping = '{\"city\": {\"name\": \"Lima\", \"country\": \"PE\"}, \"main\": {\"temp_c\": 19.5, \"humidity\": 78}}'\ndata = json.loads(main_ping)\nmain = data[\"main\"]\nprint(\"city:\", data[\"city\"][\"name\"])\nprint(\"temp_c:\", main[\"temp_c\"])\nprint(\"humidity:\", main[\"humidity\"])",
      "tip": "data[\"main\"] returns a dict. A second [\"temp_c\"] on that dict returns the number.",
      "output": "city: Lima\ntemp_c: 19.5\nhumidity: 78"
    },
    "task": "Set {{v:ping}} to {{s:'{\"town\": {\"name\": \"Durham\", \"region\": \"Yorkshire\"}, \"main\": {\"temp_c\": 9.5, \"rain\": 4} }'}}. Parse it into {{v:reply}} with {{fn:json.loads}}. Print {{s:\"town:\"}} and the {{s:\"name\"}} inside the {{s:\"town\"}} dict, {{s:\"region:\"}} and its {{s:\"region\"}}, then {{s:\"rain:\"}} and the {{s:\"rain\"}} inside the {{s:\"main\"}} dict. Output: {{out:town: Durham\\nregion: yorkshire\\nrain: 4}}",
    "expected": "town: Durham\nregion: yorkshire\nrain: 4",
    "hint": "Walk down one key at a time, for example reply[\"town\"][\"name\"].",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*reply\s*\[\s*"town"\s*\]\s*\[\s*"name"\s*\])(?=[\s\S]*reply\s*\[\s*"main"\s*\]\s*\[\s*"rain"\s*\])/,
      "message": "Parse the JSON and walk down two levels to read the nested values."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a list of dicts",
    "ref": {
      "title": "a list of dicts",
      "text": "When a key holds a list of dicts, pick the item you want by index first, then read its key: data[\"weather\"][0][\"description\"]. Index 0 is the first item.",
      "code": "data = json.loads('{\"weather\": [{\"description\": \"clouds\"}, {\"description\": \"rain\"}]}')\nfirst = data[\"weather\"][0]\nprint(first[\"description\"])",
      "line": "When a key holds a list of dicts, pick the item you want by index first, then read its key:…"
    },
    "lesson": {
      "lead": "Some answers hold a list of dicts, for example several weather reports. To reach one value, take the list by its key, pick one dict by index, then read the dict key.",
      "steps": [
        "Parse a weather answer with a list of reports.",
        "Take the list with data[\"weather\"].",
        "Read the first dict with [0], then its description key."
      ],
      "code": "import json\nmain_reply = '{\"city\": \"Lima\", \"weather\": [{\"description\": \"clouds\", \"icon\": \"03d\"}, {\"description\": \"rain\", \"icon\": \"10d\"}]}'\ndata = json.loads(main_reply)\nprint(\"first:\", data[\"weather\"][0][\"description\"])\nprint(\"second:\", data[\"weather\"][1][\"description\"])",
      "tip": "data[\"weather\"] is a list. Take one index first; only then can you read a key from that dict.",
      "output": "first: clouds\nsecond: rain"
    },
    "task": "Set {{v:receipt}} to {{s:'{\"town\": \"Chester\", \"days\": [{\"sky\": \"sun\"}, {\"sky\": \"rain\"}]}'}}. Parse it into {{v:ticket}} with {{fn:json.loads}}. Print {{s:\"first:\"}} and the {{s:\"sky\"}} of the first dict in the {{s:\"days\"}} list, then {{s:\"second:\"}} and the {{s:\"sky\"}} of the second dict. Output: {{out:first: sun\\nsecond: rain}}",
    "expected": "first: sun\nsecond: rain",
    "hint": "Take ticket[\"days\"], then use index 0 and index 1 before reading sky.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\[\s*0\s*\]\s*\[\s*"sky"\s*\])(?=[\s\S]*\[\s*1\s*\]\s*\[\s*"sky"\s*\])/,
      "message": "Parse the JSON and pick the first and second dicts from the days list."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "keys that may be missing",
    "ref": {
      "title": "missing keys and get",
      "text": "Reading a missing key with data[\"discount\"] stops the program with KeyError. get(\"discount\", 0) returns the default 0 when the key is missing, and the real value when it is there.",
      "code": "data = json.loads('{\"item\": \"damson\", \"price\": 1.2}')\nprint(data.get(\"discount\", 0))\nprint(data.get(\"price\", 0))",
      "line": "Reading a missing key with data[\"discount\"] stops the program with KeyError"
    },
    "lesson": {
      "lead": "Real answers do not always include every key. Square brackets raise KeyError when a key is missing. Use .get with a default value instead; then your code keeps running.",
      "steps": [
        "Parse an answer without a discount key.",
        "Use .get(\"discount\", 0) to read a safe default.",
        "Use .get on a key that exists and print both results."
      ],
      "code": "import json\nmain_receipt = '{\"item\": \"damson\", \"price\": 1.2}'\ndata = json.loads(main_receipt)\ndiscount = data.get(\"discount\", 0)\nprice = data.get(\"price\", 0)\nprint(\"discount:\", discount)\nprint(\"price:\", price)\nprint(\"has coupon:\", data.get(\"coupon\", \"none\"))",
      "tip": ".get returns the default only when the key is missing. It does not change the dict.",
      "output": "discount: 0\nprice: 1.2\nhas coupon: none"
    },
    "task": "Set {{v:token}} to {{s:'{\"town\": \"Bath\", \"rain\": 4}'}}. Parse it into {{v:badge}} with {{fn:json.loads}}. Use {{fn:data.get}} to read {{s:\"snow\"}} with default {{n:0}} and {{s:\"rain\"}} with default {{n:0}}. Print {{s:\"snow:\"}} and the snow value, then {{s:\"rain:\"}} and the rain value. Output: {{out:snow: 0\\nrain: 4}}",
    "expected": "snow: 0\nrain: 4",
    "hint": "Use badge.get(\"snow\", 0) and badge.get(\"rain\", 0).",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\.get\s*\(\s*["']snow["']\s*,\s*0\s*\))(?=[\s\S]*\.get\s*\(\s*["']rain["']\s*,\s*0\s*\))/,
      "message": "Use .get() with a default for snow and rain."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "cinema reply fields",
    "intro": "No new words. Parse your own nested JSON reply and read fields with get.",
    "task": "Set {{v:reply}} = {{s:'{\"venue\": \"River Cinema\", \"screen\": {\"seats\": 48}, \"shows\": [{\"title\": \"Moon\", \"time\": 18}, {\"title\": \"Sun\", \"time\": 20}]}'}} and parse it into {{v:info}} with {{fn:json.loads}}. Set {{v:snack}} to {{fn:info.get}} for {{s:\"snack_bar\"}} with default {{s:\"no snacks\"}}. Print {{s:\"venue:\"}} with the venue, {{s:\"seats:\"}} with the seats in {{s:\"screen\"}}, {{s:\"second show:\"}} with the second show title, and {{s:\"snack bar:\"}} with the fallback: {{out:venue: River Cinema\\nseats: 48\\nsecond show: Sun\\nsnack bar: no snacks}}",
    "expected": "venue: river cinema\nseats: 48\nsecond show: sun\nsnack bar: no snacks",
    "require": {
      "re": /(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\.get\s*\(\s*["']snack_bar["']\s*,)(?=[\s\S]*\[["']screen["']\]\s*\[\s*["']seats["']\s*\]|\[["']screen["']\]\s*\.get\s*\()(?=[\s\S]*\[["']shows["']\]\s*\[\s*1\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Parse with json.loads, walk to seats and the second show, and use get with a default for snack_bar."
    },
    "hint": "Set reply, parse with json.loads, read venue, screen seats, shows[1] title and get(\"snack_bar\", \"no snacks\"), then print the four lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a list of results",
    "ref": {
      "title": "a list of results",
      "text": "A results list holds many dicts. Loop over the list and read one field from each dict: for row in results: print(row[\"name\"]).",
      "code": "for row in results:\n    print(row[\"name\"])",
      "line": "A results list holds many dicts"
    },
    "lesson": {
      "lead": "Many APIs return a list of results, with one dict for each product, user or report. Loop over the list and print the one field you need from each dict.",
      "steps": [
        "Parse a JSON answer with a results list.",
        "Set results = data[\"results\"].",
        "Loop over results and print each name."
      ],
      "code": "import json\nmain_badge = '{\"results\": [{\"name\": \"greengage\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\ndata = json.loads(main_badge)\nresults = data[\"results\"]\nfor row in results:\n    print(\"item:\", row[\"name\"])",
      "tip": "Loop over the list of dicts, not over the whole response. Each row is one result.",
      "output": "item: greengage\nitem: bread\nitem: milk"
    },
    "task": "Set {{v:tag}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}]}'}}. Parse it into {{v:label}} with {{fn:json.loads}} and set {{v:feed}} to the {{s:\"results\"}} list. Loop over {{v:feed}} and print {{s:\"item:\"}} and the {{s:\"name\"}}, then {{s:\"price:\"}} and the {{s:\"price\"}} for each row. Output: {{out:item: tea\\nprice: 2.0\\nitem: cake\\nprice: 5.5}}",
    "expected": "item: tea\nprice: 2.0\nitem: cake\nprice: 5.5",
    "hint": "Parse tag, take label[\"results\"], loop with for row in feed and print name then price.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*for\s+row\s+in\s+feed\s*:)(?=[\s\S]*row\s*\[\s*"name"\s*\])(?=[\s\S]*row\s*\[\s*"price"\s*\])/,
      "message": "Loop over the results list and print each name and price."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "count the results",
    "ref": {
      "title": "count the results",
      "text": "len(results) gives the number of dicts in the results list. Count with len(results); do not count printed lines by eye.",
      "code": "results = data[\"results\"]\nprint(\"count:\", len(results))",
      "line": "Len(results) gives the number of dicts in the results list"
    },
    "lesson": {
      "lead": "After you loop over results, count them. len(results) returns how many dicts the list holds. That number is the count of rows you received.",
      "steps": [
        "Parse the results answer.",
        "Loop over the results and print each name.",
        "Print the count with len(results)."
      ],
      "code": "import json\nmain_tag = '{\"results\": [{\"name\": \"loquat\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\nmain_label = json.loads(main_tag)\nresults = main_label[\"results\"]\nfor row in results:\n    print(\"item:\", row[\"name\"])\nprint(\"count:\", len(results))",
      "tip": "len counts the items in the list. An empty results list gives 0.",
      "output": "item: loquat\nitem: bread\nitem: milk\ncount: 3"
    },
    "task": "Set {{v:stream}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}]}'}}. Parse it into {{v:channel}} with {{fn:json.loads}} and set {{v:wire}} to the {{s:\"results\"}} list. Loop over {{v:wire}} and print {{s:\"item:\"}} and the {{s:\"name\"}} of each row. Then print {{s:\"count:\"}} and {{fn:len}} of {{v:wire}}. Output: {{out:item: tea\\nitem: cake\\nitem: juice\\ncount: 3}}",
    "expected": "item: tea\nitem: cake\nitem: juice\ncount: 3",
    "hint": "Loop over the results and print each name, then print len(wire).",
    "require": {
      "re": /(?=[\s\S]*len\s*\(\s*wire\s*\))(?=[\s\S]*for\s+row\s+in\s+wire\s*:)(?=[\s\S]*row\s*\[\s*"name"\s*\])/,
      "message": "Loop over wire and count them with len(wire)."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "json.dumps",
    "ref": {
      "title": "json.dumps turns data into text",
      "text": "dumps turns a Python dict or list into JSON text. The result is a string, so print shows quoted text and a file or a message can carry it.",
      "code": "data = {\"item\": \"lychee\", \"price\": 1.2}\ntext = json.dumps(data)\nprint(text)\nprint(type(text).__name__)",
      "line": "Dumps turns a Python dict or list into JSON text"
    },
    "lesson": {
      "lead": "json.loads goes from text to Python data. json.dumps goes the other way: from a Python dict or list back to JSON text. The result is a string.",
      "steps": [
        "Make a small Python dict.",
        "Call json.dumps to turn it into text.",
        "Print the text and its type."
      ],
      "code": "import json\ndata = {\"item\": \"lychee\", \"price\": 1.2, \"ok\": True}\ntext = json.dumps(data)\nprint(\"text:\", text)\nprint(\"type:\", type(text).__name__)",
      "tip": "json.dumps converts Python True, False and None to JSON true, false and null.",
      "output": "text: {\"item\": \"lychee\", \"price\": 1.2, \"ok\": true}\ntype: str"
    },
    "task": "Make a Python dict {{v:cable}} with {{s:\"town\"}} set to {{s:\"Carlisle\"}}, {{s:\"rain\"}} set to {{n:4}} and {{s:\"wet\"}} set to True. Set {{v:pipe}} to {{fn:json.dumps}} of {{v:cable}}. Print {{s:\"text:\"}} and {{v:pipe}}, then {{s:\"type:\"}} and the type name of {{v:pipe}}. Output: {{out:text: {\"town\": \"Carlisle\", \"rain\": 4, \"wet\": true}\\ntype: str}}",
    "expected": "text: {\"town\": \"Carlisle\", \"rain\": 4, \"wet\": true}\ntype: str",
    "hint": "Import json, call json.dumps on the dict, then print the string and its type name.",
    "require": {
      "re": /(?=[\s\S]*json\.dumps\s*\()(?=[\s\S]*\bcable\s*=\s*\{)(?=[\s\S]*type\s*\(\s*pipe\s*\))/,
      "message": "Turn the dict into pipe with json.dumps and print it with its type."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "indent for reading",
    "ref": {
      "title": "indent makes JSON readable",
      "text": "dumps(data, indent=2) adds new lines and spaces so a person can read the JSON. Machines do not need the indent; it only makes the text easier to look at.",
      "code": "text = json.dumps(data, indent=2)\nprint(text)",
      "line": "Dumps(data, indent=2) adds new lines and spaces so a person can read the JSON"
    },
    "lesson": {
      "lead": "Compact JSON is one long line. Add indent=2 to json.dumps and it spreads over several lines with two spaces per level. That makes nested data easy to read.",
      "steps": [
        "Take a nested dict.",
        "Dump it with indent=2.",
        "Print the readable text and count its lines."
      ],
      "code": "import json\ndata = {\"city\": {\"name\": \"Lima\", \"country\": \"PE\"}, \"main\": {\"temp_c\": 19.5}}\ntext = json.dumps(data, indent=2)\nprint(text)\nprint(\"lines:\", len(text.splitlines()))",
      "tip": "indent adds whitespace for people. json.loads reads indented JSON and compact JSON the same way.",
      "output": "{\n  \"city\": {\n    \"name\": \"Lima\",\n    \"country\": \"PE\"\n  },\n  \"main\": {\n    \"temp_c\": 19.5\n  }\n}\nlines: 9"
    },
    "task": "Set {{v:relay}} to a Python dict with {{s:\"town\"}} set to a dict with {{s:\"name\"}} set to {{s:\"Lincoln\"}} and {{s:\"region\"}} set to {{s:\"Yorkshire\"}}, and {{s:\"ok\"}} set to True. Set {{v:probe}} to {{fn:json.dumps}} of {{v:relay}} with indent {{n:2}}. Print {{v:probe}}, then {{s:\"lines:\"}} and {{fn:len}} of {{v:probe}} split into lines. Output: {{out:{\\n\"town\": {\\n\"name\": \"Lincoln\",\\n\"region\": \"yorkshire\"\\n},\\n\"ok\": true\\n}\\nlines: 7}}",
    "expected": "{\n\"town\": {\n\"name\": \"Lincoln\",\n\"region\": \"yorkshire\"\n},\n\"ok\": true\n}\nlines: 7",
    "hint": "Call json.dumps with indent=2, print the text, then print len(probe.splitlines()).",
    "require": {
      "re": /(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*splitlines\s*\()/,
      "message": "Use json.dumps with indent=2 and count the lines with splitlines."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "why text matters",
    "ref": {
      "title": "why a file or message needs text",
      "text": "Files and messages move characters, not live Python objects. A dict in memory disappears when the program ends.",
      "code": "data = {\"item\": \"mango\", \"price\": 1.2}\ntext = json.dumps(data)\nprint(\"dict in memory:\", data)\nprint(\"text for a file or message:\", text)",
      "line": "Files and messages move characters, not live Python objects"
    },
    "lesson": {
      "lead": "A Python dict lives in memory while the program runs. A file or a network message needs characters. json.dumps turns the dict into text that can travel or be saved, and json.loads brings it back.",
      "steps": [
        "Show a Python dict in memory.",
        "Turn it into JSON text with dumps.",
        "Turn the text back into a dict with loads and print it."
      ],
      "code": "import json\ndata = {\"item\": \"mango\", \"price\": 1.2}\ntext = json.dumps(data)\nback = json.loads(text)\nprint(\"as text:\", text)\nprint(\"text type:\", type(text).__name__)\nprint(\"back to dict:\", back)\nprint(\"price:\", back[\"price\"])",
      "tip": "Round trip: dict to json.dumps to text to json.loads to dict. The data survives; the text is what a file or API can carry.",
      "output": "as text: {\"item\": \"mango\", \"price\": 1.2}\ntext type: str\nback to dict: {'item': 'mango', 'price': 1.2}\nprice: 1.2"
    },
    "task": "Set {{v:datagram}} to a Python dict with {{s:\"town\"}} set to {{s:\"Derby\"}} and {{s:\"rain\"}} set to {{n:4}}. Set {{v:telegram}} to {{fn:json.dumps}} of {{v:datagram}} and {{v:back}} to {{fn:json.loads}} of {{v:telegram}}. Print {{s:\"as text:\"}} and {{v:telegram}}, {{s:\"back:\"}} and {{v:back}}, then {{s:\"rain:\"}} and the {{s:\"rain\"}} value from {{v:back}}. Output: {{out:as text: {\"town\": \"Derby\", \"rain\": 4}\\nback: {'town': 'Derby', 'rain': 4}\\nrain: 4}}",
    "expected": "as text: {\"town\": \"Derby\", \"rain\": 4}\nback: {'town': 'Derby', 'rain': 4}\nrain: 4",
    "hint": "Dump datagram to telegram, load the text into back, then print the text, the dict and its rain value.",
    "require": {
      "re": /(?=[\s\S]*json\.dumps\s*\()(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*back\s*\[\s*"rain"\s*\])/,
      "message": "Use json.dumps and json.loads for the round trip and read rain from the loaded dict."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "showtimes summary text",
    "intro": "No new words. Summarise your own showtimes JSON by looping, dumping and loading.",
    "task": "Set {{v:reply}} = {{s:'{\"results\": [{\"title\": \"Dawn\", \"time\": 9}, {\"title\": \"Dusk\", \"time\": 18}, {\"title\": \"Noon\", \"time\": 12}]}'}} and parse it into {{v:info}} with {{fn:json.loads}}. Set {{v:titles}} to an empty list. Loop over the {{s:\"results\"}} in info, print {{s:\"show:\"}} and each title, and append each title to titles. Print {{s:\"count:\"}} and the length of titles. Set {{v:text}} to {{fn:json.dumps}} of a dict with {{s:\"count\"}} and {{s:\"titles\"}} using indent {{n:2}}, and print it. Load text into {{v:back}} with {{fn:json.loads}} and print {{s:\"back:\"}} and the first title from back: {{out:show: Dawn\\nshow: Dusk\\nshow: Noon\\ncount: 3\\n{\\n\"count\": 3,\\n\"titles\": [\\n\"Dawn\",\\n\"Dusk\",\\n\"Noon\"\\n]\\n}\\nback: Dawn}}",
    "expected": "show: dawn\nshow: dusk\nshow: noon\ncount: 3\n{\n\"count\": 3,\n\"titles\": [\n\"dawn\",\n\"dusk\",\n\"noon\"\n]\n}\nback: dawn",
    "require": {
      "re": /(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\btitles\s*=\s*\[\s*\])(?=[\s\S]*for\s+\w+\s+in\s+)(?=[\s\S]*\.append\s*\()(?=[\s\S]*len\s*\()(?=[\s\S]*json\.dumps\s*\([\s\S]*?indent\s*=\s*2)(?=[\s\S]*json\.loads\s*\(\s*text\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Parse, loop with append, count the titles, then dump and load a summary with indent=2."
    },
    "hint": "Set reply, parse with json.loads, loop results to print and append titles, count them, dump with indent=2, then load and print the first title."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "save a response to a file",
    "ref": {
      "title": "save a response to a file",
      "text": "A response is text, so you can save it to a file. Open a file in write mode, write the JSON text, and close it. The with block closes the file for you.",
      "code": "with open(\"price.json\", \"w\", encoding=\"utf-8\") as raw_parcel:\n    raw_parcel.write(json.dumps(data, indent=2))",
      "line": "A response is text, so you can save it to a file"
    },
    "lesson": {
      "lead": "A response is text, so you can save it to a file. Open a file in write mode, write the JSON text, and close it. The with block closes the file for you.",
      "steps": [
        "Parse a small JSON string.",
        "Open weather.json for writing with encoding utf-8.",
        "Write the JSON text with indent=2 and print the saved message and text."
      ],
      "code": "import json\nmain_pipe = '{\"item\": \"quince\", \"price\": 1.2}'\nmain_probe = json.loads(main_pipe)\ntext = json.dumps(main_probe, indent=2)\nwith open(\"price.json\", \"w\", encoding=\"utf-8\") as main_telegram:\n    main_telegram.write(text)\nprint(\"saved price.json\")\nprint(text)",
      "tip": "The file holds JSON text, not a Python dict. Keep encoding=\"utf-8\" so text characters save correctly.",
      "output": "saved price.json\n{\n  \"item\": \"quince\",\n  \"price\": 1.2\n}"
    },
    "task": "Set {{v:postcard}} to {{s:'{\"town\": \"Preston\", \"rain\": 4}'}}. Parse it with {{fn:json.loads}}, format it with {{fn:json.dumps}} using indent {{n:2}}, and write it to {{s:\"weather_task.json\"}} with encoding {{s:\"utf-8\"}}. Print {{s:\"saved weather_task.json\"}}, then print the formatted text: {{out:saved weather_task.json\\n{\\n\"town\": \"Preston\",\\n\"rain\": 4\\n}}}",
    "expected": "saved weather_task.json\n{\n\"town\": \"Preston\",\n\"rain\": 4\n}",
    "hint": "Set postcard, parse with json.loads, format with json.dumps(indent=2), write to weather_task.json with utf-8, then print the saved line and the text.",
    "require": {
      "re": /(?=[\s\S]*\bpostcard\s*=\s*["'])(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*open\s*\(\s*["']weather_task\.json["']\s*,\s*["']w["'])(?=[\s\S]*encoding\s*=\s*["']utf-8["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Parse, format with indent=2, and write the text to weather_task.json with utf-8."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "read it back (caching)",
    "ref": {
      "title": "read a saved response back",
      "text": "load(f). loads reads from a string.",
      "code": "with open(\"price.json\", \"r\", encoding=\"utf-8\") as f:\n    raw_signal = json.load(f)\nprint(raw_signal[\"price\"])",
      "line": "Load(f)"
    },
    "lesson": {
      "lead": "To read a saved JSON file, open it in read mode and call json.load(f). That gives you the Python dict again. Using the saved copy instead of asking the API again is called caching.",
      "steps": [
        "Write a small response to cache.json first.",
        "Open cache.json and load it with json.load.",
        "Read a saved value and print it. No network is used."
      ],
      "code": "import json\nraw_payload = '{\"item\": \"apricot\", \"price\": 1.2}'\nwith open(\"cache.json\", \"w\", encoding=\"utf-8\") as f:\n    f.write(raw_payload)\nwith open(\"cache.json\", \"r\", encoding=\"utf-8\") as f:\n    cached = json.load(f)\nprint(\"from cache item:\", cached[\"item\"])\nprint(\"from cache price:\", cached[\"price\"])",
      "tip": "json.load(f) reads an open file. json.loads(text) reads a string. Caching lets your program work with no internet after the first save.",
      "output": "from cache item: apricot\nfrom cache price: 1.2"
    },
    "task": "Set {{v:my_parcel}} to {{s:'{\"town\": \"Bristol\", \"rain\": 4}'}} and write it to {{s:\"cache_task.json\"}}. Open it in read mode and load it into {{v:cached}} with {{fn:json.load}}. Print {{s:\"cached town:\"}} and the {{s:\"town\"}} value, then {{s:\"cached rain:\"}} and the {{s:\"rain\"}} value: {{out:cached town: Bristol\\ncached rain: 4}}",
    "expected": "cached town: bristol\ncached rain: 4",
    "hint": "Set my_parcel, write it to cache_task.json, then open in read mode, load with json.load and print the town and rain values.",
    "require": {
      "re": /(?=[\s\S]*\bmy_parcel\s*=\s*["'])(?=[\s\S]*open\s*\(\s*["']cache_task\.json["']\s*,\s*["']w["'])(?=[\s\S]*open\s*\(\s*["']cache_task\.json["']\s*,\s*["']r["'])(?=[\s\S]*json\.load\s*\()(?=[\s\S]*cached\s*\[\s*["']town["']\s*\])(?=[\s\S]*cached\s*\[\s*["']rain["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Write my_parcel to the cache file, read it with open in read mode and json.load, then print the values."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "add your own data",
    "ref": {
      "title": "add your own data to saved JSON",
      "text": "Load the saved JSON, change the Python dict or list in memory, then write it back. To add an item to a list, use append; to add a key, set data[\"note\"] = \"checked\".",
      "code": "with open(\"cache.json\", \"r\", encoding=\"utf-8\") as raw_token:\n    data = json.load(raw_token)\ndata[\"note\"] = \"checked\"\ndata[\"tags\"].append(\"saved\")",
      "line": "Load the saved JSON, change the Python dict or list in memory, then write it back"
    },
    "lesson": {
      "lead": "A saved JSON file is yours to update. Load it into Python, add your own key or list item, then keep the new data in memory. The file on disk is still old until you write it out.",
      "steps": [
        "Write a small JSON file with a tags list.",
        "Load it and add a note key and one tag.",
        "Print the updated dict in memory."
      ],
      "code": "import json\nraw_pulse = '{\"item\": \"nectarine\", \"tags\": [\"fruit\", \"crimson\"]}'\nwith open(\"notes.json\", \"w\", encoding=\"utf-8\") as raw_reply:\n    raw_reply.write(raw_pulse)\nwith open(\"notes.json\", \"r\", encoding=\"utf-8\") as raw_reply:\n    data = json.load(raw_reply)\ndata[\"note\"] = \"checked\"\ndata[\"tags\"].append(\"saved\")\nprint(\"updated:\", data)\nprint(\"tags:\", data[\"tags\"])",
      "tip": "append adds to a list in place. Setting data[\"source\"] adds a new key. Neither touches the file by itself.",
      "output": "updated: {'item': 'nectarine', 'tags': ['fruit', 'crimson', 'saved'], 'note': 'checked'}\ntags: ['fruit', 'crimson', 'saved']"
    },
    "task": "Set {{v:my_packet}} to {{s:'{\"town\": \"Norwich\", \"tags\": []}'}} and {{v:tag}} to {{s:\"fruit\"}}. Parse the packet with {{fn:json.loads}}, set the {{s:\"source\"}} key to {{s:\"cache\"}}, and append tag to the {{s:\"tags\"}} list. Print the updated dict: {{out:{'town': 'Norwich', 'tags': ['fruit'], 'source': 'cache'}}}",
    "expected": "{'town': 'norwich', 'tags': ['fruit'], 'source': 'cache'}",
    "hint": "Set my_packet and tag, parse with json.loads, set source to cache, append tag to tags, then print the updated dict.",
    "require": {
      "re": /(?=[\s\S]*\bmy_packet\s*=\s*["'])(?=[\s\S]*\btag\s*=\s*["'])(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\[["']source["']\]\s*=\s*["']cache["']|\.update\s*\()(?=[\s\S]*\[["']tags["']\]\.append\s*\(\s*tag\s*\)|\.append\s*\(\s*tag\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Parse the JSON, set source to cache, append your own tag, and print the dict."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "write it out again",
    "ref": {
      "title": "write the updated JSON out again",
      "text": "dumps(data, indent=2). Now the new key and list item are saved.",
      "code": "with open(\"notes.json\", \"w\", encoding=\"utf-8\") as raw_channel:\n    raw_channel.write(json.dumps(data, indent=2))",
      "line": "Dumps(data, indent=2)"
    },
    "lesson": {
      "lead": "Now write the changed dict back to the file. Open the path in write mode and write the JSON text. When the with block ends, the file holds your new data.",
      "steps": [
        "Load notes.json, add a note key and a tag.",
        "Open the same file in write mode and write json.dumps(data, indent=2).",
        "Read the file back and print the stored note and tags."
      ],
      "code": "import json\nraw_badge = '{\"item\": \"peach\", \"tags\": [\"fruit\"]}'\nwith open(\"notes.json\", \"w\", encoding=\"utf-8\") as raw_label:\n    raw_label.write(raw_badge)\nwith open(\"notes.json\", \"r\", encoding=\"utf-8\") as raw_label:\n    data = json.load(raw_label)\ndata[\"note\"] = \"checked\"\ndata[\"tags\"].append(\"saved\")\nwith open(\"notes.json\", \"w\", encoding=\"utf-8\") as raw_label:\n    raw_label.write(json.dumps(data, indent=2))\nwith open(\"notes.json\", \"r\", encoding=\"utf-8\") as raw_label:\n    again = json.load(raw_label)\nprint(\"saved note:\", again[\"note\"])\nprint(\"saved tags:\", again[\"tags\"])",
      "tip": "The second write replaces the old file contents. Always load again after writing to check what the file really holds.",
      "output": "saved note: checked\nsaved tags: ['fruit', 'saved']"
    },
    "task": "Set {{v:my_payload}} to {{s:'{\"town\": \"Ely\", \"tags\": []}'}} and write it to {{s:\"notes_task.json\"}}. Load it into {{v:my_envelope}} with {{fn:json.load}}, set the {{s:\"source\"}} key to {{s:\"cache\"}}, append {{s:\"saved\"}} to the {{s:\"tags\"}} list, then write it back with {{fn:json.dumps}} using indent {{n:2}}. Load the file again into {{v:again}} and print {{s:\"saved source:\"}} and {{s:\"saved tags:\"}} with their values: {{out:saved source: cache\\nsaved tags: ['saved']}}",
    "expected": "saved source: cache\nsaved tags: ['saved']",
    "hint": "Set my_payload, write it, load into my_envelope, add source and saved, write json.dumps(indent=2), load again and print source and tags.",
    "require": {
      "re": /(?=[\s\S]*\bmy_payload\s*=\s*["'])(?=[\s\S]*open\s*\(\s*["']notes_task\.json["']\s*,\s*["']w["'])(?=[\s\S]*open\s*\(\s*["']notes_task\.json["']\s*,\s*["']r["'])(?=[\s\S]*json\.load\s*\()(?=[\s\S]*\[["']source["']\]\s*=\s*["']cache["'])(?=[\s\S]*\[["']tags["']\]\.append\s*\(\s*["']saved["']\s*\))(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*again\s*\[\s*["']source["']\s*\])(?=[\s\S]*again\s*\[\s*["']tags["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Load the cache file, add source and saved, write it back with indent=2, and load it again."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a list of dicts to a table",
    "ref": {
      "title": "a list of dicts to a Pandas table",
      "text": "DataFrame(results) turns a list of dicts into a table. Each dict becomes one row; the keys become the column names.",
      "code": "import pandas as pd\ndf = pd.DataFrame(results)\nprint(df)",
      "line": "DataFrame(results) turns a list of dicts into a table"
    },
    "lesson": {
      "lead": "A list of dicts from an API is already table-shaped. Pass it to pd.DataFrame and each dict becomes a row. The keys become columns. Now Pandas can summarize it.",
      "steps": [
        "Parse a JSON answer with a results list.",
        "Build df = pd.DataFrame(data[\"results\"]).",
        "Print the table, its columns and its row count."
      ],
      "code": "import json\nimport pandas as pd\nraw_wire = '{\"results\": [{\"name\": \"cherry\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\ndata = json.loads(raw_wire)\nresults = data[\"results\"]\ndf = pd.DataFrame(results)\nprint(df)\nprint(\"columns:\", list(df.columns))\nprint(\"rows:\", len(df))",
      "tip": "The keys in the dicts become columns. If a later dict has an extra key, Pandas adds that column for all rows.",
      "output": "    name  price\n0  cherry    1.2\n1  bread    3.5\n2   milk    2.4\ncolumns: ['name', 'price']\nrows: 3"
    },
    "task": "Set {{v:my_message}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}]}'}}. Import {{v:pandas}} as {{v:pd}}, parse {{v:my_message}} with {{fn:json.loads}}, and build a table {{v:my_dispatch}} from the {{s:\"results\"}} list with {{fn:pd.DataFrame}}. Print the table, then {{s:\"columns:\"}} and {{fn:list}} of the columns of {{v:my_dispatch}}, then {{s:\"rows:\"}} and {{fn:len}} of {{v:my_dispatch}}. Output: {{out:name price\\n0 tea 2.0\\n1 cake 5.5\\n2 juice 3.0\\ncolumns: ['name', 'price']\\nrows: 3}}",
    "expected": "name price\n0 tea 2.0\n1 cake 5.5\n2 juice 3.0\ncolumns: ['name', 'price']\nrows: 3",
    "hint": "Parse my_message, take data[\"results\"], make my_dispatch with pd.DataFrame, then print my_dispatch, its columns and row count.",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\.columns)/,
      "message": "Parse the JSON and build the table with pd.DataFrame."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "delivery cache table",
    "intro": "No new words. Save, update and reload your own JSON cache, then build a table.",
    "task": "Set {{v:reply}} = {{s:'{\"kitchen\": \"North\", \"tags\": [\"fresh\"], \"orders\": [{\"dish\": \"pasta\", \"cost\": 12.5}, {\"dish\": \"soup\", \"cost\": 6.0}]}'}}. Write reply to {{s:\"orders_cache.json\"}}. Load it into {{v:data}} with {{fn:json.load}}, append {{s:\"checked\"}} to its {{s:\"tags\"}} list and set its {{s:\"origin\"}} key to {{s:\"cache\"}}. Write data back with {{fn:json.dumps}} using indent {{n:2}}. Load it again into {{v:again}}, build {{v:df}} = {{fn:pd.DataFrame}} from its {{s:\"orders\"}} list. Print origin after {{s:\"origin:\"}}, tags after {{s:\"tags:\"}}, then df, then {{s:\"rows:\"}} and the length of df: {{out:origin: cache\\ntags: ['fresh', 'checked']\\ndish cost\\n0 pasta 12.5\\n1 soup 6.0\\nrows: 2}}",
    "expected": "origin: cache\ntags: ['fresh', 'checked']\ndish cost\n0 pasta 12.5\n1 soup 6.0\nrows: 2",
    "require": {
      "re": /(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*open\s*\(\s*["']orders_cache\.json["']\s*,\s*["']w["'])(?=[\s\S]*open\s*\(\s*["']orders_cache\.json["']\s*,\s*["']r["'])(?=[\s\S]*json\.load\s*\()(?=[\s\S]*\[["']tags["']\]\.append\s*\(\s*["']checked["']\s*\))(?=[\s\S]*\[["']origin["']\]\s*=\s*["']cache["'])(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*len\s*\(\s*df\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Save and load the cache file, append a tag, write it back, then build the DataFrame."
    },
    "hint": "Set reply, write it, load with json.load, append checked and set origin cache, write json.dumps(indent=2), load again, build the DataFrame and print all four parts."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "mean from the table",
    "ref": {
      "title": "mean from a table column",
      "text": "mean() adds the price column and divides by the count. It returns one number, the mean.",
      "code": "df = pd.DataFrame(results)\nprint(\"mean price:\", round(df[\"price\"].mean(), 2))",
      "line": "Mean() adds the price column and divides by the count"
    },
    "lesson": {
      "lead": "After DataFrame, Pandas can summarize a column. df[\"price\"].mean() gives the average price of all rows. Print the mean rounded to two places.",
      "steps": [
        "Build a DataFrame from the JSON results.",
        "Take the mean of the price column.",
        "Print the mean rounded to two places and the rows."
      ],
      "code": "import json\nimport pandas as pd\nraw_cable = '{\"results\": [{\"name\": \"damson\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\ndf = pd.DataFrame(json.loads(raw_cable)[\"results\"])\nprint(df)\nprint(\"rows:\", len(df))\nprint(\"mean price:\", round(df[\"price\"].mean(), 2))",
      "tip": "mean() skips missing values by default. Round the result for a short report.",
      "output": "    name  price\n0  damson    1.2\n1  bread    3.5\n2   milk    2.4\nrows: 3\nmean price: 2.37"
    },
    "task": "Set {{v:my_beacon}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}]}'}}. Import {{v:pandas}} as {{v:pd}}, parse {{v:my_beacon}} with {{fn:json.loads}}, and build {{v:my_signal}} from the {{s:\"results\"}} list. Print {{s:\"mean price:\"}} and the mean price rounded to {{n:2}} places, then {{s:\"rows:\"}} and {{fn:len}} of {{v:my_signal}}. Output: {{out:mean price: 3.5\\nrows: 3}}",
    "expected": "mean price: 3.5\nrows: 3",
    "hint": "Build my_signal from data[\"results\"], then print round(my_signal[\"price\"].mean(), 2) and len(my_signal).",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*round\s*\()/,
      "message": "Build the DataFrame and round the mean of the price column."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "filter rows in the table",
    "ref": {
      "title": "filter rows in the table",
      "text": "Filter rows with a mask: df[df[\"price\"] > 2] keeps only rows where the condition is True. contains on a text column.",
      "code": "cheap = df[df[\"price\"] < 2]\nprint(cheap)",
      "line": "Filter rows with a mask: df[df[\"price\"] > 2] keeps only rows where the condition is True"
    },
    "lesson": {
      "lead": "A table lets you filter rows with a condition. df[df[\"price\"] > 2] gives only the rows above that price. The condition makes a True/False mask, and the outer brackets keep the True rows.",
      "steps": [
        "Build a DataFrame from the JSON results.",
        "Make a mask for prices above 2.",
        "Print the filtered table and its count."
      ],
      "code": "import json\nimport pandas as pd\nraw_pipe = '{\"results\": [{\"name\": \"greengage\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\ndf = pd.DataFrame(json.loads(raw_pipe)[\"results\"])\nabove = df[df[\"price\"] > 2]\nprint(above)\nprint(\"above 2:\", len(above))",
      "tip": "The condition is checked for every row. Rows where it is False are left out of the new table.",
      "output": "    name  price\n1  bread    3.5\n2   milk    2.4\nabove 2: 2"
    },
    "task": "Set {{v:my_pulse}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}, {\"name\": \"water\", \"price\": 1.5}]}'}}. Import {{v:pandas}} as {{v:pd}}, parse {{v:my_pulse}} with {{fn:json.loads}}, and build {{v:my_ping}} from the {{s:\"results\"}} list. Set {{v:pricey}} to the rows of {{v:my_ping}} whose price is at least {{n:3}}. Print {{s:\"at least three:\"}} and {{fn:len}} of {{v:pricey}}, then print {{v:pricey}}. Output: {{out:at least three: 2\\nname price\\n1 cake 5.5\\n2 juice 3.0}}",
    "expected": "at least three: 2\nname price\n1 cake 5.5\n2 juice 3.0",
    "hint": "Build my_ping, set pricey = my_ping[my_ping[\"price\"] >= 3], print len(pricey), then print pricey.",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*>=\s*3\b)(?=[\s\S]*print\s*\()/,
      "message": "Build the DataFrame and filter rows with my_ping[my_ping[\"price\"] >= 3]."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "turn the table into JSON",
    "ref": {
      "title": "turn a table back into JSON",
      "text": "to_json(orient=\"records\") returns JSON text with one object per row. orient=\"records\" gives a list of dicts, the same shape the API sent.",
      "code": "text = df.to_json(orient=\"records\")\nprint(text)",
      "line": "To_json(orient=\"records\") returns JSON text with one object per row"
    },
    "lesson": {
      "lead": "Pandas can turn a table back into JSON text. df.to_json(orient=\"records\") gives a list of dicts, one per row. Use orient=\"records\" when you want the same shape as the API results.",
      "steps": [
        "Build a DataFrame from JSON results.",
        "Call df.to_json(orient=\"records\") to get a JSON string.",
        "Print the text, its type and one value after json.loads."
      ],
      "code": "import json\nimport pandas as pd\nraw_relay = '{\"results\": [{\"name\": \"loquat\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}, {\"name\": \"milk\", \"price\": 2.4}]}'\ndf = pd.DataFrame(json.loads(raw_relay)[\"results\"])\ntext = df.to_json(orient=\"records\")\nprint(text)\nprint(\"type:\", type(text).__name__)\nprint(\"first name:\", json.loads(text)[0][\"name\"])",
      "tip": "to_json returns text, not a dict. Use json.loads on the text if you need a Python list again.",
      "output": "[{\"name\":\"loquat\",\"price\":1.2},{\"name\":\"bread\",\"price\":3.5},{\"name\":\"milk\",\"price\":2.4}]\ntype: str\nfirst name: loquat"
    },
    "task": "Set {{v:my_reply}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}]}'}}. Import {{v:pandas}} as {{v:pd}} and {{v:json}}. Parse reply and build {{v:my_receipt}} from the {{s:\"results\"}} list. Set {{v:my_ticket}} to {{fn:df.to_json}} with {{s:\"orient\"}} set to {{s:\"records\"}}. Print my_ticket, then {{s:\"type:\"}} and the type name of my_ticket, then {{s:\"first price:\"}} and the price of the first record after {{fn:json.loads}} of my_ticket: {{out:[{\"name\":\"tea\",\"price\":2.0},{\"name\":\"cake\",\"price\":5.5},{\"name\":\"juice\",\"price\":3.0}]\\ntype: str\\nfirst price: 2.0}}",
    "expected": "[{\"name\":\"tea\",\"price\":2.0},{\"name\":\"cake\",\"price\":5.5},{\"name\":\"juice\",\"price\":3.0}]\ntype: str\nfirst price: 2.0",
    "hint": "Set my_reply, import json and pandas, parse results into a DataFrame, call to_json(orient=\"records\"), print it, its type name and the first price after json.loads.",
    "require": {
      "re": /(?=[\s\S]*\bmy_reply\s*=\s*["'])(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*import\s+json)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.to_json\s*\(\s*orient\s*=\s*["']records["'])(?=[\s\S]*type\s*\(\s*my_ticket\s*\))(?=[\s\S]*json\.loads\s*\(\s*my_ticket\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use my_receipt.to_json(orient=\"records\") and read the text back with json.loads."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "why send a table as JSON",
    "ref": {
      "title": "why turn a table back into JSON",
      "text": "JSON is a common text format for moving data between programs. loads.",
      "code": "records = json.loads(df.to_json(orient=\"records\"))\nprint(len(records), records[0][\"name\"])",
      "line": "JSON is a common text format for moving data between programs"
    },
    "lesson": {
      "lead": "Why turn a table back into JSON? Text travels. You can save it to a file, send it in a message, or return it from an API. Another program can load it without Pandas or Python. Here we turn the table into readable JSON text and count its records.",
      "steps": [
        "Build a DataFrame from JSON results.",
        "Turn it into JSON text with to_json(orient=\"records\").",
        "Make it readable with json.dumps(..., indent=2), print it and count the records."
      ],
      "code": "import json\nimport pandas as pd\nraw_probe = '{\"results\": [{\"name\": \"lychee\", \"price\": 1.2}, {\"name\": \"bread\", \"price\": 3.5}]}'\ndf = pd.DataFrame(json.loads(raw_probe)[\"results\"])\nrecords_text = df.to_json(orient=\"records\")\npretty = json.dumps(json.loads(records_text), indent=2)\nprint(pretty)\nprint(\"records:\", len(json.loads(records_text)))",
      "tip": "JSON is portable text. A table saved with to_json can be read by another program or loaded from a cache file.",
      "output": "[\n  {\n    \"name\": \"lychee\",\n    \"price\": 1.2\n  },\n  {\n    \"name\": \"bread\",\n    \"price\": 3.5\n  }\n]\nrecords: 2"
    },
    "task": "Set {{v:my_token}} to {{s:'{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}]}'}}. Import {{v:pandas}} as {{v:pd}} and {{v:json}}. Parse token and build {{v:my_badge}} from the {{s:\"results\"}} list. Set {{v:records_text}} to {{fn:df.to_json}} with orient {{s:\"records\"}}, then set {{v:pretty}} to {{fn:json.dumps}} of {{fn:json.loads}} of records_text using indent {{n:2}}. Print pretty, then {{s:\"records:\"}} and the length of the list from {{fn:json.loads}} of records_text: {{out:[\\n{\\n\"name\": \"tea\",\\n\"price\": 2.0\\n},\\n{\\n\"name\": \"cake\",\\n\"price\": 5.5\\n}\\n]\\nrecords: 2}}",
    "expected": "[\n{\n\"name\": \"tea\",\n\"price\": 2.0\n},\n{\n\"name\": \"cake\",\n\"price\": 5.5\n}\n]\nrecords: 2",
    "hint": "Set my_token, parse results into a DataFrame, call to_json(orient=\"records\"), pretty print with json.dumps(json.loads(...), indent=2), then print the record count.",
    "require": {
      "re": /(?=[\s\S]*\bmy_token\s*=\s*["'])(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*import\s+json)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.to_json\s*\(\s*orient\s*=\s*["']records["'])(?=[\s\S]*json\.dumps\s*\([^)]*json\.loads\s*\()(?=[\s\S]*indent\s*=\s*2)(?=[\s\S]*len\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use to_json, json.loads and indent=2 to make readable JSON from the table."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "build your own request parts",
    "ref": {
      "title": "request parts: address and parameters",
      "text": "A request starts with a web address (URL). The base points to the API; query parameters come after a question mark as key=value pairs joined by &.",
      "code": "base = \"https://api.example.com/weather\"\nparams = {\"city\": \"Lima\", \"units\": \"metric\"}\nprint(base, params)",
      "line": "A request starts with a web address (URL)"
    },
    "lesson": {
      "lead": "A real request has parts. The web address points to the API. Parameters are key and value pairs that ask for a specific item. In a URL they follow a question mark and are joined by ampersands.",
      "steps": [
        "Set the base web address for the weather API.",
        "Make a dict of query parameters: city and units.",
        "Print each part of the request."
      ],
      "code": "base = \"https://api.example.com/weather\"\nparams = {\"city\": \"Lima\", \"units\": \"metric\"}\nprint(\"address:\", base)\nprint(\"parameters:\", params)\nprint(\"city asked for:\", params[\"city\"])\nprint(\"units asked for:\", params[\"units\"])",
      "tip": "The base address names the resource. Parameters ask for one slice of it, like a city or an item.",
      "output": "address: https://api.example.com/weather\nparameters: {'city': 'Lima', 'units': 'metric'}\ncity asked for: Lima\nunits asked for: metric"
    },
    "task": "Set {{v:base}} = {{s:\"https://api.example.com/weather\"}}, {{v:params}} = {{s:\"{\\\"city\\\": \\\"Lima\\\", \\\"units\\\": \\\"metric\\\"}\"}} and {{v:key}} = {{s:\"city\"}}. Print {{s:\"address:\"}} and base, print {{s:\"parameters:\"}} and params, then print {{s:\"first value:\"}} and the value of key in params: {{out:address: https://api.example.com/weather\\nparameters: {'city': 'Lima', 'units': 'metric'}\\nfirst value: Lima}}",
    "expected": "address: https://api.example.com/weather\nparameters: {'city': 'lima', 'units': 'metric'}\nfirst value: lima",
    "hint": "Set base, params and key, then print address, parameters and params[key].",
    "intro": "Choose your own API address and two parameters, then show the request parts you made.",
    "require": {
      "re": /(?=[\s\S]*\bbase\s*=\s*["'])(?=[\s\S]*\bparams\s*=\s*\{)(?=[\s\S]*\bkey\s*=\s*["'])(?=[\s\S]*params\s*\[\s*key\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set base, params and key, then print the address, parameters and the value for your key."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "stock table and request",
    "intro": "No new words. Build your own stock table and request parameters.",
    "task": "Set {{v:reply}} = {{s:'{\"store\": \"Corner Shop\", \"items\": [{\"product\": \"tea\", \"price\": 3.0}, {\"product\": \"cake\", \"price\": 5.5}, {\"product\": \"juice\", \"price\": 2.5}]}'}} and {{v:cut}} = {{n:3}}. Parse reply with {{fn:json.loads}} and build {{v:df}} = {{fn:pd.DataFrame}} from its {{s:\"items\"}} list. Print {{s:\"mean price:\"}} with the price mean rounded to {{n:2}} places, {{s:\"above cut:\"}} with the number of rows above cut, and {{s:\"records:\"}} with {{fn:df.to_json}} using orient {{s:\"records\"}}. Set {{v:base}} = {{s:\"https://api.example.com/stock\"}} and {{v:params}} = {{s:\"{\\\"sku\\\": \\\"T-100\\\", \\\"store\\\": \\\"Corner Shop\\\"}\"}}. Print {{s:\"address:\"}} and base, then {{s:\"sku:\"}} and params for sku: {{out:mean price: 3.67\\nabove cut: 1\\nrecords: [{\"product\":\"tea\",\"price\":3.0},{\"product\":\"cake\",\"price\":5.5},{\"product\":\"juice\",\"price\":2.5}]\\naddress: https://api.example.com/stock\\nsku: T-100}}",
    "expected": "mean price: 3.67\nabove cut: 1\nrecords: [{\"product\":\"tea\",\"price\":3.0},{\"product\":\"cake\",\"price\":5.5},{\"product\":\"juice\",\"price\":2.5}]\naddress: https://api.example.com/stock\nsku: t-100",
    "require": {
      "re": /(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*\bcut\s*=\s*\d+)(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*>\s*cut)(?=[\s\S]*\.to_json\s*\(\s*orient\s*=\s*["']records["'])(?=[\s\S]*\bbase\s*=\s*["'])(?=[\s\S]*\bparams\s*=\s*\{)(?=[\s\S]*params\s*\[\s*["']sku["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Build the DataFrame, use mean and to_json with orient records, and make a params dict with a price cut."
    },
    "hint": "Set reply and cut, parse items into a DataFrame, print the mean, count prices above cut, to_json records, then print base and params[\"sku\"]."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "request parts: the key",
    "ref": {
      "title": "request parts: the key",
      "text": "Many APIs need a key so they know who is asking. The key is a secret string sent in a header such as \"Authorization\" or as an api_key parameter.",
      "code": "headers = {\"Authorization\": \"Bearer YOUR_KEY\"}\nprint(headers)",
      "line": "Many APIs need a key so they know who is asking"
    },
    "lesson": {
      "lead": "Most APIs ask for a key. It identifies your app and limits how many requests you can make. A key usually travels in a header with the request; never put a real key in a public repository or lesson example.",
      "steps": [
        "Make a headers dict with a placeholder key.",
        "Print the header name and placeholder value.",
        "Print a reminder that a real key stays secret."
      ],
      "code": "url = \"https://api.example.com/price\"\nheaders = {\"Authorization\": \"Bearer YOUR_KEY\"}\nparams = {\"item\": \"mango\"}\nprint(\"url:\", url)\nprint(\"header name:\", list(headers.keys())[0])\nprint(\"key value:\", headers[\"Authorization\"])\nprint(\"keep real keys secret\")",
      "tip": "A header is extra information sent with the request. Put keys in headers or a private settings file, never in a public repo.",
      "output": "url: https://api.example.com/price\nheader name: Authorization\nkey value: Bearer YOUR_KEY\nkeep real keys secret"
    },
    "task": "Set {{v:url}} = {{s:\"https://api.example.com/weather\"}}, {{v:headers}} = {{s:\"{\\\"X-API-Key\\\": \\\"DEMO_KEY\\\"}\"}} and {{v:params}} = {{s:\"{\\\"city\\\": \\\"Oslo\\\"}\"}}. Print {{s:\"url:\"}} and url, {{s:\"header:\"}} and the first header key in lowercase, {{s:\"key:\"}} and the {{s:\"X-API-Key\"}} value in lowercase, then {{s:\"city:\"}} and the city value in lowercase: {{out:url: https://api.example.com/weather\\nheader: x-api-key\\nkey: demo_key\\ncity: oslo}}",
    "expected": "url: https://api.example.com/weather\nheader: x-api-key\nkey: demo_key\ncity: oslo",
    "hint": "Set url, headers and params, then print the url, the lowercase first header key, the lowercase X-API-Key value and the lowercase city.",
    "require": {
      "re": /(?=[\s\S]*\burl\s*=\s*["'])(?=[\s\S]*\bheaders\s*=\s*\{)(?=[\s\S]*\bparams\s*=\s*\{)(?=[\s\S]*\.keys\s*\(\s*\))(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*headers\s*\[\s*["']X-API-Key["']\s*\])(?=[\s\S]*params\s*\[\s*["']city["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Show the url, the header name, the placeholder key and the city parameter."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "a real call as a comment",
    "ref": {
      "title": "what a real call looks like",
      "text": "A real HTTP call needs a library such as requests. To keep this lesson offline, the call is only a comment; the sample response is a string in the code.",
      "code": "# import requests\n# response = requests.get(url, headers=headers, params=params, timeout=10)\n# print(response.status_code, response.json())",
      "line": "A real HTTP call needs a library such as requests"
    },
    "lesson": {
      "lead": "Here is how a real call would be written. It sends the address, headers and parameters and waits for a response. The call stays in a comment so this lesson never touches the network; the sample answer is stored in the code.",
      "steps": [
        "Set the url, headers and params.",
        "Show the real call as a commented line with requests.get.",
        "Read the sample answer string instead so the demo works offline."
      ],
      "code": "url = \"https://api.example.com/weather\"\nparams = {\"city\": \"Lima\", \"units\": \"metric\"}\nheaders = {\"Authorization\": \"Bearer YOUR_KEY\"}\n# import requests\n# response = requests.get(url, headers=headers, params=params, timeout=10)\n# data = response.json()\nimport json\nsample = '{\"city\": \"Lima\", \"temp_c\": 19.5}'\nraw_telegram = json.loads(sample)\nprint(\"request:\", url)\nprint(\"params:\", params)\nprint(\"offline temp_c:\", raw_telegram[\"temp_c\"])",
      "tip": "Commented lines show the real shape without making a request. The sample string lets you learn and test offline.",
      "output": "request: https://api.example.com/weather\nparams: {'city': 'Lima', 'units': 'metric'}\noffline temp_c: 19.5"
    },
    "task": "Set {{v:url}} = {{s:\"https://api.example.com/price\"}}, {{v:params}} = {{s:\"{\\\"item\\\": \\\"cake\\\"}\"}}, {{v:headers}} = {{s:\"{\\\"Authorization\\\": \\\"Bearer DEMO_KEY\\\"}\"}} and {{v:sample}} = {{s:'{\"item\": \"cake\", \"price\": 5.5}'}}. Keep the real call as comments: {{s:\"# import requests\"}} and {{s:\"# response = requests.get(url, headers=headers, params=params, timeout=10)\"}}. Parse sample with {{fn:json.loads}} into {{v:my_tag}}. Print {{s:\"request:\"}} and url, {{s:\"item:\"}} and the item value, then {{s:\"offline price:\"}} and the price value: {{out:request: https://api.example.com/price\\nitem: cake\\noffline price: 5.5}}",
    "expected": "request: https://api.example.com/price\nitem: cake\noffline price: 5.5",
    "hint": "Set url, params, headers and sample, keep the two comment lines, parse sample with json.loads, then print request, item and offline price.",
    "require": {
      "re": /(?=[\s\S]*\burl\s*=\s*["'])(?=[\s\S]*\bparams\s*=\s*\{)(?=[\s\S]*\bheaders\s*=\s*\{)(?=[\s\S]*\bsample\s*=\s*["'])(?=[\s\S]*#\s*import\s+requests)(?=[\s\S]*#\s*response\s*=\s*requests\.get\s*\(\s*url\s*,\s*headers\s*=\s*headers\s*,\s*params\s*=\s*params\s*,\s*timeout\s*=\s*10\s*\))(?=[\s\S]*json\.loads\s*\(\s*sample\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Keep requests.get in a comment and read the sample response with json.loads."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "status code",
    "ref": {
      "title": "reading the status code",
      "text": "Every HTTP response has a status code. 200 means OK; 400 means a bad request; 401 means a missing or wrong key; 404 means not found; 500 means the server failed.",
      "code": "status = 200\nif status == 200:\n    print(\"ok\")\nelse:\n    print(\"request failed:\", status)",
      "line": "Every HTTP response has a status code"
    },
    "lesson": {
      "lead": "Not every answer is a success. The server also sends a status code. 200 means OK. 400, 401, 404 and 500 mean the request failed in different ways. Check the status before you trust the body.",
      "steps": [
        "Store a status code from a sample response.",
        "Check whether it equals 200.",
        "Print ok for 200, or a clear failure message for another code."
      ],
      "code": "status = 200\nprint(\"status:\", status)\nif status == 200:\n    print(\"ok: read the JSON\")\nelse:\n    print(\"request failed with status\", status)\nstatus_bad = 404\nif status_bad == 200:\n    print(\"ok: read the JSON\")\nelse:\n    print(\"request failed with status\", status_bad)",
      "tip": "A 200 status is a promise that the request worked at the HTTP level. The JSON body can still contain an error message.",
      "output": "status: 200\nok: read the JSON\nrequest failed with status 404"
    },
    "task": "Set {{v:status}} to {{n:404}} and print {{s:\"status:\"}} and {{v:status}}. If {{v:status}} equals {{n:200}}, print {{s:\"ok: read the json\"}}; otherwise print {{s:\"request failed:\"}} and {{v:status}}. Output: {{out:status: 404\\nrequest failed: 404}}",
    "expected": "status: 404\nrequest failed: 404",
    "hint": "Set status to 404, print it, then use if status == 200 with an else that prints the failure line.",
    "require": {
      "re": /(?=[\s\S]*status\s*==\s*200)(?=[\s\S]*else\s*:)/,
      "message": "Check the status code against 200 before reading the JSON."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "error message inside JSON",
    "ref": {
      "title": "an error message inside JSON",
      "text": "Some APIs send a 200 status and still report a problem inside the JSON. A common pattern is ok: false with an error object. Check that flag and the error message before you try to read the data you expected.",
      "code": "data = json.loads('{\"ok\": false, \"error\": {\"message\": \"Invalid API key\"}}')\nif data.get(\"ok\") is False:\n    print(data[\"error\"][\"message\"])",
      "line": "Some APIs send a 200 status and still report a problem inside the JSON"
    },
    "lesson": {
      "lead": "Some APIs send a 200 status and still report a problem inside the JSON. A common pattern is ok: false with an error object. Check that flag and the error message before you try to read the data you expected.",
      "steps": [
        "Parse an error answer with ok false and an error message.",
        "Check data.get(\"ok\") is False.",
        "Print the error message from inside the nested error dict."
      ],
      "code": "import json\nraw_postcard = '{\"ok\": false, \"error\": {\"code\": 101, \"message\": \"Invalid API key\"}}'\ndata = json.loads(raw_postcard)\nprint(\"ok:\", data.get(\"ok\"))\nif data.get(\"ok\") is False:\n    print(\"error code:\", data[\"error\"][\"code\"])\n    print(\"error message:\", data[\"error\"][\"message\"])",
      "tip": "Check both the HTTP status and the JSON's own success flag. Error text inside JSON often explains more than the status code.",
      "output": "ok: False\nerror code: 101\nerror message: Invalid API key"
    },
    "task": "Set {{v:my_label}} to {{s:'{\"ok\": false, \"error\": {\"code\": 404, \"message\": \"Town not found\"} }'}}. Parse it into {{v:my_feed}} with {{fn:json.loads}}. Print {{s:\"ok:\"}} and the {{s:\"ok\"}} value from {{fn:data.get}}. If that value is False, print {{s:\"error message:\"}} and the {{s:\"message\"}} inside the {{s:\"error\"}} dict. Output: {{out:ok: false\\nerror message: town not found}}",
    "expected": "ok: false\nerror message: town not found",
    "hint": "Parse my_label, print my_feed.get(\"ok\"), then if my_feed.get(\"ok\") is False print my_feed[\"error\"][\"message\"].",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\.get\s*\(\s*["']ok["']\s*\))(?=[\s\S]*["']error["'])(?=[\s\S]*["']message["'])/,
      "message": "Parse the JSON, check my_feed.get(\"ok\") and print the nested error message."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "check before you use it",
    "ref": {
      "title": "check before you use the answer",
      "text": "get(\"ok\") is not False, then read the field. If any check fails, print the error and do not read the missing data.",
      "code": "if status != 200:\n    print(\"http error\", status)\nelif data.get(\"ok\") is False:\n    print(data[\"error\"][\"message\"])\nelse:\n    print(data[\"value\"])",
      "line": "Get(\"ok\") is not False, then read the field"
    },
    "lesson": {
      "lead": "Now put the checks in front of the read. Check the status first. Parse the JSON. Check its ok flag. Only when both checks pass do you read the field you want. This is how you read an answer you did not expect.",
      "steps": [
        "Define a sample status and JSON text.",
        "Check status == 200 and the ok flag before reading.",
        "Print the value on success, or a clear error on failure."
      ],
      "code": "import json\nstatus = 200\nnext_parcel = '{\"ok\": true, \"value\": 19.5}'\nif status != 200:\n    print(\"http error:\", status)\nelse:\n    data = json.loads(next_parcel)\n    if data.get(\"ok\") is False:\n        print(\"api error:\", data[\"error\"][\"message\"])\n    else:\n        print(\"safe value:\", data[\"value\"])\nbad = '{\"ok\": false, \"error\": {\"message\": \"City not found\"}}'\nif status != 200:\n    print(\"http error:\", status)\nelse:\n    data_bad = json.loads(bad)\n    if data_bad.get(\"ok\") is False:\n        print(\"api error:\", data_bad[\"error\"][\"message\"])\n    else:\n        print(\"safe value:\", data_bad[\"value\"])",
      "tip": "Check the status first, then parse, then check the ok flag. Never read a key that may not exist in an error answer.",
      "output": "safe value: 19.5\napi error: City not found"
    },
    "task": "Set {{v:status}} to {{n:200}} and {{v:my_stream}} to {{s:'{\"ok\": false, \"error\": {\"message\": \"Limit reached\"} }'}}. If {{v:status}} is not {{n:200}}, print {{s:\"http error:\"}} and {{v:status}}. Otherwise parse {{v:my_stream}} with {{fn:json.loads}} into {{v:my_channel}}; if {{fn:data.get}} of {{s:\"ok\"}} is False, print {{s:\"api error:\"}} and the {{s:\"message\"}} inside the {{s:\"error\"}} dict; otherwise print {{s:\"value:\"}} and the {{s:\"value\"}} key. Output: {{out:api error: limit reached}}",
    "expected": "api error: limit reached",
    "hint": "Check status != 200 first; in the else branch parse my_stream, then check my_channel.get(\"ok\") is False and print the nested message.",
    "require": {
      "re": /(?=[\s\S]*status\s*!=\s*200)(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\.get\s*\(\s*["']ok["']\s*\))(?=[\s\S]*["']error["'])/,
      "message": "Check the status, parse the JSON, check the ok flag and print the error message."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "rate check with header",
    "intro": "No new words. Check your own API request parts and read the reply by status.",
    "task": "Set {{v:base}} = {{s:\"https://api.example.com/rates\"}}, {{v:symbols}} = {{s:\"USD,EUR\"}}, {{v:auth}} = {{s:\"{\\\"X-API-Key\\\": \\\"DEMO_KEY\\\"}\"}}, {{v:code}} = {{n:200}} and {{v:body}} = {{s:'{\"ok\": true, \"rate\": 0.92}'}}. Print {{s:\"address:\"}} and base, {{s:\"symbols:\"}} and symbols, and {{s:\"header name:\"}} and the first auth key in lowercase. Keep comments {{s:\"# import requests\"}} and {{s:\"# reply = requests.get(base, headers=auth, params=params, timeout=10)\"}}. If code == 200, parse body with {{fn:json.loads}} into data; if {{fn:data.get}} of {{s:\"ok\"}} is true print {{s:\"rate:\"}} and the rate value, else print {{s:\"api error:\"}} and the message in {{s:\"error\"}}. Otherwise print {{s:\"body kept as text:\"}} and body, then {{s:\"http error:\"}} and code: {{out:address: https://api.example.com/rates\\nsymbols: USD,EUR\\nheader name: x-api-key\\nrate: 0.92}}",
    "expected": "address: https://api.example.com/rates\nsymbols: usd,eur\nheader name: x-api-key\nrate: 0.92",
    "require": {
      "re": /(?=[\s\S]*\bbase\s*=\s*["'])(?=[\s\S]*\bsymbols\s*=\s*["'])(?=[\s\S]*\bauth\s*=\s*\{)(?=[\s\S]*\bcode\s*=\s*\d+)(?=[\s\S]*\bbody\s*=\s*["'])(?=[\s\S]*#\s*import\s+requests)(?=[\s\S]*#\s*reply\s*=\s*requests\.get\s*\()(?=[\s\S]*code\s*==\s*200)(?=[\s\S]*json\.loads\s*\(\s*body\s*\))(?=[\s\S]*\.get\s*\(\s*["']ok["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Show the request parts, keep requests.get commented, and check the status and ok flag before reading."
    },
    "hint": "Set base, symbols, auth, code and body, print the request parts and comment the real call, then branch on code and data.get(\"ok\") before printing rate or errors."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: ask and check",
    "ref": {
      "title": "ask and check",
      "text": "Every API call follows four steps: ask, check, read, save. Step 1 ask: set the address, parameters and key.",
      "code": "# 1 ask: url, params, headers\n# 2 check: status == 200 and data.get(\"ok\") is not False",
      "line": "Every API call follows four steps: ask, check, read, save"
    },
    "lesson": {
      "lead": "Recap the first two steps of any call. Ask means prepare the address, parameters and key. Check means look at the status code and the error field inside the JSON. Do those before you read any data.",
      "steps": [
        "Write the request parts: address, parameters and a placeholder key.",
        "Check a sample status code.",
        "Check a sample JSON ok flag and print the result of both checks."
      ],
      "code": "import json\nurl = \"https://api.example.com/price\"\nparams = {\"item\": \"quince\"}\nheaders = {\"Authorization\": \"Bearer YOUR_KEY\"}\nstatus = 200\nsample = '{\"ok\": true, \"price\": 1.2}'\ndata = json.loads(sample)\nprint(\"ask:\", url, params)\nprint(\"check status:\", status == 200)\nprint(\"check ok flag:\", data.get(\"ok\") is not False)\nprint(\"safe to read:\", status == 200 and data.get(\"ok\") is not False)",
      "tip": "Ask and check come before reading. If either check fails, print the error and stop.",
      "output": "ask: https://api.example.com/price {'item': 'quince'}\ncheck status: True\ncheck ok flag: True\nsafe to read: True"
    },
    "task": "Set {{v:url}} = {{s:\"https://api.example.com/weather\"}}, {{v:params}} = {{s:\"{\\\"city\\\": \\\"Oslo\\\"}\"}}, {{v:headers}} = {{s:\"{\\\"Authorization\\\": \\\"Bearer DEMO_KEY\\\"}\"}}, {{v:status}} = {{n:200}} and {{v:sample}} = {{s:'{\"ok\": true, \"temp_c\": 8.5}'}}. Parse sample into {{v:my_wire}} with {{fn:json.loads}}. Print {{s:\"ask:\"}} with url and params, then {{s:\"check status:\"}} with whether status equals 200, {{s:\"check ok:\"}} with whether {{fn:data.get}} of {{s:\"ok\"}} is not False, and {{s:\"safe to read:\"}} with whether both checks are true: {{out:ask: https://api.example.com/weather {'city': 'Oslo'}\\ncheck status: True\\ncheck ok: True\\nsafe to read: True}}",
    "expected": "ask: https://api.example.com/weather {'city': 'oslo'}\ncheck status: true\ncheck ok: true\nsafe to read: true",
    "hint": "Set url, params, headers, status and sample, parse sample, compare status to 200 and data.get(\"ok\") is not False, then print the ask and both checks.",
    "require": {
      "re": /(?=[\s\S]*\burl\s*=\s*["'])(?=[\s\S]*\bparams\s*=\s*\{)(?=[\s\S]*\bheaders\s*=\s*\{)(?=[\s\S]*\bstatus\s*=\s*\d+)(?=[\s\S]*\bsample\s*=\s*["'])(?=[\s\S]*json\.loads\s*\(\s*sample\s*\))(?=[\s\S]*status\s*==\s*200)(?=[\s\S]*\.get\s*\(\s*["']ok["']\s*\)\s+is\s+not\s+False)(?=[\s\S]*print\s*\()/,
      "message": "Show the request parts, parse the sample, and check status and ok."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: read and save",
    "ref": {
      "title": "read and save",
      "text": "load, walk down the keys with brackets or get, and pull out the field you need. Step 4 save: write the JSON text to a file so the next run can use the cache with no internet.",
      "code": "with open(\"recap-cache.json\", \"w\", encoding=\"utf-8\") as next_signal:\n    next_signal.write(json.dumps(data, indent=2))",
      "line": "Load, walk down the keys with brackets or get, and pull out the field you need"
    },
    "lesson": {
      "lead": "Recap the last two steps. Read means parse the JSON and walk down to the value you need, using get for keys that may be missing. Save means write the response to a file so you can use it again later without a network call.",
      "steps": [
        "Parse a nested sample answer with json.loads.",
        "Read one nested value and a safe default with get.",
        "Save the data to recap.json with indent=2, then load it back and print a value."
      ],
      "code": "import json\nnext_payload = '{\"ok\": true, \"main\": {\"temp_c\": 19.5}, \"city\": \"Lima\"}'\ndata = json.loads(next_payload)\ntemp = data[\"main\"][\"temp_c\"]\nwind = data.get(\"wind_kmh\", 0)\nwith open(\"recap.json\", \"w\", encoding=\"utf-8\") as next_message:\n    next_message.write(json.dumps(data, indent=2))\nwith open(\"recap.json\", \"r\", encoding=\"utf-8\") as next_message:\n    again = json.load(next_message)\nprint(\"read temp:\", temp)\nprint(\"read wind:\", wind)\nprint(\"saved city:\", again[\"city\"])",
      "tip": "Read uses the parsed data; save writes text. Load the saved file to prove that the cache holds the same values.",
      "output": "read temp: 19.5\nread wind: 0\nsaved city: Lima"
    },
    "task": "Set {{v:my_cable}} to {{s:'{\"ok\": true, \"main\": {\"temp_c\": 7.5}, \"town\": \"Oslo\"}'}}. Parse it into {{v:my_pipe}} with {{fn:json.loads}}. Set {{v:my_relay}} to the {{s:\"temp_c\"}} value inside {{s:\"main\"}} and {{v:wind}} to {{fn:data.get}} of {{s:\"wind_kmh\"}} with default {{n:0}}. Write my_pipe to {{s:\"recap_task.json\"}} with {{fn:json.dumps}} using indent {{n:2}}, then load it into {{v:again}} with {{fn:json.load}}. Print {{s:\"read temp:\"}} and my_relay, {{s:\"read wind:\"}} and wind, then {{s:\"saved town:\"}} and the town value from again: {{out:read temp: 7.5\\nread wind: 0\\nsaved town: Oslo}}",
    "expected": "read temp: 7.5\nread wind: 0\nsaved town: oslo",
    "hint": "Set my_cable, parse it, read main temp_c and get wind_kmh with default 0, save with indent=2, load into again and print the three values.",
    "require": {
      "re": /(?=[\s\S]*\bmy_cable\s*=\s*["'])(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*\[["']main["']\]\s*\[\s*["']temp_c["']\s*\])(?=[\s\S]*\.get\s*\(\s*["']wind_kmh["']\s*,\s*0\s*\))(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*open\s*\(\s*["']recap_task\.json["']\s*,\s*["']r["'])(?=[\s\S]*json\.load\s*\()(?=[\s\S]*again\s*\[\s*["']town["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Parse, read the nested value and default, save to file, load back and print."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: the four steps",
    "ref": {
      "title": "ask, check, read, save",
      "text": "Put all four steps together on one offline sample. Prepare the request, check the status and ok flag, read a value by key, then save the response to a file. Print one line for each step.",
      "code": "# ask -> check -> read -> save",
      "line": "Put all four steps together on one offline sample"
    },
    "lesson": {
      "lead": "Put all four steps together on one offline sample. Prepare the request, check the status and ok flag, read a value by key, then save the response to a file. Print one line for each step.",
      "steps": [
        "Ask: set the address, params and headers.",
        "Check: status 200 and ok flag not false.",
        "Read: parse JSON and get a field. Save: write cache and load it back."
      ],
      "code": "import json\nurl = \"https://api.example.com/weather\"\nparams = {\"city\": \"Lima\"}\nheaders = {\"Authorization\": \"Bearer YOUR_KEY\"}\nstatus = 200\nnext_pulse = '{\"ok\": true, \"main\": {\"temp_c\": 19.5}}'\nprint(\"1 ask:\", url, params)\nok = status == 200\ndata = json.loads(next_pulse)\nsafe = ok and data.get(\"ok\") is not False\nprint(\"2 check:\", safe)\nif safe:\n    print(\"3 read:\", data[\"main\"][\"temp_c\"])\n    with open(\"recap-cache.json\", \"w\", encoding=\"utf-8\") as next_reply:\n        next_reply.write(json.dumps(data, indent=2))\n    with open(\"recap-cache.json\", \"r\", encoding=\"utf-8\") as next_reply:\n        saved = json.load(next_reply)\n    print(\"4 save:\", saved[\"main\"][\"temp_c\"])",
      "tip": "Ask, check, read, save. The same four steps work for any API response, and sample responses let you practice offline.",
      "output": "1 ask: https://api.example.com/weather {'city': 'Lima'}\n2 check: True\n3 read: 19.5\n4 save: 19.5"
    },
    "task": "Set {{v:url}} to {{s:\"https://api.example.com/price\"}}, {{v:params}} to a dict with {{s:\"item\"}} set to {{s:\"bread\"}}, {{v:headers}} to a dict with {{s:\"Authorization\"}} set to {{s:\"Bearer DEMO_KEY\"}}, {{v:status}} to {{n:200}}, and {{v:my_probe}} to {{s:'{\"ok\": true, \"price\": 3.5}'}}. Print {{s:\"1 ask:\"}}, {{v:url}} and {{v:params}}. Parse {{v:my_probe}} into {{v:my_datagram}} with {{fn:json.loads}} and set {{v:safe}} to whether {{v:status}} equals {{n:200}} and {{fn:data.get}} of {{s:\"ok\"}} is not False. Print {{s:\"2 check:\"}} and {{v:safe}}. If {{v:safe}} is true, print {{s:\"3 read:\"}} and the {{s:\"price\"}} value, save {{v:my_datagram}} to {{s:\"recap-task.json\"}} with {{fn:json.dumps}} using indent {{n:2}}, load the file into {{v:saved}} with {{fn:json.load}}, and print {{s:\"4 save:\"}} and the {{s:\"price\"}} value from {{v:saved}}. Output: {{out:1 ask: https://api.example.com/price {'item': 'bread'}\\n2 check: true\\n3 read: 3.5\\n4 save: 3.5}}",
    "expected": "1 ask: https://api.example.com/price {'item': 'bread'}\n2 check: true\n3 read: 3.5\n4 save: 3.5",
    "hint": "Set the request and sample, parse my_probe, compute safe, then print ask, check, read and save lines using the cache file.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*json\.load\s*\()(?=[\s\S]*"1 ask:")(?=[\s\S]*"4 save:")/,
      "message": "Print the four steps and use json.loads, json.dumps and json.load."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "library cache report",
    "intro": "No new words. Report on your own library reply, table, cache file and error.",
    "task": "Set {{v:reply}} = {{s:'{\"ok\": true, \"library\": {\"city\": \"Leeds\"}, \"loans\": [{\"title\": \"Atlas\", \"days\": 5}, {\"title\": \"Poems\", \"days\": 12}]}'}} and {{v:cut}} = {{n:7}}. Import {{v:json}} and {{v:pandas}} as {{v:pd}}. Parse reply with {{fn:json.loads}}, get {{s:\"fine\"}} or {{n:0}}, print {{s:\"city:\"}} with the city in {{s:\"library\"}} and {{s:\"fine:\"}} with fine. Make a DataFrame from {{s:\"loans\"}}, print it. Print {{s:\"mean days:\"}} rounded to {{n:1}} place, {{s:\"long loans:\"}} with the count above cut, and {{s:\"json:\"}} with {{fn:df.to_json}} orient {{s:\"records\"}}. Save data to {{s:\"library_cache.json\"}} with {{fn:json.dumps}} indent {{n:2}}, load with {{fn:json.load}}, print {{s:\"saved city:\"}} and its city. Set {{v:bad_text}} = {{s:'{\"ok\": false, \"error\": {\"message\": \"card expired\"}}'}} and parse it; if {{fn:bad.get}} of {{s:\"ok\"}} is false print {{s:\"api error:\"}} and the message. Print {{s:\"all done\"}}: {{out:city: Leeds\\nfine: 0\\ntitle days\\n0 Atlas 5\\n1 Poems 12\\nmean days: 8.5\\nlong loans: 1\\njson: [{\"title\":\"Atlas\",\"days\":5},{\"title\":\"Poems\",\"days\":12}]\\nsaved city: Leeds\\napi error: card expired\\nall done}}",
    "expected": "city: leeds\nfine: 0\ntitle days\n0 atlas 5\n1 poems 12\nmean days: 8.5\nlong loans: 1\njson: [{\"title\":\"atlas\",\"days\":5},{\"title\":\"poems\",\"days\":12}]\nsaved city: leeds\napi error: card expired\nall done",
    "require": {
      "re": /(?=[\s\S]*\breply\s*=\s*["'])(?=[\s\S]*\bcut\s*=\s*\d+)(?=[\s\S]*import\s+json)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\.get\s*\(\s*["']fine["']\s*,\s*0\s*\))(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*>\s*cut)(?=[\s\S]*\.to_json\s*\(\s*orient\s*=\s*["']records["'])(?=[\s\S]*open\s*\(\s*["']library_cache\.json["']\s*,\s*["']w["'])(?=[\s\S]*json\.dumps\s*\([^)]*indent\s*=\s*2)(?=[\s\S]*open\s*\(\s*["']library_cache\.json["']\s*,\s*["']r["'])(?=[\s\S]*json\.load\s*\()(?=[\s\S]*\bbad_text\s*=\s*["'])(?=[\s\S]*\.get\s*\(\s*["']ok["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use JSON parsing, a DataFrame, JSON records, a saved cache file and the error check."
    },
    "hint": "Set reply and cut, parse with json.loads, read city and fine, build the DataFrame and print its stats and records, save and load library_cache.json, then parse bad_text and check ok is false."
  }
];
