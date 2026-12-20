// Build 205 logic specs: dates hidden data cases.
export const SPECS = [
  {
    "key": "dates:1",
    "cases": [
      {
        "set": {
          "weekday": "11/12/2026"
        },
        "label": "weekday = \"11/12/2026\""
      },
      {
        "set": {
          "weekday": "31/01/2027"
        },
        "label": "weekday = \"31/01/2027\""
      }
    ],
    "good": [
      "from datetime import date\nimport pandas as pd\nweekday = \"04/05/2026\"\nuk = date(2026, 5, 4)\nus = date(2026, 4, 5)\nweekend = pd.Series(pd.to_datetime([\"2026-05-04\", \"2026-04-05\"], format=\"%Y-%m-%d\"))\nprint(\"text:\", weekday)\nprint(\"day first:\", uk.isoformat(), \"month first:\", us.isoformat())\nprint(\"same text, two days: True\", \"text is a date: False\")\nprint(\"fixed format dates:\", weekend.dt.strftime(\"%Y-%m-%d\").tolist())"
    ],
    "bad": [
      {
        "name": "keeps the shown text line for any weekday",
        "code": "if False:\n    from datetime import date\n    import pandas as pd\n    weekday = \"04/05/2026\"\n    uk = date(2026, 5, 4)\n    us = date(2026, 4, 5)\n    weekend = pd.Series(pd.to_datetime([\"2026-05-04\", \"2026-04-05\"], format=\"%Y-%m-%d\"))\n    print(\"text:\", weekday)\n    print(\"day first:\", uk.isoformat(), \"month first:\", us.isoformat())\n    print(\"same text, two days: True\", \"text is a date: False\")\n    print(\"fixed format dates:\", weekend.dt.strftime(\"%Y-%m-%d\").tolist())\nprint(\"\"\"text: 04/05/2026\nday first: 2026-05-04 month first: 2026-04-05\nsame text, two days: true text is a date: false\nfixed format dates: ['2026-05-04', '2026-04-05']\"\"\")"
      }
    ]
  },
  {
    "key": "dates:4",
    "cases": [
      {
        "set": {
          "dawn": "21-12-2026"
        },
        "label": "dawn = \"21-12-2026\""
      },
      {
        "set": {
          "dawn": "03-02-2025"
        },
        "label": "dawn = \"03-02-2025\""
      }
    ],
    "good": [
      "from datetime import datetime\nimport pandas as pd\ndawn = \"09-07-2026\"\nd = datetime.strptime(dawn, \"%d-%m-%Y\").date()\ntry:\n    datetime.strptime(dawn, \"%Y-%m-%d\")\n    msg = \"accepted\"\nexcept ValueError:\n    msg = \"wrong format refused\"\ns = pd.Series(pd.to_datetime([dawn], format=\"%d-%m-%Y\"))\nprint(\"text:\", dawn, \"format: %d-%m-%Y\", \"date:\", d.isoformat())\nprint(\"wrong format:\", msg)\nprint(\"pandas column:\", s.dt.strftime(\"%Y-%m-%d\").tolist())"
    ],
    "bad": [
      {
        "name": "prints the shown parsed date for any dawn text",
        "code": "if False:\n    from datetime import datetime\n    import pandas as pd\n    dawn = \"09-07-2026\"\n    d = datetime.strptime(dawn, \"%d-%m-%Y\").date()\n    try:\n        datetime.strptime(dawn, \"%Y-%m-%d\")\n        msg = \"accepted\"\n    except ValueError:\n        msg = \"wrong format refused\"\n    s = pd.Series(pd.to_datetime([dawn], format=\"%d-%m-%Y\"))\n    print(\"text:\", dawn, \"format: %d-%m-%Y\", \"date:\", d.isoformat())\n    print(\"wrong format:\", msg)\n    print(\"pandas column:\", s.dt.strftime(\"%Y-%m-%d\").tolist())\nprint(\"\"\"text: 09-07-2026 format: %d-%m-%y date: 2026-07-09\nwrong format: wrong format refused\npandas column: ['2026-07-09']\"\"\")"
      }
    ]
  },
  {
    "key": "dates:7",
    "cases": [
      {
        "set": {
          "texts": [
            "2027-03-01",
            "2024-11-30",
            "2026-06-15"
          ]
        },
        "label": "three other ISO dates"
      },
      {
        "set": {
          "texts": [
            "2026-09-09",
            "2025-01-01",
            "2026-02-28",
            "2024-12-31",
            "2026-07-04"
          ]
        },
        "label": "five other ISO dates"
      }
    ],
    "good": [
      "import pandas as pd\ntexts = [\"2026-05-20\", \"2025-12-31\", \"2026-01-02\", \"2026-04-10\"]\nsorted_text = sorted(texts)\ndates = pd.to_datetime(pd.Series(texts), format=\"%Y-%m-%d\")\nsorted_dates = dates.sort_values().dt.strftime(\"%Y-%m-%d\").tolist()\nprint(\"text sorted:\", sorted_text)\nprint(\"date sorted:\", sorted_dates)\nprint(\"same order:\", sorted_text == sorted_dates)"
    ],
    "bad": [
      {
        "name": "prints the shown sorted lists for any dates",
        "code": "if False:\n    import pandas as pd\n    texts = [\"2026-05-20\", \"2025-12-31\", \"2026-01-02\", \"2026-04-10\"]\n    sorted_text = sorted(texts)\n    dates = pd.to_datetime(pd.Series(texts), format=\"%Y-%m-%d\")\n    sorted_dates = dates.sort_values().dt.strftime(\"%Y-%m-%d\").tolist()\n    print(\"text sorted:\", sorted_text)\n    print(\"date sorted:\", sorted_dates)\n    print(\"same order:\", sorted_text == sorted_dates)\nprint(\"\"\"text sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\ndate sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\nsame order: true\"\"\")"
      }
    ]
  },
  {
    "key": "dates:13",
    "cases": [
      {
        "set": {
          "years": [
            2024,
            2027,
            2000
          ]
        },
        "label": "years = [2024, 2027, 2000]"
      },
      {
        "set": {
          "years": [
            1996,
            2100,
            2023,
            2032
          ]
        },
        "label": "four other years"
      }
    ],
    "good": [
      "import pandas as pd\nfrom calendar import isleap\nfrom datetime import date\nyears = [2025, 2028, 1900]\nspan = pd.DataFrame({\"year\": years, \"leap\": [isleap(interval) for interval in years]})\ntry:\n    date(2026, 2, 29)\n    refused = \"accepted\"\nexcept ValueError:\n    refused = \"29 Feb 2026 refused\"\nprint(span.to_string(index=False))\nprint(\"valid leap day:\", date(2028, 2, 29).isoformat())\nprint(\"bad day:\", refused)"
    ],
    "bad": [
      {
        "name": "prints the shown leap table for any years",
        "code": "if False:\n    import pandas as pd\n    from calendar import isleap\n    from datetime import date\n    years = [2025, 2028, 1900]\n    span = pd.DataFrame({\"year\": years, \"leap\": [isleap(interval) for interval in years]})\n    try:\n        date(2026, 2, 29)\n        refused = \"accepted\"\n    except ValueError:\n        refused = \"29 Feb 2026 refused\"\n    print(span.to_string(index=False))\n    print(\"valid leap day:\", date(2028, 2, 29).isoformat(), \"bad day:\", refused)\nprint(\"\"\"year leap\n2025 false\n2028 true\n1900 false\nvalid leap day: 2028-02-29\nbad day: 29 feb 2026 refused\"\"\")"
      }
    ]
  },
  {
    "key": "dates:15",
    "cases": [
      {
        "set": {
          "stored": [
            "2026-07-01T20:00:00+02:00",
            "2026-07-02T00:30:00+02:00"
          ]
        },
        "label": "two other +02:00 times"
      },
      {
        "set": {
          "stored": [
            "2027-01-10T08:15:00+03:00",
            "2027-01-10T09:45:00+03:00"
          ]
        },
        "label": "two +03:00 times"
      }
    ],
    "good": [
      "import pandas as pd\nstored = [\"2026-05-06T09:00:00+02:00\", \"2026-05-06T10:00:00+02:00\"]\nutc = pd.to_datetime(pd.Series(stored), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True)\nutc_text = utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()\nprint(\"parsed zone:\", str(utc.dt.tz))\nprint(\"first utc:\", utc_text[0])\nprint(\"last utc:\", utc_text[1])\nprint(\"offset removed: True\")"
    ],
    "bad": [
      {
        "name": "prints the shown UTC times for any stored times",
        "code": "if False:\n    import pandas as pd\n    stored = [\"2026-05-06T09:00:00+02:00\", \"2026-05-06T10:00:00+02:00\"]\n    utc = pd.to_datetime(pd.Series(stored), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True)\n    utc_text = utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()\n    print(\"parsed zone:\", str(utc.dt.tz))\n    print(\"first utc:\", utc_text[0])\n    print(\"last utc:\", utc_text[1])\n    print(\"offset removed: True\")\nprint(\"\"\"parsed zone: utc\nfirst utc: 2026-05-06 07:00\nlast utc: 2026-05-06 08:00\noffset removed: true\"\"\")"
      }
    ]
  }
];
