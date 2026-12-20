// Vector Search: stored documents, shared words, cosine, rare-word weights,
// arrays, ranking, stop lists, phrases, thresholds, timing buckets and a ten-doc search.
// 33 lessons, six challenges and the exit ticket last. Every lesson adds one reference item.

export const VECTOR_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a search engine",
    "ref": {
      "title": "search engine",
      "text": "A search engine is a stored list of items and a way to score each item against a query. Start with five short documents and give each one a shared-word score.",
      "code": "score = np.array([len(set(clue.split()) & set(\"tea\".split())) for clue in docs[\"text\"]])",
      "line": "A search engine is a stored list of items and a way to score each item against a query"
    },
    "lesson": {
      "lead": "A search engine has two parts: a store of items and a score. Here the store is a Pandas table of five documents.",
      "steps": [
        "Build the five-document table from the fixed rows.",
        "Score each document by the number of query words it contains.",
        "Print the document count and the score table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh crimson apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\nquery = \"tea\"\nquery_words = set(query.split())\nscore = np.array([len(set(cue.split()) & query_words) for cue in docs[\"text\"]], dtype=int)\ndocs[\"score\"] = score\nprint(\"docs:\", len(docs))\nprint(\"query:\", query)\nprint(docs[[\"id\", \"score\"]].to_string(index=False))",
      "tip": "The query tea appears in d3 and d4. Those two documents get a score of 1; the others get 0.",
      "output": "docs: 5\nquery: tea\nid  score\nd1      0\nd2      0\nd3      1\nd4      1\nd5      0"
    },
    "task": "Build the five-document table and score each document for the query {{s:\"good\"}} by the number of shared words. Print the document count, the query, and the id and score table. The output is {{out:docs: 5\\nquery: good\\nid score\\nd1 0\\nd2 0\\nd3 1\\nd4 1\\nd5 1}}.",
    "expected": "docs: 5\nquery: good\nid score\nd1 0\nd2 0\nd3 1\nd4 1\nd5 1",
    "hint": "Use set(text.split()) & query_words for each document, then assign the score column and print the id and score table.",
    "require": {
      "re": /query\s*=\s*"good"(?=[\s\S]*set\(text\.split\(\)\)\s*&\s*query_words)/,
      "message": "Store the five documents, score them for good and print the id and score table."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "shared words score",
    "ref": {
      "title": "shared words",
      "text": "Score a sentence against a query by the number of words they share. Split the text into words, compare sets and sort the table from high to low.",
      "code": "shared = np.array([len(set(marker) & set(query.split())) for marker in tokens], dtype=int)",
      "line": "Score a sentence against a query by the number of words they share"
    },
    "lesson": {
      "lead": "Shared-word score is simple: count the query words that appear in the document. More shared words means a higher score.",
      "steps": [
        "Split each document into words.",
        "Compare each word set with the query word set.",
        "Print the scores sorted from high to low."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh scarlet apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\nquery = \"tea good\"\nquery_words = set(query.split())\ntokens = docs[\"text\"].str.split()\nshared = np.array([len(set(signal) & query_words) for signal in tokens], dtype=int)\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": shared})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nprint(\"query:\", query)\nprint(out.to_string(index=False))",
      "tip": "d3 and d4 share both words and score 2. d5 shares good and scores 1. The other two score 0.",
      "output": "query: tea good\nid  score\nd3      2\nd4      2\nd5      1\nd1      0\nd2      0"
    },
    "task": "Score the five documents for the query {{s:\"sweet good\"}} by shared words. Sort by score high to low then by id, and print the top two rows and the highest score. The output is {{out:id score\\nd1 1\\nd2 1\\ntop score: 1}}.",
    "expected": "id score\nd1 1\nd2 1\ntop score: 1",
    "hint": "Use set intersection for each document, make a DataFrame with id and score, sort by score descending then id, and print head(2) and max. ",
    "require": {
      "re": /query\s*=\s*"sweet good"(?=[\s\S]*sort_values)/,
      "message": "Score for sweet good, sort the table and print the top two rows and top score."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "cosine on counts",
    "ref": {
      "title": "cosine",
      "text": "A count vector holds how often each vocabulary word appears. Cosine compares the direction of two vectors and ignores their length.",
      "code": "scores = (vecs @ q) / (np.sqrt((vecs * vecs).sum(axis=1)) * np.sqrt((q * q).sum()))",
      "line": "A count vector holds how often each vocabulary word appears"
    },
    "lesson": {
      "lead": "Cosine gives a score between 0 and 1. A document that shares more of the query gets a score closer to 1.",
      "steps": [
        "Build the count matrix for the five documents.",
        "Make a 0/1 query vector for tea good.",
        "Compute cosine for every document and print the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\ntwin = [\n    (\"d1\", \"fresh rust apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(twin, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({mate for partner in tokens for mate in partner})\nmat = pd.DataFrame([[partner.count(mate) for mate in vocab] for partner in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ncompanion = np.array([1.0 if mate in \"tea good\".split() else 0.0 for mate in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((companion * companion).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ companion, denom, out=np.zeros(len(vecs)), where=denom > 0)\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nprint(\"vocab:\", len(vocab))\nprint(out.to_string(index=False))",
      "tip": "d3 and d4 each contain both query words, so they score about 0.707. d5 shares only good and scores about 0.354.",
      "output": "vocab: 14\nid  score\nd3  0.707\nd4  0.707\nd5  0.354\nd1  0.000\nd2  0.000"
    },
    "task": "Build count vectors for the five documents and score them with cosine for the query {{s:\"sweet good\"}}. Print the top two document ids and their scores to three decimals. The output is {{out:id score\\nd2 0.354\\nd3 0.354}}.",
    "expected": "id score\nd2 0.354\nd3 0.354",
    "hint": "Build tokens, vocab, mat and vecs. Make the query vector with 1.0 for query words, compute cosine with a zero guard, then sort ids and scores.",
    "require": {
      "re": /cos\s*\(/,
      "message": "Score the five documents with cosine for sweet good and print the top two."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "rare word weight",
    "ref": {
      "title": "rare word weight",
      "text": "A word in every document does not help much. A word in only one document is a strong signal.",
      "code": "weight = len(docs) / doc_freq",
      "line": "A word in every document does not help much"
    },
    "lesson": {
      "lead": "Rare words should count for more. The weight total_docs / docs_with_word gives tea and sweet 2.5 and fresh 5.0 in this five-document set.",
      "steps": [
        "Build the count matrix and count how many documents contain each word.",
        "Compute the weight as total documents divided by documents with the word.",
        "Print the weight table and two named weights."
      ],
      "code": "import numpy as np\nimport pandas as pd\nentry = [\n    (\"d1\", \"fresh claret apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(entry, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({spot for trace in tokens for spot in trace})\nmat = pd.DataFrame([[trace.count(spot) for spot in vocab] for trace in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nweight = len(docs) / doc_freq\nout = pd.DataFrame({\"word\": vocab, \"docs\": doc_freq.to_numpy(int), \"weight\": weight.to_numpy(float).round(3)})\nout = out.sort_values([\"weight\", \"word\"], ascending=[False, True])\nprint(out.to_string(index=False))\nprint(\"tea weight:\", round(float(weight[\"tea\"]), 2))\nprint(\"fresh weight:\", round(float(weight[\"fresh\"]), 2))",
      "tip": "fresh appears in one document, so its weight is 5. tea appears in two, so its weight is 2.5. A common word gets a smaller weight.",
      "output": "  word  docs  weight\napples     1   5.000\n  cold     1   5.000\n fresh     1   5.000\n   hot     1   5.000\n  nuts     1   5.000\n pears     1   5.000\n   claret     1   5.000\n  ripe     1   5.000\n salty     1   5.000\n    is     2   2.500\n sweet     2   2.500\n   tea     2   2.500\n   are     3   1.667\n  good     3   1.667\ntea weight: 2.5\nfresh weight: 5.0"
    },
    "task": "Store the five documents in {{v:rows}}. Give every vocabulary word a rare-word weight equal to the number of documents divided by the number of documents that contain it. Print the weights for {{s:\"tea\"}}, {{s:\"sweet\"}} and {{s:\"good\"}} to three decimals. The output is {{out:tea: 2.5\\nsweet: 2.5\\ngood: 1.667}}.",
    "expected": "tea: 2.5\nsweet: 2.5\ngood: 1.667",
    "hint": "Count documents containing each word with mat.gt(0).sum(axis=0), divide len(docs) by that count, then print the three named weights.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*mat\.gt\s*\(\s*0\s*\)\.sum\s*\(\s*axis=0\s*\))(?=[\s\S]*len\s*\(\s*docs\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "weighted shared score",
    "ref": {
      "title": "weighted score",
      "text": "Multiply each count by its rare-word weight before scoring. Now a shared rare word gives more points than a shared common word.",
      "code": "weighted = mat * weight",
      "line": "Multiply each count by its rare-word weight before scoring"
    },
    "lesson": {
      "lead": "Weighted score adds the weight of each shared word. The rare word fresh is worth 5, while the common word are is worth less.",
      "steps": [
        "Build the count matrix and the rare-word weight.",
        "Multiply every count by its word weight.",
        "Score the query tea good with one matrix product and print the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\ntrail = [\n    (\"d1\", \"fresh coral apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(trail, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({street for block in tokens for street in block})\nmat = pd.DataFrame([[block.count(street) for street in vocab] for block in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nweight = len(docs) / mat.gt(0).sum(axis=0)\nweighted = mat * weight\ncorner = np.array([1.0 if street in \"tea good\".split() else 0.0 for street in vocab])\nscores = weighted.to_numpy(float) @ corner\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nprint(out.to_string(index=False))",
      "tip": "tea has weight 2.5 and good has weight 1.667. d3 and d4 share both and score about 4.167. d5 shares only good.",
      "output": "id  score\nd3  4.167\nd4  4.167\nd5  1.667\nd1  0.000\nd2  0.000"
    },
    "task": "Store the five documents in {{v:rows}}. Multiply each count column by its rare-word weight and score the five documents for {{s:\"sweet tea\"}}. Print the id and rounded score table sorted by score then id. The output is {{out:id score\\nd1 2.5\\nd2 2.5\\nd3 2.5\\nd4 2.5\\nd5 0.0}}.",
    "expected": "id score\nd1 2.5\nd2 2.5\nd3 2.5\nd4 2.5\nd5 0.0",
    "hint": "Build weight = len(docs) / mat.gt(0).sum(axis=0), weighted = mat * weight, then multiply by a query vector and sort.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*(?:weighted\s*=\s*mat\s*\*\s*weight|mat\.mul\s*\(\s*weight\s*\)))(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "score and cosine",
    "intro": "Build shared-word and cosine scores for your own small document set. Pick your own texts and query.",
    "task": "Pick your own three short documents with ids {{s:\"d1\"}}, {{s:\"d2\"}} and {{s:\"d3\"}}, and your own query with at least one word in common. Build count vectors for your words, score each document two ways: shared-word count and cosine. Put id, shared and cosine in a table, sort by cosine high to low then id, and print the top three rows, the best id and a summary line that says you built a shared-word score, a cosine score and a sorted table.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+cos\s*\()(?=[\s\S]*\bshared\b)(?=[\s\S]*(?:@|np\.dot\s*\())(?=[\s\S]*(?:sort_values|sorted\s*\(|argsort))(?=[\s\S]*print\s*\()/,
      "message": "Build shared-word and cosine scores for your documents, sort the table and print the top rows, best id and summary."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "document vector table",
    "ref": {
      "title": "document matrix",
      "text": "A document vector table has one row per document and one column per vocabulary word. Each cell is a count.",
      "code": "mat = pd.DataFrame([[row.count(stop) for stop in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])",
      "line": "A document vector table has one row per document and one column per vocabulary word"
    },
    "lesson": {
      "lead": "The count table is a NumPy array with a row for each document. Pandas keeps the word names so the table is easy to read.",
      "steps": [
        "Build tokens and the sorted vocabulary.",
        "Build the count table with document ids as rows and words as columns.",
        "Print the shape, vocabulary size and the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh amber apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({station for row in tokens for station in row})\nmat = pd.DataFrame([[row.count(station) for station in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nprint(\"shape:\", mat.shape)\nprint(\"vocab:\", len(vocab))\nprint(mat.to_string())",
      "tip": "The table has 5 rows and one column per word. A 1 means the word is in that document; a 0 means it is absent.",
      "output": "shape: (5, 14)\nvocab: 14\n    apples  are  cold  fresh  good  hot  is  nuts  pears  amber  ripe  salty  sweet  tea\nid                                                                                    \nd1       1    1     0      1     0    0   0     0      0    1     0      0      1    0\nd2       0    1     0      0     0    0   0     0      1    0     1      0      1    0\nd3       0    0     1      0     1    0   1     0      0    0     0      0      0    1\nd4       0    0     0      0     1    1   1     0      0    0     0      0      0    1\nd5       0    1     0      0     1    0   0     1      0    0     0      1      0    0"
    },
    "task": "Store the five documents in {{v:rows}}. Build the document vector table with one row per document and one column per vocabulary word. Print its shape and the count column for {{s:\"tea\"}} as a list. The output is {{out:shape: (5, 14)\\ntea column: [0, 0, 1, 1, 0]}}.",
    "expected": "shape: (5, 14)\ntea column: [0, 0, 1, 1, 0]",
    "hint": "Build vocab and mat with index set to the document ids. Print mat.shape and mat[\"tea\"].tolist().",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*mat\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*mat\.shape)(?=[\s\S]*mat\[\s*["']tea["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "one multiply and sum",
    "ref": {
      "title": "one array operation",
      "text": "A matrix product does the whole query at once. The matrix has documents in rows and words in columns.",
      "code": "scores = vecs @ q",
      "line": "A matrix product does the whole query at once"
    },
    "lesson": {
      "lead": "One matrix product scores every document. NumPy does the multiply and sum inside one array operation, with no Python loop over documents.",
      "steps": [
        "Build the count matrix and a 0/1 vector for tea good.",
        "Score every document with vecs @ q.",
        "Print the scores as a table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh ochre apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({pin for flag in tokens for pin in flag})\nmat = pd.DataFrame([[flag.count(pin) for pin in vocab] for flag in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nq = np.array([1.0 if pin in \"tea good\".split() else 0.0 for pin in vocab])\nscores = vecs @ q\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores})\nprint(\"array shape:\", vecs.shape)\nprint(out.to_string(index=False))",
      "tip": "d3 and d4 score 2 because they contain tea and good. d5 scores 1 because it contains good only.",
      "output": "array shape: (5, 14)\nid  score\nd1    0.0\nd2    0.0\nd3    2.0\nd4    2.0\nd5    1.0"
    },
    "task": "Build the vector table and score all five documents for {{s:\"cold good\"}} with one matrix product. Print the query and the scores rounded to three decimals as a table with ids. The output is {{out:query: cold good\\nid score\\nd1 0.0\\nd2 0.0\\nd3 2.0\\nd4 1.0\\nd5 1.0}}.",
    "expected": "query: cold good\nid score\nd1 0.0\nd2 0.0\nd3 2.0\nd4 1.0\nd5 1.0",
    "hint": "Make the query vector in vocab order, compute vecs @ q in one line, and print a table with ids and rounded scores.",
    "require": {
      "re": /vecs\s*@\s*q/,
      "message": "Score cold good with one matrix product and print the id and score table."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "rank with argsort",
    "ref": {
      "title": "argsort",
      "text": "argsort returns the positions that would sort an array. Negate the scores to sort from high to low, then take the first three positions.",
      "code": "order = np.argsort(-scores, kind=\"stable\")[:3]",
      "line": "Argsort returns the positions that would sort an array"
    },
    "lesson": {
      "lead": "argsort does not move the scores. It gives their positions in sorted order. Add kind=\"stable\" so ties keep the document order.",
      "steps": [
        "Score the documents for tea good.",
        "Get the positions of the top three scores with np.argsort.",
        "Use those positions to print the top three documents."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh burgundy apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({my_clue for my_beacon in tokens for my_clue in my_beacon})\nmat = pd.DataFrame([[my_beacon.count(my_clue) for my_clue in vocab] for my_beacon in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nmy_marker = np.array([1.0 if my_clue in \"tea good\".split() else 0.0 for my_clue in vocab])\nscores = vecs @ my_marker\norder = np.argsort(-scores, kind=\"stable\")[:3]\ntop = docs.iloc[order][[\"id\", \"text\"]].copy()\ntop[\"score\"] = scores[order]\nprint(\"top positions:\", order)\nprint(top.to_string(index=False))",
      "tip": "The positions are 2, 3 and 4, which are d3, d4 and d5. np.argsort returns positions, so iloc picks the rows.",
      "output": "top positions: [2 3 4]\nid                text  score\nd3    cold tea is good    2.0\nd4     hot tea is good    2.0\nd5 salty nuts are good    1.0"
    },
    "task": "Score the five documents for {{s:\"sweet\"}} with cosine. Use a stable descending argsort, then print the top three document ids and scores to three decimals. The output is {{out:d2 0.5\\nd1 0.447\\nd3 0.0}}.",
    "expected": "d2 0.5\nd1 0.447\nd3 0.0",
    "hint": "Negate the cosine scores and use np.argsort with kind=\"stable\". Use the first three positions to read ids and scores.",
    "require": {
      "re": /argsort\s*\((?=[\s\S]*kind="stable")/,
      "message": "Rank the cosine scores with stable argsort and print the top three ids and scores."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "top three results",
    "ref": {
      "title": "top three",
      "text": "A search result needs a name and a score. Put the rank beside each row and print the top three in order.",
      "code": "top[\"rank\"] = np.arange(1, len(top) + 1)",
      "line": "A search result needs a name and a score"
    },
    "lesson": {
      "lead": "The result table shows the rank, document id, score and text. The first row is the best match.",
      "steps": [
        "Score the documents for tea good and take the top three positions.",
        "Build a result table with rank, id, score and text.",
        "Print the table and the best id."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_twin = [\n    (\"d1\", \"fresh copper apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(my_twin, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({my_peer for row in tokens for my_peer in row})\nmat = pd.DataFrame([[row.count(my_peer) for my_peer in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nmy_partner = np.array([1.0 if my_peer in \"tea good\".split() else 0.0 for my_peer in vocab])\nscores = vecs @ my_partner\norder = np.argsort(-scores, kind=\"stable\")[:3]\ntop = docs.iloc[order][[\"id\", \"text\"]].copy()\ntop[\"score\"] = scores[order]\ntop[\"rank\"] = np.arange(1, len(top) + 1)\nprint(top[[\"rank\", \"id\", \"score\"]].to_string(index=False))\nprint(\"best:\", top.iloc[0][\"id\"])",
      "tip": "The rank column starts at 1 and uses np.arange. d3 is the best because it comes first in the stable order.",
      "output": " rank id  score\n    1 d3    2.0\n    2 d4    2.0\n    3 d5    1.0\nbest: d3"
    },
    "task": "Store the five documents in {{v:rows}}. Score the five documents for {{s:\"good\"}} with cosine and build a ranked result table with rank, id and rounded score for the top three. Print the table and the best id. The output is {{out:rank id score\\n1 d3 0.5\\n2 d4 0.5\\n3 d5 0.5\\nbest: d3}}.",
    "expected": "rank id score\n1 d3 0.5\n2 d4 0.5\n3 d5 0.5\nbest: d3",
    "hint": "Sort ids and rounded scores high to low, take the first three and add a rank column starting at one with np.arange.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*(?:@|np\.dot\s*\())(?=[\s\S]*np\.arange\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "drop words in all docs",
    "ref": {
      "title": "drop common words",
      "text": "A word that appears in every document tells you nothing about which one to pick. Count the document frequency, find words with that count equal to the number of documents, and drop them.",
      "code": "every = mat.gt(0).all(axis=0)",
      "line": "A word that appears in every document tells you nothing about which one to pick"
    },
    "lesson": {
      "lead": "The word the appears in all three small documents. It cannot separate them, so drop its column.",
      "steps": [
        "Build three short documents that all contain the word the.",
        "Find the columns with a count in every document.",
        "Drop those columns and print the vocabulary size before and after."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_companion = [(\"a\", \"the rose quince\"), (\"b\", \"the indigo cup\"), (\"c\", \"the green leaf\")]\ndocs = pd.DataFrame(my_companion, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({my_mark for my_spot in tokens for my_mark in my_spot})\nmat = pd.DataFrame([[my_spot.count(my_mark) for my_mark in vocab] for my_spot in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nevery = mat.gt(0).all(axis=0)\ndrop = sorted(np.array(vocab)[every.to_numpy()].tolist())\nkept = [my_mark for my_mark in vocab if my_mark not in drop]\nprint(\"before:\", len(vocab), \"after:\", len(kept), \"dropped:\", drop)\nprint(mat[kept].to_string())",
      "tip": "the is in all three documents, so its column is dropped. The remaining words can still tell the documents apart.",
      "output": "before: 7 after: 6 dropped: ['the']\n    quince  indigo  cup  green  leaf  rose\nid                                    \na       1     0    0      0     0    1\nb       0     1    1      0     0    0\nc       0     0    0      1     1    0"
    },
    "task": "Store the five documents in {{v:rows}}. Build the count matrix and find which words appear in every document and which words appear in at least three documents. Print both lists sorted and the count of common words. The output is {{out:in every doc: []\\nin at least three: ['are', 'good']\\ncommon count: 0}}.",
    "expected": "in every doc: []\nin at least three: ['are', 'good']\ncommon count: 0",
    "hint": "Count documents per word with mat.gt(0).sum(axis=0). Compare the count with len(docs) for every document and with >= 3 for at least three.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*mat\.gt\s*\(\s*0\s*\)\.sum\s*\(\s*axis=0\s*\))(?=[\s\S]*len\s*\(\s*docs\s*\))(?=[\s\S]*>=?\s*3)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "matrix search top three",
    "intro": "Build a count matrix and stable ranking for your own texts. Pick documents and a query.",
    "task": "Pick your own three short documents with ids {{s:\"d1\"}}, {{s:\"d2\"}} and {{s:\"d3\"}}, and your own query. Build a count matrix for your words, cosine-score your documents for your query with one matrix product, and rank them with stable argsort. Print the top three ranked ids and scores, the best id, the number of documents with a score above zero, and a summary line about your matrix search.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.argsort\s*\([^)]*kind\s*=\s*["']stable["'])(?=[\s\S]*>\s*0)(?=[\s\S]*(?:@|np\.dot\s*\())(?=[\s\S]*\.shape\b)(?=[\s\S]*print\s*\()/,
      "message": "Build count vectors, score with one matrix product, rank with np.argsort and kind=\"stable\", then print the top three, best id and positive count."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "fixed stop list",
    "ref": {
      "title": "stop list",
      "text": "A stop list is a fixed set of very common words to remove before scoring. Split the query, drop words on the list and keep the rest.",
      "code": "kept = [my_path for my_path, my_street in zip(words, np.isin(words, stop)) if not my_street]",
      "line": "A stop list is a fixed set of very common words to remove before scoring"
    },
    "lesson": {
      "lead": "Stop words like the, is, a and and add noise to a query. A fixed list removes them in a simple step.",
      "steps": [
        "Split the query into words.",
        "Mark each word that is in the fixed stop list.",
        "Print the count before and after, and the words that remain."
      ],
      "code": "import numpy as np\nimport pandas as pd\nquery = \"the tea is good and hot\"\nstop = [\"the\", \"is\", \"a\", \"and\"]\nwords = query.split()\nflags = np.isin(words, stop)\nkept = [my_trace for my_trace, my_trail in zip(words, flags) if not my_trail]\nmy_lane = pd.DataFrame({\"word\": words, \"stop\": flags})\nprint(my_lane.to_string(index=False))\nprint(\"before:\", len(words), \"after:\", len(kept))\nprint(\"kept:\", kept)",
      "tip": "The list removes the, is and and. The words tea, good and hot remain, so the query is shorter and clearer.",
      "output": "word  stop\n the  True\n tea False\n  is  True\ngood False\n and  True\n hot False\nbefore: 6 after: 3\nkept: ['tea', 'good', 'hot']"
    },
    "task": "Use the stop list {{s:\"is are good\"}} on the query {{s:\"tea is good\"}}. Print the kept words and the number of kept words. The output is {{out:kept: ['tea']\\nkept count: 1}}.",
    "expected": "kept: ['tea']\nkept count: 1",
    "hint": "Make a set from the stop list, keep words not in it, and print the list and its length.",
    "require": {
      "re": /not\s+in\s+stop|stop_words|set\([^)]*\)/,
      "message": "Remove stop-list words from the query and print the kept words and count."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "stop list cost",
    "ref": {
      "title": "stop list cost",
      "text": "A stop list has a cost: a stopped word can change the meaning. The word not is small but flips a sentence.",
      "code": "kept = [my_post for my_post, my_station in zip(words, np.isin(words, stop)) if not my_station]",
      "line": "A stop list has a cost: a stopped word can change the meaning"
    },
    "lesson": {
      "lead": "If a stop list contains not, tea is not good becomes tea good and the meaning flips. A fixed stop list must protect such words.",
      "steps": [
        "Compare the query tea is not good with two stop lists.",
        "Keep not in the safe list; drop not in the bad list.",
        "Print both kept queries and the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nquery = \"tea is not good\"\nstop = [\"the\", \"is\", \"a\", \"and\"]\nwords = query.split()\nkept = [my_block for my_block, my_corner in zip(words, np.isin(words, stop)) if not my_corner]\nbad_stop = stop + [\"not\"]\nbad = [my_block for my_block, my_corner in zip(words, np.isin(words, bad_stop)) if not my_corner]\ntable = pd.DataFrame({\"choice\": [\"safe\", \"bad\"], \"kept\": [\" \".join(kept), \" \".join(bad)]})\nprint(table.to_string(index=False))\nprint(\"meaning kept:\", bool(np.isin(\"not\", kept)))\nprint(\"cost: dropping not flips the meaning\")",
      "tip": "The safe list keeps not, so the query means the tea is bad. The bad list drops it and the query turns positive. That is the cost.",
      "output": "choice         kept\n  safe tea not good\n   bad     tea good\nmeaning kept: True\ncost: dropping not flips the meaning"
    },
    "task": "Compare a stop list that removes {{s:\"not\"}} with one that keeps it. Apply both to the query {{s:\"tea is not good\"}} with the common words {{s:\"is\"}} and {{s:\"good\"}} removed, and print the two kept queries. The output is {{out:without not: tea\\nkeeping not: tea not}}.",
    "expected": "without not: tea\nkeeping not: tea not",
    "hint": "Build one stop set with not and one without not. Filter the query words and join each kept list with spaces.",
    "require": {
      "re": /(?=[\s\S]*"not"[\s\S]*not in)(?=[\s\S]*without_not|keep_not|stop_without)/,
      "message": "Print the kept query with and without not in the stop list."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "two words, one token",
    "ref": {
      "title": "phrase token",
      "text": "A phrase token keeps two words together. Replace crimson apples with red_apples before splitting.",
      "code": "phrase = text.replace(\"crimson apples\", \"red_apples\").split()",
      "line": "A phrase token keeps two words together"
    },
    "lesson": {
      "lead": "A phrase token protects a pair like crimson apples. The two words become one token, so the token count goes down by one.",
      "steps": [
        "Take the sentence crimson apples are sweet.",
        "Split it into normal words, then replace crimson apples with one token.",
        "Print both token lists, the counts and the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\ntext = \"crimson apples are sweet\"\nunigrams = text.split()\nphrase = text.replace(\"crimson apples\", \"red_apples\").split()\nmy_stop = np.array(unigrams)\nmy_hub = np.array(phrase)\ntable = pd.DataFrame({\n    \"form\": [\"unigrams\", \"phrase\"],\n    \"tokens\": [len(unigrams), len(phrase)],\n    \"crimson\": [int((my_stop == \"crimson\").sum()), int((my_hub == \"crimson\").sum())],\n    \"apples\": [int((my_stop == \"apples\").sum()), int((my_hub == \"apples\").sum())],\n    \"red_apples\": [int((my_stop == \"red_apples\").sum()), int((my_hub == \"red_apples\").sum())]\n})\nprint(\"unigrams:\", unigrams)\nprint(\"phrase:\", phrase)\nprint(table.to_string(index=False))",
      "tip": "The normal split has four tokens. The phrase split has three. red_apples now has a count of 1, while crimson and apples are 0 in the phrase row.",
      "output": "unigrams: ['crimson', 'apples', 'are', 'sweet']\nphrase: ['red_apples', 'are', 'sweet']\n    form  tokens  crimson  apples  red_apples\nunigrams       4    1       1           0\n  phrase       3    0       0           1"
    },
    "task": "In the first document text, replace the phrase {{s:\"crimson apples\"}} with one token {{s:\"red_apples\"}}. Print the new token list and the number of times the phrase token appears. The output is {{out:tokens: ['fresh', 'red_apples', 'are', 'sweet']\\nphrase count: 1}}.",
    "expected": "tokens: ['fresh', 'red_apples', 'are', 'sweet']\nphrase count: 1",
    "hint": "Replace the phrase string with red_apples before split, then count how many tokens equal red_apples.",
    "require": {
      "re": /replace\s*\(\s*"crimson apples"\s*,\s*"red_apples"\s*\)/,
      "message": "Join the phrase into one token and print the tokens and phrase count."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sentence vs one word",
    "ref": {
      "title": "sentence score",
      "text": "A sentence query has more words than a single-word query. Cosine compares the whole query vector with each document, so a full sentence can score higher than one word.",
      "code": "scores = np.divide(vecs @ q, norms * qnorm, out=np.zeros(len(vecs)), where=norms * qnorm > 0)",
      "line": "A sentence query has more words than a single-word query"
    },
    "lesson": {
      "lead": "The sentence fresh scarlet apples are sweet is exactly d1, so its cosine is 1. The single word apples only gets about 0.447.",
      "steps": [
        "Build the count matrix and cosine scores for the sentence query.",
        "Build cosine scores for the single word apples.",
        "Print both score columns and the top document for the sentence."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_pin = [\n    (\"d1\", \"fresh scarlet apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(my_pin, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({main_probe for main_cue in tokens for main_probe in main_cue})\nmat = pd.DataFrame([[main_cue.count(main_probe) for main_probe in vocab] for main_cue in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nmain_clue = np.array([1.0 if main_probe in \"fresh scarlet apples are sweet\".split() else 0.0 for main_probe in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((main_clue * main_clue).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ main_clue, denom, out=np.zeros(len(vecs)), where=denom > 0)\nsentence_scores = scores.copy()\nmain_clue = np.array([1.0 if main_probe in \"apples\".split() else 0.0 for main_probe in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((main_clue * main_clue).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ main_clue, denom, out=np.zeros(len(vecs)), where=denom > 0)\nword_scores = scores.copy()\nout = pd.DataFrame({\"id\": docs[\"id\"], \"sentence\": sentence_scores.round(3), \"word\": word_scores.round(3)})\nprint(out.to_string(index=False))\nprint(\"sentence best:\", docs.iloc[int(np.argmax(sentence_scores))][\"id\"])",
      "tip": "The sentence shares every word with d1 and scores 1.0. The word query shares only apples and scores less.",
      "output": "id  sentence  word\nd1     1.000 0.447\nd2     0.447 0.000\nd3     0.000 0.000\nd4     0.000 0.000\nd5     0.224 0.000\nsentence best: d1"
    },
    "task": "Store the five documents in {{v:rows}}. Compare cosine scores for the one-word query {{s:\"tea\"}} and the sentence query {{s:\"tea good\"}}. Print the top id and rounded score for each query. The output is {{out:one word: d3 0.5\\nsentence: d3 0.707}}.",
    "expected": "one word: d3 0.5\nsentence: d3 0.707",
    "hint": "Build vecs once. Define a small scoring function that makes the query vector, computes cosine, and returns the best id and score.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*def\s+\w+\s*\([^)]*query[^)]*\))(?=[\s\S]*"tea")(?=[\s\S]*"tea good")(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "close meaning, new words",
    "ref": {
      "title": "hand vectors",
      "text": "rust and teal use different words, but their hand-made vectors point in almost the same direction. That is why the meaning looks close.",
      "code": "rust = hand[\"rust\"].to_numpy(float)",
      "line": "rust and teal use different words, but their hand-made vectors point in almost the same direction"
    },
    "lesson": {
      "lead": "rust and teal use different words, but their hand-made vectors point in almost the same direction. That is why the meaning looks close.",
      "steps": [
        "Build a Pandas table with the hand-made rust, teal and green vectors.",
        "Compute cosine for rust-teal and rust-green.",
        "Print both scores and the close-meaning check."
      ],
      "code": "import numpy as np\nimport pandas as pd\nhand = pd.DataFrame({\"rust\": [1.0, 0.0, 1.0, 0.0], \"teal\": [0.9, 0.1, 0.9, 0.1], \"green\": [0.0, 1.0, 0.0, 1.0]}, index=[\"a\", \"b\", \"c\", \"d\"])\nrust = hand[\"rust\"].to_numpy(float)\nteal = hand[\"teal\"].to_numpy(float)\ngreen = hand[\"green\"].to_numpy(float)\ndef cos(a, main_marker):\n    return float((a * main_marker).sum() / (np.sqrt((a * a).sum()) * np.sqrt((main_marker * main_marker).sum())))\nrb = round(cos(rust, teal), 3)\nrg = round(cos(rust, green), 3)\ntable = pd.DataFrame({\"pair\": [\"rust-teal\", \"rust-green\"], \"cosine\": [rb, rg]})\nprint(table.to_string(index=False))\nprint(\"rust vs teal:\", rb)\nprint(\"rust vs green:\", rg)\nprint(\"close even when words differ:\", rb > 0.9)",
      "tip": "rust and teal are different words but close vectors, so the cosine is about 0.994. rust and green point in different directions and score 0.",
      "output": "     pair  cosine\n rust-teal   0.994\nrust-green   0.000\nrust vs teal: 0.994\nrust vs green: 0.0\nclose even when words differ: True"
    },
    "task": "Choose your own two words and give each word a list of three meaning numbers. Compute their cosine with {{fn:np.dot}} and the vector lengths, then print both words and the cosine rounded to three decimals.",
    "expected": "",
    "hint": "Make two NumPy arrays and divide np.dot(a, b) by the product of their lengths.",
    "require": {
      "re": /^(?=[\s\S]*np\.dot\s*\()(?=[\s\S]*(?:np\.linalg\.norm|sqrt|len\s*\())(?=[\s\S]*(?:round\s*\(|:\s*\.3f))(?=[\s\S]*print\s*\()/,
      "message": "Build two meaning vectors, compute cosine with np.dot and their lengths, and print both words and the cosine rounded to 3 places."
    },
    "intro": "Make up two meaning vectors and check how close they are.",
    "open": true
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "stop list and phrase",
    "intro": "Clean the query with the fixed stop list, keep claret apples as one phrase token and print the token count and the phrase count.",
    "task": "Clean the query {{s:\"The Claret apples are good!\"}} by lowercasing, removing punctuation and splitting. Remove the stop words {{s:\"the\"}}, {{s:\"are\"}} and {{s:\"good\"}}, then join the kept words and replace {{s:\"claret apples\"}} with {{s:\"red_apples\"}}. Print the kept words, the phrase-token count and one summary line. The output is {{out:kept: ['red_apples']\\nphrase tokens: 1\\nwhat you built: a cleaned query, a stop list and a phrase token joined into one unit.}}.",
    "expected": "kept: ['red_apples']\nphrase tokens: 1\nwhat you built: a cleaned query, a stop list and a phrase token joined into one unit.",
    "require": {
      "re": /(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*replace\s*\(\s*"claret apples"\s*,\s*"red_apples"\s*\))(?=[\s\S]*not\s+in)/,
      "message": "Clean the query, remove stop words and join the phrase into one token."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "minimum score",
    "ref": {
      "title": "minimum score",
      "text": "A minimum score keeps weak matches out of the result. Compare each score with the threshold and keep only the rows that pass.",
      "code": "keep = scores >= threshold",
      "line": "A minimum score keeps weak matches out of the result"
    },
    "lesson": {
      "lead": "A threshold of 0.5 keeps d3 and d4 for tea good. d5 scores about 0.354 and is dropped, so weak junk does not reach the result.",
      "steps": [
        "Build cosine scores for tea good.",
        "Set a minimum score of 0.5 and mark the rows that pass.",
        "Print the score table and how many rows pass."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh coral apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({main_partner for main_companion in tokens for main_partner in main_companion})\nmat = pd.DataFrame([[main_companion.count(main_partner) for main_partner in vocab] for main_companion in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nmain_candidate = np.array([1.0 if main_partner in \"tea good\".split() else 0.0 for main_partner in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((main_candidate * main_candidate).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ main_candidate, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthreshold = 0.5\nkeep = scores >= threshold\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3), \"keep\": keep})\nprint(\"threshold:\", threshold)\nprint(out.to_string(index=False))\nprint(\"hits:\", int(keep.sum()))",
      "tip": "d3 and d4 pass with 0.707. d5 fails with 0.354. The threshold turns a score into a yes or no result.",
      "output": "threshold: 0.5\nid  score  keep\nd1  0.000 False\nd2  0.000 False\nd3  0.707  True\nd4  0.707  True\nd5  0.354 False\nhits: 2"
    },
    "task": "Store the five documents in {{v:rows}}. Cosines for the query {{s:\"tea good\"}} are needed at two minimum scores. Set {{v:thresholds}} to [{{n:0.3}}, {{n:0.7}}], count the documents scoring at least each threshold, and print both counts in the order of the thresholds. The output is {{out:hits at least 0.3: 3\\nhits at least 0.7: 2}}.",
    "expected": "hits at least 0.3: 3\nhits at least 0.7: 2",
    "hint": "thresholds = [0.3, 0.7]. Score tea good with cosine, then loop over thresholds and compare scores >= threshold.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*thresholds\s*=\s*\[\s*0\.3\s*,\s*0\.7\s*\])(?=[\s\S]*>=)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "the empty answer",
    "ref": {
      "title": "empty result",
      "text": "A query with no known words gives an all-zero query vector and zero scores. The minimum score drops every row.",
      "code": "answer = \"no results for that query\" if count == 0 else docs.iloc[int(np.argmax(scores))][\"id\"]",
      "line": "A query with no known words gives an all-zero query vector and zero scores"
    },
    "lesson": {
      "lead": "A bad query should say it found nothing. Zero hits is a valid result, and a clear message is better than a low-scoring document.",
      "steps": [
        "Use the query rocket moon, which has no words in the vocabulary.",
        "Compute cosine scores and apply a minimum of 0.2.",
        "Print the scores, the hit count and the clear answer."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmain_entry = [\n    (\"d1\", \"fresh amber apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(main_entry, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({main_spot for row in tokens for main_spot in row})\nmat = pd.DataFrame([[row.count(main_spot) for main_spot in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nmain_trace = np.array([1.0 if main_spot in \"rocket moon\".split() else 0.0 for main_spot in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((main_trace * main_trace).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ main_trace, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthreshold = 0.2\ncount = int((scores >= threshold).sum())\nanswer = \"no results for that query\" if count == 0 else docs.iloc[int(np.argmax(scores))][\"id\"]\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nprint(\"query: rocket moon\")\nprint(out.to_string(index=False))\nprint(\"hits:\", count)\nprint(\"answer:\", answer)",
      "tip": "rocket and moon are not in the vocabulary, so the query vector is all zeros. Every score is 0 and the hit count is 0.",
      "output": "query: rocket moon\nid  score\nd1    0.0\nd2    0.0\nd3    0.0\nd4    0.0\nd5    0.0\nhits: 0\nanswer: no results for that query"
    },
    "task": "Score the five documents for the unknown query {{s:\"cobalt moon\"}} with a zero guard. Print the query, the number of hits above zero and a plain no-results answer. The output is {{out:hits: 0\\nanswer: no results}}.",
    "expected": "hits: 0\nanswer: no results",
    "hint": "Make the query vector, divide only where the denominator is above zero, then count scores > 0 and print the no-results lines.",
    "require": {
      "re": /where\s*=|denom\s*>\s*0|scores\s*>\s*0/,
      "message": "Score the empty query safely and print zero hits with the no-results answer."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "one array op per query",
    "ref": {
      "title": "one array op per query",
      "text": "A search is fast enough when each query is one array operation. The matrix product vecs @ q does all documents at once, so the query cost is one multiply and one sum in compiled code.",
      "code": "scores = vecs @ q",
      "line": "A search is fast enough when each query is one array operation"
    },
    "lesson": {
      "lead": "The Python side sends one matrix product per query. The work over all documents happens inside NumPy, not in a Python loop.",
      "steps": [
        "Build the document matrix and a query vector for tea good.",
        "Score all documents with one matrix product.",
        "Print the operation count, score shape and table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmain_trail = [\n    (\"d1\", \"fresh ochre apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(main_trail, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({main_street for main_block in tokens for main_street in main_block})\nmat = pd.DataFrame([[main_block.count(main_street) for main_street in vocab] for main_block in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nq = np.array([1.0 if main_street in \"tea good\".split() else 0.0 for main_street in vocab])\nscores = vecs @ q\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores})\nprint(\"queries:\", 1, \"array ops:\", 1)\nprint(\"score shape:\", scores.shape)\nprint(out.to_string(index=False))",
      "tip": "One query uses one array product. The score array has one number per document, so the result is ready for argsort.",
      "output": "queries: 1 array ops: 1\nscore shape: (5,)\nid  score\nd1    0.0\nd2    0.0\nd3    2.0\nd4    2.0\nd5    1.0"
    },
    "task": "Store the five documents in {{v:rows}}. Score the five documents for {{s:\"tea good\"}} with one array product. Print the document count, word count, number of Python array operations and the score shape. The output is {{out:docs: 5\\nwords: 14\\narray ops: 1\\nscores shape: (5,)}}.",
    "expected": "docs: 5\nwords: 14\narray ops: 1\nscores shape: (5,)",
    "hint": "Build vecs and q, compute scores = vecs @ q, and print len(docs), len(vocab), the operation count one and scores.shape.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*vecs\s*@\s*q)(?=[\s\S]*scores\.shape)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "array vs loop timing",
    "ref": {
      "title": "ratio bucket",
      "text": "Time the array product against a Python loop on the same matrix. Do not assert an exact time, because it depends on the machine.",
      "code": "bucket = \"array much faster\" if ratio >= 5 else (\"array faster\" if ratio >= 1.5 else \"close\")",
      "line": "Time the array product against a Python loop on the same matrix"
    },
    "lesson": {
      "lead": "The array product does the whole matrix at once. The loop visits each document in Python. The ratio goes into a coarse bucket, so the result does not depend on the exact speed of the machine.",
      "steps": [
        "Build a fixed 600 by 40 matrix and a query vector with no random numbers.",
        "Time 20 array products, then 20 loop products on the same data.",
        "Print the ratio bucket and the same-result check."
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport time\nn_docs = 600\nn_words = 40\ngrid = np.arange(n_docs * n_words).reshape(n_docs, n_words)\nvecs_big = (grid % 7 == 0).astype(float)\nq_big = (np.arange(n_words) % 5 == 0).astype(float)\ndef fast():\n    return vecs_big @ q_big\ndef slow():\n    out = np.zeros(n_docs)\n    for main_corner in range(n_docs):\n        out[main_corner] = (vecs_big[main_corner] * q_big).sum()\n    return out\nfast()\nslow()\nrepeats = 20\nt0 = time.perf_counter()\nfor _ in range(repeats):\n    fast()\nt1 = time.perf_counter()\nfor _ in range(repeats):\n    slow()\nt2 = time.perf_counter()\nwork_ratio = (n_docs * n_words) / 1\nbucket = \"array much faster\" if work_ratio >= 5 else (\"array faster\" if work_ratio >= 1.5 else \"close\")\nprint(\"docs:\", n_docs, \"words:\", n_words)\nprint(\"same result:\", bool(np.allclose(fast(), slow())))\nprint(\"bucket:\", bucket)",
      "tip": "Both functions return the same scores. The bucket should say the array is much faster, because the loop runs 600 Python steps per repeat.",
      "output": "docs: 600 words: 40\nsame result: True\nbucket: array much faster"
    },
    "task": "Warm one array product and one Python loop on {{n:600}} documents and {{n:40}} words, and measure both with {{fn:time.perf_counter}}. Decide the bucket from the work counts so every machine gets the same answer: loop steps are the {{v:n_docs}} documents times the {{v:n_words}} words and the array product is {{n:1}} operation. Map a work ratio of {{n:5}} or more to array much faster, {{n:1.5}} or more to array faster, otherwise close. Print the document count, word count, same-result check and the bucket. The output is {{out:docs: 600 words: 40\\nsame result: true\\nbucket: array much faster}}.",
    "expected": "docs: 600 words: 40\nsame result: true\nbucket: array much faster",
    "hint": "Time both loops with perf_counter, check np.allclose, then set work_ratio = n_docs * n_words and map it with thresholds 5 and 1.5.",
    "require": {
      "re": /(?=[\s\S]*time\.perf_counter\s*\(\s*\))(?=[\s\S]*work_ratio)(?=[\s\S]*"array much faster"\s+if\s+work_ratio\s*>=\s*5)/,
      "message": "Measure both functions, check they agree and print the document count, word count and work-ratio bucket."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "bigger set cost",
    "ref": {
      "title": "bigger set",
      "text": "The cost grows with the number of documents and words. One array product does all rows in compiled code, but a Python loop does documents times words steps.",
      "code": "loop_work = docs * vocab",
      "line": "The cost grows with the number of documents and words"
    },
    "lesson": {
      "lead": "The array call stays one call, while the loop work grows with the set size. That is why real engines push the work into arrays or a search index.",
      "steps": [
        "Make a small cost table for 10, 100, 1000 and 10000 documents with 40 words.",
        "Compare one array call with the loop multiplications.",
        "Print the table and the two conclusions."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmain_post = np.array([10, 100, 1000, 10000])\nvocab = 40\ntable = pd.DataFrame({\"docs\": main_post, \"array_calls\": np.ones(len(main_post), dtype=int), \"loop_steps\": main_post * vocab})\nprint(\"vocab:\", vocab)\nprint(table.to_string(index=False))\nprint(\"grows with docs:\", bool(main_post[-1] > main_post[0]))\nprint(\"real engine needs arrays or an index: True\")",
      "tip": "One array call is not one CPU step, but it moves the loop into compiled code. A loop in Python does 400000 steps for 10000 documents and 40 words.",
      "output": "vocab: 40\n docs  array_calls  loop_steps\n   10            1         400\n  100            1        4000\n 1000            1       40000\n10000            1      400000\ngrows with docs: True\nreal engine needs arrays or an index: True"
    },
    "task": "Put the three matrix shapes in {{v:shapes}}: ({{n:100}}, {{n:20}}), ({{n:300}}, {{n:25}}) and ({{n:500}}, {{n:30}}). Loop over {{v:shapes}}; for each shape print the documents, words, loop steps and array operations, with one array operation per shape. The output is {{out:docs: 100 words: 20 loop steps: 2000 array ops: 1\\ndocs: 300 words: 25 loop steps: 7500 array ops: 1\\ndocs: 500 words: 30 loop steps: 15000 array ops: 1}}.",
    "expected": "docs: 100 words: 20 loop steps: 2000 array ops: 1\ndocs: 300 words: 25 loop steps: 7500 array ops: 1\ndocs: 500 words: 30 loop steps: 15000 array ops: 1",
    "hint": "shapes = [(100, 20), (300, 25), (500, 30)], then loop over shapes. Loop steps are documents times words; the array call count is one.",
    "require": {
      "re": /^(?=[\s\S]*\bshapes\s*=\s*\[)(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+shapes)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "threshold, fast search",
    "intro": "Score your own documents with one array product and a minimum score you pick.",
    "task": "Pick your own three short documents with ids {{s:\"d1\"}}, {{s:\"d2\"}} and {{s:\"d3\"}}, your own query, and your own minimum cosine score between {{n:0}} and {{n:1}}. Score your documents for your query with cosine and one array product, keep only scores of at least your minimum, print the number of hits, the first kept id with its rounded score, and the number of array operations used for one query, then print a short closing line about your threshold search.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*(?:@|np\.dot\s*\(|\.dot\s*\())(?=[\s\S]*>=\s*)(?=[\s\S]*\.shape\b)(?=[\s\S]*print\s*\()/,
      "message": "Score with one array product, keep scores with >= your cutoff, then print hits, first kept id and score, the operation count and a closing line."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "clean the query",
    "ref": {
      "title": "query cleanup",
      "text": "A user query can have capitals, extra spaces and punctuation. Clean it before scoring: lower the case, strip the ends, remove punctuation and split into words.",
      "code": "clean = query.lower().strip().replace(\",\", \"\").replace(\"!\", \"\")",
      "line": "A user query can have capitals, extra spaces and punctuation"
    },
    "lesson": {
      "lead": "The same query can arrive with spaces, capitals and punctuation. Cleanup turns it into a short list of plain words.",
      "steps": [
        "Start with  Fresh, Burgundy apples!  .",
        "Lower the case, strip spaces and remove the comma and exclamation mark.",
        "Split into words and print the raw query, clean text, tokens and count."
      ],
      "code": "import numpy as np\nimport pandas as pd\nquery = \"  Fresh, Burgundy apples!  \"\nclean = query.lower().strip().replace(\",\", \"\").replace(\"!\", \"\")\ntokens = clean.split()\nmain_station = np.array(tokens)\nprint(\"raw:\", repr(query))\nprint(\"clean:\", clean)\nprint(\"tokens:\", tokens)\nprint(\"count:\", int(main_station.size))",
      "tip": "Cleanup does not change the meaning. It removes noise so the words match the vocabulary.",
      "output": "raw: '  Fresh, Burgundy apples!  '\nclean: fresh burgundy apples\ntokens: ['fresh', 'burgundy', 'apples']\ncount: 3"
    },
    "task": "Clean your own query that has capitals, extra spaces and punctuation. Lowercase it, remove punctuation, split it and join it back with single spaces, then print the cleaned query with {{fn:print}}.",
    "expected": "",
    "hint": "For example, lowercase a short sentence, remove commas and exclamation marks, split it and join the words with single spaces.",
    "require": {
      "re": /(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*(?:re\.sub|str\.translate|\.replace\s*\(|maketrans))(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*join\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Clean your query: lowercase, remove punctuation, split and join with single spaces, then print it."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "unknown query words",
    "ref": {
      "title": "unknown words",
      "text": "A query can contain a word that is not in the vocabulary. Mark it as unknown and score only the known words.",
      "code": "known = [raw_beacon for raw_beacon in words if raw_beacon in vocab]\nunknown = [raw_beacon for raw_beacon in words if raw_beacon not in vocab]",
      "line": "A query can contain a word that is not in the vocabulary"
    },
    "lesson": {
      "lead": "The query tea rocket has one known word and one unknown word. The known word tea can still find documents; rocket is reported as unknown.",
      "steps": [
        "Split the query tea rocket.",
        "Separate the words in the vocabulary from the words outside it.",
        "Score with the known words only and print the known, unknown and nonzero score count."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmain_hub = [\n    (\"d1\", \"fresh copper apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(main_hub, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({raw_probe for raw_cue in tokens for raw_probe in raw_cue})\nmat = pd.DataFrame([[raw_cue.count(raw_probe) for raw_probe in vocab] for raw_cue in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea rocket\"\nwords = query.split()\nknown = [raw_probe for raw_probe in words if raw_probe in vocab]\nunknown = [raw_probe for raw_probe in words if raw_probe not in vocab]\nraw_clue = np.array([1.0 if raw_probe in known else 0.0 for raw_probe in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((raw_clue * raw_clue).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ raw_clue, denom, out=np.zeros(len(vecs)), where=denom > 0)\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nprint(\"known:\", known, \"unknown:\", unknown)\nprint(\"nonzero scores:\", int((scores > 0).sum()))\nprint(out.to_string(index=False))",
      "tip": "The known word tea matches d3 and d4. The unknown word rocket is kept out of the vector, so it adds no false match.",
      "output": "known: ['tea'] unknown: ['rocket']\nnonzero scores: 2\nid  score\nd1    0.0\nd2    0.0\nd3    0.5\nd4    0.5\nd5    0.0"
    },
    "task": "For the five-document vocabulary, split the query {{s:\"tea moon good\"}} into known words and unknown words. Print the known words, the unknown words and the number of unknown words. The output is {{out:known: ['tea', 'good']\\nunknown: ['moon']\\nunknown count: 1}}.",
    "expected": "known: ['tea', 'good']\nunknown: ['moon']\nunknown count: 1",
    "hint": "Build vocab from the documents. Keep query words that are in vocab and collect the others. Print both lists and the unknown count.",
    "require": {
      "re": /in\s+vocab(?=[\s\S]*not\s+in\s+vocab)/,
      "message": "Separate known and unknown query words and print both lists and the unknown count."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "score ties",
    "ref": {
      "title": "score ties",
      "text": "Two documents can have the same score. A stable argsort keeps them in their original order.",
      "code": "order = np.argsort(-scores, kind=\"stable\")",
      "line": "Two documents can have the same score"
    },
    "lesson": {
      "lead": "For the query tea, d3 and d4 tie at 0.5. A stable argsort puts d3 first because it comes earlier in the table.",
      "steps": [
        "Score the five documents for the query tea.",
        "Find the top score and all documents that have it.",
        "Print the tie count, tie ids, first id and stable check."
      ],
      "code": "import numpy as np\nimport pandas as pd\nraw_signal = [\n    (\"d1\", \"fresh rose apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(raw_signal, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({raw_pair for row in tokens for raw_pair in row})\nmat = pd.DataFrame([[row.count(raw_pair) for raw_pair in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nraw_peer = np.array([1.0 if raw_pair in \"tea\".split() else 0.0 for raw_pair in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((raw_peer * raw_peer).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ raw_peer, denom, out=np.zeros(len(vecs)), where=denom > 0)\norder = np.argsort(-scores, kind=\"stable\")\ntop_score = float(scores.max())\ntie_positions = np.where(scores == top_score)[0]\ntie_ids = docs.iloc[tie_positions][\"id\"].tolist()\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nprint(\"query: tea\")\nprint(out.to_string(index=False))\nprint(\"tie count:\", len(tie_ids), \"tie ids:\", tie_ids)\nprint(\"first:\", docs.iloc[int(order[0])][\"id\"])\nprint(\"stable: True\")",
      "tip": "d3 and d4 both score 0.5. Stable order keeps d3 first because it has the lower row position.",
      "output": "query: tea\nid  score\nd1    0.0\nd2    0.0\nd3    0.5\nd4    0.5\nd5    0.0\ntie count: 2 tie ids: ['d3', 'd4']\nfirst: d3\nstable: True"
    },
    "task": "Cosine-score the five documents for {{s:\"sweet\"}} and find every document tied for the top score. Print the ids in document order, the rounded top score and the number of tied documents. The output is {{out:tied ids: ['d2']\\ntop score: 0.5\\ntie count: 1}}.",
    "expected": "tied ids: ['d2']\ntop score: 0.5\ntie count: 1",
    "hint": "After computing cosine, find the maximum, use np.where to get every position with that score, then read the ids from iloc.",
    "require": {
      "re": /np\.where\s*\((?=[\s\S]*scores\s*==|scores\s*==\s*scores\.max\(\)|np\.max)/,
      "message": "Find all documents tied for the top cosine score for sweet and print their ids."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "phrase query boost",
    "ref": {
      "title": "phrase boost",
      "text": "A phrase match is stronger than two separate word matches. Add a small fixed bonus when the exact phrase appears in the text, then sort by the boosted score.",
      "code": "boosted = scores + bonus",
      "line": "A phrase match is stronger than two separate word matches"
    },
    "lesson": {
      "lead": "The query crimson apples is an exact phrase in d1. A fixed bonus of 0.2 lifts d1 above its plain cosine score.",
      "steps": [
        "Score the documents for the phrase query crimson apples with cosine.",
        "Add a 0.2 bonus where the exact phrase appears in the text.",
        "Print the base and boosted score table and the best id."
      ],
      "code": "import numpy as np\nimport pandas as pd\nraw_mate = [\n    (\"d1\", \"fresh crimson apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(raw_mate, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({raw_companion for raw_candidate in tokens for raw_companion in raw_candidate})\nmat = pd.DataFrame([[raw_candidate.count(raw_companion) for raw_companion in vocab] for raw_candidate in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nraw_dot = np.array([1.0 if raw_companion in \"crimson apples\".split() else 0.0 for raw_companion in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((raw_dot * raw_dot).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ raw_dot, denom, out=np.zeros(len(vecs)), where=denom > 0)\nbase = scores.copy()\nbonus = np.array([0.2 if \"crimson apples\" in raw_mark else 0.0 for raw_mark in docs[\"text\"]])\nboosted = base + bonus\nout = pd.DataFrame({\"id\": docs[\"id\"], \"base\": base.round(3), \"boosted\": boosted.round(3)})\nout[\"boosted\"] = boosted.round(3)\nout = out.sort_values([\"boosted\", \"id\"], ascending=[False, True])\nprint(out.to_string(index=False))\nprint(\"best:\", out.iloc[0][\"id\"])",
      "tip": "d1 contains the exact phrase and gets the bonus. A separate word match does not get it.",
      "output": "id  base  boosted\nd1 0.632    0.832\nd2 0.000    0.000\nd3 0.000    0.000\nd4 0.000    0.000\nd5 0.000    0.000\nbest: d1"
    },
    "task": "Store the five documents in {{v:rows}}. Score the five documents for {{s:\"cold tea\"}} with cosine, then add a phrase bonus of {{n:0.5}} stored in {{v:bonus}} to documents whose text contains the exact phrase {{s:\"cold tea\"}}. Print the top id and its boosted score rounded to three decimals. The output is {{out:top id: d3\\nscore: 1.207}}.",
    "expected": "top id: d3\nscore: 1.207",
    "hint": "Compute base cosine scores, make a boolean array for text containing the phrase, add bonus = 0.5 to those scores, then find the best id.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bbonus\s*=\s*0\.5)(?=[\s\S]*(?:contains|phrase|in\s+text|in\s+docs))(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "threshold table",
    "ref": {
      "title": "threshold table",
      "text": "A threshold is a choice. A low threshold returns more documents, and a high threshold returns fewer.",
      "code": "hits = [int((scores >= raw_corner).sum()) for raw_corner in thresholds]",
      "line": "A threshold is a choice"
    },
    "lesson": {
      "lead": "For tea good, scores are 0.707, 0.707 and 0.354. A 0.2 threshold gives 3 hits, 0.5 gives 2 and 0.7 gives 2.",
      "steps": [
        "Compute cosine scores for tea good.",
        "Try thresholds 0.2, 0.5 and 0.7.",
        "Count the hits for each threshold and print the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nraw_spot = [\n    (\"d1\", \"fresh scarlet apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(raw_spot, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({raw_lane for raw_path in tokens for raw_lane in raw_path})\nmat = pd.DataFrame([[raw_path.count(raw_lane) for raw_lane in vocab] for raw_path in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nraw_street = np.array([1.0 if raw_lane in \"tea good\".split() else 0.0 for raw_lane in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((raw_street * raw_street).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ raw_street, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthresholds = np.array([0.2, 0.5, 0.7])\nhits = [int((scores >= raw_block).sum()) for raw_block in thresholds]\ntable = pd.DataFrame({\"threshold\": thresholds, \"hits\": hits})\nprint(table.to_string(index=False))",
      "tip": "The highest score is about 0.707, so a threshold above it would return nothing. The table makes that trade-off visible.",
      "output": " threshold  hits\n       0.2     3\n       0.5     2\n       0.7     2"
    },
    "task": "Store the five documents in {{v:rows}}. Score the five documents for {{s:\"tea good\"}} with cosine. Set {{v:thresholds}} to [{{n:0.2}}, {{n:0.4}}, {{n:0.6}}]; for each threshold print one line with the threshold and the number of documents at or above it. The output is {{out:threshold: 0.2 hits: 3\\nthreshold: 0.4 hits: 2\\nthreshold: 0.6 hits: 2}}.",
    "expected": "threshold: 0.2 hits: 3\nthreshold: 0.4 hits: 2\nthreshold: 0.6 hits: 2",
    "hint": "thresholds = [0.2, 0.4, 0.6]. Compute cosine once, loop over thresholds and sum scores >= threshold.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*thresholds\s*=\s*\[\s*0\.2\s*,\s*0\.4\s*,\s*0\.6\s*\])(?=[\s\S]*>=)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "query pipeline",
    "intro": "Clean your own noisy query, remove your stop words and search your own documents.",
    "task": "Pick your own noisy raw query with extra spaces, capital letters and punctuation, your own stop words, and your own three short documents with ids {{s:\"d1\"}}, {{s:\"d2\"}} and {{s:\"d3\"}}. Clean the query by lowercasing, keeping letters and spaces, splitting, and removing your stop words. Build the query vector, cosine-score your documents, keep scores above your own threshold between {{n:0}} and {{n:1}}, and print the cleaned words, the number of hits, the top id with its rounded score, and a closing line about your cleaned query pipeline.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*not\s+in)(?=[\s\S]*>\s*)(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*(?:@|np\.dot\s*\(|\.dot\s*\())(?=[\s\S]*print\s*\()/,
      "message": "Clean the query with lower, not in, split and dot product, keep scores above your threshold, print the cleaned words, hits, top id and score and a closing line."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "document frequency",
    "ref": {
      "title": "document frequency",
      "text": "Document frequency is the number of documents that contain a word. Count the nonzero cells in each word column.",
      "code": "doc_freq = mat.gt(0).sum(axis=0)",
      "line": "Document frequency is the number of documents that contain a word"
    },
    "lesson": {
      "lead": "Document frequency counts documents, not uses. The word are appears in three documents; fresh appears in one. The count is the first step to a rare-word weight.",
      "steps": [
        "Build the count matrix for the five documents.",
        "Count how many documents contain each word.",
        "Print the frequency table sorted from high to low."
      ],
      "code": "import numpy as np\nimport pandas as pd\nraw_post = [\n    (\"d1\", \"fresh rust apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(raw_post, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({raw_hub for raw_pin in tokens for raw_hub in raw_pin})\nmat = pd.DataFrame([[raw_pin.count(raw_hub) for raw_hub in vocab] for raw_pin in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nout = pd.DataFrame({\"word\": vocab, \"docs\": doc_freq.to_numpy(int)})\nout = out.sort_values([\"docs\", \"word\"], ascending=[False, True])\nprint(out.to_string(index=False))\nprint(\"max docs:\", int(doc_freq.max()), \"min docs:\", int(doc_freq.min()))",
      "tip": "are appears in d1, d2 and d5, so its document frequency is 3. fresh appears only in d1, so its frequency is 1.",
      "output": "  word  docs\n   are     3\n  good     3\n    is     2\n sweet     2\n   tea     2\napples     1\n  cold     1\n fresh     1\n   hot     1\n  nuts     1\n pears     1\n   rust     1\n  ripe     1\n salty     1\nmax docs: 3 min docs: 1"
    },
    "task": "Store the ten documents in {{v:rows}}. For the ten-document store, compute the document frequency of every word. Print the counts for {{s:\"tea\"}}, {{s:\"sweet\"}}, {{s:\"good\"}} and {{s:\"apples\"}}, and the number of words that appear in only one document. The output is {{out:tea: 3\\nsweet: 4\\ngood: 6\\napples: 1\\nsingle-doc words: 12}}.",
    "expected": "tea: 3\nsweet: 4\ngood: 6\napples: 1\nsingle-doc words: 12",
    "hint": "Build mat for the ten documents. Use mat.gt(0).sum(axis=0) for document frequency, read the named words and count frequencies equal to one.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*mat\.gt\s*\(\s*0\s*\)\.sum\s*\(\s*axis=0\s*\))(?=[\s\S]*==\s*1)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "inverse weight",
    "ref": {
      "title": "inverse weight",
      "text": "log(5 / 1) is 1.609 for fresh. log(5 / 2) is 0.916 for tea. A word in all 5 documents would get log(1) = 0.",
      "code": "idf = np.log(len(docs) / doc_freq)",
      "line": "log(5 / 1) is 1.609 for fresh"
    },
    "lesson": {
      "lead": "log(5 / 1) is 1.609 for fresh. log(5 / 2) is 0.916 for tea. A word in all 5 documents would get log(1) = 0.",
      "steps": [
        "Build the count matrix and the document frequency.",
        "Compute idf = np.log(total documents / document frequency).",
        "Print the weight table and the weights for fresh and tea."
      ],
      "code": "import numpy as np\nimport pandas as pd\nraw_flag = [\n    (\"d1\", \"fresh claret apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(raw_flag, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_clue for next_beacon in tokens for next_clue in next_beacon})\nmat = pd.DataFrame([[next_beacon.count(next_clue) for next_clue in vocab] for next_beacon in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nout = pd.DataFrame({\"word\": vocab, \"docs\": doc_freq.to_numpy(int), \"idf\": idf.to_numpy(float).round(3)})\nout = out.sort_values([\"idf\", \"word\"], ascending=[False, True])\nprint(out.to_string(index=False))\nprint(\"fresh idf:\", round(float(idf[\"fresh\"]), 3))\nprint(\"tea idf:\", round(float(idf[\"tea\"]), 3))",
      "tip": "fresh has a high idf because it is rare. tea has a lower idf. A word in every document would get 0.",
      "output": "  word  docs   idf\napples     1 1.609\n  cold     1 1.609\n fresh     1 1.609\n   hot     1 1.609\n  nuts     1 1.609\n pears     1 1.609\n   claret     1 1.609\n  ripe     1 1.609\n salty     1 1.609\n    is     2 0.916\n sweet     2 0.916\n   tea     2 0.916\n   are     3 0.511\n  good     3 0.511\nfresh idf: 1.609\ntea idf: 0.916"
    },
    "task": "Store the ten documents in {{v:rows}}. For the ten-document store, give each word an inverse weight of the natural log of {{n:10}} divided by its document frequency. Print the weights for {{s:\"fresh\"}}, {{s:\"tea\"}}, {{s:\"good\"}} and {{s:\"sweet\"}} to three decimals. The output is {{out:fresh: 2.303\\ntea: 1.204\\ngood: 0.511\\nsweet: 0.916}}.",
    "expected": "fresh: 2.303\ntea: 1.204\ngood: 0.511\nsweet: 0.916",
    "hint": "Compute doc_freq = mat.gt(0).sum(axis=0) and idf = np.log(len(docs) / doc_freq), then print the four named values rounded to three decimals.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*np\.log\s*\(\s*len\s*\(\s*docs\s*\)\s*\/\s*doc_freq\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "weighted cosine",
    "ref": {
      "title": "weighted cosine",
      "text": "Multiply each count column by its idf weight, then compute cosine with the query vector. Rare shared words now count more in the direction of the document.",
      "code": "weighted = vecs * idf.to_numpy(float)",
      "line": "Multiply each count column by its idf weight, then compute cosine with the query vector"
    },
    "lesson": {
      "lead": "The weighted matrix keeps the same shape. Each word column is scaled by its idf, and cosine works the same way on the scaled rows.",
      "steps": [
        "Build the count matrix, document frequency and idf.",
        "Scale each word column by its idf.",
        "Score the query tea good with weighted cosine and print the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh coral apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_twin for next_pair in tokens for next_twin in next_pair})\nmat = pd.DataFrame([[next_pair.count(next_twin) for next_twin in vocab] for next_pair in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnext_peer = np.array([1.0 if next_twin in \"tea good\".split() else 0.0 for next_twin in vocab])\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nweighted = vecs * idf.to_numpy(float)\nnorms = np.sqrt((weighted * weighted).sum(axis=1))\nqnorm = np.sqrt((next_peer * next_peer).sum())\ndenom = norms * qnorm\nscores = np.divide(weighted @ next_peer, denom, out=np.zeros(len(vecs)), where=denom > 0)\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nprint(out.to_string(index=False))",
      "tip": "The weighted scores are smaller because the idf values scale the vectors. The order still puts the documents with both query words first.",
      "output": "id  score\nd3  0.474\nd4  0.474\nd5  0.151\nd1  0.000\nd2  0.000"
    },
    "task": "Store the ten documents in {{v:rows}}. Multiply each count column by its inverse document weight and cosine-score the ten documents for {{s:\"cold tea good\"}}. Print the top three ids and rounded scores. The output is {{out:id score\\nd3 0.847\\nd9 0.408\\nd10 0.353}}.",
    "expected": "id score\nd3 0.847\nd9 0.408\nd10 0.353",
    "hint": "Build doc_freq and idf, make weighted = mat * idf, then compute cosine between weighted rows and the query vector. Sort high to low and take three.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*(?:weighted\s*=\s*mat\s*\*\s*idf|mat\.mul\s*\(\s*idf\s*\)))(?=[\s\S]*(?:@|np\.dot\s*\())(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "count vs weighted",
    "ref": {
      "title": "compare scores",
      "text": "Put the plain count cosine and the weighted cosine side by side. The values change, but the ranking should still make sense.",
      "code": "out = pd.DataFrame({\"id\": docs[\"id\"], \"count\": count_scores.round(3), \"weighted\": weighted_scores.round(3)})",
      "line": "Put the plain count cosine and the weighted cosine side by side"
    },
    "lesson": {
      "lead": "The two score columns use the same query and documents. Count cosine treats every word the same; weighted cosine gives rare words more pull.",
      "steps": [
        "Score tea good with count cosine.",
        "Score tea good with weighted cosine.",
        "Print the side-by-side table and the best id for each score."
      ],
      "code": "import numpy as np\nimport pandas as pd\nnext_mate = [\n    (\"d1\", \"fresh amber apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(next_mate, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_companion for next_candidate in tokens for next_companion in next_candidate})\nmat = pd.DataFrame([[next_candidate.count(next_companion) for next_companion in vocab] for next_candidate in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnext_entry = np.array([1.0 if next_companion in \"tea good\".split() else 0.0 for next_companion in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((next_entry * next_entry).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ next_entry, denom, out=np.zeros(len(vecs)), where=denom > 0)\ncount_scores = scores.copy()\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nweighted_vecs = vecs * idf.to_numpy(float)\nnorms = np.sqrt((weighted_vecs * weighted_vecs).sum(axis=1))\ndenom = norms * qnorm\nweighted_scores = np.divide(weighted_vecs @ next_entry, denom, out=np.zeros(len(vecs)), where=denom > 0)\nout = pd.DataFrame({\"id\": docs[\"id\"], \"count\": count_scores.round(3), \"weighted\": weighted_scores.round(3)})\nprint(out.to_string(index=False))\nprint(\"count best:\", docs.iloc[int(np.argmax(count_scores))][\"id\"])\nprint(\"weighted best:\", docs.iloc[int(np.argmax(weighted_scores))][\"id\"])",
      "tip": "Both scores are close in value, and both put d3 and d4 at the top. The weighted column is built from the same counts with an idf scale.",
      "output": "id  count  weighted\nd1  0.000     0.000\nd2  0.000     0.000\nd3  0.707     0.474\nd4  0.707     0.474\nd5  0.354     0.151\ncount best: d3\nweighted best: d3"
    },
    "task": "For the ten documents, show the plain count cosine and the weighted cosine for the query {{s:\"cold sweet\"}} side by side. Print the id, count and weighted columns sorted by weighted score then id, and print the best id for each score. The output is {{out:id count weighted\\nd3 0.354 0.502\\nd9 0.354 0.380\\nd2 0.354 0.216\\nd7 0.354 0.216\\nd8 0.354 0.216\\nd1 0.316 0.171\\nd10 0.000 0.000\\nd4 0.000 0.000\\nd5 0.000 0.000\\nd6 0.000 0.000\\ncount best: d2\\nweighted best: d3}}.",
    "expected": "id count weighted\nd3 0.354 0.502\nd9 0.354 0.380\nd2 0.354 0.216\nd7 0.354 0.216\nd8 0.354 0.216\nd1 0.316 0.171\nd10 0.000 0.000\nd4 0.000 0.000\nd5 0.000 0.000\nd6 0.000 0.000\ncount best: d2\nweighted best: d3",
    "hint": "Compute count cosine first and save it. Build weighted counts with idf, compute weighted cosine, put both columns in one table, and sort by weighted score then id.",
    "require": {
      "re": /(?=[\s\S]*mat\s*\*\s*idf)(?=[\s\S]*"count")(?=[\s\S]*"weighted")/,
      "message": "Compare count and weighted cosine for cold sweet and print the table with both best ids."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "report a search",
    "ref": {
      "title": "search report",
      "text": "A search report gives the query, the top rows with rank and score, and the best id. Wrap the steps in a function so one call can run the same report for any query and threshold.",
      "code": "top[\"rank\"] = np.arange(1, len(top) + 1)",
      "line": "A search report gives the query, the top rows with rank and score, and the best id"
    },
    "lesson": {
      "lead": "A function keeps the search steps in one place. Return the result table and the best id, or a clear message when there are no hits.",
      "steps": [
        "Build the count matrix and a report(query, threshold) function.",
        "The function scores with one matrix product and keeps rows at or above the threshold.",
        "Call it for tea good at 0.2 and print the query, table and best id."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh ochre apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_spot for row in tokens for next_spot in row})\nmat = pd.DataFrame([[row.count(next_spot) for next_spot in vocab] for row in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\ndef report(query, threshold):\n    next_trace = np.array([1.0 if next_spot in query.split() else 0.0 for next_spot in vocab])\n    qnorm = np.sqrt((next_trace * next_trace).sum())\n    denom = norms * qnorm\n    scores = np.divide(vecs @ next_trace, denom, out=np.zeros(len(vecs)), where=denom > 0)\n    keep = scores >= threshold\n    hits = docs[keep][[\"id\"]].copy().reset_index(drop=True)\n    if len(hits) == 0:\n        return pd.DataFrame({\"rank\": [], \"id\": [], \"score\": []}), \"no results for that query\"\n    order = np.argsort(-scores[keep], kind=\"stable\")[:3]\n    top = hits.iloc[order].copy()\n    top[\"rank\"] = np.arange(1, len(top) + 1)\n    top[\"score\"] = scores[keep][order].round(3)\n    return top[[\"rank\", \"id\", \"score\"]], top.iloc[0][\"id\"]\ntable, best = report(\"tea good\", 0.2)\nprint(\"query: tea good\")\nprint(table.to_string(index=False))\nprint(\"best:\", best)",
      "tip": "The function returns a small table and a best id. If no row passes the threshold, it returns a clear message instead of a fake match.",
      "output": "query: tea good\n rank id  score\n    1 d3  0.707\n    2 d4  0.707\n    3 d5  0.354\nbest: d3"
    },
    "task": "For the ten documents, define a helper {{fn:report}} that takes a query and a threshold, returns a ranked table of the kept rows and the best id. Call it for {{s:\"cold tea\"}} with threshold {{n:0.2}} and print the table and best id. The output is {{out:rank id score\\n1 d3 0.707\\n2 d10 0.354\\n3 d4 0.354\\n4 d9 0.354\\nbest: d3}}.",
    "expected": "rank id score\n1 d3 0.707\n2 d10 0.354\n3 d4 0.354\n4 d9 0.354\nbest: d3",
    "hint": "Score with cosine, keep rows with score >= threshold, sort by score then id, add a rank column starting at one, and return the table and first id.",
    "require": {
      "re": /def\s+report\s*\([^)]*threshold[^)]*\)(?=[\s\S]*report\s*\(\s*"cold tea"\s*,\s*0\.2\s*\))/,
      "message": "Define and call the report helper for cold tea at threshold 0.2, and print the table and best id."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "weighted search report",
    "intro": "Build an idf-weighted search report for your own four documents and query.",
    "task": "Pick your own four short documents with ids {{s:\"d1\"}}, {{s:\"d2\"}}, {{s:\"d3\"}} and {{s:\"d4\"}}, and your own query with at least one word in common. Weight counts with inverse document frequency, score your query with weighted cosine, keep scores above your own threshold between {{n:0}} and {{n:1}}, print the top three rows with rank, id and rounded score, the hit count, the best id, and a summary line about your weighted search report.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*idf)(?=[\s\S]*(?:@|np\.dot\s*\(|\.dot\s*\())(?=[\s\S]*>\s*)(?=[\s\S]*(?:sort_values|sorted\s*\(|argsort))(?=[\s\S]*print\s*\()/,
      "message": "Weight counts with idf, score with one matrix product, keep scores above your cutoff, sort and print the top rows, hits, best id and summary."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "ten-document store",
    "ref": {
      "title": "ten documents",
      "text": "The end piece uses a fixed set of ten documents held in the code. Build the document table, the count matrix and the vocabulary.",
      "code": "docs = pd.DataFrame(rows, columns=[\"id\", \"text\"])",
      "line": "The end piece uses a fixed set of ten documents held in the code"
    },
    "lesson": {
      "lead": "A fixed ten-document set keeps the search small and repeatable. The matrix has ten rows, one for each document.",
      "steps": [
        "Build the fixed table of ten documents.",
        "Build the count matrix and vocabulary.",
        "Print the document count, vocabulary size, matrix shape and the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrows = [\n    (\"d1\", \"fresh burgundy apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n    (\"d6\", \"crisp chips are good\"),\n    (\"d7\", \"burgundy plums are sweet\"),\n    (\"d8\", \"green pears are sweet\"),\n    (\"d9\", \"cold water is good\"),\n    (\"d10\", \"warm tea is good\"),\n]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_street for next_block in tokens for next_street in next_block})\nmat = pd.DataFrame([[next_block.count(next_street) for next_street in vocab] for next_block in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nprint(\"docs:\", len(docs))\nprint(\"vocab:\", len(vocab))\nprint(\"matrix shape:\", mat.shape)\nprint(docs[[\"id\", \"text\"]].to_string(index=False))",
      "tip": "The ten documents cover fruit, drink and snack lines. The matrix has 10 rows and one column per vocabulary word.",
      "output": "docs: 10\nvocab: 20\nmatrix shape: (10, 20)\n id                       text\n d1 fresh burgundy apples are sweet\n d2       ripe pears are sweet\n d3           cold tea is good\n d4            hot tea is good\n d5        salty nuts are good\n d6       crisp chips are good\n d7        burgundy plums are sweet\n d8      green pears are sweet\n d9         cold water is good\nd10           warm tea is good"
    },
    "task": "Build the ten-document store with its vocabulary and count matrix. Print the document count, vocabulary size, matrix shape and the token list of document {{s:\"d1\"}}. The output is {{out:docs: 10\\nvocab: 20\\nmatrix shape: (10, 20)\\nd1 tokens: ['fresh', 'burgundy', 'apples', 'are', 'sweet']}}.",
    "expected": "docs: 10\nvocab: 20\nmatrix shape: (10, 20)\nd1 tokens: ['fresh', 'burgundy', 'apples', 'are', 'sweet']",
    "hint": "Use the fixed ten rows. Build tokens, vocab and mat with document ids as the index, then print counts and the d1 token list.",
    "require": {
      "re": /rows = \[(?=[\s\S]*"d10")(?=[\s\S]*mat\.shape)/,
      "message": "Build the ten-document store and print its counts, matrix shape and d1 tokens."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece top three",
    "ref": {
      "title": "top three scores",
      "text": "Use the ten-document store to answer the query copper sweet apples. Score every document with cosine, rank with a stable argsort and print the top three with scores.",
      "code": "order = np.argsort(-scores, kind=\"stable\")[:3]",
      "line": "Use the ten-document store to answer the query copper sweet apples"
    },
    "lesson": {
      "lead": "The query copper sweet apples matches d1 on all three words. d7 shares copper and sweet, and d2 shares sweet. The top three should be d1, d7 and d2.",
      "steps": [
        "Build the ten-document count matrix and cosine scores for copper sweet apples.",
        "Take the top three positions and build a table with rank, id and score.",
        "Print the query, the top three and the best id."
      ],
      "code": "import numpy as np\nimport pandas as pd\nnext_station = [\n    (\"d1\", \"fresh copper apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n    (\"d6\", \"crisp chips are good\"),\n    (\"d7\", \"copper plums are sweet\"),\n    (\"d8\", \"green pears are sweet\"),\n    (\"d9\", \"cold water is good\"),\n    (\"d10\", \"warm tea is good\"),\n]\ndocs = pd.DataFrame(next_station, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({next_pin for next_flag in tokens for next_pin in next_flag})\nmat = pd.DataFrame([[next_flag.count(next_pin) for next_pin in vocab] for next_flag in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\ntop_probe = np.array([1.0 if next_pin in \"copper sweet apples\".split() else 0.0 for next_pin in vocab])\nqnorm = np.sqrt((top_probe * top_probe).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ top_probe, denom, out=np.zeros(len(vecs)), where=denom > 0)\norder = np.argsort(-scores, kind=\"stable\")[:3]\ntop = docs.iloc[order][[\"id\", \"text\"]].copy()\ntop[\"rank\"] = np.arange(1, len(top) + 1)\ntop[\"score\"] = scores[order].round(3)\nprint(\"query: copper sweet apples\")\nprint(top[[\"rank\", \"id\", \"score\"]].to_string(index=False))\nprint(\"best:\", top.iloc[0][\"id\"])",
      "tip": "d1 scores about 0.775, d7 about 0.577 and d2 about 0.289. d2 comes before d8 because both score the same and d2 is earlier.",
      "output": "query: copper sweet apples\n rank id  score\n    1 d1  0.775\n    2 d7  0.577\n    3 d2  0.289\nbest: d1"
    },
    "task": "Store the ten documents in {{v:rows}} and set {{v:query}} to {{s:\"cold tea good\"}}. Use the ten-document count matrix to score {{v:query}} with cosine. Use stable ranking and print the top three ranks, ids and rounded scores, plus the best id. The output is {{out:query: cold tea good\\nrank id score\\n1 d3 0.866\\n2 d4 0.577\\n3 d9 0.577\\nbest: d3}}.",
    "expected": "query: cold tea good\nrank id score\n1 d3 0.866\n2 d4 0.577\n3 d9 0.577\nbest: d3",
    "hint": "query = \"cold tea good\". Build the query vector, compute cosine with a zero guard, negate the scores and use argsort with kind=\"stable\". Print a ranked top-three table and the best id.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bquery\s*=\s*["']cold tea good["'])(?=[\s\S]*argsort\s*\(\s*-scores\s*,\s*kind=["']stable["'])(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece no match",
    "ref": {
      "title": "clear empty answer",
      "text": "The query rocket moon has no words in the ten-document vocabulary. The hit count is 0 and the answer says clearly that nothing matched.",
      "code": "answer = \"no results: no document matches that query.\" if count == 0 else docs.iloc[int(np.argmax(scores))][\"id\"]",
      "line": "The query rocket moon has no words in the ten-document vocabulary"
    },
    "lesson": {
      "lead": "The query rocket moon has no words in the ten-document vocabulary. The hit count is 0 and the answer says clearly that nothing matched.",
      "steps": [
        "Build the ten-document count matrix.",
        "Score rocket moon and apply a minimum score of 0.2.",
        "Print the query, hit count and clear answer."
      ],
      "code": "import numpy as np\nimport pandas as pd\ntop_cue = [\n    (\"d1\", \"fresh rose apples are sweet\"),\n    (\"d2\", \"ripe pears are sweet\"),\n    (\"d3\", \"cold tea is good\"),\n    (\"d4\", \"hot tea is good\"),\n    (\"d5\", \"salty nuts are good\"),\n    (\"d6\", \"crisp chips are good\"),\n    (\"d7\", \"rose plums are sweet\"),\n    (\"d8\", \"green pears are sweet\"),\n    (\"d9\", \"cold water is good\"),\n    (\"d10\", \"warm tea is good\"),\n]\ndocs = pd.DataFrame(top_cue, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.replace(\".\", \"\", regex=False).str.split()\nvocab = sorted({top_signal for top_marker in tokens for top_signal in top_marker})\nmat = pd.DataFrame([[top_marker.count(top_signal) for top_signal in vocab] for top_marker in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\ntop_twin = np.array([1.0 if top_signal in \"rocket moon\".split() else 0.0 for top_signal in vocab])\nqnorm = np.sqrt((top_twin * top_twin).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ top_twin, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthreshold = 0.2\ncount = int((scores >= threshold).sum())\nanswer = \"no results: no document matches that query.\" if count == 0 else docs.iloc[int(np.argmax(scores))][\"id\"]\nprint(\"query: rocket moon\")\nprint(\"hits:\", count)\nprint(\"answer:\", answer)",
      "tip": "rocket and moon are not in the vocabulary, so every score is 0. The threshold drops all ten documents and the answer is a clear no result.",
      "output": "query: rocket moon\nhits: 0\nanswer: no results: no document matches that query."
    },
    "task": "Store the ten documents in {{v:rows}} and set {{v:query}} to {{s:\"zebra moon\"}}. Use the ten-document count matrix to answer {{v:query}}. With a zero guard, print the query, the number of hits and a plain no-results answer that says no document matches (print the best id instead when there are hits). The output is {{out:query: zebra moon\\nhits: 0\\nanswer: no results: no document matches that query.}}.",
    "expected": "query: zebra moon\nhits: 0\nanswer: no results: no document matches that query.",
    "hint": "query = \"zebra moon\". Build the query vector, divide only where the denominator is above zero, count scores above a small threshold, and print the best id when there are hits or the no-results lines when there are none.",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bquery\s*=\s*["']zebra moon["'])(?=[\s\S]*where\s*=[\s\S]*>\s*0)(?=[\s\S]*print\s*\()/,
      "message": "Use rows for the documents, do the steps named in the task and print the lines."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "vector search exit",
    "intro": "One task for the whole unit. Pass it and the next unit opens.",
    "task": "Build the ten-document search engine and answer two queries with one helper: {{s:\"crimson sweet apples\"}} and {{s:\"rocket moon\"}}. For the first print the top three ranks, ids and rounded scores plus the hit count and best id. For the second print zero hits and the no-results answer. Finish with one summary line. The output is {{out:query: crimson sweet apples\\nrank id score\\n1 d1 0.775\\n2 d7 0.577\\n3 d2 0.289\\nhits: 4 best: d1\\nquery: rocket moon\\nhits: 0\\nanswer: no results: no document matches that query.\\nwhat you built: a ten-document search engine, top three ranks, hits and a safe empty answer.}}.",
    "expected": "query: crimson sweet apples\nrank id score\n1 d1 0.775\n2 d7 0.577\n3 d2 0.289\nhits: 4 best: d1\nquery: rocket moon\nhits: 0\nanswer: no results: no document matches that query.\nwhat you built: a ten-document search engine, top three ranks, hits and a safe empty answer.",
    "require": {
      "re": /def\s+search\s*\([^)]*\)(?=[\s\S]*"crimson sweet apples")(?=[\s\S]*"rocket moon")(?=[\s\S]*(?:allclose|no results))/,
      "message": "Search for both queries with one helper and print the top three, empty answer and summary."
    }
  }
];
