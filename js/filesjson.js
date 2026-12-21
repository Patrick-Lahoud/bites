// Files and JSON Deeper: bytes and text, StreamIO and lines, CSV edges, JSON basics,
// records, JSON lines, settings, paths, models, errors, big files, chunks and a five-step end.
// 33 lessons, six challenges and the exit ticket last. Every lesson adds one reference item.


export const FILESJSON_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "bytes on disk",
    "ref": {
      "title": "bytes on disk",
      "text": "A real file is a named block of bytes on a disk. Text files hold encoded text, so the characters become bytes in a chosen encoding.",
      "code": "text = \"café\"\nalbum = text.encode(\"utf-8\")\nprint(\"text:\", text, \"chars:\", len(text))",
      "line": "A real file is a named block of bytes on a disk"
    },
    "lesson": {
      "lead": "A real file is a named block of bytes on a disk. Text files hold encoded text, so the characters become bytes in a chosen encoding. This browser app has no disk, so it uses io.StringIO, an in-memory text stream. The same read and write calls work on a real file object.",
      "steps": [
        "Encode the text \"café\" as UTF-8 bytes and decode it back.",
        "Print the character count, byte count, first byte and decoded text.",
        "Inspect a path name with PurePosixPath and print a frame and a NumPy check."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom pathlib import PurePosixPath\ntext = \"café\"\nrack = text.encode(\"utf-8\")\nprint(\"text:\", text, \"chars:\", len(text))\nprint(\"bytes:\", len(rack))\nprint(\"first byte:\", rack[0])\nprint(\"decoded:\", rack.decode(\"utf-8\"))\npath = PurePosixPath(\"/data/notes.txt\")\nprint(\"path name:\", path.name, \"suffix:\", path.suffix)\nprint(\"frame rows:\", len(pd.DataFrame({\"bytes\": [len(rack)]})))\nprint(\"numpy check:\", int(np.array(list(rack)).sum()))\nplt.close(\"all\")",
      "tip": "The character count is four, but the UTF-8 byte count is five because é takes two bytes. StringIO keeps text in memory; a real text file stores the same bytes on a disk.",
      "output": "text: café chars: 4\nbytes: 5\nfirst byte: 99\ndecoded: café\npath name: notes.txt suffix: .txt\nframe rows: 1\nnumpy check: 662"
    },
    "task": "Set {{v:ledger}} to {{s:\"über\"}} and {{v:dossier}} to the {{s:\"utf-8\"}} bytes of {{v:ledger}}. Print how many characters {{v:ledger}} has, how many bytes {{v:dossier}} has, the first byte of {{v:dossier}}, and the decoded text.\nThe output is:\n{{out:4\n5\n195\nüber}}",
    "expected": "4\n5\n195\nüber",
    "hint": "Use ledger.encode(\"utf-8\"), len(ledger), len(dossier), dossier[0] and dossier.decode(\"utf-8\"). Print one value per line.",
    "require": {
      "re": /ledger\s*=\s*["']über["'][\s\S]*dossier\s*=\s*ledger\.encode\s*\(\s*["']utf-8["']\s*\)[\s\S]*print\s*\(\s*len\s*\(\s*ledger\s*\)\s*\)[\s\S]*print\s*\(\s*len\s*\(\s*dossier\s*\)\s*\)[\s\S]*dossier\s*\[\s*0\s*\][\s\S]*dossier\.decode\s*\(\s*["']utf-8["']\s*\)/,
      "message": "Encode über as UTF-8 bytes, print the character count, byte count, first byte and decoded text."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "whole file or lines",
    "ref": {
      "title": "whole or lines",
      "text": "read() takes everything left in the stream as one string. readline() takes one line at a time until it returns an empty string.",
      "code": "text = \"row1\\nrow2\\nrow3\\n\"\nwhole = io.StringIO(text)\nprint(\"whole:\", repr(whole.read()))",
      "line": "Read() takes everything left in the stream as one string"
    },
    "lesson": {
      "lead": "read() takes everything left in the stream as one string. readline() takes one line at a time until it returns an empty string. Small text can be read whole; long text is easier to process line by line.",
      "steps": [
        "Put three lines of text into a StringIO stream.",
        "Read the whole stream once, then read it line by line from a fresh stream.",
        "Print the whole text, the lines list and the line count."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"row1\\nrow2\\nrow3\\n\"\nwhole = io.StringIO(text)\nprint(\"whole:\", repr(whole.read()))\nprint(\"whole chars:\", len(text))\nlines = []\nstream = io.StringIO(text)\nwhile True:\n    line = stream.readline()\n    if not line:\n        break\n    lines.append(line.rstrip(\"\\n\"))\nprint(\"lines:\", lines)\nprint(\"line count:\", len(lines))\nprint(\"same:\", lines == [\"row1\", \"row2\", \"row3\"])\nprint(\"frame:\", pd.DataFrame({\"line\": lines}).shape)\nprint(\"numpy:\", len(np.array(lines)))\nplt.close(\"all\")",
      "tip": "read() returns the full text including newline marks. A loop over readline() stops when the empty string arrives, which means the end of the stream.",
      "output": "whole: 'row1\\nrow2\\nrow3\\n'\nwhole chars: 15\nlines: ['row1', 'row2', 'row3']\nline count: 3\nsame: True\nframe: (3, 1)\nnumpy: 3"
    },
    "task": "Set {{v:text}} to {{s:\"crimson\\nindigo\\n\"}}. Write {{v:text}} into a {{fn:io.StringIO}} stream. Read the whole stream once into {{v:whole}} and print how many newline marks it holds. Seek back to the start and read the lines one at a time with {{fn:readline}} into a list. Print that list, then print its length.\\nThe output is:\\n{{out:2\\n['crimson', 'indigo']\\n2}}",
    "expected": "2\n['crimson', 'indigo']\n2",
    "hint": "Set text = \"crimson\\nindigo\\n\". Read once with stream.read() and count \"\\n\". Then stream.seek(0) and loop with line = stream.readline() until line is empty, adding line.strip() to a list.",
    "require": {
      "re": /text\s*=\s*["'][\s\S]*StringIO[\s\S]*\.read\s*\(\s*\)[\s\S]*\.seek\s*\(\s*0\s*\)[\s\S]*\.readline\s*\(\s*\)[\s\S]*print\s*\(/,
      "message": "Use StringIO, read the whole stream, count newlines, seek back and read with readline into a list."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "utf-8 encoding",
    "ref": {
      "title": "UTF-8 encoding",
      "text": "Encoding turns text into bytes. UTF-8 can hold every Unicode character and is the normal choice for text files.",
      "code": "text = \"café\"\nmy_binder = text.encode(\"utf-8\")\nback = my_binder.decode(\"utf-8\")",
      "line": "Encoding turns text into bytes"
    },
    "lesson": {
      "lead": "Encoding turns text into bytes. UTF-8 can hold every Unicode character and is the normal choice for text files. Decode with the same encoding, or the characters turn into wrong symbols or an error.",
      "steps": [
        "Encode \"café\" with UTF-8 and count the bytes.",
        "Decode the bytes back and try ASCII to see it fail.",
        "Show the byte values with NumPy and a one-column frame."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"café\"\nmy_ledger = text.encode(\"utf-8\")\nback = my_ledger.decode(\"utf-8\")\nprint(\"text:\", text)\nprint(\"bytes:\", np.frombuffer(my_ledger, dtype=np.uint8).tolist())\nprint(\"byte count:\", len(my_ledger), \"char count:\", len(text))\nprint(\"round trip:\", back == text)\nprint(\"different sizes:\", len(my_ledger) != len(text))\ntry:\n    text.encode(\"ascii\")\nexcept UnicodeEncodeError as my_folio:\n    print(\"ascii error:\", type(my_folio).__name__)\nprint(\"frame:\", pd.DataFrame({\"byte\": list(my_ledger)}).shape)\nplt.close(\"all\")",
      "tip": "ASCII only holds plain English letters and symbols, so é fails there. UTF-8 stores é as two bytes and decodes back to the same character.",
      "output": "text: café\nbytes: [99, 97, 102, 195, 169]\nbyte count: 5 char count: 4\nround trip: True\ndifferent sizes: True\nascii error: UnicodeEncodeError\nframe: (5, 1)"
    },
    "task": "Set {{v:folio}} to {{s:\"olé\"}} and encode it as {{s:\"utf-8\"}} bytes in {{v:binder}}. Print the character count, the byte count, the decoded folio, and whether decoding gives back the original folio.\nThe output is:\n{{out:3\n4\nolé\ntrue}}",
    "expected": "3\n4\nolé\ntrue",
    "hint": "Encode with folio.encode(\"utf-8\") and decode with binder.decode(\"utf-8\"). Compare the decoded string with folio.",
    "require": {
      "re": /folio\s*=\s*["']olé["'][\s\S]*binder\s*=\s*folio\.encode\s*\(\s*["']utf-8["']\s*\)[\s\S]*binder\.decode\s*\(\s*["']utf-8["']\s*\)[\s\S]*==\s*folio|folio\s*==\s*binder\.decode/,
      "message": "Encode olé as UTF-8, decode it back and print the counts, folio and round-trip check."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "newline differences",
    "ref": {
      "title": "newline marks",
      "text": "Windows text often ends a line with \\r\\n, while Linux and macOS use \\n. splitlines() handles both and returns clean lines without the line marks.",
      "code": "text = \"a\\r\\nb\\r\\nc\\n\"\nparts = text.splitlines()\nprint(\"splitlines:\", parts)",
      "line": "Windows text often ends a line with \\r\\n, while Linux and macOS use \\n"
    },
    "lesson": {
      "lead": "Windows text often ends a line with \\r\\n, while Linux and macOS use \\n. splitlines() handles both and returns clean lines without the line marks.",
      "steps": [
        "Make text with two \\r\\n lines and one \\n line.",
        "Compare splitlines with a list of clean line names.",
        "Replace \\r\\n with \\n and print the checks."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"a\\r\\nb\\r\\nc\\n\"\nparts = text.splitlines()\nprint(\"splitlines:\", parts)\nprint(\"line count:\", len(parts))\nprint(\"has crlf:\", \"\\r\\n\" in text)\nclean = text.replace(\"\\r\\n\", \"\\n\")\nprint(\"clean split:\", clean.split(\"\\n\")[:3])\nprint(\"same lines:\", parts == [\"a\", \"b\", \"c\"])\nprint(\"frame:\", pd.DataFrame({\"line\": parts}).shape)\nprint(\"numpy:\", np.array(parts).tolist())\nplt.close(\"all\")",
      "tip": "splitlines() removes both kinds of newline mark. If you split on \\n alone, a \\r stays at the end of the line and can break a comparison.",
      "output": "splitlines: ['a', 'b', 'c']\nline count: 3\nhas crlf: True\nclean split: ['a', 'b', 'c']\nsame lines: True\nframe: (3, 1)\nnumpy: ['a', 'b', 'c']"
    },
    "task": "Set {{v:folder}} to a string with the lines {{s:\"one\"}}, {{s:\"two\"}} and {{s:\"three\"}}, where the first line ends with a Windows line mark and the other two end with a newline. Print {{fn:splitlines}} of {{v:folder}}, then print how many newline marks remain after replacing every Windows line mark with a newline.\nThe output is:\n{{out:['one', 'two', 'three']\n2}}",
    "expected": "['one', 'two', 'three']\n2",
    "hint": "Build the text with \"one\\r\\ntwo\\nthree\". splitlines() cleans all three line marks. Then folder.replace(\"\\r\\n\", \"\\n\").count(\"\\n\") is 2.",
    "require": {
      "re": /splitlines\s*\(\s*\)[\s\S]*replace\s*\(\s*["']\\r\\n["']\s*,\s*["']\\n["']\s*\)[\s\S]*count\s*\(\s*["']\\n["']\s*\)/,
      "message": "Split mixed line endings with splitlines and replace Windows line marks with newlines, printing the checks."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "write then append",
    "ref": {
      "title": "write and append",
      "text": "A new text file starts empty and write adds text from the start. Append adds more text at the end.",
      "code": "buf = io.StringIO()\nbuf.write(\"row1\\n\")\nbuf.write(\"row2\\n\")",
      "line": "A new text file starts empty and write adds text from the start"
    },
    "lesson": {
      "lead": "A new text file starts empty and write adds text from the start. Append adds more text at the end. In a real file these are modes \"w\" and \"a\"; with StringIO, seek(0, io.SEEK_END) moves to the end before the next write.",
      "steps": [
        "Write two lines into a StringIO stream.",
        "Move to the end and append a third line.",
        "Print the text after each stage, the line count and the last line."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nbuf = io.StringIO()\nbuf.write(\"row1\\n\")\nbuf.write(\"row2\\n\")\nprint(\"after write:\", repr(buf.getvalue()))\nbuf.seek(0, io.SEEK_END)\nbuf.write(\"row3\\n\")\nprint(\"after append:\", repr(buf.getvalue()))\nlines = buf.getvalue().splitlines()\nprint(\"line count:\", len(lines))\nprint(\"last:\", lines[-1])\nprint(\"frame:\", pd.DataFrame({\"line\": lines}).shape)\nprint(\"numpy:\", len(np.array(lines)))\nplt.close(\"all\")",
      "tip": "write() adds at the current position. seek(0, io.SEEK_END) puts the position at the end, so the next write appends. A real file opened in append mode does the same move for you.",
      "output": "after write: 'row1\\nrow2\\n'\nafter append: 'row1\\nrow2\\nrow3\\n'\nline count: 3\nlast: row3\nframe: (3, 1)\nnumpy: 3"
    },
    "task": "Set {{v:first}} to {{s:\"first\\n\"}}, {{v:second}} to {{s:\"second\\n\"}} and {{v:third}} to {{s:\"third\\n\"}}. Make a {{fn:io.StringIO}} stream. Write {{v:first}} and {{v:second}} into it. Print the list of lines in the stream. Move to the end with {{fn:seek}} using {{v:io.SEEK_END}} and write {{v:third}}. Print the list of lines again, then print the line count.\\nThe output is:\\n{{out:['first', 'second']\\n['first', 'second', 'third']\\n3}}",
    "expected": "['first', 'second']\n['first', 'second', 'third']\n3",
    "hint": "Set first, second and third to the three texts. Use stream.getvalue().splitlines() to print the lines. Call stream.seek(0, io.SEEK_END) before writing the third line.",
    "require": {
      "re": /first\s*=\s*["'][\s\S]*second\s*=\s*["'][\s\S]*third\s*=\s*["'][\s\S]*StringIO[\s\S]*\.write\s*\([\s\S]*seek\s*\(\s*0\s*,\s*io\.SEEK_END\s*\)[\s\S]*\.write\s*\([\s\S]*splitlines\s*\(\s*\)/,
      "message": "Write and append lines in a StringIO stream, printing the lines after each stage and the final count."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "files and text",
    "intro": "Write and append your own three words in StringIO, then encode and decode the text.",
    "task": "Pick your own three short words. Write the first two into a {{fn:io.StringIO}} stream with a newline after each, move to the end and append the third, then encode the full text as {{s:\"utf-8\"}} bytes and decode it back. Print the list of lines, the character count, the byte count, whether the decoded text equals the original text, and a closing line about your text stream.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*StringIO)(?=[\s\S]*seek\s*\(\s*0\s*,\s*io\.SEEK_END\s*\))(?=[\s\S]*getvalue\s*\(\s*\))(?=[\s\S]*encode\s*\(\s*["']utf-8["']\s*\))(?=[\s\S]*decode\s*\(\s*["']utf-8["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write and append three lines in StringIO with seek(0, io.SEEK_END), encode and decode utf-8, then print the checks."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "CSV hand vs pandas",
    "ref": {
      "title": "CSV by hand or Pandas",
      "text": "A CSV file is plain text with commas between fields. You can split each line by hand, but Pandas gives types, column names and sums in one call.",
      "code": "csv_text = \"x,y\\n1,2\\n3,4\\n\"\nhand = [line.split(\",\") for line in io.StringIO(csv_text).read().splitlines()]\nmy_roster = pd.read_csv(io.StringIO(csv_text))",
      "line": "A CSV file is plain text with commas between fields"
    },
    "lesson": {
      "lead": "A CSV file is plain text with commas between fields. You can split each line by hand, but Pandas gives types, column names and sums in one call. Here the CSV text sits in StringIO; a real file works the same way.",
      "steps": [
        "Put a tiny CSV with columns x and y into StringIO.",
        "Split the lines by hand and also read the text with pd.read_csv.",
        "Print the hand header and rows, the Pandas shape, sums and values."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"x,y\\n1,2\\n3,4\\n\"\nhand = [line.split(\",\") for line in io.StringIO(csv_text).read().splitlines()]\nmy_invoice = pd.read_csv(io.StringIO(csv_text))\nprint(\"hand header:\", hand[0])\nprint(\"hand rows:\", hand[1:])\nprint(\"pandas shape:\", my_invoice.shape)\nprint(\"pandas x sum:\", int(my_invoice[\"x\"].sum()))\nprint(\"same rows:\", hand[1:] == [[\"1\", \"2\"], [\"3\", \"4\"]])\nprint(\"frame values:\", my_invoice.to_numpy().tolist())\nprint(\"numpy mean:\", round(float(my_invoice[\"y\"].mean()), 2))\nplt.close(\"all\")",
      "tip": "The hand split gives text values and no column types. pd.read_csv reads the header and turns the numbers into ints, so sum and mean work at once.",
      "output": "hand header: ['x', 'y']\nhand rows: [['1', '2'], ['3', '4']]\npandas shape: (2, 2)\npandas x sum: 4\nsame rows: True\nframe values: [[1, 2], [3, 4]]\nnumpy mean: 3.0"
    },
    "task": "Set {{v:csv_text}} to a CSV with header {{s:\"name,qty\"}} and rows {{s:\"pen,2\"}} and {{s:\"book,3\"}}. Read it by hand: split the lines, take the header with {{fn:split}} and each row with {{fn:split}}. Read it again with {{fn:pd.read_csv}} on a {{fn:io.StringIO}} stream. Print the hand header, the hand rows and the total of the qty column as an integer.\nThe output is:\n{{out:['name', 'qty']\n[['pen', '2'], ['book', '3']]\n5}}",
    "expected": "['name', 'qty']\n[['pen', '2'], ['book', '3']]\n5",
    "hint": "Use csv_text.strip().splitlines(), then line.split(\",\"). For pandas use df = pd.read_csv(io.StringIO(csv_text)) and int(df[\"qty\"].sum()).",
    "require": {
      "re": /splitlines\s*\(\s*\)[\s\S]*\.split\s*\(\s*["'],["']\s*\)[\s\S]*pd\.read_csv\s*\(\s*io\.StringIO\s*\(/,
      "message": "Read a small CSV by hand and with pd.read_csv, then print the header, rows and qty total."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "CSV quoting commas",
    "ref": {
      "title": "quoted commas",
      "text": "A field can contain a comma if it is wrapped in double quotes. reader and Pandas both know that rule; a simple split by comma breaks the field into extra pieces.",
      "code": "text = 'name,note\\nAda,\"likes tea, cake\"\\nBob,plain\\n'\nrows = list(csv.reader(io.StringIO(text)))\nmy_notice = pd.read_csv(io.StringIO(text))",
      "line": "A field can contain a comma if it is wrapped in double quotes"
    },
    "lesson": {
      "lead": "A field can contain a comma if it is wrapped in double quotes. csv.reader and Pandas both know that rule; a simple split by comma breaks the field into extra pieces.",
      "steps": [
        "Make CSV text with a quoted note that holds a comma.",
        "Read it with csv.reader and with Pandas.",
        "Compare the quoted field with a naive comma split."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = 'name,note\\nAda,\"likes tea, cake\"\\nBob,plain\\n'\nrows = list(csv.reader(io.StringIO(text)))\nmy_digest = pd.read_csv(io.StringIO(text))\nprint(\"rows:\", rows)\nprint(\"note:\", rows[1][1])\nprint(\"naive parts:\", len(rows[1][1].split(\",\")))\nprint(\"note has comma:\", \",\" in rows[1][1])\nprint(\"pandas note:\", my_digest.loc[0, \"note\"])\nprint(\"df shape:\", my_digest.shape)\nprint(\"numpy:\", len(my_digest))\nplt.close(\"all\")",
      "tip": "csv.reader keeps likes tea, cake as one field. Splitting the same text by comma would make two pieces and shift the columns after it.",
      "output": "rows: [['name', 'note'], ['Ada', 'likes tea, cake'], ['Bob', 'plain']]\nnote: likes tea, cake\nnaive parts: 2\nnote has comma: True\npandas note: likes tea, cake\ndf shape: (2, 2)\nnumpy: 2"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"city,note\"}} and two rows: {{s:\"Bristol,\\\"tea, cake\\\"\"}} and {{s:\"Ely,plain\"}}. Read it with {{fn:csv.reader}} on a {{fn:io.StringIO}} stream into a list called {{v:rows}}. Print the note field of the second row, print how many fields that row has, then print how many pieces a naive {{fn:split}} on commas gives for that same raw line.\nThe output is:\n{{out:tea, cake\n2\n3}}",
    "expected": "tea, cake\n2\n3",
    "hint": "csv.reader keeps the quoted comma inside one field. For the naive count, take lines[1].split(\",\") and print its length.",
    "require": {
      "re": /csv\.reader\s*\(\s*io\.StringIO\s*\([\s\S]*split\s*\(\s*["'],["']\s*\)/,
      "message": "Read quoted CSV with csv.reader and compare with a naive comma split."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "missing values CSV",
    "ref": {
      "title": "missing CSV values",
      "text": "An empty field between commas means a missing value. Pandas turns it into NaN, a not-a-number marker, so isna() can find and count the gaps before you fill or drop them.",
      "code": "text = \"a,b\\n1,\\n,2\\n3,4\\n\"\nmy_packet = pd.read_csv(io.StringIO(text))\nrows = list(csv.reader(io.StringIO(text)))",
      "line": "An empty field between commas means a missing value"
    },
    "lesson": {
      "lead": "An empty field between commas means a missing value. Pandas turns it into NaN, a not-a-number marker, so isna() can find and count the gaps before you fill or drop them.",
      "steps": [
        "Make CSV text with one empty value in each column.",
        "Read it with csv.reader and Pandas.",
        "Count missing values, fill them with 0 and print the frame and sum."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"a,b\\n1,\\n,2\\n3,4\\n\"\nmy_parcel = pd.read_csv(io.StringIO(text))\nrows = list(csv.reader(io.StringIO(text)))\nprint(\"rows:\", rows)\nprint(\"shape:\", my_parcel.shape)\nprint(\"missing a:\", int(my_parcel[\"a\"].isna().sum()), \"missing b:\", int(my_parcel[\"b\"].isna().sum()))\nprint(\"missing total:\", int(my_parcel.isna().sum().sum()))\nprint(\"filled a:\", my_parcel[\"a\"].fillna(0).tolist())\nprint(\"frame:\")\nprint(my_parcel.to_string(index=False))\nprint(\"numpy sum:\", float(my_parcel.fillna(0).to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "csv.reader shows the empty fields as empty strings. Pandas reads them as NaN, and fillna(0) puts a number there so the sum works.",
      "output": "rows: [['a', 'b'], ['1', ''], ['', '2'], ['3', '4']]\nshape: (3, 2)\nmissing a: 1 missing b: 1\nmissing total: 2\nfilled a: [1.0, 0.0, 3.0]\nframe:\n  a   b\n1.0 NaN\nNaN 2.0\n3.0 4.0\nnumpy sum: 10.0"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"a,b\"}} and rows {{s:\"5,\"}}, {{s:\",6\"}} and {{s:\"7,8\"}}. Read it with {{fn:pd.read_csv}} on a {{fn:io.StringIO}} stream. Print the total number of missing values as an integer, then fill missing values with {{n:0}} and print the sum of the a column as a float.\nThe output is:\n{{out:2\n12.0}}",
    "expected": "2\n12.0",
    "hint": "Use df.isna().sum().sum() for the missing count. filled = df.fillna(0), then float(filled[\"a\"].sum()).",
    "require": {
      "re": /pd\.read_csv\s*\(\s*io\.StringIO[\s\S]*isna\s*\(\s*\)\.sum\s*\(\s*\)\.sum\s*\(\s*\)[\s\S]*fillna\s*\(\s*0\s*\)/,
      "message": "Read CSV with missing fields, count them with isna, fill with zero and print the column sum."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "csv DictReader",
    "ref": {
      "title": "DictReader",
      "text": "DictReader uses the first line as field names. Each later line comes back as a dict, so you can read a field by name instead of by position.",
      "code": "text = \"name,score\\nAda,0.8\\nBob,0.6\\n\"\nreader = csv.DictReader(io.StringIO(text))\nrows = list(reader)",
      "line": "DictReader uses the first line as field names"
    },
    "lesson": {
      "lead": "csv.DictReader uses the first line as field names. Each later line comes back as a dict, so you can read a field by name instead of by position.",
      "steps": [
        "Put a two-column CSV with names and scores into StringIO.",
        "Read it with csv.DictReader and keep the field names.",
        "Print the rows, names, mean score, frame records and NumPy list."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"name,score\\nAda,0.8\\nBob,0.6\\n\"\nreader = csv.DictReader(io.StringIO(text))\nrows = list(reader)\nprint(\"fields:\", reader.fieldnames)\nprint(\"rows:\", rows)\nprint(\"names:\", [my_crate[\"name\"] for my_crate in rows])\nprint(\"mean:\", round(sum(float(my_crate[\"score\"]) for my_crate in rows) / len(rows), 2))\nprint(\"frame:\", pd.DataFrame(rows).to_dict(\"records\"))\nprint(\"numpy:\", np.array([float(my_crate[\"score\"]) for my_crate in rows]).tolist())\nplt.close(\"all\")",
      "tip": "DictReader turns every data line into a dict keyed by the header. Values stay text, so cast a score with float() before the mean.",
      "output": "fields: ['name', 'score']\nrows: [{'name': 'Ada', 'score': '0.8'}, {'name': 'Bob', 'score': '0.6'}]\nnames: ['Ada', 'Bob']\nmean: 0.7\nframe: [{'name': 'Ada', 'score': '0.8'}, {'name': 'Bob', 'score': '0.6'}]\nnumpy: [0.8, 0.6]"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"item,price\"}} and rows {{s:\"quince,3\"}} and {{s:\"apricot,4\"}}. Read it with {{fn:csv.DictReader}} on a {{fn:io.StringIO}} stream. Print the field names, print the list of item values, then print the sum of the integer prices.\nThe output is:\n{{out:['item', 'price']\n['quince', 'apricot']\n7}}",
    "expected": "['item', 'price']\n['quince', 'apricot']\n7",
    "hint": "Make reader = csv.DictReader(io.StringIO(csv_text)) and rows = list(reader). Field names are in reader.fieldnames. Sum int(row[\"price\"]).",
    "require": {
      "re": /csv\.DictReader\s*\(\s*io\.StringIO[\s\S]*fieldnames[\s\S]*int\s*\(\s*row\[["']price["']\]\s*\)/,
      "message": "Read a CSV with DictReader, print the field names and items and sum the integer prices."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "csv writer to memory",
    "ref": {
      "title": "csv.writer",
      "text": "writer writes rows to a text stream and adds quotes only when a field needs them. Give it lineterminator=\"\\n\" so the output uses simple newlines in memory.",
      "code": "buf = io.StringIO()\nwriter = csv.writer(buf, lineterminator=\"\\n\")\nwriter.writerow([\"name\", \"score\"])",
      "line": "Writer writes rows to a text stream and adds quotes only when a field needs them"
    },
    "lesson": {
      "lead": "csv.writer writes rows to a text stream and adds quotes only when a field needs them. Give it lineterminator=\"\\n\" so the output uses simple newlines in memory.",
      "steps": [
        "Make a StringIO stream and a csv.writer.",
        "Write a header and two data rows.",
        "Print the raw text, read it back with csv.reader, and show the frame records."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nbuf = io.StringIO()\nwriter = csv.writer(buf, lineterminator=\"\\n\")\nwriter.writerow([\"name\", \"score\"])\nwriter.writerow([\"Ada\", 0.8])\nwriter.writerow([\"Bob\", 0.6])\ntext = buf.getvalue()\nprint(\"text:\", repr(text))\nrows = list(csv.reader(io.StringIO(text)))\nprint(\"rows:\", rows)\nprint(\"line count:\", len(text.splitlines()))\nprint(\"frame:\", pd.DataFrame(rows[1:], columns=rows[0]).to_dict(\"records\"))\nprint(\"numpy:\", np.array([float(my_drawer[1]) for my_drawer in rows[1:]]).tolist())\nplt.close(\"all\")",
      "tip": "writerow takes a list and writes one line. The header becomes the first line, so reading it back with csv.reader gives a clean table again.",
      "output": "text: 'name,score\\nAda,0.8\\nBob,0.6\\n'\nrows: [['name', 'score'], ['Ada', '0.8'], ['Bob', '0.6']]\nline count: 3\nframe: [{'name': 'Ada', 'score': '0.8'}, {'name': 'Bob', 'score': '0.6'}]\nnumpy: [0.8, 0.6]"
    },
    "task": "Set {{v:rows}} to [[{{n:1}}, {{n:0.5}}], [{{n:2}}, {{n:0.75}}]]. Make an {{fn:io.StringIO}} stream and a {{fn:csv.writer}}. Set {{v:lineterminator}} to one newline character so each row ends with a newline. Write the header {{s:\"id,score\"}}, then each row in {{v:rows}}. Print the lines of the written text as a list, then print how many lines there are.\\nThe output is:\\n{{out:['id,score', '1,0.5', '2,0.75']\\n3}}",
    "expected": "['id,score', '1,0.5', '2,0.75']\n3",
    "hint": "Set rows = [[1, 0.5], [2, 0.75]]. Make writer = csv.writer(stream, lineterminator=\"\\n\"), write the header then each row, and read stream.getvalue().splitlines().",
    "require": {
      "re": /rows\s*=\s*\[[\s\S]*csv\.writer\s*\([\s\S]*lineterminator\s*=\s*["']\\n["'][\s\S]*writerow\s*\([\s\S]*getvalue\s*\(\s*\)\.splitlines\s*\(\s*\)/,
      "message": "Write CSV rows to StringIO with csv.writer and newline line endings, then print the lines and count."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "CSV reading",
    "intro": "Read your own two-row CSV with a quoted comma and a missing mark. Pick your own names, note and marks.",
    "task": "Pick your own two names, one comment with a comma inside quotes, and two marks where one mark is missing. Build a CSV text with header {{s:\"user,comment,mark\"}} and your two rows. Read the records with {{fn:csv.DictReader}} on a {{fn:io.StringIO}} stream and read the same text with {{fn:pd.read_csv}}. Print the field names, the comment of the first record, the number of missing marks as an integer, the mean mark after filling gaps with {{n:0}} as a float, and the frame shape.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\s*\(\s*io\.StringIO)(?=[\s\S]*pd\.read_csv\s*\(\s*io\.StringIO)(?=[\s\S]*isna\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*0\s*\))(?=[\s\S]*mean\s*\(\s*\))/,
      "message": "Read CSV records with DictReader and pandas, count missing marks with isna(), fill with fillna(0) and print the checks."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "JSON string vs dict",
    "ref": {
      "title": "JSON string and dict",
      "text": "JSON is a text format. loads turns it into Python values.",
      "code": "text = '{\"x\": 1, \"ok\": true, \"name\": \"Ada\"}'\ndata = json.loads(text)\nprint(\"text type:\", type(text).__name__)",
      "line": "JSON is a text format"
    },
    "lesson": {
      "lead": "JSON is a text format. A JSON string looks like a Python dict with curly braces, but it is still text until json.loads turns it into Python values. In JSON, true, false and null become True, False and None.",
      "steps": [
        "Make a JSON string with a number, a boolean and a name.",
        "Parse it with json.loads.",
        "Print the text type, the data type, the keys and each value."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = '{\"x\": 1, \"ok\": true, \"name\": \"Ada\"}'\ndata = json.loads(text)\nprint(\"text type:\", type(text).__name__)\nprint(\"data type:\", type(data).__name__)\nprint(\"keys:\", sorted(data.keys()))\nprint(\"x:\", data[\"x\"], \"ok:\", data[\"ok\"], \"name:\", data[\"name\"])\nprint(\"bool type:\", type(data[\"ok\"]).__name__)\nprint(\"frame:\", pd.DataFrame([data]).shape)\nprint(\"numpy:\", int(np.array([data[\"x\"]]).sum()))\nplt.close(\"all\")",
      "tip": "Before json.loads the value is a str, so data[\"x\"] would fail. After json.loads it is a dict and the keys work.",
      "output": "text type: str\ndata type: dict\nkeys: ['name', 'ok', 'x']\nx: 1 ok: True name: Ada\nbool type: bool\nframe: (1, 3)\nnumpy: 1"
    },
    "task": "Set {{v:docket}} to the JSON docket {{s:'{\"city\":\"Norwich\",\"ok\":true,\"count\":4}'}} and parse it with {{fn:json.loads}} into {{v:voucher}}. Print the type name of {{v:docket}}, the type name of {{v:voucher}}, then the values for the {{s:\"ok\"}} and {{s:\"count\"}} keys separated by a space.\nThe output is:\n{{out:str\ndict\ntrue 4}}",
    "expected": "str\ndict\ntrue 4",
    "hint": "The JSON docket is still a str. json.loads turns true into True and gives a dict. Print voucher[\"ok\"], voucher[\"count\"].",
    "require": {
      "re": /json\.loads\s*\([\s\S]*type\s*\(\s*docket\s*\)\.__name__[\s\S]*type\s*\(\s*voucher\s*\)\.__name__[\s\S]*voucher\[["']ok["']\]/,
      "message": "Parse a JSON string with json.loads and print the text and voucher types and two values."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "dumps and loads",
    "ref": {
      "title": "dumps and loads",
      "text": "dumps turns a Python dict or list into JSON text. loads turns JSON text back into Python values.",
      "code": "my_tray = {\"b\": 2, \"a\": [1, 2], \"ok\": True}\ntext = json.dumps(my_tray, sort_keys=True)\nback = json.loads(text)",
      "line": "Dumps turns a Python dict or list into JSON text"
    },
    "lesson": {
      "lead": "json.dumps turns a Python dict or list into JSON text. json.loads turns JSON text back into Python values. sort_keys=True gives the same key order on every run, which makes output easy to compare.",
      "steps": [
        "Make a Python dict with a list, a number and a boolean.",
        "Convert it with json.dumps using sort_keys=True.",
        "Parse the text back with json.loads and compare it with the original."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_rack = {\"b\": 2, \"a\": [1, 2], \"ok\": True}\ntext = json.dumps(my_rack, sort_keys=True)\nback = json.loads(text)\nprint(\"json:\", text)\nprint(\"same:\", back == my_rack)\nprint(\"keys:\", list(back.keys()))\nprint(\"list type:\", type(back[\"a\"]).__name__)\nprint(\"frame:\", pd.DataFrame([back]).shape)\nprint(\"numpy:\", int(np.array(back[\"a\"]).sum()))\nplt.close(\"all\")",
      "tip": "The round trip gives an equal dict. The list stays a list, and the keys come back in sorted order because dumps wrote them that way.",
      "output": "json: {\"a\": [1, 2], \"b\": 2, \"ok\": true}\nsame: True\nkeys: ['a', 'b', 'ok']\nlist type: list\nframe: (1, 3)\nnumpy: 3"
    },
    "task": "Make a dict called {{v:receipt}} with key {{s:\"a\"}} at {{n:2}}, key {{s:\"b\"}} at a list holding {{n:3}} and {{n:1}}, and key {{s:\"ok\"}} at False. Turn it into text with {{fn:json.dumps}} using {{v:sort_keys}} set to True and print the text. Parse that text back with {{fn:json.loads}} and print whether it equals {{v:receipt}}.\nThe output is:\n{{out:{\"a\": 2, \"b\": [3, 1], \"ok\": false}\ntrue}}",
    "expected": "{\"a\": 2, \"b\": [3, 1], \"ok\": false}\ntrue",
    "hint": "json.dumps(receipt, sort_keys=True) sorts the keys and writes false in lowercase. json.loads(text) == receipt checks the round trip. The text output ends with a closing brace.",
    "require": {
      "re": /json\.dumps\s*\(\s*receipt\s*,\s*sort_keys\s*=\s*True\s*\)[\s\S]*json\.loads\s*\([\s\S]*==\s*receipt/,
      "message": "Dump a dict with sorted keys, parse it back and print the JSON text and equality check."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "JSON cannot hold",
    "ref": {
      "title": "JSON limits",
      "text": "JSON supports objects, arrays, strings, numbers, booleans and null. It has no set type and no datetime type.",
      "code": "values = {\"tags\": {3, 1, 2}, \"when\": datetime(2024, 1, 2, 3, 4, 5)}\nfor key in [\"tags\", \"when\"]:\n    try:",
      "line": "JSON supports objects, arrays, strings, numbers, booleans and null"
    },
    "lesson": {
      "lead": "JSON supports objects, arrays, strings, numbers, booleans and null. It has no set type and no datetime type. A set must become a list and a datetime must become a string before dumps can write them.",
      "steps": [
        "Put a set and a datetime in a dict.",
        "Try json.dumps on each one and catch the TypeError.",
        "Write converted versions with sorted list and str."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom datetime import datetime\nmy_tub = {\"tags\": {3, 1, 2}, \"when\": datetime(2024, 1, 2, 3, 4, 5)}\nfor my_album in [\"tags\", \"when\"]:\n    try:\n        json.dumps({my_album: my_tub[my_album]})\n        print(my_album, \"ok\")\n    except TypeError as main_ledger:\n        print(my_album, \"fails:\", type(main_ledger).__name__)\nprint(\"fixed tags:\", json.dumps(sorted(my_tub[\"tags\"])))\nprint(\"fixed when:\", json.dumps(str(my_tub[\"when\"])))\nprint(\"tags list:\", sorted(my_tub[\"tags\"]))\nprint(\"frame:\", pd.DataFrame([{\"tag\": 1, \"when\": \"2024\"}]).shape)\nprint(\"numpy:\", np.array(sorted(my_tub[\"tags\"])).tolist())\nplt.close(\"all\")",
      "tip": "Both dumps calls raise TypeError because JSON has no set or datetime. Converting a set to a sorted list and a datetime to a string makes the data writable and stable.",
      "output": "tags fails: TypeError\nwhen fails: TypeError\nfixed tags: [1, 2, 3]\nfixed when: \"2024-01-02 03:04:05\"\ntags list: [1, 2, 3]\nframe: (1, 2)\nnumpy: [1, 2, 3]"
    },
    "task": "Import {{v:json}} and {{v:datetime}} from {{v:datetime}}. Set {{v:tag_a}} to {{n:3}}, {{v:tag_b}} to {{n:1}} and {{v:tag_c}} to {{n:2}}, then set {{v:tags}} to a set holding {{v:tag_a}}, {{v:tag_b}} and {{v:tag_c}}. Set {{v:year}} to {{n:2025}}, {{v:month}} to {{n:5}}, {{v:day}} to {{n:1}}, {{v:hour}} to {{n:9}} and {{v:minute}} to {{n:30}}, then set {{v:when}} to a datetime for {{v:year}}, month {{v:month}}, day {{v:day}}, hour {{v:hour}} and minute {{v:minute}}. Try to dump a dict with {{s:\"tags\"}} set to {{v:tags}}; catch {{v:TypeError}} and print {{s:\"error:\"}} followed by the error type name. Then build a dict with {{v:tags}} as a sorted list and {{v:when}} as its ISO string, dump it with sorted keys, parse it back and print the list and the when string.\nThe output is:\n{{out:error: typeerror\n[1, 2, 3]\n2025-05-01t09:30:00}}",
    "expected": "error: typeerror\n[1, 2, 3]\n2025-05-01t09:30:00",
    "hint": "A set cannot go straight into JSON; catch TypeError. Convert with sorted(tags) and when.isoformat() before json.dumps.",
    "require": {
      "re": /try\s*:[\s\S]*json\.dumps\s*\([\s\S]*except\s+TypeError[\s\S]*sorted\s*\(\s*tags\s*\)[\s\S]*isoformat\s*\(\s*\)[\s\S]*json\.dumps\s*\(/,
      "message": "Show that a set fails JSON, catch TypeError, convert with sorted and isoformat and print the round trip."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "safe default converter",
    "ref": {
      "title": "default converter",
      "text": "dumps can take a default function. It is called for any value JSON cannot write.",
      "code": "def to_json(value):\n    if isinstance(value, set):\n        return sorted(value)",
      "line": "Dumps can take a default function"
    },
    "lesson": {
      "lead": "json.dumps can take a default function. It is called for any value JSON cannot write. Return a list for a set, an ISO string for a datetime and text for anything else, and the whole object writes cleanly.",
      "steps": [
        "Write to_json(value) that handles set, datetime and other values.",
        "Pass it as default= to json.dumps with a dict that holds both types.",
        "Parse the JSON back and print the converted fields and checks."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom datetime import datetime\ndef to_json(value):\n    if isinstance(value, set):\n        return sorted(value)\n    if isinstance(value, datetime):\n        return value.isoformat()\n    return str(value)\nmain_binder = {\"tags\": {\"b\", \"a\"}, \"when\": datetime(2024, 1, 2, 3, 4, 5), \"x\": 1}\ntext = json.dumps(main_binder, default=to_json, sort_keys=True)\nback = json.loads(text)\nprint(\"json:\", text)\nprint(\"tags:\", back[\"tags\"])\nprint(\"when:\", back[\"when\"])\nprint(\"x:\", back[\"x\"])\nprint(\"set in json:\", isinstance(back[\"tags\"], list))\nprint(\"frame:\", pd.DataFrame([{\"tags\": \",\".join(back[\"tags\"]), \"x\": back[\"x\"]}]).shape)\nprint(\"numpy:\", len(np.array(back[\"tags\"])))\nplt.close(\"all\")",
      "tip": "The default function runs only for values JSON cannot handle itself. A set becomes a sorted list, a datetime becomes an ISO text string, and the rest write normally.",
      "output": "json: {\"tags\": [\"a\", \"b\"], \"when\": \"2024-01-02T03:04:05\", \"x\": 1}\ntags: ['a', 'b']\nwhen: 2024-01-02T03:04:05\nx: 1\nset in json: True\nframe: (1, 2)\nnumpy: 2"
    },
    "task": "Import {{v:json}} and {{v:datetime}} from {{v:datetime}}. Define {{fn:to_json}} taking {{v:invoice}}: return a sorted list for a set, the ISO string for a datetime, and text for anything else. Make a dict with {{s:\"tags\"}} as a set holding {{s:\"b\"}} and {{s:\"a\"}}, {{s:\"when\"}} as a datetime for {{n:2025}}, month {{n:1}}, day {{n:2}}, hour {{n:3}}, minute {{n:4}}, second {{n:5}}, and {{s:\"count\"}} as {{n:2}}. Dump it with {{fn:json.dumps}} using {{v:default}} set to {{fn:to_json}} and sorted keys, parse it back and print the tags, the when string and the count.\nThe output is:\n{{out:['a', 'b']\n2025-01-02t03:04:05\n2}}",
    "expected": "['a', 'b']\n2025-01-02t03:04:05\n2",
    "hint": "In to_json check isinstance(invoice, set) and isinstance(invoice, datetime). Return sorted(invoice), invoice.isoformat() or str(invoice). Pass default=to_json to json.dumps.",
    "require": {
      "re": /def\s+to_json\s*\([\s\S]*isinstance\s*\([^)]*set\s*\)[\s\S]*isinstance\s*\([^)]*datetime\s*\)[\s\S]*isoformat\s*\(\s*\)[\s\S]*default\s*=\s*to_json[\s\S]*json\.loads\s*\(/,
      "message": "Write a default converter for set and datetime, dump with it and print the parsed fields."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "nested JSON records",
    "ref": {
      "title": "nested JSON",
      "text": "JSON objects can hold lists, and lists can hold objects. A list of records inside a top-level object is a common shape for ML data: one key for metadata and one key for the rows.",
      "code": "text = json.dumps({\"version\": 2, \"rows\": [{\"x\": 1, \"y\": 2}, {\"x\": 3, \"y\": 4}]})\ndata = json.loads(text)\nprint(\"keys:\", sorted(data.keys()))",
      "line": "JSON objects can hold lists, and lists can hold objects"
    },
    "lesson": {
      "lead": "JSON objects can hold lists, and lists can hold objects. A list of records inside a top-level object is a common shape for ML data: one key for metadata and one key for the rows.",
      "steps": [
        "Write a JSON object with version 2 and a rows list of two records.",
        "Convert it to text with json.dumps and parse it with json.loads.",
        "Print the top keys, row count, first row, nested types and frame shape."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = json.dumps({\"version\": 2, \"rows\": [{\"x\": 1, \"y\": 2}, {\"x\": 3, \"y\": 4}]})\ndata = json.loads(text)\nprint(\"keys:\", sorted(data.keys()))\nprint(\"version:\", data[\"version\"])\nprint(\"row count:\", len(data[\"rows\"]))\nprint(\"first row:\", data[\"rows\"][0])\nprint(\"nested types:\", type(data[\"rows\"]).__name__, type(data[\"rows\"][0]).__name__)\nprint(\"frame shape:\", pd.DataFrame(data[\"rows\"]).shape)\nprint(\"numpy x:\", np.array([main_voucher[\"x\"] for main_voucher in data[\"rows\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The outer value is a dict with two keys. Under rows there is a list of dicts, so data[\"rows\"][0] reads the first record.",
      "output": "keys: ['rows', 'version']\nversion: 2\nrow count: 2\nfirst row: {'x': 1, 'y': 2}\nnested types: list dict\nframe shape: (2, 2)\nnumpy x: [1, 3]"
    },
    "task": "Set {{v:register}} to a dict with key {{s:\"version\"}} at {{n:3}} and key {{s:\"rows\"}} at a list of two dicts: one with {{s:\"id\"}} {{s:\"a\"}} and {{s:\"x\"}} {{n:2}}, and one with {{s:\"id\"}} {{s:\"b\"}} and {{s:\"x\"}} {{n:5}}. Dump it with {{fn:json.dumps}} and parse it back with {{fn:json.loads}} into {{v:back}}. Print the version, the number of rows, and the x value of the second row.\nThe output is:\n{{out:3\n2\n5}}",
    "expected": "3\n2\n5",
    "hint": "After json.loads, read back[\"version\"], len(back[\"rows\"]) and back[\"rows\"][1][\"x\"].",
    "require": {
      "re": /json\.dumps\s*\([\s\S]*json\.loads\s*\([\s\S]*back\[["']version["']\][\s\S]*len\s*\(\s*back\[["']rows["']\]\s*\)[\s\S]*back\[["']rows["']\]\s*\[\s*1\s*\]\s*\[["']x["']\]/,
      "message": "Round-trip nested JSON records and print the version, row count and a nested value."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "JSON basics",
    "intro": "Parse your own JSON text, build a roster dict and round-trip it with sorted keys.",
    "task": "Pick your own model name, at least three rows with whole {{v:x}} values, and at least two tags. Write them as JSON text and parse it with {{fn:json.loads}}. Build a new dict {{v:roster}} with {{s:\"model\"}} copied from the parsed model, {{s:\"count\"}} as the number of rows and {{s:\"xs\"}} as the list of x values from the rows. Write {{v:roster}} with {{fn:json.dumps}} using sorted keys, parse it back, and print the model, the count, the xs list and whether the parsed copy equals {{v:roster}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*roster\s*=\s*\{)(?=[\s\S]*len\s*\()(?=[\s\S]*for\s+\w+\s+in)(?=[\s\S]*json\.dumps\s*\(\s*roster\s*,\s*sort_keys\s*=\s*True\s*\))(?=[\s\S]*json\.loads\s*\()/,
      "message": "Parse JSON with json.loads, build roster with model, len(rows) and a loop for xs, round-trip with sort_keys=True and print the checks."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "pull one field",
    "ref": {
      "title": "pull a field",
      "text": "Most ML work starts with a list of records. Pull one field from every record into a plain list with a list comprehension.",
      "code": "main_logbook = json.dumps([{\"name\": \"a\", \"x\": 1, \"y\": 2}, {\"name\": \"b\", \"x\": 3, \"y\": 4}, {\"name\": \"c\", \"x\": 5, \"y\": 6}])\nmain_journal = json.loads(main_logbook)\nnames = [main_digest[\"name\"] for main_digest in main_journal]",
      "line": "Most ML work starts with a list of records"
    },
    "lesson": {
      "lead": "Most ML work starts with a list of records. Pull one field from every record into a plain list with a list comprehension. The list is ready for a NumPy array, a mean or a new column.",
      "steps": [
        "Parse a JSON list of three records with name, x and y.",
        "Pull the names and the x values into lists.",
        "Print the lists, mean x, NumPy list, frame and max x."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_invoice = json.dumps([{\"name\": \"a\", \"x\": 1, \"y\": 2}, {\"name\": \"b\", \"x\": 3, \"y\": 4}, {\"name\": \"c\", \"x\": 5, \"y\": 6}])\nmain_register = json.loads(main_invoice)\nnames = [main_roster[\"name\"] for main_roster in main_register]\nxs = [main_roster[\"x\"] for main_roster in main_register]\nprint(\"names:\", names)\nprint(\"xs:\", xs)\nprint(\"mean x:\", sum(xs) / len(xs))\nprint(\"x array:\", np.array(xs).tolist())\nprint(pd.DataFrame({\"name\": names, \"x\": xs}).to_string(index=False))\nprint(\"max x:\", max(xs))\nplt.close(\"all\")",
      "tip": "A list comprehension reads one field from each dict. The x values come out in record order, so the names and values stay lined up.",
      "output": "names: ['a', 'b', 'c']\nxs: [1, 3, 5]\nmean x: 3.0\nx array: [1, 3, 5]\nname  x\n   a  1\n   b  3\n   c  5\nmax x: 5"
    },
    "task": "Parse the JSON list {{s:'[{\"name\":\"a\",\"score\":4},{\"name\":\"b\",\"score\":7},{\"name\":\"c\",\"score\":9}]'}} with {{fn:json.loads}} into {{v:logbook}}. Pull the names into {{v:names}} and the scores into {{v:scores}} with list comprehensions. Print {{v:names}}, then print the sum of {{v:scores}}.\nThe output is:\n{{out:['a', 'b', 'c']\n20}}",
    "expected": "['a', 'b', 'c']\n20",
    "hint": "Use [row[\"name\"] for row in logbook] and [row[\"score\"] for row in logbook], then sum(scores).",
    "require": {
      "re": /json\.loads\s*\([\s\S]*for\s+\w+\s+in\s+logbook[\s\S]*for\s+\w+\s+in\s+logbook[\s\S]*sum\s*\(\s*scores\s*\)/,
      "message": "Parse a JSON list of records, pull two fields with comprehensions and print the names and score sum."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "missing key and get",
    "ref": {
      "title": "missing keys",
      "text": "Reading a key that is not in a dict raises KeyError. get method returns None or a fallback value instead.",
      "code": "rows = [{\"name\": \"a\", \"note\": \"ok\"}, {\"name\": \"b\"}, {\"name\": \"c\", \"note\": None}]\ntry:\n    rows[1][\"note\"]",
      "line": "Reading a key that is not in a dict raises KeyError"
    },
    "lesson": {
      "lead": "Reading a key that is not in a dict raises KeyError. The .get method returns None or a fallback value instead. Use .get when a record may be missing an optional field.",
      "steps": [
        "Make a list of three records where only some have a note.",
        "Try to read the missing note and catch KeyError.",
        "Use .get to read the notes and build fallback values."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_bulletin = [{\"name\": \"a\", \"note\": \"ok\"}, {\"name\": \"b\"}, {\"name\": \"c\", \"note\": None}]\ntry:\n    main_bulletin[1][\"note\"]\n    print(\"missing read: ok\")\nexcept KeyError as main_memo:\n    print(\"missing read: KeyError\")\nnotes = [main_notice.get(\"note\") for main_notice in main_bulletin]\ncleaned = [main_notice.get(\"note\") or \"missing\" for main_notice in main_bulletin]\nprint(\"get values:\", notes)\nprint(\"fallback:\", cleaned)\nprint(\"default:\", main_bulletin[1].get(\"note\", \"none\"))\nprint(pd.DataFrame([{\"name\": main_notice[\"name\"], \"note\": main_notice.get(\"note\") or \"missing\"} for main_notice in main_bulletin]).to_string(index=False))\nprint(\"numpy:\", len(np.array(cleaned)))\nplt.close(\"all\")",
      "tip": "The direct read raises KeyError. .get returns None for the missing key and for an explicit None, and the or fallback turns both into \"missing\".",
      "output": "missing read: KeyError\nget values: ['ok', None, None]\nfallback: ['ok', 'missing', 'missing']\ndefault: none\nname    note\n   a      ok\n   b missing\n   c missing\nnumpy: 3"
    },
    "task": "Make {{v:journal}} a list of three dicts: the first has {{s:\"name\"}} {{s:\"a\"}} and {{s:\"note\"}} {{s:\"hi\"}}, the second has only {{s:\"name\"}} {{s:\"b\"}}, and the third has only {{s:\"name\"}} {{s:\"c\"}}. Try to read {{s:\"note\"}} from the second row inside a try block, catch {{v:KeyError}} and print the error type name. Then build a list {{v:notes}} with a get call on each row using {{s:\"missing\"}} as the default, and print it. Print whether a get call for {{s:\"note\"}} on the second row gives None.\nThe output is:\n{{out:keyerror\n['hi', 'missing', 'missing']\ntrue}}",
    "expected": "keyerror\n['hi', 'missing', 'missing']\ntrue",
    "hint": "Catch KeyError around journal[1][\"note\"]. Use row.get(\"note\", \"missing\") for the list and journal[1].get(\"note\") is None for the check.",
    "require": {
      "re": /try\s*:[\s\S]*except\s+KeyError[\s\S]*\.get\s*\(\s*["']note["']\s*,\s*["']missing["']\s*\)[\s\S]*\.get\s*\(\s*["']note["']\s*\)\s+is\s+None/,
      "message": "Catch a missing-key KeyError, then read optional notes with get and print the results."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "records into DataFrame",
    "ref": {
      "title": "records to table",
      "text": "A list of dicts turns into a Pandas DataFrame in one step. The dict keys become column names, and each dict becomes one row in the same order.",
      "code": "records = [{\"name\": \"a\", \"x\": 1.0, \"y\": 2.0}, {\"name\": \"b\", \"x\": 3.0, \"y\": 4.0}, {\"name\": \"c\", \"x\": 5.0, \"y\": 6.0}]\nmain_carton = pd.DataFrame(records)\nprint(\"shape:\", main_carton.shape)",
      "line": "A list of dicts turns into a Pandas DataFrame in one step"
    },
    "lesson": {
      "lead": "A list of dicts turns into a Pandas DataFrame in one step. The dict keys become column names, and each dict becomes one row in the same order.",
      "steps": [
        "Make three feature records with name, x and y.",
        "Call pd.DataFrame on the list.",
        "Print the shape, columns, means, sum, names and the table."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrecords = [{\"name\": \"a\", \"x\": 1.0, \"y\": 2.0}, {\"name\": \"b\", \"x\": 3.0, \"y\": 4.0}, {\"name\": \"c\", \"x\": 5.0, \"y\": 6.0}]\nmain_packet = pd.DataFrame(records)\nprint(\"shape:\", main_packet.shape)\nprint(\"columns:\", list(main_packet.columns))\nprint(\"x mean:\", round(float(main_packet[\"x\"].mean()), 2))\nprint(\"y sum:\", int(main_packet[\"y\"].sum()))\nprint(\"names:\", main_packet[\"name\"].tolist())\nprint(main_packet.to_string(index=False))\nprint(\"numpy:\", main_packet[\"x\"].to_numpy().tolist())\nplt.close(\"all\")",
      "tip": "The columns come out in the order the keys first appear: name, x, y. Numeric columns become numbers that work with mean and sum.",
      "output": "shape: (3, 3)\ncolumns: ['name', 'x', 'y']\nx mean: 3.0\ny sum: 12\nnames: ['a', 'b', 'c']\nname   x   y\n   a 1.0 2.0\n   b 3.0 4.0\n   c 5.0 6.0\nnumpy: [1.0, 3.0, 5.0]"
    },
    "task": "Make {{v:digest}} a list of three dicts: {{s:\"name\"}} {{s:\"a\"}} with {{s:\"x\"}} {{n:1}} and {{s:\"y\"}} {{n:4}}; {{s:\"name\"}} {{s:\"b\"}} with {{s:\"x\"}} {{n:3}} and {{s:\"y\"}} {{n:2}}; and {{s:\"name\"}} {{s:\"c\"}} with {{s:\"x\"}} {{n:5}} and {{s:\"y\"}} {{n:6}}. Turn it into a {{fn:pd.DataFrame}} called {{v:bulletin}}. Print the shape, the list of columns and the sum of the y column as an integer.\nThe output is:\n{{out:(3, 3)\n['name', 'x', 'y']\n12}}",
    "expected": "(3, 3)\n['name', 'x', 'y']\n12",
    "hint": "pd.DataFrame(digest) turns a list of dicts into a table. Print bulletin.shape, list(bulletin.columns) and int(bulletin[\"y\"].sum()).",
    "require": {
      "re": /pd\.DataFrame\s*\(\s*digest\s*\)[\s\S]*bulletin\.shape[\s\S]*list\s*\(\s*bulletin\.columns\s*\)[\s\S]*bulletin\[["']y["']\]\.sum\s*\(\s*\)/,
      "message": "Turn a list of three dicts into a DataFrame and print its shape, columns and y sum."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "your own json stream round trip",
    "ref": {
      "title": "dump and load",
      "text": "load reads one back from a stream. A real file is opened in write mode \"w\" for dump and read mode \"r\" for load, with encoding=\"utf-8\".",
      "code": "main_locker = {\"rows\": [{\"x\": 1}, {\"x\": 2}], \"version\": 1}\nbuf = io.StringIO()\njson.dump(main_locker, buf, sort_keys=True)",
      "line": "Load reads one back from a stream"
    },
    "lesson": {
      "lead": "json.dump writes a Python object into a stream, and json.load reads one back from a stream. A real file is opened in write mode \"w\" for dump and read mode \"r\" for load, with encoding=\"utf-8\". Here StringIO plays the same role in memory.",
      "steps": [
        "Make a dict and an empty StringIO stream.",
        "Write it with json.dump and read it back with json.load after seek(0).",
        "Print the written text, equality, row count, frame shape and NumPy list."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_crate = {\"rows\": [{\"x\": 1}, {\"x\": 2}], \"version\": 1}\nbuf = io.StringIO()\njson.dump(main_crate, buf, sort_keys=True)\ntext = buf.getvalue()\nbuf.seek(0)\nback = json.load(buf)\nprint(\"written:\", text)\nprint(\"same:\", back == main_crate)\nprint(\"rows:\", len(back[\"rows\"]))\nprint(\"frame:\", pd.DataFrame(back[\"rows\"]).shape)\nprint(\"numpy:\", np.array([r[\"x\"] for r in back[\"rows\"]]).tolist())\nplt.close(\"all\")",
      "tip": "json.dump writes into the stream from the current position. seek(0) moves back to the start before json.load reads it. A real file opened in mode \"w\" and then \"r\" behaves the same way.",
      "output": "written: {\"rows\": [{\"x\": 1}, {\"x\": 2}], \"version\": 1}\nsame: True\nrows: 2\nframe: (2, 1)\nnumpy: [1, 2]"
    },
    "task": "Choose your own dictionary with some text and a list of numbers. Write it into an {{fn:io.StringIO}} stream with {{fn:json.dump}}, read the stream back with {{fn:json.load}}, then print the JSON text and one value you chose. Use your own keys and values.",
    "expected": "",
    "hint": "Make a small dict, json.dump(data, stream), then stream.seek(0), json.load(stream) and print the text and one chosen value.",
    "intro": "Choose your own dictionary, round-trip it through a stream and print the result.",
    "open": true
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "JSON lines",
    "ref": {
      "title": "JSON lines",
      "text": "JSON lines stores one JSON object per line with no outer list. Each line is valid on its own, so a reader can process one record at a time and never needs the whole file in memory.",
      "code": "raw_ledger = [{\"id\": \"a\", \"x\": 1.0}, {\"id\": \"b\", \"x\": 2.0}, {\"id\": \"c\", \"x\": 3.0}]\nlines = [json.dumps(r, sort_keys=True) for r in raw_ledger]\nbuf = io.StringIO(\"\\n\".join(lines) + \"\\n\")",
      "line": "JSON lines stores one JSON object per line with no outer list"
    },
    "lesson": {
      "lead": "JSON lines stores one JSON object per line with no outer list. Each line is valid on its own, so a reader can process one record at a time and never needs the whole file in memory.",
      "steps": [
        "Make three record dicts and turn each into one JSON line.",
        "Join the lines into a StringIO stream with one record per line.",
        "Parse the stream line by line and print the records, checks and frame."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_shelf = [{\"id\": \"a\", \"x\": 1.0}, {\"id\": \"b\", \"x\": 2.0}, {\"id\": \"c\", \"x\": 3.0}]\nlines = [json.dumps(r, sort_keys=True) for r in main_shelf]\nbuf = io.StringIO(\"\\n\".join(lines) + \"\\n\")\nprint(\"line count:\", len(buf.getvalue().splitlines()))\nbuf.seek(0)\nparsed = [json.loads(line) for line in buf if line.strip()]\nprint(\"parsed:\", parsed)\nprint(\"ids:\", [r[\"id\"] for r in parsed])\nprint(\"same:\", parsed == main_shelf)\nprint(\"frame:\", pd.DataFrame(parsed).shape)\nprint(\"numpy mean:\", round(float(np.array([r[\"x\"] for r in parsed]).mean()), 2))\nplt.close(\"all\")",
      "tip": "Each line is a complete JSON object. The loop skips blank lines and parses the rest, and the records match the original list.",
      "output": "line count: 3\nparsed: [{'id': 'a', 'x': 1.0}, {'id': 'b', 'x': 2.0}, {'id': 'c', 'x': 3.0}]\nids: ['a', 'b', 'c']\nsame: True\nframe: (3, 2)\nnumpy mean: 2.0"
    },
    "task": "Make {{v:memo}} a list of three dicts: {{s:\"id\"}} {{s:\"p\"}} with {{s:\"v\"}} {{n:2}}; {{s:\"id\"}} {{s:\"q\"}} with {{s:\"v\"}} {{n:4}}; and {{s:\"id\"}} {{s:\"r\"}} with {{s:\"v\"}} {{n:6}}. Turn each dict into JSON notice with {{fn:json.dumps}} and join them with newlines into {{v:notice}}. Put {{v:notice}} into a {{fn:io.StringIO}} stream and parse it line by line into {{v:parsed}}. Print how many records were parsed, the list of ids and the sum of the v values.\nThe output is:\n{{out:3\n['p', 'q', 'r']\n12}}",
    "expected": "3\n['p', 'q', 'r']\n12",
    "hint": "Join with \"\\n\".join(json.dumps(row) for row in memo), make a StringIO stream and use [json.loads(line) for line in stream].",
    "require": {
      "re": /json\.dumps[\s\S]*StringIO[\s\S]*json\.loads\s*\(\s*line\s*\)[\s\S]*sum\s*\(/,
      "message": "Build a JSON lines stream from three dicts, parse it line by line and print the count, ids and sum."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "records and JSONL",
    "intro": "Turn your own three records into JSON lines, fill a missing x and summarise them in a DataFrame.",
    "task": "Pick your own three records with ids, where each record has an {{s:\"x\"}} value and one record has no {{s:\"x\"}} key. Turn them into JSON lines with {{fn:json.dumps}} joined by newlines and read them back line by line from a {{fn:io.StringIO}} stream. Build {{v:xs}} with a get call on each record using {{n:0.0}} as the default for x. Build a {{fn:pd.DataFrame}} called {{v:packet}} with an id column and an x column from {{v:xs}}. Print the number of records, the id list from the frame, {{v:xs}}, the mean x as a float, and a closing line about your JSON lines.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*json\.dumps\s*\()(?=[\s\S]*StringIO)(?=[\s\S]*for\s+line\s+in)(?=[\s\S]*\.get\s*\(\s*["']x["']\s*,\s*)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.mean\s*\(\s*\))/,
      "message": "Round-trip JSON lines with json.dumps and StringIO, fill x with get(\"x\", 0.0), build a DataFrame and print the count, ids, values and mean."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "settings file edit",
    "ref": {
      "title": "settings file",
      "text": "A settings file is JSON with a few named choices. Load it into a dict, change the values you need and write it back.",
      "code": "settings = {\"learning_rate\": 0.1, \"epochs\": 5, \"model\": {\"name\": \"linear\", \"scale\": True}}\nbuf = io.StringIO()\njson.dump(settings, buf, indent=2, sort_keys=True)",
      "line": "A settings file is JSON with a few named choices"
    },
    "lesson": {
      "lead": "A settings file is JSON with a few named choices. Load it into a dict, change the values you need and write it back. A real file works the same way in text mode with encoding=\"utf-8\"; here the file is StringIO in memory.",
      "steps": [
        "Make a settings dict with a rate, epochs and a nested model.",
        "Dump it to StringIO with indent=2 and sort_keys=True, then load it back.",
        "Edit two settings and print the values, keys, line count, frame and NumPy list."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nsettings = {\"learning_rate\": 0.1, \"epochs\": 5, \"model\": {\"name\": \"linear\", \"scale\": True}}\nbuf = io.StringIO()\njson.dump(settings, buf, indent=2, sort_keys=True)\nbuf.seek(0)\nloaded = json.load(buf)\nloaded[\"epochs\"] = 8\nloaded[\"model\"][\"name\"] = \"ridge\"\nprint(\"epochs:\", loaded[\"epochs\"])\nprint(\"model:\", loaded[\"model\"][\"name\"])\nprint(\"rate same:\", loaded[\"learning_rate\"] == 0.1)\nprint(\"keys:\", sorted(loaded.keys()))\nprint(\"lines:\", len(json.dumps(loaded, indent=2, sort_keys=True).splitlines()))\nprint(pd.DataFrame([{\"epochs\": loaded[\"epochs\"], \"rate\": loaded[\"learning_rate\"]}]).to_string(index=False))\nprint(\"numpy:\", np.array([loaded[\"epochs\"], loaded[\"learning_rate\"]]).tolist())\nplt.close(\"all\")",
      "tip": "Load first, then edit the dict like any Python dict. The untouched learning rate stays the same, and the nested model name changes only in the loaded copy.",
      "output": "epochs: 8\nmodel: ridge\nrate same: True\nkeys: ['epochs', 'learning_rate', 'model']\nlines: 8\n epochs  rate\n      8   0.1\nnumpy: [8.0, 0.1]"
    },
    "task": "Make your own {{v:settings}} dict with an {{v:epochs}} value and a {{v:rate}} value. Save it into a {{fn:io.StringIO}} stream with {{fn:json.dump}}, using {{v:indent}} and {{v:sort_keys}}. Seek back to the start and load it with {{fn:json.load}}. Change {{v:epochs}} and print the new value and the rate.",
    "expected": "",
    "hint": "Any small settings dict works. json.dump(settings, stream, indent=2, sort_keys=True), then stream.seek(0), loaded = json.load(stream), change loaded[\"epochs\"] and print both values.",
    "require": {
      "re": /json\.dump\s*\([\s\S]*\.seek\s*\(\s*0\s*\)[\s\S]*json\.load\s*\([\s\S]*print\s*\(/,
      "message": "Save your own settings dict with json.dump, load it back, change a value and print the values."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "paths with pathlib",
    "ref": {
      "title": "paths with pathlib",
      "text": "PurePosixPath reads a path without touching a disk. It splits the name, suffix, stem and parent, joins folders with the slash operator and gives a new path with with_suffix.",
      "code": "path = PurePosixPath(\"/data/ml/features.csv\")\nprint(\"name:\", path.name)\nprint(\"suffix:\", path.suffix)",
      "line": "PurePosixPath reads a path without touching a disk"
    },
    "lesson": {
      "lead": "PurePosixPath reads a path without touching a disk. It splits the name, suffix, stem and parent, joins folders with the slash operator and gives a new path with with_suffix.",
      "steps": [
        "Make a PurePosixPath for /data/ml/features.csv.",
        "Print its name, suffix, stem, parent and parts.",
        "Show with_suffix(\".json\"), a joined path and a small frame."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom pathlib import PurePosixPath\npath = PurePosixPath(\"/data/ml/features.csv\")\nprint(\"name:\", path.name)\nprint(\"suffix:\", path.suffix)\nprint(\"stem:\", path.stem)\nprint(\"parent:\", str(path.parent))\nprint(\"parts:\", path.parts)\njson_path = path.with_suffix(\".json\")\nprint(\"json path:\", str(json_path))\njoined = PurePosixPath(\"/data/ml\") / \"rows.json\"\nprint(\"joined:\", str(joined))\nprint(\"is absolute:\", path.is_absolute())\nprint(pd.DataFrame({\"path\": [str(path), str(json_path)]}).to_string(index=False))\nprint(\"numpy:\", len(np.array(path.parts)))\nplt.close(\"all\")",
      "tip": "with_suffix replaces .csv with .json and keeps the parent folder. The slash operator joins a folder path and a file name without string concatenation.",
      "output": "name: features.csv\nsuffix: .csv\nstem: features\nparent: /data/ml\nparts: ('/', 'data', 'ml', 'features.csv')\njson path: /data/ml/features.json\njoined: /data/ml/rows.json\nis absolute: True\n                  path\n /data/ml/features.csv\n/data/ml/features.json\nnumpy: 4"
    },
    "task": "Import {{fn:PurePosixPath}} from {{v:pathlib}}. Set {{v:path_text}} to {{s:\"/home/data/report.csv\"}} and {{v:path}} to {{fn:PurePosixPath}} of {{v:path_text}}. Print its name, its suffix, its stem, and the name of the path with suffix {{s:\".json\"}}. Build a new path from its parent folder joined with {{s:\"archive\"}} and {{s:\"old.csv\"}} and print it.\\nThe output is:\\n{{out:report.csv\\n.csv\\nreport\\nreport.json\\n/home/data/archive/old.csv}}",
    "expected": "report.csv\n.csv\nreport\nreport.json\n/home/data/archive/old.csv",
    "hint": "Set path_text = \"/home/data/report.csv\" and path = PurePosixPath(path_text). Use path.name, path.suffix, path.stem and path.with_suffix(\".json\").name. Join with path.parent / \"archive\" / \"old.csv\".",
    "require": {
      "re": /path_text\s*=\s*["'][\s\S]*PurePosixPath\s*\([\s\S]*\.name[\s\S]*\.suffix[\s\S]*\.stem[\s\S]*with_suffix\s*\(\s*["']\.json["']\s*\)[\s\S]*parent\s*\/[\s\S]*\/\s*["']old\.csv["']/,
      "message": "Inspect a pure path with pathlib, change its suffix and join folders with the slash operator."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "saving a small model",
    "ref": {
      "title": "save a model",
      "text": "A small model can be stored as JSON: a name, a list of weights and a bias. Lists of numbers and text turn into JSON cleanly, so the model fits in one compact text value.",
      "code": "model = {\"name\": \"linear\", \"weights\": [0.5, 1.5], \"bias\": 0.1}\nbuf = io.StringIO()\njson.dump(model, buf, sort_keys=True)",
      "line": "A small model can be stored as JSON: a name, a list of weights and a bias"
    },
    "lesson": {
      "lead": "A small model can be stored as JSON: a name, a list of weights and a bias. Lists of numbers and text turn into JSON cleanly, so the model fits in one compact text value.",
      "steps": [
        "Make a model dict with a name, weights and bias.",
        "Dump it into StringIO with sort_keys=True.",
        "Print the JSON text, UTF-8 byte count, a weights frame and the mean weight."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmodel = {\"name\": \"linear\", \"weights\": [0.5, 1.5], \"bias\": 0.1}\nbuf = io.StringIO()\njson.dump(model, buf, sort_keys=True)\ntext = buf.getvalue()\nprint(\"json:\", text)\nprint(\"bytes:\", len(text.encode(\"utf-8\")))\nprint(\"has weights:\", \"weights\" in text)\nprint(pd.DataFrame({\"weight\": model[\"weights\"]}).to_string(index=False))\nprint(\"numpy mean:\", round(float(np.array(model[\"weights\"]).mean()), 2))\nprint(\"bias:\", model[\"bias\"])\nplt.close(\"all\")",
      "tip": "The weights stay a JSON array of numbers. The byte count is the size of the UTF-8 text that a real file would hold.",
      "output": "json: {\"bias\": 0.1, \"name\": \"linear\", \"weights\": [0.5, 1.5]}\nbytes: 54\nhas weights: True\n weight\n    0.5\n    1.5\nnumpy mean: 1.0\nbias: 0.1"
    },
    "task": "Make {{v:model}} a dict with {{s:\"name\"}} {{s:\"liner\"}}, {{s:\"weights\"}} at a list of {{n:2.0}} and {{n:1.0}}, and {{s:\"bias\"}} at {{n:0.5}}. Write it into a {{fn:io.StringIO}} stream with {{fn:json.dump}} using sorted keys. Read the text back with {{fn:json.loads}}. Print the name, the weights list, the bias and the sum of the weights.\nThe output is:\n{{out:liner\n[2.0, 1.0]\n0.5\n3.0}}",
    "expected": "liner\n[2.0, 1.0]\n0.5\n3.0",
    "hint": "json.dump(model, stream, sort_keys=True), then text = stream.getvalue(). Parse with back = json.loads(text) and print the fields and sum(back[\"weights\"]).",
    "require": {
      "re": /json\.dump\s*\(\s*model\s*,\s*stream\s*,\s*sort_keys\s*=\s*True\s*\)[\s\S]*getvalue\s*\(\s*\)[\s\S]*json\.loads\s*\([\s\S]*sum\s*\(\s*back\[["']weights["']\]\s*\)/,
      "message": "Save a small model dict as JSON in StringIO, load the text back and print its fields and weight sum."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "reading it back checking",
    "ref": {
      "title": "read and check",
      "text": "After a save, read the JSON back and compare it with the original model. allclose.",
      "code": "model = {\"name\": \"linear\", \"weights\": [0.5, 1.5], \"bias\": 0.1}\nbuf = io.StringIO()\njson.dump(model, buf, sort_keys=True)",
      "line": "After a save, read the JSON back and compare it with the original model"
    },
    "lesson": {
      "lead": "After a save, read the JSON back and compare it with the original model. Check the whole dict, the weights list and a numeric close test with np.allclose. That catches a broken save before the model is used.",
      "steps": [
        "Make a small model and dump it into StringIO.",
        "Seek to the start and load it back with json.load.",
        "Compare the dict, weights and numbers, then print the checks and a frame."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmodel = {\"name\": \"linear\", \"weights\": [0.5, 1.5], \"bias\": 0.1}\nbuf = io.StringIO()\njson.dump(model, buf, sort_keys=True)\nbuf.seek(0)\nback = json.load(buf)\nprint(\"same dict:\", back == model)\nprint(\"same weights:\", back[\"weights\"] == model[\"weights\"])\nprint(\"close:\", bool(np.allclose(back[\"weights\"], model[\"weights\"])))\nprint(\"bias:\", back[\"bias\"])\nprint(\"keys:\", sorted(back.keys()))\nprint(\"frame:\", pd.DataFrame({\"weight\": back[\"weights\"]}).shape)\nprint(\"numpy sum:\", round(float(np.array(back[\"weights\"]).sum()), 2))\nplt.close(\"all\")",
      "tip": "The loaded dict equals the original, and np.allclose confirms the numbers match within a tiny tolerance. The keys come back sorted because the dump used sort_keys=True.",
      "output": "same dict: True\nsame weights: True\nclose: True\nbias: 0.1\nkeys: ['bias', 'name', 'weights']\nframe: (2, 1)\nnumpy sum: 2.0"
    },
    "task": "Set {{v:weight_a}} to {{n:1.5}}, {{v:weight_b}} to {{n:2.5}}, {{v:bias_value}} to {{n:0.2}} and {{v:bias_step}} to {{n:0.0}}. Make {{v:model}} a dict with {{s:\"weights\"}} at a list of {{v:weight_a}} and {{v:weight_b}}, and {{s:\"bias\"}} at {{v:bias_value}}. Write it into a {{fn:io.StringIO}} stream with {{fn:json.dump}}, seek back to the start and load it with {{fn:json.load}} into {{v:loaded}}. Print whether {{v:loaded}} equals {{v:model}}, print whether the weights lists are equal, and print whether the loaded bias is within a tiny tolerance of the saved bias plus {{v:bias_step}} using {{fn:abs}}.\nThe output is:\n{{out:true\ntrue\ntrue}}",
    "expected": "true\ntrue\ntrue",
    "hint": "After json.load, compare loaded == model and loaded[\"weights\"] == model[\"weights\"]. For the number check use abs(loaded[\"bias\"] - model[\"bias\"]) < 1e-9.",
    "require": {
      "re": /json\.dump\s*\([\s\S]*\.seek\s*\(\s*0\s*\)[\s\S]*json\.load\s*\([\s\S]*loaded\s*==\s*model[\s\S]*abs\s*\(/,
      "message": "Save and load a model in StringIO, then print dict, weights and tolerance checks."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "corrupt file clear error",
    "ref": {
      "title": "broken JSON",
      "text": "A corrupt JSON text fails when it is parsed. JSONDecodeError, which gives a message, a line number and a column number.",
      "code": "text = '{\"x\": 1, \"y\": }'\ntry:\n    data = json.loads(text)",
      "line": "A corrupt JSON text fails when it is parsed"
    },
    "lesson": {
      "lead": "A corrupt JSON text fails when it is parsed. json.loads raises json.JSONDecodeError, which gives a message, a line number and a column number. Catch it and print a clear message and a safe fallback.",
      "steps": [
        "Make a broken JSON text with a missing value after the colon.",
        "Parse it inside try and catch json.JSONDecodeError.",
        "Print the message, line, column, clear message and a safe fallback."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = '{\"x\": 1, \"y\": }'\ntry:\n    raw_invoice = json.loads(text)\n    print(\"loaded:\", raw_invoice)\nexcept json.JSONDecodeError as raw_register:\n    print(\"json error:\", raw_register.msg)\n    print(\"line:\", raw_register.lineno, \"col:\", raw_register.colno)\n    print(\"clear message:\", \"could not read the JSON file\")\nfallback = {\"x\": 0, \"y\": 0}\nprint(\"fallback:\", fallback)\nprint(\"common keys:\", sorted({\"x\": 1, \"y\": 2}.keys()))\nprint(\"frame:\", pd.DataFrame([fallback]).shape)\nprint(\"numpy:\", int(np.array([0, 0]).sum()))\nplt.close(\"all\")",
      "tip": "The parser stops at the missing value and reports the exact place. On a corrupt real file the same except block prints a plain message instead of crashing the program.",
      "output": "json error: Expecting value\nline: 1 col: 15\nclear message: could not read the JSON file\nfallback: {'x': 0, 'y': 0}\ncommon keys: ['x', 'y']\nframe: (1, 2)\nnumpy: 0"
    },
    "task": "Set {{v:broken}} to the broken JSON text {{s:'{\"x\": 1, \"y\": }'}}. Try to parse it with {{fn:json.loads}}, catch {{v:json.JSONDecodeError}} and print the line number, then the column number, then the plain message {{s:\"could not read json\"}}. Build a fallback dict with {{s:\"x\"}} at {{n:0}} and {{s:\"y\"}} at {{n:0}}, and print its x value.\nThe output is:\n{{out:1\n15\ncould not read json\n0}}",
    "expected": "1\n15\ncould not read json\n0",
    "hint": "In the except block print err.lineno and err.colno. The missing value after the colon is on line 1, column 15. Then print fallback[\"x\"].",
    "require": {
      "re": /try\s*:[\s\S]*json\.loads\s*\(\s*broken\s*\)[\s\S]*except\s+json\.JSONDecodeError[\s\S]*\.lineno[\s\S]*\.colno[\s\S]*fallback\s*=\s*\{[\s\S]*print\s*\(\s*fallback\[["']x["']\]\s*\)/,
      "message": "Catch json.JSONDecodeError for broken text, print its line and column, a clear message and a fallback value."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "model and errors",
    "intro": "Round-trip your own small model through JSON and catch a broken JSON error.",
    "task": "Pick your own small model dict with a name, a weights list of at least two numbers, and a bias. Write it to an {{fn:io.StringIO}} stream with {{fn:json.dump}} using sorted keys, seek back and load it with {{fn:json.load}} into {{v:loaded}}. Print whether {{v:loaded}} equals your model, then one weight and the bias. Pick your own broken JSON text that is missing a closing brace or quote. Try to parse it with {{fn:json.loads}}, catch {{v:json.JSONDecodeError}} and print the error type name. Use a fallback dict with your own name, an empty weights list and {{n:0.0}} bias, then print its name and bias.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*\.seek\s*\(\s*0\s*\))(?=[\s\S]*json\.load\s*\()(?=[\s\S]*except\s+json\.JSONDecodeError)(?=[\s\S]*type\s*\(\s*\w+\s*\)\.__name__)(?=[\s\S]*print\s*\()/,
      "message": "Save and load your model with json.dump and json.load, catch json.JSONDecodeError and print its type name, then print your fallback."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "file too big at once",
    "ref": {
      "title": "large files",
      "text": "Loading a whole big file at once puts every record in memory. Here a StringIO stream holds 120 small JSON lines to stand in for a larger file.",
      "code": "lines = []\nfor i in range(120):\n    lines.append(json.dumps({\"i\": i, \"x\": float(i % 10)}))",
      "line": "Loading a whole big file at once puts every record in memory"
    },
    "lesson": {
      "lead": "Loading a whole big file at once puts every record in memory. Here a StringIO stream holds 120 small JSON lines to stand in for a larger file. A real file that is too big should be read in parts, not with one read().",
      "steps": [
        "Make 120 fixed JSON records and join them with newlines in StringIO.",
        "Read the whole stream, parse every line and count the records.",
        "Print the size, first and last record, sum and frame shape."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlines = []\nfor i in range(120):\n    lines.append(json.dumps({\"i\": i, \"x\": float(i % 10)}))\ntext = \"\\n\".join(lines) + \"\\n\"\nwhole = io.StringIO(text)\nall_text = whole.read()\nraw_bulletin = [json.loads(line) for line in all_text.splitlines()]\nprint(\"lines:\", len(raw_bulletin))\nprint(\"chars:\", len(all_text))\nprint(\"first i:\", raw_bulletin[0][\"i\"], \"last i:\", raw_bulletin[-1][\"i\"])\nprint(\"whole loaded:\", len(raw_bulletin) == 120)\nprint(\"x sum:\", round(float(np.array([raw_memo[\"x\"] for raw_memo in raw_bulletin]).sum()), 2))\nprint(\"frame shape:\", pd.DataFrame(raw_bulletin).shape)\nprint(\"large:\", len(all_text) > 1000)\nplt.close(\"all\")",
      "tip": "The whole read works for this small stand-in, but all text and all records sit in memory together. A real large file can be streamed one line at a time instead.",
      "output": "lines: 120\nchars: 2410\nfirst i: 0 last i: 119\nwhole loaded: True\nx sum: 540.0\nframe shape: (120, 2)\nlarge: True"
    },
    "task": "Import {{v:json}} and {{v:io}}. Set {{v:count}} to {{n:50}} and {{v:factor}} to {{n:2}}. Build {{v:count}} dicts: dict number {{v:i}}, from {{n:1}} up to and including {{v:count}}, has {{s:\"i\"}} set to {{v:i}} and {{s:\"v\"}} set to {{v:i}} times {{v:factor}}. Join their JSON text with newlines into a {{fn:io.StringIO}} stream. Read the whole stream at once with {{fn:read}} into {{v:whole}} and parse every line with {{fn:json.loads}} into {{v:parsed}}. Print the number of records, the first and last i values separated by a space, and the sum of the v values.\\nThe output is:\\n{{out:50\\n1 50\\n2550}}",
    "expected": "50\n1 50\n2550",
    "hint": "Set count = 50 and factor = 2. Build the records with range(1, count + 1). stream.read() gives the whole text; split lines and parse each. Sum i * factor over all records.",
    "require": {
      "re": /count\s*=\s*50[\s\S]*factor\s*=\s*2[\s\S]*range\s*\(\s*1\s*,\s*count\s*\+\s*1\s*\)[\s\S]*StringIO[\s\S]*\.read\s*\(\s*\)[\s\S]*json\.loads\s*\([\s\S]*sum\s*\(/,
      "message": "Build fifty JSON lines, read the whole stream at once, parse every line and print the count, ends and v sum."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "chunked reading",
    "ref": {
      "title": "chunked reading",
      "text": "A large stream can be read in batches. Read one line at a time, collect up to a fixed batch size, then handle the batch and clear it.",
      "code": "lines = []\nfor i in range(25):\n    lines.append(json.dumps({\"i\": i, \"x\": float(i % 5)}))",
      "line": "A large stream can be read in batches"
    },
    "lesson": {
      "lead": "A large stream can be read in batches. Read one line at a time, collect up to a fixed batch size, then handle the batch and clear it. Memory stays small because only one batch is held at once.",
      "steps": [
        "Make 25 fixed JSON lines in StringIO.",
        "Read with readline and collect batches of 10 records.",
        "Print the batch sizes, total rows, last batch size, frame and NumPy sum."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlines = []\nfor i in range(25):\n    lines.append(json.dumps({\"i\": i, \"x\": float(i % 5)}))\nbuf = io.StringIO(\"\\n\".join(lines) + \"\\n\")\nchunks = []\nbatch = []\nwhile True:\n    line = buf.readline()\n    if not line:\n        break\n    batch.append(json.loads(line))\n    if len(batch) == 10:\n        chunks.append(len(batch))\n        batch = []\nif batch:\n    chunks.append(len(batch))\nprint(\"chunks:\", chunks)\nprint(\"chunk count:\", len(chunks), \"max batch:\", max(chunks))\nprint(\"rows:\", sum(chunks), \"last batch:\", chunks[-1])\nprint(\"numpy:\", int(np.array(chunks).sum()))\nprint(pd.DataFrame({\"chunk\": chunks}).to_string(index=False))\nprint(\"x sum:\", sum(i % 5 for i in range(25)))\nplt.close(\"all\")",
      "tip": "The full batches are 10, 10 and the last batch is 5. The total is 25 records, and no batch ever holds more than 10 records at a time.",
      "output": "chunks: [10, 10, 5]\nchunk count: 3 max batch: 10\nrows: 25 last batch: 5\nnumpy: 25\n chunk\n    10\n    10\n     5\nx sum: 50"
    },
    "task": "Import {{v:json}} and {{v:io}}. Set {{v:count}} to {{n:35}} and {{v:size}} to {{n:10}}. Build {{v:count}} JSON lines: dict number {{v:i}}, from {{n:1}} up to and including {{v:count}}, holds {{s:\"i\"}} set to {{v:i}}. Put them in a {{fn:io.StringIO}} stream. Read with {{fn:readline}} and collect records into batches of {{v:size}}, then record each batch size and clear the batch. Print the list of batch sizes, the total number of rows, the size of the last batch, and the sum of every i value.\\nThe output is:\\n{{out:[10, 10, 10, 5]\\n35\\n5\\n630}}",
    "expected": "[10, 10, 10, 5]\n35\n5\n630",
    "hint": "Set count = 35 and size = 10. Loop with line = stream.readline() until it is empty. Append parsed records to a batch; when len(batch) == size add the size, keep the last size and reset the batch. Handle the leftover batch after the loop.",
    "require": {
      "re": /count\s*=\s*35[\s\S]*size\s*=\s*10[\s\S]*\.readline\s*\(\s*\)[\s\S]*len\s*\(\s*batch\s*\)\s*==\s*size[\s\S]*batch\s*=\s*\[\s*\][\s\S]*if\s+batch[\s\S]*print\s*\(/,
      "message": "Read 35 JSON lines with readline, collect batches of 10, and print batch sizes, total, last size and i sum."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "pretty JSON with indent",
    "ref": {
      "title": "pretty JSON",
      "text": "dumps can add spaces and newlines with indent. Pretty JSON is easier for a person to read and edit.",
      "code": "data = {\"model\": {\"name\": \"linear\", \"scale\": True}, \"rows\": [1, 2, 3]}\npretty = json.dumps(data, indent=2, sort_keys=True)\ncompact = json.dumps(data, sort_keys=True)",
      "line": "Dumps can add spaces and newlines with indent"
    },
    "lesson": {
      "lead": "json.dumps can add spaces and newlines with indent. Pretty JSON is easier for a person to read and edit. Compact JSON uses fewer characters, which is better for transport or storage.",
      "steps": [
        "Make a nested dict with a model and a list of rows.",
        "Dump it once with indent=2 and sort_keys=True, and once compact.",
        "Compare line counts and length, parse it back and print checks."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = {\"model\": {\"name\": \"linear\", \"scale\": True}, \"rows\": [1, 2, 3]}\npretty = json.dumps(data, indent=2, sort_keys=True)\ncompact = json.dumps(data, sort_keys=True)\nprint(\"pretty lines:\", len(pretty.splitlines()))\nprint(\"compact lines:\", len(compact.splitlines()))\nprint(\"pretty longer:\", len(pretty) > len(compact))\nback = json.loads(pretty)\nprint(\"same:\", back == data)\nprint(\"nested:\", back[\"model\"][\"name\"])\nprint(\"frame:\", pd.DataFrame(back[\"rows\"], columns=[\"row\"]).shape)\nprint(\"numpy:\", int(np.array(back[\"rows\"]).sum()))\nplt.close(\"all\")",
      "tip": "Indent adds newlines and spaces, so pretty JSON has more lines and more characters. Both forms parse to the same Python data.",
      "output": "pretty lines: 11\ncompact lines: 1\npretty longer: True\nsame: True\nnested: linear\nframe: (3, 1)\nnumpy: 6"
    },
    "task": "Build {{v:carton}} as a dict with {{s:\"model\"}} {{s:\"tree\"}} and {{s:\"rows\"}} at a list of three dicts: each has {{s:\"x\"}} set to {{n:1}}, {{n:2}} and {{n:3}} in order. Set {{v:line_extra}} to {{n:0}} and {{v:char_extra}} to {{n:0}}. Dump it with {{fn:json.dumps}} using {{v:indent}} set to {{n:2}} and {{v:sort_keys}} set to True into {{v:pretty}}, and dump it again with sorted keys only into {{v:compact}}. Print whether {{v:pretty}} has more lines than {{v:compact}} plus {{v:line_extra}}, whether {{v:pretty}} is longer than {{v:compact}} plus {{v:char_extra}}, whether parsing {{v:pretty}} gives back {{v:carton}}, and how many lines {{v:compact}} has.\nThe output is:\n{{out:true\ntrue\ntrue\n1}}",
    "expected": "true\ntrue\ntrue\n1",
    "hint": "Compare len(pretty.splitlines()) > len(compact.splitlines()), len(pretty) > len(compact), json.loads(pretty) == carton and len(compact.splitlines()).",
    "require": {
      "re": /json\.dumps\s*\(\s*carton\s*,\s*indent\s*=\s*indent\s*,\s*sort_keys\s*=\s*True\s*\)[\s\S]*splitlines\s*\(\s*\)[\s\S]*json\.loads\s*\(\s*pretty\s*\)[\s\S]*len\s*\(\s*compact\.splitlines\s*\(\s*\)\s*\)/,
      "message": "Compare indented and compact JSON text and print the line, length, parse and compact line checks."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "the same file shape",
    "ref": {
      "title": "the same file shape",
      "text": "StringIO and a real text file share the same core methods: read, readline, write, seek and tell.",
      "code": "def first_line(stream):\n    return stream.readline().rstrip(\"\\n\")\ndef count_lines(stream):",
      "line": "StringIO and a real text file share the same core methods: read, readline, write, seek and tell"
    },
    "lesson": {
      "lead": "StringIO and a real text file share the same core methods: read, readline, write, seek and tell. A helper that uses only these methods works with either one, so code tested on StringIO can move to a real file with no change in shape.",
      "steps": [
        "Write two small helpers: first_line(stream) and count_lines(stream).",
        "Run them on a StringIO with three lines.",
        "Print the first line, tell position, rewind, count and method checks."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef first_line(stream):\n    return stream.readline().rstrip(\"\\n\")\ndef count_lines(stream):\n    count = 0\n    for line in stream:\n        if line.strip():\n            count += 1\n    return count\nlines = [\"row1\", \"row2\", \"row3\"]\nbuf = io.StringIO(\"\\n\".join(lines) + \"\\n\")\nprint(\"first:\", first_line(buf))\nprint(\"tell:\", buf.tell())\nbuf.seek(0)\nprint(\"count:\", count_lines(buf))\nbuf.seek(0)\nprint(\"rewind read:\", buf.read().splitlines())\nprint(\"methods:\", hasattr(buf, \"readline\"), hasattr(buf, \"read\"), hasattr(buf, \"seek\"))\nprint(\"frame:\", pd.DataFrame({\"line\": lines}).shape)\nprint(\"numpy:\", len(np.array(lines)))\nplt.close(\"all\")",
      "tip": "first_line reads one line and tell reports the new position. seek(0) rewinds to the start, and the same helpers work on a real file object because it has the same methods.",
      "output": "first: row1\ntell: 5\ncount: 3\nrewind read: ['row1', 'row2', 'row3']\nmethods: True True True\nframe: (3, 1)\nnumpy: 3"
    },
    "task": "Import {{v:io}}. Define {{fn:first_line}} taking {{v:stream}} and returning the first line with surrounding whitespace stripped. Define {{fn:count_lines}} taking {{v:stream}} and returning the number of lines left, reading one line at a time until {{fn:readline}} returns an empty string. Make a {{fn:io.StringIO}} stream with text {{s:\"a\\nb\\nc\\nd\\n\"}}. Print {{fn:first_line}} of the stream, seek back to the start, print {{fn:count_lines}} of the stream, then print whether the stream position is past the start.\nThe output is:\n{{out:a\n4\ntrue}}",
    "expected": "a\n4\ntrue",
    "hint": "first_line uses stream.readline().strip(). count_lines loops with line = stream.readline() and counts until line is empty. After the first call use stream.seek(0), and check stream.tell() > 0 at the end.",
    "require": {
      "re": /def\s+first_line\s*\(\s*stream\s*\)[\s\S]*readline\s*\(\s*\)\.strip\s*\(\s*\)[\s\S]*def\s+count_lines\s*\(\s*stream\s*\)[\s\S]*readline\s*\(\s*\)[\s\S]*\.seek\s*\(\s*0\s*\)[\s\S]*\.tell\s*\(\s*\)/,
      "message": "Write first_line and count_lines helpers using readline, rewind a StringIO stream and print the checks."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "check a tidy result",
    "ref": {
      "title": "check a tidy result",
      "text": "A tidy JSON result has the fields you expect and matching counts. Write small checks after loading the JSON: required keys exist, count equals the row count and every row has the same keys.",
      "code": "raw_rack = [{\"id\": \"a\", \"x\": 1.0, \"y\": 2.0}, {\"id\": \"b\", \"x\": 2.0, \"y\": 4.0}, {\"id\": \"c\", \"x\": 3.0, \"y\": 6.0}]\nbuf = io.StringIO()\njson.dump({\"rows\": raw_rack, \"count\": len(raw_rack), \"version\": 1}, buf, sort_keys=True)",
      "line": "A tidy JSON result has the fields you expect and matching counts"
    },
    "lesson": {
      "lead": "A tidy JSON result has the fields you expect and matching counts. Write small checks after loading the JSON: required keys exist, count equals the row count and every row has the same keys.",
      "steps": [
        "Make a list of three records with id, x and y.",
        "Dump a result dict with rows, count and version into StringIO and load it back.",
        "Check the keys, count, row shapes and print a tidy flag and checks."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_cabinet = [{\"id\": \"a\", \"x\": 1.0, \"y\": 2.0}, {\"id\": \"b\", \"x\": 2.0, \"y\": 4.0}, {\"id\": \"c\", \"x\": 3.0, \"y\": 6.0}]\nbuf = io.StringIO()\njson.dump({\"rows\": raw_cabinet, \"count\": len(raw_cabinet), \"version\": 1}, buf, sort_keys=True)\nbuf.seek(0)\nresult = json.load(buf)\nrequired = [\"count\", \"rows\", \"version\"]\nprint(\"has keys:\", all(raw_drawer in result for raw_drawer in required))\nprint(\"count matches:\", result[\"count\"] == len(result[\"rows\"]))\nprint(\"row keys:\", sorted(result[\"rows\"][0].keys()))\nprint(\"all rows valid:\", all(set(raw_shelf.keys()) == {\"id\", \"x\", \"y\"} for raw_shelf in result[\"rows\"]))\nprint(\"frame shape:\", pd.DataFrame(result[\"rows\"]).shape)\nprint(\"numpy x mean:\", round(float(np.array([raw_shelf[\"x\"] for raw_shelf in result[\"rows\"]]).mean()), 2))\nprint(\"tidy:\", result[\"count\"] == len(result[\"rows\"]) and all(\"id\" in raw_shelf for raw_shelf in result[\"rows\"]))\nplt.close(\"all\")",
      "tip": "The required keys exist, the count matches the rows and every row has id, x and y. These checks make a tidy result easy to trust.",
      "output": "has keys: True\ncount matches: True\nrow keys: ['id', 'x', 'y']\nall rows valid: True\nframe shape: (3, 3)\nnumpy x mean: 2.0\ntidy: True"
    },
    "task": "Make {{v:records}} a list of three dicts, each with {{s:\"id\"}} and {{s:\"x\"}}: {{s:\"a\"}} with {{n:1}}, {{s:\"b\"}} with {{n:2}} and {{s:\"c\"}} with {{n:3}}. Build {{v:crate}} as a dict with {{s:\"version\"}} {{n:2}}, {{s:\"count\"}} equal to the number of records and {{s:\"rows\"}} equal to {{v:records}}. Dump it with {{fn:json.dumps}} using sorted keys and parse it back with {{fn:json.loads}} into {{v:back}}. Print whether the key set of {{v:back}} equals the expected three keys, whether its count matches its row count, whether every row has exactly the keys id and x, then print the sum of all x values.\nThe output is:\n{{out:true\ntrue\ntrue\n6}}",
    "expected": "true\ntrue\ntrue\n6",
    "hint": "Use set(back.keys()) == {\"version\", \"count\", \"rows\"}, back[\"count\"] == len(back[\"rows\"]) and all(set(row.keys()) == {\"id\", \"x\"} for row in back[\"rows\"]). Sum row[\"x\"].",
    "require": {
      "re": /json\.dumps\s*\([\s\S]*sort_keys\s*=\s*True[\s\S]*json\.loads\s*\([\s\S]*set\s*\(\s*back\.keys\s*\(\s*\)\s*\)[\s\S]*back\[["']count["']\]\s*==\s*len\s*\(\s*back\[["']rows["']\]\s*\)[\s\S]*all\s*\(/,
      "message": "Round-trip a tidy JSON crate and print the required-key, count, row-shape and x-sum checks."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "files and JSON",
    "intro": "Clean your own small CSV with a quoted comma and missing mark, then save a tidy JSON result.",
    "task": "Pick your own CSV text with header {{s:\"user,note,mark\"}} and two rows, where one note has a comma inside quotes and one mark is empty. Read records with {{fn:csv.DictReader}} on a {{fn:io.StringIO}} stream. Clean them into dicts with keys {{s:\"name\"}}, {{s:\"note\"}} and {{s:\"score\"}}: copy the user as name and the note as note, and turn the mark into a float, using {{n:0.0}} when it is empty. Build a result dict with {{s:\"version\"}} {{n:1}}, {{s:\"count\"}} equal to the number of cleaned rows and {{s:\"rows\"}} equal to the cleaned rows. Write it to a {{fn:io.StringIO}} stream with {{fn:json.dump}} using sorted keys, seek back and load it with {{fn:json.load}} into {{v:back}}. Print whether the count matches the row count, the first note, the first score, then the sum of all scores as a float.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\s*\(\s*io\.StringIO)(?=[\s\S]*float\s*\()(?=[\s\S]*or\s+0\.0)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*\.seek\s*\(\s*0\s*\))(?=[\s\S]*json\.load\s*\([^)]*\))(?=[\s\S]*sum\s*\()/,
      "message": "Read CSV with DictReader, turn marks into floats with or 0.0, round-trip a tidy JSON result with json.dump and json.load, then print the checks."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end JSON build",
    "ref": {
      "title": "JSON pipeline",
      "text": "The end piece loads records from JSON text, drops bad rows, cleans the tag field, builds features, scores them and writes a tidy JSON result in memory. dump calls.",
      "code": "raw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]",
      "line": "The end piece loads records from JSON text, drops bad rows, cleans the tag field, builds…"
    },
    "lesson": {
      "lead": "The end piece loads records from JSON text, drops bad rows, cleans the tag field, builds features, scores them and writes a tidy JSON result in memory. No disk is touched, and a real file works with the same json.load and json.dump calls.",
      "steps": [
        "Write load_records and clean_records to parse six raw records and keep four good rows.",
        "Add make_features, score_rows and write_result using StringIO and json.dump.",
        "Print one line per step, the tidy checks, draw five panels, save and close."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]\ndef clean_records(rows):\n    kept = []\n    for raw_tray in rows:\n        if raw_tray[\"x\"] < 0 or raw_tray[\"y\"] is None:\n            continue\n        tag = (raw_tray.get(\"tag\") or \"unknown\").strip() or \"unknown\"\n        kept.append({\"id\": raw_tray[\"id\"], \"x\": float(raw_tray[\"x\"]), \"y\": float(raw_tray[\"y\"]), \"tag\": tag})\n    return kept\ndef make_features(rows):\n    xs = np.array([raw_tray[\"x\"] for raw_tray in rows], dtype=float)\n    ys = np.array([raw_tray[\"y\"] for raw_tray in rows], dtype=float)\n    return xs, ys\ndef score_rows(rows, xs, ys):\n    return [{\"id\": raw_tray[\"id\"], \"x\": float(raw_tray[\"x\"]), \"y\": float(raw_tray[\"y\"]), \"tag\": raw_tray[\"tag\"], \"score\": round(float(x * 0.5 + y * 0.5), 2)} for raw_tray, x, y in zip(rows, xs, ys)]\ndef write_result(rows):\n    out = io.StringIO()\n    payload = {\"count\": len(rows), \"rows\": rows, \"version\": 2}\n    json.dump(payload, out, sort_keys=True)\n    out.seek(0)\n    return out\nraw_records = load_records(raw_text)\nclean = clean_records(raw_records)\nxs, ys = make_features(clean)\nscored = score_rows(clean, xs, ys)\nout_buf = write_result(scored)\ntidy = json.load(out_buf)\nprint(\"step 1 load:\", len(raw_records))\nprint(\"step 2 clean:\", len(clean), \"dropped:\", len(raw_records) - len(clean))\nprint(\"step 3 features:\", xs.shape, \"mean x:\", round(float(xs.mean()), 2))\nprint(\"step 4 scores:\", len(scored), \"mean score:\", round(float(np.array([raw_tray[\"score\"] for raw_tray in scored]).mean()), 2))\nprint(\"step 5 json:\", tidy[\"count\"], \"bytes:\", len(out_buf.getvalue().encode(\"utf-8\")))\nprint(\"tidy keys:\", sorted(tidy.keys()))\nprint(\"tidy tags:\", [raw_tray[\"tag\"] for raw_tray in tidy[\"rows\"]])\nprint(\"round trip:\", tidy[\"rows\"] == scored)\nprint(\"numpy y sum:\", round(float(ys.sum()), 2))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nraw_tub = [(\"Step 1 Load\", np.array([raw_tray[\"x\"] for raw_tray in raw_records])), (\"Step 2 Clean\", ys), (\"Step 3 Features\", xs), (\"Step 4 Scores\", np.array([raw_tray[\"score\"] for raw_tray in scored])), (\"Step 5 JSON\", np.array([raw_tray[\"score\"] for raw_tray in tidy[\"rows\"]]))]\nfor ax, (title, raw_album) in zip(axes, raw_tub):\n    ax.bar(np.arange(len(raw_album)), raw_album)\n    ax.set_title(title)\n    ax.set_xticks([])\nfig_buf = io.BytesIO()\nfig.savefig(fig_buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(fig_buf.getvalue()) > 0)\nprint(\"five steps done: True\")",
      "tip": "Load gives six records. Clean drops the null y and the negative x, then fixes the empty tag. Features, scores and the tidy JSON result all come from those four kept rows.",
      "output": "step 1 load: 6\nstep 2 clean: 4 dropped: 2\nstep 3 features: (4,) mean x: 3.25\nstep 4 scores: 4 mean score: 3.88\nstep 5 json: 4 bytes: 282\ntidy keys: ['count', 'rows', 'version']\ntidy tags: ['A', 'unknown', 'A', 'A']\nround trip: True\nnumpy y sum: 18.0\nsaved: True\nfive steps done: True"
    },
    "task": "Import {{v:io}} and {{v:json}}. Set {{v:chest}} to the JSON text {{s:'[{\"x\": 2, \"tag\": \"a\"}, {\"x\": -1, \"tag\": \"b\"}, {\"x\": 3, \"tag\": \"a\"}, {\"x\": 4}]'}}. Write four functions: {{fn:load_records}} taking JSON text and returning the parsed list, {{fn:clean_records}} keeping only rows with {{v:trunk}} at least {{n:0}} and replacing a missing tag with {{s:\"unknown\"}} while dropping rows with an empty tag, {{fn:make_features}} returning {{v:trunk}} times {{n:2}} for each row as a list, {{fn:score_rows}} returning the sum of a feature list, and {{fn:write_result}} writing a dict with keys {{s:\"count\"}}, {{s:\"rows\"}} and {{s:\"score\"}} into a {{fn:io.StringIO}} stream with {{fn:json.dump}} using sorted keys and returning the text. Run the steps on {{v:chest}}, parse the written text back and check that its keys are the three expected keys and that its count matches its rows. Print {{s:\"rows:\"}} with the kept count, {{s:\"features:\"}} with the feature list, {{s:\"score:\"}} with the score and {{s:\"tidy:\"}} with the tidy check.\nThe output is:\n{{out:rows: 3\nfeatures: [4, 6, 8]\nscore: 18\ntidy: true}}",
    "expected": "rows: 3\nfeatures: [4, 6, 8]\nscore: 18\ntidy: true",
    "hint": "clean_records keeps trunk >= 0, uses row.get(\"tag\", \"unknown\") and drops empty tags. make_features doubles trunk. write_result dumps {\"count\": len(rows), \"rows\": rows, \"score\": score} with json.dump and sort_keys=True.",
    "require": {
      "re": /def\s+load_records\s*\([\s\S]*json\.loads[\s\S]*def\s+clean_records\s*\([\s\S]*\.get\s*\(\s*["']tag["'][\s\S]*def\s+make_features\s*\([\s\S]*def\s+score_rows\s*\([\s\S]*def\s+write_result\s*\([\s\S]*StringIO[\s\S]*json\.dump[\s\S]*print\s*\(\s*["']tidy:["']/,
      "message": "Write load, clean, features, score and write functions, run the JSON pipeline and print the four report lines."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end JSON figure",
    "ref": {
      "title": "pipeline figure",
      "text": "One figure shows the five steps side by side: raw x values, clean y values, feature x values, scores and the scores read back from JSON.",
      "code": "raw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]",
      "line": "One figure shows the five steps side by side: raw x values, clean y values, feature x values,…"
    },
    "lesson": {
      "lead": "One figure shows the five steps side by side: raw x values, clean y values, feature x values, scores and the scores read back from JSON. The last panel proves the saved result matches the scored rows.",
      "steps": [
        "Run the five-step JSON pipeline on the six raw records.",
        "Draw one bar panel per step with fixed titles and no x ticks.",
        "Save the figure to memory, close it and print the step lines, checks and panel count."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]\ndef clean_records(rows):\n    kept = []\n    for next_ledger in rows:\n        if next_ledger[\"x\"] < 0 or next_ledger[\"y\"] is None:\n            continue\n        tag = (next_ledger.get(\"tag\") or \"unknown\").strip() or \"unknown\"\n        kept.append({\"id\": next_ledger[\"id\"], \"x\": float(next_ledger[\"x\"]), \"y\": float(next_ledger[\"y\"]), \"tag\": tag})\n    return kept\ndef make_features(rows):\n    xs = np.array([next_ledger[\"x\"] for next_ledger in rows], dtype=float)\n    ys = np.array([next_ledger[\"y\"] for next_ledger in rows], dtype=float)\n    return xs, ys\ndef score_rows(rows, xs, ys):\n    return [{\"id\": next_ledger[\"id\"], \"x\": float(next_ledger[\"x\"]), \"y\": float(next_ledger[\"y\"]), \"tag\": next_ledger[\"tag\"], \"score\": round(float(x * 0.5 + y * 0.5), 2)} for next_ledger, x, y in zip(rows, xs, ys)]\ndef write_result(rows):\n    out = io.StringIO()\n    payload = {\"count\": len(rows), \"rows\": rows, \"version\": 2}\n    json.dump(payload, out, sort_keys=True)\n    out.seek(0)\n    return out\nraw_records = load_records(raw_text)\nclean = clean_records(raw_records)\nxs, ys = make_features(clean)\nscored = score_rows(clean, xs, ys)\nout_buf = write_result(scored)\ntidy = json.load(out_buf)\nprint(\"step 1 load:\", len(raw_records))\nprint(\"step 2 clean:\", len(clean), \"dropped:\", len(raw_records) - len(clean))\nprint(\"step 3 features:\", xs.shape, \"mean x:\", round(float(xs.mean()), 2))\nprint(\"step 4 scores:\", len(scored), \"mean score:\", round(float(np.array([next_ledger[\"score\"] for next_ledger in scored]).mean()), 2))\nprint(\"step 5 json:\", tidy[\"count\"], \"bytes:\", len(out_buf.getvalue().encode(\"utf-8\")))\nprint(\"tidy keys:\", sorted(tidy.keys()))\nprint(\"tidy tags:\", [next_ledger[\"tag\"] for next_ledger in tidy[\"rows\"]])\nprint(\"round trip:\", tidy[\"rows\"] == scored)\nprint(\"numpy y sum:\", round(float(ys.sum()), 2))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nnext_folio = [(\"Step 1 Load\", np.array([next_ledger[\"x\"] for next_ledger in raw_records])), (\"Step 2 Clean\", ys), (\"Step 3 Features\", xs), (\"Step 4 Scores\", np.array([next_ledger[\"score\"] for next_ledger in scored])), (\"Step 5 JSON\", np.array([next_ledger[\"score\"] for next_ledger in tidy[\"rows\"]]))]\nfor ax, (title, values) in zip(axes, next_folio):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nfig_buf = io.BytesIO()\nfig.savefig(fig_buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(fig_buf.getvalue()) > 0)\nprint(\"panels: 5\")",
      "tip": "The first panel has six raw x values. The next three have four kept values, and the last panel reads the scores back from the tidy JSON text.",
      "output": "step 1 load: 6\nstep 2 clean: 4 dropped: 2\nstep 3 features: (4,) mean x: 3.25\nstep 4 scores: 4 mean score: 3.88\nstep 5 json: 4 bytes: 282\ntidy keys: ['count', 'rows', 'version']\ntidy tags: ['A', 'unknown', 'A', 'A']\nround trip: True\nnumpy y sum: 18.0\nsaved: True\npanels: 5"
    },
    "task": "Import {{v:io}}, {{v:json}} and {{v:matplotlib.pyplot}} as {{v:plt}}. Set {{v:raw_json}} to {{s:'[{\"x\": 1, \"y\": 2}, {\"x\": 3, \"y\": 2}, {\"x\": 2, \"y\": 4}]'}}, {{v:title_one}} to {{s:\"x values\"}} and {{v:title_two}} to {{s:\"y values\"}}. Parse the JSON text {{v:raw_json}} into {{v:locker}}. Pull the x values and y values into lists. Draw one figure with two bar panels side by side, the first titled {{v:title_one}} for the x list and the second titled {{v:title_two}} for the y list. Save the figure to a memory buffer as PNG, remember the first title, close the figure, then print the first title, the second title, the number of panels and whether the buffer has bytes.\nThe output is:\n{{out:x values\ny values\n2\ntrue}}",
    "expected": "x values\ny values\n2\ntrue",
    "hint": "Use fig, axes = plt.subplots(1, 2), axes[0].bar(range(len(xs)), xs) and set_title. Save with fig.savefig(buf, format=\"png\"), read get_title before closing and check len(buf.getvalue()) > 0.",
    "require": {
      "re": /json\.loads\s*\([\s\S]*plt\.subplots\s*\(\s*1\s*,\s*2\s*\)[\s\S]*\.bar\s*\([\s\S]*\.set_title\s*\([\s\S]*savefig\s*\([\s\S]*len\s*\(\s*buf\.getvalue\s*\(\s*\)\s*\)/,
      "message": "Load JSON locker, draw two bar panels with titles, save the figure in memory and print the titles, panel count and buffer check."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end JSON lines",
    "ref": {
      "title": "pipeline report",
      "text": "The step lines are the readable report of the pipeline. They give counts, dropped rows, feature shape, means and JSON byte size.",
      "code": "raw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]",
      "line": "The step lines are the readable report of the pipeline"
    },
    "lesson": {
      "lead": "The step lines are the readable report of the pipeline. They give counts, dropped rows, feature shape, means and JSON byte size. The tidy checks confirm keys, tags and the round trip to the saved JSON.",
      "steps": [
        "Run the five steps on the raw JSON text.",
        "Print one line per step with counts, shape, means and JSON bytes.",
        "Print the tidy checks, save and close the five-panel figure and print the line count."
      ],
      "code": "import io\nimport csv\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"version\": 1, \"records\": [{\"id\": \"r1\", \"x\": 1.0, \"y\": 2.0, \"tag\": \"A\"}, {\"id\": \"r2\", \"x\": 2.0, \"y\": None, \"tag\": \"B\"}, {\"id\": \"r3\", \"x\": 3.0, \"y\": 4.0, \"tag\": \"\"}, {\"id\": \"r4\", \"x\": 4.0, \"y\": 5.0, \"tag\": \"A\"}, {\"id\": \"r5\", \"x\": -1.0, \"y\": 6.0, \"tag\": \"B\"}, {\"id\": \"r6\", \"x\": 5.0, \"y\": 7.0, \"tag\": \"A\"}]})\ndef load_records(text):\n    return json.loads(text)[\"records\"]\ndef clean_records(rows):\n    kept = []\n    for next_docket in rows:\n        if next_docket[\"x\"] < 0 or next_docket[\"y\"] is None:\n            continue\n        tag = (next_docket.get(\"tag\") or \"unknown\").strip() or \"unknown\"\n        kept.append({\"id\": next_docket[\"id\"], \"x\": float(next_docket[\"x\"]), \"y\": float(next_docket[\"y\"]), \"tag\": tag})\n    return kept\ndef make_features(rows):\n    xs = np.array([next_docket[\"x\"] for next_docket in rows], dtype=float)\n    ys = np.array([next_docket[\"y\"] for next_docket in rows], dtype=float)\n    return xs, ys\ndef score_rows(rows, xs, ys):\n    return [{\"id\": next_docket[\"id\"], \"x\": float(next_docket[\"x\"]), \"y\": float(next_docket[\"y\"]), \"tag\": next_docket[\"tag\"], \"score\": round(float(next_binder * 0.5 + next_folder * 0.5), 2)} for next_docket, next_binder, next_folder in zip(rows, xs, ys)]\ndef write_result(rows):\n    out = io.StringIO()\n    payload = {\"count\": len(rows), \"rows\": rows, \"version\": 2}\n    json.dump(payload, out, sort_keys=True)\n    out.seek(0)\n    return out\nraw_records = load_records(raw_text)\nclean = clean_records(raw_records)\nxs, ys = make_features(clean)\nscored = score_rows(clean, xs, ys)\nout_buf = write_result(scored)\ntidy = json.load(out_buf)\nprint(\"step 1 load:\", len(raw_records))\nprint(\"step 2 clean:\", len(clean), \"dropped:\", len(raw_records) - len(clean))\nprint(\"step 3 features:\", xs.shape, \"mean x:\", round(float(xs.mean()), 2))\nprint(\"step 4 scores:\", len(scored), \"mean score:\", round(float(np.array([next_docket[\"score\"] for next_docket in scored]).mean()), 2))\nprint(\"step 5 json:\", tidy[\"count\"], \"bytes:\", len(out_buf.getvalue().encode(\"utf-8\")))\nprint(\"tidy keys:\", sorted(tidy.keys()))\nprint(\"tidy tags:\", [next_docket[\"tag\"] for next_docket in tidy[\"rows\"]])\nprint(\"round trip:\", tidy[\"rows\"] == scored)\nprint(\"numpy y sum:\", round(float(ys.sum()), 2))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nnext_voucher = [(\"Step 1 Load\", np.array([next_docket[\"x\"] for next_docket in raw_records])), (\"Step 2 Clean\", ys), (\"Step 3 Features\", xs), (\"Step 4 Scores\", np.array([next_docket[\"score\"] for next_docket in scored])), (\"Step 5 JSON\", np.array([next_docket[\"score\"] for next_docket in tidy[\"rows\"]]))]\nfor ax, (title, values) in zip(axes, next_voucher):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nfig_buf = io.BytesIO()\nfig.savefig(fig_buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(fig_buf.getvalue()) > 0)\nprint(\"step lines: 5\")",
      "tip": "The report shows six raw records, four clean rows, two dropped, a feature mean of 3.25 and a tidy JSON result with four rows. The round-trip check is True.",
      "output": "step 1 load: 6\nstep 2 clean: 4 dropped: 2\nstep 3 features: (4,) mean x: 3.25\nstep 4 scores: 4 mean score: 3.88\nstep 5 json: 4 bytes: 282\ntidy keys: ['count', 'rows', 'version']\ntidy tags: ['A', 'unknown', 'A', 'A']\nround trip: True\nnumpy y sum: 18.0\nsaved: True\nstep lines: 5"
    },
    "task": "Import {{v:json}}. Set {{v:cabinet}} to the JSON shelf {{s:'[{\"v\": 2}, {\"v\": -1}, {\"v\": 6}, {\"v\": 4}]'}}. Parse it into {{v:drawer}}. Build {{v:good}} as the list of v values that are at least {{n:0}}. Dump a dict with {{s:\"values\"}} set to {{v:good}} and {{s:\"count\"}} set to the number of good values, using {{fn:json.dumps}} with sorted keys, into {{v:shelf}}. Parse {{v:shelf}} back into {{v:back}}. Print {{s:\"kept:\"}} with the number of good values, {{s:\"mean:\"}} with their mean, {{s:\"count:\"}} with the count from {{v:back}} and {{s:\"round trip:\"}} with whether the values in {{v:back}} equal {{v:good}}.\nThe output is:\n{{out:kept: 3\nmean: 4.0\ncount: 3\nround trip: true}}",
    "expected": "kept: 3\nmean: 4.0\ncount: 3\nround trip: true",
    "hint": "good = [row[\"v\"] for row in drawer if row[\"v\"] >= 0]. Dump {\"values\": good, \"count\": len(good)} with sort_keys=True, load it back and print the four labelled lines.",
    "require": {
      "re": /json\.loads\s*\([\s\S]*for\s+\w+\s+in\s+drawer\s+if\s+[\s\S]*json\.dumps\s*\([\s\S]*sort_keys\s*=\s*True[\s\S]*json\.loads\s*\(\s*shelf\s*\)[\s\S]*print\s*\(\s*["']round trip:["']/,
      "message": "Drop negative values, round-trip a small JSON summary and print the kept count, mean, count and round-trip check."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "files and JSON exit",
    "intro": "A whole-unit task: run the JSON pipeline, check the saved result, draw three panels and print the report lines.",
    "task": "Import {{v:io}}, {{v:json}} and {{v:matplotlib.pyplot}} as {{v:plt}}. Set {{v:raw}} to the JSON text {{s:'[{\"x\": 2, \"y\": 3, \"tag\": \"a\"}, {\"x\": -1, \"y\": 9, \"tag\": \"b\"}, {\"x\": 4, \"y\": 5, \"tag\": \"  a  \"}, {\"x\": 6, \"y\": 2, \"tag\": \"\"}, {\"x\": 3, \"y\": 7, \"tag\": \"b\"}]'}}. Parse it into {{v:loaded}}, then build {{v:clean}} with only rows whose {{v:x}} is at least {{n:0}} and whose trimmed, lowercased {{v:tag}} is not empty, keeping keys {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"tag\"}}. Build {{v:features}} as {{v:x}} times {{n:2}} for each clean row, and {{v:scores}} as the matching feature plus {{v:y}} for each row. Set {{v:mean}} to the mean of {{v:scores}}. Write a dict with keys {{s:\"version\"}} {{n:1}}, {{s:\"count\"}}, {{s:\"rows\"}}, {{s:\"scores\"}} and {{s:\"mean\"}} into a {{fn:io.StringIO}} stream with {{fn:json.dump}} using sorted keys, seek back and load it into {{v:back}} with {{fn:json.load}}. Check the back dict has those five keys and its count matches its rows. Try to parse the broken text {{s:'{\"x\": }'}} with {{fn:json.loads}} and catch {{v:json.JSONDecodeError}} to remember its line number. Draw one figure with three bar panels side by side for the raw x values, the features and the scores, save it as PNG to a memory buffer, close it and count the panels. Print {{s:\"loaded:\"}} with the raw count, {{s:\"kept:\"}} with the clean count, {{s:\"features:\"}} with the feature list, {{s:\"mean:\"}} with the mean from {{v:back}}, {{s:\"tags:\"}} with the clean tags from {{v:back}}, {{s:\"tidy:\"}} with the tidy check, {{s:\"bad json line:\"}} with the caught line number, {{s:\"panels:\"}} with the panel count and {{s:\"bytes:\"}} with whether the JSON text encodes to bytes.\nThe output is:\n{{out:loaded: 5\nkept: 3\nfeatures: [4, 8, 6]\nmean: 11.0\ntags: ['a', 'a', 'b']\ntidy: true\nbad json line: 1\npanels: 3\nbytes: true}}",
    "expected": "loaded: 5\nkept: 3\nfeatures: [4, 8, 6]\nmean: 11.0\ntags: ['a', 'a', 'b']\ntidy: true\nbad json line: 1\npanels: 3\nbytes: true",
    "require": {
      "re": /json\.loads\s*\([\s\S]*\.strip\s*\(\s*\)\.lower\s*\(\s*\)[\s\S]*zip\s*\([\s\S]*json\.dump\s*\([\s\S]*\.seek\s*\(\s*0\s*\)[\s\S]*json\.load\s*\([\s\S]*except\s+json\.JSONDecodeError[\s\S]*plt\.subplots\s*\(\s*1\s*,\s*3\s*\)[\s\S]*savefig\s*\([\s\S]*print\s*\(\s*["']bytes:["']/,
      "message": "Run the full JSON pipeline from raw text to tidy saved result and figure, catch broken JSON and print the nine report lines."
    }
  }
];
