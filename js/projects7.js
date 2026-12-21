// Projects VII: six small complete programs that join vector search, image grids,
// caching, type hints, JSON tools and an end-to-end job. 24 lessons, five challenges and the exit last.

export const PROJ7_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "search texts",
    "ref": {
      "title": "search texts",
      "text": "Project one is a tiny search over five short texts. Start by storing the texts and turning each one into lowercase words.",
      "code": "docs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\nprint(\"docs:\", len(docs))",
      "line": "Project one is a tiny search over five short texts"
    },
    "lesson": {
      "lead": "Project one is a tiny search over five short texts. Start by storing the texts and turning each one into lowercase words. Search needs a clean word list, not a sentence.",
      "steps": [
        "Make a list of five short texts.",
        "Lowercase each text and split it into words.",
        "Print the text count, first words, word counts, unique words, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndocs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\nprint(\"docs:\", len(docs))\nprint(\"first words:\", tokens[0])\nprint(\"word counts:\", [len(utility) for utility in tokens])\nprint(\"unique words:\", sorted(set(tokens[0])))\nprint(pd.DataFrame({\"id\": range(len(docs)), \"text\": docs}).to_string(index=False))\nprint(\"numpy:\", len(np.array(tokens[3])))\nplt.close(\"all\")",
      "tip": "Each text becomes a list of words in lowercase. Lowercasing keeps Cat and cat as the same search word.",
      "output": "docs: 5\nfirst words: ['cat', 'sat', 'on', 'warm', 'mat']\nword counts: [5, 4, 5, 5, 3]\nunique words: ['cat', 'mat', 'on', 'sat', 'warm']\n id                     text\n  0      cat sat on warm mat\n  1  stock market fell today\n  2     warm mat by the door\n  3 cat chased a small mouse\n  4       market price today\nnumpy: 5"
    },
    "task": "Set {{v:docs}} to these four texts: {{s:\"warm soup on a cold day\"}}, {{s:\"fresh bread smells good\"}}, {{s:\"soup and bread for lunch\"}} and {{s:\"cold wind and warm tea\"}}. Set {{v:tokens}} to each text lowercased and split into words with a list comprehension. Print the doc count, the first word list, the word counts, the sorted unique words of the first text, a table with columns {{s:\"id\"}} and {{s:\"text\"}}, and the NumPy word count of the fourth token list. Required output:\n{{out:docs: 4\\nfirst words: ['warm', 'soup', 'on', 'a', 'cold', 'day']\\nword counts: [6, 4, 5, 5]\\nunique words: ['a', 'cold', 'day', 'on', 'soup', 'warm']\\nid text\\n0 warm soup on a cold day\\n1 fresh bread smells good\\n2 soup and bread for lunch\\n3 cold wind and warm tea\\nnumpy words: 5}}",
    "expected": "docs: 4\nfirst words: ['warm', 'soup', 'on', 'a', 'cold', 'day']\nword counts: [6, 4, 5, 5]\nunique words: ['a', 'cold', 'day', 'on', 'soup', 'warm']\nid text\n0 warm soup on a cold day\n1 fresh bread smells good\n2 soup and bread for lunch\n3 cold wind and warm tea\nnumpy words: 5",
    "hint": "A list comprehension makes one word list for each text. set on the first word list removes repeats, then sorted puts the words in order.",
    "require": {
      "re": /(?=[\s\S]*tokens = \[doc\.lower\(\)\.split\(\) for doc in docs\])(?=[\s\S]*sorted\(set\(tokens\[0\]\)\))(?=[\s\S]*np\.array\(tokens\[3\]\))(?=[\s\S]*to_string\(index=False\))/,
      "message": "Store the four texts, lowercase and split each one, then print counts, unique words, a table and a NumPy check."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "rare word weights",
    "ref": {
      "title": "rare word weights",
      "text": "A word that appears in many texts says little about one text. Count how many texts hold each word, then give a rare word a larger weight.",
      "code": "docs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\ndf = {}",
      "line": "A word that appears in many texts says little about one text"
    },
    "lesson": {
      "lead": "A word that appears in many texts says little about one text. Count how many texts hold each word, then give a rare word a larger weight. Weight 1 divided by the count makes a word in one text worth 1.0 and a word in two texts worth 0.5.",
      "steps": [
        "Count in how many texts each word appears.",
        "Set weight = 1 / count for every word.",
        "Print the counts and weights for cat, mouse and warm in a table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndocs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\ndf = {}\nfor words in tokens:\n    for word in set(words):\n        df[word] = df.get(word, 0) + 1\nweights = {word: round(1 / count, 2) for word, count in df.items()}\nprint(\"cat count:\", df[\"cat\"], \"weight:\", weights[\"cat\"])\nprint(\"mouse count:\", df[\"mouse\"], \"weight:\", weights[\"mouse\"])\nprint(\"warm count:\", df[\"warm\"], \"weight:\", weights[\"warm\"])\ntable = pd.DataFrame({\"word\": [\"cat\", \"mouse\", \"warm\"], \"df\": [df[\"cat\"], df[\"mouse\"], df[\"warm\"]], \"weight\": [weights[\"cat\"], weights[\"mouse\"], weights[\"warm\"]]})\nprint(table.to_string(index=False))\nprint(\"numpy:\", np.array([weights[\"cat\"], weights[\"mouse\"], weights[\"warm\"]]).tolist())\nplt.close(\"all\")",
      "tip": "set(words) counts each word once per text, even if it appears twice. cat and warm appear in two texts, so each gets 0.5; mouse appears in one text and gets 1.0.",
      "output": "cat count: 2 weight: 0.5\nmouse count: 1 weight: 1.0\nwarm count: 2 weight: 0.5\n word  df  weight\n  cat   2     0.5\nmouse   1     1.0\n warm   2     0.5\nnumpy: [0.5, 1.0, 0.5]"
    },
    "task": "Set {{v:docs}} to these four texts from the search lesson and {{v:picked}} to the words {{s:\"soup\"}}, {{s:\"bread\"}} and {{s:\"warm\"}}. Build document counts in {{v:toolkit}} by adding one for each word in {{fn:set}} of every text. Set {{v:weights}} to one divided by each count, rounded to two places. Print the count and weight for the three words in {{v:picked}}, a table with word, doc count and weight, and the NumPy list of those three weights. Required output:\n{{out:soup count: 2 weight: 0.5\\nbread count: 2 weight: 0.5\\nwarm count: 2 weight: 0.5\\nword df weight\\nsoup 2 0.5\\nbread 2 0.5\\nwarm 2 0.5\\nnumpy: [0.5, 0.5, 0.5]}}",
    "expected": "soup count: 2 weight: 0.5\nbread count: 2 weight: 0.5\nwarm count: 2 weight: 0.5\nword df weight\nsoup 2 0.5\nbread 2 0.5\nwarm 2 0.5\nnumpy: [0.5, 0.5, 0.5]",
    "hint": "set(words) counts a word once per text even if it repeats. A word in two texts gets weight 0.5; a word in one text gets 1.0.",
    "require": {
      "re": /(?=[\s\S]*for word in set\(words\))(?=[\s\S]*weights = \{word: round\(1 \/ count, 2\) for word, count in toolkit\.items\(\)\})(?=[\s\S]*for word in picked)(?=[\s\S]*np\.array)/,
      "message": "Count in how many texts each word appears, set weight to one over the count and print the three words."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "score shared words",
    "ref": {
      "title": "score shared words",
      "text": "Score a text by adding the weight of each query word it contains. A text that shares a rare query word gets more points than one that shares a common word.",
      "code": "docs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\nroster = {}",
      "line": "Score a text by adding the weight of each query word it contains"
    },
    "lesson": {
      "lead": "Score a text by adding the weight of each query word it contains. A text that shares a rare query word gets more points than one that shares a common word.",
      "steps": [
        "Use the docs, word weights and the query \"mouse warm\".",
        "For each text, add the weight of each query word it contains.",
        "Print the query terms, scores, best index and best text."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndocs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\nmanual = {}\nfor words in tokens:\n    for word in set(words):\n        manual[word] = manual.get(word, 0) + 1\nweights = {word: round(1 / handbook, 2) for word, handbook in manual.items()}\nquery = \"mouse warm\"\nqwords = query.lower().split()\nscores = []\nfor words in tokens:\n    score = sum(weights[ledger] for ledger in set(words) if ledger in qwords)\n    scores.append(round(score, 2))\nprint(\"query:\", query, \"terms:\", qwords)\nprint(\"scores:\", scores)\nprint(\"best index:\", scores.index(max(scores)))\nprint(\"best doc:\", docs[scores.index(max(scores))])\nprint(pd.DataFrame({\"id\": range(len(docs)), \"score\": scores}).to_string(index=False))\nprint(\"numpy:\", np.array(scores).tolist())\nplt.close(\"all\")",
      "tip": "mouse has weight 1.0 and appears only in text 3, so text 3 wins with 1.0. Texts 0 and 2 share warm and get 0.5 each.",
      "output": "query: mouse warm terms: ['mouse', 'warm']\nscores: [0.5, 0, 0.5, 1.0, 0]\nbest index: 3\nbest doc: cat chased a small mouse\n id  score\n  0    0.5\n  1    0.0\n  2    0.5\n  3    1.0\n  4    0.0\nnumpy: [0.5, 0.0, 0.5, 1.0, 0.0]"
    },
    "task": "Set {{v:docs}} to the four texts from the search lesson. Use their word counts and weights. Set {{v:query}} to {{s:\"bread lunch\"}} and split it lowercased into {{v:qwords}}. For each text, add the weight of every query word it contains and round the score to two places. Print the query and terms, the scores, the best index, the best text, a table with id and score, and the NumPy scores. Required output:\n{{out:query: bread lunch terms: ['bread', 'lunch']\\nscores: [0, 0.5, 1.5, 0]\\nbest index: 2\\nbest doc: soup and bread for lunch\\nid score\\n0 0.0\\n1 0.5\\n2 1.5\\n3 0.0\\nnumpy: [0.0, 0.5, 1.5, 0.0]}}",
    "expected": "query: bread lunch terms: ['bread', 'lunch']\nscores: [0, 0.5, 1.5, 0]\nbest index: 2\nbest doc: soup and bread for lunch\nid score\n0 0.0\n1 0.5\n2 1.5\n3 0.0\nnumpy: [0.0, 0.5, 1.5, 0.0]",
    "hint": "Only add a weight when a word is in both the text and the query. use set on the text words so the same word does not score twice in one text.",
    "require": {
      "re": /(?=[\s\S]*query = "bread lunch")(?=[\s\S]*score = sum\(weights\[w\] for w in set\(words\) if w in qwords\))(?=[\s\S]*scores\.index\(max\(scores\)\))(?=[\s\S]*np\.array\(scores\)\.tolist\(\))/,
      "message": "Score each text for bread lunch using the rare-word weights and print the best match."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "rank the results",
    "ref": {
      "title": "rank the results",
      "text": "A score list is not a search result yet. Sort by score from high to low, use the text id to break ties, drop zero scores and show the top rows with the shared words.",
      "code": "docs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\natlas = {}",
      "line": "A score list is not a search result yet"
    },
    "lesson": {
      "lead": "A score list is not a search result yet. Sort by score from high to low, use the text id to break ties, drop zero scores and show the top rows with the shared words.",
      "steps": [
        "Build one dict per text with id, text, score and shared words.",
        "Sort by score down and id up, then keep rows with score above zero.",
        "Print the top count, best result and ranked table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndocs = [\"cat sat on warm mat\", \"stock market fell today\", \"warm mat by the door\", \"cat chased a small mouse\", \"market price today\"]\ntokens = [doc.lower().split() for doc in docs]\nregister = {}\nfor words in tokens:\n    for word in set(words):\n        register[word] = register.get(word, 0) + 1\nweights = {word: round(1 / count, 2) for word, count in register.items()}\nqwords = \"mouse warm\".lower().split()\nrows = []\nfor binder, words in enumerate(tokens):\n    shared = [dossier for dossier in qwords if dossier in set(words)]\n    score = round(sum(weights[dossier] for dossier in shared), 2)\n    rows.append({\"id\": binder, \"text\": docs[binder], \"score\": score, \"shared\": \" \".join(shared)})\nranked = sorted(rows, key=lambda chart: (-chart[\"score\"], chart[\"id\"]))\ntop = [chart for chart in ranked if chart[\"score\"] > 0]\nprint(\"top count:\", len(top))\nprint(\"best:\", top[0][\"id\"], top[0][\"text\"])\nprint(pd.DataFrame(top).to_string(index=False))\nprint(\"best shared:\", top[0][\"shared\"])\nprint(\"numpy top scores:\", np.array([chart[\"score\"] for chart in top]).tolist())\nplt.close(\"all\")",
      "tip": "The sort key (-score, id) puts the largest score first and keeps equal scores in text order. Text 3 is first because it shares the rare word mouse.",
      "output": "top count: 3\nbest: 3 cat chased a small mouse\n id                     text  score shared\n  3 cat chased a small mouse    1.0  mouse\n  0      cat sat on warm mat    0.5   warm\n  2     warm mat by the door    0.5   warm\nbest shared: mouse\nnumpy top scores: [1.0, 0.5, 0.5]"
    },
    "task": "Set {{v:docs}} to the four texts from the search lesson, {{v:query}} to {{s:\"bread lunch\"}} and split it lowercased into {{v:qwords}}. Build one row per text with id, text, score and shared words, where shared words keep the query order. Sort by score high to low then by id low to high, and keep only rows with a positive score. Print the top count, the best id and text, the ranked table, the best shared words and the NumPy top scores. Required output:\n{{out:top count: 2\\nbest: 2 soup and bread for lunch\\nid text score shared\\n2 soup and bread for lunch 1.5 bread lunch\\n1 fresh bread smells good 0.5 bread\\nbest shared: bread lunch\\nnumpy top: [1.5, 0.5]}}",
    "expected": "top count: 2\nbest: 2 soup and bread for lunch\nid text score shared\n2 soup and bread for lunch 1.5 bread lunch\n1 fresh bread smells good 0.5 bread\nbest shared: bread lunch\nnumpy top: [1.5, 0.5]",
    "hint": "Put a minus sign on score in the sort key so the biggest score comes first. The id breaks ties. Keep rows only when score is above zero.",
    "require": {
      "re": /(?=[\s\S]*rows\.append\()(?=[\s\S]*sorted\(rows, key=lambda r: \(-r\["score"\], r\["id"\]\)\))(?=[\s\S]*if r\["score"\] > 0)(?=[\s\S]*np\.array)/,
      "message": "Build result rows with shared words, sort by score down and id up, drop zero scores and print the top result."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "tiny search",
    "ref": {
      "title": "search challenge",
      "text": "The search challenge keeps docs and tokens, scores each text by shared words and rare-word weights, then prints the top result.",
      "code": "docs = [\"cat sat on warm mat\", \"stock market fell today\"]\ntokens = [doc.lower().split() for doc in docs]\nprint(\"search done:\", len(docs))",
      "line": "The search challenge keeps docs and tokens, scores each text by shared words and rare-word…"
    },
    "intro": "Build a tiny search over your own four texts. Pick your own texts and a two-word query.",
    "task": "Pick your own four short texts with ids {{s:\"1\"}} to {{s:\"4\"}} and your own query with two words. Lowercase and split the texts, count document frequency, weight each word as one over its count rounded to two places, score each text by shared query words, rank by score down and id up, and keep positive scores. Print the weights for your two query words, the query, the top id, text and shared words, the ranked table, the NumPy top scores, and a closing line that says the search ranks texts by shared rare words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*query\s*=)(?=[\s\S]*weights\s*=)(?=[\s\S]*sorted\s*\()(?=[\s\S]*np\.array\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build document frequency and weights, score and sort your texts, then print the weights, query, top hit, table, NumPy scores and summary."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "grid to grey image",
    "ref": {
      "title": "grid to grey image",
      "text": "Project two is a small picture tool. A grey image is a grid of numbers from 0 for black to 255 for white.",
      "code": "grid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nprint(\"shape:\", image.shape, \"dtype:\", image.dtype)",
      "line": "Project two is a small picture tool"
    },
    "lesson": {
      "lead": "Project two is a small picture tool. A grey image is a grid of numbers from 0 for black to 255 for white. Start by turning a 3 by 3 number grid into a NumPy uint8 array and reading its shape.",
      "steps": [
        "Make a 3 by 3 grid of byte values.",
        "Convert it to a NumPy array with dtype uint8.",
        "Print its shape, dtype, min, max, mean, first row and a table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngrid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nprint(\"shape:\", image.shape, \"dtype:\", image.dtype)\nprint(\"min:\", int(image.min()), \"max:\", int(image.max()))\nprint(\"mean:\", round(float(image.mean()), 2))\nprint(\"first row:\", image[0].tolist())\nprint(pd.DataFrame(image).to_string(index=False))\nprint(\"numpy pixels:\", len(image.ravel()))\nplt.close(\"all\")",
      "tip": "The array has 3 rows and 3 columns, so shape is (3, 3). uint8 keeps each value as a byte in the 0 to 255 range.",
      "output": "shape: (3, 3) dtype: uint8\nmin: 0 max: 250\nmean: 108.33\nfirst row: [0, 50, 100]\n  0   1   2\n  0  50 100\n150 200 250\n 25  75 125\nnumpy pixels: 9"
    },
    "task": "Set {{v:grid}} to {{s:\"[[10, 80, 170], [95, 200, 240], [30, 120, 210]]\"}} and turn it into a NumPy {{s:\"uint8\"}} array called {{v:image}}. Print the shape and dtype, the minimum and maximum, the mean rounded to two places, the first row as a list, a DataFrame table of the image and the NumPy pixel count. Required output:\n{{out:shape: (3, 3) dtype: uint8\\nmin: 10 max: 240\\nmean: 128.33\\nfirst row: [10, 80, 170]\\n0 1 2\\n10 80 170\\n95 200 240\\n30 120 210\\nnumpy pixels: 9}}",
    "expected": "shape: (3, 3) dtype: uint8\nmin: 10 max: 240\nmean: 128.33\nfirst row: [10, 80, 170]\n0 1 2\n10 80 170\n95 200 240\n30 120 210\nnumpy pixels: 9",
    "hint": "Pass dtype=np.uint8 to np.array. shape gives rows and columns. mean returns a float, so round it to two places.",
    "require": {
      "re": /(?=[\s\S]*image = np\.array\(grid, dtype=np\.uint8\))(?=[\s\S]*image\.mean\(\))(?=[\s\S]*image\.ravel\(\))(?=[\s\S]*to_string\(index=False\))/,
      "message": "Turn the grid into a uint8 NumPy array and print its shape, range, mean, first row, table and pixel count."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "flip the image",
    "ref": {
      "title": "flip the image",
      "text": "A horizontal flip reverses the order of the columns in every row. flip(image, axis=1) does this and keeps the same shape and the same total sum.",
      "code": "grid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nflipped = np.flip(image, axis=1)",
      "line": "A horizontal flip reverses the order of the columns in every row"
    },
    "lesson": {
      "lead": "A horizontal flip reverses the order of the columns in every row. np.flip(image, axis=1) does this and keeps the same shape and the same total sum.",
      "steps": [
        "Build the 3 by 3 grey grid.",
        "Flip it left to right with axis=1.",
        "Compare the first row before and after, and print the flipped table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngrid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nflipped = np.flip(image, axis=1)\nprint(\"shape:\", image.shape, \"->\", flipped.shape)\nprint(\"row before:\", image[0].tolist())\nprint(\"row after:\", flipped[0].tolist())\nprint(\"is reversed:\", flipped[0].tolist() == image[0].tolist()[::-1])\nprint(\"same sum:\", int(image.sum()) == int(flipped.sum()))\nprint(pd.DataFrame(flipped).to_string(index=False))\nprint(\"numpy:\", flipped.ravel().tolist())\nplt.close(\"all\")",
      "tip": "axis=1 works across columns. The first row 0, 50, 100 becomes 100, 50, 0, while the shape stays (3, 3) and the sum stays the same.",
      "output": "shape: (3, 3) -> (3, 3)\nrow before: [0, 50, 100]\nrow after: [100, 50, 0]\nis reversed: True\nsame sum: True\n  0   1   2\n100  50   0\n250 200 150\n125  75  25\nnumpy: [100, 50, 0, 250, 200, 150, 125, 75, 25]"
    },
    "task": "Set {{v:grid}} to {{s:\"[[20, 110, 230], [65, 185, 250], [40, 140, 220]]\"}} and make a {{s:\"uint8\"}} NumPy array {{v:image}}. Flip it left to right with {{fn:np.flip}} and {{v:axis}} set to {{n:1}} to make {{v:flipped}}. Print both shapes with an arrow label, the first row before and after, whether the new first row is the old row reversed, whether the sums are equal, a DataFrame table of the flipped array and the NumPy flat list. Required output:\n{{out:shape: (3, 3) to (3, 3)\\nrow before: [20, 110, 230]\\nrow after: [230, 110, 20]\\nis reversed: true\\nsame sum: true\\n0 1 2\\n230 110 20\\n250 185 65\\n220 140 40\\nnumpy: [230, 110, 20, 250, 185, 65, 220, 140, 40]}}",
    "expected": "shape: (3, 3) to (3, 3)\nrow before: [20, 110, 230]\nrow after: [230, 110, 20]\nis reversed: true\nsame sum: true\n0 1 2\n230 110 20\n250 185 65\n220 140 40\nnumpy: [230, 110, 20, 250, 185, 65, 220, 140, 40]",
    "hint": "axis=1 works across each row, so every row reverses. The values move but the sum stays the same.",
    "require": {
      "re": /(?=[\s\S]*flipped = np\.flip\(image, axis=1\))(?=[\s\S]*is reversed:)(?=[\s\S]*int\(image\.sum\(\)\) == int\(flipped\.sum\(\)\))(?=[\s\S]*flipped\.ravel\(\)\.tolist\(\))/,
      "message": "Flip the image across columns with np.flip axis 1 and print row and sum checks."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "threshold the image",
    "ref": {
      "title": "threshold the image",
      "text": "A threshold turns a grey image into black and white. Test each pixel against a cutoff such as 128.",
      "code": "grid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nbinary = (image >= 128).astype(int)",
      "line": "A threshold turns a grey image into black and white"
    },
    "lesson": {
      "lead": "A threshold turns a grey image into black and white. Test each pixel against a cutoff such as 128. Values at or above the cutoff become 1 and the rest become 0.",
      "steps": [
        "Build the 3 by 3 grey grid and threshold at 128.",
        "Convert the true and false result to 1 and 0 with astype(int).",
        "Print the binary grid, on and off counts, shape and table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngrid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nbinary = (image >= 128).astype(int)\nprint(\"threshold: 128\")\nprint(\"binary:\", binary.tolist())\nprint(\"on pixels:\", int(binary.sum()), \"off pixels:\", int(binary.size - binary.sum()))\nprint(\"shape:\", binary.shape)\nprint(pd.DataFrame(binary).to_string(index=False))\nprint(\"numpy compare:\", np.array_equal(binary, (image >= 128).astype(int)))\nplt.close(\"all\")",
      "tip": "Only 150, 200 and 250 pass the cutoff, so three pixels turn on. astype(int) turns True into 1 and False into 0.",
      "output": "threshold: 128\nbinary: [[0, 0, 0], [1, 1, 1], [0, 0, 0]]\non pixels: 3 off pixels: 6\nshape: (3, 3)\n 0  1  2\n 0  0  0\n 1  1  1\n 0  0  0\nnumpy compare: True"
    },
    "task": "Set {{v:grid}} to {{s:\"[[15, 90, 140], [110, 160, 240], [60, 130, 200]]\"}} and make a {{s:\"uint8\"}} NumPy array {{v:image}}. Set {{v:binary}} by comparing {{v:image}} with at least {{n:100}}, then use {{fn:astype}} with {{s:\"int\"}} so true becomes one and false becomes zero. Print the threshold, the binary list, the on and off pixel counts, the shape, a DataFrame table of the binary array and whether NumPy confirms the same comparison. Required output:\n{{out:threshold: 100\\nbinary: [[0, 0, 1], [1, 1, 1], [0, 1, 1]]\\non pixels: 6 off pixels: 3\\nshape: (3, 3)\\n0 1 2\\n0 0 1\\n1 1 1\\n0 1 1\\nnumpy confirm: true}}",
    "expected": "threshold: 100\nbinary: [[0, 0, 1], [1, 1, 1], [0, 1, 1]]\non pixels: 6 off pixels: 3\nshape: (3, 3)\n0 1 2\n0 0 1\n1 1 1\n0 1 1\nnumpy confirm: true",
    "hint": "Use >= 100 so a pixel equal to the cutoff turns on. astype(int) changes True and False to 1 and 0.",
    "require": {
      "re": /(?=[\s\S]*binary = \(image >= 100\)\.astype\(int\))(?=[\s\S]*binary\.sum\(\))(?=[\s\S]*binary\.size - binary\.sum\(\))(?=[\s\S]*np\.array_equal)/,
      "message": "Threshold the image at 100 into zeros and ones, then count on and off pixels."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "report image shape",
    "ref": {
      "title": "image report",
      "text": "A finished picture tool reports what it made. Draw the flipped grey image, save it to memory and close the figure, then print the shape, dtype, on-pixel count and a small binary table.",
      "code": "grid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nflipped = np.flip(image, axis=1)",
      "line": "A finished picture tool reports what it made"
    },
    "lesson": {
      "lead": "A finished picture tool reports what it made. Draw the flipped grey image, save it to memory and close the figure, then print the shape, dtype, on-pixel count and a small binary table.",
      "steps": [
        "Build the grid, flip it and threshold at 128.",
        "Draw the flipped image with imshow in grey and save it to BytesIO.",
        "Close the figure and print shape, dtype, on pixels, saved flag and table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngrid = [[0, 50, 100], [150, 200, 250], [25, 75, 125]]\nimage = np.array(grid, dtype=np.uint8)\nflipped = np.flip(image, axis=1)\nbinary = (flipped >= 128).astype(int)\nfig, ax = plt.subplots(1, 1, figsize=(3, 3))\nax.imshow(flipped, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"Grey image\")\nax.set_xticks([])\nax.set_yticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"shape:\", flipped.shape, \"dtype:\", flipped.dtype)\nprint(\"on pixels:\", int(binary.sum()))\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(pd.DataFrame(binary).to_string(index=False))\nprint(\"numpy:\", flipped.ravel().tolist())\nplt.close(\"all\")",
      "tip": "The figure is written to an in-memory BytesIO buffer and then closed. The report lines give the facts a later step needs: shape, dtype and how many pixels turned on.",
      "output": "shape: (3, 3) dtype: uint8\non pixels: 3\nsaved: True\n 0  1  2\n 0  0  0\n 1  1  1\n 0  0  0\nnumpy: [100, 50, 0, 250, 200, 150, 125, 75, 25]"
    },
    "task": "Set {{v:grid}} to {{s:\"[[25, 100, 180], [130, 210, 250], [55, 150, 235]]\"}} and make a {{s:\"uint8\"}} NumPy array {{v:image}}. Flip it left to right into {{v:flipped}} and threshold {{v:flipped}} at {{n:128}} into {{v:binary}}. Draw {{v:flipped}} with {{fn:ax.imshow}} in grey from {{n:0}} to {{n:255}}, title it {{s:\"Grey grid\"}}, remove ticks, save the figure as PNG into an {{fn:io.BytesIO}} buffer and close the figure. Print the shape and dtype, the on-pixel count, whether bytes were saved, a DataFrame table of the binary array and the NumPy flat list. Required output:\n{{out:shape: (3, 3) dtype: uint8\\non pixels: 6\\nsaved: true\\n0 1 2\\n1 0 0\\n1 1 1\\n1 1 0\\nnumpy: [180, 100, 25, 250, 210, 130, 235, 150, 55]}}",
    "expected": "shape: (3, 3) dtype: uint8\non pixels: 6\nsaved: true\n0 1 2\n1 0 0\n1 1 1\n1 1 0\nnumpy: [180, 100, 25, 250, 210, 130, 235, 150, 55]",
    "hint": "Flip first, then threshold the flipped array. Use cmap grey with vmin 0 and vmax 255. Save to io.BytesIO and close the figure when done.",
    "require": {
      "re": /(?=[\s\S]*flipped = np\.flip\(image, axis=1\))(?=[\s\S]*ax\.imshow\(flipped, cmap="gray", vmin=0, vmax=255\))(?=[\s\S]*fig\.savefig\(buf, format="png"\))(?=[\s\S]*plt\.close\(fig\))(?=[\s\S]*print\("saved:", len\(buf\.getvalue\(\)\) > 0\))/,
      "message": "Flip and threshold the image, draw it in grey, save the picture to memory and close the figure."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "picture tool",
    "ref": {
      "title": "picture challenge",
      "text": "flip, scales to grey bytes, thresholds and reports shape and on pixels.",
      "code": "grid = np.array([[1, 2], [3, 4]])\nflipped = np.flip(grid, axis=1)\nprint(\"shape:\", flipped.shape)",
      "line": "Flip, scales to grey bytes, thresholds and reports shape and on pixels"
    },
    "intro": "Build a picture tool for your own 3 by 3 grey grid. Pick your own pixels and threshold.",
    "task": "Pick your own {{n:3}} by {{n:3}} grey grid with values between {{n:0}} and {{n:255}}, and your own threshold between {{n:1}} and {{n:254}}. Make a {{s:\"uint8\"}} NumPy array {{v:image}}, flip it left to right into {{v:flipped}} with {{fn:np.flip}}, and threshold it into {{v:binary}} with ones and zeros. Draw two side-by-side panels: show {{v:flipped}} in grey and {{v:binary}} in grey, remove ticks, save the figure as PNG into a buffer and close it. Print the shape and dtype, the flipped first row, the binary list, the on-pixel count, the saved flag, a DataFrame table of the binary array, the NumPy flipped flat list and a closing line that says the tool flips, thresholds and reports a grey grid.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.flip\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Flip with np.flip(), threshold, draw two panels with imshow, save with savefig, build a DataFrame table and print the report."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "secret number",
    "ref": {
      "title": "secret number",
      "text": "A guessing game picks one secret number in a range. The player starts with no tries and edits a list of guesses at the top of the program.",
      "code": "secret = 73\nprint(\"range: 1 to 100\")",
      "line": "A guessing game picks one secret number in a range"
    },
    "lesson": {
      "lead": "Project three is a number guessing game with a memory. The game hides one secret number between 1 and 100, and the player edits a list of guesses at the top of the program. Start by checking that guesses stay in range.",
      "steps": [
        "Set the secret number to 73 and write three guesses.",
        "Check each guess against the range 1 to 100.",
        "Print each guess, whether it is in range, and a line saying the secret stays hidden."
      ],
      "code": "secret = 73\nguesses = [50, 75, 40]\nfor guess in guesses:\n    print(\"guess:\", guess, \"in range:\", 1 <= guess <= 100)\nprint(\"secret is hidden between 1 and 100\")",
      "tip": "The secret number stays in the code while the player edits the guesses list. A guess outside 1 to 100 cannot win.",
      "output": "guess: 50 in range: True\nguess: 75 in range: True\nguess: 40 in range: True\nsecret is hidden between 1 and 100"
    },
    "task": "Set {{v:secret}} to {{n:42}} and {{v:guesses}} to the list with {{n:30}}, {{n:80}}, {{n:0}} and {{n:101}}. For each guess, print a line like {{s:\"guess 30 in range: true\"}} or {{s:\"guess 0 in range: false\"}}, then print the hidden-secret line shown below. Required output:\n{{out:guess 30 in range: true\\nguess 80 in range: true\\nguess 0 in range: false\\nguess 101 in range: false\\nsecret is hidden between 1 and 100}}",
    "expected": "guess 30 in range: true\nguess 80 in range: true\nguess 0 in range: false\nguess 101 in range: false\nsecret is hidden between 1 and 100",
    "hint": "Use a for loop over guesses and print the range check with 1 <= guess <= 100. A guess equal to 1 or 100 is in range.",
    "require": {
      "re": /(?=[\s\S]*secret = 42)(?=[\s\S]*guesses = \[30, 80, 0, 101\])(?=[\s\S]*1 <= guess <= 100)(?=[\s\S]*print\()/,
      "message": "Set the secret to 42, check each guess against the range and print the range report."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "higher or lower hint",
    "ref": {
      "title": "higher or lower hint",
      "text": "Compare a new guess with the secret. Too low prints higher, too high prints lower, and a match wins.",
      "code": "if guess < secret:\n    print(\"higher\")",
      "line": "Compare a new guess with the secret"
    },
    "lesson": {
      "lead": "Next, compare each guess with the secret. A guess below the secret gets the hint higher, a guess above gets lower, and a guess equal to the secret wins.",
      "steps": [
        "Write a hint function that compares a guess with the secret.",
        "Set the secret to 73 and try guesses 50, 80 and 73.",
        "Print each guess with its hint."
      ],
      "code": "def hint(guess, secret):\n    if guess < secret:\n        return \"higher\"\n    if guess > secret:\n        return \"lower\"\n    return \"win!\"\n\nsecret = 73\nfor guess in [50, 80, 73]:\n    print(guess, \"->\", hint(guess, secret))",
      "tip": "Guess 50 is too low, so the next guess should be higher. Guess 80 is too high, so the next guess should be lower.",
      "output": "50 -> higher\n80 -> lower\n73 -> win!"
    },
    "task": "Pick a secret number between {{n:1}} and {{n:100}} and a short list of guesses. Write a {{fn:hint}} function that returns {{s:\"higher\"}} when a guess is below the secret, {{s:\"lower\"}} when it is above, and {{s:\"win!\"}} when it matches. Print each guess, an arrow and its hint. Any sensible secret and guesses are accepted.",
    "expected": "",
    "hint": "Pick a secret and a few guesses. Use if, elif and else inside hint, then loop over the guesses and print each line.",
    "intro": "Choose your own secret number and guesses, then print a hint for each guess.",
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "guess cache",
    "ref": {
      "title": "guess cache",
      "text": "A cache dict stores each guess already tried. A repeat guess is a hit and prints the old hint without using a new try.",
      "code": "seen = {}\nif guess in seen:\n    print(\"already tried\")",
      "line": "A cache dict stores each guess already tried"
    },
    "lesson": {
      "lead": "A repeat guess should not waste a try. Keep a cache dict of guesses already tried. The first time a guess appears is a cache miss and stores its hint; every later repeat is a cache hit and prints the stored hint.",
      "steps": [
        "Set the secret to 73 and the guesses list with a repeat.",
        "Store each new guess and its hint in a cache dict, and count hits and misses.",
        "Print the result for each guess, then hits, misses and the sorted cache keys."
      ],
      "code": "secret = 73\nguesses = [50, 75, 50, 75, 73]\ncache = {}\nhits = 0\nmisses = 0\nfor guess in guesses:\n    if guess in cache:\n        hits += 1\n        print(guess, \"cache hit:\", cache[guess])\n    else:\n        misses += 1\n        if guess < secret:\n            cache[guess] = \"higher\"\n        elif guess > secret:\n            cache[guess] = \"lower\"\n        else:\n            cache[guess] = \"win\"\n        print(guess, \"cache miss:\", cache[guess])\nprint(\"hits:\", hits, \"misses:\", misses)\nprint(\"cache keys:\", sorted(cache))",
      "tip": "Guess 50 appears twice. The first 50 is a miss and stores higher; the second 50 is a hit and prints the stored higher without counting a new miss.",
      "output": "50 cache miss: higher\n75 cache miss: lower\n50 cache hit: higher\n75 cache hit: lower\n73 cache miss: win\nhits: 2 misses: 3\ncache keys: [50, 73, 75]"
    },
    "task": "Set {{v:secret}} to {{n:40}} and {{v:guesses}} to the list with {{n:20}}, {{n:60}}, {{n:20}}, {{n:40}} and {{n:40}}. Use a cache dict to store the hint for each new guess and count hits and misses. Print each guess with cache miss or cache hit and its stored hint, then hits and misses, and the sorted cache keys. Required output:\n{{out:20 cache miss: higher\\n60 cache miss: lower\\n20 cache hit: higher\\n40 cache miss: win\\n40 cache hit: win\\nhits: 2 misses: 3\\ncache keys: [20, 40, 60]}}",
    "expected": "20 cache miss: higher\n60 cache miss: lower\n20 cache hit: higher\n40 cache miss: win\n40 cache hit: win\nhits: 2 misses: 3\ncache keys: [20, 40, 60]",
    "hint": "Check guess in cache first. Store the hint on a miss; on a hit print the stored hint and add one to hits only.",
    "require": {
      "re": /(?=[\s\S]*secret = 40)(?=[\s\S]*if guess in cache:)(?=[\s\S]*hits \+= 1)(?=[\s\S]*misses \+= 1)(?=[\s\S]*sorted\(cache\))/,
      "message": "Cache the hint for each new guess, count hits and misses and print the sorted cache keys."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "number guess game",
    "ref": {
      "title": "number guess game",
      "text": "The full game checks each guess, counts new tries and cache hits, prints a hint for each try and ends with a win or a loss.",
      "code": "for guess in guesses:\n    if guess in cache:\n        print(\"cache hit\")\n    else:\n        print(\"new try\")",
      "line": "The full game checks each guess, counts new tries and cache hits, prints a hint for each try…"
    },
    "lesson": {
      "lead": "Now put the pieces together into Number Guess with a Memory. The player edits the guesses list at the top and presses Run. New guesses print higher or lower, repeat guesses are cache hits with the old hint, and the game ends with a win or reveals the secret.",
      "steps": [
        "Keep the secret at 73 and the guesses list with a repeat guess.",
        "Track tries, hits, misses and the cache while looping over guesses.",
        "Stop on the winning guess and print the final tries, hits and misses."
      ],
      "code": "secret = 73\nguesses = [50, 75, 50, 70, 73]\ncache = {}\nhits = 0\nmisses = 0\ntries = 0\nwon = False\nfor guess in guesses:\n    if guess in cache:\n        hits += 1\n        print(guess, \"-> already tried, the hint was\", cache[guess])\n        continue\n    misses += 1\n    if guess < 1 or guess > 100:\n        cache[guess] = \"out of range\"\n        print(guess, \"-> out of range, pick 1 to 100\")\n        continue\n    if guess < secret:\n        cache[guess] = \"higher\"\n        tries += 1\n        print(guess, \"-> higher\")\n    elif guess > secret:\n        cache[guess] = \"lower\"\n        tries += 1\n        print(guess, \"-> lower\")\n    else:\n        cache[guess] = \"win\"\n        tries += 1\n        won = True\n        print(guess, \"-> you win!\")\n        break\nif not won:\n    print(\"not this time, the secret was\", secret)\nprint(\"tries:\", tries, \"hits:\", hits, \"misses:\", misses)",
      "tip": "Two 50 guesses share one cache entry: the first counts as a miss and a try, and the second is a hit with the same hint.",
      "output": "50 -> higher\n75 -> lower\n50 -> already tried, the hint was higher\n70 -> higher\n73 -> you win!\ntries: 4 hits: 1 misses: 4"
    },
    "task": "Use the same game with {{v:secret}} at {{n:73}} and {{v:guesses}} set to {{n:50}}, {{n:95}}, {{n:50}}, {{n:80}}, {{n:60}} and {{n:73}}. Print each guess result, the win line, and the final tries, hits and misses. Required output:\n{{out:50 -> higher\\n95 -> lower\\n50 -> already tried, the hint was higher\\n80 -> lower\\n60 -> higher\\n73 -> you win!\\ntries: 5 hits: 1 misses: 5}}",
    "expected": "50 -> higher\n95 -> lower\n50 -> already tried, the hint was higher\n80 -> lower\n60 -> higher\n73 -> you win!\ntries: 5 hits: 1 misses: 5",
    "hint": "Keep the cache check before the range check and hint. The repeated 50 adds one hit and does not add a try.",
    "require": {
      "re": /(?=[\s\S]*guesses = \[50, 95, 50, 80, 60, 73\])(?=[\s\S]*if guess in cache:)(?=[\s\S]*if not won:)(?=[\s\S]*print\("tries:", tries, "hits:", hits, "misses:", misses\))/,
      "message": "Change the guesses list, keep the cache and win check, and print the full game report."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "memory number guess",
    "ref": {
      "title": "cache challenge",
      "text": "The cache challenge sums a table once, counts hits and misses on repeat calls and checks cached and fresh results are equal.",
      "code": "sketch = pd.DataFrame({\"x\": [2, 4, 6, 8]})\nprint(\"sum x:\", int(sketch[\"x\"].sum()))\nprint(\"shape:\", sketch.shape)",
      "line": "The cache challenge sums a table once, counts hits and misses on repeat calls and checks…"
    },
    "intro": "Play Number Guess with a memory. Pick your own secret number and guesses, then run and read the hints.",
    "task": "Play Number Guess with a memory. Pick your own hidden {{v:secret}} number from {{n:1}} to {{n:100}} and your own list of guesses in {{v:guesses}}. Each new guess prints higher or lower; a repeated guess prints a cache hit with its old hint and does not add a try. End with a win line or a not-this-time line that reveals the secret, then print tries, hits and misses. Pick guesses that fit within eight tries, for example {{out:73 -> you win!}}.",
    "expected": "",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*secret\s*=)(?=[\s\S]*guesses\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Set a secret number and a guesses list, loop over the guesses with a cache for repeats, and print each result plus tries, hits and misses."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "typed feature row",
    "ref": {
      "title": "typed feature row",
      "text": "Project four is a hinted data pipeline. Every function gets type hints.",
      "code": "class Row(TypedDict):\n    name: str\n    x: float",
      "line": "Project four is a hinted data pipeline"
    },
    "lesson": {
      "lead": "Project four is a hinted data pipeline. Every function gets type hints. Start with a TypedDict named Row for one feature record with name, x and y, and a hinted make_row function that builds one.",
      "steps": [
        "Import TypedDict and get_type_hints.",
        "Define Row with name: str, x: float and y: float.",
        "Write make_row(name: str, x: float, y: float) -> Row, make a row and print the checks."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    name: str\n    x: float\n    y: float\ndef make_row(name: str, x: float, y: float) -> Row:\n    return {\"name\": name, \"x\": x, \"y\": y}\nrow = make_row(\"a\", 1.0, 2.0)\nprint(\"row:\", row)\nprint(\"fields:\", list(get_type_hints(Row).keys()))\nprint(\"row hint:\", get_type_hints(make_row)[\"return\"] == Row)\nprint(pd.DataFrame([row]).to_string(index=False))\nprint(\"numpy:\", np.array([row[\"x\"], row[\"y\"]]).tolist())\nplt.close(\"all\")",
      "tip": "Row names the three keys and their types. make_row returns a plain dict with those keys, and get_type_hints reads the return hint back as Row.",
      "output": "row: {'name': 'a', 'x': 1.0, 'y': 2.0}\nfields: ['name', 'x', 'y']\nrow hint: True\nname   x   y\n   a 1.0 2.0\nnumpy: [1.0, 2.0]"
    },
    "task": "Import {{v:TypedDict}} and {{fn:get_type_hints}}. Define a typed dictionary {{v:Row}} with fields {{s:\"name\"}} as text, {{s:\"x\"}} as float and {{s:\"y\"}} as float. Write a hinted {{fn:make_row}} with parameters name as text and x and y as floats that returns a row dict. Set {{v:name}} to {{s:\"p\"}}, {{v:x}} to {{n:2.5}} and {{v:y}} to {{n:4.0}}. Call it with {{v:name}}, {{v:x}} and {{v:y}}. Print the row, the field names, whether the row return hint is present, a one-row table and the NumPy x and y values. Required output:\n{{out:row: {'name': 'p', 'x': 2.5, 'y': 4.0}\\nfields: ['name', 'x', 'y']\\nrow hint: true\\nname x y\\np 2.5 4.0\\nnumpy: [2.5, 4.0]}}",
    "expected": "row: {'name': 'p', 'x': 2.5, 'y': 4.0}\nfields: ['name', 'x', 'y']\nrow hint: true\nname x y\np 2.5 4.0\nnumpy: [2.5, 4.0]",
    "hint": "A TypedDict class lists each field with its type. make_row returns a plain dict with the three keys. get_type_hints reads the hints at runtime.",
    "require": {
      "re": /(?=[\s\S]*class Row\(TypedDict\):)(?=[\s\S]*def make_row\(name: str, x: float, y: float\) -> Row:)(?=[\s\S]*get_type_hints\(Row\))(?=[\s\S]*get_type_hints\(make_row\))(?=[\s\S]*make_row\()/,
      "message": "Define a TypedDict Row and a hinted make_row function, then inspect the hints and print the row."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "hinted clean mean",
    "ref": {
      "title": "hinted clean mean",
      "text": "Add a typed function that builds several rows and a typed mean_x that takes a list of Row records and returns a float. Hints on containers use the Row name inside list and square brackets.",
      "code": "class Row(TypedDict):\n    name: str\n    x: float",
      "line": "Add a typed function that builds several rows and a typed mean_x that takes a list of Row…"
    },
    "lesson": {
      "lead": "Add a typed function that builds several rows and a typed mean_x that takes a list of Row records and returns a float. Hints on containers use the Row name inside list and square brackets.",
      "steps": [
        "Define Row and make_row with full hints.",
        "Write make_rows(names: list[str], xs: list[float], ys: list[float]) -> list[Row].",
        "Write mean_x(rows: list[Row]) -> float, then print the mean, hint checks, table and NumPy check."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    name: str\n    x: float\n    y: float\ndef make_row(name: str, x: float, y: float) -> Row:\n    return {\"name\": name, \"x\": x, \"y\": y}\ndef make_rows(names: list[str], xs: list[float], ys: list[float]) -> list[Row]:\n    return [make_row(outline, x, y) for outline, x, y in zip(names, xs, ys)]\ndef mean_x(rows: list[Row]) -> float:\n    return sum(r[\"x\"] for r in rows) / len(rows)\nrows = make_rows([\"a\", \"b\", \"c\"], [1.0, 2.0, 3.0], [2.0, 4.0, 6.0])\nprint(\"rows:\", len(rows))\nprint(\"mean x:\", mean_x(rows))\nprint(\"rows hint:\", get_type_hints(make_rows)[\"return\"] == list[Row])\nprint(\"mean hint:\", get_type_hints(mean_x)[\"return\"] == float)\nprint(pd.DataFrame(rows).to_string(index=False))\nprint(\"numpy:\", np.array([r[\"x\"] for r in rows]).tolist())\nplt.close(\"all\")",
      "tip": "make_rows returns a list of Row records and mean_x accepts that same list shape. The mean of 1, 2 and 3 is 2.0.",
      "output": "rows: 3\nmean x: 2.0\nrows hint: True\nmean hint: True\nname   x   y\n   a 1.0 2.0\n   b 2.0 4.0\n   c 3.0 6.0\nnumpy: [1.0, 2.0, 3.0]"
    },
    "task": "Define the typed {{v:Row}} record with name, x and y, the hinted {{fn:make_row}}, a hinted {{fn:make_rows}} that takes lists of names, xs and ys and pairs them with {{fn:zip}} into a list of rows, and a hinted {{fn:mean_x}} that averages the x values of a row list. Set {{v:names}} to [{{s:\"p\"}}, {{s:\"q\"}}, {{s:\"r\"}}], {{v:xs}} to [{{n:2.0}}, {{n:4.0}}, {{n:6.0}}] and {{v:ys}} to [{{n:1.0}}, {{n:3.0}}, {{n:5.0}}]. Call {{fn:make_rows}} with {{v:names}}, {{v:xs}} and {{v:ys}}. Print the row count, mean x, whether the rows hint and mean hint are present, the table and the NumPy xs. Required output:\n{{out:rows: 3\\nmean x: 4.0\\nrows hint: true\\nmean hint: true\\nname x y\\np 2.0 1.0\\nq 4.0 3.0\\nr 6.0 5.0\\nnumpy: [2.0, 4.0, 6.0]}}",
    "expected": "rows: 3\nmean x: 4.0\nrows hint: true\nmean hint: true\nname x y\np 2.0 1.0\nq 4.0 3.0\nr 6.0 5.0\nnumpy: [2.0, 4.0, 6.0]",
    "hint": "Inside make_rows use zip of the three lists and call make_row for each triple. mean_x sums r[x] and divides by len(rows). Hints for lists use list with Row inside square brackets.",
    "require": {
      "re": /(?=[\s\S]*def make_rows\(names: list\[str\], xs: list\[float\], ys: list\[float\]\) -> list\[Row\]:)(?=[\s\S]*zip\(names, xs, ys\))(?=[\s\S]*def mean_x\(rows: list\[Row\]\) -> float:)(?=[\s\S]*get_type_hints\(make_rows\))(?=[\s\S]*get_type_hints\(mean_x\))/,
      "message": "Build typed rows with zip and a typed mean_x function, then print the rows, mean and hint checks."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "manual row check",
    "ref": {
      "title": "manual row check",
      "text": "A hint does not stop a bad row. Write check_row(row: Row) -> None that raises ValueError when x is not a number or is negative.",
      "code": "class Row(TypedDict):\n    name: str\n    x: float",
      "line": "A hint does not stop a bad row"
    },
    "lesson": {
      "lead": "A hint does not stop a bad row. Write check_row(row: Row) -> None that raises ValueError when x is not a number or is negative. A second typed helper safe_check catches that error and returns a plain message.",
      "steps": [
        "Write check_row(row: Row) -> None with a manual isinstance and x >= 0 check.",
        "Write safe_check(row: Row) -> str that catches ValueError.",
        "Test one good row and one bad row, then print the checks and table."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    name: str\n    x: float\n    y: float\ndef check_row(row: Row) -> None:\n    if not isinstance(row[\"x\"], (int, float)) or row[\"x\"] < 0:\n        raise ValueError(\"bad x for \" + row[\"name\"])\ndef safe_check(row: Row) -> str:\n    try:\n        check_row(row)\n    except ValueError as template:\n        return \"refused: \" + str(template)\n    return \"accepted: \" + row[\"name\"]\ngood = {\"name\": \"a\", \"x\": 2.0, \"y\": 3.0}\nbad = {\"name\": \"bad\", \"x\": -1.0, \"y\": 3.0}\nprint(safe_check(good))\nprint(safe_check(bad))\nprint(\"check hint:\", get_type_hints(check_row)[\"return\"] is type(None))\nprint(\"safe hint:\", get_type_hints(safe_check)[\"return\"] == str)\nprint(pd.DataFrame([good, bad]).to_string(index=False))\nprint(\"numpy good:\", np.array([good[\"x\"], good[\"y\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The good row is accepted and the negative x row is refused with a clear message. check_row returns None, and safe_check catches ValueError so the program keeps running.",
      "output": "accepted: a\nrefused: bad x for bad\ncheck hint: True\nsafe hint: True\nname    x   y\n   a  2.0 3.0\n bad -1.0 3.0\nnumpy good: [2.0, 3.0]"
    },
    "task": "Define the typed {{v:Row}} record. Write a hinted {{fn:check_row}} that returns None for a good row and raises {{v:ValueError}} with the text {{s:\"bad x for \"}} plus the row name when x is not an int or float or is negative. Write a hinted {{fn:safe_check}} that catches ValueError and returns {{s:\"accepted: \"}} plus the name, or {{s:\"refused: \"}} plus the error text. Set {{v:good}} to a row with name {{s:\"p\"}}, x {{n:4.0}} and y {{n:2.0}}, and set {{v:bad}} to a row with name {{s:\"bad\"}}, x {{n:-2.0}} and y {{n:3.0}}. Print the safe check results, whether both hints are present, a table of both rows and the NumPy x and y of the good row. Required output:\n{{out:accepted: p\\nrefused: refused: bad x for bad\\ncheck hint: true\\nsafe hint: true\\nname x y\\np 4.0 2.0\\nbad -2.0 3.0\\nnumpy good: [4.0, 2.0]}}",
    "expected": "accepted: p\nrefused: refused: bad x for bad\ncheck hint: true\nsafe hint: true\nname x y\np 4.0 2.0\nbad -2.0 3.0\nnumpy good: [4.0, 2.0]",
    "hint": "check_row tests the x value with isinstance and a negative check. safe_check wraps check_row in try and except ValueError. The type hint does not do the check for you.",
    "require": {
      "re": /(?=[\s\S]*def check_row\(row: Row\) -> None:)(?=[\s\S]*isinstance\(row\["x"\], \(int, float\)\))(?=[\s\S]*raise ValueError\("bad x for " \+ row\["name"\]\))(?=[\s\S]*except ValueError as err:)(?=[\s\S]*def safe_check\(row: Row\) -> str:)/,
      "message": "Validate a row by hand with ValueError, catch it in a safe helper, and print both results and the hints."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "hinted pipeline run",
    "ref": {
      "title": "hinted pipeline run",
      "text": "Now chain the typed helpers. Build four rows, keep only the rows that pass the manual check, compute the mean x on the kept rows and show a table.",
      "code": "class Row(TypedDict):\n    name: str\n    x: float",
      "line": "Now chain the typed helpers"
    },
    "lesson": {
      "lead": "Now chain the typed helpers. Build four rows, keep only the rows that pass the manual check, compute the mean x on the kept rows and show a table. Every helper keeps its type hints.",
      "steps": [
        "Define Row, make_row, check_row and keep_good(rows: list[Row]) -> list[Row].",
        "Add mean_x(rows: list[Row]) -> float.",
        "Run four rows with one bad x, print the kept count, mean, hint checks, table and NumPy list."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    name: str\n    x: float\n    y: float\ndef make_row(name: str, x: float, y: float) -> Row:\n    return {\"name\": name, \"x\": x, \"y\": y}\ndef check_row(row: Row) -> None:\n    if not isinstance(row[\"x\"], (int, float)) or row[\"x\"] < 0:\n        raise ValueError(\"bad x for \" + row[\"name\"])\ndef keep_good(rows: list[Row]) -> list[Row]:\n    kept = []\n    for row in rows:\n        try:\n            check_row(row)\n        except ValueError:\n            continue\n        kept.append(row)\n    return kept\ndef mean_x(rows: list[Row]) -> float:\n    return sum(pattern[\"x\"] for pattern in rows) / len(rows)\nrows = [make_row(\"a\", 1.0, 2.0), make_row(\"bad\", -1.0, 3.0), make_row(\"b\", 3.0, 4.0), make_row(\"c\", 5.0, 6.0)]\nkept = keep_good(rows)\nprint(\"raw:\", len(rows), \"kept:\", len(kept))\nprint(\"mean x:\", round(mean_x(kept), 2))\nprint(\"mean hint:\", get_type_hints(mean_x)[\"return\"] == float)\nprint(\"keep hint:\", get_type_hints(keep_good)[\"return\"] == list[Row])\nprint(pd.DataFrame(kept).to_string(index=False))\nprint(\"numpy:\", np.array([pattern[\"x\"] for pattern in kept]).tolist())\nplt.close(\"all\")",
      "tip": "The bad row is skipped inside keep_good, so three rows remain with x values 1, 3 and 5. Their mean is 3.0, and both hint checks are True.",
      "output": "raw: 4 kept: 3\nmean x: 3.0\nmean hint: True\nkeep hint: True\nname   x   y\n   a 1.0 2.0\n   b 3.0 4.0\n   c 5.0 6.0\nnumpy: [1.0, 3.0, 5.0]"
    },
    "task": "Define the typed {{v:Row}} record, {{fn:make_row}}, the hinted {{fn:check_row}} that raises {{v:ValueError}} with {{s:\"bad x for \"}} plus the row name when x is negative or not a number, a hinted {{fn:keep_good}} that catches ValueError and keeps good rows, and a hinted {{fn:mean_x}}. Set {{v:raw}} to four raw rows: {{s:\"a\"}} with x {{n:2.0}} and y {{n:1.0}}, {{s:\"b\"}} with x {{n:-1.0}} and y {{n:2.0}}, {{s:\"c\"}} with x {{n:6.0}} and y {{n:3.0}}, and {{s:\"d\"}} with x {{n:4.0}} and y {{n:4.0}}. Keep good rows, compute mean x and print raw count, kept count, mean x, whether the mean and keep hints are present, the kept table and the NumPy kept xs. Required output:\n{{out:raw: 4 kept: 3\\nmean x: 4.0\\nmean hint: true\\nkeep hint: true\\nname x y\\na 2.0 1.0\\nc 6.0 3.0\\nd 4.0 4.0\\nnumpy: [2.0, 6.0, 4.0]}}",
    "expected": "raw: 4 kept: 3\nmean x: 4.0\nmean hint: true\nkeep hint: true\nname x y\na 2.0 1.0\nc 6.0 3.0\nd 4.0 4.0\nnumpy: [2.0, 6.0, 4.0]",
    "hint": "keep_good calls check_row inside a try for each row and appends only rows that pass. Four raw rows leave three kept rows, so mean_x divides by three.",
    "require": {
      "re": /(?=[\s\S]*def keep_good\(rows: list\[Row\]\) -> list\[Row\]:)(?=[\s\S]*try:\s*\n\s+check_row\(row\))(?=[\s\S]*except ValueError:)(?=[\s\S]*def mean_x\(rows: list\[Row\]\) -> float:)(?=[\s\S]*kept = keep_good\(raw\))/,
      "message": "Chain the typed helpers: build rows, skip bad rows through check_row, then average the kept x values."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "typed book check pipeline",
    "ref": {
      "title": "pipeline challenge",
      "text": "The pipeline challenge hints every helper with Row, refuses bad rows by hand with ValueError and returns kept rows and refused messages.",
      "code": "from typing import TypedDict\nclass Row(TypedDict):\n    plan: str\n    grid: float\n    panel: float",
      "line": "The pipeline challenge hints every helper with Row, refuses bad rows by hand with ValueError…"
    },
    "intro": "Classify five typed book rows into kept rows and refused messages, then print the hints and table.",
    "task": "Build a typed book pipeline with five raw rows: \"atlas\" with pages 320 and rating 4.6, \"menu\" with pages -5 and rating 3.0, \"poems\" with pages 120 and rating 4.9, \"comic\" with pages \"many\" and rating 4.0, and \"guide\" with pages 540 and rating 4.1. Define the typed {{v:Row}} with fields {{s:\"title\"}} as text, {{s:\"pages\"}} as int and {{s:\"rating\"}} as float, the hinted {{fn:make_row}}, the hinted {{fn:check_row}} that raises {{v:ValueError}} with {{s:\"bad pages for \"}} plus the title when pages is not an int or is less than 1, the hinted {{fn:classify}} that returns kept rows and refused messages, and the hinted {{fn:mean_rating}}. Print the kept titles, refused count, mean rating, every refused message, whether both hints are present, the kept table and the NumPy kept ratings. Required output: {{out:kept titles: ['atlas', 'poems', 'guide']\\nrefused count: 2\\nmean rating: 4.53\\nrefused: ['bad pages for menu', 'bad pages for comic']\\nclassify hint: true\\nmean rating hint: true\\ntitle pages rating\\natlas 320 4.6\\npoems 120 4.9\\nguide 540 4.1\\nnumpy ratings: [4.6, 4.9, 4.1]}}",
    "expected": "kept titles: ['atlas', 'poems', 'guide']\nrefused count: 2\nmean rating: 4.53\nrefused: ['bad pages for menu', 'bad pages for comic']\nclassify hint: true\nmean rating hint: true\ntitle pages rating\natlas 320 4.6\npoems 120 4.9\nguide 540 4.1\nnumpy ratings: [4.6, 4.9, 4.1]",
    "require": {
      "re": /(?=[\s\S]*class\s+Row\s*\(\s*TypedDict\s*\))(?=[\s\S]*def\s+classify\s*\([^)]*list\[Row\][^)]*\)\s*->\s*tuple\[list\[Row\],\s*list\[str\]\]\s*:)(?=[\s\S]*raise\s+ValueError\s*\(\s*["']bad pages for ["'])(?=[\s\S]*get_type_hints\s*\(\s*classify\s*\))/,
      "message": "Classify the typed rows into kept rows and refused messages, then print the hints and table."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "load nested records",
    "ref": {
      "title": "load nested records",
      "text": "Project five is a JSON settings and records tool. Start with a nested JSON text that holds a settings dict and a records list.",
      "code": "text = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\"}]})\nplate = json.loads(text)\nsettings = plate[\"settings\"]",
      "line": "Project five is a JSON settings and records tool"
    },
    "lesson": {
      "lead": "Project five is a JSON settings and records tool. Start with a nested JSON text that holds a settings dict and a records list. Parse it with json.loads and read the top keys, settings and records separately.",
      "steps": [
        "Make JSON text with settings and a list of three records.",
        "Parse it with json.loads.",
        "Print the top keys, settings, record count, first record, table and NumPy check."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\"}]})\nframe = json.loads(text)\nsettings = frame[\"settings\"]\nrecords = frame[\"records\"]\nprint(\"top keys:\", sorted(frame.keys()))\nprint(\"settings:\", settings)\nprint(\"threshold:\", settings[\"threshold\"], \"model:\", settings[\"model\"])\nprint(\"record count:\", len(records))\nprint(\"first record:\", records[0])\nprint(pd.DataFrame(records).to_string(index=False))\nprint(\"numpy:\", np.array([settings[\"threshold\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The outer JSON is one dict with two keys. settings holds two named choices and records holds a list of dicts that Pandas can show as a table.",
      "output": "top keys: ['records', 'settings']\nsettings: {'threshold': 0.5, 'model': 'linear'}\nthreshold: 0.5 model: linear\nrecord count: 3\nfirst record: {'id': 'r1', 'score': 0.8}\nid  score\nr1    0.8\nr2    NaN\nr3    NaN\nnumpy: [0.5]"
    },
    "task": "Set {{v:gadget}} to JSON gadget with a {{s:\"settings\"}} object holding {{s:\"threshold\"}} {{n:0.6}} and {{s:\"model\"}} {{s:\"tree\"}}, and a {{s:\"records\"}} list with {{s:\"r1\"}} score {{n:0.9}}, {{s:\"r2\"}} with no score or note, and {{s:\"r3\"}} note {{s:\"check\"}}. Parse it with {{fn:json.loads}}. Print the sorted top keys, the settings dict, the threshold and model, the record count, the first record, a DataFrame table of the records and the NumPy threshold list. Required output:\n{{out:top keys: ['records', 'settings']\\nsettings: {'threshold': 0.6, 'model': 'tree'}\\nthreshold: 0.6 model: tree\\nrecord count: 3\\nfirst record: {'id': 'r1', 'score': 0.9}\\nid score note\\nr1 0.9 nan\\nr2 nan nan\\nr3 nan check\\nnumpy: [0.6]}}",
    "expected": "top keys: ['records', 'settings']\nsettings: {'threshold': 0.6, 'model': 'tree'}\nthreshold: 0.6 model: tree\nrecord count: 3\nfirst record: {'id': 'r1', 'score': 0.9}\nid score note\nr1 0.9 nan\nr2 nan nan\nr3 nan check\nnumpy: [0.6]",
    "hint": "json.loads turns the text into a dict. Read loaded[settings] and loaded[records] separately. The records table fills missing values with NaN.",
    "require": {
      "re": /(?=[\s\S]*import json)(?=[\s\S]*loaded = json\.loads\(gadget\))(?=[\s\S]*settings = loaded\["settings"\])(?=[\s\S]*records = loaded\["records"\])(?=[\s\S]*np\.array\(\[settings\["threshold"\]\]\))/,
      "message": "Parse nested JSON with settings and records, read both top parts and print a table of records."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "pull fields and fill",
    "ref": {
      "title": "pull fields and fill",
      "text": "Pull the fields you need from each record. A missing or None score becomes 0.0, and a missing or empty note becomes \"none\". The .get method keeps the reads safe when a key is absent.",
      "code": "text = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nmy_widget = json.loads(text)\nrecords = my_widget[\"records\"]",
      "line": "Pull the fields you need from each record"
    },
    "lesson": {
      "lead": "Pull the fields you need from each record. A missing or None score becomes 0.0, and a missing or empty note becomes \"none\". The .get method keeps the reads safe when a key is absent.",
      "steps": [
        "Parse the settings and records JSON text.",
        "Pull id, score and note from each record with safe fallbacks.",
        "Build tidy row dicts and print the lists, filled count, table and mean score."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nsheet = json.loads(text)\nrecords = sheet[\"records\"]\nids = [my_toolkit[\"id\"] for my_toolkit in records]\nscores = [float(my_toolkit.get(\"score\") if my_toolkit.get(\"score\") is not None else 0.0) for my_toolkit in records]\nnotes = [my_toolkit.get(\"note\") or \"none\" for my_toolkit in records]\ntidy = [{\"id\": ids[my_gadget], \"score\": scores[my_gadget], \"note\": notes[my_gadget]} for my_gadget in range(len(records))]\nprint(\"ids:\", ids)\nprint(\"scores:\", scores)\nprint(\"notes:\", notes)\nprint(\"filled scores:\", sum(1 for my_toolkit in records if my_toolkit.get(\"score\") is None))\nprint(\"tidy:\", tidy)\nprint(pd.DataFrame(tidy).to_string(index=False))\nprint(\"numpy mean:\", round(float(np.array(scores).mean()), 2))\nplt.close(\"all\")",
      "tip": "r2 has an explicit None score and r3 has no score key. Both become 0.0, so the filled count is two and the mean is 0.27.",
      "output": "ids: ['r1', 'r2', 'r3']\nscores: [0.8, 0.0, 0.0]\nnotes: ['ok', 'none', 'check']\nfilled scores: 2\ntidy: [{'id': 'r1', 'score': 0.8, 'note': 'ok'}, {'id': 'r2', 'score': 0.0, 'note': 'none'}, {'id': 'r3', 'score': 0.0, 'note': 'check'}]\nid  score  note\nr1    0.8    ok\nr2    0.0  none\nr3    0.0 check\nnumpy mean: 0.27"
    },
    "task": "Set {{v:widget}} to JSON widget with records {{s:\"r1\"}} score {{n:0.75}} note {{s:\"ok\"}}, {{s:\"r2\"}} with score null and no note, and {{s:\"r3\"}} with no score and an empty note. Parse the records and build one tidy dict per record with id, score and note: a missing or null score becomes {{n:0.0}} and a missing or empty note becomes {{s:\"none\"}}. Count how many scores were filled. Print the ids, scores, notes, filled score count, tidy list, a table of tidy rows and the NumPy scores. Required output:\n{{out:ids: ['r1', 'r2', 'r3']\\nscores: [0.75, 0.0, 0.0]\\nnotes: ['ok', 'none', 'none']\\nfilled scores: 2\\ntidy: [{'id': 'r1', 'score': 0.75, 'note': 'ok'}, {'id': 'r2', 'score': 0.0, 'note': 'none'}, {'id': 'r3', 'score': 0.0, 'note': 'none'}]\\nid score note\\nr1 0.75 ok\\nr2 0.00 none\\nr3 0.00 none\\nnumpy: [0.75, 0.0, 0.0]}}",
    "expected": "ids: ['r1', 'r2', 'r3']\nscores: [0.75, 0.0, 0.0]\nnotes: ['ok', 'none', 'none']\nfilled scores: 2\ntidy: [{'id': 'r1', 'score': 0.75, 'note': 'ok'}, {'id': 'r2', 'score': 0.0, 'note': 'none'}, {'id': 'r3', 'score': 0.0, 'note': 'none'}]\nid score note\nr1 0.75 ok\nr2 0.00 none\nr3 0.00 none\nnumpy: [0.75, 0.0, 0.0]",
    "hint": "r.get gives None when a key is missing. Treat None score as 0.0 and count it as filled. An empty or missing note becomes the text none.",
    "require": {
      "re": /(?=[\s\S]*r\.get\("score"\))(?=[\s\S]*filled_scores \+= 1)(?=[\s\S]*note = r\.get\("note"\) or "none")(?=[\s\S]*tidy\.append\(\{"id": r\["id"\], "score": float\(score\), "note": note\}\))/,
      "message": "Read each record safely with get, fill missing scores and notes, and print the tidy rows."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "write tidy JSON back",
    "ref": {
      "title": "write tidy JSON back",
      "text": "dump. load and check that the rows and settings came back unchanged.",
      "code": "text = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nmy_helper = json.loads(text)\nsettings = my_helper[\"settings\"]",
      "line": "Dump"
    },
    "lesson": {
      "lead": "Write the cleaned rows and the original settings into a new JSON value inside StringIO with json.dump. Seek back to the start, read it with json.load and check that the rows and settings came back unchanged.",
      "steps": [
        "Load the JSON text and make the tidy rows.",
        "Dump count, rows, settings and version 2 into StringIO with sort_keys=True.",
        "Seek(0), load it back and print bytes, count, equality checks, table and NumPy list."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nmy_fixture = json.loads(text)\nsettings = my_fixture[\"settings\"]\nrecords = my_fixture[\"records\"]\ntidy = [{\"id\": my_utility[\"id\"], \"score\": float(my_utility.get(\"score\") if my_utility.get(\"score\") is not None else 0.0), \"note\": my_utility.get(\"note\") or \"none\"} for my_utility in records]\nout = io.StringIO()\njson.dump({\"count\": len(tidy), \"rows\": tidy, \"settings\": settings, \"version\": 2}, out, sort_keys=True)\nwritten = out.getvalue()\nout.seek(0)\nback = json.load(out)\nprint(\"bytes:\", len(written.encode(\"utf-8\")))\nprint(\"count:\", back[\"count\"])\nprint(\"rows:\", back[\"rows\"])\nprint(\"same rows:\", back[\"rows\"] == tidy)\nprint(\"settings kept:\", back[\"settings\"] == settings)\nprint(pd.DataFrame(back[\"rows\"]).to_string(index=False))\nprint(\"numpy:\", np.array([my_utility[\"score\"] for my_utility in back[\"rows\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The loaded rows equal tidy and the settings dict is unchanged. sort_keys=True gives a stable order, so the byte count is the same on every run.",
      "output": "bytes: 218\ncount: 3\nrows: [{'id': 'r1', 'note': 'ok', 'score': 0.8}, {'id': 'r2', 'note': 'none', 'score': 0.0}, {'id': 'r3', 'note': 'check', 'score': 0.0}]\nsame rows: True\nsettings kept: True\nid  note  score\nr1    ok    0.8\nr2  none    0.0\nr3 check    0.0\nnumpy: [0.8, 0.0, 0.0]"
    },
    "task": "Set {{v:widget}} to JSON text with settings {{s:\"threshold\"}} {{n:0.5}}, {{s:\"model\"}} {{s:\"linear\"}}, and three records: {{s:\"r1\"}} score {{n:0.75}} note {{s:\"ok\"}}, {{s:\"r2\"}} with score null and no note, and {{s:\"r3\"}} with no score and an empty note. Build tidy rows with id, float score from {{fn:dict.get}} with a fallback of {{n:0.0}}, and note from {{fn:dict.get}} with fallback {{s:\"none\"}} when missing or empty. Put a dict with count, rows and the original settings into an {{fn:io.StringIO}} buffer with {{fn:json.dump}}. Seek back, read with {{fn:json.load}} and check the rows and settings came back unchanged. Print the byte count, the count, the rows list, whether rows match, whether settings were kept, a table of loaded rows and the NumPy scores. Required output:\n{{out:bytes: 204\\ncount: 3\\nrows: [{'id': 'r1', 'score': 0.75, 'note': 'ok'}, {'id': 'r2', 'score': 0.0, 'note': 'none'}, {'id': 'r3', 'score': 0.0, 'note': 'none'}]\\nsame rows: true\\nsettings kept: true\\nid score note\\nr1 0.75 ok\\nr2 0.00 none\\nr3 0.00 none\\nnumpy: [0.75, 0.0, 0.0]}}",
    "expected": "bytes: 204\ncount: 3\nrows: [{'id': 'r1', 'score': 0.75, 'note': 'ok'}, {'id': 'r2', 'score': 0.0, 'note': 'none'}, {'id': 'r3', 'score': 0.0, 'note': 'none'}]\nsame rows: true\nsettings kept: true\nid score note\nr1 0.75 ok\nr2 0.00 none\nr3 0.00 none\nnumpy: [0.75, 0.0, 0.0]",
    "hint": "json.dump writes the whole object to the StringIO buffer. seek(0) moves to the start before json.load. Compare the loaded rows and settings with the originals.",
    "require": {
      "re": /(?=[\s\S]*out = io\.StringIO\(\))(?=[\s\S]*json\.dump\(\{"count": len\(tidy\), "rows": tidy, "settings": settings\}, out\))(?=[\s\S]*out\.seek\(0\))(?=[\s\S]*loaded = json\.load\(out\))(?=[\s\S]*loaded\["rows"\] == tidy)/,
      "message": "Write tidy rows and settings as JSON into a StringIO buffer, read them back and verify they match."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "report settings rows",
    "ref": {
      "title": "report settings rows",
      "text": "Finish the tool with a short report from the JSON that was written and read back. Show the settings in one table, the cleaned rows in another, and the row count and mean score.",
      "code": "text = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nmy_primer = json.loads(text)\nsettings = my_primer[\"settings\"]",
      "line": "Finish the tool with a short report from the JSON that was written and read back"
    },
    "lesson": {
      "lead": "Finish the tool with a short report from the JSON that was written and read back. Show the settings in one table, the cleaned rows in another, and the row count and mean score.",
      "steps": [
        "Load, clean and write the JSON result into StringIO, then load it back.",
        "Build a one-row settings frame and a rows frame from the loaded JSON.",
        "Print both tables, row count, mean score, threshold and NumPy scores."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = json.dumps({\"settings\": {\"threshold\": 0.5, \"model\": \"linear\"}, \"records\": [{\"id\": \"r1\", \"score\": 0.8, \"note\": \"ok\"}, {\"id\": \"r2\", \"score\": None}, {\"id\": \"r3\", \"note\": \"check\"}]})\nmy_manual = json.loads(text)\nsettings = my_manual[\"settings\"]\ntidy = [{\"id\": my_handbook[\"id\"], \"score\": float(my_handbook.get(\"score\") if my_handbook.get(\"score\") is not None else 0.0), \"note\": my_handbook.get(\"note\") or \"none\"} for my_handbook in my_manual[\"records\"]]\nout = io.StringIO()\njson.dump({\"count\": len(tidy), \"rows\": tidy, \"settings\": settings}, out, sort_keys=True)\nout.seek(0)\nback = json.load(out)\nsettings_table = pd.DataFrame([{\"model\": back[\"settings\"][\"model\"], \"threshold\": back[\"settings\"][\"threshold\"]}])\nrows_table = pd.DataFrame(back[\"rows\"])\nprint(\"settings table:\")\nprint(settings_table.to_string(index=False))\nprint(\"rows table:\")\nprint(rows_table.to_string(index=False))\nprint(\"row count:\", back[\"count\"])\nprint(\"mean score:\", round(float(rows_table[\"score\"].mean()), 2))\nprint(\"threshold:\", back[\"settings\"][\"threshold\"])\nprint(\"numpy:\", rows_table[\"score\"].to_numpy().tolist())\nplt.close(\"all\")",
      "tip": "The settings table shows the model name and threshold. The rows table shows the cleaned scores and notes, and the mean score is 0.27.",
      "output": "settings table:\n model  threshold\nlinear        0.5\nrows table:\nid  note  score\nr1    ok    0.8\nr2  none    0.0\nr3 check    0.0\nrow count: 3\nmean score: 0.27\nthreshold: 0.5\nnumpy: [0.8, 0.0, 0.0]"
    },
    "task": "Set {{v:widget}} to JSON text with settings {{s:\"threshold\"}} {{n:0.5}}, {{s:\"model\"}} {{s:\"linear\"}}, and three records: {{s:\"r1\"}} score {{n:0.75}} note {{s:\"ok\"}}, {{s:\"r2\"}} with score null and no note, and {{s:\"r3\"}} with no score and an empty note. Dump a dict with count, rows and settings into a StringIO buffer, seek back and load it. Print the label {{s:\"settings table:\"}} then a one-row table of the loaded settings, the label {{s:\"rows table:\"}} then a table of the loaded rows, the row count, the mean score rounded to two places, the threshold and the NumPy score list. Required output:\n{{out:settings table:\\nthreshold model\\n0.5 linear\\nrows table:\\nid score note\\nr1 0.75 ok\\nr2 0.00 none\\nr3 0.00 none\\nrow count: 3\\nmean score: 0.25\\nthreshold: 0.5\\nnumpy: [0.75, 0.0, 0.0]}}",
    "expected": "settings table:\nthreshold model\n0.5 linear\nrows table:\nid score note\nr1 0.75 ok\nr2 0.00 none\nr3 0.00 none\nrow count: 3\nmean score: 0.25\nthreshold: 0.5\nnumpy: [0.75, 0.0, 0.0]",
    "hint": "Wrap the settings dict in a one-item list to make a one-row DataFrame. The rows table comes straight from loaded[rows]. Mean score uses the score column rounded to two places.",
    "require": {
      "re": /(?=[\s\S]*print\("settings table:"\))(?=[\s\S]*pd\.DataFrame\(\[loaded\["settings"\]\]\))(?=[\s\S]*print\("rows table:"\))(?=[\s\S]*round\(float\(pd\.DataFrame\(rows\)\["score"\]\.mean\(\)\), 2\))(?=[\s\S]*print\("threshold:", loaded\["settings"\]\["threshold"\]\))/,
      "message": "Report the settings and rows from the loaded JSON as two tables with row count, mean score and threshold."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "JSON records tool",
    "ref": {
      "title": "JSON tool challenge",
      "text": "The JSON tool challenge loads nested settings and records, fills missing scores and notes and writes tidy JSON back through StringIO.",
      "code": "import io\nimport json\nout = io.StringIO()\njson.dump({\"count\": 4}, out, sort_keys=True)",
      "line": "The JSON tool challenge loads nested settings and records, fills missing scores and notes and…"
    },
    "intro": "Build the JSON settings and records tool in one program. Parse nested JSON with settings and four records, pull id, score and note with fallbacks, write count, rows and settings as tidy JSON into StringIO, read it back and print the model, threshold, count, rows, notes, scores, round trip, table, NumPy sum, bytes and the what you built line.",
    "task": "Build a JSON settings and records tool. Set {{v:fixture}} to JSON fixture with settings {{s:\"threshold\"}} {{n:0.7}} and {{s:\"model\"}} {{s:\"forest\"}}, and four records: {{s:\"s1\"}} score {{n:0.9}} note {{s:\"good\"}}, {{s:\"s2\"}} score null and empty note, {{s:\"s3\"}} with no score and note {{s:\"check\"}}, and {{s:\"s4\"}} score {{n:0.4}} with no note. Parse it, make tidy rows with id, float score fallback {{n:0.0}} and note fallback {{s:\"none\"}}, and count filled scores. Write count, rows and settings with {{fn:json.dump}} into a StringIO buffer, seek back and load it. Check rows and settings again. Print the ids, scores, notes, filled score count, loaded count, whether rows match, whether settings were kept, the row count, the mean score rounded to two places, the threshold, the loaded table and the NumPy scores. Required output:\n{{out:ids: ['s1', 's2', 's3', 's4']\\nscores: [0.9, 0.0, 0.0, 0.4]\\nnotes: ['good', 'none', 'check', 'none']\\nfilled scores: 2\\nloaded count: 4\\nsame rows: true\\nsettings kept: true\\nrow count: 4 mean score: 0.33 threshold: 0.7\\nid score note\\ns1 0.9 good\\ns2 0.0 none\\ns3 0.0 check\\ns4 0.4 none\\nnumpy: [0.9, 0.0, 0.0, 0.4]}}",
    "expected": "ids: ['s1', 's2', 's3', 's4']\nscores: [0.9, 0.0, 0.0, 0.4]\nnotes: ['good', 'none', 'check', 'none']\nfilled scores: 2\nloaded count: 4\nsame rows: true\nsettings kept: true\nrow count: 4 mean score: 0.33 threshold: 0.7\nid score note\ns1 0.9 good\ns2 0.0 none\ns3 0.0 check\ns4 0.4 none\nnumpy: [0.9, 0.0, 0.0, 0.4]",
    "require": {
      "re": /(?=[\s\S]*for r in data\["records"\]:)(?=[\s\S]*score = r\.get\("score"\))(?=[\s\S]*filled_scores \+= 1)(?=[\s\S]*json\.dump\(\{"count": len\(tidy\), "rows": tidy, "settings": settings\}, out\))(?=[\s\S]*loaded = json\.load\(out\))(?=[\s\S]*rows == tidy)/,
      "message": "Parse nested settings and four records, clean the rows, round-trip through StringIO JSON and report the checks."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "job load records",
    "ref": {
      "title": "job load records",
      "text": "Project six ties four ideas into one small job: JSON records, a cache, a grey image of a table column and a saved JSON result. Start by loading records from a JSON string into a Pandas table.",
      "code": "raw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_register = json.loads(raw_text)\nrecords = my_register[\"records\"]",
      "line": "Project six ties four ideas into one small job: JSON records, a cache, a grey image of a table…"
    },
    "lesson": {
      "lead": "Project six ties four ideas into one small job: JSON records, a cache, a grey image of a table column and a saved JSON result. Start by loading records from a JSON string into a Pandas table.",
      "steps": [
        "Make JSON text with settings and four records with x and y.",
        "Parse it with json.loads and build a DataFrame from the records.",
        "Print the record count, shape, columns, sums, table and NumPy list."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_ledger = json.loads(raw_text)\nrecords = my_ledger[\"records\"]\nmy_roster = pd.DataFrame(records)\nprint(\"records:\", len(records))\nprint(\"shape:\", my_roster.shape)\nprint(\"columns:\", list(my_roster.columns))\nprint(\"sum x:\", int(my_roster[\"x\"].sum()), \"sum y:\", int(my_roster[\"y\"].sum()))\nprint(my_roster.to_string(index=False))\nprint(\"numpy:\", my_roster[\"x\"].to_numpy().tolist())\nplt.close(\"all\")",
      "tip": "The records list becomes a table with four rows and three columns: id, x and y. sum x is 20 and sum y is 11.",
      "output": "records: 4\nshape: (4, 3)\ncolumns: ['id', 'x', 'y']\nsum x: 20 sum y: 11\nid  x  y\nr1  2  3\nr2  4  1\nr3  6  5\nr4  8  2\nnumpy: [2, 4, 6, 8]"
    },
    "task": "Set {{v:raw_text}} to JSON text with settings rows {{n:2}}, cols {{n:2}} and threshold {{n:11}}, and four records: {{s:\"r1\"}} x {{n:3}} y {{n:1}}, {{s:\"r2\"}} x {{n:5}} y {{n:2}}, {{s:\"r3\"}} x {{n:7}} y {{n:4}}, and {{s:\"r4\"}} x {{n:9}} y {{n:6}}. Parse it and make a Pandas table of the records. Print the record count, the shape, the column list, the x and y sums, the table and the NumPy x values. Required output:\n{{out:records: 4\\nshape: (4, 3)\\ncolumns: ['id', 'x', 'y']\\nsum x: 24 sum y: 13\\nid x y\\nr1 3 1\\nr2 5 2\\nr3 7 4\\nr4 9 6\\nnumpy: [3, 5, 7, 9]}}",
    "expected": "records: 4\nshape: (4, 3)\ncolumns: ['id', 'x', 'y']\nsum x: 24 sum y: 13\nid x y\nr1 3 1\nr2 5 2\nr3 7 4\nr4 9 6\nnumpy: [3, 5, 7, 9]",
    "hint": "json.loads gives a dict; records is the list under the records key. pd.DataFrame turns that list of dicts into a table with id, x and y columns.",
    "require": {
      "re": /(?=[\s\S]*raw_text = json\.dumps\(\{"settings": \{"rows": 2, "cols": 2, "threshold": 11\})(?=[\s\S]*df = pd\.DataFrame\(records\))(?=[\s\S]*int\(df\["x"\]\.sum\(\)\))(?=[\s\S]*df\["x"\]\.to_numpy\(\)\.tolist\(\))/,
      "message": "Load records from JSON, make a DataFrame and print its shape, columns, sums and NumPy x list."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "job cache summary",
    "ref": {
      "title": "job cache summary",
      "text": "Add a cache to the job. Write cached_total(frame, key) that adds x and y sums on a miss and returns the stored value on a hit.",
      "code": "raw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_sketch = pd.DataFrame(json.loads(raw_text)[\"records\"])\ncache = {}",
      "line": "Add a cache to the job"
    },
    "lesson": {
      "lead": "Add a cache to the job. Write cached_total(frame, key) that adds x and y sums on a miss and returns the stored value on a hit. Count both hits and misses and call it twice with the same key.",
      "steps": [
        "Load the records into a DataFrame.",
        "Write cached_total(frame, key) with a cache dict and stats counters.",
        "Call it twice, print the total, same check, hits, misses, keys and a direct NumPy check."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_dossier = pd.DataFrame(json.loads(raw_text)[\"records\"])\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef cached_total(frame, key):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    value = int(frame[\"x\"].sum() + frame[\"y\"].sum())\n    cache[key] = value\n    return value\nmy_chart = cached_total(my_dossier, \"sum_xy\")\nsecond = cached_total(my_dossier, \"sum_xy\")\nprint(\"total:\", my_chart)\nprint(\"same:\", my_chart == second)\nprint(\"hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nprint(\"keys:\", sorted(cache.keys()))\nprint(\"numpy direct:\", int(my_dossier[\"x\"].to_numpy().sum() + my_dossier[\"y\"].to_numpy().sum()))\nprint(pd.DataFrame({\"key\": [\"sum_xy\"], \"value\": [my_chart]}).to_string(index=False))\nplt.close(\"all\")",
      "tip": "The total is 20 + 11 = 31. The second call hits the cache, so hits is one and misses is one, and the direct NumPy sum agrees.",
      "output": "total: 31\nsame: True\nhits: 1 misses: 1\nkeys: ['sum_xy']\nnumpy direct: 31\n   key  value\nsum_xy     31"
    },
    "task": "Set {{v:raw_text}} to JSON text with settings rows {{n:2}}, cols {{n:2}} and threshold {{n:12}}, and four records: {{s:\"r1\"}} x {{n:3}} y {{n:1}}, {{s:\"r2\"}} x {{n:5}} y {{n:2}}, {{s:\"r3\"}} x {{n:7}} y {{n:4}}, and {{s:\"r4\"}} x {{n:9}} y {{n:6}}. Set an empty cache, hit and miss counters, and write {{fn:cached_total}} for a frame and key: on a hit add one to hits and return the stored value; on a miss add one to misses and store the sum of both column totals. Call it twice with key {{s:\"sum_xy\"}}. Print the total, whether both calls match, hits and misses, the sorted cache keys, the NumPy direct sum and a one-row table with the key and value. Required output:\n{{out:total: 37\\nsame: true\\nhits: 1 misses: 1\\nkeys: ['sum_xy']\\nnumpy direct: 37\\nkey value\\nsum_xy 37}}",
    "expected": "total: 37\nsame: true\nhits: 1 misses: 1\nkeys: ['sum_xy']\nnumpy direct: 37\nkey value\nsum_xy 37",
    "hint": "The miss branch adds the x sum and the y sum and stores one integer under the key. The second call hits and returns the same value.",
    "require": {
      "re": /(?=[\s\S]*def cached_total\(frame, key\):)(?=[\s\S]*value = int\(frame\["x"\]\.sum\(\) \+ frame\["y"\]\.sum\(\)\))(?=[\s\S]*first = cached_total\(df, "sum_xy"\))(?=[\s\S]*second = cached_total\(df, "sum_xy"\))(?=[\s\S]*np\.array\(\[direct\]\)\.sum\(\))/,
      "message": "Cache the sum of x and y for the records table and call the helper twice with the same key."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "job grey image",
    "ref": {
      "title": "job grey image",
      "text": "Make a grey image from one table column. Take the x values, reshape them into a 2 by 2 grid, scale them to the 0 to 255 byte range and threshold at 128.",
      "code": "raw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_grid = pd.DataFrame(json.loads(raw_text)[\"records\"])\ngrid = my_grid[\"x\"].to_numpy(dtype=float).reshape(2, 2)",
      "line": "Make a grey image from one table column"
    },
    "lesson": {
      "lead": "Make a grey image from one table column. Take the x values, reshape them into a 2 by 2 grid, scale them to the 0 to 255 byte range and threshold at 128. Draw both panels, save the figure to memory and close it.",
      "steps": [
        "Load the records into a DataFrame and reshape the x column into 2 by 2.",
        "Scale to uint8 bytes and threshold at 128.",
        "Draw grey and binary panels, save to BytesIO, close and print the image report."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_blueprint = pd.DataFrame(json.loads(raw_text)[\"records\"])\ngrid = my_blueprint[\"x\"].to_numpy(dtype=float).reshape(2, 2)\nimage = (grid / grid.max() * 255).astype(np.uint8)\nbinary = (image >= 128).astype(int)\nfig, axes = plt.subplots(1, 2, figsize=(6, 3))\naxes[0].imshow(image, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Grey x grid\")\naxes[0].set_xticks([])\naxes[0].set_yticks([])\naxes[1].imshow(binary, cmap=\"gray\", vmin=0, vmax=1)\naxes[1].set_title(\"Threshold\")\naxes[1].set_xticks([])\naxes[1].set_yticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"grid:\", grid.tolist())\nprint(\"image:\", image.tolist())\nprint(\"shape:\", image.shape, \"dtype:\", image.dtype)\nprint(\"on pixels:\", int(binary.sum()))\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(pd.DataFrame(image).to_string(index=False))\nprint(\"numpy mean:\", round(float(image.mean()), 2))\nplt.close(\"all\")",
      "tip": "The x values 2, 4, 6, 8 become the grid [[2, 4], [6, 8]]. Scaling by the maximum 8 gives [[63, 127], [191, 255]], and two pixels pass the cutoff of 128.",
      "output": "grid: [[2.0, 4.0], [6.0, 8.0]]\nimage: [[63, 127], [191, 255]]\nshape: (2, 2) dtype: uint8\non pixels: 2\nsaved: True\n  0   1\n 63 127\n191 255\nnumpy mean: 159.0"
    },
    "task": "Set {{v:raw_text}} to JSON text with settings rows {{n:2}}, cols {{n:2}} and threshold {{n:11}}, and four records: {{s:\"r1\"}} x {{n:3}} y {{n:1}}, {{s:\"r2\"}} x {{n:5}} y {{n:2}}, {{s:\"r3\"}} x {{n:7}} y {{n:4}}, and {{s:\"r4\"}} x {{n:9}} y {{n:6}}. Set {{v:grid}} to column {{s:\"x\"}} as floats reshaped to a {{n:2}} by {{n:2}} grid. Scale it to bytes with {{fn:np.uint8}} after dividing by the maximum and multiplying by {{n:255}}, then threshold at {{n:128}} into zeros and ones. Draw both the scaled image and the binary image as two side-by-side grey panels with {{fn:ax.imshow}}, remove ticks, save the figure as PNG into an in-memory buffer and close it. Print the grid list, the image list, the shape and dtype, the on-pixel count, the saved flag, a table of the binary array and the NumPy image mean. Required output:\n{{out:grid: [[3.0, 5.0], [7.0, 9.0]]\\nimage: [[85, 141], [198, 255]]\\nshape: (2, 2) dtype: uint8\\non pixels: 3\\nsaved: true\\n0 1\\n0 1\\n1 1\\nnumpy mean: 169.8}}",
    "expected": "grid: [[3.0, 5.0], [7.0, 9.0]]\nimage: [[85, 141], [198, 255]]\nshape: (2, 2) dtype: uint8\non pixels: 3\nsaved: true\n0 1\n0 1\n1 1\nnumpy mean: 169.8",
    "hint": "Divide the grid by its maximum and multiply by 255 to reach the byte range. astype with np.uint8 stores bytes. Threshold at 128 for the binary panel and close the figure after saving.",
    "require": {
      "re": /(?=[\s\S]*grid = df\["x"\]\.to_numpy\(dtype=float\)\.reshape\(2, 2\))(?=[\s\S]*image = \(grid \/ grid\.max\(\) \* 255\)\.astype\(np\.uint8\))(?=[\s\S]*binary = \(image >= 128\)\.astype\(int\))(?=[\s\S]*fig, axes = plt\.subplots\(1, 2, figsize=\(6, 3\)\))(?=[\s\S]*fig\.savefig\(buf, format="png"\))(?=[\s\S]*plt\.close\(fig\))/,
      "message": "Reshape the x column to a 2 by 2 grid, scale to bytes, threshold, draw two panels, save the figure and report the facts."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "job save result",
    "ref": {
      "title": "job save result",
      "text": "Save the job result as JSON in StringIO. The result dict holds the row count, hit count, image shape, number of on pixels, column sums and the cached total.",
      "code": "raw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmain_widget = pd.DataFrame(json.loads(raw_text)[\"records\"])\ncache = {}",
      "line": "Save the job result as JSON in StringIO"
    },
    "lesson": {
      "lead": "Save the job result as JSON in StringIO. The result dict holds the row count, hit count, image shape, number of on pixels, column sums and the cached total. Read it back and check that every field matches.",
      "steps": [
        "Load the records, cache the total and make the grey image of x.",
        "Build the result dict and dump it into StringIO with sort_keys=True.",
        "Read it back and print the result, equality, field values, bytes, table and NumPy list."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = json.dumps({\"settings\": {\"rows\": 2, \"cols\": 2, \"threshold\": 12}, \"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}, {\"id\": \"r2\", \"x\": 4, \"y\": 1}, {\"id\": \"r3\", \"x\": 6, \"y\": 5}, {\"id\": \"r4\", \"x\": 8, \"y\": 2}]})\nmy_plate = pd.DataFrame(json.loads(raw_text)[\"records\"])\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef cached_total(frame, key):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    my_sheet = int(frame[\"x\"].sum() + frame[\"y\"].sum())\n    cache[key] = my_sheet\n    return my_sheet\ntotal = cached_total(my_plate, \"sum_xy\")\nagain = cached_total(my_plate, \"sum_xy\")\ngrid = my_plate[\"x\"].to_numpy(dtype=float).reshape(2, 2)\nimage = (grid / grid.max() * 255).astype(np.uint8)\nbinary = (image >= 128).astype(int)\nresult = {\"count\": len(my_plate), \"hits\": stats[\"hits\"], \"image_shape\": list(image.shape), \"on_pixels\": int(binary.sum()), \"sum_x\": int(my_plate[\"x\"].sum()), \"sum_y\": int(my_plate[\"y\"].sum()), \"total\": int(total)}\nout = io.StringIO()\njson.dump(result, out, sort_keys=True)\nwritten = out.getvalue()\nout.seek(0)\nback = json.load(out)\nprint(\"result:\", back)\nprint(\"same:\", back == result and total == again)\nprint(\"total:\", back[\"total\"], \"sum_x:\", back[\"sum_x\"], \"sum_y:\", back[\"sum_y\"])\nprint(\"image shape:\", back[\"image_shape\"], \"on pixels:\", back[\"on_pixels\"])\nprint(\"bytes:\", len(written.encode(\"utf-8\")))\nprint(pd.DataFrame([back]).to_string(index=False))\nprint(\"numpy:\", np.array([back[\"sum_x\"], back[\"sum_y\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The saved JSON holds every number from the job, including the cached total 31 and the image shape [2, 2]. The loaded dict equals the original result.",
      "output": "result: {'count': 4, 'hits': 1, 'image_shape': [2, 2], 'on_pixels': 2, 'sum_x': 20, 'sum_y': 11, 'total': 31}\nsame: True\ntotal: 31 sum_x: 20 sum_y: 11\nimage shape: [2, 2] on pixels: 2\nbytes: 101\n count  hits image_shape  on_pixels  sum_x  sum_y  total\n     4     1      [2, 2]          2     20     11     31\nnumpy: [20, 11]"
    },
    "task": "Set {{v:raw_text}} to JSON text with settings threshold {{n:12}} and four records: {{s:\"r1\"}} x {{n:2}} y {{n:5}}, {{s:\"r2\"}} x {{n:4}} y {{n:1}}, {{s:\"r3\"}} x {{n:6}} y {{n:3}}, and {{s:\"r4\"}} x {{n:8}} y {{n:2}}. Load the table, cache the sum of x and y under key {{s:\"sum_xy\"}} and call the cache twice. Make a {{n:2}} by {{n:2}} grey image from the x column scaled to bytes and threshold at {{n:128}}. Build a result dict with count, hits, image shape as a list, on-pixel count, x sum, y sum and cached total. Write it as JSON into a StringIO buffer, seek back and load it. Print the result dict, whether loaded equals result, the total and both sums, the image shape and on pixels, the saved byte count, a one-row table of the result and the NumPy cached total. Required output:\n{{out:result: {'count': 4, 'hits': 1, 'image_shape': [2, 2], 'on_pixels': 2, 'sum_x': 20, 'sum_y': 11, 'total': 31}\\nsame: true\\ntotal: 31 sum x: 20 sum y: 11\\nimage shape: [2, 2] on pixels: 2\\nbytes: 101\\ncount hits image_shape on_pixels sum_x sum_y total\\n4 1 [2, 2] 2 20 11 31\\nnumpy total: 31}}",
    "expected": "result: {'count': 4, 'hits': 1, 'image_shape': [2, 2], 'on_pixels': 2, 'sum_x': 20, 'sum_y': 11, 'total': 31}\nsame: true\ntotal: 31 sum x: 20 sum y: 11\nimage shape: [2, 2] on pixels: 2\nbytes: 101\ncount hits image_shape on_pixels sum_x sum_y total\n4 1 [2, 2] 2 20 11 31\nnumpy total: 31",
    "hint": "Call the cached total twice so hits is one. Scale the x column grid to bytes by dividing by its max and multiplying by 255. Save the result dict to StringIO, seek to zero and load it back before checking every field.",
    "require": {
      "re": /def\s+cached_total\s*\(frame,\s*key\)[\s\S]*cached_total\(\s*df,\s*["']sum_xy["']\s*\)[\s\S]*astype\(np\.uint8\)[\s\S]*json\.dump[\s\S]*json\.load/,
      "message": "Cache the total, build and threshold a grey image, save the result dict as JSON in memory, read it back and print the summary."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "projects VII exit",
    "ref": {
      "title": "job exit",
      "text": "The exit job loads JSON records, caches the x plus y total, makes a grey image of x, thresholds it and saves the summed result as JSON.",
      "code": "raw_text = '{\"records\": [{\"id\": \"r1\", \"x\": 2, \"y\": 3}]}'\ndata = json.loads(raw_text)\nprint(\"records:\", len(data[\"records\"]))",
      "line": "The exit job loads JSON records, caches the x plus y total, makes a grey image of x,…"
    },
    "intro": "Whole-unit project: run the six Projects VII ideas in one program: search, picture, number guess game, typed rows, JSON records and the end job.",
    "task": "Run the whole Projects VII job in one program. For the search project, use docs {{s:\"[warm soup on a cold day, fresh bread smells good, soup and bread for lunch, cold wind and warm tea]\"}} with query {{s:\"bread lunch\"}}; score with rare-word weights and print the best doc id, its score and its shared words. For the picture project, set a {{n:2}} by {{n:3}} grid {{s:\"[[10, 140, 220], [80, 160, 240]]\"}} as {{s:\"uint8\"}}, flip it left to right, threshold at {{n:128}}, draw a bar of the on and off pixel counts, save the figure to memory and close it, then print the image shape, the flipped first row, the on pixels and the saved flag. For the number guess game, set secret {{n:73}} and guesses {{s:\"[50, 75, 50, 70, 73]\"}} with a guess cache; print each guess result, the win line and the final tries, hits and misses. For the typed pipeline, define a typed {{v:Row}}, {{fn:check_row}} raising {{v:ValueError}} for a negative or non-number x, {{fn:keep_good}} and {{fn:mean_x}}; build rows {{s:\"p\"}} with x {{n:2.0}} y {{n:1.0}}, {{s:\"q\"}} with x {{n:-1.0}} y {{n:2.0}}, {{s:\"r\"}} with x {{n:6.0}} y {{n:3.0}} and {{s:\"s\"}} with x {{n:4.0}} y {{n:4.0}}, then print kept count, refused count and mean x. For the JSON tool, parse records {{s:\"r1\"}} with x {{n:2}} y {{n:5}} score {{n:0.75}} note {{s:\"ok\"}}, {{s:\"r2\"}} with x {{n:4}} y {{n:3}} and no score or note, {{s:\"r3\"}} with x {{n:6}} y {{n:9}} score null and empty note, and {{s:\"r4\"}} with x {{n:8}} y {{n:1}} and no score or note; fill missing scores with {{n:0.0}} and missing notes with {{s:\"none\"}} and print the filled score count and tidy ids. For the final job, cache the x plus y total from the four x and y pairs under key {{s:\"sum_xy\"}} with hit and miss counters, make a grey {{n:2}} by {{n:2}} image from the x values scaled to bytes, threshold at {{n:128}}, build a result dict with count, hits, image shape as a list, on pixels, x sum, y sum and total, write it as JSON into a StringIO buffer, seek back and load it, then print whether it matches, the byte count, the total, the threshold from settings {{s:\"0.5\"}}, and the NumPy max step count from slow and fast duplicate searches on data {{s:\"[3, 7, 1, 9, 4, 7]\"}} using list length checks and set checks. Required output:\n{{out:search best: 2 score: 1.5 shared: bread lunch\\nimage shape: (2, 3) first row: [220, 140, 10] on pixels: 4 saved figure: true\\n50 -> higher\\n75 -> lower\\n50 -> already tried, the hint was higher\\n70 -> higher\\n73 -> you win!\\ntries: 4 hits: 1 misses: 4\\ntyped kept: 3 refused: 1 mean x: 4.0\\njson filled scores: 3 tidy ids: ['r1', 'r2', 'r3', 'r4']\\nresult same: true bytes: 145 total: 38 threshold: 0.5\\nnumpy max steps: 15}}",
    "expected": "search best: 2 score: 1.5 shared: bread lunch\nimage shape: (2, 3) first row: [220, 140, 10] on pixels: 4 saved figure: true\n50 -> higher\n75 -> lower\n50 -> already tried, the hint was higher\n70 -> higher\n73 -> you win!\ntries: 4 hits: 1 misses: 4\ntyped kept: 3 refused: 1 mean x: 4.0\njson filled scores: 3 tidy ids: ['r1', 'r2', 'r3', 'r4']\nresult same: true bytes: 145 total: 38 threshold: 0.5\nnumpy max steps: 15",
    "require": {
      "re": /(?=[\s\S]*weights = \{word: round\(1 \/ count, 2\) for word, count in freq\.items\(\)\})(?=[\s\S]*flipped = np\.flip\(grid, axis=1\))(?=[\s\S]*fig\.savefig\(buf, format="png"\))(?=[\s\S]*if guess in cache:)(?=[\s\S]*if not won:)(?=[\s\S]*class Row\(TypedDict\):)(?=[\s\S]*def check_row\(row: Row\) -> None:)(?=[\s\S]*def cached_total\(frame, key\):)(?=[\s\S]*job_grid = job\["x"\]\.to_numpy\(dtype=float\)\.reshape\(2, 2\))(?=[\s\S]*json\.dump\(\{"result": result, "settings": settings\}, out\))(?=[\s\S]*seen_set = set\(\))/,
      "message": "Run the whole unit: search ranking, flipped and threshold picture saved to memory, the number guess game, typed row checks, JSON tidy rows and the end job with a saved result and NumPy step check."
    }
  }
];
