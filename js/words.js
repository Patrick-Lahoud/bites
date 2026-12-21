// Words as Numbers: text to counts, hand-made vectors and a nearest-pair report.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Words as Numbers reference tab.

export const WORDS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a model needs numbers",
    "ref": {
      "title": "words to numbers",
      "text": "A model does math, so it cannot take raw text. A word must become a number or a list of numbers before the model can use it.",
      "code": "text = \"the cat sat\"\nwords = text.split()\ntable = pd.DataFrame({\"word\": words, \"code\": [1, 2, 3]})",
      "line": "A model does math, so it cannot take raw text"
    },
    "lesson": {
      "lead": "A model takes numbers, not letters. The first job in text work is to turn words into numbers.",
      "steps": [
        "Set text = \"the cat sat\" and split it into words.",
        "Make a Pandas table with one word per row and a number code for each word.",
        "Print the text, the model-input note and the table."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat\"\nwords = text.split()\ntable = pd.DataFrame({\"word\": words, \"code\": [1, 2, 3]})\nprint(\"text:\", text)\nprint(\"model input: numbers only\")\nprint(table.to_string(index=False))",
      "tip": "The table keeps the word for a human and the code for the model. The code is the part the model can use.",
      "output": "text: the cat sat\nmodel input: numbers only\nword  code\n the     1\n cat     2\n sat     3"
    },
    "task": "Set {{v:words}} to the words from {{s:\"sun sea sky\"}} with {{fn:split}}. Make {{v:vocab}} from {{fn:pd.DataFrame}} with columns {{s:\"word\"}} and {{s:\"code\"}}, using codes {{n:7}}, {{n:8}} and {{n:9}}. Print {{v:vocab}} to show {{out:word code\\nsun 7\\nsea 8\\nsky 9}}.",
    "expected": "word code\nsun 7\nsea 8\nsky 9",
    "hint": "Split the text for the words, then pass a dictionary of two lists to pd.DataFrame.",
    "require": {
      "re": /import pandas as pd[\s\S]*\.split\s*\([\s\S]*pd\.DataFrame[\s\S]*print\s*\(/,
      "message": "Split the text for the words, then pass a dictionary of two lists to pd.DataFrame."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "one number per word",
    "ref": {
      "title": "one code per word",
      "text": "The first simple try gives each word one number. The numbers are arbitrary, so the distance between two codes has no meaning.",
      "code": "codes = {\"cat\": 1, \"dog\": 2, \"car\": 3}\npoem = pd.DataFrame({\"word\": list(codes.keys()), \"code\": list(codes.values())})\nprint(abs(codes[\"cat\"] - codes[\"dog\"]), abs(codes[\"cat\"] - codes[\"car\"]))",
      "line": "The first simple try gives each word one number"
    },
    "lesson": {
      "lead": "One number per word is easy, but it gets meaning wrong. A cat and a dog are close only because we happened to give them close codes.",
      "steps": [
        "Set codes for cat, dog and car.",
        "Put the words and codes in a Pandas table.",
        "Print the table, the cat-dog gap, the cat-car gap and that meaning is not kept."
      ],
      "code": "import pandas as pd\ncodes = {\"cat\": 1, \"dog\": 2, \"car\": 3}\nstory = pd.DataFrame({\"word\": list(codes.keys()), \"code\": list(codes.values())})\nprint(story.to_string(index=False))\nprint(\"cat-dog:\", abs(codes[\"cat\"] - codes[\"dog\"]))\nprint(\"cat-car:\", abs(codes[\"cat\"] - codes[\"car\"]))\nprint(\"meaning kept: False\")",
      "tip": "The code gap is just arithmetic on arbitrary labels. It does not tell you that a cat is more like a dog than a car.",
      "output": "word  code\n cat     1\n dog     2\n car     3\ncat-dog: 1\ncat-car: 2\nmeaning kept: False"
    },
    "task": "Make {{v:codes}} with {{s:\"tea\"}} as {{n:4}}, {{s:\"coffee\"}} as {{n:9}} and {{s:\"water\"}} as {{n:2}}. Build {{v:glossary}} with columns {{s:\"word\"}} and {{s:\"code\"}}, then print {{v:glossary}}, the gap for {{s:\"tea-coffee\"}} and {{s:\"coffee-water\"}}, and {{s:\"meaning kept: false\"}} to show {{out:word code\\ntea 4\\ncoffee 9\\nwater 2\\ntea-coffee: 5\\ncoffee-water: 7\\nmeaning kept: false}}.",
    "expected": "word code\ntea 4\ncoffee 9\nwater 2\ntea-coffee: 5\ncoffee-water: 7\nmeaning kept: false",
    "hint": "Use abs(codes[\"tea\"] - codes[\"coffee\"]) for the first gap and the same pattern for the second.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*abs\s*\([\s\S]*meaning kept/,
      "message": "Use abs(codes[\"tea\"] - codes[\"coffee\"]) for the first gap and the same pattern for the second."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "counts over a word list",
    "ref": {
      "title": "count vectors",
      "text": "The second try fixes a word list and counts how often each word appears. The result is a vector of counts, one slot per word in the list.",
      "code": "vocab = [\"cat\", \"dog\", \"sat\"]\nwords = \"the cat sat on the mat\".split()\ncounts = [words.count(snippet) for snippet in vocab]\nexcerpt = pd.DataFrame({\"word\": vocab, \"count\": counts})",
      "line": "The second try fixes a word list and counts how often each word appears"
    },
    "lesson": {
      "lead": "A count vector uses a fixed word list. Each slot answers one question: how many times did this word appear?",
      "steps": [
        "Set vocab = [\"cat\", \"dog\", \"sat\"] and split a sentence.",
        "Count each vocabulary word in the sentence.",
        "Put the counts in a Pandas table and print the table, vector length and total word count."
      ],
      "code": "import pandas as pd\nvocab = [\"cat\", \"dog\", \"sat\"]\nwords = \"the cat sat on the mat\".split()\ncounts = [words.count(headline) for headline in vocab]\nblurb = pd.DataFrame({\"word\": vocab, \"count\": counts})\nprint(blurb.to_string(index=False))\nprint(\"vector length:\", len(counts))\nprint(\"total words:\", len(words))",
      "tip": "The vector has one slot per vocabulary word. Words outside the list are not counted in this simple version.",
      "output": "word  count\n cat      1\n dog      0\n sat      1\nvector length: 3\ntotal words: 6"
    },
    "task": "Set {{v:vocab}} to {{s:\"sun\"}}, {{s:\"rain\"}} and {{s:\"snow\"}}, and {{v:lexicon}} to {{s:\"sun sun rain wind sun\"}} split into lexicon. Count each {{v:vocab}} word in a list called {{v:wordbook}}, make a table with {{s:\"word\"}} and {{s:\"count\"}}, and print the table, {{s:\"vector length:\"}} and {{s:\"total words:\"}} to show {{out:word count\\nsun 3\\nrain 1\\nsnow 0\\nvector length: 3\\ntotal words: 5}}.",
    "expected": "word count\nsun 3\nrain 1\nsnow 0\nvector length: 3\ntotal words: 5",
    "hint": "Use a list comprehension with lexicon.count for each vocabulary word.",
    "require": {
      "re": /lexicon\.count[\s\S]*len\s*\([\s\S]*print\s*\(/,
      "message": "Use a list comprehension with lexicon.count for each vocabulary word."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "split, lowercase, strip",
    "ref": {
      "title": "clean the text",
      "text": "Before counting, split the text into words, lowercase every word and remove punctuation. Then the same word does not split into two forms.",
      "code": "text = \"The Cat, sat! On the mat.\"\nclean = text.lower().replace(\",\", \"\").replace(\"!\", \"\").replace(\".\", \"\")\ntokens = clean.split()\nrefrain = pd.DataFrame({\"token\": tokens})",
      "line": "Before counting, split the text into words, lowercase every word and remove punctuation"
    },
    "lesson": {
      "lead": "The Cat and the cat should count as the same word. Lowercase first, strip punctuation, then split.",
      "steps": [
        "Set text = \"The Cat, sat! On the mat.\".",
        "Lowercase it and remove the comma, exclamation mark and full stop.",
        "Split into tokens, put them in a Pandas table, and print the tokens, count and table."
      ],
      "code": "import pandas as pd\ntext = \"The Cat, sat! On the mat.\"\nclean = text.lower().replace(\",\", \"\").replace(\"!\", \"\").replace(\".\", \"\")\ntokens = clean.split()\nquotation = pd.DataFrame({\"token\": tokens})\nprint(\"tokens:\", tokens)\nprint(\"count:\", len(tokens))\nprint(quotation.to_string(index=False))",
      "tip": "Lowercasing and stripping punctuation happen before the split. The cleaned tokens are ready for a vocabulary.",
      "output": "tokens: ['the', 'cat', 'sat', 'on', 'the', 'mat']\ncount: 6\ntoken\n  the\n  cat\n  sat\n   on\n  the\n  mat"
    },
    "task": "Write a sentence about your favourite food in {{v:phrasebook}}. Clean it with {{fn:text.lower}} and {{fn:str.replace}}, split it with {{fn:split}}, then print the tokens with {{fn:print}}.",
    "expected": "",
    "open": true,
    "hint": "Lowercase the whole sentence first, remove commas and full stops with replace, then split on spaces.",
    "require": {
      "re": /\.lower\s*\([\s\S]*\.split\s*\([\s\S]*print\s*\(/,
      "message": "Lowercase the whole sentence first, remove commas and full stops with replace, then split on spaces."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "build a vocabulary",
    "ref": {
      "title": "vocabulary",
      "text": "A vocabulary is the fixed set of words the model knows. Build it from a small paragraph with sorted(set(tokens)).",
      "code": "tokens = \"the cat sat. the dog sat. the cat ran.\".lower().replace(\".\", \"\").split()\nvocab = sorted(set(tokens))\nstanza = pd.DataFrame({\"word\": vocab})",
      "line": "A vocabulary is the fixed set of words the model knows"
    },
    "lesson": {
      "lead": "The vocabulary fixes the slots for every count vector. Build it once from the text, then reuse it.",
      "steps": [
        "Use a small fixed paragraph about a cat and a dog.",
        "Clean and split it, then build vocab = sorted(set(tokens)).",
        "Put the vocabulary in a Pandas table and print its size, the table and whether bird is known."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat. the dog sat. the cat ran.\"\ntokens = text.lower().replace(\".\", \"\").split()\nvocab = sorted(set(tokens))\nverse = pd.DataFrame({\"word\": vocab})\nprint(\"vocab size:\", len(vocab))\nprint(verse.to_string(index=False))\nprint(\"unknown word bird in vocab:\", \"bird\" in vocab)",
      "tip": "The vocabulary has five words: cat, dog, ran, sat, the. A word not in the table is unknown.",
      "output": "vocab size: 5\nword\n cat\n dog\n ran\n sat\n the\nunknown word bird in vocab: False"
    },
    "task": "Set {{v:thesaurus}} to {{s:\"a small cat. a small dog. the dog ran.\"}}. Build {{v:vocab}} with {{fn:sorted}} and {{fn:set}} after lowercasing and removing full stops. Print the vocabulary size, the vocabulary table, and whether {{s:\"bird\"}} is in {{v:vocab}} to show {{out:vocab size: 6\\nword\\na\\ncat\\ndog\\nran\\nsmall\\nthe\\nunknown word bird in vocab: false}}.",
    "expected": "vocab size: 6\nword\na\ncat\ndog\nran\nsmall\nthe\nunknown word bird in vocab: false",
    "hint": "Split the cleaned thesaurus, pass it to set, then wrap that in sorted.",
    "require": {
      "re": /sorted\s*\([\s\S]*set\s*\([\s\S]*"bird" in vocab/,
      "message": "Split the cleaned thesaurus, pass it to set, then wrap that in sorted."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your sentences, count vectors",
    "intro": "No new words. Pick three short sentences, share their words and print a count row for each.",
    "task": "Pick three short sentences that share some words, like {{s:\"jam tart\"}}. Build the shared sorted vocabulary and one count row per sentence with a loop, putting {{s:\"sentence\"}} first. Print the table and the vocabulary length with a label.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*for\s+\w+\s+in\s+sentences\s*:)/,
      "message": "Split your sentences into words, build one count row per sentence over the shared sorted vocabulary, and print the table."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "count vector per sentence",
    "ref": {
      "title": "one vector per sentence",
      "text": "A count vector has one slot per vocabulary word. Its length is the vocabulary size, not the sentence length.",
      "code": "vocab = [\"cat\", \"dog\", \"sat\", \"the\"]\nwords = \"the cat sat\".split()\ncounts = [words.count(telegram) for telegram in vocab]\nmemo = pd.DataFrame({\"word\": vocab, \"count\": counts})",
      "line": "A count vector has one slot per vocabulary word"
    },
    "lesson": {
      "lead": "Each sentence becomes one row of counts. The row length stays the same even when the sentence length changes.",
      "steps": [
        "Set vocab = [\"cat\", \"dog\", \"sat\", \"the\"] and split \"the cat sat\".",
        "Count each vocabulary word in the sentence.",
        "Print the count table, vector length and the sum of the counts."
      ],
      "code": "import pandas as pd\nvocab = [\"cat\", \"dog\", \"sat\", \"the\"]\nwords = \"the cat sat\".split()\ncounts = [words.count(chorus) for chorus in vocab]\npostcard = pd.DataFrame({\"word\": vocab, \"count\": counts})\nprint(postcard.to_string(index=False))\nprint(\"vector length:\", len(counts))\nprint(\"sum:\", sum(counts))",
      "tip": "The vector has four slots because the vocabulary has four words. The sum is three because the sentence has three words.",
      "output": "word  count\n cat      1\n dog      0\n sat      1\n the      1\nvector length: 4\nsum: 3"
    },
    "task": "Set {{v:vocab}} to {{s:\"cup\"}}, {{s:\"mug\"}} and {{s:\"pot\"}}, and {{v:primer}} to {{s:\"cup cup pot\"}} split into primer. Count each vocabulary word, print the table, the vector length and the sum of the counts to show {{out:word count\\ncup 2\\nmug 0\\npot 1\\nvector length: 3\\nsum: 3}}.",
    "expected": "word count\ncup 2\nmug 0\npot 1\nvector length: 3\nsum: 3",
    "hint": "Build counts with primer.count(w) for each word in vocab, then print len(counts) and sum(counts).",
    "require": {
      "re": /primer\.count[\s\S]*sum\s*\(\s*counts\s*\)/,
      "message": "Build counts with primer.count(w) for each word in vocab, then print len(counts) and sum(counts)."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "dot product compares vectors",
    "ref": {
      "title": "dot product",
      "text": "A dot product multiplies matching slots and adds the results. It grows when two vectors share large counts.",
      "code": "a = pd.Series([1, 0, 1], index=[\"cat\", \"dog\", \"sat\"])\nb = pd.Series([0, 1, 1], index=[\"cat\", \"dog\", \"sat\"])\ndot = int((a * b).sum())",
      "line": "A dot product multiplies matching slots and adds the results"
    },
    "lesson": {
      "lead": "The dot product is a simple similarity score. Shared words add to it; words that appear in only one vector add zero.",
      "steps": [
        "Make two count vectors as Pandas Series with the same index.",
        "Multiply matching slots and sum them.",
        "Print both vectors, the dot product and the shared word count."
      ],
      "code": "import pandas as pd\na = pd.Series([1, 0, 1], index=[\"cat\", \"dog\", \"sat\"])\nb = pd.Series([0, 1, 1], index=[\"cat\", \"dog\", \"sat\"])\ndot = int((a * b).sum())\nprint(\"a:\", a.tolist(), \"b:\", b.tolist())\nprint(\"dot:\", dot)\nprint(\"shared words:\", int(((a > 0) & (b > 0)).sum()))",
      "tip": "Only sat appears in both vectors, so the dot product is 1. The other slots multiply by zero.",
      "output": "a: [1, 0, 1] b: [0, 1, 1]\ndot: 1\nshared words: 1"
    },
    "task": "Make {{v:a}} and {{v:reader}} as {{fn:pd.Series}} with index {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"z\"}}. Give {{v:a}} the values {{n:1}}, {{n:2}} and {{n:0}}, and {{v:reader}} the values {{n:2}}, {{n:0}} and {{n:3}}. Print both lists, the dot product and the shared-word count to show {{out:a: [1, 2, 0] b: [2, 0, 3]\\ndot: 2\\nshared words: 1}}.",
    "expected": "a: [1, 2, 0] b: [2, 0, 3]\ndot: 2\nshared words: 1",
    "hint": "Multiply the two Series and call .sum(), then count where both values are greater than zero.",
    "require": {
      "re": /pd\.Series[\s\S]*\(a \* reader\)\.sum[\s\S]*shared words/,
      "message": "Multiply the two Series and call .sum(), then count where both values are greater than zero."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "cosine compares direction",
    "ref": {
      "title": "cosine",
      "text": "Cosine divides the dot product by the lengths of both vectors. It compares direction and ignores how long the vectors are.",
      "code": "dot = int((a * b).sum())\nlen_a = math.sqrt(int((a * a).sum()))\nlen_b = math.sqrt(int((b * b).sum()))\ncosine = dot / (len_a * len_b)",
      "line": "Cosine divides the dot product by the lengths of both vectors"
    },
    "lesson": {
      "lead": "A dot product grows with length. Cosine removes length, so a short sentence and a long sentence can still score 1.0 if they point the same way.",
      "steps": [
        "Make two count vectors as Pandas Series.",
        "Compute the dot product and both vector lengths with math.sqrt.",
        "Print the dot, rounded lengths, rounded cosine and that cosine ignores length."
      ],
      "code": "import math\nimport pandas as pd\na = pd.Series([1, 0, 1], index=[\"cat\", \"dog\", \"sat\"])\nnotice = pd.Series([0, 1, 1], index=[\"cat\", \"dog\", \"sat\"])\ndot = int((a * notice).sum())\nlen_a = math.sqrt(int((a * a).sum()))\nlen_b = math.sqrt(int((notice * notice).sum()))\ncosine = dot / (len_a * len_b)\nprint(\"dot:\", dot, \"lengths:\", round(len_a, 3), round(len_b, 3))\nprint(\"cosine:\", round(cosine, 3))\nprint(\"cosine ignores length: True\")",
      "tip": "Both vectors have length about 1.414. The dot is 1, so the cosine is 1 / 2 = 0.5.",
      "output": "dot: 1 lengths: 1.414 1.414\ncosine: 0.5\ncosine ignores length: True"
    },
    "task": "Make {{v:a}} with values {{n:1}}, {{n:0}} and {{n:1}}, and {{v:speller}} with values {{n:0}}, {{n:2}} and {{n:2}}, both on index {{s:\"p\"}}, {{s:\"q\"}} and {{s:\"r\"}}. Print the dot product and rounded lengths, the rounded cosine, and {{s:\"cosine ignores length: true\"}} to show {{out:dot: 2 lengths: 1.414 2.828\\ncosine: 0.5\\ncosine ignores length: true}}.",
    "expected": "dot: 2 lengths: 1.414 2.828\ncosine: 0.5\ncosine ignores length: true",
    "hint": "Use math.sqrt on each Series multiplied by itself, then divide the dot by the product of the lengths.",
    "require": {
      "re": /math\.sqrt[\s\S]*cosine[\s\S]*round\s*\(/,
      "message": "Use math.sqrt on each Series multiplied by itself, then divide the dot by the product of the lengths."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "why counts miss meaning",
    "ref": {
      "title": "counts miss order",
      "text": "Counts lose word order. \"dog bites man\" and \"man bites dog\" have the same counts, but they do not mean the same thing.",
      "code": "sentences = [\"dog bites man\", \"man bites dog\"]\nvocab = sorted({my_phrasebook for s in sentences for my_phrasebook in s.split()})\nrows = [[s.split().count(my_phrasebook) for my_phrasebook in vocab] for s in sentences]\nmy_thesaurus = pd.DataFrame(rows, columns=vocab, index=sentences)",
      "line": "Counts lose word order"
    },
    "lesson": {
      "lead": "A count vector is a bag of words. It knows which words appear and how often, but not where they sit.",
      "steps": [
        "Set two sentences with the same words in a different order.",
        "Build one count row for each sentence over the shared vocabulary.",
        "Print the table, that the counts are the same and that the meaning is not."
      ],
      "code": "import pandas as pd\nsentences = [\"dog bites man\", \"man bites dog\"]\nvocab = sorted({my_glossary for s in sentences for my_glossary in s.split()})\nrows = [[s.split().count(my_glossary) for my_glossary in vocab] for s in sentences]\nmy_lexicon = pd.DataFrame(rows, columns=vocab, index=sentences)\nprint(my_lexicon.to_string())\nprint(\"same counts: True\", \"same meaning: False\")",
      "tip": "The rows are identical because both sentences use the same three words once. The order is gone.",
      "output": "               bites  dog  man\ndog bites man      1    1    1\nman bites dog      1    1    1\nsame counts: True same meaning: False"
    },
    "task": "Set {{v:sentences}} to {{s:\"bird ate seed\"}} and {{s:\"seed ate bird\"}}. Build count rows over the shared vocabulary, use the sentences as the index, and print the table and the same-counts line to show {{out:ate bird seed\\nbird ate seed 1 1 1\\nseed ate bird 1 1 1\\nsame counts: true same meaning: false}}.",
    "expected": "ate bird seed\nbird ate seed 1 1 1\nseed ate bird 1 1 1\nsame counts: true same meaning: false",
    "hint": "Pass index=sentences to pd.DataFrame so both sentence rows are labelled.",
    "require": {
      "re": /columns=vocab, index=sentences[\s\S]*to_string\s*\(\)[\s\S]*same counts/,
      "message": "Pass index=sentences to pd.DataFrame so both sentence rows are labelled."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "hand-made vectors for words",
    "ref": {
      "title": "hand-made vectors",
      "text": "A word vector can hold several numbers. Here each word has four numbers.",
      "code": "vectors = {\"cat\": [1.0, 0.0, 1.0, 0.0], \"dog\": [0.9, 0.1, 0.9, 0.1], \"car\": [0.0, 1.0, 0.0, 1.0]}\nmy_article = pd.DataFrame(vectors, index=[\"f1\", \"f2\", \"f3\", \"f4\"]).T\ndist = lambda a, my_essay: math.sqrt(sum((my_story - my_fable) ** 2 for my_story, my_fable in zip(a, my_essay)))",
      "line": "A word vector can hold several numbers"
    },
    "lesson": {
      "lead": "Four numbers per word give a small meaning space. Cat and dog sit near each other because their numbers are close.",
      "steps": [
        "Make a dict of four-number vectors for cat, dog and car.",
        "Turn it into a Pandas table with one row per word.",
        "Print the table and the cat-dog, cat-car and dog-car distances."
      ],
      "code": "import math\nimport pandas as pd\nvectors = {\"cat\": [1.0, 0.0, 1.0, 0.0], \"dog\": [0.9, 0.1, 0.9, 0.1], \"car\": [0.0, 1.0, 0.0, 1.0]}\nmy_reader = pd.DataFrame(vectors, index=[\"f1\", \"f2\", \"f3\", \"f4\"]).T\ndist = lambda a, my_speller: math.sqrt(sum((my_journal - my_column) ** 2 for my_journal, my_column in zip(a, my_speller)))\nprint(my_reader.to_string())\nprint(\"cat-dog:\", round(dist(vectors[\"cat\"], vectors[\"dog\"]), 2))\nprint(\"cat-car:\", round(dist(vectors[\"cat\"], vectors[\"car\"]), 2))\nprint(\"dog-car:\", round(dist(vectors[\"dog\"], vectors[\"car\"]), 2))",
      "tip": "Cat and dog are close because their four numbers are close. Car is far because its numbers point in a different direction.",
      "output": "      f1   f2   f3   f4\ncat  1.0  0.0  1.0  0.0\ndog  0.9  0.1  0.9  0.1\ncar  0.0  1.0  0.0  1.0\ncat-dog: 0.2\ncat-car: 2.0\ndog-car: 1.8"
    },
    "task": "Make {{v:vectors}} with four numbers each: {{s:\"rain\"}} has {{n:1.0}}, {{n:0.2}}, {{n:1.0}}, {{n:0.2}}; {{s:\"storm\"}} has {{n:0.9}}, {{n:0.3}}, {{n:0.9}}, {{n:0.3}}; {{s:\"desk\"}} has {{n:0.0}}, {{n:1.0}}, {{n:0.0}}, {{n:1.0}}. Build a table with rows as words, then print the table and the rounded distances for rain-storm, rain-desk and storm-desk to show {{out:f1 f2 f3 f4\\nrain 1.0 0.2 1.0 0.2\\nstorm 0.9 0.3 0.9 0.3\\ndesk 0.0 1.0 0.0 1.0\\nrain-storm: 0.2\\nrain-desk: 1.81\\nstorm-desk: 1.61}}.",
    "expected": "f1 f2 f3 f4\nrain 1.0 0.2 1.0 0.2\nstorm 0.9 0.3 0.9 0.3\ndesk 0.0 1.0 0.0 1.0\nrain-storm: 0.2\nrain-desk: 1.81\nstorm-desk: 1.61",
    "hint": "Use a dictionary of four-number lists, DataFrame(...).T, and the square-root distance over zip.",
    "require": {
      "re": /math\.sqrt[\s\S]*zip\s*\([\s\S]*dist\s*\(/,
      "message": "Use a dictionary of four-number lists, DataFrame(...).T, and the square-root distance over zip."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your cosine pair",
    "intro": "No new words. Pick two short sentences, build count vectors and compare them with dot and cosine.",
    "task": "Pick two short sentences that share words, like {{s:\"the sun rose\"}} and {{s:\"the moon rose\"}}. Build count vectors over the shared sorted vocabulary and print the table with a label. Compute the dot product and cosine similarity of the two rows and print both rounded to three places, then print whether counts miss word order with {{s:\"counts miss order: True\"}} and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*math\.sqrt\s*\()/,
      "message": "Split your sentences, build count vectors over the shared sorted vocabulary, and compute the cosine with math.sqrt."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "words as points in space",
    "ref": {
      "title": "points in space",
      "text": "A word vector is a point in a space. Two numbers per word make a flat map.",
      "code": "points = {\"cat\": (1.0, 1.0), \"dog\": (1.2, 1.1), \"car\": (4.0, 4.0)}\nmy_lyric = pd.DataFrame(points, index=[\"x\", \"y\"]).T\ndist = lambda a, my_caption: math.sqrt(sum((x - y) ** 2 for x, y in zip(a, my_caption)))",
      "line": "A word vector is a point in a space"
    },
    "lesson": {
      "lead": "A point in space is just a list of numbers. Here each word has two numbers, so you can draw it on a flat map.",
      "steps": [
        "Make a dict of two-number points for cat, dog and car.",
        "Turn it into a Pandas table with one row per word.",
        "Print the table, the cat-dog and cat-car distances, and the close-means-small note."
      ],
      "code": "import math\nimport pandas as pd\npoints = {\"cat\": (1.0, 1.0), \"dog\": (1.2, 1.1), \"car\": (4.0, 4.0)}\nmy_tale = pd.DataFrame(points, index=[\"x\", \"y\"]).T\ndist = lambda a, my_poem: math.sqrt(sum((x - y) ** 2 for x, y in zip(a, my_poem)))\nprint(my_tale.to_string())\nprint(\"cat-dog:\", round(dist(points[\"cat\"], points[\"dog\"]), 2))\nprint(\"cat-car:\", round(dist(points[\"cat\"], points[\"car\"]), 2))\nprint(\"close means small distance: True\")",
      "tip": "Cat and dog are close on the map. Car is far away. The distance is the length of the straight line between the points.",
      "output": "       x    y\ncat  1.0  1.0\ndog  1.2  1.1\ncar  4.0  4.0\ncat-dog: 0.22\ncat-car: 4.24\nclose means small distance: True"
    },
    "task": "Make {{v:points}} with two-number tuples: {{s:\"north\"}} is {{n:1.0}}, {{n:1.0}}; {{s:\"east\"}} is {{n:1.1}}, {{n:1.2}}; {{s:\"west\"}} is {{n:4.0}}, {{n:3.0}}. Build a table with rows as words and print the table, the north-east and north-west rounded distances, and {{s:\"close means small distance: true\"}} to show {{out:x y\\nnorth 1.0 1.0\\neast 1.1 1.2\\nwest 4.0 3.0\\nnorth-east: 0.22\\nnorth-west: 3.61\\nclose means small distance: true}}.",
    "expected": "x y\nnorth 1.0 1.0\neast 1.1 1.2\nwest 4.0 3.0\nnorth-east: 0.22\nnorth-west: 3.61\nclose means small distance: true",
    "hint": "Use a dictionary of two-number tuples, DataFrame(...).T, and the same distance lambda.",
    "require": {
      "re": /math\.sqrt[\s\S]*zip\s*\([\s\S]*close means small distance/,
      "message": "Use a dictionary of two-number tuples, DataFrame(...).T, and the same distance lambda."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "close means small distance",
    "ref": {
      "title": "distance",
      "text": "Close means a small distance. With four numbers per word, the distance adds the squared gaps in all four slots.",
      "code": "vectors = {\"sun\": [1.0, 0.0, 1.0, 0.0], \"sunny\": [0.9, 0.1, 0.9, 0.1], \"rain\": [0.0, 1.0, 0.0, 1.0]}\nmy_quotation = pd.DataFrame(vectors, index=[\"f1\", \"f2\", \"f3\", \"f4\"]).T\ndist = lambda a, my_refrain: math.sqrt(sum((my_verse - my_stanza) ** 2 for my_verse, my_stanza in zip(a, my_refrain)))",
      "line": "Close means a small distance"
    },
    "lesson": {
      "lead": "A small distance means the numbers are close in every slot. Sun and sunny should be closer than sun and rain.",
      "steps": [
        "Make four-number vectors for sun, sunny and rain.",
        "Put them in a Pandas table.",
        "Print the table, all three distances and the smallest pair."
      ],
      "code": "import math\nimport pandas as pd\nvectors = {\"sun\": [1.0, 0.0, 1.0, 0.0], \"sunny\": [0.9, 0.1, 0.9, 0.1], \"rain\": [0.0, 1.0, 0.0, 1.0]}\nmy_headline = pd.DataFrame(vectors, index=[\"f1\", \"f2\", \"f3\", \"f4\"]).T\ndist = lambda a, my_blurb: math.sqrt(sum((my_snippet - my_excerpt) ** 2 for my_snippet, my_excerpt in zip(a, my_blurb)))\nprint(my_headline.to_string())\nprint(\"sun-sunny:\", round(dist(vectors[\"sun\"], vectors[\"sunny\"]), 2))\nprint(\"sun-rain:\", round(dist(vectors[\"sun\"], vectors[\"rain\"]), 2))\nprint(\"smallest pair: sun-sunny\")",
      "tip": "Sun and sunny differ in small steps, so their distance is small. Rain points in a different direction.",
      "output": "        f1   f2   f3   f4\nsun    1.0  0.0  1.0  0.0\nsunny  0.9  0.1  0.9  0.1\nrain   0.0  1.0  0.0  1.0\nsun-sunny: 0.2\nsun-rain: 2.0\nsmallest pair: sun-sunny"
    },
    "task": "Make {{v:vectors}} with four-number vectors: {{s:\"high\"}} has {{n:1.0}}, {{n:0.2}}, {{n:1.0}}, {{n:0.2}}; {{s:\"low\"}} has {{n:0.8}}, {{n:0.4}}, {{n:0.8}}, {{n:0.4}}; {{s:\"far\"}} has {{n:0.0}}, {{n:1.0}}, {{n:0.0}}, {{n:1.0}}. Print the table, the high-low and high-far rounded distances, and the smallest pair line to show {{out:f1 f2 f3 f4\\nhigh 1.0 0.2 1.0 0.2\\nlow 0.8 0.4 0.8 0.4\\nfar 0.0 1.0 0.0 1.0\\nhigh-low: 0.4\\nhigh-far: 1.81\\nsmallest pair: high-low}}.",
    "expected": "f1 f2 f3 f4\nhigh 1.0 0.2 1.0 0.2\nlow 0.8 0.4 0.8 0.4\nfar 0.0 1.0 0.0 1.0\nhigh-low: 0.4\nhigh-far: 1.81\nsmallest pair: high-low",
    "hint": "Use high [1.0, 0.2, 1.0, 0.2], low [0.8, 0.4, 0.8, 0.4] and far [0.0, 1.0, 0.0, 1.0], then apply the distance lambda.",
    "require": {
      "re": /math\.sqrt[\s\S]*dist\s*\([\s\S]*smallest pair/,
      "message": "Use high [1.0, 0.2, 1.0, 0.2], low [0.8, 0.4, 0.8, 0.4] and far [0.0, 1.0, 0.0, 1.0], then apply the distance lambda."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a tiny embedding table",
    "ref": {
      "title": "embedding table",
      "text": "An embedding table has one row per word and one column per number. This table is hand-made, with four numbers per word.",
      "code": "table = pd.DataFrame({\n    \"d1\": [1.0, 0.9, 0.0, 1.0],\n    \"d2\": [0.0, 0.1, 1.0, 0.0],\n    \"d3\": [1.0, 0.9, 0.0, 1.0],\n    \"d4\": [0.0, 0.1, 1.0, 0.0]\n}, index=[\"cat\", \"dog\", \"car\", \"the\"])",
      "line": "An embedding table has one row per word and one column per number"
    },
    "lesson": {
      "lead": "The embedding table is the model's number table for words. Each row is a word; each column is one number in its vector.",
      "steps": [
        "Make a Pandas table with four rows and four number columns.",
        "Use cat, dog, car and the as the row names.",
        "Print the table, its shape and the row for cat."
      ],
      "code": "import pandas as pd\ntable = pd.DataFrame({\n    \"d1\": [1.0, 0.9, 0.0, 1.0],\n    \"d2\": [0.0, 0.1, 1.0, 0.0],\n    \"d3\": [1.0, 0.9, 0.0, 1.0],\n    \"d4\": [0.0, 0.1, 1.0, 0.0]\n}, index=[\"cat\", \"dog\", \"car\", \"the\"])\nprint(table.to_string())\nprint(\"shape:\", table.shape)\nprint(\"cat row:\", table.loc[\"cat\"].tolist())",
      "tip": "The table shape is (4, 4): four words and four numbers per word. The row for cat is the vector for cat.",
      "output": "      d1   d2   d3   d4\ncat  1.0  0.0  1.0  0.0\ndog  0.9  0.1  0.9  0.1\ncar  0.0  1.0  0.0  1.0\nthe  1.0  0.0  1.0  0.0\nshape: (4, 4)\ncat row: [1.0, 0.0, 1.0, 0.0]"
    },
    "task": "Build an embedding table with rows {{s:\"oak\"}}, {{s:\"elm\"}}, {{s:\"fir\"}} and {{s:\"ash\"}}. Set {{v:d1}} and {{v:d3}} to [{{n:1.0}}, {{n:0.8}}, {{n:0.0}}, {{n:0.4}}]; set {{v:d2}} and {{v:d4}} to [{{n:0.0}}, {{n:0.2}}, {{n:1.0}}, {{n:0.6}}]. Print the table, its shape and the oak row list to show {{out:d1 d2 d3 d4\\noak 1.0 0.0 1.0 0.0\\nelm 0.8 0.2 0.8 0.2\\nfir 0.0 1.0 0.0 1.0\\nash 0.4 0.6 0.4 0.6\\nshape: (4, 4)\\noak row: [1.0, 0.0, 1.0, 0.0]}}.",
    "expected": "d1 d2 d3 d4\noak 1.0 0.0 1.0 0.0\nelm 0.8 0.2 0.8 0.2\nfir 0.0 1.0 0.0 1.0\nash 0.4 0.6 0.4 0.6\nshape: (4, 4)\noak row: [1.0, 0.0, 1.0, 0.0]",
    "hint": "Pass four columns d1 to d4 and the word list as index; use table.loc[\"oak\"].tolist() for the row.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*\.shape[\s\S]*\.loc\["oak"\]/,
      "message": "Pass four columns d1 to d4 and the word list as index; use table.loc[\"oak\"].tolist() for the row."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sentence mean vector",
    "ref": {
      "title": "sentence mean",
      "text": "A sentence can become one vector: take the mean of its word vectors. The mean keeps the same number of slots as one word vector.",
      "code": "words = \"the cat sat\".split()\nrows = table.loc[words]\nmean = rows.mean()\nprint(mean.round(3).tolist())",
      "line": "A sentence can become one vector: take the mean of its word vectors"
    },
    "lesson": {
      "lead": "The mean vector is the average of the word rows. It gives one fixed-size vector for a whole sentence.",
      "steps": [
        "Use the tiny embedding table for the, cat and sat.",
        "Select those rows and take their mean.",
        "Print the words, the mean vector rounded to three places, and its length."
      ],
      "code": "import pandas as pd\ntable = pd.DataFrame({\n    \"d1\": [1.0, 0.9, 0.0, 1.0],\n    \"d2\": [0.0, 0.1, 1.0, 0.0],\n    \"d3\": [1.0, 0.9, 0.0, 1.0],\n    \"d4\": [0.0, 0.1, 1.0, 0.0]\n}, index=[\"cat\", \"dog\", \"car\", \"the\"])\ntable.loc[\"sat\"] = [0.8, 0.2, 0.8, 0.2]\nwords = \"the cat sat\".split()\nrows = table.loc[words]\nmean = rows.mean()\nprint(\"words:\", words)\nprint(\"mean:\", mean.round(3).tolist())\nprint(\"length:\", len(mean))",
      "tip": "The mean has four numbers because each word vector has four numbers. The sentence length does not change the vector length.",
      "output": "words: ['the', 'cat', 'sat']\nmean: [0.933, 0.067, 0.933, 0.067]\nlength: 4"
    },
    "task": "Build a table with rows {{s:\"north\"}}, {{s:\"south\"}}, {{s:\"east\"}} and {{s:\"west\"}}: {{s:\"d1\"}} and {{s:\"d3\"}} are {{n:1.0}}, {{n:0.9}}, {{n:0.0}}, {{n:0.2}}; {{s:\"d2\"}} and {{s:\"d4\"}} are {{n:0.1}}, {{n:0.2}}, {{n:1.0}}, {{n:0.8}}. Add row {{s:\"run\"}} at {{n:0.7}}, {{n:0.3}}, {{n:0.7}}, {{n:0.3}}. Make {{v:words}} from {{s:\"north run\"}}, take the mean of those rows, and print the words, rounded mean vector and length to show {{out:words: ['north', 'run']\\nmean: [0.85, 0.2, 0.85, 0.2]\\nlength: 4}}.",
    "expected": "words: ['north', 'run']\nmean: [0.85, 0.2, 0.85, 0.2]\nlength: 4",
    "hint": "Use table.loc[words] to select the rows, then .mean() across them and round to three places.",
    "require": {
      "re": /\.loc\[words\][\s\S]*\.mean\(\)[\s\S]*round\s*\(/,
      "message": "Use table.loc[words] to select the rows, then .mean() across them and round to three places."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "compare two sentences",
    "ref": {
      "title": "sentence cosine",
      "text": "Turn each sentence into a mean vector, then compare the two vectors with cosine. A high score means the sentences point the same way.",
      "code": "a = table.loc[\"the cat sat\".split()].mean()\nmy_postcard = table.loc[\"the dog sat\".split()].mean()\ncosine = (a * my_postcard).sum() / (math.sqrt((a * a).sum()) * math.sqrt((my_postcard * my_postcard).sum()))",
      "line": "Turn each sentence into a mean vector, then compare the two vectors with cosine"
    },
    "lesson": {
      "lead": "The mean vector lets you compare whole sentences. Cosine gives one score for the pair.",
      "steps": [
        "Use the tiny embedding table with the, cat, dog and sat.",
        "Take the mean vector for \"the cat sat\" and for \"the dog sat\".",
        "Print both mean vectors, the cosine rounded to three places, and the closer pair."
      ],
      "code": "import math\nimport pandas as pd\ntable = pd.DataFrame({\n    \"d1\": [1.0, 0.9, 0.0, 1.0],\n    \"d2\": [0.0, 0.1, 1.0, 0.0],\n    \"d3\": [1.0, 0.9, 0.0, 1.0],\n    \"d4\": [0.0, 0.1, 1.0, 0.0]\n}, index=[\"cat\", \"dog\", \"car\", \"the\"])\ntable.loc[\"sat\"] = [0.8, 0.2, 0.8, 0.2]\na = table.loc[\"the cat sat\".split()].mean()\nmy_chorus = table.loc[\"the dog sat\".split()].mean()\ncosine = (a * my_chorus).sum() / (math.sqrt((a * a).sum()) * math.sqrt((my_chorus * my_chorus).sum()))\nprint(\"cat mean:\", a.round(3).tolist())\nprint(\"dog mean:\", my_chorus.round(3).tolist())\nprint(\"cosine:\", round(cosine, 3))\nprint(\"closer pair: cat-dog\")",
      "tip": "Cat and dog have close rows, so their sentence means are close too. The cosine is high.",
      "output": "cat mean: [0.933, 0.067, 0.933, 0.067]\ndog mean: [0.9, 0.1, 0.9, 0.1]\ncosine: 0.999\ncloser pair: cat-dog"
    },
    "task": "Use a table for rows {{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"green\"}} and {{s:\"the\"}}: {{s:\"d1\"}} and {{s:\"d3\"}} are {{n:1.0}}, {{n:0.8}}, {{n:0.1}}, {{n:0.9}}; {{s:\"d2\"}} and {{s:\"d4\"}} are {{n:0.1}}, {{n:0.3}}, {{n:0.9}}, {{n:0.2}}. Add row {{s:\"ran\"}} at {{n:0.8}}, {{n:0.2}}, {{n:0.8}}, {{n:0.2}}. Compare the mean vectors of {{v:first}} = {{s:\"the crimson ran\"}} and {{v:second}} = {{s:\"the indigo ran\"}} with cosine. Print both means, the cosine and the closer pair to show {{out:crimson mean: [0.9, 0.167, 0.9, 0.167]\\nindigo mean: [0.833, 0.233, 0.833, 0.233]\\ncosine: 0.996\\ncloser pair: crimson-indigo}}.",
    "expected": "crimson mean: [0.9, 0.167, 0.9, 0.167]\nindigo mean: [0.833, 0.233, 0.833, 0.233]\ncosine: 0.996\ncloser pair: crimson-indigo",
    "hint": "Select each sentence with table.loc[sentence.split()].mean(), then use the cosine formula.",
    "require": {
      "re": /\.mean\(\)[\s\S]*math\.sqrt[\s\S]*round\(cosine/,
      "message": "Select each sentence with table.loc[sentence.split()].mean(), then use the cosine formula."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your word points and nearest pair",
    "intro": "No new words. Pick word points and three sentences, then score every pair with cosine.",
    "task": "Pick three short sentences and a small table of word vectors called {{v:word_scores}}: choose four or more words and give each two numbers, like {{s:\"warm\"}} at {{n:0.9}} and {{n:0.1}}. Make each sentence vector by averaging its word vectors, score each pair with cosine similarity, and print each pair's score rounded to three places and the nearest pair. Print a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*math\.sqrt\s*\()(?=[\s\S]*for\s+\w+\s+in\s+sentences\s*:)(?=[\s\S]*nearest pair)/,
      "message": "Average word vectors for each sentence, compute cosine with math.sqrt, and print every pair score and the nearest pair."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "tokens are pieces, not words",
    "ref": {
      "title": "tokens",
      "text": "A real model often splits text into pieces, not whole words. A rare word can become two or three known pieces.",
      "code": "pieces = [\"un\", \"happy\"]\nmy_memo = pd.DataFrame({\"piece\": pieces})\nprint(\"word: unhappy\")\nprint(\"pieces:\", pieces)\nprint(\"whole word in vocab: False\")",
      "line": "A real model often splits text into pieces, not whole words"
    },
    "lesson": {
      "lead": "A token is a piece of text. It can be a whole word, part of a word, or a punctuation mark.",
      "steps": [
        "Take the word unhappy and split it by hand into un and happy.",
        "Put the pieces in a Pandas table.",
        "Print the word, the pieces, the piece count and that the whole word is not in the vocabulary."
      ],
      "code": "import pandas as pd\npieces = [\"un\", \"happy\"]\nmy_telegram = pd.DataFrame({\"piece\": pieces})\nprint(\"word: unhappy\")\nprint(\"pieces:\", pieces)\nprint(\"piece count:\", len(pieces))\nprint(\"whole word in vocab: False\")\nprint(my_telegram.to_string(index=False))",
      "tip": "The model can know un and happy even if it has never seen unhappy as one word. The pieces carry the meaning.",
      "output": "word: unhappy\npieces: ['un', 'happy']\npiece count: 2\nwhole word in vocab: False\npiece\n   un\nhappy"
    },
    "task": "Set {{v:word}} to {{s:\"unfold\"}} and split it into the pieces {{v:pieces}} = [{{s:\"un\"}}, {{s:\"fold\"}}]. Print the word, the pieces list, the piece count, whether the whole word is in the vocabulary, and the piece table to show {{out:word: unfold\\npieces: ['un', 'fold']\\npiece count: 2\\nwhole word in vocab: false\\npiece\\nun\\nfold}}.",
    "expected": "word: unfold\npieces: ['un', 'fold']\npiece count: 2\nwhole word in vocab: false\npiece\nun\nfold",
    "hint": "Put the two pieces in a list, make a one-column DataFrame, and print len(pieces).",
    "require": {
      "re": /pieces = \[[\s\S]*DataFrame[\s\S]*piece count/,
      "message": "Put the two pieces in a list, make a one-column DataFrame, and print len(pieces)."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "pieces build new words",
    "ref": {
      "title": "join pieces",
      "text": "Pieces can be joined back into a word. This is how a model can handle a word it has never seen as one token.",
      "code": "pieces = [\"play\", \"ing\"]\nword = \"\".join(pieces)\nmain_vocab = pd.DataFrame({\"piece\": pieces})\nprint(\"word:\", word)\nprint(\"pieces known: True\")",
      "line": "Pieces can be joined back into a word"
    },
    "lesson": {
      "lead": "The pieces are the known parts. Joining them gives the full word without a new vocabulary entry.",
      "steps": [
        "Set pieces = [\"play\", \"ing\"].",
        "Join them with an empty string.",
        "Print the pieces table, the joined word and that the pieces are known."
      ],
      "code": "import pandas as pd\npieces = [\"play\", \"ing\"]\nword = \"\".join(pieces)\nmy_notice = pd.DataFrame({\"piece\": pieces})\nprint(my_notice.to_string(index=False))\nprint(\"word:\", word)\nprint(\"pieces known: True\")",
      "tip": "The join uses no space because the pieces are parts of one word. A space would make two words.",
      "output": "piece\n play\n  ing\nword: playing\npieces known: True"
    },
    "task": "Set {{v:pieces}} to [{{s:\"hope\"}}, {{s:\"ful\"}}]. Join the pieces with {{fn:join}} into a word. Print the piece table, the joined word and {{s:\"pieces known: true\"}} to show {{out:piece\\nhope\\nful\\nword: hopeful\\npieces known: true}}.",
    "expected": "piece\nhope\nful\nword: hopeful\npieces known: true",
    "hint": "Use \"\".join(pieces) so there is no space between the pieces.",
    "require": {
      "re": /""\.join[\s\S]*DataFrame[\s\S]*pieces known/,
      "message": "Use \"\".join(pieces) so there is no space between the pieces."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "guess your own next word",
    "ref": {
      "title": "next-word guess",
      "text": "A simple language model guesses the next word from the words before it. Here the context is \"the cat\" and the counts are hand-made.",
      "code": "rows = [(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)]\ndf = pd.DataFrame(rows, columns=[\"context\", \"next\", \"count\"])\nbest = df.sort_values(\"count\", ascending=False).iloc[0]",
      "line": "A simple language model guesses the next word from the words before it"
    },
    "lesson": {
      "lead": "Prediction starts with a context. Count how often each next word follows that context, then pick the most likely one.",
      "steps": [
        "Make a small table of context, next word and count.",
        "Sort by count from high to low.",
        "Print the table, the best next word and its count."
      ],
      "code": "import pandas as pd\nrows = [(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)]\ndf = pd.DataFrame(rows, columns=[\"context\", \"next\", \"count\"])\nbest = df.sort_values(\"count\", ascending=False).iloc[0]\nprint(df.to_string(index=False))\nprint(\"guess:\", best[\"next\"], \"count:\", int(best[\"count\"]))",
      "tip": "The guess is the next word with the highest count. It is a simple rule, not a deep model.",
      "output": "context next  count\nthe cat  sat      2\nthe cat  ran      1\nguess: sat count: 2"
    },
    "task": "Choose a context of two words, such as {{s:\"we cook\"}}, and pick two or three next words with your own counts. Build {{v:rows}} as a list of dictionaries with the keys {{s:\"context\"}}, {{s:\"next\"}} and {{s:\"count\"}}, then make {{v:df}} with {{fn:pd.DataFrame}} and print the table. Sort {{v:df}} by {{s:\"count\"}} from largest to smallest and take {{fn:iloc}}[0] as the top row, then print one short sentence in your own words that gives the guess for your context, for example {{s:\"My guess after we cook is pasta.\"}}.",
    "expected": "",
    "hint": "Write rows = [{\"context\": context, \"next\": word, \"count\": number}, ...], make df = pd.DataFrame(rows), read best = df.sort_values(\"count\", ascending=False).iloc[0] and print a short sentence with best[\"next\"].",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*iloc\s*\[\s*0\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Build rows with context, next and count, make a DataFrame, sort by count and take iloc[0], then print your guess."
    },
    "intro": "Choose your own context, next words and counts, then let the counts pick a guess.",
    "open": true
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "follow counts choose a guess",
    "ref": {
      "title": "follow counts",
      "text": "A follow-count table stores how often each next word follows a context. The top row is the guess.",
      "code": "main_primer = [(\"I like\", \"tea\", 3), (\"I like\", \"coffee\", 1), (\"I like\", \"water\", 1)]\nmain_reader = pd.DataFrame(main_primer, columns=[\"context\", \"next\", \"count\"])\ntop = main_reader.loc[main_reader[\"count\"].idxmax()]",
      "line": "A follow-count table stores how often each next word follows a context"
    },
    "lesson": {
      "lead": "The table is the model's memory. It only knows the contexts and next words that someone put in it.",
      "steps": [
        "Make a follow-count table for the context \"I like\".",
        "Find the row with the largest count.",
        "Print the table, the top guess, its count and the total count."
      ],
      "code": "import pandas as pd\nmain_wordbook = [(\"I like\", \"tea\", 3), (\"I like\", \"coffee\", 1), (\"I like\", \"water\", 1)]\nmain_phrasebook = pd.DataFrame(main_wordbook, columns=[\"context\", \"next\", \"count\"])\ntop = main_phrasebook.loc[main_phrasebook[\"count\"].idxmax()]\nprint(main_phrasebook.to_string(index=False))\nprint(\"guess:\", top[\"next\"], \"count:\", int(top[\"count\"]))\nprint(\"total:\", int(main_phrasebook[\"count\"].sum()))",
      "tip": "Tea has the highest count, so it is the guess. The total shows how many examples the table has.",
      "output": "context   next  count\n I like    tea      3\n I like coffee      1\n I like  water      1\nguess: tea count: 3\ntotal: 5"
    },
    "task": "Set {{v:context}} to {{s:\"we drink\"}} and make follow counts {{v:counts}} = {water: 4, tea: 1, juice: 1}. Find the top row with {{fn:idxmax}}, then print the table, the guess, its count and the total to show {{out:context next count\\nwe drink water 4\\nwe drink tea 1\\nwe drink juice 1\\nguess: water count: 4\\ntotal: 6}}.",
    "expected": "context next count\nwe drink water 4\nwe drink tea 1\nwe drink juice 1\nguess: water count: 4\ntotal: 6",
    "hint": "Use df[\"count\"].idxmax() to get the row label, then df.loc[label].",
    "require": {
      "re": /df\.loc\[df\["count"\]\.idxmax\(\)\][\s\S]*total/,
      "message": "Use df[\"count\"].idxmax() to get the row label, then df.loc[label]."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "the guess depends on data",
    "ref": {
      "title": "data changes the guess",
      "text": "The same context can give a different guess when the data changes. The model has no other source of truth.",
      "code": "small = pd.DataFrame([(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)], columns=[\"context\", \"next\", \"count\"])\nbig = pd.DataFrame([(\"the cat\", \"sat\", 1), (\"the cat\", \"ran\", 3)], columns=[\"context\", \"next\", \"count\"])\nprint(\"small guess:\", small.loc[small[\"count\"].idxmax(), \"next\"])\nprint(\"big guess:\", big.loc[big[\"count\"].idxmax(), \"next\"])",
      "line": "The same context can give a different guess when the data changes"
    },
    "lesson": {
      "lead": "A guess is only as good as the counts behind it. Change the counts and the guess can change.",
      "steps": [
        "Make two small follow-count tables for the same context.",
        "Give them different counts.",
        "Print both guesses and that the data changes the guess."
      ],
      "code": "import pandas as pd\nsmall = pd.DataFrame([(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)], columns=[\"context\", \"next\", \"count\"])\nbig = pd.DataFrame([(\"the cat\", \"sat\", 1), (\"the cat\", \"ran\", 3)], columns=[\"context\", \"next\", \"count\"])\nprint(\"small guess:\", small.loc[small[\"count\"].idxmax(), \"next\"])\nprint(\"big guess:\", big.loc[big[\"count\"].idxmax(), \"next\"])\nprint(\"data changes guess: True\")",
      "tip": "The small table guesses sat. The big table guesses ran. Nothing else changed.",
      "output": "small guess: sat\nbig guess: ran\ndata changes guess: True"
    },
    "task": "Make two follow tables for {{v:context}} = {{s:\"the bird\"}}. Set {{v:small}} = {flew: 3, slept: 1} and {{v:big}} = {flew: 1, slept: 4}. Print each top guess and {{s:\"data changes guess: true\"}} to show {{out:small guess: flew\\nbig guess: slept\\ndata changes guess: true}}.",
    "expected": "small guess: flew\nbig guess: slept\ndata changes guess: true",
    "hint": "Use df.loc[df[\"count\"].idxmax(), \"next\"] on each table.",
    "require": {
      "re": /(?=[\s\S]*idxmax\s*\()(?=[\s\S]*data changes guess)(?=[\s\S]*print\s*\()/,
      "message": "Use df.loc[df[\"count\"].idxmax(), \"next\"] on each table."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your next-word guess",
    "intro": "No new words. Pick a context and three next words with counts, then take the top guess.",
    "task": "Pick a context phrase and three next words with counts you choose, like {{s:\"the cat\"}} followed by {{s:\"sat\"}} with {{n:3}}. Build a follow-count table, take the row with the highest count as your guess with {{fn:idxmax}}, and print the table, the guess, the top count and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*idxmax\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build a follow-count DataFrame, pick the top next word with idxmax() and print the table, guess and top count."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "unknown words get a marker",
    "ref": {
      "title": "unknown words",
      "text": "A fixed vocabulary cannot know every word. Replace words outside the vocabulary with a marker such as <unk>.",
      "code": "vocab = [\"cat\", \"dog\", \"sat\"]\nwords = \"the cat flew\".split()\nunknown = [main_story for main_story in words if main_story not in vocab]\nmarked = [main_story if main_story in vocab else \"<unk>\" for main_story in words]\nmain_fable = pd.DataFrame({\"word\": words, \"marked\": marked})",
      "line": "A fixed vocabulary cannot know every word"
    },
    "lesson": {
      "lead": "The marker keeps the sentence length and shows that a word was not known. It does not invent a meaning.",
      "steps": [
        "Set a small vocabulary and a sentence with unknown words.",
        "Find the unknown words and replace them with <unk>.",
        "Print the word/marked table, the unknown list and the unknown count."
      ],
      "code": "import pandas as pd\nvocab = [\"cat\", \"dog\", \"sat\"]\nwords = \"the cat flew\".split()\nunknown = [main_article for main_article in words if main_article not in vocab]\nmarked = [main_article if main_article in vocab else \"<unk>\" for main_article in words]\nmain_essay = pd.DataFrame({\"word\": words, \"marked\": marked})\nprint(main_essay.to_string(index=False))\nprint(\"unknown:\", unknown)\nprint(\"unknown count:\", len(unknown))",
      "tip": "The and flew are not in the vocabulary. Both become <unk>, so the model sees a known marker.",
      "output": "word marked\n the  <unk>\n cat    cat\nflew  <unk>\nunknown: ['the', 'flew']\nunknown count: 2"
    },
    "task": "Set {{v:vocab}} to {{s:\"scarlet\"}}, {{s:\"teal\"}} and {{s:\"fish\"}}, and split {{s:\"the scarlet bird\"}} into {{v:journal}}. Mark journal outside {{v:vocab}} as {{s:\"<unk>\"}}, then print the table, the unknown list and the unknown count to show {{out:word marked\\nthe <unk>\\nscarlet scarlet\\nbird <unk>\\nunknown: ['the', 'bird']\\nunknown count: 2}}.",
    "expected": "word marked\nthe <unk>\nscarlet scarlet\nbird <unk>\nunknown: ['the', 'bird']\nunknown count: 2",
    "hint": "Use list comprehensions with w not in vocab and the in operator.",
    "require": {
      "re": /not in vocab[\s\S]*<unk>[\s\S]*unknown count/,
      "message": "Use list comprehensions with w not in vocab and the in operator."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "bigrams keep some order",
    "ref": {
      "title": "bigrams",
      "text": "A bigram is a pair of words that sit next to each other. Bigram counts keep some word order that single-word counts lose.",
      "code": "words = \"dog bites man\".split()\nbigrams = [words[main_lyric] + \" \" + words[main_lyric + 1] for main_lyric in range(len(words) - 1)]\nmain_caption = pd.DataFrame({\"bigram\": bigrams})\nprint(main_caption.to_string(index=False))",
      "line": "A bigram is a pair of words that sit next to each other"
    },
    "lesson": {
      "lead": "A bigram is two words in order. \"dog bites\" and \"bites dog\" are different bigrams.",
      "steps": [
        "Split \"dog bites man\" into words.",
        "Make every neighbouring pair with a list comprehension.",
        "Print the bigram table, the bigram list and that order is kept."
      ],
      "code": "import pandas as pd\nwords = \"dog bites man\".split()\nbigrams = [words[main_tale] + \" \" + words[main_tale + 1] for main_tale in range(len(words) - 1)]\nmain_poem = pd.DataFrame({\"bigram\": bigrams})\nprint(main_poem.to_string(index=False))\nprint(\"bigrams:\", bigrams)\nprint(\"order kept: True\")",
      "tip": "The pair \"dog bites\" is not the same as \"bites dog\". That is the order information a bag of words loses.",
      "output": "   bigram\ndog bites\nbites man\nbigrams: ['dog bites', 'bites man']\norder kept: True"
    },
    "task": "Set {{v:words}} to {{s:\"small dog runs\"}} split into words and build its neighbouring bigrams. Print the bigram table, the bigram list and {{s:\"order kept: true\"}} to show {{out:bigram\\nsmall dog\\ndog runs\\nbigrams: ['small dog', 'dog runs']\\norder kept: true}}.",
    "expected": "bigram\nsmall dog\ndog runs\nbigrams: ['small dog', 'dog runs']\norder kept: true",
    "hint": "Loop with range(len(words) - 1) and join words[i] with words[i + 1].",
    "require": {
      "re": /range\(len\(words\) - 1\)[\s\S]*DataFrame[\s\S]*bigrams:/,
      "message": "Loop with range(len(words) - 1) and join words[i] with words[i + 1]."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "normalize counts by length",
    "ref": {
      "title": "normalized counts",
      "text": "A long sentence has larger counts than a short one. Divide each count by the total to compare the shares instead.",
      "code": "counts = pd.Series([2, 1, 1], index=[\"cat\", \"dog\", \"sat\"])\nshares = counts / counts.sum()\nmain_blurb = pd.DataFrame({\"count\": counts, \"share\": shares.round(3)})",
      "line": "A long sentence has larger counts than a short one"
    },
    "lesson": {
      "lead": "Normalized counts are shares. They sum to 1 and do not grow just because the sentence is long.",
      "steps": [
        "Make a count Series for cat, dog and sat.",
        "Divide by the total count to get shares.",
        "Print the count/share table, the share sum and that shares are length-free."
      ],
      "code": "import pandas as pd\ncounts = pd.Series([2, 1, 1], index=[\"cat\", \"dog\", \"sat\"])\nshares = counts / counts.sum()\nmain_headline = pd.DataFrame({\"count\": counts, \"share\": shares.round(3)})\nprint(main_headline.to_string())\nprint(\"share sum:\", round(shares.sum(), 3))\nprint(\"shares ignore length: True\")",
      "tip": "The shares are 0.5, 0.25 and 0.25. They add to 1, so the sentence length is no longer in the numbers.",
      "output": "     count  share\ncat      2   0.50\ndog      1   0.25\nsat      1   0.25\nshare sum: 1.0\nshares ignore length: True"
    },
    "task": "Set {{v:counts}} to ({{n:4}}, {{n:2}}, {{n:2}}) for {{s:\"sun\"}}, {{s:\"rain\"}} and {{s:\"snow\"}}. Turn them into shares and print the table, the rounded share sum and {{s:\"shares ignore length: true\"}} to show {{out:count share\\nsun 4 0.50\\nrain 2 0.25\\nsnow 2 0.25\\nshare sum: 1.0\\nshares ignore length: true}}.",
    "expected": "count share\nsun 4 0.50\nrain 2 0.25\nsnow 2 0.25\nshare sum: 1.0\nshares ignore length: true",
    "hint": "Divide the Series by its sum, then round the shares for the table and the sum.",
    "require": {
      "re": /(?=[\s\S]*counts\s*\/\s*counts\.sum\s*\(\s*\))(?=[\s\S]*share sum)(?=[\s\S]*shares ignore length)/,
      "message": "Divide the Series by its sum, then round the shares for the table and the sum."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "cosine ignores length",
    "ref": {
      "title": "cosine and length",
      "text": "The dot product grows when a vector gets longer. Cosine removes that growth by dividing by both lengths.",
      "code": "a = pd.Series([1, 1], index=[\"x\", \"y\"])\nb = pd.Series([2, 2], index=[\"x\", \"y\"])\ndot = int((a * b).sum())\ncosine = dot / (math.sqrt(int((a * a).sum())) * math.sqrt(int((b * b).sum())))",
      "line": "The dot product grows when a vector gets longer"
    },
    "lesson": {
      "lead": "The dot product grows when a vector gets longer. Cosine removes that growth by dividing by both lengths.",
      "steps": [
        "Make a short vector and a longer vector that point the same way.",
        "Compute the dot product and the cosine.",
        "Print the vectors, dot, cosine and the two plain notes."
      ],
      "code": "import math\nimport pandas as pd\na = pd.Series([1, 1], index=[\"x\", \"y\"])\nb = pd.Series([2, 2], index=[\"x\", \"y\"])\ndot = int((a * b).sum())\ncosine = dot / (math.sqrt(int((a * a).sum())) * math.sqrt(int((b * b).sum())))\nprint(\"a:\", a.tolist(), \"b:\", b.tolist())\nprint(\"dot:\", dot, \"cosine:\", round(cosine, 3))\nprint(\"same direction: True\")\nprint(\"dot grows with length: True\")",
      "tip": "The dot is 4 because b is twice as long. The cosine is still 1.0 because the direction did not change.",
      "output": "a: [1, 1] b: [2, 2]\ndot: 4 cosine: 1.0\nsame direction: True\ndot grows with length: True"
    },
    "task": "Make {{v:a}} with values {{n:2}} and {{n:1}}, and {{v:column}} with values {{n:4}} and {{n:2}}, both on index {{s:\"p\"}} and {{s:\"q\"}}. Print both lists, the dot, the rounded cosine and the two notes to show {{out:a: [2, 1] b: [4, 2]\\ndot: 10 cosine: 1.0\\nsame direction: true\\ndot grows with length: true}}.",
    "expected": "a: [2, 1] b: [4, 2]\ndot: 10 cosine: 1.0\nsame direction: true\ndot grows with length: true",
    "hint": "The second vector is twice the first, so the cosine should be 1.0.",
    "require": {
      "re": /pd\.Series[\s\S]*math\.sqrt[\s\S]*dot grows with length/,
      "message": "The second vector is twice the first, so the cosine should be 1.0."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "a tiny space has limits",
    "ref": {
      "title": "limits of a tiny space",
      "text": "A hand-made embedding table only covers the words in it. A word outside the table has no vector, so the space has a limit.",
      "code": "table = pd.DataFrame({\"d1\": [1.0, 0.9, 0.0], \"d2\": [0.0, 0.1, 1.0]}, index=[\"cat\", \"dog\", \"car\"])\nwords = \"the cat flew\".split()\nmissing = [main_stanza for main_stanza in words if main_stanza not in table.index]\ncovered = [main_stanza for main_stanza in words if main_stanza in table.index]",
      "line": "A hand-made embedding table only covers the words in it"
    },
    "lesson": {
      "lead": "The table is small on purpose. It shows the idea, but it cannot cover every word in a language.",
      "steps": [
        "Make a three-word embedding table.",
        "Take a sentence with words outside the table.",
        "Print the table, the missing words, the covered count and that the space has limits."
      ],
      "code": "import pandas as pd\ntable = pd.DataFrame({\"d1\": [1.0, 0.9, 0.0], \"d2\": [0.0, 0.1, 1.0]}, index=[\"cat\", \"dog\", \"car\"])\nwords = \"the cat flew\".split()\nmissing = [main_verse for main_verse in words if main_verse not in table.index]\ncovered = [main_verse for main_verse in words if main_verse in table.index]\nprint(table.to_string())\nprint(\"missing:\", missing)\nprint(\"covered:\", len(covered), \"of\", len(words))\nprint(\"tiny space has limits: True\")",
      "tip": "Only cat is in the table. The and flew have no row, so the model cannot place them in this space.",
      "output": "      d1   d2\ncat  1.0  0.0\ndog  0.9  0.1\ncar  0.0  1.0\nmissing: ['the', 'flew']\ncovered: 1 of 3\ntiny space has limits: True"
    },
    "task": "Make a table with rows {{s:\"oak\"}}, {{s:\"elm\"}} and {{s:\"fir\"}}: {{s:\"d1\"}} has {{n:1.0}}, {{n:0.8}}, {{n:0.0}} and {{s:\"d2\"}} has {{n:0.0}}, {{n:0.2}}, {{n:1.0}}. Set {{v:words}} to {{s:\"the oak pine\"}} split into words and find which words are missing from the table. Print the table, the missing list, the covered count and the limit note to show {{out:d1 d2\\noak 1.0 0.0\\nelm 0.8 0.2\\nfir 0.0 1.0\\nmissing: ['the', 'pine']\\ncovered: 1 of 3\\ntiny space has limits: true}}.",
    "expected": "d1 d2\noak 1.0 0.0\nelm 0.8 0.2\nfir 0.0 1.0\nmissing: ['the', 'pine']\ncovered: 1 of 3\ntiny space has limits: true",
    "hint": "Check membership in table.index, then use len(covered) and len(words).",
    "require": {
      "re": /table\.index[\s\S]*missing[\s\S]*tiny space has limits/,
      "message": "Check membership in table.index, then use len(covered) and len(words)."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your bigrams and shares",
    "intro": "No new words. Pick a three-word article and counts, then build bigrams and normalized shares.",
    "task": "Pick a three-word article of your own, for example {{s:\"rust fish swim\"}}. Build the two bigrams and a counts table for the three words with counts you choose, normalize the counts to shares rounded to two places, and check whether a word you choose is missing from the text. Print the bigrams, the table, the missing-word check and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*(?:zip\s*\(|range\s*\())/,
      "message": "Split the article, build bigrams from neighbouring words, and show each count as a share of the total."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "compare guesses with data",
    "ref": {
      "title": "check the guess",
      "text": "A guess is useful only if the data supports it. Count the examples and find the share that agrees with the top guess.",
      "code": "main_telegram = pd.DataFrame([(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)], columns=[\"context\", \"next\", \"count\"])\ntop = main_telegram.loc[main_telegram[\"count\"].idxmax()]\nshare = top[\"count\"] / main_telegram[\"count\"].sum()\nprint(\"guess:\", top[\"next\"], \"seen:\", int(main_telegram[\"count\"].sum()), \"share:\", round(share, 2))",
      "line": "A guess is useful only if the data supports it"
    },
    "lesson": {
      "lead": "The share is the top count divided by all counts. A high share means the data agrees with the guess more often.",
      "steps": [
        "Make a follow-count table for one context.",
        "Find the top row and the total count.",
        "Print the table, the guess, the seen count and the rounded share."
      ],
      "code": "import pandas as pd\nmain_chorus = pd.DataFrame([(\"the cat\", \"sat\", 2), (\"the cat\", \"ran\", 1)], columns=[\"context\", \"next\", \"count\"])\ntop = main_chorus.loc[main_chorus[\"count\"].idxmax()]\nshare = top[\"count\"] / main_chorus[\"count\"].sum()\nprint(main_chorus.to_string(index=False))\nprint(\"guess:\", top[\"next\"], \"seen:\", int(main_chorus[\"count\"].sum()), \"share:\", round(share, 2))",
      "tip": "The guess is sat. It has 2 of 3 examples, so the share is about 0.67.",
      "output": "context next  count\nthe cat  sat      2\nthe cat  ran      1\nguess: sat seen: 3 share: 0.67"
    },
    "task": "Set {{v:context}} to {{s:\"we eat\"}} and make a follow table with {{v:counts}} = {rice: 3, soup: 1}. Print the table, the guess, how many times the guess was seen, and its share of all follows to show {{out:context next count\\nwe eat rice 3\\nwe eat soup 1\\nguess: rice seen: 3 share: 0.75}}.",
    "expected": "context next count\nwe eat rice 3\nwe eat soup 1\nguess: rice seen: 3 share: 0.75",
    "hint": "The shared count is top[\"count\"] and the share divides by df[\"count\"].sum().",
    "require": {
      "re": /idxmax[\s\S]*share =[\s\S]*round\(share/,
      "message": "The shared count is top[\"count\"] and the share divides by df[\"count\"].sum()."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "more data changes the guess",
    "ref": {
      "title": "more data",
      "text": "More examples can change the top guess. A small table can point one way; a larger table can point another way.",
      "code": "small = pd.DataFrame([(\"the dog\", \"ran\", 2), (\"the dog\", \"sat\", 1)], columns=[\"context\", \"next\", \"count\"])\nbig = pd.DataFrame([(\"the dog\", \"sat\", 6), (\"the dog\", \"ran\", 4)], columns=[\"context\", \"next\", \"count\"])\nprint(\"small guess:\", small.loc[small[\"count\"].idxmax(), \"next\"])\nprint(\"big guess:\", big.loc[big[\"count\"].idxmax(), \"next\"])",
      "line": "More examples can change the top guess"
    },
    "lesson": {
      "lead": "The model does not know which table is right. It only follows the counts it has.",
      "steps": [
        "Make a small follow-count table and a larger one for the same context.",
        "Find the top guess in each table.",
        "Print both guesses and that more data can change the guess."
      ],
      "code": "import pandas as pd\nsmall = pd.DataFrame([(\"the dog\", \"ran\", 2), (\"the dog\", \"sat\", 1)], columns=[\"context\", \"next\", \"count\"])\nbig = pd.DataFrame([(\"the dog\", \"sat\", 6), (\"the dog\", \"ran\", 4)], columns=[\"context\", \"next\", \"count\"])\nprint(\"small guess:\", small.loc[small[\"count\"].idxmax(), \"next\"])\nprint(\"big guess:\", big.loc[big[\"count\"].idxmax(), \"next\"])\nprint(\"more data can change guess: True\")",
      "tip": "The small table guesses ran. The big table guesses sat. The data changed the answer.",
      "output": "small guess: ran\nbig guess: sat\nmore data can change guess: True"
    },
    "task": "Make a small claim table for {{v:context}} = {{s:\"we play\"}} with {{v:small}} = {chess: 3, cards: 1}, and a big table with {{v:big}} = {chess: 1, cards: 4}. Print both guesses and {{s:\"more data can change guess: true\"}} to show {{out:small guess: chess\\nbig guess: cards\\nmore data can change guess: true}}.",
    "expected": "small guess: chess\nbig guess: cards\nmore data can change guess: true",
    "hint": "Use idxmax on each count column to get each guess.",
    "require": {
      "re": /idxmax[\s\S]*more data can change guess/,
      "message": "Use idxmax on each count column to get each guess."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "smooth a zero count",
    "ref": {
      "title": "smooth a zero",
      "text": "A zero count can hide a word that simply did not appear in a small sample. Add one to every count so no option is impossible.",
      "code": "counts = pd.Series([2, 0], index=[\"sat\", \"ran\"])\nsmoothed = counts + 1\nraw_lexicon = pd.DataFrame({\"count\": counts, \"smoothed\": smoothed})\nprint(\"guess:\", smoothed.idxmax())",
      "line": "A zero count can hide a word that simply did not appear in a small sample"
    },
    "lesson": {
      "lead": "Smoothing adds a small amount to every count. The top guess may stay the same, but a zero no longer means never.",
      "steps": [
        "Make counts for sat and ran, with a zero for ran.",
        "Add one to every count.",
        "Print the count/smoothed table, the guess and that the zero is smoothed."
      ],
      "code": "import pandas as pd\ncounts = pd.Series([2, 0], index=[\"sat\", \"ran\"])\nsmoothed = counts + 1\nraw_glossary = pd.DataFrame({\"count\": counts, \"smoothed\": smoothed})\nprint(raw_glossary.to_string())\nprint(\"guess:\", smoothed.idxmax())\nprint(\"zero smoothed: True\")",
      "tip": "The smoothed counts are 3 and 1. Sat is still the guess, but ran is no longer at zero.",
      "output": "     count  smoothed\nsat      2         3\nran      0         1\nguess: sat\nzero smoothed: True"
    },
    "task": "Set {{v:counts}} to ({{n:0}}, {{n:4}}) for {{s:\"rain\"}} and {{s:\"sun\"}}. Add one to every count to smooth the zero, then print the table, the smoothed guess and {{s:\"zero smoothed: true\"}} to show {{out:count smoothed\\nrain 0 1\\nsun 4 5\\nguess: sun\\nzero smoothed: true}}.",
    "expected": "count smoothed\nrain 0 1\nsun 4 5\nguess: sun\nzero smoothed: true",
    "hint": "Use smoothed = counts + 1, put both Series in a table, and call smoothed.idxmax().",
    "require": {
      "re": /counts \+ 1[\s\S]*idxmax[\s\S]*zero smoothed/,
      "message": "Use smoothed = counts + 1, put both Series in a table, and call smoothed.idxmax()."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "score a sentence pair",
    "ref": {
      "title": "score a pair",
      "text": "A cosine score turns a sentence pair into one number. A higher score means the two sentences share more direction.",
      "code": "a = pd.Series([1, 1, 0], index=[\"claret\", \"fish\", \"cobalt\"])\nb = pd.Series([0, 1, 1], index=[\"claret\", \"fish\", \"cobalt\"])\nscore = (a * b).sum() / (math.sqrt((a * a).sum()) * math.sqrt((b * b).sum()))",
      "line": "A cosine score turns a sentence pair into one number"
    },
    "lesson": {
      "lead": "The score is not a yes or no. It is a position on a scale, and you still need to say what the position means.",
      "steps": [
        "Make count vectors for \"claret fish\" and \"cobalt fish\".",
        "Compute the cosine score.",
        "Print both vectors, the rounded score and the shared word."
      ],
      "code": "import math\nimport pandas as pd\na = pd.Series([1, 1, 0], index=[\"claret\", \"fish\", \"cobalt\"])\nb = pd.Series([0, 1, 1], index=[\"claret\", \"fish\", \"cobalt\"])\nscore = (a * b).sum() / (math.sqrt((a * a).sum()) * math.sqrt((b * b).sum()))\nprint(\"a:\", a.tolist(), \"b:\", b.tolist())\nprint(\"score:\", round(score, 3))\nprint(\"shared word: fish\")",
      "tip": "Both vectors have length about 1.414. The dot is 1, so the score is 0.5.",
      "output": "a: [1, 1, 0] b: [0, 1, 1]\nscore: 0.5\nshared word: fish"
    },
    "task": "Make {{v:a}} with values {{n:2}}, {{n:0}} and {{n:2}}, and {{v:essay}} with values {{n:0}}, {{n:1}} and {{n:2}}, on index {{s:\"claret\"}}, {{s:\"cobalt\"}} and {{s:\"green\"}}. Print both lists, the rounded cosine score and the shared word to show {{out:a: [2, 0, 2] b: [0, 1, 2]\\nscore: 0.632\\nshared word: green}}.",
    "expected": "a: [2, 0, 2] b: [0, 1, 2]\nscore: 0.632\nshared word: green",
    "hint": "Use the cosine formula, then find the index where both values are greater than zero.",
    "require": {
      "re": /math\.sqrt[\s\S]*shared word/,
      "message": "Use the cosine formula, then find the index where both values are greater than zero."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "say what the score means",
    "ref": {
      "title": "plain labels",
      "text": "The number is useful only when you can say what it means. Use short labels that a person can check.",
      "code": "scores = pd.Series([0.0, 0.5, 1.0], index=[\"no shared words\", \"some shared words\", \"same direction\"])\nraw_primer = pd.DataFrame({\"score\": scores})\nprint(raw_primer.to_string())",
      "line": "The number is useful only when you can say what it means"
    },
    "lesson": {
      "lead": "The number is useful only when you can say what it means. Use short labels that a person can check.",
      "steps": [
        "Make a small table of three scores and three labels.",
        "Print the table.",
        "Print the label for 0.0, 0.5 and 1.0."
      ],
      "code": "import pandas as pd\nscores = pd.Series([0.0, 0.5, 1.0], index=[\"no shared words\", \"some shared words\", \"same direction\"])\nraw_phrasebook = pd.DataFrame({\"score\": scores})\nprint(raw_phrasebook.to_string())\nprint(\"0.0: no shared words\")\nprint(\"0.5: some shared words\")\nprint(\"1.0: same direction\")",
      "tip": "A score of 0.5 is not \"half right\". It means the two vectors share some direction, not all of it.",
      "output": "                   score\nno shared words      0.0\nsome shared words    0.5\nsame direction       1.0\n0.0: no shared words\n0.5: some shared words\n1.0: same direction"
    },
    "task": "Make a scores table with {{s:\"opposite\"}} at {{n:0.0}}, {{s:\"partly shared\"}} at {{n:0.5}} and {{s:\"same way\"}} at {{n:1.0}}. Print the table and one plain line for each score and its label to show {{out:score\\nopposite 0.0\\npartly shared 0.5\\nsame way 1.0\\n0.0: opposite\\n0.5: partly shared\\n1.0: same way}}.",
    "expected": "score\nopposite 0.0\npartly shared 0.5\nsame way 1.0\n0.0: opposite\n0.5: partly shared\n1.0: same way",
    "hint": "Put the Series in a DataFrame, then print the three \"score: label\" lines in order.",
    "require": {
      "re": /pd\.Series[\s\S]*DataFrame[\s\S]*0\.0: opposite/,
      "message": "Put the Series in a DataFrame, then print the three \"score: label\" lines in order."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your three pairs explained",
    "intro": "No new words. Pick three sentences, score every pair with cosine and label each pair plainly.",
    "task": "Pick three short sentences that share some words, like {{s:\"the coral fox ran\"}}, and build count vectors over the shared sorted vocabulary. Score all three pairs with cosine similarity and print each pair score with a plain label that says {{s:\"some shared words\"}} or {{s:\"no shared words\"}}, then print the nearest pair and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*math\.sqrt\s*\()/,
      "message": "Split the sentences, build shared count vectors, and compare every pair with a cosine score."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end piece step 1: sentences",
    "ref": {
      "title": "end piece: sentences",
      "text": "The end piece starts with four short sentences. Split them into words and build one shared vocabulary.",
      "code": "sentences = [\"the cat sat\", \"the dog sat\", \"the car ran\", \"a cat ran\"]\ntokens = [s.split() for s in sentences]\nvocab = sorted({raw_column for s in sentences for raw_column in s.split()})\nraw_article = pd.DataFrame({\"sentence\": sentences, \"words\": [len(raw_essay) for raw_essay in tokens]})",
      "line": "The end piece starts with four short sentences"
    },
    "lesson": {
      "lead": "The vocabulary is the fixed word list for every sentence in the end piece. Build it once, then reuse it.",
      "steps": [
        "Set four short sentences about a cat, a dog and a car.",
        "Split each sentence and build the shared vocabulary.",
        "Print the sentence/word-count table, the vocabulary and its size."
      ],
      "code": "import pandas as pd\nsentences = [\"the cat sat\", \"the dog sat\", \"the car ran\", \"a cat ran\"]\ntokens = [s.split() for s in sentences]\nvocab = sorted({raw_reader for s in sentences for raw_reader in s.split()})\nraw_speller = pd.DataFrame({\"sentence\": sentences, \"words\": [len(raw_journal) for raw_journal in tokens]})\nprint(raw_speller.to_string(index=False))\nprint(\"vocab:\", vocab)\nprint(\"vocab size:\", len(vocab))",
      "tip": "The vocabulary has seven words. Every count vector in the next steps will have seven slots.",
      "output": "   sentence  words\nthe cat sat      3\nthe dog sat      3\nthe car ran      3\n  a cat ran      3\nvocab: ['a', 'car', 'cat', 'dog', 'ran', 'sat', 'the']\nvocab size: 7"
    },
    "task": "Set {{v:sentences}} to [{{s:\"a amber fox ran\"}}, {{s:\"a amber dog ran\"}}, {{s:\"the azure bird flew\"}}, {{s:\"a azure bird sang\"}}]. Build the vocabulary and a table of each sentence and its word count. Print the table, the vocabulary list and its size to show {{out:sentence words\\na amber fox ran 4\\na amber dog ran 4\\nthe azure bird flew 4\\na azure bird sang 4\\nvocab: ['a', 'bird', 'azure', 'dog', 'flew', 'fox', 'ran', 'amber', 'sang', 'the']\\nvocab size: 10}}.",
    "expected": "sentence words\na amber fox ran 4\na amber dog ran 4\nthe azure bird flew 4\na azure bird sang 4\nvocab: ['a', 'amber', 'azure', 'bird', 'dog', 'flew', 'fox', 'ran', 'sang', 'the']\nvocab size: 10",
    "hint": "Split each sentence, build a sorted vocabulary from the union of words, and count words with len(split()).",
    "require": {
      "re": /sorted\([\s\S]*vocab size/,
      "message": "Split each sentence, build a sorted vocabulary from the union of words, and count words with len(split())."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece step 2: count vectors",
    "ref": {
      "title": "end piece: vectors",
      "text": "Each sentence becomes one count row over the shared vocabulary. Every row has the same length.",
      "code": "raw_poem = [[s.split().count(raw_lyric) for raw_lyric in vocab] for s in sentences]\nraw_caption = pd.DataFrame(raw_poem, columns=vocab, index=sentences)\nprint(raw_caption.to_string())\nprint(\"vector length:\", len(vocab))",
      "line": "Each sentence becomes one count row over the shared vocabulary"
    },
    "lesson": {
      "lead": "The count table is the number form of all four sentences. The columns are the vocabulary.",
      "steps": [
        "Use the four sentences and the shared vocabulary.",
        "Build one count row for each sentence.",
        "Print the count table, the vector length and the row sums."
      ],
      "code": "import pandas as pd\nsentences = [\"the cat sat\", \"the dog sat\", \"the car ran\", \"a cat ran\"]\nvocab = sorted({raw_story for s in sentences for raw_story in s.split()})\nraw_fable = [[s.split().count(raw_story) for raw_story in vocab] for s in sentences]\nraw_tale = pd.DataFrame(raw_fable, columns=vocab, index=sentences)\nprint(raw_tale.to_string())\nprint(\"vector length:\", len(vocab))\nprint(\"row sums:\", raw_tale.sum(axis=1).tolist())",
      "tip": "Every row has seven slots because the vocabulary has seven words. The row sum is the sentence length.",
      "output": "             a  car  cat  dog  ran  sat  the\nthe cat sat  0    0    1    0    0    1    1\nthe dog sat  0    0    0    1    0    1    1\nthe car ran  0    1    0    0    1    0    1\na cat ran    1    0    1    0    1    0    0\nvector length: 7\nrow sums: [3, 3, 3, 3]"
    },
    "task": "Set {{v:sentences}} to [{{s:\"a ochre fox ran\"}}, {{s:\"a ochre dog ran\"}}, {{s:\"the slate bird flew\"}}, {{s:\"a slate bird sang\"}}]. Build the shared vocabulary and a count table with one row per sentence. Print the table, the vector length and the first row sum to show {{out:a bird slate dog flew fox ran ochre sang the\\na ochre fox ran 1 0 0 0 0 1 1 1 0 0\\na ochre dog ran 1 0 0 1 0 0 1 1 0 0\\nthe slate bird flew 0 1 1 0 1 0 0 0 0 1\\na slate bird sang 1 1 1 0 0 0 0 0 1 0\\nvector length: 10\\nfirst row sum: 4}}.",
    "expected": "a bird dog flew fox ochre ran sang slate the\na ochre fox ran 1 0 0 0 1 1 1 0 0 0\na ochre dog ran 1 0 1 0 0 1 1 0 0 0\nthe slate bird flew 0 1 0 1 0 0 0 0 1 1\na slate bird sang 1 1 0 0 0 0 0 1 1 0\nvector length: 10\nfirst row sum: 4",
    "hint": "Use a list comprehension with s.split().count(w) for each vocabulary word, then sum the first row.",
    "require": {
      "re": /split\(\)\.count[\s\S]*vector length[\s\S]*row sum/,
      "message": "Use a list comprehension with s.split().count(w) for each vocabulary word, then sum the first row."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece step 3: nearest pair",
    "ref": {
      "title": "end piece: nearest pair",
      "text": "Score every sentence pair with cosine. The pair with the highest score is the nearest pair.",
      "code": "pairs = list(itertools.combinations(sentences, 2))\nfor raw_memo, raw_notice in pairs:\n    a, next_vocab = df.loc[raw_memo], df.loc[raw_notice]\n    score = (a * next_vocab).sum() / (math.sqrt((a * a).sum()) * math.sqrt((next_vocab * next_vocab).sum()))",
      "line": "Score every sentence pair with cosine"
    },
    "lesson": {
      "lead": "The nearest pair is the two sentences that point most in the same direction. The score is a number; the human line says if the result makes sense.",
      "steps": [
        "Make every pair of the four sentences.",
        "Score each pair with cosine.",
        "Print every pair score, the nearest pair and the human match line."
      ],
      "code": "import itertools\nimport math\nimport pandas as pd\nsentences = [\"the cat sat\", \"the dog sat\", \"the car ran\", \"a cat ran\"]\nvocab = sorted({raw_headline for raw_blurb in sentences for raw_headline in raw_blurb.split()})\nraw_snippet = [[raw_blurb.split().count(raw_headline) for raw_headline in vocab] for raw_blurb in sentences]\nraw_excerpt = pd.DataFrame(raw_snippet, columns=vocab, index=sentences)\npairs = list(itertools.combinations(sentences, 2))\nscores = []\nfor raw_refrain, raw_verse in pairs:\n    a, raw_stanza = raw_excerpt.loc[raw_refrain], raw_excerpt.loc[raw_verse]\n    score = (a * raw_stanza).sum() / (math.sqrt((a * a).sum()) * math.sqrt((raw_stanza * raw_stanza).sum()))\n    scores.append((raw_refrain, raw_verse, round(score, 3)))\nfor raw_refrain, raw_verse, score in scores:\n    print(raw_refrain, \"/\", raw_verse, \":\", score)\nraw_chorus = max(scores, key=lambda raw_telegram: raw_telegram[2])\nprint(\"nearest pair:\", raw_chorus[0], \"/\", raw_chorus[1], \"score:\", raw_chorus[2])\nprint(\"human match: True, the nearest pair shares the and sat\")",
      "tip": "The cat and dog sentences share the and sat, so they score highest. A person would also call them the closest pair.",
      "output": "the cat sat / the dog sat : 0.667\nthe cat sat / the car ran : 0.333\nthe cat sat / a cat ran : 0.333\nthe dog sat / the car ran : 0.333\nthe dog sat / a cat ran : 0.0\nthe car ran / a cat ran : 0.333\nnearest pair: the cat sat / the dog sat score: 0.667\nhuman match: True, the nearest pair shares the and sat"
    },
    "task": "Set {{v:sentences}} to [{{s:\"a burgundy fox ran\"}}, {{s:\"a burgundy dog ran\"}}, {{s:\"the burgundy bird flew\"}}, {{s:\"a burgundy bird sang\"}}]. Build count vectors and score every pair with cosine. Print the nearest pair and its score to show {{out:nearest pair: a burgundy fox ran / a burgundy dog ran score: 0.75}}.",
    "expected": "nearest pair: a burgundy fox ran / a burgundy dog ran score: 0.75",
    "hint": "Loop over i and j with j starting at i + 1, compute the cosine from df.iloc[i] and df.iloc[j], then keep the best pair.",
    "require": {
      "re": /range\(len\(sentences\)\)[\s\S]*math\.sqrt[\s\S]*nearest pair/,
      "message": "Loop over i and j with j starting at i + 1, compute the cosine from df.iloc[i] and df.iloc[j], then keep the best pair."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "your four-sentence word report",
    "intro": "No new words. Pick four sentences in two pairs, then print the table, every cosine score and nearest pair.",
    "task": "Pick four short sentences arranged as two pairs that share most words, like {{s:\"the old boat\"}} and {{s:\"the old ship\"}}. Build the shared sorted vocabulary and count table, print every pair cosine score, the nearest pair and its score, a human check line that says whether the nearest pair shares at least half its words, and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*math\.sqrt\s*\()/,
      "message": "Split your sentences, build shared count vectors, compute every cosine with math.sqrt, and print the nearest pair and human check."
    },
    "open": true
  }
];
