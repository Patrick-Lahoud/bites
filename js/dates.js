// Working with Dates: real dates, fixed formats, zones and a short report.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Working with Dates reference tab.

export const DATES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a date is not a string",
    "ref": {
      "title": "date vs text",
      "text": "A date is a value with a year, month and day. Text like 03/04/2026 is unclear: it can mean 3 April or 4 March in different countries.",
      "code": "text = \"03/04/2026\"\nuk = date(2026, 4, 3)\nus = date(2026, 3, 4)\ns = pd.Series(pd.to_datetime([\"2026-04-03\", \"2026-03-04\"], format=\"%Y-%m-%d\"))",
      "line": "A date is a value with a year, month and day"
    },
    "lesson": {
      "lead": "Text and dates look similar on screen, but they behave differently. The same slash text can mean two different days.",
      "steps": [
        "Set text = \"03/04/2026\" and make two hand-made dates: 3 April 2026 and 4 March 2026.",
        "Use a Pandas Series with a fixed ISO format to hold the two real dates.",
        "Print the text, both possible dates, that the text is not a date, and the parsed ISO dates."
      ],
      "code": "from datetime import date\nimport pandas as pd\ntext = \"03/04/2026\"\nuk = date(2026, 4, 3)\nus = date(2026, 3, 4)\ns = pd.Series(pd.to_datetime([\"2026-04-03\", \"2026-03-04\"], format=\"%Y-%m-%d\"))\nprint(\"text:\", text)\nprint(\"day first:\", uk.isoformat(), \"month first:\", us.isoformat())\nprint(\"same text, two days: True\", \"text is a date: False\")\nprint(\"fixed format dates:\", s.dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "Slash order depends on the country. A format code such as %Y-%m-%d removes the doubt.",
      "output": "text: 03/04/2026\nday first: 2026-04-03 month first: 2026-03-04\nsame text, two days: True text is a date: False\nfixed format dates: ['2026-04-03', '2026-03-04']"
    },
    "task": "Set {{v:weekday}} = {{s:\"04/05/2026\"}} and make {{v:uk}} = {{fn:date}}({{n:2026}}, {{n:5}}, {{n:4}}) and {{v:us}} = {{fn:date}}({{n:2026}}, {{n:4}}, {{n:5}}). Make {{v:weekend}} = {{fn:pd.Series}}({{fn:pd.to_datetime}}([{{s:\"2026-05-04\"}}, {{s:\"2026-04-05\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}})). Print {{s:\"text:\"}}, {{v:weekday}}, {{s:\"day first:\"}}, {{fn:uk.isoformat}}(), {{s:\"month first:\"}}, {{fn:us.isoformat}}(), {{s:\"same text, two days: True\"}}, {{s:\"text is a date: False\"}} and {{s:\"fixed format dates:\"}}, {{fn:s.dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:text: 04/05/2026\\nday first: 2026-05-04 month first: 2026-04-05\\nsame text, two days: true text is a date: false\\nfixed format dates: ['2026-05-04', '2026-04-05']}}.",
    "expected": "text: 04/05/2026\nday first: 2026-05-04 month first: 2026-04-05\nsame text, two days: true text is a date: false\nfixed format dates: ['2026-05-04', '2026-04-05']",
    "hint": "Make the two dates with date(2026, 5, 4) and date(2026, 4, 5). Use pd.to_datetime with format=\"%Y-%m-%d\" on the Pandas Series.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*weekday = "04\/05\/2026")(?=[^]*uk = date\(2026, 5, 4\))(?=[^]*us = date\(2026, 4, 5\))(?=[^]*weekend = pd\.Series\(pd\.to_datetime\(\["2026-05-04", "2026-04-05"\], format="%Y-%m-%d"\)\))(?=[^]*"text:", weekday)(?=[^]*"day first:", uk\.isoformat\(\), "month first:", us\.isoformat\(\))(?=[^]*"same text, two days: True", "text is a date: False")(?=[^]*"fixed format dates:", weekend\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))/,
      "message": "Create the two hand-made dates and parse the ISO column with a fixed format. Print the text, both dates and the parsed list."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "date, time and datetime",
    "ref": {
      "title": "date, time, datetime",
      "text": "date holds a calendar day. time holds a clock time.",
      "code": "d = date(2026, 3, 4)\nt = time(14, 30)\ndt = datetime(2026, 3, 4, 14, 30)\nmy_turn = pd.DataFrame({\"d\": [d], \"t\": [t], \"dt\": [dt]})",
      "line": "Date holds a calendar day"
    },
    "lesson": {
      "lead": "The three types answer different questions: which day, which clock time, and which day and time together.",
      "steps": [
        "Make d as a date, t as a time and dt as a datetime by hand.",
        "Put them in a one-row Pandas DataFrame to see the column types.",
        "Print their ISO text, type names and Pandas column dtypes."
      ],
      "code": "from datetime import date, time, datetime\nimport pandas as pd\nd = date(2026, 3, 4)\nt = time(14, 30)\ndt = datetime(2026, 3, 4, 14, 30)\nmy_shift = pd.DataFrame({\"d\": [d], \"t\": [t], \"dt\": [dt]})\nprint(\"date:\", d.isoformat(), \"time:\", t.isoformat(timespec=\"minutes\"), \"datetime:\", dt.isoformat(timespec=\"minutes\"))\nprint(\"types:\", type(d).__name__, type(t).__name__, type(dt).__name__)\nprint(\"pandas dtypes:\", str(my_shift[\"d\"].dtype), str(my_shift[\"dt\"].dtype))",
      "tip": "A date has no hour. A time has no day. A datetime has both, so it can be placed on a timeline.",
      "output": "date: 2026-03-04 time: 14:30 datetime: 2026-03-04T14:30\ntypes: date time datetime\npandas dtypes: object datetime64[ns]"
    },
    "task": "Make {{v:morning}} = {{fn:date}}({{n:2026}}, {{n:8}}, {{n:9}}), {{v:noon}} = {{fn:time}}({{n:8}}, {{n:5}}) and {{v:dt}} = {{fn:datetime}}({{n:2026}}, {{n:8}}, {{n:9}}, {{n:8}}, {{n:5}}). Make {{v:dusk}} = {{fn:pd.DataFrame}}({{{s:\"d\"}}: [{{v:morning}}], {{s:\"t\"}}: [{{v:noon}}], {{s:\"dt\"}}: [{{v:dt}}]}). Print {{s:\"date:\"}}, {{fn:d.isoformat}}(), {{s:\"time:\"}}, {{fn:t.isoformat}}({{v:timespec}}={{s:\"minutes\"}}), {{s:\"datetime:\"}}, {{fn:dt.isoformat}}({{v:timespec}}={{s:\"minutes\"}}), {{s:\"types:\"}}, {{fn:type}}({{v:morning}}).__name__, {{fn:type}}({{v:noon}}).__name__, {{fn:type}}({{v:dt}}).__name__ and {{s:\"pandas dtypes:\"}}, {{fn:str}}({{v:dusk}}[{{s:\"d\"}}].dtype), {{fn:str}}({{v:dusk}}[{{s:\"dt\"}}].dtype).\nShow these exact output lines:\n{{out:date: 2026-08-09 time: 08:05 datetime: 2026-08-09t08:05\\ntypes: date time datetime\\npandas dtypes: object datetime64[ns]}}.",
    "expected": "date: 2026-08-09 time: 08:05 datetime: 2026-08-09t08:05\ntypes: date time datetime\npandas dtypes: object datetime64[ns]",
    "hint": "Build each value with numbers, not text. Put them in a DataFrame with list values so Pandas can read the type of each column.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*morning = date\(2026, 8, 9\))(?=[^]*noon = time\(8, 5\))(?=[^]*dt = datetime\(2026, 8, 9, 8, 5\))(?=[^]*dusk = pd\.DataFrame\(\{"d": \[morning\], "t": \[noon\], "dt": \[dt\]\}\))(?=[^]*"date:", morning\.isoformat\(\), "time:", noon\.isoformat\(timespec="minutes"\), "datetime:", dt\.isoformat\(timespec="minutes"\))(?=[^]*"types:", type\(morning\)\.__name__, type\(noon\)\.__name__, type\(dt\)\.__name__)(?=[^]*"pandas dtypes:", str\(dusk\["d"\]\.dtype\), str\(dusk\["dt"\]\.dtype\))/,
      "message": "Make the three hand-made values, put them in a Pandas DataFrame, and print their ISO text, type names and dtypes."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "today and now by hand",
    "ref": {
      "title": "hand-made today and now",
      "text": "now() at the edge of an app. A lesson or test should pass the date by hand, so the output stays the same every day.",
      "code": "day = date(2026, 3, 4)\nmoment = datetime(2026, 3, 4, 9, 15)\nmy_phase = pd.DataFrame({\"label\": [\"day\", \"moment\"], \"value\": [day.isoformat(), moment.isoformat(timespec=\"minutes\")]})",
      "line": "Now() at the edge of an app"
    },
    "lesson": {
      "lead": "A clock call changes the output each day. For stable lessons, write the date and time by hand and keep clock calls out of the code.",
      "steps": [
        "Make day = date(2026, 3, 4) and moment = datetime(2026, 3, 4, 9, 15) by hand.",
        "Put them in a two-row Pandas DataFrame.",
        "Print the hand-made day and moment, that the output repeats, and the row count."
      ],
      "code": "from datetime import date, datetime\nimport pandas as pd\nday = date(2026, 3, 4)\nmoment = datetime(2026, 3, 4, 9, 15)\nmy_cycle = pd.DataFrame({\"label\": [\"day\", \"moment\"], \"value\": [day.isoformat(), moment.isoformat(timespec=\"minutes\")]})\nprint(\"day by hand:\", day.isoformat())\nprint(\"moment by hand:\", moment.isoformat(timespec=\"minutes\"))\nprint(\"same every run: True\", \"clock call used: False\")\nprint(\"rows:\", len(my_cycle))",
      "tip": "For a real app, read the clock once at the edge and pass the value in. The core code then takes the date as a parameter and stays testable.",
      "output": "day by hand: 2026-03-04\nmoment by hand: 2026-03-04T09:15\nsame every run: True clock call used: False\nrows: 2"
    },
    "task": "Make a {{v:day}} and a {{v:moment}} by hand for a day that matters to you, using {{fn:date}} and {{fn:datetime}}. Print both in ISO form and add one short line about why the day matters.",
    "expected": "",
    "hint": "For example, write day = date(2026, 10, 1) and moment = datetime(2026, 10, 1, 8, 5), then print day.isoformat(), moment.isoformat(timespec=\"minutes\") and a short sentence about the day.",
    "require": {
      "re": /(?=[\s\S]*\bdate\s*\()(?=[\s\S]*\bdatetime\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a date and a datetime by hand, then print both and one short sentence."
    },
    "open": true
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "parse text with strptime",
    "ref": {
      "title": "strptime",
      "text": "strptime reads text into a datetime using a format code. %Y is the four-digit year, %m is the month number and %d is the day.",
      "code": "d = datetime.strptime(\"2026-03-04\", \"%Y-%m-%d\").date()\ntry:\n    datetime.strptime(\"2026-03-04\", \"%d/%m/%Y\")\nexcept ValueError:\n    print(\"wrong format refused\")",
      "line": "Strptime reads text into a datetime using a format code"
    },
    "lesson": {
      "lead": "A format code tells Python where the year, month and day sit in the text. If the text does not match the code, strptime raises ValueError.",
      "steps": [
        "Parse text = \"2026-03-04\" with format \"%Y-%m-%d\".",
        "Try a wrong format inside try/except ValueError and record the refusal.",
        "Parse the same text as a one-item Pandas Series with the same fixed format, and print the date, refusal and parsed column."
      ],
      "code": "from datetime import datetime\nimport pandas as pd\ntext = \"2026-03-04\"\nd = datetime.strptime(text, \"%Y-%m-%d\").date()\ntry:\n    datetime.strptime(text, \"%d/%m/%Y\")\n    msg = \"accepted\"\nexcept ValueError:\n    msg = \"wrong format refused\"\ns = pd.Series(pd.to_datetime([text], format=\"%Y-%m-%d\"))\nprint(\"text:\", text, \"format: %Y-%m-%d\", \"date:\", d.isoformat())\nprint(\"wrong format:\", msg)\nprint(\"pandas column:\", s.dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "The same text cannot match both %Y-%m-%d and %d/%m/%Y, so the wrong format fails loudly. A failure is better than a silent wrong date.",
      "output": "text: 2026-03-04 format: %Y-%m-%d date: 2026-03-04\nwrong format: wrong format refused\npandas column: ['2026-03-04']"
    },
    "task": "Set {{v:dawn}} = {{s:\"09-07-2026\"}}. Parse {{v:d}} = {{fn:datetime.strptime}}({{v:dawn}}, {{s:\"%d-%m-%Y\"}}).{{fn:date}}(). Try: {{fn:datetime.strptime}}({{v:dawn}}, {{s:\"%Y-%m-%d\"}}) inside try/except ValueError and set msg to {{s:\"accepted\"}} or {{s:\"wrong format refused\"}}. Make {{v:s}} = {{fn:pd.Series}}({{fn:pd.to_datetime}}([{{v:dawn}}], {{v:format}}={{s:\"%d-%m-%Y\"}})). Print {{s:\"text:\"}}, {{v:dawn}}, {{s:\"format: %d-%m-%Y\"}}, {{s:\"date:\"}}, {{fn:d.isoformat}}(), {{s:\"wrong format:\"}}, msg and {{s:\"pandas column:\"}}, {{fn:s.dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:text: 09-07-2026 format: %d-%m-%y date: 2026-07-09\\nwrong format: wrong format refused\\npandas column: ['2026-07-09']}}.",
    "expected": "text: 09-07-2026 format: %d-%m-%y date: 2026-07-09\nwrong format: wrong format refused\npandas column: ['2026-07-09']",
    "hint": "Use %d for day, %m for month and %Y for year. Wrap the wrong parse in try/except ValueError.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*dawn = "09-07-2026")(?=[^]*d = datetime\.strptime\(dawn, "%d-%m-%Y"\)\.date\(\))(?=[^]*datetime\.strptime\(dawn, "%Y-%m-%d"\))(?=[^]*except ValueError:)(?=[^]*msg = "wrong format refused")(?=[^]*s = pd\.Series\(pd\.to_datetime\(\[dawn\], format="%d-%m-%Y"\)\))(?=[^]*"text:", dawn, "format: %d-%m-%Y", "date:", d\.isoformat\(\))(?=[^]*"wrong format:", msg)(?=[^]*"pandas column:", s\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))/,
      "message": "Parse with strptime using the day-first format, catch the wrong format error, parse the Pandas Series with the same format, and print the summary."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "write dates with strftime",
    "ref": {
      "title": "strftime",
      "text": "strftime turns a date or datetime into text using a format code. %Y-%m-%d gives ISO text.",
      "code": "d = date(2026, 3, 4)\nprint(d.strftime(\"%Y-%m-%d\"), d.strftime(\"%d %b %Y\"), d.strftime(\"%A\"))\ns = pd.Series(pd.to_datetime([d, date(2026, 3, 5)]))\nprint(s.dt.strftime(\"%Y-%m-%d\").tolist())",
      "line": "Strftime turns a date or datetime into text using a format code"
    },
    "lesson": {
      "lead": "Parsing reads text into dates. Formatting writes dates back as text in the shape you need for a report or a screen.",
      "steps": [
        "Make d = date(2026, 3, 4) and a Pandas Series with d and 2026-03-05.",
        "Format the single date as ISO, day-month-year with month name, and weekday name.",
        "Print the three strings and the formatted Pandas column."
      ],
      "code": "from datetime import date\nimport pandas as pd\nd = date(2026, 3, 4)\ns = pd.Series(pd.to_datetime([d, date(2026, 3, 5)]))\nprint(\"iso:\", d.strftime(\"%Y-%m-%d\"))\nprint(\"day month year:\", d.strftime(\"%d %b %Y\"))\nprint(\"weekday:\", d.strftime(\"%A\"))\nprint(\"pandas column:\", s.dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "Lowercase %b is the short month name such as Mar. Uppercase %B is the full month name such as March.",
      "output": "iso: 2026-03-04\nday month year: 04 Mar 2026\nweekday: Wednesday\npandas column: ['2026-03-04', '2026-03-05']"
    },
    "task": "Make {{v:d}} = {{fn:date}}({{n:2026}}, {{n:11}}, {{n:9}}) and {{v:s}} = {{fn:pd.Series}}({{fn:pd.to_datetime}}([{{v:d}}, {{fn:date}}({{n:2026}}, {{n:11}}, {{n:10}})])). Print {{s:\"iso:\"}}, {{fn:d.strftime}}({{s:\"%Y-%m-%d\"}}), {{s:\"day month year:\"}}, {{fn:d.strftime}}({{s:\"%d %b %Y\"}}), {{s:\"month:\"}}, {{fn:d.strftime}}({{s:\"%B\"}}), {{s:\"weekday:\"}}, {{fn:d.strftime}}({{s:\"%A\"}}) and {{s:\"pandas column:\"}}, {{fn:s.dt.strftime}}({{s:\"%d/%m/%Y\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:iso: 2026-11-09\\nday month year: 09 nov 2026\\nmonth: november\\nweekday: monday\\npandas column: ['09/11/2026', '10/11/2026']}}.",
    "expected": "iso: 2026-11-09\nday month year: 09 nov 2026\nmonth: november\nweekday: monday\npandas column: ['09/11/2026', '10/11/2026']",
    "hint": "Use d.strftime(\"%Y-%m-%d\") and the other format strings exactly as shown. For a Pandas Series, use s.dt.strftime(...).",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*d = date\(2026, 11, 9\))(?=[^]*s = pd\.Series\(pd\.to_datetime\(\[d, date\(2026, 11, 10\)\]\)\))(?=[^]*"iso:", d\.strftime\("%Y-%m-%d"\))(?=[^]*"day month year:", d\.strftime\("%d %b %Y"\))(?=[^]*"month:", d\.strftime\("%B"\))(?=[^]*"weekday:", d\.strftime\("%A"\))(?=[^]*"pandas column:", s\.dt\.strftime\("%d\/%m\/%Y"\)\.tolist\(\))/,
      "message": "Format the hand-made date with the requested codes and format the Pandas column, then print all lines."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your day-first date texts",
    "intro": "No new words. Pick two day-first date texts, parse them with a fixed format and print what you get.",
    "task": "Pick two date texts in day/month/year form, like {{s:\"03/04/2026\"}}, and store them in {{v:texts}}. Parse them into a {{fn:pd.Series}} with {{fn:pd.to_datetime}} and {{v:format}}={{s:\"%d/%m/%Y\"}}. Print {{s:\"text list:\"}} and {{v:texts}}, then print {{s:\"is a date object: False\"}}, print the parsed dates as {{s:\"parsed day first:\"}} in {{s:\"%Y-%m-%d\"}} form with {{fn:dt.strftime}}, print the month names with {{s:\"%B\"}}, and print {{s:\"same text is unclear: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*format\s*=\s*["']%d\/%m\/%Y["'])(?=[\s\S]*strftime\s*\()/,
      "message": "Use pd.to_datetime with format=\"%d/%m/%Y\" and strftime for the parsed dates and month names."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "ISO dates sort as text",
    "ref": {
      "title": "ISO dates sort",
      "text": "ISO text puts the year first, then the month, then the day: 2026-03-04. Because the parts run from big to small, ordinary text sort puts ISO dates in true date order.",
      "code": "texts = [\"2026-12-01\", \"2026-01-15\", \"2026-02-20\"]\nsorted_text = sorted(texts)\ns = pd.Series(pd.to_datetime(texts, format=\"%Y-%m-%d\")).sort_values()",
      "line": "ISO text puts the year first, then the month, then the day: 2026-03-04"
    },
    "lesson": {
      "lead": "Year first, then month, then day makes ISO text sort correctly without parsing. Other orders, like 03/04/2026, do not sort that way.",
      "steps": [
        "Set three ISO date strings in mixed order.",
        "Sort the strings as text and sort real dates parsed by Pandas with a fixed format.",
        "Print both sorted lists and that the order matches."
      ],
      "code": "import pandas as pd\ntexts = [\"2026-12-01\", \"2026-01-15\", \"2026-02-20\"]\nsorted_text = sorted(texts)\ndates = pd.to_datetime(pd.Series(texts), format=\"%Y-%m-%d\")\nsorted_dates = dates.sort_values().dt.strftime(\"%Y-%m-%d\").tolist()\nprint(\"text sorted:\", sorted_text)\nprint(\"date sorted:\", sorted_dates)\nprint(\"same order:\", sorted_text == sorted_dates)",
      "tip": "ISO text starts with the year, so 2025 sorts before 2026 and January sorts before December as text.",
      "output": "text sorted: ['2026-01-15', '2026-02-20', '2026-12-01']\ndate sorted: ['2026-01-15', '2026-02-20', '2026-12-01']\nsame order: True"
    },
    "task": "Set {{v:texts}} = [{{s:\"2026-05-20\"}}, {{s:\"2025-12-31\"}}, {{s:\"2026-01-02\"}}, {{s:\"2026-04-10\"}}]. Set {{v:sorted_text}} = {{fn:sorted}}({{v:texts}}) and {{v:dates}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}({{v:texts}}), {{v:format}}={{s:\"%Y-%m-%d\"}}). Set {{v:sorted_dates}} = {{fn:dates.sort_values}}().{{fn:dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}(). Print {{s:\"text sorted:\"}}, {{v:sorted_text}}, {{s:\"date sorted:\"}}, {{v:sorted_dates}} and {{s:\"same order:\"}}, {{v:sorted_text}} == {{v:sorted_dates}}.\nShow these exact output lines:\n{{out:text sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\\ndate sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\\nsame order: true}}.",
    "expected": "text sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\ndate sorted: ['2025-12-31', '2026-01-02', '2026-04-10', '2026-05-20']\nsame order: true",
    "hint": "Use plain sorted(texts) for text, and dates.sort_values().dt.strftime(\"%Y-%m-%d\").tolist() for the parsed dates.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*texts = \["2026-05-20", "2025-12-31", "2026-01-02", "2026-04-10"\])(?=[^]*sorted_text = sorted\(texts\))(?=[^]*dates = pd\.to_datetime\(pd\.Series\(texts\), format="%Y-%m-%d"\))(?=[^]*sorted_dates = dates\.sort_values\(\)\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))(?=[^]*"text sorted:", sorted_text)(?=[^]*"date sorted:", sorted_dates)(?=[^]*"same order:", sorted_text == sorted_dates)/,
      "message": "Sort the ISO text and the parsed Pandas dates, then print both lists and the same-order check."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "weekday and month names",
    "ref": {
      "title": "weekday numbers",
      "text": "weekday(), Monday is 0 and Sunday is 6. day_name() gives the name.",
      "code": "d = date(2026, 3, 2)\nprint(d.weekday(), d.strftime(\"%A\"))\ns = pd.Series(pd.to_datetime([\"2026-03-02\", \"2026-03-08\"], format=\"%Y-%m-%d\"))\nprint(s.dt.day_name().tolist(), s.dt.month_name().tolist())",
      "line": "Weekday(), Monday is 0 and Sunday is 6"
    },
    "lesson": {
      "lead": "Weekday numbers start at Monday = 0. That is different from some calendars that start on Sunday, so always check the rule.",
      "steps": [
        "Make d = date(2026, 3, 2), a Monday.",
        "Make a Pandas Series with 2026-03-02 and 2026-03-08 parsed with a fixed format.",
        "Print the weekday number, weekday name, the Pandas day names and month names, and that Monday is zero."
      ],
      "code": "from datetime import date\nimport pandas as pd\nd = date(2026, 3, 2)\ns = pd.Series(pd.to_datetime([\"2026-03-02\", \"2026-03-08\"], format=\"%Y-%m-%d\"))\nprint(\"weekday number:\", d.weekday(), \"name:\", d.strftime(\"%A\"))\nprint(\"monday is zero: True\")\nprint(\"day names:\", s.dt.day_name().tolist())\nprint(\"month names:\", s.dt.month_name().tolist())",
      "tip": "2026-03-02 is Monday, so weekday() gives 0. 2026-03-08 is Sunday, so it gives 6.",
      "output": "weekday number: 0 name: Monday\nmonday is zero: True\nday names: ['Monday', 'Sunday']\nmonth names: ['March', 'March']"
    },
    "task": "Choose your own day, month and year. Make a date {{v:d}} with {{fn:date}}, then make a one-row {{v:s}} with {{fn:pd.Series}}({{fn:pd.to_datetime}}([your day], format={{s:\"%Y-%m-%d\"}})) for the same day. Print the weekday number with {{fn:d.weekday}}(), the weekday name with {{fn:d.strftime}}({{s:\"%A\"}}), then print the day name list with {{fn:s.dt.day_name}}().{{fn:tolist}}() and the month name list with {{fn:s.dt.month_name}}().{{fn:tolist}}(). Add one short line that says why this day matters to you.",
    "expected": "",
    "hint": "Write d = date(2027, 6, 15) and s = pd.Series(pd.to_datetime([\"2027-06-15\"])), then print d.weekday(), d.strftime(\"%A\"), s.dt.day_name().tolist() and s.dt.month_name().tolist().",
    "intro": "Free choice: pick a day that matters to you and show its weekday and month names.",
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "add and subtract timedelta",
    "ref": {
      "title": "timedelta",
      "text": "A timedelta is a length of time, such as 10 days or 3 hours. Add it to a date to move forward.",
      "code": "d = date(2026, 3, 4)\nlater = d + timedelta(days=10)\nearlier = d - timedelta(days=2)\nmy_lap = pd.DataFrame({\"when\": [\"later\", \"earlier\"], \"date\": [later.isoformat(), earlier.isoformat()]})",
      "line": "A timedelta is a length of time, such as 10 days or 3 hours"
    },
    "lesson": {
      "lead": "A timedelta adds a fixed number of days, hours or minutes. Add days to move across month and year borders.",
      "steps": [
        "Set d = date(2026, 3, 4).",
        "Add timedelta(days=10) and subtract timedelta(days=2).",
        "Put both results in a Pandas DataFrame, then print the later date, earlier date and row count."
      ],
      "code": "from datetime import date, timedelta\nimport pandas as pd\nd = date(2026, 3, 4)\nlater = d + timedelta(days=10)\nearlier = d - timedelta(days=2)\nmy_stage = pd.DataFrame({\"when\": [\"later\", \"earlier\"], \"date\": [later.isoformat(), earlier.isoformat()]})\nprint(\"start:\", d.isoformat())\nprint(\"plus 10 days:\", later.isoformat())\nprint(\"minus 2 days:\", earlier.isoformat())\nprint(\"rows:\", len(my_stage))",
      "tip": "Adding 10 days to 4 March gives 14 March. Subtracting 2 days gives 2 March.",
      "output": "start: 2026-03-04\nplus 10 days: 2026-03-14\nminus 2 days: 2026-03-02\nrows: 2"
    },
    "task": "Set {{v:spring}} = {{fn:date}}({{n:2026}}, {{n:1}}, {{n:30}}). Set {{v:later}} = {{v:spring}} + {{fn:timedelta}}({{v:days}}={{n:3}}) and {{v:earlier}} = {{v:spring}} - {{fn:timedelta}}({{v:days}}={{n:31}}). Make {{v:summer}} = {{fn:pd.DataFrame}}({{{s:\"when\"}}: [{{s:\"later\"}}, {{s:\"earlier\"}}], {{s:\"date\"}}: [{{fn:later.isoformat}}(), {{fn:earlier.isoformat}}()]}). Print {{s:\"start:\"}}, {{fn:d.isoformat}}(), {{s:\"plus 3 days:\"}}, {{fn:later.isoformat}}(), {{s:\"minus 31 days:\"}}, {{fn:earlier.isoformat}}() and {{s:\"rows:\"}}, {{fn:len}}({{v:summer}}).\nShow these exact output lines:\n{{out:start: 2026-01-30\\nplus 3 days: 2026-02-02\\nminus 31 days: 2025-12-30\\nrows: 2}}.",
    "expected": "start: 2026-01-30\nplus 3 days: 2026-02-02\nminus 31 days: 2025-12-30\nrows: 2",
    "hint": "Use timedelta(days=3) and timedelta(days=31). Python handles the month and year change for you.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*spring = date\(2026, 1, 30\))(?=[^]*later = spring \+ timedelta\(days=3\))(?=[^]*earlier = spring - timedelta\(days=31\))(?=[^]*summer = pd\.DataFrame\(\{"when": \["later", "earlier"\], "date": \[later\.isoformat\(\), earlier\.isoformat\(\)\]\}\))(?=[^]*"start:", spring\.isoformat\(\))(?=[^]*"plus 3 days:", later\.isoformat\(\))(?=[^]*"minus 31 days:", earlier\.isoformat\(\))(?=[^]*"rows:", len\(summer\))/,
      "message": "Add and subtract hand-made timedeltas, put both dates in a Pandas DataFrame, and print the three dates and row count."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "days between two dates",
    "ref": {
      "title": "date differences",
      "text": "Subtract one date from another to get a timedelta. days value is the number of whole days between them.",
      "code": "start = date(2026, 3, 1)\nend = date(2026, 4, 10)\ngap = (end - start).days\ns = pd.Series(pd.to_datetime([\"2026-03-01\", \"2026-04-10\"], format=\"%Y-%m-%d\"))\nprint(gap, int(s.diff().dt.days.iloc[1]))",
      "line": "Subtract one date from another to get a timedelta"
    },
    "lesson": {
      "lead": "A date difference is a number of days, not a date. Use it to measure waiting time, delivery time or gaps.",
      "steps": [
        "Set start = date(2026, 3, 1) and end = date(2026, 4, 10).",
        "Compute gap = (end - start).days and build a Pandas Series of those two dates.",
        "Print the gap in days, full weeks, extra days and the Pandas difference."
      ],
      "code": "from datetime import date\nimport pandas as pd\nstart = date(2026, 3, 1)\nend = date(2026, 4, 10)\ngap = (end - start).days\ns = pd.Series(pd.to_datetime([\"2026-03-01\", \"2026-04-10\"], format=\"%Y-%m-%d\"))\npandas_gap = int(s.diff().dt.days.iloc[1])\nweeks, extra = divmod(gap, 7)\nprint(\"gap days:\", gap, \"pandas gap:\", pandas_gap)\nprint(\"full weeks:\", weeks, \"extra days:\", extra)\nprint(\"same: True\")",
      "tip": "From 1 March to 10 April is 40 days. divmod(40, 7) gives 5 full weeks and 5 extra days.",
      "output": "gap days: 40 pandas gap: 40\nfull weeks: 5 extra days: 5\nsame: True"
    },
    "task": "Set {{v:autumn}} = {{fn:date}}({{n:2026}}, {{n:5}}, {{n:20}}) and {{v:winter}} = {{fn:date}}({{n:2026}}, {{n:6}}, {{n:2}}). Set {{v:gap}} = ({{v:winter}} - {{v:autumn}}).days and {{v:decade}} = {{fn:pd.Series}}({{fn:pd.to_datetime}}([{{s:\"2026-05-20\"}}, {{s:\"2026-06-02\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}})). Set {{v:pandas_gap}} = {{fn:int}}({{fn:s.diff}}().dt.days.iloc[{{n:1}}]) and {{v:weeks}}, {{v:extra}} = {{fn:divmod}}({{v:gap}}, {{n:7}}). Print {{s:\"gap days:\"}}, {{v:gap}}, {{s:\"pandas gap:\"}}, {{v:pandas_gap}}, {{s:\"full weeks:\"}}, {{v:weeks}}, {{s:\"extra days:\"}}, {{v:extra}} and {{s:\"same: True\"}}.\nShow these exact output lines:\n{{out:gap days: 13 pandas gap: 13\\nfull weeks: 1 extra days: 6\\nsame: true}}.",
    "expected": "gap days: 13 pandas gap: 13\nfull weeks: 1 extra days: 6\nsame: true",
    "hint": "Use (winter - autumn).days and int(decade.diff().dt.days.iloc[1]). Then use divmod(gap, 7).",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*autumn = date\(2026, 5, 20\))(?=[^]*winter = date\(2026, 6, 2\))(?=[^]*gap = \(winter - autumn\)\.days)(?=[^]*decade = pd\.Series\(pd\.to_datetime\(\["2026-05-20", "2026-06-02"\], format="%Y-%m-%d"\)\))(?=[^]*pandas_gap = int\(decade\.diff\(\)\.dt\.days\.iloc\[1\]\))(?=[^]*weeks, extra = divmod\(gap, 7\))(?=[^]*"gap days:", gap, "pandas gap:", pandas_gap)(?=[^]*"full weeks:", weeks, "extra days:", extra)(?=[^]*"same: True")/,
      "message": "Subtract the dates, compute the Pandas date difference, split the gap into weeks and extra days, and print the summary."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "month ends and one month",
    "ref": {
      "title": "month ends",
      "text": "Months have 28, 29, 30 or 31 days. Adding a month by hand must clamp the day to the end of the new month.",
      "code": "def add_month(d):\n    main_morning, main_noon = (d.year + 1, 1) if d.month == 12 else (d.year, d.month + 1)\n    last = monthrange(main_morning, main_noon)[1]\n    return date(main_morning, main_noon, min(d.day, last))",
      "line": "Months have 28, 29, 30 or 31 days"
    },
    "lesson": {
      "lead": "You cannot add a month with a fixed number of days, because months differ in length. Compute the new month and clamp the day.",
      "steps": [
        "Define add_month(d) using calendar.monthrange to find the last day of the next month.",
        "Add one month to 31 January 2026 and to 31 March 2026.",
        "Put the results in a Pandas DataFrame and print both month-end results."
      ],
      "code": "from datetime import date\nfrom calendar import monthrange\nimport pandas as pd\ndef add_month(d):\n    my_beat, main_weekday = (d.year + 1, 1) if d.month == 12 else (d.year, d.month + 1)\n    last = monthrange(my_beat, main_weekday)[1]\n    return date(my_beat, main_weekday, min(d.day, last))\na = add_month(date(2026, 1, 31))\nmain_weekend = add_month(date(2026, 3, 31))\ndf = pd.DataFrame({\"start\": [\"2026-01-31\", \"2026-03-31\"], \"plus one month\": [a.isoformat(), main_weekend.isoformat()]})\nprint(df.to_string(index=False))\nprint(\"31 Jan plus one month:\", a.isoformat())\nprint(\"31 Mar plus one month:\", main_weekend.isoformat())\nprint(\"clamped to month end: True\")",
      "tip": "31 January plus one month becomes 28 February, because 2026 is not a leap year. 31 March plus one month becomes 30 April.",
      "output": "     start plus one month\n2026-01-31     2026-02-28\n2026-03-31     2026-04-30\n31 Jan plus one month: 2026-02-28\n31 Mar plus one month: 2026-04-30\nclamped to month end: True"
    },
    "task": "Define: {{fn:add_month}}(d) the same way with calendar.monthrange, using {{v:a}} tuple swap for December. Set {{v:a}} = {{fn:add_month}}({{fn:date}}({{n:2025}}, {{n:1}}, {{n:31}})) and {{v:century}} = {{fn:add_month}}({{fn:date}}({{n:2025}}, {{n:12}}, {{n:31}})) but add two months by calling {{v:add_month}} twice on {{v:century}}. Make {{v:era}} = {{fn:pd.DataFrame}}({{{s:\"start\"}}: [{{s:\"2025-01-31\"}}, {{s:\"2025-12-31\"}}], {{s:\"new\"}}: [{{fn:a.isoformat}}(), {{fn:add_month}}({{fn:add_month}}({{fn:date}}({{n:2025}}, {{n:12}}, {{n:31}}))).{{fn:isoformat}}()]}). Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"Jan plus one:\"}}, {{fn:a.isoformat}}(), {{s:\"Dec plus two:\"}}, {{fn:add_month}}({{fn:add_month}}({{fn:date}}({{n:2025}}, {{n:12}}, {{n:31}}))).{{fn:isoformat}}() and {{s:\"clamped to month end: True\"}}.\nShow these exact output lines:\n{{out:start new\\n2025-01-31 2025-02-28\\n2025-12-31 2026-02-28\\njan plus one: 2025-02-28\\ndec plus two: 2026-02-28\\nclamped to month end: true}}.",
    "expected": "start new\n2025-01-31 2025-02-28\n2025-12-31 2026-02-28\njan plus one: 2025-02-28\ndec plus two: 2026-02-28\nclamped to month end: true",
    "hint": "Use monthrange(y, m)[1] for the last day. min(d.day, last) stops the day from spilling into the next month.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*def add_month\(d\):)(?=[^]*last = monthrange\(y, m\)\[1\])(?=[^]*return date\(y, m, min\(d\.day, last\)\))(?=[^]*a = add_month\(date\(2025, 1, 31\)\))(?=[^]*century = add_month\(add_month\(date\(2025, 12, 31\)\)\))(?=[^]*era = pd\.DataFrame\(\{"start": \["2025-01-31", "2025-12-31"\], "new": \[a\.isoformat\(\), century\.isoformat\(\)\]\}\))(?=[^]*print\(era\.to_string\(index=False\)\))(?=[^]*"Jan plus one:", a\.isoformat\(\))(?=[^]*"Dec plus two:", century\.isoformat\(\))(?=[^]*"clamped to month end: True")/,
      "message": "Use monthrange and min to add months by hand, build the Pandas table, and print the table and both results."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your ISO dates and gaps",
    "intro": "No new words. Pick your own ISO dates, sort them, show weekdays and add a few days.",
    "task": "Pick three ISO date texts in any order and store them in {{v:texts}}. Parse them with {{fn:pd.to_datetime}} using format {{s:\"%Y-%m-%d\"}} into {{v:epoch}}. Sort both the texts and the dates, print the sorted ISO dates and the weekday name for each with {{fn:dt.day_name}}. Pick a start date from your list, add {{v:days}} days you choose with {{fn:timedelta}}, and print the new date with {{fn:isoformat}} and the whole-day gap to another date from your list.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*day_name\s*\()(?=[\s\S]*timedelta\s*\()/,
      "message": "Parse your ISO dates with pd.to_datetime, show weekdays with day_name, and use timedelta for the new date."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "leap years and 29 February",
    "ref": {
      "title": "leap years",
      "text": "A leap year can be divided by 4. A century year must also be divided by 400, so 2000 is a leap year but 2100 is not.",
      "code": "df = pd.DataFrame({\"year\": [2024, 2100, 2000], \"leap\": [isleap(main_dawn) for main_dawn in (2024, 2100, 2000)]})\nprint(df.to_string(index=False))\ntry:\n    date(2026, 2, 29)\nexcept ValueError:\n    print(\"29 Feb 2026 refused\")",
      "line": "A leap year can be divided by 4"
    },
    "lesson": {
      "lead": "Leap years keep the calendar lined up with the seasons. Check the full rule before you accept 29 February.",
      "steps": [
        "Use calendar.isleap for 2024, 2100 and 2000 and put the answers in a Pandas DataFrame.",
        "Make the valid date 29 February 2024 by hand.",
        "Try 29 February 2026 inside try/except ValueError and print the table, the valid day and the refusal."
      ],
      "code": "from datetime import date\nfrom calendar import isleap\nimport pandas as pd\nyears = [2024, 2100, 2000]\ndf = pd.DataFrame({\"year\": years, \"leap\": [isleap(main_dusk) for main_dusk in years]})\ntry:\n    date(2026, 2, 29)\n    refused = \"accepted\"\nexcept ValueError:\n    refused = \"29 Feb 2026 refused\"\nprint(df.to_string(index=False))\nprint(\"valid leap day:\", date(2024, 2, 29).isoformat())\nprint(\"bad day:\", refused)",
      "tip": "2024 is divisible by 4, so it is a leap year. 2100 is divisible by 100 but not 400, so it is not leap.",
      "output": " year  leap\n 2024  True\n 2100 False\n 2000  True\nvalid leap day: 2024-02-29\nbad day: 29 Feb 2026 refused"
    },
    "task": "Make {{v:years}} = [{{n:2025}}, {{n:2028}}, {{n:1900}}] and {{v:span}} = {{fn:pd.DataFrame}}({{{s:\"year\"}}: {{v:years}}, {{s:\"leap\"}}: [{{fn:isleap}}({{v:interval}}) for {{v:interval}} in {{v:years}}]}). Try: {{fn:date}}({{n:2026}}, {{n:2}}, {{n:29}}) inside try/except ValueError and set refused to {{s:\"accepted\"}} or {{s:\"29 Feb 2026 refused\"}}. Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"valid leap day:\"}}, {{fn:date}}({{n:2028}}, {{n:2}}, {{n:29}}).{{fn:isoformat}}() and {{s:\"bad day:\"}}, refused.\nShow these exact output lines:\n{{out:year leap\\n2025 false\\n2028 true\\n1900 false\\nvalid leap day: 2028-02-29\\nbad day: 29 feb 2026 refused}}.",
    "expected": "year leap\n2025 false\n2028 true\n1900 false\nvalid leap day: 2028-02-29\nbad day: 29 feb 2026 refused",
    "hint": "Use isleap(interval). 1900 is not a leap year. Try date(2026, 2, 29) inside try/except ValueError.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*years = \[2025, 2028, 1900\])(?=[^]*span = pd\.DataFrame\(\{"year": years, "leap": \[isleap\(interval\) for interval in years\]\}\))(?=[^]*date\(2026, 2, 29\))(?=[^]*refused = "29 Feb 2026 refused")(?=[^]*print\(span\.to_string\(index=False\)\))(?=[^]*"valid leap day:", date\(2028, 2, 29\)\.isoformat\(\))(?=[^]*"bad day:", refused)/,
      "message": "Check the three years with isleap in a Pandas DataFrame, accept 29 Feb 2028 and catch the refusal for 29 Feb 2026."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "time zones are offsets",
    "ref": {
      "title": "time zones",
      "text": "A time zone is an offset from UTC, such as +02:00 or -05:00. The same instant shows a different clock time in each zone, but it is still the same moment.",
      "code": "utc = datetime(2026, 3, 4, 12, 0, tzinfo=timezone.utc)\nplus2 = utc.astimezone(timezone(timedelta(hours=2)))\nminus5 = utc.astimezone(timezone(timedelta(hours=-5)))",
      "line": "A time zone is an offset from UTC, such as +02:00 or -05:00"
    },
    "lesson": {
      "lead": "UTC is the shared reference clock. Convert one UTC instant to other offsets and see how the clock text changes while the moment stays the same.",
      "steps": [
        "Make utc = datetime(2026, 3, 4, 12, 0, tzinfo=timezone.utc).",
        "Convert it to +02:00 and -05:00 with astimezone.",
        "Put the three ISO strings in a Pandas DataFrame and print the table and that the instant is the same."
      ],
      "code": "from datetime import datetime, timezone, timedelta\nimport pandas as pd\nutc = datetime(2026, 3, 4, 12, 0, tzinfo=timezone.utc)\nplus2 = utc.astimezone(timezone(timedelta(hours=2)))\nminus5 = utc.astimezone(timezone(timedelta(hours=-5)))\ndf = pd.DataFrame({\"zone\": [\"UTC\", \"+02:00\", \"-05:00\"], \"time\": [utc.isoformat(timespec=\"minutes\"), plus2.isoformat(timespec=\"minutes\"), minus5.isoformat(timespec=\"minutes\")]})\nprint(df.to_string(index=False))\nprint(\"same instant: True\", \"offset hours:\", 2, -5)",
      "tip": "Noon UTC is 14:00 at +02:00 and 07:00 at -05:00. The clock text changes, but the instant does not.",
      "output": "  zone                   time\n   UTC 2026-03-04T12:00+00:00\n+02:00 2026-03-04T14:00+02:00\n-05:00 2026-03-04T07:00-05:00\nsame instant: True offset hours: 2 -5"
    },
    "task": "Make {{v:utc}} = {{fn:datetime}}({{n:2026}}, {{n:8}}, {{n:1}}, {{n:15}}, {{n:30}}, {{v:tzinfo}}=timezone.utc). Convert it to {{v:plus530}} = {{fn:utc.astimezone}}({{fn:timezone}}({{fn:timedelta}}({{v:hours}}={{n:5}}, {{v:minutes}}={{n:30}}))) and {{v:minus4}} = {{fn:utc.astimezone}}({{fn:timezone}}({{fn:timedelta}}({{v:hours}}={{n:-4}}))). Put the three ISO strings in {{v:window}} = {{fn:pd.DataFrame}}({{{s:\"zone\"}}: [{{s:\"UTC\"}}, {{s:\"+05:30\"}}, {{s:\"-04:00\"}}], {{s:\"time\"}}: [{{fn:utc.isoformat}}({{v:timespec}}={{s:\"minutes\"}}), {{fn:plus530.isoformat}}({{v:timespec}}={{s:\"minutes\"}}), {{fn:minus4.isoformat}}({{v:timespec}}={{s:\"minutes\"}})]}). Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"same instant: True\"}} and {{s:\"plus 5.5 hours:\"}}, {{fn:plus530.isoformat}}({{v:timespec}}={{s:\"minutes\"}}).\nShow these exact output lines:\n{{out:zone time\\nutc 2026-08-01t15:30+00:00\\n+05:30 2026-08-01t21:00+05:30\\n-04:00 2026-08-01t11:30-04:00\\nsame instant: true\\nplus 5.5 hours: 2026-08-01t21:00+05:30}}.",
    "expected": "zone time\nutc 2026-08-01t15:30+00:00\n+05:30 2026-08-01t21:00+05:30\n-04:00 2026-08-01t11:30-04:00\nsame instant: true\nplus 5.5 hours: 2026-08-01t21:00+05:30",
    "hint": "Use timezone(timedelta(hours=5, minutes=30)) for +05:30 and timezone(timedelta(hours=-4)) for -04:00.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*utc = datetime\(2026, 8, 1, 15, 30, tzinfo=timezone\.utc\))(?=[^]*plus530 = utc\.astimezone\(timezone\(timedelta\(hours=5, minutes=30\)\)\))(?=[^]*minus4 = utc\.astimezone\(timezone\(timedelta\(hours=-4\)\)\))(?=[^]*window = pd\.DataFrame\(\{"zone": \["UTC", "\+05:30", "-04:00"\], "time": \[utc\.isoformat\(timespec="minutes"\), plus530\.isoformat\(timespec="minutes"\), minus4\.isoformat\(timespec="minutes"\)\]\}\))(?=[^]*print\(window\.to_string\(index=False\)\))(?=[^]*"same instant: True")(?=[^]*"plus 5\.5 hours:", plus530\.isoformat\(timespec="minutes"\))/,
      "message": "Convert the hand-made UTC datetime to +05:30 and -04:00, build the Pandas table, and print it with the same-instant lines."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "store every time with a zone",
    "ref": {
      "title": "stored UTC times",
      "text": "A stored time should include its zone, usually UTC with +00:00 or Z. That makes the moment clear even when the reader sits in another zone.",
      "code": "stored = [\"2026-03-04T12:00:00+00:00\"]\nutc = pd.to_datetime(pd.Series(stored), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True)\nprint(str(utc.dt.tz), utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist())",
      "line": "A stored time should include its zone, usually UTC with +00:00 or Z"
    },
    "lesson": {
      "lead": "A time without a zone is ambiguous. Store UTC with an offset, then convert to local time only for display.",
      "steps": [
        "Start with a stored ISO time text that ends in +00:00.",
        "Parse it in Pandas with a fixed format and utc=True so the zone is real.",
        "Print the stored text, the parsed zone, the UTC text, and that it has a zone."
      ],
      "code": "import pandas as pd\nstored = [\"2026-03-04T12:00:00+00:00\"]\nutc = pd.to_datetime(pd.Series(stored), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True)\nprint(\"stored text:\", stored[0])\nprint(\"parsed zone:\", str(utc.dt.tz))\nprint(\"utc text:\", utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist())\nprint(\"has zone: True\")",
      "tip": "The +00:00 at the end tells the reader the time is UTC. Turning it into a UTC-aware Pandas value keeps that fact.",
      "output": "stored text: 2026-03-04T12:00:00+00:00\nparsed zone: UTC\nutc text: ['2026-03-04 12:00']\nhas zone: True"
    },
    "task": "Set {{v:stored}} = [{{s:\"2026-05-06T09:00:00+02:00\"}}, {{s:\"2026-05-06T10:00:00+02:00\"}}]. Parse {{v:utc}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}({{v:stored}}), {{v:format}}={{s:\"%Y-%m-%dT%H:%M:%S%z\"}}, {{v:utc}}=True). Set {{v:utc_text}} = {{fn:utc.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}(). Print {{s:\"parsed zone:\"}}, {{fn:str}}({{v:utc.dt.tz}}), {{s:\"first utc:\"}}, {{v:utc_text}}[{{n:0}}], {{s:\"last utc:\"}}, {{v:utc_text}}[{{n:1}}] and {{s:\"offset removed: True\"}}.\nShow these exact output lines:\n{{out:parsed zone: utc\\nfirst utc: 2026-05-06 07:00\\nlast utc: 2026-05-06 08:00\\noffset removed: true}}.",
    "expected": "parsed zone: utc\nfirst utc: 2026-05-06 07:00\nlast utc: 2026-05-06 08:00\noffset removed: true",
    "hint": "Use format=\"%Y-%m-%dT%H:%M:%S%z\" with utc=True. The +02:00 times become two hours earlier in UTC.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*stored = \["2026-05-06T09:00:00\+02:00", "2026-05-06T10:00:00\+02:00"\])(?=[^]*utc = pd\.to_datetime\(pd\.Series\(stored\), format="%Y-%m-%dT%H:%M:%S%z", utc=True\))(?=[^]*utc_text = utc\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\))(?=[^]*"parsed zone:", str\(utc\.dt\.tz\))(?=[^]*"first utc:", utc_text\[0\])(?=[^]*"last utc:", utc_text\[1\])(?=[^]*"offset removed: True")/,
      "message": "Parse the stored offset times with a fixed format and utc=True, then print the parsed zone, both UTC strings and the offset line."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "naive and aware datetimes",
    "ref": {
      "title": "naive vs aware",
      "text": "A naive datetime has no zone. An aware datetime has a zone and offset.",
      "code": "naive = datetime(2026, 3, 4, 12, 0)\naware = datetime(2026, 3, 4, 12, 0, tzinfo=timezone.utc)\ntry:\n    naive - aware\nexcept TypeError:\n    print(\"cannot subtract naive and aware\")",
      "line": "A naive datetime has no zone"
    },
    "lesson": {
      "lead": "Both values can show 12:00, but only the aware one says which 12:00 it means. Check tzinfo before you compare or subtract.",
      "steps": [
        "Make naive = datetime(2026, 3, 4, 12, 0) and aware = the same clock time with timezone.utc.",
        "Put both tzinfo values in a Pandas DataFrame.",
        "Try to subtract naive from aware inside try/except TypeError and print the table and error message."
      ],
      "code": "from datetime import datetime, timezone\nimport pandas as pd\nnaive = datetime(2026, 3, 4, 12, 0)\naware = datetime(2026, 3, 4, 12, 0, tzinfo=timezone.utc)\ndf = pd.DataFrame({\"kind\": [\"naive\", \"aware\"], \"tzinfo\": [str(naive.tzinfo), str(aware.tzinfo)]})\ntry:\n    naive - aware\n    msg = \"accepted\"\nexcept TypeError:\n    msg = \"cannot subtract naive and aware\"\nprint(df.to_string(index=False))\nprint(\"clock text same: True\", \"error:\", msg)",
      "tip": "tzinfo is None for the naive value and UTC for the aware value. Subtraction needs both sides to agree on awareness.",
      "output": " kind tzinfo\nnaive   None\naware    UTC\nclock text same: True error: cannot subtract naive and aware"
    },
    "task": "Make {{v:naive}} = {{fn:datetime}}({{n:2026}}, {{n:6}}, {{n:1}}, {{n:9}}, {{n:0}}) and {{v:aware}} = {{fn:datetime}}({{n:2026}}, {{n:6}}, {{n:1}}, {{n:9}}, {{n:0}}, {{v:tzinfo}}=timezone.utc). Make {{v:slot}} = {{fn:pd.DataFrame}}({{{s:\"kind\"}}: [{{s:\"naive\"}}, {{s:\"aware\"}}], {{s:\"tzinfo\"}}: [{{fn:str}}({{v:naive.tzinfo}}), {{fn:str}}({{v:aware.tzinfo}})]}). Try {{v:naive}} - {{v:aware}} inside try/except TypeError and set msg to {{s:\"accepted\"}} or {{s:\"cannot subtract naive and aware\"}}. Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"clock text same: True\"}} and {{s:\"error:\"}}, msg.\nShow these exact output lines:\n{{out:kind tzinfo\\nnaive none\\naware utc\\nclock text same: true error: cannot subtract naive and aware}}.",
    "expected": "kind tzinfo\nnaive none\naware utc\nclock text same: true error: cannot subtract naive and aware",
    "hint": "Use tzinfo=timezone.utc on the aware value. Catch TypeError when subtracting the naive one.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*naive = datetime\(2026, 6, 1, 9, 0\))(?=[^]*aware = datetime\(2026, 6, 1, 9, 0, tzinfo=timezone\.utc\))(?=[^]*slot = pd\.DataFrame\(\{"kind": \["naive", "aware"\], "tzinfo": \[str\(naive\.tzinfo\), str\(aware\.tzinfo\)\]\}\))(?=[^]*naive - aware)(?=[^]*except TypeError:)(?=[^]*msg = "cannot subtract naive and aware")(?=[^]*print\(slot\.to_string\(index=False\)\))(?=[^]*"clock text same: True", "error:", msg)/,
      "message": "Build the naive and aware datetimes, show tzinfo in a Pandas DataFrame, catch the TypeError from subtracting them and print the summary."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the mistake that eats a day",
    "ref": {
      "title": "day eaten by UTC",
      "text": "A local time just after midnight can be the previous day in UTC. At +02:00, 00:30 on 4 March is 22:30 on 3 March in UTC.",
      "code": "local = datetime(2026, 3, 4, 0, 30, tzinfo=timezone(timedelta(hours=2)))\nutc = local.astimezone(timezone.utc)\nprint(local.date().isoformat(), utc.date().isoformat(), (local.date() - utc.date()).days)",
      "line": "A local time just after midnight can be the previous day in UTC"
    },
    "lesson": {
      "lead": "Convert the whole moment, not just the clock text. A zone offset can move the date back one day, especially near midnight.",
      "steps": [
        "Make local = datetime(2026, 3, 4, 0, 30, tzinfo=+02:00).",
        "Convert it to UTC with astimezone(timezone.utc).",
        "Put both ISO strings in a Pandas DataFrame and print the table, both dates and the one-day loss."
      ],
      "code": "from datetime import datetime, timezone, timedelta\nimport pandas as pd\nlocal = datetime(2026, 3, 4, 0, 30, tzinfo=timezone(timedelta(hours=2)))\nutc = local.astimezone(timezone.utc)\ndf = pd.DataFrame({\"kind\": [\"local\", \"utc\"], \"time\": [local.isoformat(timespec=\"minutes\"), utc.isoformat(timespec=\"minutes\")]})\nprint(df.to_string(index=False))\nprint(\"local date:\", local.date().isoformat(), \"utc date:\", utc.date().isoformat())\nprint(\"day eaten:\", (local.date() - utc.date()).days)",
      "tip": "At +02:00, half past midnight is still the evening before in UTC. Keep the zone with the time if you want to keep the local date.",
      "output": " kind                   time\nlocal 2026-03-04T00:30+02:00\n  utc 2026-03-03T22:30+00:00\nlocal date: 2026-03-04 utc date: 2026-03-03\nday eaten: 1"
    },
    "task": "Make {{v:local}} = {{fn:datetime}}({{n:2026}}, {{n:9}}, {{n:1}}, {{n:1}}, {{n:15}}, {{v:tzinfo}}={{fn:timezone}}({{fn:timedelta}}({{v:hours}}={{n:3}}))) and {{v:utc}} = {{fn:local.astimezone}}(timezone.utc). Make {{v:session}} = {{fn:pd.DataFrame}}({{{s:\"kind\"}}: [{{s:\"local\"}}, {{s:\"utc\"}}], {{s:\"time\"}}: [{{fn:local.isoformat}}({{v:timespec}}={{s:\"minutes\"}}), {{fn:utc.isoformat}}({{v:timespec}}={{s:\"minutes\"}})]}). Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"local date:\"}}, {{fn:local.date}}().{{fn:isoformat}}(), {{s:\"utc date:\"}}, {{fn:utc.date}}().{{fn:isoformat}}() and {{s:\"day eaten:\"}}, ({{fn:local.date}}() - {{fn:utc.date}}()).days.\nShow these exact output lines:\n{{out:kind time\\nlocal 2026-09-01t01:15+03:00\\nutc 2026-08-31t22:15+00:00\\nlocal date: 2026-09-01 utc date: 2026-08-31\\nday eaten: 1}}.",
    "expected": "kind time\nlocal 2026-09-01t01:15+03:00\nutc 2026-08-31t22:15+00:00\nlocal date: 2026-09-01 utc date: 2026-08-31\nday eaten: 1",
    "hint": "1:15 at +03:00 is 22:15 the day before in UTC. Use local.astimezone(timezone.utc) and compare .date().",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*local = datetime\(2026, 9, 1, 1, 15, tzinfo=timezone\(timedelta\(hours=3\)\)\))(?=[^]*utc = local\.astimezone\(timezone\.utc\))(?=[^]*session = pd\.DataFrame\(\{"kind": \["local", "utc"\], "time": \[local\.isoformat\(timespec="minutes"\), utc\.isoformat\(timespec="minutes"\)\]\}\))(?=[^]*print\(session\.to_string\(index=False\)\))(?=[^]*"local date:", local\.date\(\)\.isoformat\(\), "utc date:", utc\.date\(\)\.isoformat\(\))(?=[^]*"day eaten:", \(local\.date\(\) - utc\.date\(\)\)\.days)/,
      "message": "Convert the local +03:00 time to UTC, show both in a Pandas DataFrame, and print both dates and the day difference."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your leap years and zone shift",
    "intro": "No new words. Pick leap and ordinary years and a local time with your own offset, then convert to UTC.",
    "task": "Pick two years, one leap year and one ordinary year, and make {{v:shift}} a {{fn:pd.DataFrame}} with {{s:\"year\"}} and {{s:\"leap\"}} using {{fn:isleap}}. Pick a local datetime near midnight with a timezone offset of your choice, convert it to UTC with {{fn:astimezone}}, and print the leap table, the local time, the UTC time, the UTC date and how many days the conversion moved the date, with labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*isleap\s*\()(?=[\s\S]*timezone\s*\()(?=[\s\S]*astimezone\s*\()/,
      "message": "Check leap years with isleap, build a timezone offset, and convert the local time to UTC with astimezone."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "parse a whole date column",
    "ref": {
      "title": "parse a column",
      "text": "Pandas can parse a whole text column in one call. dt operations.",
      "code": "main_spring = pd.DataFrame({\"date_text\": [\"2026-03-04\", \"2026-03-05\"]})\nmain_spring[\"date\"] = pd.to_datetime(main_spring[\"date_text\"], format=\"%Y-%m-%d\")\nprint(main_spring[\"date\"].dt.strftime(\"%Y-%m-%d\").tolist())",
      "line": "Pandas can parse a whole text column in one call"
    },
    "lesson": {
      "lead": "A column of date text is common in CSV files. Parse the whole column with one format, then use the datetime column for sorting and grouping.",
      "steps": [
        "Make a Pandas DataFrame with three ISO date strings.",
        "Parse the whole column with pd.to_datetime and format=\"%Y-%m-%d\".",
        "Print the row count, the new column dtype and the dates as ISO text."
      ],
      "code": "import pandas as pd\nmain_season = pd.DataFrame({\"date_text\": [\"2026-03-04\", \"2026-03-05\", \"2026-03-06\"]})\nmain_season[\"date\"] = pd.to_datetime(main_season[\"date_text\"], format=\"%Y-%m-%d\")\nprint(\"rows:\", len(main_season), \"dtype:\", str(main_season[\"date\"].dtype))\nprint(\"dates:\", main_season[\"date\"].dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "The new column has a datetime dtype, not object. That dtype is what makes .dt.strftime and sorting work.",
      "output": "rows: 3 dtype: datetime64[ns]\ndates: ['2026-03-04', '2026-03-05', '2026-03-06']"
    },
    "task": "Make {{v:turn}} = {{fn:pd.DataFrame}}({{{s:\"date_text\"}}: [{{s:\"2026-09-01\"}}, {{s:\"2026-09-02\"}}, {{s:\"2026-09-03\"}}, {{s:\"2026-09-04\"}}]}). Set {{v:turn}}[{{s:\"date\"}}] = {{fn:pd.to_datetime}}({{v:turn}}[{{s:\"date_text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}). Print {{s:\"rows:\"}}, {{fn:len}}({{v:turn}}), {{s:\"dtype:\"}}, {{fn:str}}({{v:turn}}[{{s:\"date\"}}].dtype) and {{s:\"dates:\"}}, {{v:turn}}[{{s:\"date\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:rows: 4 dtype: datetime64[ns]\\ndates: ['2026-09-01', '2026-09-02', '2026-09-03', '2026-09-04']}}.",
    "expected": "rows: 4 dtype: datetime64[ns]\ndates: ['2026-09-01', '2026-09-02', '2026-09-03', '2026-09-04']",
    "hint": "Assign the parsed result back to turn[\"date\"]. Use .dt.strftime on that datetime column.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*turn = pd\.DataFrame\(\{"date_text": \["2026-09-01", "2026-09-02", "2026-09-03", "2026-09-04"\]\}\))(?=[^]*turn\["date"\] = pd\.to_datetime\(turn\["date_text"\], format="%Y-%m-%d"\))(?=[^]*"rows:", len\(turn\), "dtype:", str\(turn\["date"\]\.dtype\))(?=[^]*"dates:", turn\["date"\]\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))/,
      "message": "Parse the whole text column with a fixed format, then print the row count, dtype and ISO dates."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "fixed format catches bad rows",
    "ref": {
      "title": "bad rows",
      "text": "With one fixed format, a row that does not match becomes NaT when errors=\"coerce\". NaT means not a time.",
      "code": "parsed = pd.to_datetime(df[\"text\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nbad = df[parsed.isna()]\nprint(\"good:\", int(parsed.notna().sum()), \"bad rows:\", len(bad))",
      "line": "With one fixed format, a row that does not match becomes NaT when errors=\"coerce\""
    },
    "lesson": {
      "lead": "A fixed format plus errors=\"coerce\" turns bad text into NaT. That gives you a clean list of rows to fix.",
      "steps": [
        "Make a Pandas DataFrame with three good ISO dates and one slash date.",
        "Parse with format=\"%Y-%m-%d\" and errors=\"coerce\".",
        "Print the row count, good count, bad row count, bad text and good dates."
      ],
      "code": "import pandas as pd\nmain_summer = pd.DataFrame({\"text\": [\"2026-03-04\", \"2026-03-05\", \"04/03/2026\", \"2026-03-07\"]})\nparsed = pd.to_datetime(main_summer[\"text\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nbad = main_summer[parsed.isna()]\nprint(\"rows:\", len(main_summer), \"good:\", int(parsed.notna().sum()), \"bad rows:\", len(bad))\nprint(\"bad text:\", bad[\"text\"].tolist())\nprint(\"good dates:\", parsed.dropna().dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "The slash date does not match %Y-%m-%d, so it becomes NaT. The other three rows parse cleanly.",
      "output": "rows: 4 good: 3 bad rows: 1\nbad text: ['04/03/2026']\ngood dates: ['2026-03-04', '2026-03-05', '2026-03-07']"
    },
    "task": "Make {{v:cycle}} = {{fn:pd.DataFrame}}({{{s:\"text\"}}: [{{s:\"2026-04-01\"}}, {{s:\"2026-04-02\"}}, {{s:\"2026-13-40\"}}, {{s:\"2026-04-04\"}}]}). Set {{v:parsed}} = {{fn:pd.to_datetime}}({{v:cycle}}[{{s:\"text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}, {{v:errors}}={{s:\"coerce\"}}) and {{v:bad}} = {{v:cycle}}[{{fn:parsed.isna}}()]. Print {{s:\"rows:\"}}, {{fn:len}}({{v:cycle}}), {{s:\"good:\"}}, {{fn:int}}({{fn:parsed.notna}}().{{fn:sum}}()), {{s:\"bad rows:\"}}, {{fn:len}}({{v:bad}}), {{s:\"bad text:\"}}, {{v:bad}}[{{s:\"text\"}}].{{fn:tolist}}() and {{s:\"good dates:\"}}, {{fn:parsed.dropna}}().{{fn:dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:rows: 4 good: 3 bad rows: 1\\nbad text: ['2026-13-40']\\ngood dates: ['2026-04-01', '2026-04-02', '2026-04-04']}}.",
    "expected": "rows: 4 good: 3 bad rows: 1\nbad text: ['2026-13-40']\ngood dates: ['2026-04-01', '2026-04-02', '2026-04-04']",
    "hint": "Use errors=\"coerce\" so bad text becomes NaT. Then select rows with parsed.isna().",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*cycle = pd\.DataFrame\(\{"text": \["2026-04-01", "2026-04-02", "2026-13-40", "2026-04-04"\]\}\))(?=[^]*parsed = pd\.to_datetime\(cycle\["text"\], format="%Y-%m-%d", errors="coerce"\))(?=[^]*bad = cycle\[parsed\.isna\(\)\])(?=[^]*"rows:", len\(cycle\), "good:", int\(parsed\.notna\(\)\.sum\(\)\), "bad rows:", len\(bad\))(?=[^]*"bad text:", bad\["text"\]\.tolist\(\))(?=[^]*"good dates:", parsed\.dropna\(\)\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))/,
      "message": "Parse with the fixed format and errors=\"coerce\", find NaT rows, and print the counts, bad text and good dates."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "UTC to local time in Pandas",
    "ref": {
      "title": "UTC to local",
      "text": "Store UTC, then convert to a fixed offset for display. tz_convert changes the clock text and keeps the same instant.",
      "code": "utc = pd.to_datetime(pd.Series([\"2026-03-04T10:00:00Z\"]), format=\"%Y-%m-%dT%H:%M:%SZ\", utc=True)\nlocal = utc.dt.tz_convert(timezone(timedelta(hours=2)))\nprint(local.dt.strftime(\"%Y-%m-%d %H:%M\").tolist())",
      "line": "Store UTC, then convert to a fixed offset for display"
    },
    "lesson": {
      "lead": "A stored UTC time is a good source of truth. Convert it to the reader's offset only when you show it.",
      "steps": [
        "Parse two UTC times that end in Z with a fixed format and utc=True.",
        "Convert the Pandas Series to +02:00 with dt.tz_convert.",
        "Print the UTC and local table, the local zone and whether the date changed."
      ],
      "code": "from datetime import timezone, timedelta\nimport pandas as pd\nutc = pd.to_datetime(pd.Series([\"2026-03-04T10:00:00Z\", \"2026-03-04T23:30:00Z\"]), format=\"%Y-%m-%dT%H:%M:%SZ\", utc=True)\ntz = timezone(timedelta(hours=2))\nlocal = utc.dt.tz_convert(tz)\ndf = pd.DataFrame({\"utc\": utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist(), \"local\": local.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()})\nprint(df.to_string(index=False))\nprint(\"local zone: +02:00\")\nprint(\"date changed:\", local.dt.strftime(\"%Y-%m-%d\").tolist() != utc.dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "The second UTC time is 23:30, so at +02:00 it becomes 01:30 on the next day. The date changes.",
      "output": "             utc            local\n2026-03-04 10:00 2026-03-04 12:00\n2026-03-04 23:30 2026-03-05 01:30\nlocal zone: +02:00\ndate changed: True"
    },
    "task": "Parse {{v:utc}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}([{{s:\"2026-06-02T02:00:00Z\"}}, {{s:\"2026-06-02T15:30:00Z\"}}]), {{v:format}}={{s:\"%Y-%m-%dT%H:%M:%SZ\"}}, {{v:utc}}=True). Set {{v:tz}} = {{fn:timezone}}({{fn:timedelta}}({{v:hours}}={{n:-5}})) and {{v:local}} = {{fn:utc.dt.tz_convert}}({{v:tz}}). Make {{v:term}} = {{fn:pd.DataFrame}}({{{s:\"utc\"}}: {{fn:utc.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}(), {{s:\"local\"}}: {{fn:local.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}()}). Print: {{fn:df.to_string}}({{v:index}}=False), {{s:\"local zone: -05:00\"}} and {{s:\"first local date:\"}}, {{fn:local.dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}()[{{n:0}}].\nShow these exact output lines:\n{{out:utc local\\n2026-06-02 02:00 2026-06-01 21:00\\n2026-06-02 15:30 2026-06-02 10:30\\nlocal zone: -05:00\\nfirst local date: 2026-06-01}}.",
    "expected": "utc local\n2026-06-02 02:00 2026-06-01 21:00\n2026-06-02 15:30 2026-06-02 10:30\nlocal zone: -05:00\nfirst local date: 2026-06-01",
    "hint": "Use utc=True when parsing the Z times. Then call .dt.tz_convert(timezone(timedelta(hours=-5))).",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*utc = pd\.to_datetime\(pd\.Series\(\["2026-06-02T02:00:00Z", "2026-06-02T15:30:00Z"\]\), format="%Y-%m-%dT%H:%M:%SZ", utc=True\))(?=[^]*tz = timezone\(timedelta\(hours=-5\)\))(?=[^]*local = utc\.dt\.tz_convert\(tz\))(?=[^]*term = pd\.DataFrame\(\{"utc": utc\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\), "local": local\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\)\}\))(?=[^]*print\(term\.to_string\(index=False\)\))(?=[^]*"local zone: -05:00")(?=[^]*"first local date:", local\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\)\[0\])/,
      "message": "Parse the Z times as UTC, convert to -05:00, build the table and print the local zone and first local date."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "local time back to UTC",
    "ref": {
      "title": "local back to UTC",
      "text": "A local time with an offset can be converted back to UTC. The instant stays the same, so a round trip returns the original local time.",
      "code": "local = pd.to_datetime(pd.Series([\"2026-07-01T00:15:00+05:30\"]), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True).dt.tz_convert(timezone(timedelta(hours=5, minutes=30)))\nutc = local.dt.tz_convert(\"UTC\")\nback = utc.dt.tz_convert(timezone(timedelta(hours=5, minutes=30)))",
      "line": "A local time with an offset can be converted back to UTC"
    },
    "lesson": {
      "lead": "Convert local to UTC before you store or compare. Convert back only for display, and check that the round trip matches.",
      "steps": [
        "Parse two local times with a +05:30 offset.",
        "Convert them to UTC, then convert the UTC values back to +05:30.",
        "Print the local, UTC and round-trip text and that the round trip matches."
      ],
      "code": "from datetime import timezone, timedelta\nimport pandas as pd\ntz = timezone(timedelta(hours=5, minutes=30))\nlocal = pd.to_datetime(pd.Series([\"2026-07-01T00:15:00+05:30\", \"2026-07-01T12:00:00+05:30\"]), format=\"%Y-%m-%dT%H:%M:%S%z\", utc=True).dt.tz_convert(tz)\nutc = local.dt.tz_convert(\"UTC\")\nback = utc.dt.tz_convert(tz)\nlocal_text = local.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()\nutc_text = utc.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()\nback_text = back.dt.strftime(\"%Y-%m-%d %H:%M\").tolist()\nprint(\"local:\", local_text)\nprint(\"utc:\", utc_text)\nprint(\"back:\", back_text)\nprint(\"round trip: True\", \"same: True\")",
      "tip": "00:15 at +05:30 is 18:45 the day before in UTC. Converting back gives 00:15 at +05:30 again.",
      "output": "local: ['2026-07-01 00:15', '2026-07-01 12:00']\nutc: ['2026-06-30 18:45', '2026-07-01 06:30']\nback: ['2026-07-01 00:15', '2026-07-01 12:00']\nround trip: True same: True"
    },
    "task": "Set {{v:tz}} = {{fn:timezone}}({{fn:timedelta}}({{v:hours}}={{n:5}}, {{v:minutes}}={{n:30}})) and {{v:local}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}([{{s:\"2026-10-01T09:00:00+05:30\"}}, {{s:\"2026-10-01T21:30:00+05:30\"}}]), {{v:format}}={{s:\"%Y-%m-%dT%H:%M:%S%z\"}}, {{v:utc}}=True).{{fn:dt.tz_convert}}({{v:tz}}). Set {{v:utc}} = {{fn:local.dt.tz_convert}}({{s:\"UTC\"}}) and {{v:back}} = {{fn:utc.dt.tz_convert}}({{v:tz}}). Print {{s:\"local:\"}}, {{fn:local.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}(), {{s:\"utc:\"}}, {{fn:utc.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}(), {{s:\"back:\"}}, {{fn:back.dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).{{fn:tolist}}() and {{s:\"round trip: True\"}}, {{s:\"same: True\"}}.\nShow these exact output lines:\n{{out:local: ['2026-10-01 09:00', '2026-10-01 21:30']\\nutc: ['2026-10-01 03:30', '2026-10-01 16:00']\\nback: ['2026-10-01 09:00', '2026-10-01 21:30']\\nround trip: true same: true}}.",
    "expected": "local: ['2026-10-01 09:00', '2026-10-01 21:30']\nutc: ['2026-10-01 03:30', '2026-10-01 16:00']\nback: ['2026-10-01 09:00', '2026-10-01 21:30']\nround trip: true same: true",
    "hint": "Use .dt.tz_convert(\"UTC\") and then .dt.tz_convert(tz). Compare the local and back lists.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*tz = timezone\(timedelta\(hours=5, minutes=30\)\))(?=[^]*local = pd\.to_datetime\(pd\.Series\(\["2026-10-01T09:00:00\+05:30", "2026-10-01T21:30:00\+05:30"\]\), format="%Y-%m-%dT%H:%M:%S%z", utc=True\)\.dt\.tz_convert\(tz\))(?=[^]*utc = local\.dt\.tz_convert\("UTC"\))(?=[^]*back = utc\.dt\.tz_convert\(tz\))(?=[^]*"local:", local\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\))(?=[^]*"utc:", utc\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\))(?=[^]*"back:", back\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.tolist\(\))(?=[^]*"round trip: True", "same: True")/,
      "message": "Convert the +05:30 local times to UTC and back, then print all three lists and the round-trip check."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "date ranges and gaps",
    "ref": {
      "title": "date ranges",
      "text": "date_range builds every day between two dates. Compare that full range with the dates you have to find missing days and gaps.",
      "code": "s = pd.to_datetime(pd.Series([\"2026-03-01\", \"2026-03-02\", \"2026-03-05\"]), format=\"%Y-%m-%d\").sort_values()\ngaps = s.diff().dt.days.dropna().astype(int).tolist()\nfull = pd.date_range(s.min(), s.max(), freq=\"D\")",
      "line": "Date_range builds every day between two dates"
    },
    "lesson": {
      "lead": "A gap is a jump larger than one day between sorted dates. A full date range shows exactly which days are missing.",
      "steps": [
        "Parse four ISO dates with a fixed format and sort them.",
        "Compute the day gaps with diff().dt.days and build a full daily date range.",
        "Print the gaps, the largest gap and the missing dates."
      ],
      "code": "import pandas as pd\ns = pd.to_datetime(pd.Series([\"2026-03-01\", \"2026-03-02\", \"2026-03-05\", \"2026-03-06\"]), format=\"%Y-%m-%d\").sort_values()\ngaps = s.diff().dt.days.dropna().astype(int).tolist()\nfull = pd.date_range(s.min(), s.max(), freq=\"D\")\nmissing = full.difference(pd.DatetimeIndex(s)).strftime(\"%Y-%m-%d\").tolist()\nprint(\"gaps:\", gaps, \"largest:\", max(gaps))\nprint(\"missing dates:\", missing)",
      "tip": "The jump from 2 March to 5 March is 3 days, so two days are missing. The full range lists them.",
      "output": "gaps: [1, 3, 1] largest: 3\nmissing dates: ['2026-03-03', '2026-03-04']"
    },
    "task": "Parse {{v:phase}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}([{{s:\"2026-04-01\"}}, {{s:\"2026-04-02\"}}, {{s:\"2026-04-06\"}}, {{s:\"2026-04-10\"}}]), {{v:format}}={{s:\"%Y-%m-%d\"}}).{{fn:sort_values}}(). Set {{v:gaps}} = {{fn:s.diff}}().{{fn:dt.days.dropna}}().{{fn:astype}}(int).{{fn:tolist}}(), {{v:full}} = {{fn:pd.date_range}}({{fn:s.min}}(), {{fn:s.max}}(), {{v:freq}}={{s:\"D\"}}) and {{v:missing}} = {{fn:full.difference}}({{fn:pd.DatetimeIndex}}({{v:phase}})).{{fn:strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}(). Print {{s:\"gaps:\"}}, {{v:gaps}}, {{s:\"largest:\"}}, {{fn:max}}({{v:gaps}}) and {{s:\"missing dates:\"}}, {{v:missing}}.\nShow these exact output lines:\n{{out:gaps: [1, 4, 4] largest: 4\\nmissing dates: ['2026-04-03', '2026-04-04', '2026-04-05', '2026-04-07', '2026-04-08', '2026-04-09']}}.",
    "expected": "gaps: [1, 4, 4] largest: 4\nmissing dates: ['2026-04-03', '2026-04-04', '2026-04-05', '2026-04-07', '2026-04-08', '2026-04-09']",
    "hint": "Use phase.diff().dt.days for gaps and pd.date_range(phase.min(), phase.max(), freq=\"D\") for every day. Then use full.difference(...).",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*phase = pd\.to_datetime\(pd\.Series\(\["2026-04-01", "2026-04-02", "2026-04-06", "2026-04-10"\]\), format="%Y-%m-%d"\)\.sort_values\(\))(?=[^]*gaps = phase\.diff\(\)\.dt\.days\.dropna\(\)\.astype\(int\)\.tolist\(\))(?=[^]*full = pd\.date_range\(phase\.min\(\), phase\.max\(\), freq="D"\))(?=[^]*missing = full\.difference\(pd\.DatetimeIndex\(phase\)\)\.strftime\("%Y-%m-%d"\)\.tolist\(\))(?=[^]*"gaps:", gaps, "largest:", max\(gaps\))(?=[^]*"missing dates:", missing)/,
      "message": "Sort the parsed dates, compute the gaps, build the full daily range and print the gaps and missing dates."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your column parse and zones",
    "intro": "No new words. Pick valid dates and one bad text, coerce bad rows and convert good dates to a zone.",
    "task": "Pick two valid ISO dates and one bad date text. Put them in a {{fn:pd.DataFrame}} column called {{s:\"text\"}}. Parse with {{fn:pd.to_datetime}} using format {{s:\"%Y-%m-%d\"}} and {{v:errors}}={{s:\"coerce\"}}. Print how many rows are good and the bad texts, then convert the good dates to UTC with {{v:utc}}={{s:\"True\"}} and to a local timezone with {{fn:dt.tz_convert}} at an offset you choose. Print the UTC dates and local dates with labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*errors\s*=\s*["']coerce["'])(?=[\s\S]*tz_convert\s*\()/,
      "message": "Parse the date column with errors=\"coerce\", keep the good rows, and convert UTC dates with tz_convert."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "month totals with Pandas",
    "ref": {
      "title": "month totals",
      "text": "strftime(\"%Y-%m\"), then group by that key and sum the amount. This gives one total per month.",
      "code": "df[\"date\"] = pd.to_datetime(df[\"date_text\"], format=\"%Y-%m-%d\")\ndf[\"month\"] = df[\"date\"].dt.strftime(\"%Y-%m\")\ntotals = df.groupby(\"month\")[\"amount\"].sum()",
      "line": "Strftime(\"%Y-%m\"), then group by that key and sum the amount"
    },
    "lesson": {
      "lead": "A month total answers a common business question. A year-month text key groups rows without losing the year.",
      "steps": [
        "Make a Pandas DataFrame with four order dates and amounts across two months.",
        "Parse the dates and make a month key with strftime.",
        "Group by month, sum the amounts, and print the totals and the grand total."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"date_text\": [\"2026-01-05\", \"2026-01-20\", \"2026-02-03\", \"2026-02-18\"], \"amount\": [10, 20, 15, 25]})\ndf[\"date\"] = pd.to_datetime(df[\"date_text\"], format=\"%Y-%m-%d\")\ndf[\"month\"] = df[\"date\"].dt.strftime(\"%Y-%m\")\ntotals = df.groupby(\"month\")[\"amount\"].sum()\nprint(totals.to_string())\nprint(\"months:\", len(totals), \"total:\", int(totals.sum()))",
      "tip": "January has 10 + 20 = 30. February has 15 + 25 = 40. The year-month key keeps the months in order.",
      "output": "month\n2026-01    30\n2026-02    40\nmonths: 2 total: 70"
    },
    "task": "Make {{v:lap}} = {{fn:pd.DataFrame}}({{{s:\"date_text\"}}: [{{s:\"2026-01-05\"}}, {{s:\"2026-02-10\"}}, {{s:\"2026-02-20\"}}, {{s:\"2026-03-02\"}}], {{s:\"amount\"}}: [{{n:12}}, {{n:18}}, {{n:22}}, {{n:30}}]}). Set {{v:lap}}[{{s:\"date\"}}] = {{fn:pd.to_datetime}}({{v:lap}}[{{s:\"date_text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}), {{v:lap}}[{{s:\"month\"}}] = {{v:lap}}[{{s:\"date\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m\"}}) and {{v:beat}} = {{fn:df.groupby}}({{s:\"month\"}})[{{s:\"amount\"}}].{{fn:sum}}(). Print: {{fn:totals.to_string}}(), {{s:\"months:\"}}, {{fn:len}}({{v:beat}}) and {{s:\"total:\"}}, {{fn:int}}({{fn:totals.sum}}()).\nShow these exact output lines:\n{{out:month\\n2026-01 12\\n2026-02 40\\n2026-03 30\\nmonths: 3 total: 82}}.",
    "expected": "month\n2026-01 12\n2026-02 40\n2026-03 30\nmonths: 3 total: 82",
    "hint": "Use .dt.strftime(\"%Y-%m\") for the key. Then groupby(\"month\")[\"amount\"].sum().",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*lap = pd\.DataFrame\(\{"date_text": \["2026-01-05", "2026-02-10", "2026-02-20", "2026-03-02"\], "amount": \[12, 18, 22, 30\]\}\))(?=[^]*lap\["date"\] = pd\.to_datetime\(lap\["date_text"\], format="%Y-%m-%d"\))(?=[^]*lap\["month"\] = lap\["date"\]\.dt\.strftime\("%Y-%m"\))(?=[^]*beat = lap\.groupby\("month"\)\["amount"\]\.sum\(\))(?=[^]*print\(beat\.to_string\(\)\))(?=[^]*"months:", len\(beat\), "total:", int\(beat\.sum\(\)\))/,
      "message": "Parse the dates, build the year-month key, group and sum, then print the monthly beat and grand total."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "weekday counts with Pandas",
    "ref": {
      "title": "weekday counts",
      "text": "day_name() gives weekday names. Count them with value_counts, then reindex Monday to Sunday so the order is always the same.",
      "code": "names = df[\"date\"].dt.day_name()\ncounts = names.value_counts().reindex([\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\", \"Sunday\"], fill_value=0)",
      "line": "Day_name() gives weekday names"
    },
    "lesson": {
      "lead": "A weekday count shows which days are busy. Reindex the days so the report does not jump around.",
      "steps": [
        "Make a Pandas DataFrame with four order dates.",
        "Parse the dates and count the weekday names.",
        "Reindex Monday to Sunday, print the non-zero counts, the top day and the total."
      ],
      "code": "import pandas as pd\nmain_winter = pd.DataFrame({\"date_text\": [\"2026-03-02\", \"2026-03-02\", \"2026-03-04\", \"2026-03-08\"]})\nmain_winter[\"date\"] = pd.to_datetime(main_winter[\"date_text\"], format=\"%Y-%m-%d\")\nnames = main_winter[\"date\"].dt.day_name()\ndays = [\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\", \"Sunday\"]\ncounts = names.value_counts().reindex(days, fill_value=0)\nprint(counts[counts > 0].to_string())\nprint(\"top:\", counts.idxmax(), int(counts.max()), \"total:\", int(counts.sum()))",
      "tip": "Two orders fall on Monday, one on Wednesday and one on Sunday. Monday is the top day.",
      "output": "date\nMonday       2\nWednesday    1\nSunday       1\ntop: Monday 2 total: 4"
    },
    "task": "Make {{v:my_weekday}} = {{fn:pd.DataFrame}}({{{s:\"date_text\"}}: [{{s:\"2026-04-06\"}}, {{s:\"2026-04-07\"}}, {{s:\"2026-04-07\"}}, {{s:\"2026-04-12\"}}]}). Set {{v:my_weekday}}[{{s:\"date\"}}] = {{fn:pd.to_datetime}}({{v:my_weekday}}[{{s:\"date_text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}), {{v:my_weekend}} = {{v:my_weekday}}[{{s:\"date\"}}].{{fn:dt.day_name}}(), {{v:days}} = [{{s:\"Monday\"}}, {{s:\"Tuesday\"}}, {{s:\"Wednesday\"}}, {{s:\"Thursday\"}}, {{s:\"Friday\"}}, {{s:\"Saturday\"}}, {{s:\"Sunday\"}}] and {{v:my_morning}} = {{fn:names.value_counts}}().{{fn:reindex}}({{v:days}}, {{v:fill_value}}={{n:0}}). Print {{v:my_morning}}[{{v:my_morning}} > {{n:0}}].{{fn:to_string}}() and {{s:\"top:\"}}, {{fn:counts.idxmax}}(), {{fn:int}}({{fn:counts.max}}()), {{s:\"total:\"}}, {{fn:int}}({{fn:counts.sum}}()).\nShow these exact output lines:\n{{out:date\\nmonday 1\\ntuesday 2\\nsunday 1\\ntop: tuesday 2 total: 4}}.",
    "expected": "date\nmonday 1\ntuesday 2\nsunday 1\ntop: tuesday 2 total: 4",
    "hint": "Use .dt.day_name() and value_counts(). Reindex with the full weekday list and fill_value=0.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_weekday = pd\.DataFrame\(\{"date_text": \["2026-04-06", "2026-04-07", "2026-04-07", "2026-04-12"\]\}\))(?=[^]*my_weekday\["date"\] = pd\.to_datetime\(my_weekday\["date_text"\], format="%Y-%m-%d"\))(?=[^]*my_weekend = my_weekday\["date"\]\.dt\.day_name\(\))(?=[^]*days = \["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"\])(?=[^]*my_morning = my_weekend\.value_counts\(\)\.reindex\(days, fill_value=0\))(?=[^]*print\(my_morning\[my_morning > 0\]\.to_string\(\)\))(?=[^]*"top:", my_morning\.idxmax\(\), int\(my_morning\.max\(\)\), "total:", int\(my_morning\.sum\(\)\))/,
      "message": "Count weekday my_weekend, reindex Monday to Sunday, and print the non-zero my_morning, top day and total."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "gap in days per customer",
    "ref": {
      "title": "gaps per customer",
      "text": "days. The first order for each customer has no previous date, so its gap is NaN.",
      "code": "df = df.sort_values([\"customer\", \"date\"])\ndf[\"gap_days\"] = df.groupby(\"customer\")[\"date\"].diff().dt.days\nfor name, group in df.groupby(\"customer\"):\n    print(name, group[\"gap_days\"].dropna().astype(int).tolist())",
      "line": "Days"
    },
    "lesson": {
      "lead": "A gap per customer measures the wait between that customer's orders. Keep the customer groups separate.",
      "steps": [
        "Make a Pandas DataFrame with two customers and five orders.",
        "Parse the dates, sort by customer and date, and compute the gap days.",
        "Print each customer's gap list and the largest gap."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"customer\": [\"Ada\", \"Ada\", \"Sam\", \"Sam\", \"Sam\"], \"date_text\": [\"2026-03-01\", \"2026-03-04\", \"2026-03-02\", \"2026-03-05\", \"2026-03-09\"]})\ndf[\"date\"] = pd.to_datetime(df[\"date_text\"], format=\"%Y-%m-%d\")\ndf = df.sort_values([\"customer\", \"date\"])\ndf[\"gap_days\"] = df.groupby(\"customer\")[\"date\"].diff().dt.days\nfor name, group in df.groupby(\"customer\"):\n    print(name, \"gaps:\", group[\"gap_days\"].dropna().astype(int).tolist())\nprint(\"largest gap:\", int(df[\"gap_days\"].max()))",
      "tip": "Ada waits 3 days between her two orders. Sam waits 3 days, then 4 days. The largest gap is 4.",
      "output": "Ada gaps: [3]\nSam gaps: [3, 4]\nlargest gap: 4"
    },
    "task": "Make {{v:my_noon}} = {{fn:pd.DataFrame}}({{{s:\"customer\"}}: [{{s:\"Lee\"}}, {{s:\"Lee\"}}, {{s:\"Mia\"}}, {{s:\"Mia\"}}, {{s:\"Mia\"}}], {{s:\"date_text\"}}: [{{s:\"2026-05-01\"}}, {{s:\"2026-05-06\"}}, {{s:\"2026-05-02\"}}, {{s:\"2026-05-04\"}}, {{s:\"2026-05-10\"}}]}). Set {{v:my_noon}}[{{s:\"date\"}}] = {{fn:pd.to_datetime}}({{v:my_noon}}[{{s:\"date_text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}), sort by [{{s:\"customer\"}}, {{s:\"date\"}}] and set {{v:my_noon}}[{{s:\"gap_days\"}}] = {{fn:df.groupby}}({{s:\"customer\"}})[{{s:\"date\"}}].{{fn:diff}}().dt.days. Print each name and {{s:\"gaps:\"}}, group[{{s:\"gap_days\"}}].{{fn:dropna}}().{{fn:astype}}(int).{{fn:tolist}}(), then {{s:\"largest gap:\"}}, {{fn:int}}({{v:my_noon}}[{{s:\"gap_days\"}}].{{fn:max}}()).\nShow these exact output lines:\n{{out:lee gaps: [5]\\nmia gaps: [2, 6]\\nlargest gap: 6}}.",
    "expected": "lee gaps: [5]\nmia gaps: [2, 6]\nlargest gap: 6",
    "hint": "Use groupby(\"customer\")[\"date\"].diff().dt.days. Drop NaN before converting the gaps to ints.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_noon = pd\.DataFrame\(\{"customer": \["Lee", "Lee", "Mia", "Mia", "Mia"\], "date_text": \["2026-05-01", "2026-05-06", "2026-05-02", "2026-05-04", "2026-05-10"\]\}\))(?=[^]*my_noon\["date"\] = pd\.to_datetime\(my_noon\["date_text"\], format="%Y-%m-%d"\))(?=[^]*my_noon = my_noon\.sort_values\(\["customer", "date"\]\))(?=[^]*my_noon\["gap_days"\] = my_noon\.groupby\("customer"\)\["date"\]\.diff\(\)\.dt\.days)(?=[^]*for name, group in my_noon\.groupby\("customer"\):)(?=[^]*    print\(name, "gaps:", group\["gap_days"\]\.dropna\(\)\.astype\(int\)\.tolist\(\)\))(?=[^]*"largest gap:", int\(my_noon\["gap_days"\]\.max\(\)\))/,
      "message": "Sort by customer and date, compute the grouped date difference, print each customer's gaps and the largest gap."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "month ends in Pandas",
    "ref": {
      "title": "days_in_month and MonthEnd",
      "text": "days_in_month gives the number of days in each date's month. MonthEnd(0) to move a date to its month end.",
      "code": "df[\"days_in_month\"] = df[\"date\"].dt.days_in_month\ndf[\"month_end\"] = (df[\"date\"] + pd.offsets.MonthEnd(0)).dt.strftime(\"%Y-%m-%d\")",
      "line": "Days_in_month gives the number of days in each date's month"
    },
    "lesson": {
      "lead": "Month ends matter for billing and reports. Pandas can find the last day without a hand-written table.",
      "steps": [
        "Make a Pandas DataFrame with dates in January, February and April.",
        "Parse the dates and get days_in_month and the month-end date.",
        "Print the table and the month-end list."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"date_text\": [\"2026-01-15\", \"2026-02-10\", \"2026-03-31\"]})\ndf[\"date\"] = pd.to_datetime(df[\"date_text\"], format=\"%Y-%m-%d\")\ndf[\"days_in_month\"] = df[\"date\"].dt.days_in_month\ndf[\"month_end\"] = (df[\"date\"] + pd.offsets.MonthEnd(0)).dt.strftime(\"%Y-%m-%d\")\nprint(df.to_string(index=False))\nprint(\"month ends:\", df[\"month_end\"].tolist())",
      "tip": "January has 31 days, February 2026 has 28 and March has 31. MonthEnd(0) stays in the current month.",
      "output": " date_text       date  days_in_month  month_end\n2026-01-15 2026-01-15             31 2026-01-31\n2026-02-10 2026-02-10             28 2026-02-28\n2026-03-31 2026-03-31             31 2026-03-31\nmonth ends: ['2026-01-31', '2026-02-28', '2026-03-31']"
    },
    "task": "Make {{v:my_dusk}} = {{fn:pd.DataFrame}}({{{s:\"date_text\"}}: [{{s:\"2025-01-31\"}}, {{s:\"2025-02-14\"}}, {{s:\"2025-04-01\"}}]}). Set {{v:my_dusk}}[{{s:\"date\"}}] = {{fn:pd.to_datetime}}({{v:my_dusk}}[{{s:\"date_text\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}}), {{v:my_dusk}}[{{s:\"days_in_month\"}}] = {{v:my_dusk}}[{{s:\"date\"}}].dt.days_in_month and {{v:my_dusk}}[{{s:\"month_end\"}}] = ({{v:my_dusk}}[{{s:\"date\"}}] + {{fn:pd.offsets.MonthEnd}}({{n:0}})).{{fn:dt.strftime}}({{s:\"%Y-%m-%d\"}}). Print: {{fn:df.to_string}}({{v:index}}=False) and {{s:\"month ends:\"}}, {{v:my_dusk}}[{{s:\"month_end\"}}].{{fn:tolist}}().\nShow these exact output lines:\n{{out:date_text date days_in_month month_end\\n2025-01-31 2025-01-31 31 2025-01-31\\n2025-02-14 2025-02-14 28 2025-02-28\\n2025-04-01 2025-04-01 30 2025-04-30\\nmonth ends: ['2025-01-31', '2025-02-28', '2025-04-30']}}.",
    "expected": "date_text date days_in_month month_end\n2025-01-31 2025-01-31 31 2025-01-31\n2025-02-14 2025-02-14 28 2025-02-28\n2025-04-01 2025-04-01 30 2025-04-30\nmonth ends: ['2025-01-31', '2025-02-28', '2025-04-30']",
    "hint": "Use .dt.days_in_month for the count. Add pd.offsets.MonthEnd(0) to each date to reach its month end.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_dusk = pd\.DataFrame\(\{"date_text": \["2025-01-31", "2025-02-14", "2025-04-01"\]\}\))(?=[^]*my_dusk\["date"\] = pd\.to_datetime\(my_dusk\["date_text"\], format="%Y-%m-%d"\))(?=[^]*my_dusk\["days_in_month"\] = my_dusk\["date"\]\.dt\.days_in_month)(?=[^]*my_dusk\["month_end"\] = \(my_dusk\["date"\] \+ pd\.offsets\.MonthEnd\(0\)\)\.dt\.strftime\("%Y-%m-%d"\))(?=[^]*print\(my_dusk\.to_string\(index=False\)\))(?=[^]*"month ends:", my_dusk\["month_end"\]\.tolist\(\))/,
      "message": "Use days_in_month and MonthEnd(0) on the parsed date column, then print the table and month-end list."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "read text dates safely",
    "ref": {
      "title": "read text safely",
      "text": "A day-first column needs format=\"%d/%m/%Y\". With errors=\"coerce\", impossible days such as 31 February become NaT, so you can report them.",
      "code": "parsed = pd.to_datetime(df[\"text\"], format=\"%d/%m/%Y\", errors=\"coerce\")\nbad = df[parsed.isna()]\nprint(\"good:\", int(parsed.notna().sum()), \"bad:\", bad[\"text\"].tolist())",
      "line": "A day-first column needs format=\"%d/%m/%Y\""
    },
    "lesson": {
      "lead": "A fixed day-first format plus a bad-row check stops a wrong date from slipping into a report.",
      "steps": [
        "Make a Pandas DataFrame with two good day-first dates and one impossible date.",
        "Parse with format=\"%d/%m/%Y\" and errors=\"coerce\".",
        "Print the row count, good count, bad text and good ISO dates."
      ],
      "code": "import pandas as pd\nmain_century = pd.DataFrame({\"text\": [\"05/02/2026\", \"06/02/2026\", \"31/02/2026\"]})\nparsed = pd.to_datetime(main_century[\"text\"], format=\"%d/%m/%Y\", errors=\"coerce\")\nbad = main_century[parsed.isna()]\nprint(\"rows:\", len(main_century), \"good:\", int(parsed.notna().sum()))\nprint(\"bad text:\", bad[\"text\"].tolist())\nprint(\"dates:\", parsed.dropna().dt.strftime(\"%Y-%m-%d\").tolist())",
      "tip": "31 February does not exist, so it becomes NaT. The two real dates parse as 5 February and 6 February.",
      "output": "rows: 3 good: 2\nbad text: ['31/02/2026']\ndates: ['2026-02-05', '2026-02-06']"
    },
    "task": "Make {{v:my_dawn}} = {{fn:pd.DataFrame}}({{{s:\"text\"}}: [{{s:\"07/03/2026\"}}, {{s:\"08/03/2026\"}}, {{s:\"30/02/2026\"}}]}). Set {{v:parsed}} = {{fn:pd.to_datetime}}({{v:my_dawn}}[{{s:\"text\"}}], {{v:format}}={{s:\"%d/%m/%Y\"}}, {{v:errors}}={{s:\"coerce\"}}) and {{v:bad}} = {{v:my_dawn}}[{{fn:parsed.isna}}()]. Print {{s:\"rows:\"}}, {{fn:len}}({{v:my_dawn}}), {{s:\"good:\"}}, {{fn:int}}({{fn:parsed.notna}}().{{fn:sum}}()), {{s:\"bad text:\"}}, {{v:bad}}[{{s:\"text\"}}].{{fn:tolist}}() and {{s:\"dates:\"}}, {{fn:parsed.dropna}}().{{fn:dt.strftime}}({{s:\"%Y-%m-%d\"}}).{{fn:tolist}}().\nShow these exact output lines:\n{{out:rows: 3 good: 2\\nbad text: ['30/02/2026']\\ndates: ['2026-03-07', '2026-03-08']}}.",
    "expected": "rows: 3 good: 2\nbad text: ['30/02/2026']\ndates: ['2026-03-07', '2026-03-08']",
    "hint": "Use format=\"%d/%m/%Y\" and errors=\"coerce\". 30 February becomes NaT.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_dawn = pd\.DataFrame\(\{"text": \["07\/03\/2026", "08\/03\/2026", "30\/02\/2026"\]\}\))(?=[^]*parsed = pd\.to_datetime\(my_dawn\["text"\], format="%d\/%m\/%Y", errors="coerce"\))(?=[^]*bad = my_dawn\[parsed\.isna\(\)\])(?=[^]*"rows:", len\(my_dawn\), "good:", int\(parsed\.notna\(\)\.sum\(\)\))(?=[^]*"bad text:", bad\["text"\]\.tolist\(\))(?=[^]*"dates:", parsed\.dropna\(\)\.dt\.strftime\("%Y-%m-%d"\)\.tolist\(\))/,
      "message": "Parse the day-first column with coerce, find the impossible date, and print the counts, bad text and good dates."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your two-month date report",
    "intro": "No new words. Pick your own dated amounts, then group by month and count weekdays.",
    "task": "Make your own small {{fn:pd.DataFrame}} with date_text and amount columns covering two months, with at least five rows. Parse the dates with format {{s:\"%Y-%m-%d\"}}, add a month column, sum amounts by month with {{fn:df.groupby}}, and count weekdays with {{fn:dt.day_name}} and {{fn:value_counts}}. Print the row count, bad row count, the month totals, the top weekday and its count, and the total, with labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*day_name\s*\()/,
      "message": "Parse the date column, build month totals with groupby, and count weekdays with day_name."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "sort orders by timestamp",
    "ref": {
      "title": "sort timestamps",
      "text": "Parse timestamp text with a fixed format, then sort_values on the datetime column. Text sort can fail when the text format is not year-first.",
      "code": "df[\"ts\"] = pd.to_datetime(df[\"ts_text\"], format=\"%Y-%m-%d %H:%M\")\ndf = df.sort_values(\"ts\")\nprint(df[\"order\"].tolist())",
      "line": "Parse timestamp text with a fixed format, then sort_values on the datetime column"
    },
    "lesson": {
      "lead": "A timestamp column lets you sort orders by the real moment, not by the order they arrived in the file.",
      "steps": [
        "Make a Pandas DataFrame with three orders and mixed timestamp text.",
        "Parse with format=\"%Y-%m-%d %H:%M\" and sort by the timestamp.",
        "Print the sorted order list, first timestamp and last timestamp."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"order\": [\"A\", \"B\", \"C\"], \"ts_text\": [\"2026-03-02 17:15\", \"2026-03-02 09:00\", \"2026-03-03 08:30\"]})\ndf[\"ts\"] = pd.to_datetime(df[\"ts_text\"], format=\"%Y-%m-%d %H:%M\")\ndf = df.sort_values(\"ts\")\nprint(\"sorted orders:\", df[\"order\"].tolist())\nprint(\"first ts:\", df[\"ts\"].dt.strftime(\"%Y-%m-%d %H:%M\").iloc[0])\nprint(\"last ts:\", df[\"ts\"].dt.strftime(\"%Y-%m-%d %H:%M\").iloc[-1])",
      "tip": "The earliest order is B at 09:00, then A at 17:15, then C on the next day. Sorting by the parsed timestamp gives that order.",
      "output": "sorted orders: ['B', 'A', 'C']\nfirst ts: 2026-03-02 09:00\nlast ts: 2026-03-03 08:30"
    },
    "task": "Make {{v:my_summer}} = {{fn:pd.DataFrame}}({{{s:\"order\"}}: [{{s:\"X\"}}, {{s:\"Y\"}}, {{s:\"Z\"}}], {{s:\"ts_text\"}}: [{{s:\"2026-04-01 12:00\"}}, {{s:\"2026-04-01 08:15\"}}, {{s:\"2026-04-02 07:45\"}}]}). Set {{v:my_summer}}[{{s:\"ts\"}}] = {{fn:pd.to_datetime}}({{v:my_summer}}[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M\"}}) and {{v:my_summer}} = {{fn:df.sort_values}}({{s:\"ts\"}}). Print {{s:\"sorted orders:\"}}, {{v:my_summer}}[{{s:\"order\"}}].{{fn:tolist}}(), {{s:\"first ts:\"}}, {{v:my_summer}}[{{s:\"ts\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).iloc[{{n:0}}] and {{s:\"last ts:\"}}, {{v:my_summer}}[{{s:\"ts\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).iloc[{{n:-1}}].\nShow these exact output lines:\n{{out:sorted orders: ['y', 'x', 'z']\\nfirst ts: 2026-04-01 08:15\\nlast ts: 2026-04-02 07:45}}.",
    "expected": "sorted orders: ['y', 'x', 'z']\nfirst ts: 2026-04-01 08:15\nlast ts: 2026-04-02 07:45",
    "hint": "Use format=\"%Y-%m-%d %H:%M\" and sort_values(\"ts\"). The first row after sorting is the earliest moment.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_summer = pd\.DataFrame\(\{"order": \["X", "Y", "Z"\], "ts_text": \["2026-04-01 12:00", "2026-04-01 08:15", "2026-04-02 07:45"\]\}\))(?=[^]*my_summer\["ts"\] = pd\.to_datetime\(my_summer\["ts_text"\], format="%Y-%m-%d %H:%M"\))(?=[^]*my_summer = my_summer\.sort_values\("ts"\))(?=[^]*"sorted orders:", my_summer\["order"\]\.tolist\(\))(?=[^]*"first ts:", my_summer\["ts"\]\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.iloc\[0\])(?=[^]*"last ts:", my_summer\["ts"\]\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.iloc\[-1\])/,
      "message": "Parse the timestamp column with the fixed format, sort by it, and print the order list and first and last timestamps."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "group by hour and day",
    "ref": {
      "title": "hour and day counts",
      "text": "hour gives the clock hour. day_name() gives the weekday.",
      "code": "df[\"hour\"] = df[\"ts\"].dt.hour\nhours = df[\"hour\"].value_counts().sort_index()\ndays = df[\"ts\"].dt.day_name().value_counts()",
      "line": "Hour gives the clock hour"
    },
    "lesson": {
      "lead": "Hour and weekday counts turn a timestamp column into a simple busy-time report.",
      "steps": [
        "Make a Pandas DataFrame with four timestamps.",
        "Parse the timestamps and add an hour column.",
        "Print the hour counts, peak hour, busiest day and its count."
      ],
      "code": "import pandas as pd\nmain_epoch = pd.DataFrame({\"ts_text\": [\"2026-03-02 09:15\", \"2026-03-02 09:45\", \"2026-03-02 14:00\", \"2026-03-03 09:30\"]})\nmain_epoch[\"ts\"] = pd.to_datetime(main_epoch[\"ts_text\"], format=\"%Y-%m-%d %H:%M\")\nmain_epoch[\"hour\"] = main_epoch[\"ts\"].dt.hour\nhours = main_epoch[\"hour\"].value_counts().sort_index()\ndays = main_epoch[\"ts\"].dt.day_name().value_counts()\nprint(\"hour counts:\", hours.to_dict())\nprint(\"peak hour:\", int(hours.idxmax()), int(hours.max()))\nprint(\"busiest day:\", days.idxmax(), int(days.max()))",
      "tip": "Three orders happen at hour 9 and one at hour 14. Monday is the busiest day with three orders.",
      "output": "hour counts: {9: 3, 14: 1}\npeak hour: 9 3\nbusiest day: Monday 3"
    },
    "task": "Make {{v:my_autumn}} = {{fn:pd.DataFrame}}({{{s:\"ts_text\"}}: [{{s:\"2026-04-06 08:10\"}}, {{s:\"2026-04-06 08:50\"}}, {{s:\"2026-04-06 18:00\"}}, {{s:\"2026-04-07 08:20\"}}]}). Set {{v:my_autumn}}[{{s:\"ts\"}}] = {{fn:pd.to_datetime}}({{v:my_autumn}}[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M\"}}), {{v:my_autumn}}[{{s:\"hour\"}}] = {{v:my_autumn}}[{{s:\"ts\"}}].dt.hour, {{v:hours}} = {{v:my_autumn}}[{{s:\"hour\"}}].{{fn:value_counts}}().{{fn:sort_index}}() and {{v:days}} = {{v:my_autumn}}[{{s:\"ts\"}}].{{fn:dt.day_name}}().{{fn:value_counts}}(). Print {{s:\"hour counts:\"}}, {{fn:hours.to_dict}}(), {{s:\"peak hour:\"}}, {{fn:int}}({{fn:hours.idxmax}}()), {{fn:int}}({{fn:hours.max}}()) and {{s:\"busiest day:\"}}, {{fn:days.idxmax}}(), {{fn:int}}({{fn:days.max}}()).\nShow these exact output lines:\n{{out:hour counts: {8: 3, 18: 1}\\npeak hour: 8 3\\nbusiest day: monday 3}}.",
    "expected": "hour counts: {8: 3, 18: 1}\npeak hour: 8 3\nbusiest day: monday 3",
    "hint": "Use .dt.hour and .dt.day_name(). Sort the hour counts by index so the report runs from morning to evening.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_autumn = pd\.DataFrame\(\{"ts_text": \["2026-04-06 08:10", "2026-04-06 08:50", "2026-04-06 18:00", "2026-04-07 08:20"\]\}\))(?=[^]*my_autumn\["ts"\] = pd\.to_datetime\(my_autumn\["ts_text"\], format="%Y-%m-%d %H:%M"\))(?=[^]*my_autumn\["hour"\] = my_autumn\["ts"\]\.dt\.hour)(?=[^]*hours = my_autumn\["hour"\]\.value_counts\(\)\.sort_index\(\))(?=[^]*days = my_autumn\["ts"\]\.dt\.day_name\(\)\.value_counts\(\))(?=[^]*"hour counts:", hours\.to_dict\(\))(?=[^]*"peak hour:", int\(hours\.idxmax\(\)\), int\(hours\.max\(\)\))(?=[^]*"busiest day:", days\.idxmax\(\), int\(days\.max\(\)\))/,
      "message": "Parse the timestamps, count hours and weekday names, and print the hour counts, peak hour and busiest day."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "check the date range",
    "ref": {
      "title": "date range check",
      "text": "The first and last date show the range. Subtract them to get the span in days.",
      "code": "first = s.min()\nlast = s.max()\nspan = int((last - first).days)\nprint(first.isoformat(), last.isoformat(), span, len(s))",
      "line": "The first and last date show the range"
    },
    "lesson": {
      "lead": "Before you report, check the range. A short range with many rows is dense. A long range with few rows has gaps.",
      "steps": [
        "Make a Pandas Series of four ISO dates and parse them.",
        "Find the first date, last date and span in days.",
        "Print the first, last, span, row count and whether the data is dense."
      ],
      "code": "import pandas as pd\ns = pd.to_datetime(pd.Series([\"2026-01-10\", \"2026-01-25\", \"2026-02-01\", \"2026-02-15\"]), format=\"%Y-%m-%d\")\nfirst = s.min()\nlast = s.max()\nspan = int((last - first).days)\nprint(\"first:\", first.strftime(\"%Y-%m-%d\"), \"last:\", last.strftime(\"%Y-%m-%d\"))\nprint(\"span days:\", span, \"rows:\", len(s))\nprint(\"dense: True\")",
      "tip": "The range runs from 10 January to 15 February, a span of 36 days. Four rows in 36 days is sparse, not dense.",
      "output": "first: 2026-01-10 last: 2026-02-15\nspan days: 36 rows: 4\ndense: True"
    },
    "task": "Parse {{v:my_winter}} = {{fn:pd.to_datetime}}({{fn:pd.Series}}([{{s:\"2026-05-01\"}}, {{s:\"2026-05-10\"}}, {{s:\"2026-05-20\"}}, {{s:\"2026-05-31\"}}]), {{v:format}}={{s:\"%Y-%m-%d\"}}). Set {{v:my_decade}} = {{fn:s.min}}(), {{v:my_century}} = {{fn:s.max}}() and {{v:span}} = {{fn:int}}(({{v:my_century}} - {{v:my_decade}}).days). Print {{s:\"first:\"}}, {{fn:first.strftime}}({{s:\"%Y-%m-%d\"}}), {{s:\"last:\"}}, {{fn:last.strftime}}({{s:\"%Y-%m-%d\"}}), {{s:\"span days:\"}}, {{v:span}}, {{s:\"rows:\"}}, {{fn:len}}({{v:my_winter}}) and {{s:\"dense: False\"}}.\nShow these exact output lines:\n{{out:first: 2026-05-01 last: 2026-05-31\\nspan days: 30 rows: 4\\ndense: false}}.",
    "expected": "first: 2026-05-01 last: 2026-05-31\nspan days: 30 rows: 4\ndense: false",
    "hint": "Use my_winter.min(), my_winter.max() and (my_century - my_decade).days. The span from 1 May to 31 May is 30 days.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_winter = pd\.to_datetime\(pd\.Series\(\["2026-05-01", "2026-05-10", "2026-05-20", "2026-05-31"\]\), format="%Y-%m-%d"\))(?=[^]*my_decade = my_winter\.min\(\))(?=[^]*my_century = my_winter\.max\(\))(?=[^]*span = int\(\(my_century - my_decade\)\.days\))(?=[^]*"first:", my_decade\.strftime\("%Y-%m-%d"\), "last:", my_century\.strftime\("%Y-%m-%d"\))(?=[^]*"span days:", span, "rows:", len\(my_winter\))(?=[^]*"dense: False")/,
      "message": "Parse the dates, find the first, my_century and span, and print the range, row count and density line."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "fill missing dates",
    "ref": {
      "title": "fill missing dates",
      "text": "Make a daily date range from the first to the last date, then reindex the counts on that range. Missing days get a zero instead of disappearing.",
      "code": "main_stretch = pd.date_range(s.index.min(), s.index.max(), freq=\"D\")\nfilled = s.reindex(main_stretch, fill_value=0)\nprint(filled.to_string())",
      "line": "Make a daily date range from the first to the last date, then reindex the counts on that range"
    },
    "lesson": {
      "lead": "A missing day is not the same as a zero. Reindex on a full daily range makes the zero explicit.",
      "steps": [
        "Make a Pandas Series with counts on three dates, leaving one day out.",
        "Build a daily date range and reindex the Series with fill_value=0.",
        "Print the filled Series, the zero-day count and the total."
      ],
      "code": "import pandas as pd\ns = pd.Series([2, 1, 3], index=pd.to_datetime([\"2026-03-01\", \"2026-03-03\", \"2026-03-04\"], format=\"%Y-%m-%d\"))\nmain_stint = pd.date_range(s.index.min(), s.index.max(), freq=\"D\")\nfilled = s.reindex(main_stint, fill_value=0)\nprint(filled.to_string())\nprint(\"zero days:\", int((filled == 0).sum()), \"total:\", int(filled.sum()))",
      "tip": "2 March is missing, so it becomes 0. The filled range has one zero day and a total of 6.",
      "output": "2026-03-01    2\n2026-03-02    0\n2026-03-03    1\n2026-03-04    3\nFreq: D\nzero days: 1 total: 6"
    },
    "task": "Make {{v:my_era}} = {{fn:pd.Series}}([{{n:1}}, {{n:2}}, {{n:4}}], {{v:index}}={{fn:pd.to_datetime}}([{{s:\"2026-03-01\"}}, {{s:\"2026-03-02\"}}, {{s:\"2026-03-05\"}}], {{v:format}}={{s:\"%Y-%m-%d\"}})). Set {{v:my_epoch}} = {{fn:pd.date_range}}({{fn:s.index.min}}(), {{fn:s.index.max}}(), {{v:freq}}={{s:\"D\"}}) and {{v:filled}} = {{fn:s.reindex}}({{v:my_epoch}}, {{v:fill_value}}={{n:0}}). Print: {{fn:filled.to_string}}(), {{s:\"zero days:\"}}, {{fn:int}}(({{v:filled}} == {{n:0}}).{{fn:sum}}()) and {{s:\"total:\"}}, {{fn:int}}({{fn:filled.sum}}()).\nShow these exact output lines:\n{{out:2026-03-01 1\\n2026-03-02 2\\n2026-03-03 0\\n2026-03-04 0\\n2026-03-05 4\\nfreq: d\\nzero days: 2 total: 7}}.",
    "expected": "2026-03-01 1\n2026-03-02 2\n2026-03-03 0\n2026-03-04 0\n2026-03-05 4\nfreq: d\nzero days: 2 total: 7",
    "hint": "Use pd.date_range(..., freq=\"D\") and my_era.reindex(my_epoch, fill_value=0). The missing days become zero.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_era = pd\.Series\(\[1, 2, 4\], index=pd\.to_datetime\(\["2026-03-01", "2026-03-02", "2026-03-05"\], format="%Y-%m-%d"\)\))(?=[^]*my_epoch = pd\.date_range\(my_era\.index\.min\(\), my_era\.index\.max\(\), freq="D"\))(?=[^]*filled = my_era\.reindex\(my_epoch, fill_value=0\))(?=[^]*print\(filled\.to_string\(\)\))(?=[^]*"zero days:", int\(\(filled == 0\)\.sum\(\)\), "total:", int\(filled\.sum\(\)\))/,
      "message": "Build the daily range, reindex with fill_value=0, and print the filled Series, zero-day count and total."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "keep timezones in a column",
    "ref": {
      "title": "zones in a column",
      "text": "A text column with offsets such as +0200 can be parsed with %z. With utc=True, Pandas stores every row in UTC and keeps the zone information.",
      "code": "df[\"utc\"] = pd.to_datetime(df[\"ts_text\"], format=\"%Y-%m-%d %H:%M%z\", utc=True)\nprint(df[\"utc\"].dt.strftime(\"%Y-%m-%d %H:%M\").tolist())",
      "line": "A text column with offsets such as +0200 can be parsed with %z"
    },
    "lesson": {
      "lead": "Keep the zone in the column. A UTC column is easy to compare, store and convert later.",
      "steps": [
        "Make a Pandas DataFrame with two timestamp texts that end in +0200.",
        "Parse with format=\"%Y-%m-%d %H:%M%z\" and utc=True.",
        "Print the UTC table, the zone and the first and last UTC times."
      ],
      "code": "import pandas as pd\nmain_span = pd.DataFrame({\"ts_text\": [\"2026-08-01 09:00+0200\", \"2026-08-01 10:00+0200\"]})\nmain_span[\"utc\"] = pd.to_datetime(main_span[\"ts_text\"], format=\"%Y-%m-%d %H:%M%z\", utc=True)\nmain_span[\"utc_text\"] = main_span[\"utc\"].dt.strftime(\"%Y-%m-%d %H:%M\")\nprint(main_span[[\"ts_text\", \"utc_text\"]].to_string(index=False))\nprint(\"zone: UTC\", \"first:\", main_span[\"utc_text\"].iloc[0], \"last:\", main_span[\"utc_text\"].iloc[-1])",
      "tip": "09:00 at +02:00 is 07:00 UTC. 10:00 at +02:00 is 08:00 UTC. The stored column keeps the UTC zone.",
      "output": "              ts_text         utc_text\n2026-08-01 09:00+0200 2026-08-01 07:00\n2026-08-01 10:00+0200 2026-08-01 08:00\nzone: UTC first: 2026-08-01 07:00 last: 2026-08-01 08:00"
    },
    "task": "Make {{v:my_spell}} = {{fn:pd.DataFrame}}({{{s:\"ts_text\"}}: [{{s:\"2026-09-01 12:00+0530\"}}, {{s:\"2026-09-01 13:30+0530\"}}]}). Set {{v:my_spell}}[{{s:\"utc\"}}] = {{fn:pd.to_datetime}}({{v:my_spell}}[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M%z\"}}, {{v:utc}}=True) and {{v:my_spell}}[{{s:\"utc_text\"}}] = {{v:my_spell}}[{{s:\"utc\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}). Print {{v:my_spell}}[[{{s:\"ts_text\"}}, {{s:\"utc_text\"}}]].{{fn:to_string}}({{v:index}}=False), {{s:\"zone: UTC\"}}, {{s:\"first:\"}}, {{v:my_spell}}[{{s:\"utc_text\"}}].iloc[{{n:0}}] and {{s:\"last:\"}}, {{v:my_spell}}[{{s:\"utc_text\"}}].iloc[{{n:-1}}].\nShow these exact output lines:\n{{out:ts_text utc_text\\n2026-09-01 12:00+0530 2026-09-01 06:30\\n2026-09-01 13:30+0530 2026-09-01 08:00\\nzone: utc first: 2026-09-01 06:30 last: 2026-09-01 08:00}}.",
    "expected": "ts_text utc_text\n2026-09-01 12:00+0530 2026-09-01 06:30\n2026-09-01 13:30+0530 2026-09-01 08:00\nzone: utc first: 2026-09-01 06:30 last: 2026-09-01 08:00",
    "hint": "Use %z for the +0530 offset and utc=True. Then format the UTC column with .dt.strftime.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*my_spell = pd\.DataFrame\(\{"ts_text": \["2026-09-01 12:00\+0530", "2026-09-01 13:30\+0530"\]\}\))(?=[^]*my_spell\["utc"\] = pd\.to_datetime\(my_spell\["ts_text"\], format="%Y-%m-%d %H:%M%z", utc=True\))(?=[^]*my_spell\["utc_text"\] = my_spell\["utc"\]\.dt\.strftime\("%Y-%m-%d %H:%M"\))(?=[^]*print\(my_spell\[\["ts_text", "utc_text"\]\]\.to_string\(index=False\)\))(?=[^]*"zone: UTC", "first:", my_spell\["utc_text"\]\.iloc\[0\], "last:", my_spell\["utc_text"\]\.iloc\[-1\])/,
      "message": "Parse the offset text with %z and utc=True, keep the UTC column, and print the table and first and last UTC times."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your timestamp zone handoff",
    "intro": "No new words. Pick two offset timestamps, store them in UTC and convert to two zones.",
    "task": "Pick two timestamps with a UTC offset of your choice, like {{s:\"2026-12-31 23:30+0200\"}}. Parse them with {{fn:pd.to_datetime}} using format {{s:\"%Y-%m-%d %H:%M%z\"}} and {{v:utc}}={{s:\"True\"}}. Convert them to two different timezones of your choice with {{fn:dt.tz_convert}} and {{fn:timezone}}. Print the original local times, the UTC times, the two target times and whether the date changed, with labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*%H:%M%z)(?=[\s\S]*utc\s*=\s*True)(?=[\s\S]*tz_convert\s*\()/,
      "message": "Parse the offset timestamps with format \"%Y-%m-%d %H:%M%z\" and utc=True, then convert with tz_convert."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end piece step 1: clean",
    "ref": {
      "title": "clean the timestamps",
      "text": "The end piece starts with a small order table. Parse the timestamp text with one fixed format and errors=\"coerce\".",
      "code": "orders[\"ts\"] = pd.to_datetime(orders[\"ts_text\"], format=\"%Y-%m-%d %H:%M\", errors=\"coerce\")\ngood = orders.dropna(subset=[\"ts\"]).sort_values(\"ts\")\nbad = orders[orders[\"ts\"].isna()]",
      "line": "The end piece starts with a small order table"
    },
    "lesson": {
      "lead": "Start the end piece by cleaning the order timestamps. A bad row should be visible, not silently dropped.",
      "steps": [
        "Make the eight-row order table with order_id, customer, ts_text and amount.",
        "Parse ts_text with format=\"%Y-%m-%d %H:%M\" and errors=\"coerce\".",
        "Print the row count, good count, bad count, bad row details, first good time and last good time."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"order_id\": [1, 2, 3, 4, 5, 6, 7, 8],\n    \"customer\": [\"Ada\", \"Sam\", \"Ada\", \"Lee\", \"Sam\", \"Ada\", \"Lee\", \"Sam\"],\n    \"ts_text\": [\"2026-03-02 09:00\", \"2026-03-02 10:30\", \"2026-03-02 17:15\", \"2026-02-27 08:00\", \"2026-03-04 12:00\", \"2026-03-05 16:45\", \"bad-date\", \"2026-03-09 11:15\"],\n    \"amount\": [20, 15, 30, 12, 25, 18, 10, 22]\n})\norders[\"ts\"] = pd.to_datetime(orders[\"ts_text\"], format=\"%Y-%m-%d %H:%M\", errors=\"coerce\")\ngood = orders.dropna(subset=[\"ts\"]).sort_values(\"ts\")\nbad = orders[orders[\"ts\"].isna()]\nprint(\"rows:\", len(orders), \"good:\", len(good), \"bad:\", len(bad))\nprint(\"bad row:\", bad[\"order_id\"].tolist(), bad[\"customer\"].tolist(), bad[\"ts_text\"].tolist())\nprint(\"first:\", good[\"ts\"].dt.strftime(\"%Y-%m-%d %H:%M\").iloc[0])\nprint(\"last:\", good[\"ts\"].dt.strftime(\"%Y-%m-%d %H:%M\").iloc[-1])",
      "tip": "Seven rows parse and one row has bad-date. The good range runs from 27 February to 9 March.",
      "output": "rows: 8 good: 7 bad: 1\nbad row: [7] ['Lee'] ['bad-date']\nfirst: 2026-02-27 08:00\nlast: 2026-03-09 11:15"
    },
    "task": "Make the same eight-row orders DataFrame with {{v:order_id}}, customer, {{v:ts_text}} and amount. Set orders[{{s:\"ts\"}}] = {{fn:pd.to_datetime}}(orders[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M\"}}, {{v:errors}}={{s:\"coerce\"}}), {{v:good}} = {{fn:orders.dropna}}({{v:subset}}=[{{s:\"ts\"}}]).{{fn:sort_values}}({{s:\"ts\"}}) and {{v:bad}} = orders[orders[{{s:\"ts\"}}].{{fn:isna}}()]. Print {{s:\"rows:\"}}, {{fn:len}}(orders), {{s:\"good:\"}}, {{fn:len}}({{v:good}}), {{s:\"bad:\"}}, {{fn:len}}({{v:bad}}), {{s:\"bad row:\"}}, {{v:bad}}[{{s:\"order_id\"}}].{{fn:tolist}}(), {{v:bad}}[{{s:\"customer\"}}].{{fn:tolist}}(), {{v:bad}}[{{s:\"ts_text\"}}].{{fn:tolist}}(), {{s:\"first:\"}}, {{v:good}}[{{s:\"ts\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).iloc[{{n:0}}] and {{s:\"last:\"}}, {{v:good}}[{{s:\"ts\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m-%d %H:%M\"}}).iloc[{{n:-1}}].\nShow these exact output lines:\n{{out:rows: 8 good: 7 bad: 1\\nbad row: [7] ['lee'] ['bad-date']\\nfirst: 2026-02-27 08:00\\nlast: 2026-03-09 11:15}}.",
    "expected": "rows: 8 good: 7 bad: 1\nbad row: [7] ['lee'] ['bad-date']\nfirst: 2026-02-27 08:00\nlast: 2026-03-09 11:15",
    "hint": "Use errors=\"coerce\" and dropna(subset=[\"ts\"]) for good rows. The bad row is order 7 for Lee.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*"order_id": \[1, 2, 3, 4, 5, 6, 7, 8\])(?=[^]*"ts_text": \["2026-03-02 09:00", "2026-03-02 10:30", "2026-03-02 17:15", "2026-02-27 08:00", "2026-03-04 12:00", "2026-03-05 16:45", "bad-date", "2026-03-09 11:15"\])(?=[^]*orders\["ts"\] = pd\.to_datetime\(orders\["ts_text"\], format="%Y-%m-%d %H:%M", errors="coerce"\))(?=[^]*good = orders\.dropna\(subset=\["ts"\]\)\.sort_values\("ts"\))(?=[^]*bad = orders\[orders\["ts"\]\.isna\(\)\])(?=[^]*"rows:", len\(orders\), "good:", len\(good\), "bad:", len\(bad\))(?=[^]*"bad row:", bad\["order_id"\]\.tolist\(\), bad\["customer"\]\.tolist\(\), bad\["ts_text"\]\.tolist\(\))(?=[^]*"first:", good\["ts"\]\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.iloc\[0\])(?=[^]*"last:", good\["ts"\]\.dt\.strftime\("%Y-%m-%d %H:%M"\)\.iloc\[-1\])/,
      "message": "Build the order table, parse with the fixed timestamp format and coerce, keep good and bad rows, and print the counts and range."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece step 2: weekdays",
    "ref": {
      "title": "count weekdays",
      "text": "day_name(). Count the names, then reindex Monday to Sunday so the report keeps a fixed order.",
      "code": "names = good[\"ts\"].dt.day_name()\ndays = [\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\", \"Sunday\"]\ncounts = names.value_counts().reindex(days, fill_value=0)",
      "line": "Day_name()"
    },
    "lesson": {
      "lead": "The weekday count answers which day is busiest. Keep the days in order and show only the days with orders.",
      "steps": [
        "Start from the cleaned order table.",
        "Count the weekday names and reindex Monday to Sunday.",
        "Print the non-zero counts, the top weekday and the total."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"order_id\": [1, 2, 3, 4, 5, 6, 7, 8],\n    \"customer\": [\"Ada\", \"Sam\", \"Ada\", \"Lee\", \"Sam\", \"Ada\", \"Lee\", \"Sam\"],\n    \"ts_text\": [\"2026-03-02 09:00\", \"2026-03-02 10:30\", \"2026-03-02 17:15\", \"2026-02-27 08:00\", \"2026-03-04 12:00\", \"2026-03-05 16:45\", \"bad-date\", \"2026-03-09 11:15\"],\n    \"amount\": [20, 15, 30, 12, 25, 18, 10, 22]\n})\norders[\"ts\"] = pd.to_datetime(orders[\"ts_text\"], format=\"%Y-%m-%d %H:%M\", errors=\"coerce\")\ngood = orders.dropna(subset=[\"ts\"]).sort_values(\"ts\")\nbad = orders[orders[\"ts\"].isna()]\nnames = good[\"ts\"].dt.day_name()\ndays = [\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\", \"Sunday\"]\ncounts = names.value_counts().reindex(days, fill_value=0)\nprint(counts[counts > 0].to_string())\nprint(\"top weekday:\", counts.idxmax(), int(counts.max()))\nprint(\"total:\", int(counts.sum()))",
      "tip": "Monday has four orders. Wednesday, Thursday and Friday have one each. The total is seven good orders.",
      "output": "ts\nMonday       4\nWednesday    1\nThursday     1\nFriday       1\ntop weekday: Monday 4\ntotal: 7"
    },
    "task": "Build the same eight-row orders table and clean it with orders[{{s:\"ts\"}}] = {{fn:pd.to_datetime}}(orders[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M\"}}, {{v:errors}}={{s:\"coerce\"}}) and {{v:good}} = {{fn:orders.dropna}}({{v:subset}}=[{{s:\"ts\"}}]).{{fn:sort_values}}({{s:\"ts\"}}). Set {{v:my_stretch}} = {{v:good}}[{{s:\"ts\"}}].{{fn:dt.day_name}}(), {{v:days}} = [{{s:\"Monday\"}}, {{s:\"Tuesday\"}}, {{s:\"Wednesday\"}}, {{s:\"Thursday\"}}, {{s:\"Friday\"}}, {{s:\"Saturday\"}}, {{s:\"Sunday\"}}] and {{v:my_span}} = {{fn:names.value_counts}}().{{fn:reindex}}({{v:days}}, {{v:fill_value}}={{n:0}}). Print {{v:my_span}}[{{v:my_span}} > {{n:0}}].{{fn:to_string}}(), {{s:\"top weekday:\"}}, {{fn:counts.idxmax}}(), {{fn:int}}({{fn:counts.max}}()) and {{s:\"total:\"}}, {{fn:int}}({{fn:counts.sum}}()).\nShow these exact output lines:\n{{out:ts\\nmonday 4\\nwednesday 1\\nthursday 1\\nfriday 1\\ntop weekday: monday 4\\ntotal: 7}}.",
    "expected": "ts\nmonday 4\nwednesday 1\nthursday 1\nfriday 1\ntop weekday: monday 4\ntotal: 7",
    "hint": "Use good[\"ts\"].dt.day_name() and value_counts(). Reindex with the full weekday list and fill_value=0.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*"ts_text": \["2026-03-02 09:00", "2026-03-02 10:30", "2026-03-02 17:15", "2026-02-27 08:00", "2026-03-04 12:00", "2026-03-05 16:45", "bad-date", "2026-03-09 11:15"\])(?=[^]*orders\["ts"\] = pd\.to_datetime\(orders\["ts_text"\], format="%Y-%m-%d %H:%M", errors="coerce"\))(?=[^]*good = orders\.dropna\(subset=\["ts"\]\)\.sort_values\("ts"\))(?=[^]*my_stretch = good\["ts"\]\.dt\.day_name\(\))(?=[^]*my_span = my_stretch\.value_counts\(\)\.reindex\(days, fill_value=0\))(?=[^]*print\(my_span\[my_span > 0\]\.to_string\(\)\))(?=[^]*"top weekday:", my_span\.idxmax\(\), int\(my_span\.max\(\)\))(?=[^]*"total:", int\(my_span\.sum\(\)\))/,
      "message": "Clean the timestamps, count weekday my_stretch, reindex Monday to Sunday, and print the counts, top day and total."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece step 3: report",
    "ref": {
      "title": "gaps and month totals",
      "text": "Sort by customer and timestamp, then use groupby diff for the gap days. Make a year-month key and group the amount for the month totals.",
      "code": "good[\"day\"] = good[\"ts\"].dt.normalize()\ngood[\"gap_days\"] = good.groupby(\"customer\")[\"day\"].diff().dt.days\ngood[\"month\"] = good[\"ts\"].dt.strftime(\"%Y-%m\")\ntotals = good.groupby(\"month\")[\"amount\"].sum()",
      "line": "Sort by customer and timestamp, then use groupby diff for the gap days"
    },
    "lesson": {
      "lead": "The report now has the gap between orders for each customer and the total amount for each month.",
      "steps": [
        "Start from the cleaned order table, sorted by customer and timestamp.",
        "Compute gap_days with groupby diff and print each customer's gaps.",
        "Make the month key, sum the amounts, and print the month totals and grand total."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"order_id\": [1, 2, 3, 4, 5, 6, 7, 8],\n    \"customer\": [\"Ada\", \"Sam\", \"Ada\", \"Lee\", \"Sam\", \"Ada\", \"Lee\", \"Sam\"],\n    \"ts_text\": [\"2026-03-02 09:00\", \"2026-03-02 10:30\", \"2026-03-02 17:15\", \"2026-02-27 08:00\", \"2026-03-04 12:00\", \"2026-03-05 16:45\", \"bad-date\", \"2026-03-09 11:15\"],\n    \"amount\": [20, 15, 30, 12, 25, 18, 10, 22]\n})\norders[\"ts\"] = pd.to_datetime(orders[\"ts_text\"], format=\"%Y-%m-%d %H:%M\", errors=\"coerce\")\ngood = orders.dropna(subset=[\"ts\"]).sort_values(\"ts\")\nbad = orders[orders[\"ts\"].isna()]\ngood = good.sort_values([\"customer\", \"ts\"])\ngood[\"day\"] = good[\"ts\"].dt.normalize()\ngood[\"gap_days\"] = good.groupby(\"customer\")[\"day\"].diff().dt.days\nfor name, group in good.groupby(\"customer\"):\n    print(name, \"gaps:\", group[\"gap_days\"].dropna().astype(int).tolist())\ngood[\"month\"] = good[\"ts\"].dt.strftime(\"%Y-%m\")\ntotals = good.groupby(\"month\")[\"amount\"].sum()\nprint(totals.to_string())\nprint(\"total:\", int(totals.sum()))",
      "tip": "Ada has gaps 0 and 3 days. Sam has gaps 2 and 5 days. Lee has one good order, so no gap. February totals 12 and March totals 130.",
      "output": "Ada gaps: [0, 3]\nLee gaps: []\nSam gaps: [2, 5]\nmonth\n2026-02     12\n2026-03    130\ntotal: 142"
    },
    "task": "Build the same eight-row orders table and clean it with orders[{{s:\"ts\"}}] = {{fn:pd.to_datetime}}(orders[{{s:\"ts_text\"}}], {{v:format}}={{s:\"%Y-%m-%d %H:%M\"}}, {{v:errors}}={{s:\"coerce\"}}) and {{v:good}} = {{fn:orders.dropna}}({{v:subset}}=[{{s:\"ts\"}}]).{{fn:sort_values}}({{s:\"ts\"}}). Set {{v:good}} = {{fn:good.sort_values}}([{{s:\"customer\"}}, {{s:\"ts\"}}]), {{v:good}}[{{s:\"day\"}}] = {{v:good}}[{{s:\"ts\"}}].{{fn:dt.normalize}}() and {{v:good}}[{{s:\"gap_days\"}}] = {{fn:good.groupby}}({{s:\"customer\"}})[{{s:\"day\"}}].{{fn:diff}}().dt.days. Print each name and {{s:\"gaps:\"}}, group[{{s:\"gap_days\"}}].{{fn:dropna}}().{{fn:astype}}(int).{{fn:tolist}}(). Set {{v:good}}[{{s:\"month\"}}] = {{v:good}}[{{s:\"ts\"}}].{{fn:dt.strftime}}({{s:\"%Y-%m\"}}) and {{v:my_interval}} = {{fn:good.groupby}}({{s:\"month\"}})[{{s:\"amount\"}}].{{fn:sum}}(). Print: {{fn:totals.to_string}}() and {{s:\"total:\"}}, {{fn:int}}({{fn:totals.sum}}()).\nShow these exact output lines:\n{{out:ada gaps: [0, 3]\\nlee gaps: []\\nsam gaps: [2, 5]\\nmonth\\n2026-02 12\\n2026-03 130\\ntotal: 142}}.",
    "expected": "ada gaps: [0, 3]\nlee gaps: []\nsam gaps: [2, 5]\nmonth\n2026-02 12\n2026-03 130\ntotal: 142",
    "hint": "Use good[\"ts\"].dt.normalize() and groupby(\"customer\")[\"day\"].diff().dt.days for calendar-day gaps. Use .dt.strftime(\"%Y-%m\") and groupby(\"month\")[\"amount\"].sum() for my_interval.",
    "require": {
      "re": /^(?![^]*\.(?:today|now)\s*\()(?![^]*matplotlib)(?=[^]*import pandas as pd)(?=[^]*"ts_text": \["2026-03-02 09:00", "2026-03-02 10:30", "2026-03-02 17:15", "2026-02-27 08:00", "2026-03-04 12:00", "2026-03-05 16:45", "bad-date", "2026-03-09 11:15"\])(?=[^]*orders\["ts"\] = pd\.to_datetime\(orders\["ts_text"\], format="%Y-%m-%d %H:%M", errors="coerce"\))(?=[^]*good = orders\.dropna\(subset=\["ts"\]\)\.sort_values\("ts"\))(?=[^]*good = good\.sort_values\(\["customer", "ts"\]\))(?=[^]*good\["day"\] = good\["ts"\]\.dt\.normalize\(\))(?=[^]*good\["gap_days"\] = good\.groupby\("customer"\)\["day"\]\.diff\(\)\.dt\.days)(?=[^]*for name, group in good\.groupby\("customer"\):)(?=[^]*good\["month"\] = good\["ts"\]\.dt\.strftime\("%Y-%m"\))(?=[^]*my_interval = good\.groupby\("month"\)\["amount"\]\.sum\(\))(?=[^]*print\(my_interval\.to_string\(\)\))(?=[^]*"total:", int\(my_interval\.sum\(\)\))/,
      "message": "Clean the timestamps, compute grouped gap days, print each customer's gaps, then print the month my_interval and grand total."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "your orders chart and gaps",
    "intro": "No new words. Pick your own orders with one bad date, clean them and print a weekday chart report.",
    "task": "Make your own orders table with six to eight rows: order_id, customer, ts_text and amount. Include one bad date text. Parse ts_text with format {{s:\"%Y-%m-%d %H:%M\"}} and {{v:errors}}={{s:\"coerce\"}}, keep good rows with {{fn:dropna}}, and sort by time. Pick one weekday to highlight, draw a bar chart of order counts by weekday with a figure size of your choice and save it to {{fn:io.BytesIO}}() as PNG, then close it. Add day and gap_days columns per customer with {{fn:dt.normalize}} and {{fn:groupby}} diff, add a month column, and total amounts by month. Print rows, good, bad, bad row details, weekday counts, top weekday, gaps per customer, month totals, total, the chart label and {{s:\"saved in memory: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*dropna\s*\(\s*subset\s*=)(?=[\s\S]*day_name\s*\()(?=[\s\S]*diff\s*\(\s*\)\.dt\.days)(?=[\s\S]*savefig\s*\()/,
      "message": "Parse with errors=\"coerce\", drop bad dates with dropna, add weekday and gap days, and save a weekday bar chart."
    },
    "open": true
  }
];
