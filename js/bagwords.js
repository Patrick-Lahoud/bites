// Text Into Numbers: lowercasing, splitting, punctuation loops, word
// counts with a dict and Counter, stopwords, vocabularies, word and
// index dicts, bag-of-words and binary vectors, dot products, vector
// lengths, cosine similarity, nearest documents and a five-review
// matcher. 33 lessons, six challenges and the exit last.

export const BAGWORDS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "lowercase the text",
    "ref": {
      "title": "lowercase first",
      "text": "Text often mixes capital and small letters. The words The and the should count as the same word.",
      "code": "text = \"The Cat Sat.\"\nlower = text.lower()\nprint(\"lower:\", lower)\nprint(\"changed:\", text != lower)",
      "line": "Text often mixes capital and small letters"
    },
    "lesson": {
      "lead": "Turn the whole text into small letters with .lower().",
      "steps": [
        "Store one short sentence in text.",
        "Make lower = text.lower().",
        "Print lower and whether the text changed."
      ],
      "code": "text = \"The Cat Sat. The Cat Ran!\"\nlower = text.lower()\nprint(\"lower:\", lower)\nprint(\"changed:\", text != lower)",
      "tip": "Now The and the are the same text. Lowercasing does not remove punctuation.",
      "output": "lower: the cat sat. the cat ran!\nchanged: True\n"
    },
    "task": "Assign {{s:\"Sun Rise. SUN set!\"}} to {{v:vocab}}. Make {{v:lower}} from {{fn:text.lower}}, then print {{s:\"lower:\"}} with {{v:lower}} and {{s:\"changed:\"}} with whether {{v:vocab}} differs from {{v:lower}}. Print these lines: {{out:lower: sun rise. sun set!\\nchanged: true}}.",
    "expected": "lower: sun rise. sun set!\nchanged: true",
    "hint": "Make lower = vocab.lower() once, then compare vocab != lower.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*vocab\.lower\(\))/,
      "message": "Lowercase the whole vocab with vocab.lower().",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "split on spaces by hand",
    "ref": {
      "title": "split by hand",
      "text": "A word is a run of characters between spaces. To split by hand, build a word letter by letter.",
      "code": "words = []\nword = \"\"\nfor ch in text:\n    if ch == \" \":\n        if word: words.append(word); word = \"\"\n    else:\n        word += ch\nif word: words.append(word)",
      "line": "A word is a run of characters between spaces"
    },
    "lesson": {
      "lead": "Build words with a loop over the characters and split when you see a space.",
      "steps": [
        "Start with an empty words list and an empty word string.",
        "Add each character to word; on a space, save the word and reset it.",
        "Save the last word after the loop and print the list."
      ],
      "code": "my_wordbook = \"crimson quince crimson\"\nwords = []\nword = \"\"\nfor ch in my_wordbook:\n    if ch == \" \":\n        if word != \"\":\n            words.append(word)\n            word = \"\"\n    else:\n        word += ch\nif word != \"\":\n    words.append(word)\nprint(\"words:\", words)\nprint(\"count:\", len(words))",
      "tip": "The empty check stops extra spaces from adding empty words. Python has a built-in method that does this for you next.",
      "output": "words: ['crimson', 'quince', 'crimson']\ncount: 3\n"
    },
    "task": "Assign {{s:\"sun sun moon\"}} to {{v:glossary}}. Split it by hand with a character loop that saves a word on each space and saves the final word after the loop. Print {{s:\"words:\"}} with the list and {{s:\"count:\"}} with its length. Print these lines: {{out:words: ['sun', 'sun', 'moon']\\ncount: 3}}.",
    "expected": "words: ['sun', 'sun', 'moon']\ncount: 3",
    "hint": "Use the character loop: append the word on a space, reset it, and append the last word after the loop.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for ch in glossary:)(?=[^]*words\.append)/,
      "message": "Split the text by hand with a loop over its characters.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "split with .split()",
    "ref": {
      "title": "split method",
      "text": "split() with no argument splits on any run of spaces. It also drops extra spaces at the start and end.",
      "code": "text = \"  scarlet   apricot  scarlet  \"\nwords = text.split()\nprint(\"words:\", words)\nprint(\"count:\", len(words))",
      "line": "Split() with no argument splits on any run of spaces"
    },
    "lesson": {
      "lead": "Use text.split() to turn the text into a list of words.",
      "steps": [
        "Put a sentence with extra spaces in text.",
        "Call text.split().",
        "Print the list and its length."
      ],
      "code": "text = \"  scarlet   apricot  scarlet  \"\nwords = text.split()\nprint(\"words:\", words)\nprint(\"count:\", len(words))",
      "tip": "The method handles leading, trailing and repeated spaces. Most word work starts with lower() then split().",
      "output": "words: ['scarlet', 'apricot', 'scarlet']\ncount: 3\n"
    },
    "task": "Assign {{s:\"  ten   twenty thirty  \"}} to {{v:lexicon}}. Print {{s:\"words:\"}} with {{fn:text.split}} and {{s:\"count:\"}} with the length of the list. Print these lines: {{out:words: ['ten', 'twenty', 'thirty']\\ncount: 3}}.",
    "expected": "words: ['ten', 'twenty', 'thirty']\ncount: 3",
    "hint": "Call lexicon.split() with no argument, then print the list and its length.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*lexicon\.split\(\))/,
      "message": "Split the text with .split() and print the words.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "strip punctuation with a loop",
    "ref": {
      "title": "keep letters and digits",
      "text": "Punctuation sticks to words, so sat. and sat become different words.",
      "code": "clean = \"\"\nfor ch in text.lower():\n    if ch.isalpha() or ch.isdigit() or ch == \" \":\n        clean += ch\nwords = clean.split()",
      "line": "Punctuation sticks to words, so sat"
    },
    "lesson": {
      "lead": "Clean the text with a loop that keeps only letters, digits and spaces, then split it.",
      "steps": [
        "Start with an empty clean string.",
        "Loop over text.lower(); keep ch when isalpha(), isdigit() or a space.",
        "Split clean into words and print both."
      ],
      "code": "text = \"The cat sat. The cat ran!\"\nclean = \"\"\nfor ch in text.lower():\n    if ch.isalpha() or ch.isdigit() or ch == \" \":\n        clean += ch\nprint(\"clean:\", clean)\nprint(\"words:\", clean.split())",
      "tip": "This simple rule removes punctuation but keeps digits. It does not fix every language case, and that is fine for clean short text.",
      "output": "clean: the cat sat the cat ran\nwords: ['the', 'cat', 'sat', 'the', 'cat', 'ran']\n"
    },
    "task": "Assign {{s:\"3 bees, 2 ants!\"}} to {{v:wordbook}}. Lowercase each character in a loop and keep only letters, digits and spaces in {{v:clean}}. Split {{v:clean}} and print {{s:\"clean:\"}} and {{s:\"words:\"}}. Print these lines: {{out:clean: 3 bees 2 ants\\nwords: ['3', 'bees', '2', 'ants']}}.",
    "expected": "clean: 3 bees 2 ants\nwords: ['3', 'bees', '2', 'ants']",
    "hint": "Loop over wordbook.lower() and keep a character when isalpha(), isdigit() or it is a space.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*isalpha\(\))(?=[^]*isdigit\(\))/,
      "message": "Keep only letters, spaces and digits in the clean loop.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "word count with a plain dict",
    "ref": {
      "title": "plain dict count",
      "text": "A dict can count words. get(word, 0) and add one.",
      "code": "counts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(\"counts:\", counts)",
      "line": "A dict can count words"
    },
    "lesson": {
      "lead": "Count each word in a plain dict by adding one to its old count.",
      "steps": [
        "Start with counts = {}.",
        "Loop over words and set counts[word] = counts.get(word, 0) + 1.",
        "Print the dict and one count."
      ],
      "code": "words = [\"rust\", \"nectarine\", \"rust\", \"indigo\", \"rust\"]\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(\"counts:\", counts)\nprint(\"rust:\", counts[\"rust\"])",
      "tip": "counts.get(word, 0) gives zero for a new word and the old count for a known word. One line handles both.",
      "output": "counts: {'rust': 3, 'nectarine': 1, 'indigo': 1}\nrust: 3\n"
    },
    "task": "Use {{v:phrasebook}} = [{{s:\"sun\"}}, {{s:\"moon\"}}, {{s:\"sun\"}}, {{s:\"star\"}}, {{s:\"sun\"}}]. Start {{v:thesaurus}} = {} and count each word with {{fn:counts.get}} plus one. Print {{s:\"counts:\"}} and {{s:\"sun:\"}} with the count of {{s:\"sun\"}}. Print these lines: {{out:counts: {'sun': 3, 'moon': 1, 'star': 1}\\nsun: 3}}.",
    "expected": "counts: {'sun': 3, 'moon': 1, 'star': 1}\nsun: 3",
    "hint": "Inside the loop, set thesaurus[word] = thesaurus.get(word, 0) + 1.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*thesaurus\.get\()/,
      "message": "Count the words in a plain dict with thesaurus.get(word, 0) + 1.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "clean and count a sentence",
    "intro": "No new words. Clean a sentence you pick and count its words in a plain dict.",
    "task": "Pick your own sentence of at least six words. Give it some punctuation and repeat one word. Lowercase it, clean it in a loop that keeps letters, digits and spaces, split {{v:clean}} into {{v:words}}, and count them in a plain dict called {{v:speller}}. Print {{s:\"clean:\"}}, {{s:\"words:\"}}, {{s:\"counts:\"}}, {{s:\"keys:\"}} with {{fn:sorted}} of the keys, then a line that starts with {{s:\"what you built:\"}} and describes your cleaner, splitter and dict counter.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+\w+)(?=[\s\S]*(?:isalpha|isalnum|isdigit)\s*\(\))(?=[\s\S]*\.split\s*\(\))(?=[\s\S]*\.get\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Clean the text in a loop that keeps letters, digits and spaces, split it, count with a dict and print the labels."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "word count with Counter",
    "ref": {
      "title": "collections Counter",
      "text": "Counter does the same count in one line. Give it a list of words and it counts them.",
      "code": "from collections import Counter\ncounts = Counter(words)\nprint(\"counts:\", counts)\nprint(\"missing:\", counts[\"green\"])",
      "line": "Counter does the same count in one line"
    },
    "lesson": {
      "lead": "Import Counter from collections and count the word list with it.",
      "steps": [
        "Import Counter from collections.",
        "Make counts = Counter(words).",
        "Print counts, one known word count and one missing word count."
      ],
      "code": "from collections import Counter\nwords = [\"claret\", \"peach\", \"claret\", \"cobalt\", \"claret\"]\ncounts = Counter(words)\nprint(\"counts:\", counts)\nprint(\"claret:\", counts[\"claret\"])\nprint(\"missing:\", counts[\"green\"])",
      "tip": "Counter prints with the name Counter around a dict. It also gives zero for a word that is not in the list.",
      "output": "counts: Counter({'claret': 3, 'peach': 1, 'cobalt': 1})\nclaret: 3\nmissing: 0\n"
    },
    "task": "Use {{v:journal}} = [{{s:\"moon\"}}, {{s:\"star\"}}, {{s:\"moon\"}}, {{s:\"sun\"}}, {{s:\"moon\"}}]. Import {{fn:Counter}} from {{v:collections}} and make {{v:column}} = {{fn:Counter}} of {{v:journal}}. Print {{s:\"counts:\"}}, {{s:\"moon:\"}} with the moon count and {{s:\"missing:\"}} with the count of {{s:\"comet\"}}. Print these lines: {{out:counts: counter({'moon': 3, 'star': 1, 'sun': 1})\\nmoon: 3\\nmissing: 0}}.",
    "expected": "counts: counter({'moon': 3, 'star': 1, 'sun': 1})\nmoon: 3\nmissing: 0",
    "hint": "Import Counter from collections, pass the word list, then read column for moon and comet.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*from collections import Counter)(?=[^]*Counter\()/,
      "message": "Import Counter and count the words with it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "your own top words",
    "ref": {
      "title": "most_common(3)",
      "text": "most_common(3) returns the three words with the highest counts as (word, count) pairs. Common small words like the often win because they appear in almost every sentence.",
      "code": "top = Counter(words).most_common(3)\nprint(\"top 3:\", top)\nprint(\"the count:\", Counter(words)[\"the\"])",
      "line": "Most_common(3) returns the three words with the highest counts as (word, count) pairs"
    },
    "lesson": {
      "lead": "Ask a Counter for the three most common words and check the count of the.",
      "steps": [
        "Make Counter(words).",
        "Call most_common(3).",
        "Print the top list and the count of the word the."
      ],
      "code": "from collections import Counter\nwords = \"the cat the dog the bird the cat\".split()\ncounts = Counter(words)\nprint(\"top 3:\", counts.most_common(3))\nprint(\"the count:\", counts[\"the\"])",
      "tip": "the wins with 4 counts. It is a small glue word, so a high count does not mean it carries the topic.",
      "output": "top 3: [('the', 4), ('cat', 2), ('dog', 1)]\nthe count: 4\n"
    },
    "task": "Write a short sentence of your own in {{v:sentence}} with a few repeated words. Lowercase it, split it into {{v:words}} with {{fn:split}}, count the words with {{fn:Counter}}, and print the two most common words with {{fn:most_common}} and the total number of words using {{fn:print}}.",
    "expected": "",
    "hint": "Write your own sentence, split it after lowercasing, pass the list to Counter, then print most_common(2).",
    "require": {
      "re": /Counter\s*\([\s\S]*most_common\s*\(\s*2\s*\)/,
      "message": "Pass your word list to Counter, then print most_common(2)."
    },
    "intro": "Write a sentence of your own and find its two most common words.",
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a small stopword list",
    "ref": {
      "title": "filter stopwords",
      "text": "A stopword is a common word that adds little topic meaning, such as the, and or a. Put your own small stopword list in a set.",
      "code": "stop = {\"the\", \"and\", \"a\"}\nkept = []\nfor word in words:\n    if word not in stop:\n        kept.append(word)\nprint(\"kept:\", kept)",
      "line": "A stopword is a common word that adds little topic meaning, such as the, and or a"
    },
    "lesson": {
      "lead": "Filter a word list with your own stopword set and see what changes.",
      "steps": [
        "Make a set called stop with a few common words.",
        "Loop over words and keep those not in stop.",
        "Print the kept words and the top two kept words."
      ],
      "code": "from collections import Counter\nwords = \"the cat the dog the bird the cat\".split()\nstop = {\"the\", \"and\", \"a\"}\nkept = []\nfor word in words:\n    if word not in stop:\n        kept.append(word)\nprint(\"kept:\", kept)\nprint(\"top:\", Counter(kept).most_common(2))",
      "tip": "The word the is gone. Now cat is at the top. A stopword list shifts the counts toward words with more meaning.",
      "output": "kept: ['cat', 'dog', 'bird', 'cat']\ntop: [('cat', 2), ('dog', 1)]\n"
    },
    "task": "Split {{s:\"the navy the green the coral the navy\"}} into {{v:article}} and use {{v:essay}} = { {{s:\"the\"}}, {{s:\"a\"}} }. Build {{v:kept}} with a loop that keeps article outside {{v:essay}}. Print {{s:\"kept:\"}} and {{s:\"top:\"}} with the two most common kept article. Print these lines: {{out:kept: ['navy', 'green', 'coral', 'navy']\\ntop: [('navy', 2), ('green', 1)]}}.",
    "expected": "kept: ['navy', 'green', 'coral', 'navy']\ntop: [('navy', 2), ('green', 1)]",
    "hint": "Keep each word where word not in essay, then pass kept to Counter and most_common(2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*not in essay)(?=[^]*Counter\()/,
      "message": "Use a small stopword set and keep only article that are not in it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a sorted vocabulary",
    "ref": {
      "title": "sorted vocabulary",
      "text": "The vocabulary is the set of unique words. Turn the word list into a set to remove repeats, then sort it.",
      "code": "vocab = sorted(set(words))\nprint(\"vocab:\", vocab)\nprint(\"size:\", len(vocab))",
      "line": "The vocabulary is the set of unique words"
    },
    "lesson": {
      "lead": "Make the sorted vocabulary from a word list and print its size.",
      "steps": [
        "Make words with a few repeats.",
        "Build vocab = sorted(set(words)).",
        "Print vocab and len(vocab)."
      ],
      "code": "words = [\"amber\", \"cherry\", \"amber\", \"azure\"]\nvocab = sorted(set(words))\nprint(\"vocab:\", vocab)\nprint(\"size:\", len(vocab))",
      "tip": "set() drops repeats and sorted() puts the unique words in alphabet order. The order is stable on every run.",
      "output": "vocab: ['cherry', 'azure', 'amber']\nsize: 3\n"
    },
    "task": "Write a short sentence of your own in {{v:story}}. Lowercase and split it, then print {{s:\"vocab:\"}} with {{fn:sorted}} of the set of {{v:fable}} and {{s:\"size:\"}} with the length of that vocabulary.",
    "expected": "",
    "hint": "Lowercase and split the sentence, then build vocab = sorted(set(fable)).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*\.lower\s*\(\s*\))(?=[^]*\.split\s*\()(?=[^]*sorted\s*\()(?=[^]*set\s*\()/,
      "message": "Lowercase and split your sentence, then print the sorted vocabulary and its size.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "vocabulary size and word count",
    "ref": {
      "title": "size versus word count",
      "text": "Word count is how many words are in the text, repeats included. Vocabulary size is how many different words are in it.",
      "code": "vocab = sorted(set(words))\nprint(\"word count:\", len(words))\nprint(\"vocab size:\", len(vocab))\nprint(\"extra repeats:\", len(words) - len(vocab))",
      "line": "Word count is how many words are in the text, repeats included"
    },
    "lesson": {
      "lead": "Compare the number of words with the number of unique words.",
      "steps": [
        "Set words and build vocab.",
        "Print len(words) and len(vocab).",
        "Print the difference, which counts the repeats."
      ],
      "code": "words = [\"ochre\", \"damson\", \"ochre\", \"slate\", \"ochre\"]\nvocab = sorted(set(words))\nprint(\"word count:\", len(words))\nprint(\"vocab size:\", len(vocab))\nprint(\"extra repeats:\", len(words) - len(vocab))",
      "tip": "The text has 5 words but only 3 different words. The two extra positions are repeats.",
      "output": "word count: 5\nvocab size: 3\nextra repeats: 2\n"
    },
    "task": "Use {{v:tale}} = [{{s:\"ochre\"}}, {{s:\"green\"}}, {{s:\"ochre\"}}, {{s:\"slate\"}}, {{s:\"green\"}}, {{s:\"ochre\"}}] and build {{v:vocab}} = {{fn:sorted}} of the set of {{v:tale}}. Print {{s:\"word count:\"}} with {{fn:len}} of {{v:tale}}, {{s:\"vocab size:\"}} with {{fn:len}} of {{v:vocab}}, and {{s:\"extra repeats:\"}} with the difference. Print these lines: {{out:word count: 6\\nvocab size: 3\\nextra repeats: 3}}.",
    "expected": "word count: 6\nvocab size: 3\nextra repeats: 3",
    "hint": "Print len(tale), len(vocab), then subtract the two lengths.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*len\(tale\))(?=[^]*len\(vocab\))/,
      "message": "Print both the word count and the vocabulary size and their difference.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "count, filter and size words",
    "intro": "No new words. Count a sentence you pick, filter your own stop words and report the vocabulary.",
    "task": "Pick your own sentence of at least eight words with one word repeated. Split it into {{v:words}} and choose two or three stop words for {{v:lyric}}. Print {{s:\"before:\"}} with the two most common words from {{fn:Counter}} of all {{v:words}}. Build {{v:kept}} with a loop that skips {{v:lyric}}, then print {{s:\"after:\"}} with the two most common kept words, {{s:\"vocab size:\"}} with the number of unique kept words, and a line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\()(?=[\s\S]*not\s+in\s+\w+)(?=[\s\S]*for\s+\w+\s+in\s+\w+)(?=[\s\S]*print\s*\()/,
      "message": "Use Counter and most_common, filter stop words in a loop with not in, then print the labels."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a word to index dict",
    "ref": {
      "title": "word to index",
      "text": "A bag-of-words vector needs one number position for each vocabulary word. Build word_to_index with enumerate over the sorted vocabulary.",
      "code": "word_to_index = {word: my_primer for my_primer, word in enumerate(vocab)}\nprint(\"dict:\", word_to_index)\nprint(\"index of burgundy:\", word_to_index[\"burgundy\"])",
      "line": "A bag-of-words vector needs one number position for each vocabulary word"
    },
    "lesson": {
      "lead": "Build word_to_index so every vocabulary word maps to its place.",
      "steps": [
        "Make vocab = [\"greengage\", \"denim\", \"burgundy\"].",
        "Build word_to_index with enumerate.",
        "Print the dict and the index of burgundy."
      ],
      "code": "vocab = [\"greengage\", \"denim\", \"burgundy\"]\nword_to_index = {word: my_thesaurus for my_thesaurus, word in enumerate(vocab)}\nprint(\"dict:\", word_to_index)\nprint(\"burgundy index:\", word_to_index[\"burgundy\"])",
      "tip": "enumerate gives the position and the word together. The dict turns a word into that position in one lookup.",
      "output": "dict: {'greengage': 0, 'denim': 1, 'burgundy': 2}\nburgundy index: 2\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}]. Build {{v:word_to_index}} with {{fn:enumerate}}, then print {{s:\"dict:\"}} and {{s:\"cow index:\"}} with the position of {{s:\"cow\"}}. Print these lines: {{out:dict: {'ant': 0, 'bee': 1, 'cow': 2}\\ncow index: 2}}.",
    "expected": "dict: {'ant': 0, 'bee': 1, 'cow': 2}\ncow index: 2",
    "hint": "Loop over enumerate(vocab) and map each word to its position.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*word_to_index)(?=[^]*enumerate)/,
      "message": "Build word_to_index with enumerate over the vocabulary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "an index to word dict",
    "ref": {
      "title": "index to word",
      "text": "The opposite dict maps each index back to its word. Build index_to_word with enumerate in the same order.",
      "code": "index_to_word = {my_speller: word for my_speller, word in enumerate(vocab)}\nprint(\"dict:\", index_to_word)\nprint(\"index 1:\", index_to_word[1])",
      "line": "The opposite dict maps each index back to its word"
    },
    "lesson": {
      "lead": "Build index_to_word so every vector position maps back to its word.",
      "steps": [
        "Make vocab = [\"loquat\", \"cerulean\", \"copper\"].",
        "Build index_to_word with enumerate.",
        "Print the dict and the word at index 1."
      ],
      "code": "vocab = [\"loquat\", \"cerulean\", \"copper\"]\nindex_to_word = {my_reader: word for my_reader, word in enumerate(vocab)}\nprint(\"dict:\", index_to_word)\nprint(\"index 1:\", index_to_word[1])",
      "tip": "The list vocab already maps index to word. The dict makes that direction clear and gives it a name.",
      "output": "dict: {0: 'loquat', 1: 'cerulean', 2: 'copper'}\nindex 1: cerulean\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}]. Build {{v:index_to_word}} with {{fn:enumerate}}, then print {{s:\"dict:\"}} and {{s:\"index 1:\"}} with the word at position {{n:1}}. Print these lines: {{out:dict: {0: 'ant', 1: 'bee', 2: 'cow'}\\nindex 1: bee}}.",
    "expected": "dict: {0: 'ant', 1: 'bee', 2: 'cow'}\nindex 1: bee",
    "hint": "Loop over enumerate(vocab) and map each index i to its word.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*index_to_word)(?=[^]*enumerate)/,
      "message": "Build index_to_word with enumerate over the vocabulary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a bag-of-words vector",
    "ref": {
      "title": "bag-of-words vector",
      "text": "A bag-of-words vector is a list of counts in vocabulary order. Start with [0] * len(vocab).",
      "code": "vector = [0] * len(vocab)\nfor word in words:\n    vector[word_to_index[word]] += 1\nprint(\"vector:\", vector)",
      "line": "A bag-of-words vector is a list of counts in vocabulary order"
    },
    "lesson": {
      "lead": "Build a bag-of-words vector from an all-zero list in vocabulary order.",
      "steps": [
        "Make vocab and word_to_index.",
        "Start vector = [0] * len(vocab).",
        "Add one at word_to_index[word] for each word and print the vector."
      ],
      "code": "vocab = [\"lychee\", \"sapphire\", \"rose\"]\nword_to_index = {word: my_journal for my_journal, word in enumerate(vocab)}\nwords = [\"rose\", \"rose\", \"lychee\"]\nvector = [0] * len(vocab)\nfor word in words:\n    vector[word_to_index[word]] += 1\nprint(\"vector:\", vector)",
      "tip": "The vector has one slot per vocabulary word. The lychee slot is 1, the sapphire slot is 0 and the rose slot is 2.",
      "output": "vector: [1, 0, 2]\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}] and {{v:caption}} = [{{s:\"bee\"}}, {{s:\"cow\"}}, {{s:\"bee\"}}]. Build {{v:word_to_index}} and a bag-of-caption {{v:vector}} from an all-zero list, adding one for each word. Print {{s:\"vector:\"}} with {{v:vector}}. Print these lines: {{out:vector: [0, 2, 1]}}.",
    "expected": "vector: [0, 2, 1]",
    "hint": "Make vector = [0] * len(vocab), then add one at vector[word_to_index[word]] for each word.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*\[0\] \* len\(vocab\))(?=[^]*word_to_index)/,
      "message": "Start from an all-zero list and add counts in vocabulary order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "two strings, one vocabulary",
    "ref": {
      "title": "two vectors, one length",
      "text": "Use one shared vocabulary for two short strings. Each string gets its own bag-of-words vector in that same order.",
      "code": "def vector_for(words):\n    vector = [0] * len(vocab)\n    for word in words:\n        if word in word_to_index:\n            vector[word_to_index[word]] += 1\n    return vector",
      "line": "Use one shared vocabulary for two short strings"
    },
    "lesson": {
      "lead": "Build two vectors for two strings with the same vocabulary and compare their lengths.",
      "steps": [
        "Use a shared vocab and word_to_index.",
        "Write vector_for(words).",
        "Build first and second, print them and check len(first) == len(second)."
      ],
      "code": "vocab = [\"mango\", \"sky\", \"crimson\"]\nword_to_index = {word: my_column for my_column, word in enumerate(vocab)}\ndef vector_for(words):\n    vector = [0] * len(vocab)\n    for word in words:\n        if word in word_to_index:\n            vector[word_to_index[word]] += 1\n    return vector\nfirst = vector_for([\"crimson\", \"mango\"])\nsecond = vector_for([\"sky\", \"sky\"])\nprint(\"first:\", first)\nprint(\"second:\", second)\nprint(\"same length:\", len(first) == len(second), len(first))",
      "tip": "Both vectors have 3 slots. Slot 0 means mango in both, slot 1 means sky in both and slot 2 means crimson in both.",
      "output": "first: [1, 0, 1]\nsecond: [0, 2, 0]\nsame length: True 3\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}]. Write {{fn:vector_for}} that counts a word list in that vocabulary. Build {{v:headline}} from [{{s:\"bee\"}}, {{s:\"bee\"}}] and {{v:blurb}} from [{{s:\"ant\"}}, {{s:\"cow\"}}, {{s:\"cow\"}}]. Print {{s:\"first:\"}}, {{s:\"second:\"}} and {{s:\"same length:\"}} with whether the lengths match followed by the shared length. Print these lines: {{out:first: [0, 2, 0]\\nsecond: [1, 0, 2]\\nsame length: true 3}}.",
    "expected": "first: [0, 2, 0]\nsecond: [1, 0, 2]\nsame length: true 3",
    "hint": "Return a zero list of length len(vocab) from vector_for, then compare len(headline) and len(blurb).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def vector_for)(?=[^]*len\(headline\) == len\(blurb\))/,
      "message": "Build two vectors with the same vocabulary and compare their lengths.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the dot product with a loop",
    "ref": {
      "title": "dot product loop",
      "text": "The dot product multiplies the two vectors slot by slot and adds the results. Write it with an index loop: take a[i] * b[i] for each position and add it to a running total.",
      "code": "total = 0\nfor i in range(len(a)):\n    total += a[i] * b[i]\nprint(\"dot:\", total)",
      "line": "The dot product multiplies the two vectors slot by slot and adds the results"
    },
    "lesson": {
      "lead": "Multiply two count vectors slot by slot and add the products with a loop.",
      "steps": [
        "Set total to 0.",
        "Loop over range(len(a)).",
        "Add a[i] * b[i] to total and print it."
      ],
      "code": "a = [1, 0, 2]\nb = [0, 3, 2]\ntotal = 0\nfor i in range(len(a)):\n    total += a[i] * b[i]\nprint(\"dot:\", total)",
      "tip": "Only the slots where both vectors have a count add to the dot product. Slot 2 gives 2 * 2 = 4, the other slots give 0.",
      "output": "dot: 4\n"
    },
    "task": "Use {{v:a}} = [{{n:2}}, {{n:1}}, {{n:0}}] and {{v:snippet}} = [{{n:3}}, {{n:0}}, {{n:4}}]. Multiply matching slots in an index loop, add the products to {{v:excerpt}}, and print {{s:\"dot:\"}} with {{v:excerpt}}. Print these lines: {{out:dot: 6}}.",
    "expected": "dot: 6",
    "hint": "Loop with for i in range(len(a)) and add a[i] * snippet[i] to excerpt.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for i in range\(len\()(?=[^]*excerpt \+=)/,
      "message": "Write the dot product with an index loop.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "two vectors and dot product",
    "intro": "No new words. Pick your own three words and two short phrases, then build vectors and a dot product.",
    "task": "Pick your own list of three words for {{v:vocab}}. Build {{v:word_to_index}} and {{v:index_to_word}} with {{fn:enumerate}}, and write {{fn:vector_for}} for the shared vocabulary. Choose two short phrases from those words for {{v:first}} and {{v:second}}. Compute {{v:verse}} with an index loop. Print {{s:\"word_to_index:\"}}, {{s:\"index_to_word:\"}}, {{s:\"first:\"}}, {{s:\"second:\"}}, {{s:\"dot:\"}}, and a line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*enumerate\s*\()(?=[\s\S]*def\s+vector_for\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*len\s*\()(?=[\s\S]*\+=)(?=[\s\S]*print\s*\()/,
      "message": "Build both dictionaries with enumerate, make both vectors, sum their products with an index loop and print the labels."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "the dot product with sum",
    "ref": {
      "title": "dot product with sum",
      "text": "zip(a, b) pairs the two vectors slot by slot. A generator expression makes the products, and sum adds them.",
      "code": "dot = sum(x * y for x, y in zip(a, b))\nprint(\"dot:\", dot)",
      "line": "Zip(a, b) pairs the two vectors slot by slot"
    },
    "lesson": {
      "lead": "Write the dot product with sum and a generator over zip(a, b).",
      "steps": [
        "Make two equal-length vectors a and b.",
        "Compute sum(x * y for x, y in zip(a, b)).",
        "Print the result."
      ],
      "code": "a = [1, 0, 1]\nb = [1, 1, 0]\ndot = sum(x * y for x, y in zip(a, b))\nprint(\"dot:\", dot)",
      "tip": "zip stops at the shorter vector. Keep both vectors the same length so every slot is paired.",
      "output": "dot: 1\n"
    },
    "task": "Use {{v:a}} = [{{n:2}}, {{n:1}}, {{n:3}}] and {{v:stanza}} = [{{n:4}}, {{n:0}}, {{n:2}}]. Compute the dot product with {{fn:sum}} over {{fn:zip}} pairs, then print {{s:\"dot:\"}} with the result. Print these lines: {{out:dot: 14}}.",
    "expected": "dot: 14",
    "hint": "Use sum with x * y for each pair from zip(a, stanza).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sum\()(?=[^]*for x, y in zip\(a, stanza\))/,
      "message": "Write the dot product with sum(x * y for x, y in zip(a, stanza)).",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "the length of a vector",
    "ref": {
      "title": "vector length",
      "text": "The length of a vector is the square root of its dot product with itself. sqrt.",
      "code": "import math\nlength = math.sqrt(sum(my_essay * my_essay for my_essay in v))\nprint(\"length:\", length)",
      "line": "The length of a vector is the square root of its dot product with itself"
    },
    "lesson": {
      "lead": "Compute a vector length with math.sqrt and the dot product of the vector with itself.",
      "steps": [
        "Import math.",
        "Make a vector v.",
        "Print math.sqrt of the sum of squares."
      ],
      "code": "import math\nv = [3, 4]\nlength = math.sqrt(sum(my_article * my_article for my_article in v))\nprint(\"length:\", length)",
      "tip": "The length turns the counts into one number for the size of the vector. A zero vector has length 0.0.",
      "output": "length: 5.0\n"
    },
    "task": "Import {{v:math}} and set {{v:chorus}} = [{{n:9}}, {{n:12}}]. Compute the vector length as the square root of the sum of squares, then print {{s:\"length:\"}} with the result. Print these lines: {{out:length: 15.0}}.",
    "expected": "length: 15.0",
    "hint": "Import math and pass the sum of squares to math.sqrt.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*math\.sqrt)/,
      "message": "Use math.sqrt on the sum of squares of the vector.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "cosine similarity",
    "ref": {
      "title": "cosine similarity",
      "text": "Cosine similarity compares two vectors by direction, not by size. It is the dot product divided by the product of the two lengths.",
      "code": "dot = sum(my_poem * my_lyric for my_poem, my_lyric in zip(a, b))\nlen_a = math.sqrt(sum(my_poem * my_poem for my_poem in a))\nlen_b = math.sqrt(sum(my_poem * my_poem for my_poem in b))\ncosine = dot / (len_a * len_b)\nprint(\"cosine:\", round(cosine, 2))",
      "line": "Cosine similarity compares two vectors by direction, not by size"
    },
    "lesson": {
      "lead": "Compute cosine similarity as dot divided by the product of both lengths.",
      "steps": [
        "Import math.",
        "Compute the dot product and both lengths.",
        "Divide dot by len_a * len_b and round to two decimals."
      ],
      "code": "import math\na = [1, 0, 1]\nmy_story = [1, 1, 0]\ndot = sum(my_fable * my_tale for my_fable, my_tale in zip(a, my_story))\nlen_a = math.sqrt(sum(my_fable * my_fable for my_fable in a))\nlen_b = math.sqrt(sum(my_fable * my_fable for my_fable in my_story))\ncosine = dot / (len_a * len_b)\nprint(\"cosine:\", round(cosine, 2))",
      "tip": "The vectors share one slot out of two, so the cosine is 0.5. The angle between them is 60 degrees.",
      "output": "cosine: 0.5\n"
    },
    "task": "Import {{v:math}}. Use {{v:a}} = [{{n:2}}, {{n:1}}, {{n:2}}] and {{v:postcard}} = [{{n:1}}, {{n:0}}, {{n:3}}]. Compute {{v:dot}}, {{v:len_a}}, {{v:len_b}} and {{v:cosine}}. Print {{s:\"cosine:\"}} with {{v:cosine}} rounded to {{n:2}} decimals. Print these lines: {{out:cosine: 0.84}}.",
    "expected": "cosine: 0.84",
    "hint": "Compute the dot product and both lengths, then divide dot by len_a * len_b and round.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*dot \/ \(len_a \* len_b\))(?=[^]*round\()/,
      "message": "Write cosine as dot divided by the product of the two lengths.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "guard against a zero length",
    "ref": {
      "title": "zero length guard",
      "text": "If a vector is all zeros, its length is zero. Dividing by zero stops the code.",
      "code": "def cosine(a, b):\n    len_a = math.sqrt(sum(my_snippet * my_snippet for my_snippet in a))\n    len_b = math.sqrt(sum(my_snippet * my_snippet for my_snippet in b))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    dot = sum(my_snippet * my_excerpt for my_snippet, my_excerpt in zip(a, b))\n    return round(dot / (len_a * len_b), 2)",
      "line": "If a vector is all zeros, its length is zero"
    },
    "lesson": {
      "lead": "Write a safe cosine function and test it with an all-zero vector.",
      "steps": [
        "Define cosine(a, b).",
        "Compute both lengths and return 0.0 if either is zero.",
        "Otherwise return the rounded dot divided by the lengths."
      ],
      "code": "import math\ndef cosine(a, b):\n    dot = sum(my_headline * my_blurb for my_headline, my_blurb in zip(a, b))\n    len_a = math.sqrt(sum(my_headline * my_headline for my_headline in a))\n    len_b = math.sqrt(sum(my_headline * my_headline for my_headline in b))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\nprint(\"zero:\", cosine([0, 0, 0], [1, 2, 0]))\nprint(\"normal:\", cosine([1, 0, 1], [1, 1, 0]))",
      "tip": "The zero-length vector shares nothing with the other vector. Returning 0.0 is honest and keeps the code running.",
      "output": "zero: 0.0\nnormal: 0.5\n"
    },
    "task": "Write {{fn:cosine}} that takes two vectors, computes their lengths and returns {{n:0.0}} when either length is zero. For the other cases, round the dot product divided by both lengths to {{n:2}} decimals. Print {{s:\"zero:\"}} for [{{n:0}}, {{n:0}}, {{n:0}}] with [{{n:3}}, {{n:1}}, {{n:2}}], and {{s:\"normal:\"}} for [{{n:2}}, {{n:1}}, {{n:2}}] with [{{n:1}}, {{n:0}}, {{n:3}}]. Print these lines: {{out:zero: 0.0\\nnormal: 0.84}}.",
    "expected": "zero: 0.0\nnormal: 0.84",
    "hint": "Check whether len_a or len_b is zero before dividing, then return 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def cosine)(?=[^]*== 0)(?=[^]*return 0\.0)/,
      "message": "Return 0.0 when either vector has zero length.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "cosine for three documents",
    "ref": {
      "title": "score three documents",
      "text": "Build one shared vocabulary for three short documents and the query. Turn each document into a bag-of-words vector, then call cosine with the query vector.",
      "code": "scores = []\nfor doc in docs:\n    scores.append(cosine(query_vector, vector_for(doc)))\nprint(\"scores:\", scores)",
      "line": "Build one shared vocabulary for three short documents and the query"
    },
    "lesson": {
      "lead": "Score a query against three short documents with cosine similarity.",
      "steps": [
        "Use vocab = [\"quince\", \"indigo\", \"scarlet\"] and a vector_for helper.",
        "Make docs with three short word lists and a query list.",
        "Loop over docs, append the cosine score and print the scores."
      ],
      "code": "import math\nvocab = [\"quince\", \"indigo\", \"scarlet\"]\nword_to_index = {word: my_quotation for my_quotation, word in enumerate(vocab)}\ndef vector_for(words):\n    vector = [0] * len(vocab)\n    for word in words:\n        if word in word_to_index:\n            vector[word_to_index[word]] += 1\n    return vector\ndef cosine(a, my_refrain):\n    dot = sum(my_verse * my_stanza for my_verse, my_stanza in zip(a, my_refrain))\n    len_a = math.sqrt(sum(my_verse * my_verse for my_verse in a))\n    len_b = math.sqrt(sum(my_verse * my_verse for my_verse in my_refrain))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\ndocs = [[\"scarlet\", \"quince\"], [\"indigo\", \"scarlet\"], [\"indigo\", \"indigo\"]]\nquery = [\"scarlet\"]\nquery_vector = vector_for(query)\nscores = []\nfor doc in docs:\n    scores.append(cosine(query_vector, vector_for(doc)))\nprint(\"scores:\", scores)",
      "tip": "The first two documents share scarlet with the query and score 0.71. The third document has only indigo and scores 0.0.",
      "output": "scores: [0.71, 0.71, 0.0]\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}] and write {{fn:vector_for}} plus safe {{fn:cosine}}. Make {{v:docs}} = [[{{s:\"ant\"}}, {{s:\"bee\"}}], [{{s:\"ant\"}}], [{{s:\"cow\"}}, {{s:\"cow\"}}]] and {{v:query}} = [{{s:\"ant\"}}]. Score each document and print {{s:\"scores:\"}} with the list. Print these lines: {{out:scores: [0.71, 1.0, 0.0]}}.",
    "expected": "scores: [0.71, 1.0, 0.0]",
    "hint": "Build query_vector, then loop over docs and append cosine(query_vector, vector_for(doc)).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for doc in docs)(?=[^]*cosine\()/,
      "message": "Score each of the three documents with cosine.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "dot, lengths and safe cosine",
    "intro": "No new words. Choose two of your own vectors and test a safe cosine function.",
    "task": "Write safe {{fn:cosine}} with the dot product, both lengths using {{fn:math.sqrt}} and a zero-length guard that returns {{n:0.0}}. Pick your own two three-number vectors for {{v:a}} and {{v:b}}, at least one with a zero. Print {{s:\"dot:\"}}, {{s:\"len_a:\"}} rounded to {{n:2}} decimals, {{s:\"len_b:\"}} rounded to {{n:2}} decimals, {{s:\"cosine:\"}} rounded to {{n:2}} decimals, {{s:\"zero safe:\"}} for two zero-containing test vectors, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+cosine\s*\()(?=[\s\S]*math\.sqrt\s*\()(?=[\s\S]*==\s*0)(?=[\s\S]*return\s+0\.0)(?=[\s\S]*print\s*\()/,
      "message": "Define cosine with math.sqrt lengths, a zero-length guard that returns 0.0, and print the labels."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a binary vector",
    "ref": {
      "title": "present or not",
      "text": "A binary vector records only whether a word is present. Start with zeros, then set the word's slot to 1.",
      "code": "binary = [0] * len(vocab)\nfor word in words:\n    binary[word_to_index[word]] = 1\nprint(\"binary:\", binary)",
      "line": "A binary vector records only whether a word is present"
    },
    "lesson": {
      "lead": "Build a binary vector with 1 for each word that is present and 0 for the rest.",
      "steps": [
        "Make vocab and word_to_index.",
        "Start binary = [0] * len(vocab).",
        "Set binary[word_to_index[word]] = 1 for each word and print it."
      ],
      "code": "vocab = [\"apricot\", \"teal\", \"rust\"]\nword_to_index = {word: my_chorus for my_chorus, word in enumerate(vocab)}\nmy_postcard = [\"rust\", \"rust\", \"apricot\"]\nbinary = [0] * len(vocab)\nfor word in my_postcard:\n    binary[word_to_index[word]] = 1\nprint(\"binary:\", binary)",
      "tip": "Rust appears twice, but the rust slot is just 1. A binary vector keeps presence, not how many times.",
      "output": "binary: [1, 0, 1]\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}] and {{v:memo}} = [{{s:\"bee\"}}, {{s:\"cow\"}}, {{s:\"bee\"}}, {{s:\"ant\"}}]. Build a binary {{v:binary}} vector with {{n:1}} for each present word and {{n:0}} for the rest. Print {{s:\"binary:\"}} with {{v:binary}}. Print these lines: {{out:binary: [1, 1, 1]}}.",
    "expected": "binary: [1, 1, 1]",
    "hint": "Start from [0] * len(vocab) and set binary[word_to_index[word]] = 1 inside the loop.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*\[0\] \* len\(vocab\))(?=[^]*= 1)/,
      "message": "Build a binary vector with 1 for a word that is present.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "binary compared with counts",
    "ref": {
      "title": "binary and counts",
      "text": "The counts vector and the binary vector have the same length and the same vocabulary order. Only the values differ: a repeated word can go above 1 in counts, but stays at 1 in binary.",
      "code": "counts = [0] * len(vocab)\nbinary = [0] * len(vocab)\nfor word in words:\n    my_notice = word_to_index[word]\n    counts[my_notice] += 1\n    binary[my_notice] = 1\nprint(\"same:\", counts == binary)",
      "line": "The counts vector and the binary vector have the same length and the same vocabulary order"
    },
    "lesson": {
      "lead": "Build both vectors for the same words and see where they differ.",
      "steps": [
        "Start counts and binary as all-zero lists.",
        "In one loop, add one to counts and set binary to 1.",
        "Print both lists and whether they are equal."
      ],
      "code": "vocab = [\"nectarine\", \"cobalt\", \"claret\"]\nword_to_index = {word: my_memo for my_memo, word in enumerate(vocab)}\nwords = [\"claret\", \"claret\", \"nectarine\"]\ncounts = [0] * len(vocab)\nbinary = [0] * len(vocab)\nfor word in words:\n    my_memo = word_to_index[word]\n    counts[my_memo] += 1\n    binary[my_memo] = 1\nprint(\"counts:\", counts)\nprint(\"binary:\", binary)\nprint(\"same:\", counts == binary)",
      "tip": "The claret slot is 2 in counts and 1 in binary. The two vectors are equal only when no word repeats.",
      "output": "counts: [1, 0, 2]\nbinary: [1, 0, 1]\nsame: False\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}] and {{v:notice}} = [{{s:\"cow\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}, {{s:\"cow\"}}]. Build {{v:my_vocab}} and {{v:binary}} in one loop. Print {{s:\"counts:\"}}, {{s:\"binary:\"}} and {{s:\"same:\"}} with whether the two lists are equal. Print these lines: {{out:counts: [0, 1, 3]\\nbinary: [0, 1, 1]\\nsame: false}}.",
    "expected": "counts: [0, 1, 3]\nbinary: [0, 1, 1]\nsame: false",
    "hint": "Get i = word_to_index[word], add one to my_vocab[i] and set binary[i] to 1.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_vocab)(?=[^]*binary)(?=[^]*= 1)/,
      "message": "Build both the counts vector and the binary vector for the same notice.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "cosine with binary vectors",
    "ref": {
      "title": "binary cosine",
      "text": "Cosine similarity works on binary vectors too. It compares which words appear, not how often.",
      "code": "counts_cos = cosine(counts_a, counts_b)\nbinary_cos = cosine(binary_a, binary_b)\nprint(\"count cosine:\", counts_cos)\nprint(\"binary cosine:\", binary_cos)",
      "line": "Cosine similarity works on binary vectors too"
    },
    "lesson": {
      "lead": "Compare the cosine of two count vectors with the cosine of their binary vectors.",
      "steps": [
        "Use the safe cosine function.",
        "Make count vectors counts_a and counts_b.",
        "Make binary_a and binary_b, then print both cosines."
      ],
      "code": "import math\ndef cosine(main_vocab, main_glossary):\n    dot = sum(main_lexicon * main_wordbook for main_lexicon, main_wordbook in zip(main_vocab, main_glossary))\n    len_a = math.sqrt(sum(main_lexicon * main_lexicon for main_lexicon in main_vocab))\n    len_b = math.sqrt(sum(main_lexicon * main_lexicon for main_lexicon in main_glossary))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\ncounts_a = [2, 0, 1]\ncounts_b = [0, 1, 2]\nbinary_a = [1, 0, 1]\nbinary_b = [0, 1, 1]\nprint(\"count cosine:\", cosine(counts_a, counts_b))\nprint(\"binary cosine:\", cosine(binary_a, binary_b))",
      "tip": "Counts and binary vectors answer different questions. Counts care about repeats; binary cares only about presence.",
      "output": "count cosine: 0.4\nbinary cosine: 0.5\n"
    },
    "task": "Use safe {{fn:cosine}} with {{v:counts_a}} = [{{n:3}}, {{n:0}}, {{n:1}}], {{v:counts_b}} = [{{n:0}}, {{n:1}}, {{n:2}}], {{v:binary_a}} = [{{n:1}}, {{n:0}}, {{n:1}}] and {{v:binary_b}} = [{{n:0}}, {{n:1}}, {{n:1}}]. Print {{s:\"count cosine:\"}} and {{s:\"binary cosine:\"}}. Print these lines: {{out:count cosine: 0.28\\nbinary cosine: 0.5}}.",
    "expected": "count cosine: 0.28\nbinary cosine: 0.5",
    "hint": "Use the same cosine function on both pairs and print the two rounded scores.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def cosine)(?=[^]*binary)/,
      "message": "Compare the count cosine with the binary cosine.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "sort scores with a key",
    "ref": {
      "title": "sort by score",
      "text": "Scored documents are pairs of (document, score). sorted(pairs, key=lambda pair: pair[1], reverse=True) puts the highest score first.",
      "code": "ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)\nprint(\"ranked:\", ranked)",
      "line": "Scored documents are pairs of (document, score)"
    },
    "lesson": {
      "lead": "Sort document and score pairs by the score, highest first.",
      "steps": [
        "Build a shared vocabulary and a vector_for helper.",
        "Score each document with cosine and make (doc, score) pairs.",
        "Sort the pairs with key and reverse=True, then print them."
      ],
      "code": "import math\nvocab = [\"peach\", \"navy\", \"coral\"]\nword_to_index = {main_phrasebook: main_thesaurus for main_thesaurus, main_phrasebook in enumerate(vocab)}\ndef vec(words):\n    v = [0] * len(vocab)\n    for main_phrasebook in words:\n        if main_phrasebook in word_to_index:\n            v[word_to_index[main_phrasebook]] += 1\n    return v\ndef cosine(a, main_reader):\n    dot = sum(main_speller * main_journal for main_speller, main_journal in zip(a, main_reader))\n    len_a = math.sqrt(sum(main_speller * main_speller for main_speller in a))\n    len_b = math.sqrt(sum(main_speller * main_speller for main_speller in main_reader))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\ndocs = [\"coral peach\", \"navy coral\", \"navy navy\"]\nmain_column = vec([\"coral\"])\nscored = [(doc, cosine(main_column, vec(doc.split()))) for doc in docs]\nranked = sorted(scored, key=lambda pair: pair[1], reverse=True)\nprint(\"ranked:\", ranked)",
      "tip": "The two tied documents keep their original order. The key function reads pair[1], which is the score.",
      "output": "ranked: [('coral peach', 0.71), ('navy coral', 0.71), ('navy navy', 0.0)]\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}], {{v:word_to_index}}, a bag-of-words helper and safe {{fn:cosine}}. Make {{v:docs}} = [{{s:\"cow ant\"}}, {{s:\"bee cow\"}}, {{s:\"bee bee\"}}] and a query vector for {{s:\"cow\"}}. Score each document, sort the pairs into {{v:ranked}} by score in reverse, and print {{s:\"ranked:\"}} with {{v:ranked}}. Print these lines: {{out:ranked: [('cow ant', 0.71), ('bee cow', 0.71), ('bee bee', 0.0)]}}.",
    "expected": "ranked: [('cow ant', 0.71), ('bee cow', 0.71), ('bee bee', 0.0)]",
    "hint": "Score each doc with cosine(q, vec(doc.split())), then sort the (doc, score) pairs by pair[1] in reverse.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sorted\()(?=[^]*key=lambda)(?=[^]*reverse=True)/,
      "message": "Sort the scored documents with key and reverse=True.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "nearest of three documents",
    "ref": {
      "title": "nearest document",
      "text": "After sorting, the first pair is the nearest document to the query. Its score is the highest cosine similarity.",
      "code": "ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)\nbest_doc, best_score = ranked[0]\nprint(\"nearest:\", best_doc, \"score:\", best_score)",
      "line": "After sorting, the first pair is the nearest document to the query"
    },
    "lesson": {
      "lead": "Pick the nearest document after sorting by cosine similarity.",
      "steps": [
        "Score three documents against a query.",
        "Sort the pairs by score in reverse.",
        "Take ranked[0] and print the document and score."
      ],
      "code": "import math\nvocab = [\"cherry\", \"azure\", \"amber\"]\nword_to_index = {main_article: main_essay for main_essay, main_article in enumerate(vocab)}\ndef vec(words):\n    v = [0] * len(vocab)\n    for main_article in words:\n        if main_article in word_to_index:\n            v[word_to_index[main_article]] += 1\n    return v\ndef cosine(a, main_fable):\n    dot = sum(main_tale * main_poem for main_tale, main_poem in zip(a, main_fable))\n    len_a = math.sqrt(sum(main_tale * main_tale for main_tale in a))\n    len_b = math.sqrt(sum(main_tale * main_tale for main_tale in main_fable))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\ndocs = [\"amber cherry\", \"azure amber\", \"azure azure\"]\nmain_lyric = vec([\"amber\"])\nscored = [(doc, cosine(main_lyric, vec(doc.split()))) for doc in docs]\nranked = sorted(scored, key=lambda pair: pair[1], reverse=True)\nbest_doc, best_score = ranked[0]\nprint(\"nearest:\", best_doc, \"score:\", best_score)",
      "tip": "amber cherry and azure amber tie at 0.71. The stable sort keeps amber cherry first because it came first in docs.",
      "output": "nearest: amber cherry score: 0.71\n"
    },
    "task": "Use {{v:vocab}} = [{{s:\"ant\"}}, {{s:\"bee\"}}, {{s:\"cow\"}}], a bag-of-words helper and safe {{fn:cosine}}. Score {{v:docs}} = [{{s:\"cow ant\"}}, {{s:\"bee cow\"}}, {{s:\"bee bee\"}}] against a query made from {{s:\"cow\"}}. Sort the scored pairs in reverse and take the first pair. Print {{s:\"nearest:\"}} with the document and score. Print these lines: {{out:nearest: cow ant score: 0.71}}.",
    "expected": "nearest: cow ant score: 0.71",
    "hint": "Take ranked[0] after sorting the (doc, score) pairs by pair[1] with reverse=True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sorted\()(?=[^]*key=lambda)(?=[^]*nearest)/,
      "message": "Sort by cosine similarity and print the nearest document.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "binary nearest documents",
    "intro": "No new words. Pick your own three words, three short docs and a query, then rank them.",
    "task": "Pick your own three words for {{v:vocab}} and build {{v:index}}. Write {{fn:binary_for}} that sets present words to {{n:1}} and write safe {{fn:cosine}}. Choose three short docs for {{v:docs}} and one query from those words. Score each doc with cosine on binary vectors, sort the pairs by score in reverse, and print {{s:\"ranked:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+binary_for\s*\()(?=[\s\S]*def\s+cosine\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*key=lambda)(?=[\s\S]*reverse=True)(?=[\s\S]*print\s*\()/,
      "message": "Define binary_for and cosine, sort the pairs with key=lambda and reverse=True, and print ranked and what you built."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: reviews and vocabulary",
    "ref": {
      "title": "project reviews",
      "text": "The project starts with five hard-coded short reviews. Clean each one with the lowercase and punctuation loop, split it and drop a small stopword set.",
      "code": "review_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(main_snippet for words in review_words for main_snippet in words))\nprint(\"reviews:\", len(reviews))\nprint(\"vocab size:\", len(vocab))",
      "line": "The project starts with five hard-coded short reviews"
    },
    "lesson": {
      "lead": "Clean five reviews, remove stopwords and build one shared vocabulary.",
      "steps": [
        "Hard-code the five reviews in a list.",
        "Write clean_words(text) with lowercase, the punctuation loop and a stopword filter.",
        "Build review_words and the sorted shared vocab, then print their sizes."
      ],
      "code": "reviews = [\n    \"The ochre damson was sweet and fresh.\",\n    \"The slate berry was sour and the ochre damson was better.\",\n    \"Fresh ochre damson with sweet juice.\",\n    \"Slate berry juice was too sour.\",\n    \"Sweet damson and fresh juice.\"\n]\nstop = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(text):\n    clean = \"\"\n    for ch in text.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [main_blurb for main_blurb in clean.split() if main_blurb not in stop]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(main_blurb for words in review_words for main_blurb in words))\nprint(\"reviews:\", len(reviews))\nprint(\"vocab:\", vocab)\nprint(\"vocab size:\", len(vocab))",
      "tip": "The stopwords and punctuation are gone. The shared vocabulary has 9 words, and every review will use this same list and order.",
      "output": "reviews: 5\nvocab: ['berry', 'better', 'damson', 'fresh', 'juice', 'ochre', 'slate', 'sour', 'sweet']\nvocab size: 9\n"
    },
    "task": "Use the five reviews and the stop set from the project. Write {{fn:clean_words}} to lowercase text and keep letters, digits and spaces, then drop stopwords. Build {{v:review_words}} and the sorted shared {{v:vocab}}. Print {{s:\"reviews:\"}} with the count, {{s:\"vocab:\"}}, {{s:\"vocab size:\"}}, and {{s:\"review 1 words:\"}} with the cleaned words of the first review. Print these lines: {{out:reviews: 5\\nvocab: ['berry', 'better', 'damson', 'fresh', 'juice', 'ochre', 'slate', 'sour', 'sweet']\\nvocab size: 9\\nreview 1 words: ['ochre', 'damson', 'sweet', 'fresh']}}.",
    "expected": "reviews: 5\nvocab: ['berry', 'better', 'damson', 'fresh', 'juice', 'ochre', 'slate', 'sour', 'sweet']\nvocab size: 9\nreview 1 words: ['ochre', 'damson', 'sweet', 'fresh']",
    "hint": "Flatten all cleaned review word lists inside set(), sort the result, and read review_words[0].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def clean_words)(?=[^]*vocab = sorted\(set\()/,
      "message": "Build the cleaned review words and the shared sorted vocabulary.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: vector for each review",
    "ref": {
      "title": "project vectors",
      "text": "Turn the shared vocabulary into word_to_index. Write vector_for(words) that starts from [0] * len(vocab) and adds one for each known word.",
      "code": "word_to_index = {word: main_stanza for main_stanza, word in enumerate(vocab)}\nvectors = [vector_for(words) for words in review_words]\nprint(\"lengths:\", [len(vector) for vector in vectors])",
      "line": "Turn the shared vocabulary into word_to_index"
    },
    "lesson": {
      "lead": "Build a bag-of-words vector for each of the five reviews in shared vocabulary order.",
      "steps": [
        "Use the shared vocab from the project.",
        "Write word_to_index and vector_for(words).",
        "Build vectors for all reviews and print each vector with its review number."
      ],
      "code": "reviews = [\n    \"The burgundy greengage was sweet and fresh.\",\n    \"The denim berry was sour and the burgundy greengage was better.\",\n    \"Fresh burgundy greengage with sweet juice.\",\n    \"Denim berry juice was too sour.\",\n    \"Sweet greengage and fresh juice.\"\n]\nstop = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(main_excerpt):\n    clean = \"\"\n    for ch in main_excerpt.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [word for word in clean.split() if word not in stop]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(word for words in review_words for word in words))\nword_to_index = {word: main_quotation for main_quotation, word in enumerate(vocab)}\ndef vector_for(words):\n    vector = [0] * len(vocab)\n    for word in words:\n        if word in word_to_index:\n            vector[word_to_index[word]] += 1\n    return vector\nvectors = [vector_for(words) for words in review_words]\nfor main_quotation, vector in enumerate(vectors, start=1):\n    print(f\"review {main_quotation}:\", vector)\nprint(\"vectors:\", len(vectors), \"lengths:\", [len(vector) for vector in vectors])",
      "tip": "All five vectors have 9 slots. The slots line up: index 0 is greengage in every vector, index 1 is berry, and so on.",
      "output": "review 1: [0, 0, 1, 1, 0, 1, 0, 0, 1]\nreview 2: [1, 1, 1, 0, 0, 1, 1, 1, 0]\nreview 3: [0, 0, 1, 1, 1, 1, 0, 0, 1]\nreview 4: [1, 0, 0, 0, 1, 0, 1, 1, 0]\nreview 5: [0, 0, 1, 1, 1, 0, 0, 0, 1]\nvectors: 5 lengths: [9, 9, 9, 9, 9]\n"
    },
    "task": "Use the project reviews, stop set, {{v:vocab}} and {{fn:vector_for}}. Build {{v:vectors}} for all five reviews. Print one line for each review number with its vector, then print {{s:\"vectors:\"}} with the count and {{s:\"lengths:\"}} with the vector lengths. Print these lines: {{out:review 1: [0, 0, 1, 1, 0, 1, 0, 0, 1]\\nreview 2: [1, 1, 1, 0, 0, 1, 1, 1, 0]\\nreview 3: [0, 0, 1, 1, 1, 1, 0, 0, 1]\\nreview 4: [1, 0, 0, 0, 1, 0, 1, 1, 0]\\nreview 5: [0, 0, 1, 1, 1, 0, 0, 0, 1]\\nvectors: 5 lengths: [9, 9, 9, 9, 9]}}.",
    "expected": "review 1: [0, 0, 1, 1, 0, 1, 0, 0, 1]\nreview 2: [1, 1, 1, 0, 0, 1, 1, 1, 0]\nreview 3: [0, 0, 1, 1, 1, 1, 0, 0, 1]\nreview 4: [1, 0, 0, 0, 1, 0, 1, 1, 0]\nreview 5: [0, 0, 1, 1, 1, 0, 0, 0, 1]\nvectors: 5 lengths: [9, 9, 9, 9, 9]",
    "hint": "Start each vector at [0] * len(vocab) and add one at word_to_index[word] for each review word.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def vector_for)(?=[^]*vectors)/,
      "message": "Build one bag-of-words vector for each review in shared vocabulary order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: the query vector",
    "ref": {
      "title": "project query",
      "text": "The query is a short string, not a review. Clean it with the same clean_words helper, then turn it into a vector with the same word_to_index and vector_for.",
      "code": "query = \"Fresh loquat juice.\"\nquery_words = clean_words(query)\nquery_vector = vector_for(query_words)\nprint(\"query words:\", query_words)\nprint(\"query vector:\", query_vector)",
      "line": "The query is a short string, not a review"
    },
    "lesson": {
      "lead": "Clean the query string and build its bag-of-words vector with the shared vocabulary.",
      "steps": [
        "Use the five reviews, shared vocab and vector_for.",
        "Clean query = \"Fresh loquat juice.\" with clean_words.",
        "Build query_vector and print the words and the vector."
      ],
      "code": "reviews = [\n    \"The copper loquat was sweet and fresh.\",\n    \"The cerulean berry was sour and the copper loquat was better.\",\n    \"Fresh copper loquat with sweet juice.\",\n    \"Cerulean berry juice was too sour.\",\n    \"Sweet loquat and fresh juice.\"\n]\nmain_chorus = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(main_postcard):\n    clean = \"\"\n    for ch in main_postcard.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [main_telegram for main_telegram in clean.split() if main_telegram not in main_chorus]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(main_telegram for words in review_words for main_telegram in words))\nword_to_index = {main_telegram: main_memo for main_memo, main_telegram in enumerate(vocab)}\ndef vector_for(words):\n    vector = [0] * len(vocab)\n    for main_telegram in words:\n        if main_telegram in word_to_index:\n            vector[word_to_index[main_telegram]] += 1\n    return vector\nquery = \"Fresh loquat juice.\"\nquery_words = clean_words(query)\nquery_vector = vector_for(query_words)\nprint(\"query words:\", query_words)\nprint(\"query vector:\", query_vector)",
      "tip": "The query has loquat, fresh and juice. The 1s sit at those three vocabulary positions and every other slot is 0.",
      "output": "query words: ['fresh', 'loquat', 'juice']\nquery vector: [1, 0, 1, 0, 0, 1, 0, 0, 0]\n"
    },
    "task": "Use the same reviews, shared vocabulary and {{fn:vector_for}}. Clean the query {{s:\"Cerulean berry juice.\"}} with {{fn:clean_words}}, build {{v:query_words}} and {{v:query_vector}}, and print {{s:\"query words:\"}} and {{s:\"query vector:\"}}. Print these lines: {{out:query words: ['cerulean', 'berry', 'juice']\\nquery vector: [1, 0, 1, 0, 0, 1, 0, 0, 0]}}.",
    "expected": "query words: ['cerulean', 'berry', 'juice']\nquery vector: [1, 0, 1, 0, 0, 1, 0, 0, 0]",
    "hint": "Clean the query with clean_words, then pass the words to vector_for.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*query_words)(?=[^]*vector_for)/,
      "message": "Clean the query and build its bag-of-words vector.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: cosine to each review",
    "ref": {
      "title": "project scores",
      "text": "Write a safe cosine function and keep the zero-length guard. Compare query_vector with each review vector.",
      "code": "scores = [cosine(query_vector, vector) for vector in vectors]\nprint(\"scores:\", scores)",
      "line": "Write a safe cosine function and keep the zero-length guard"
    },
    "lesson": {
      "lead": "Score the query vector against each of the five review vectors with cosine similarity.",
      "steps": [
        "Use the five review vectors and the query vector.",
        "Write cosine(a, b) with math.sqrt and the zero guard.",
        "Build scores with a list comprehension over vectors and print them."
      ],
      "code": "import math\nreviews = [\n    \"The rose lychee was sweet and fresh.\",\n    \"The sapphire berry was sour and the rose lychee was better.\",\n    \"Fresh rose lychee with sweet juice.\",\n    \"Sapphire berry juice was too sour.\",\n    \"Sweet lychee and fresh juice.\"\n]\nmain_notice = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(raw_vocab):\n    clean = \"\"\n    for ch in raw_vocab.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [raw_glossary for raw_glossary in clean.split() if raw_glossary not in main_notice]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(raw_glossary for raw_lexicon in review_words for raw_glossary in raw_lexicon))\nword_to_index = {raw_glossary: raw_wordbook for raw_wordbook, raw_glossary in enumerate(vocab)}\ndef vector_for(raw_lexicon):\n    vector = [0] * len(vocab)\n    for raw_glossary in raw_lexicon:\n        if raw_glossary in word_to_index:\n            vector[word_to_index[raw_glossary]] += 1\n    return vector\ndef cosine(a, b):\n    dot = sum(raw_phrasebook * raw_thesaurus for raw_phrasebook, raw_thesaurus in zip(a, b))\n    len_a = math.sqrt(sum(raw_phrasebook * raw_phrasebook for raw_phrasebook in a))\n    len_b = math.sqrt(sum(raw_phrasebook * raw_phrasebook for raw_phrasebook in b))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\nvectors = [vector_for(raw_lexicon) for raw_lexicon in review_words]\nquery_vector = vector_for(clean_words(\"Fresh lychee juice.\"))\nscores = [cosine(query_vector, vector) for vector in vectors]\nprint(\"scores:\", scores)",
      "tip": "Review 5 has the highest score, 0.87, because it shares lychee, fresh and juice with the query. Review 2 shares only lychee, so it is lowest.",
      "output": "scores: [0.58, 0.24, 0.77, 0.29, 0.87]\n"
    },
    "task": "Use the project vectors and query {{s:\"Sapphire berry juice.\"}} with safe {{fn:cosine}}. Build {{v:scores}} by scoring each review vector against the query vector. Print {{s:\"scores:\"}} with the list. Print these lines: {{out:scores: [0.0, 0.47, 0.26, 0.87, 0.29]}}.",
    "expected": "scores: [0.0, 0.47, 0.26, 0.87, 0.29]",
    "hint": "Clean and vectorise the query, then score every review vector in order with cosine.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def cosine)(?=[^]*scores)/,
      "message": "Score the query against each review with cosine similarity.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: sort and pick the best",
    "ref": {
      "title": "project rank",
      "text": "Pair each review number with its score using enumerate(scores, start=1). Sort the pairs by score with reverse=True.",
      "code": "ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)\nbest_index, best_score = ranked[0]\nprint(\"ranked:\", ranked)\nprint(\"best:\", best_index, best_score)",
      "line": "Pair each review number with its score using enumerate(scores, start=1)"
    },
    "lesson": {
      "lead": "Sort the review scores with their review numbers and pick the best match.",
      "steps": [
        "Use scores from the project.",
        "Make ranked with sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True).",
        "Take best_index, best_score = ranked[0] and print them."
      ],
      "code": "import math\nreviews = [\n    \"The crimson mango was sweet and fresh.\",\n    \"The sky berry was sour and the crimson mango was better.\",\n    \"Fresh crimson mango with sweet juice.\",\n    \"Sky berry juice was too sour.\",\n    \"Sweet mango and fresh juice.\"\n]\nraw_primer = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(raw_reader):\n    clean = \"\"\n    for ch in raw_reader.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [raw_speller for raw_speller in clean.split() if raw_speller not in raw_primer]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(raw_speller for raw_journal in review_words for raw_speller in raw_journal))\nword_to_index = {raw_speller: raw_column for raw_column, raw_speller in enumerate(vocab)}\ndef vector_for(raw_journal):\n    vector = [0] * len(vocab)\n    for raw_speller in raw_journal:\n        if raw_speller in word_to_index:\n            vector[word_to_index[raw_speller]] += 1\n    return vector\ndef cosine(raw_article, raw_essay):\n    dot = sum(raw_story * raw_fable for raw_story, raw_fable in zip(raw_article, raw_essay))\n    len_a = math.sqrt(sum(raw_story * raw_story for raw_story in raw_article))\n    len_b = math.sqrt(sum(raw_story * raw_story for raw_story in raw_essay))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\nvectors = [vector_for(raw_journal) for raw_journal in review_words]\nquery_vector = vector_for(clean_words(\"Fresh mango juice.\"))\nscores = [cosine(query_vector, vector) for vector in vectors]\nranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)\nbest_index, best_score = ranked[0]\nprint(\"ranked:\", ranked)\nprint(\"best:\", best_index, best_score)",
      "tip": "Review 5 is first with 0.87. Review 3 follows with 0.77. The ranked list keeps both the review number and the score.",
      "output": "ranked: [(5, 0.87), (3, 0.77), (1, 0.58), (4, 0.29), (2, 0.24)]\nbest: 5 0.87\n"
    },
    "task": "Use the project reviews, clean_words, vocab and vector_for with query {{s:\"Sky berry juice.\"}}. Build {{v:scores}}, then {{v:ranked}} from {{fn:enumerate}} starting at {{n:1}}, sorted by score in reverse. Print {{s:\"ranked:\"}} and {{s:\"best:\"}} with the review number and score of the first pair. Print these lines: {{out:ranked: [(4, 0.87), (2, 0.47), (5, 0.29), (3, 0.26), (1, 0.0)]\\nbest: 4 0.87}}.",
    "expected": "ranked: [(4, 0.87), (2, 0.47), (5, 0.29), (3, 0.26), (1, 0.0)]\nbest: 4 0.87",
    "hint": "Sort enumerate(scores, start=1) by pair[1] in reverse, then unpack ranked[0].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sorted\()(?=[^]*key=lambda)(?=[^]*best:)/,
      "message": "Sort the review scores with a key and pick the best match.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "a short document matcher",
    "intro": "No new words. Pick three short documents and a query, then rank them by cosine score.",
    "task": "Pick your own three short documents for {{v:docs}} and a short query from words in them. Build {{v:vocab}} = {{fn:sorted}} of the set of all words in {{v:docs}} and the query, plus {{v:word_to_index}}, {{fn:vector_for}} and safe {{fn:cosine}}. Score each doc, sort the pairs into {{v:ranked}} by score in reverse, and print {{s:\"vocab:\"}}, {{s:\"scores:\"}}, {{s:\"ranked:\"}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\()(?=[\s\S]*set\s*\()(?=[\s\S]*def\s+vector_for\s*\()(?=[\s\S]*def\s+cosine\s*\()(?=[\s\S]*key=lambda)(?=[\s\S]*reverse=True)(?=[\s\S]*print\s*\()/,
      "message": "Build the sorted shared vocabulary, vector_for and cosine, then sort the scored docs with key=lambda and reverse=True."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: the best-match line",
    "ref": {
      "title": "project best line",
      "text": "The best match should be easy to read in one line. Use an f-string with the review number, the rounded score and the original review text.",
      "code": "best_index, best_score = ranked[0]\nline = f\"best match: review {best_index} with score {best_score}: {reviews[best_index - 1]}\"\nprint(line)",
      "line": "The best match should be easy to read in one line"
    },
    "lesson": {
      "lead": "Print the best review as one clean line with its number, score and original text.",
      "steps": [
        "Use ranked[0] for best_index and best_score.",
        "Take the original review with reviews[best_index - 1].",
        "Print one f-string line and keep the original punctuation."
      ],
      "code": "import math\nreviews = [\n    \"The rust quince was sweet and fresh.\",\n    \"The indigo berry was sour and the rust quince was better.\",\n    \"Fresh rust quince with sweet juice.\",\n    \"Indigo berry juice was too sour.\",\n    \"Sweet quince and fresh juice.\"\n]\nraw_tale = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(text):\n    clean = \"\"\n    for ch in text.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [raw_poem for raw_poem in clean.split() if raw_poem not in raw_tale]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(raw_poem for raw_lyric in review_words for raw_poem in raw_lyric))\nword_to_index = {raw_poem: raw_caption for raw_caption, raw_poem in enumerate(vocab)}\ndef vector_for(raw_lyric):\n    vector = [0] * len(vocab)\n    for raw_poem in raw_lyric:\n        if raw_poem in word_to_index:\n            vector[word_to_index[raw_poem]] += 1\n    return vector\ndef cosine(a, raw_headline):\n    dot = sum(raw_blurb * raw_snippet for raw_blurb, raw_snippet in zip(a, raw_headline))\n    len_a = math.sqrt(sum(raw_blurb * raw_blurb for raw_blurb in a))\n    len_b = math.sqrt(sum(raw_blurb * raw_blurb for raw_blurb in raw_headline))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\nvectors = [vector_for(raw_lyric) for raw_lyric in review_words]\nquery_vector = vector_for(clean_words(\"Fresh quince juice.\"))\nscores = [cosine(query_vector, vector) for vector in vectors]\nranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)\nbest_index, best_score = ranked[0]\nline = f\"best match: review {best_index} with score {best_score}: {reviews[best_index - 1]}\"\nprint(line)",
      "tip": "Review 5 is the best match. The line shows its review number, its score and the exact review text.",
      "output": "best match: review 5 with score 0.87: Sweet quince and fresh juice.\n"
    },
    "task": "Use the project through {{v:ranked}} and set {{v:best_index}}, {{v:best_score}} to the first pair. Build a line that starts with {{s:\"best match: review\"}}, gives the review number and score, and ends with the original review text. Print that one line. Print these lines: {{out:best match: review 4 with score 0.87: indigo berry juice was too sour.}}.",
    "expected": "best match: review 4 with score 0.87: indigo berry juice was too sour.",
    "hint": "Use reviews[best_index - 1] for the original text and print the f-string in one line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best match: review)(?=[^]*reviews\[best_index - 1\])/,
      "message": "Print the best match with its review number, score and original text in one line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: a query with no words",
    "ref": {
      "title": "project zero query",
      "text": "A query can use only words outside the shared vocabulary. Its vector is all zeros and its length is zero.",
      "code": "query_vector = vector_for(clean_words(\"kiwi mango\"))\nscores = [cosine(query_vector, vector) for vector in vectors]\nprint(\"scores:\", scores)\nprint(\"all zero:\", all(score == 0.0 for score in scores))",
      "line": "A query can use only words outside the shared vocabulary"
    },
    "lesson": {
      "lead": "Try a query with no words in the shared vocabulary and check the zero-length guard.",
      "steps": [
        "Clean \"kiwi mango\" with clean_words.",
        "Build its vector and score every review with cosine.",
        "Print the query words, vector, scores and whether every score is zero."
      ],
      "code": "import math\nreviews = [\n    \"The claret apricot was sweet and fresh.\",\n    \"The teal berry was sour and the claret apricot was better.\",\n    \"Fresh claret apricot with sweet juice.\",\n    \"Teal berry juice was too sour.\",\n    \"Sweet apricot and fresh juice.\"\n]\nraw_refrain = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(raw_verse):\n    clean = \"\"\n    for ch in raw_verse.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [raw_stanza for raw_stanza in clean.split() if raw_stanza not in raw_refrain]\nreview_words = [clean_words(review) for review in reviews]\nvocab = sorted(set(raw_stanza for words in review_words for raw_stanza in words))\nword_to_index = {raw_stanza: raw_chorus for raw_chorus, raw_stanza in enumerate(vocab)}\ndef vector_for(words):\n    vector = [0] * len(vocab)\n    for raw_stanza in words:\n        if raw_stanza in word_to_index:\n            vector[word_to_index[raw_stanza]] += 1\n    return vector\ndef cosine(a, raw_postcard):\n    dot = sum(raw_telegram * raw_memo for raw_telegram, raw_memo in zip(a, raw_postcard))\n    len_a = math.sqrt(sum(raw_telegram * raw_telegram for raw_telegram in a))\n    len_b = math.sqrt(sum(raw_telegram * raw_telegram for raw_telegram in raw_postcard))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\nvectors = [vector_for(words) for words in review_words]\nunknown_words = clean_words(\"kiwi mango\")\nunknown_vector = vector_for(unknown_words)\nunknown_scores = [cosine(unknown_vector, vector) for vector in vectors]\nprint(\"query words:\", unknown_words)\nprint(\"vector:\", unknown_vector)\nprint(\"scores:\", unknown_scores)\nprint(\"all zero:\", all(score == 0.0 for score in unknown_scores))",
      "tip": "kiwi and mango are not in the shared vocabulary. The zero vector gives every review a score of 0.0 and no crash.",
      "output": "query words: ['kiwi', 'mango']\nvector: [0, 0, 0, 0, 0, 0, 0, 0, 0]\nscores: [0.0, 0.0, 0.0, 0.0, 0.0]\nall zero: True\n"
    },
    "task": "Use the project helpers with the query {{s:\"kiwi mango\"}}. Clean it, build {{v:unknown_vector}}, and score every review vector. Print {{s:\"query words:\"}}, {{s:\"vector:\"}}, {{s:\"scores:\"}}, and {{s:\"all zero:\"}} with whether every score equals {{n:0.0}}. Print these lines: {{out:query words: ['kiwi', 'mango']\\nvector: [0, 0, 0, 0, 0, 0, 0, 0, 0]\\nscores: [0.0, 0.0, 0.0, 0.0, 0.0]\\nall zero: true}}.",
    "expected": "query words: ['kiwi', 'mango']\nvector: [0, 0, 0, 0, 0, 0, 0, 0, 0]\nscores: [0.0, 0.0, 0.0, 0.0, 0.0]\nall zero: true",
    "hint": "Words outside word_to_index are ignored, leaving a zero vector, and the cosine guard returns 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*kiwi mango)(?=[^]*return 0\.0)/,
      "message": "Test a query with no shared words and keep the zero-length guard.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project: run twice and check",
    "ref": {
      "title": "project check",
      "text": "The project has no clock, no random numbers and no network. The fixed reviews and fixed query give the same result every run.",
      "code": "first = report()\nsecond = report()\nprint(\"match:\", first == second)\nprint(\"line:\", first[1])",
      "line": "The project has no clock, no random numbers and no network"
    },
    "lesson": {
      "lead": "Wrap the project result in report(), run it twice and check that both runs match.",
      "steps": [
        "Write report() to return (scores, line).",
        "Call first = report() and second = report().",
        "Print whether they match and then print the best-match line."
      ],
      "code": "import math\nreviews = [\n    \"The coral nectarine was sweet and fresh.\",\n    \"The cobalt berry was sour and the coral nectarine was better.\",\n    \"Fresh coral nectarine with sweet juice.\",\n    \"Cobalt berry juice was too sour.\",\n    \"Sweet nectarine and fresh juice.\"\n]\nraw_notice = {\"the\", \"was\", \"and\", \"with\", \"too\"}\ndef clean_words(next_vocab):\n    clean = \"\"\n    for ch in next_vocab.lower():\n        if ch.isalpha() or ch.isdigit() or ch == \" \":\n            clean += ch\n    return [next_glossary for next_glossary in clean.split() if next_glossary not in raw_notice]\ndef cosine(next_lexicon, next_wordbook):\n    dot = sum(next_phrasebook * next_thesaurus for next_phrasebook, next_thesaurus in zip(next_lexicon, next_wordbook))\n    len_a = math.sqrt(sum(next_phrasebook * next_phrasebook for next_phrasebook in next_lexicon))\n    len_b = math.sqrt(sum(next_phrasebook * next_phrasebook for next_phrasebook in next_wordbook))\n    if len_a == 0 or len_b == 0:\n        return 0.0\n    return round(dot / (len_a * len_b), 2)\ndef report():\n    review_words = [clean_words(review) for review in reviews]\n    vocab = sorted(set(next_glossary for next_primer in review_words for next_glossary in next_primer))\n    word_to_index = {next_glossary: next_reader for next_reader, next_glossary in enumerate(vocab)}\n    def vector_for(next_primer):\n        vector = [0] * len(vocab)\n        for next_glossary in next_primer:\n            if next_glossary in word_to_index:\n                vector[word_to_index[next_glossary]] += 1\n        return vector\n    vectors = [vector_for(next_primer) for next_primer in review_words]\n    query_vector = vector_for(clean_words(\"Fresh nectarine juice.\"))\n    scores = [cosine(query_vector, vector) for vector in vectors]\n    ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)\n    best_index, best_score = ranked[0]\n    line = f\"best match: review {best_index} with score {best_score}: {reviews[best_index - 1]}\"\n    return scores, line\nfirst = report()\nsecond = report()\nprint(\"match:\", first == second)\nprint(\"line:\", first[1])",
      "tip": "Both calls give the same scores and the same line. The report is stable because every input is fixed.",
      "output": "match: True\nline: best match: review 5 with score 0.87: Sweet nectarine and fresh juice.\n"
    },
    "task": "Set {{v:reviews}} to the five project reviews and {{v:query}} to {{s:\"Cobalt berry juice.\"}}. Use the project with query {{v:query}} and reviews {{v:reviews}}. Write {{fn:report}} that returns the scores list and the best-match line. Call {{v:my_glossary}} = {{fn:report}} and {{v:my_lexicon}} = {{fn:report}}. Print {{s:\"match:\"}} with whether the two results are equal, and {{s:\"line:\"}} with the best-match line from {{v:my_glossary}}. Print these lines: {{out:match: true\\nline: best match: review 4 with score 0.87: cobalt berry juice was too sour.}}.",
    "expected": "match: true\nline: best match: review 4 with score 0.87: cobalt berry juice was too sour.",
    "hint": "Build the vocabulary and vectors inside report(), return both values, then compare my_glossary == my_lexicon.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def report)(?=[^]*my_glossary == my_lexicon)/,
      "message": "Build the report twice and compare the results.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|random|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|matplotlib|\bnumpy\b|\bpandas\b))/,
        "message": "Use only local text and standard Python. Do not read the clock, use random, open files, use the network or import plotting libraries."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "Text Into Numbers exit",
    "intro": "Whole-unit task. Pick your own reviews, stop words and query, then build the full matcher.",
    "task": "Choose your own five short reviews and your own stop set for {{v:stopwords}}, plus a query sentence. Write {{fn:clean_words}}, {{fn:vector_for}} and safe {{fn:cosine}}. Build the shared vocabulary, all five vectors, the query words and vector, and the {{v:scores}}. Sort {{v:ranked}} with {{fn:enumerate}} starting at {{n:1}} and a score key in reverse. Print {{s:\"reviews:\"}} with the count, {{s:\"vocab size:\"}}, {{s:\"query words:\"}}, {{s:\"scores:\"}}, a {{s:\"best match:\"}} line with the review number, score and text, and a final {{s:\"what you built:\"}} line about your matcher.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+clean_words\s*\()(?=[\s\S]*re\.findall\s*\()(?=[\s\S]*not\s+in\s+stopwords)(?=[\s\S]*def\s+vector_for\s*\()(?=[\s\S]*def\s+cosine\s*\()(?=[\s\S]*scores)(?=[\s\S]*enumerate\s*\()(?=[\s\S]*key=lambda)(?=[\s\S]*reverse=True)(?=[\s\S]*print\s*\()/,
      "message": "Define clean_words with re.findall and the stopword filter, vector_for and cosine, then sort with enumerate, key=lambda and reverse=True."
    },
    "open": true
  }
];
