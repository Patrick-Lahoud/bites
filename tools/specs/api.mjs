// Build 204 logic specs: api (branching items).
export const SPECS = [
  {
    key: "api:33",
    cases: [
      { set: { status: 200 }, label: "status = 200" },
      { set: { status: 500 }, label: "status = 500" }
    ],
    good: [
      'status = 404\nprint("status:", status)\nif status == 200:\n    print("ok: read the json")\nelse:\n    print("request failed:", status)'
    ],
    bad: [
      {
        name: "only works for 404",
        code: 'status = 404\nprint("status:", status)\nif status == 200 and status == 404:\n    print("ok: read the json")\nelse:\n    print("request failed:", status)'
      }
    ]
  },
  {
    key: "api:26",
    cases: [
      {
        set: {
          my_pulse:
            '{"results": [{"name": "a", "price": 3.0}, {"name": "b", "price": 1.0}, {"name": "c", "price": 4.5}, {"name": "d", "price": 2.9}]}'
        },
        label: "prices 3.0, 1.0, 4.5 and 2.9"
      },
      {
        set: {
          my_pulse:
            '{"results": [{"name": "tea", "price": 2.5}, {"name": "cake", "price": 3.0}, {"name": "soup", "price": 0.5}]}'
        },
        label: "prices 2.5, 3.0 and 0.5"
      }
    ],
    good: [
      [
        "import json",
        "import pandas as pd",
        "my_pulse = '{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}, {\"name\": \"water\", \"price\": 1.5}]}'",
        "my_ping = pd.DataFrame(json.loads(my_pulse)[\"results\"])",
        "pricey = my_ping[my_ping[\"price\"] >= 3]",
        "print(\"at least three:\", len(pricey))",
        "print(pricey)"
      ].join("\n"),
      [
        "import json",
        "import pandas as pd",
        "my_pulse = '{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}, {\"name\": \"water\", \"price\": 1.5}]}'",
        "my_ping = pd.DataFrame(json.loads(my_pulse)[\"results\"])",
        "pricey = my_ping[my_ping[\"price\"] >= 3.0]",
        "flag = 3 >= 3",
        "print(\"at least three:\", len(pricey))",
        "print(pricey)"
      ].join("\n")
    ],
    bad: [
      {
        name: "keeps prices of 2.5 and up (>= 2.5)",
        code: [
          "import json",
          "import pandas as pd",
          "my_pulse = '{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}, {\"name\": \"water\", \"price\": 1.5}]}'",
          "my_ping = pd.DataFrame(json.loads(my_pulse)[\"results\"])",
          "ok = 3 >= 3",
          "pricey = my_ping[my_ping[\"price\"] >= 2.5]",
          "print(\"at least three:\", len(pricey))",
          "print(pricey)"
        ].join("\n")
      },
      {
        name: "takes rows 1 and 2 by position instead of by price",
        code: [
          "import json",
          "import pandas as pd",
          "my_pulse = '{\"results\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\", \"price\": 5.5}, {\"name\": \"juice\", \"price\": 3.0}, {\"name\": \"water\", \"price\": 1.5}]}'",
          "my_ping = pd.DataFrame(json.loads(my_pulse)[\"results\"])",
          "ok = 3 >= 3",
          "pricey = my_ping.iloc[[1, 2]]",
          "print(\"at least three:\", len(pricey))",
          "print(pricey)"
        ].join("\n")
      }
    ]
  },
  {
    key: "api:34",
    cases: [
      { set: { my_label: '{"ok": true, "value": 42}' }, label: '{"ok": true, "value": 42}' },
      { set: { my_label: '{"ok": false, "error": {"code": 500, "message": "Town closed"} }' }, label: 'a different error message' }
    ],
    good: [
      [
        "import json",
        "my_label = '{\"ok\": false, \"error\": {\"code\": 404, \"message\": \"Town not found\"} }'",
        "my_feed = json.loads(my_label)",
        "print(\"ok:\", my_feed.get(\"ok\"))",
        "if my_feed.get(\"ok\") is False:",
        "    print(\"error message:\", my_feed[\"error\"][\"message\"])"
      ].join("\n")
    ],
    bad: [
      {
        name: "always prints the error message",
        code: [
          "import json",
          "my_label = '{\"ok\": false, \"error\": {\"code\": 404, \"message\": \"Town not found\"} }'",
          "my_feed = json.loads(my_label)",
          "print(\"ok:\", my_feed.get(\"ok\"))",
          "if True:",
          "    print(\"error message:\", my_feed[\"error\"][\"message\"])"
        ].join("\n")
      },
      {
        name: "prints the default message every time",
        code: [
          "import json",
          "my_label = '{\"ok\": false, \"error\": {\"code\": 404, \"message\": \"Town not found\"} }'",
          "my_feed = json.loads(my_label)",
          "print(\"ok:\", my_feed.get(\"ok\"))",
          "if my_feed.get(\"ok\") is False:",
          "    print(\"error message:\", \"Town not found\")"
        ].join("\n")
      }
    ]
  },
  {
    key: "api:35",
    cases: [
      { set: { status: 500 }, label: "status = 500 (http error)" },
      { set: { my_stream: '{"ok": true, "value": 7}' }, label: "ok true with a value" },
      { set: { status: 404, my_stream: '{"ok": true, "value": 7}' }, label: "status = 404 with a good body" }
    ],
    good: [
      [
        "import json",
        "status = 200",
        "my_stream = '{\"ok\": false, \"error\": {\"message\": \"Limit reached\"} }'",
        "if status != 200:",
        "    print(\"http error:\", status)",
        "else:",
        "    my_channel = json.loads(my_stream)",
        "    if my_channel.get(\"ok\") is False:",
        "        print(\"api error:\", my_channel[\"error\"][\"message\"])",
        "    else:",
        "        print(\"value:\", my_channel[\"value\"])"
      ].join("\n")
    ],
    bad: [
      {
        name: "always prints 404 for an http error",
        code: [
          "import json",
          "status = 200",
          "my_stream = '{\"ok\": false, \"error\": {\"message\": \"Limit reached\"} }'",
          "if status != 200:",
          "    print(\"http error:\", 404)",
          "else:",
          "    my_channel = json.loads(my_stream)",
          "    if my_channel.get(\"ok\") is False:",
          "        print(\"api error:\", my_channel[\"error\"][\"message\"])",
          "    else:",
          "        print(\"value:\", my_channel[\"value\"])"
        ].join("\n")
      },
      {
        name: "ignores the ok flag and always reads the error",
        code: [
          "import json",
          "status = 200",
          "my_stream = '{\"ok\": false, \"error\": {\"message\": \"Limit reached\"} }'",
          "if status != 200:",
          "    print(\"http error:\", status)",
          "else:",
          "    my_channel = json.loads(my_stream)",
          "    if my_channel.get(\"ok\") is False or True:",
          "        print(\"api error:\", my_channel[\"error\"][\"message\"])",
          "    else:",
          "        print(\"value:\", my_channel[\"value\"])"
        ].join("\n")
      }
    ]
  },
  {
    key: "api:39",
    cases: [
      { set: { status: 500 }, label: "status = 500 (not safe)" },
      { set: { my_probe: '{"ok": true, "price": 7.25}' }, label: '{"ok": true, "price": 7.25}' },
      { set: { my_probe: '{"ok": false, "price": 7.25}' }, label: '{"ok": false, "price": 7.25}' },
      { set: { my_probe: '{"price": 4.0}' }, label: '{"price": 4.0} (no ok key)' }
    ],
    good: [
      [
        "import json",
        "url = \"https://api.example.com/price\"",
        "params = {\"item\": \"bread\"}",
        "headers = {\"Authorization\": \"Bearer DEMO_KEY\"}",
        "status = 200",
        "my_probe = '{\"ok\": true, \"price\": 3.5}'",
        "print(\"1 ask:\", url, params)",
        "my_datagram = json.loads(my_probe)",
        "safe = status == 200 and my_datagram.get(\"ok\") is not False",
        "print(\"2 check:\", safe)",
        "if safe:",
        "    print(\"3 read:\", my_datagram[\"price\"])",
        "    with open(\"recap-task.json\", \"w\") as fh:",
        "        fh.write(json.dumps(my_datagram, indent=2))",
        "    with open(\"recap-task.json\") as fh:",
        "        saved = json.load(fh)",
        "    print(\"4 save:\", saved[\"price\"])"
      ].join("\n")
    ],
    bad: [
      {
        name: "checks only the status, not the ok flag",
        code: [
          "import json",
          "url = \"https://api.example.com/price\"",
          "params = {\"item\": \"bread\"}",
          "headers = {\"Authorization\": \"Bearer DEMO_KEY\"}",
          "status = 200",
          "my_probe = '{\"ok\": true, \"price\": 3.5}'",
          "print(\"1 ask:\", url, params)",
          "my_datagram = json.loads(my_probe)",
          "safe = status == 200",
          "print(\"2 check:\", safe)",
          "if safe:",
          "    print(\"3 read:\", my_datagram[\"price\"])",
          "    with open(\"recap-task.json\", \"w\") as fh:",
          "        fh.write(json.dumps(my_datagram, indent=2))",
          "    with open(\"recap-task.json\") as fh:",
          "        saved = json.load(fh)",
          "    print(\"4 save:\", saved[\"price\"])"
        ].join("\n")
      },
      {
        name: "prints the default price 3.5 every time",
        code: [
          "import json",
          "url = \"https://api.example.com/price\"",
          "params = {\"item\": \"bread\"}",
          "headers = {\"Authorization\": \"Bearer DEMO_KEY\"}",
          "status = 200",
          "my_probe = '{\"ok\": true, \"price\": 3.5}'",
          "print(\"1 ask:\", url, params)",
          "my_datagram = json.loads(my_probe)",
          "safe = status == 200 and my_datagram.get(\"ok\") is not False",
          "print(\"2 check:\", safe)",
          "if safe:",
          "    print(\"3 read:\", 3.5)",
          "    with open(\"recap-task.json\", \"w\") as fh:",
          "        fh.write(json.dumps({\"ok\": True, \"price\": 3.5}, indent=2))",
          "    with open(\"recap-task.json\") as fh:",
          "        saved = json.load(fh)",
          "    print(\"4 save:\", saved[\"price\"])"
        ].join("\n")
      }
    ]
  }
];

const NEW_API = [
  {
    key: "api:7",
    cases: [
      { set: { dispatch: '{"town": "Leeds", "rain": 7}' }, label: 'dispatch has town Leeds' },
      { set: { dispatch: '{"town": "Hull", "rain": 0}' }, label: 'dispatch has town Hull' }
    ],
    good: [
      'import json\ndispatch = \'{"town": "Norwich", "rain": 4}\'\nbeacon = json.loads(dispatch)\nprint("town:", beacon["town"])\nprint("type:", type(beacon).__name__)',
      'import json\ndispatch = \'{"town": "Norwich", "rain": 4}\'\nbeacon = json.loads(dispatch)\nprint("town:", beacon.get("town"))\nprint("type:", type(beacon).__name__)'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\ndispatch = \'{"town": "Norwich", "rain": 4}\'\nbeacon = json.loads(dispatch)\nprint("town: Norwich")\nprint("type: dict")' }]
  },
  {
    key: "api:8",
    cases: [
      { set: { signal: '{"town": "Leeds", "rain": 9, "wind": 3}' }, label: 'signal has rain 9 and wind 3' },
      { set: { signal: '{"town": "Hull", "rain": 0, "wind": 15}' }, label: 'signal has rain 0 and wind 15' }
    ],
    good: [
      'import json\nsignal = \'{"town": "Exeter", "rain": 4, "wind": 12}\'\npulse = json.loads(signal)\nprint("rain:", pulse["rain"])\nprint("wind:", pulse["wind"])'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nsignal = \'{"town": "Exeter", "rain": 4, "wind": 12}\'\npulse = json.loads(signal)\n_a = pulse["rain"]\n_b = pulse["wind"]\nprint("rain: 4")\nprint("wind: 12")' }]
  },
  {
    key: "api:9",
    cases: [
      { set: { ping: '{"town": {"name": "Leeds", "region": "West"}, "main": {"temp_c": 9.5, "rain": 1} }' }, label: 'ping has town Leeds and rain 1' },
      { set: { ping: '{"town": {"name": "Hull", "region": "East"}, "main": {"temp_c": 2.0, "rain": 8} }' }, label: 'ping has town Hull and rain 8' }
    ],
    good: [
      'import json\nping = \'{"town": {"name": "Durham", "region": "Yorkshire"}, "main": {"temp_c": 9.5, "rain": 4} }\'\nreply = json.loads(ping)\nprint("town:", reply["town"]["name"])\nprint("region:", reply["town"]["region"])\nprint("rain:", reply["main"]["rain"])'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nping = \'{"town": {"name": "Durham", "region": "Yorkshire"}, "main": {"temp_c": 9.5, "rain": 4} }\'\nreply = json.loads(ping)\n_a = reply["town"]["name"]\n_b = reply["main"]["rain"]\nprint("town: Durham")\nprint("region: yorkshire")\nprint("rain: 4")' }]
  },
  {
    key: "api:10",
    cases: [
      { set: { receipt: '{"town": "Leeds", "days": [{"sky": "cloud"}, {"sky": "sun"}]}' }, label: 'receipt days cloud then sun' },
      { set: { receipt: '{"town": "Hull", "days": [{"sky": "fog"}, {"sky": "storm"}]}' }, label: 'receipt days fog then storm' }
    ],
    good: [
      'import json\nreceipt = \'{"town": "Chester", "days": [{"sky": "sun"}, {"sky": "rain"}]}\'\nticket = json.loads(receipt)\nprint("first:", ticket["days"][0]["sky"])\nprint("second:", ticket["days"][1]["sky"])'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nreceipt = \'{"town": "Chester", "days": [{"sky": "sun"}, {"sky": "rain"}]}\'\nticket = json.loads(receipt)\n_a = ticket["days"][0]["sky"]\n_b = ticket["days"][1]["sky"]\nprint("first: sun")\nprint("second: rain")' }]
  },
  {
    key: "api:11",
    cases: [
      { set: { token: '{"town": "Leeds", "rain": 9}' }, label: 'token has rain 9 and no snow' },
      { set: { token: '{"town": "Hull", "snow": 3, "rain": 1}' }, label: 'token has snow 3 and rain 1' }
    ],
    good: [
      'import json\ntoken = \'{"town": "Bath", "rain": 4}\'\nbadge = json.loads(token)\nprint("snow:", badge.get("snow", 0))\nprint("rain:", badge.get("rain", 0))'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\ntoken = \'{"town": "Bath", "rain": 4}\'\nbadge = json.loads(token)\n_a = badge.get("snow", 0)\n_b = badge.get("rain", 0)\nprint("snow: 0")\nprint("rain: 4")' }]
  },
  {
    key: "api:13",
    cases: [
      { set: { tag: '{"results": [{"name": "soup", "price": 4.5}, {"name": "bun", "price": 1.0}]}' }, label: 'tag has soup and bun' },
      { set: { tag: '{"results": [{"name": "pie", "price": 3.25}]}' }, label: 'tag has one pie' }
    ],
    good: [
      'import json\ntag = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}]}\'\nlabel = json.loads(tag)\nfeed = label["results"]\nfor row in feed:\n    print("item:", row["name"])\n    print("price:", row["price"])'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\ntag = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}]}\'\nlabel = json.loads(tag)\nfeed = label["results"]\nfor row in feed:\n    _ = row["name"]\n    _ = row["price"]\nprint("item: tea")\nprint("price: 2.0")\nprint("item: cake")\nprint("price: 5.5")' }]
  },
  {
    key: "api:14",
    cases: [
      { set: { stream: '{"results": [{"name": "soup", "price": 4.5}, {"name": "bun", "price": 1.0}]}' }, label: 'stream has two items' },
      { set: { stream: '{"results": [{"name": "pie", "price": 3.25}]}' }, label: 'stream has one item' }
    ],
    good: [
      'import json\nstream = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\nchannel = json.loads(stream)\nwire = channel["results"]\nfor row in wire:\n    print("item:", row["name"])\nprint("count:", len(wire))'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nstream = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\nchannel = json.loads(stream)\nwire = channel["results"]\nfor row in wire:\n    _ = row["name"]\n_n = len(wire)\nprint("item: tea")\nprint("item: cake")\nprint("item: juice")\nprint("count: 3")' }]
  },
  {
    key: "api:15",
    cases: [
      { set: { cable: { town: "Leeds", rain: 9, wet: false } }, label: 'cable has town Leeds' },
      { set: { cable: { town: "Hull", rain: 0, wet: true } }, label: 'cable has town Hull' }
    ],
    good: [
      'import json\ncable = {"town": "Carlisle", "rain": 4, "wet": True}\npipe = json.dumps(cable)\n_kind = type(pipe)\nprint("text:", pipe)\nprint("type:", type(pipe).__name__)'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\ncable = {"town": "Carlisle", "rain": 4, "wet": True}\npipe = json.dumps(cable)\n_kind = type(pipe)\nprint("text: {\\"town\\": \\"Carlisle\\", \\"rain\\": 4, \\"wet\\": true}")\nprint("type: str")' }]
  },
  {
    key: "api:16",
    cases: [
      { set: { relay: { town: { name: "Leeds", region: "West" }, ok: false } }, label: 'relay has town Leeds' },
      { set: { relay: { town: { name: "Hull", region: "East" }, ok: true } }, label: 'relay has town Hull' }
    ],
    good: [
      'import json\nrelay = {"town": {"name": "Lincoln", "region": "Yorkshire"}, "ok": True}\nprobe = json.dumps(relay, indent=2)\n_n = len(probe.splitlines())\nprint(probe)\nprint("lines:", len(probe.splitlines()))'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nrelay = {"town": {"name": "Lincoln", "region": "Yorkshire"}, "ok": True}\nprobe = json.dumps(relay, indent=2)\n_n = len(probe.splitlines())\nprint("{\\n\\"town\\": {\\n\\"name\\": \\"Lincoln\\",\\n\\"region\\": \\"Yorkshire\\"\\n},\\n\\"ok\\": true\\n}")\nprint("lines: 7")' }]
  },
  {
    key: "api:17",
    cases: [
      { set: { datagram: { town: "Leeds", rain: 9 } }, label: 'datagram has town Leeds' },
      { set: { datagram: { town: "Hull", rain: 0 } }, label: 'datagram has town Hull' }
    ],
    good: [
      'import json\ndatagram = {"town": "Derby", "rain": 4}\ntelegram = json.dumps(datagram)\nback = json.loads(telegram)\n_rain = back["rain"]\nprint("as text:", telegram)\nprint("back:", back)\nprint("rain:", back["rain"])'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\ndatagram = {"town": "Derby", "rain": 4}\ntelegram = json.dumps(datagram)\nback = json.loads(telegram)\n_rain = back["rain"]\nprint("as text: {\\"town\\": \\"Derby\\", \\"rain\\": 4}")\nprint("back: {\'town\': \'Derby\', \'rain\': 4}")\nprint("rain: 4")' }]
  },
  {
    key: "api:23",
    cases: [
      { set: { my_message: '{"results": [{"name": "soup", "price": 4.5}, {"name": "bun", "price": 1.0}]}' }, label: 'my_message has soup and bun' },
      { set: { my_message: '{"results": [{"name": "pie", "price": 3.25}]}' }, label: 'my_message has one pie' }
    ],
    good: [
      'import json\nimport pandas as pd\nmy_message = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\ndata = json.loads(my_message)\nmy_dispatch = pd.DataFrame(data["results"])\nprint(my_dispatch)\nprint("columns:", list(my_dispatch.columns))\nprint("rows:", len(my_dispatch))'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nimport pandas as pd\nmy_message = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\ndata = json.loads(my_message)\nmy_dispatch = pd.DataFrame(data["results"])\n_cols = my_dispatch.columns\nprint("name price")\nprint("0 tea 2.0")\nprint("1 cake 5.5")\nprint("2 juice 3.0")\nprint("columns: [\'name\', \'price\']")\nprint("rows: 3")' }]
  },
  {
    key: "api:25",
    cases: [
      { set: { my_beacon: '{"results": [{"name": "soup", "price": 4.5}, {"name": "bun", "price": 1.0}]}' }, label: 'my_beacon has two prices' },
      { set: { my_beacon: '{"results": [{"name": "pie", "price": 3.25}]}' }, label: 'my_beacon has one price' }
    ],
    good: [
      'import json\nimport pandas as pd\nmy_beacon = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\ndata = json.loads(my_beacon)\nmy_signal = pd.DataFrame(data["results"])\nprint("mean price:", round(my_signal["price"].mean(), 2))\nprint("rows:", len(my_signal))'
    ],
    bad: [{ name: "hardcodes the default answer", code: 'import json\nimport pandas as pd\nmy_beacon = \'{"results": [{"name": "tea", "price": 2.0}, {"name": "cake", "price": 5.5}, {"name": "juice", "price": 3.0}]}\'\ndata = json.loads(my_beacon)\nmy_signal = pd.DataFrame(data["results"])\n_m = round(my_signal["price"].mean(), 2)\nprint("mean price: 3.5")\nprint("rows: 3")' }]
  }
];

const _apiIdx = SPECS.findIndex((x) => x.key === "api:33");
SPECS.splice(0, 0, ...NEW_API);

const NEW_API2 = [
  {
    key: "api:1",
    cases: [
      { set: { url: "https://api.example.com/weather?city=Oslo", answer: '{"city": "Oslo", "temp_c": 4.0}' }, label: 'Oslo request and answer' },
      { set: { url: "https://api.example.com/weather?city=Hull", answer: '{"city": "Hull", "temp_c": 11.5}' }, label: 'Hull request and answer' }
    ],
    good: ['url = "https://api.example.com/weather?city=Lima"\nanswer = \'{"city": "Lima", "temp_c": 19.5}\'\nprint("ask:", url)\nprint("got:", answer)'],
    bad: [{ name: "hardcodes the default text", code: 'url = "https://api.example.com/weather?city=Lima"\nanswer = \'{"city": "Lima", "temp_c": 19.5}\'\nprint("ask: https://api.example.com/weather?city=lima")\nprint("got: {\\"city\\": \\"lima\\", \\"temp_c\\": 19.5}")' }]
  },
  {
    key: "api:2",
    cases: [
      { set: { parcel: '{"item": "cake", "cost": 5.0}' }, label: 'parcel has cost and no price' },
      { set: { parcel: '{"name": "tea", "price": 2.0}' }, label: 'parcel has price' }
    ],
    good: ['parcel = \'{"item": "bread", "price": 3.5}\'\nprint(parcel[0] + parcel[-1])\nprint("price" in parcel)'],
    bad: [{ name: "hardcodes the default answer", code: 'parcel = \'{"item": "bread", "price": 3.5}\'\n_ = (parcel[0], parcel[-1], "price" in parcel)\nprint("{}")\nprint("true")' }]
  },
  {
    key: "api:3",
    cases: [
      { set: { packet: '{"city": "Hull", "snow": false}' }, label: 'packet has city and snow' },
      { set: { packet: '{"town": "Hull", "rain": true}' }, label: 'packet has no city or snow' }
    ],
    good: ['packet = \'{"city": {"name": "Quito", "country": "EC"}, "rain": true}\'\nprint("has city:", "city" in packet)\nprint("has snow:", "snow" in packet)'],
    bad: [{ name: "hardcodes the default answer", code: 'packet = \'{"city": {"name": "Quito", "country": "EC"}, "rain": true}\'\n_ = ("city" in packet, "snow" in packet)\nprint("has city: true")\nprint("has snow: false")' }]
  },
  {
    key: "api:4",
    cases: [
      { set: { payload: '{"town": "Hull", "rain": 9}', envelope: { town: "Hull", rain: 9 } }, label: 'Hull payload and dict' },
      { set: { payload: '{"sky": "sun"}', envelope: { sky: "sun", wind: 3 } }, label: 'different keys' }
    ],
    good: ['payload = \'{"town": "Bristol", "rain": 4}\'\nenvelope = {"town": "Bristol", "rain": 4}\nprint("raw:", payload)\nprint("keys:", list(envelope.keys()))'],
    bad: [{ name: "hardcodes the default answer", code: 'payload = \'{"town": "Bristol", "rain": 4}\'\nenvelope = {"town": "Bristol", "rain": 4}\n_ = list(envelope.keys())\nprint("raw: {\\"town\\": \\"Bristol\\", \\"rain\\": 4}")\nprint("keys: [\'town\', \'rain\']")' }]
  },
  {
    key: "api:5",
    cases: [
      { set: { message: '{"ok": true, "note": null, "items": []}' }, label: 'message has true once' },
      { set: { message: '{"ok": false, "note": null}' }, label: 'message has no true text' }
    ],
    good: ['message = \'{"ok": true, "note": null, "items": ["a", "b"]}\'\nprint("python none:", None)\nprint("lower true:", "true" in message)\nprint("upper true:", "True" in message)'],
    bad: [{ name: "hardcodes the default answer", code: 'message = \'{"ok": true, "note": null, "items": ["a", "b"]}\'\n_ = (None, "true" in message, "True" in message)\nprint("python none: none")\nprint("lower true: true")\nprint("upper true: false")' }]
  }
];

SPECS.unshift(...NEW_API2);
