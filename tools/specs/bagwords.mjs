// Logic-check specs for the bagwords unit (build 204, B-050 fixed-data wave).
export const SPECS = [
  {
    key: "bagwords:1",
    cases: [
      { set: { vocab: "All Caps HERE." }, label: "vocab = All Caps HERE." },
      { set: { vocab: "no change" }, label: "vocab already lowercase" }
    ],
    good: [
      `vocab = "Sun Rise. SUN set!"
lower = vocab.lower()
print("lower:", lower)
print("changed:", vocab != lower)`
    ],
    bad: [
      {
        name: "prints the shown lines without lowercasing",
        code: `vocab = "Sun Rise. SUN set!"
lower = vocab.lower()
print("lower: sun rise. sun set!")
print("changed: true")`
      }
    ]
  },
  {
    key: "bagwords:2",
    cases: [
      { set: { glossary: "red blue red" }, label: "glossary = red blue red" },
      { set: { glossary: "solo" }, label: "glossary = one word" }
    ],
    good: [
      `glossary = "sun sun moon"
words = []
word = ""
for ch in glossary:
    if ch == " ":
        if word:
            words.append(word)
            word = ""
    else:
        word += ch
if word:
    words.append(word)
print("words:", words)
print("count:", len(words))`,
      `glossary = "sun sun moon"
words = []
part = ""
for ch in glossary:
    if ch != " ":
        part += ch
    elif part:
        words.append(part)
        part = ""
if part:
    words.append(part)
print("words:", words)
print("count:", len(words))`
    ],
    bad: [
      {
        name: "hardcodes the split result",
        code: `glossary = "sun sun moon"
words = []
for ch in glossary:
    if ch == " ":
        words.append("x")
words = ["sun", "sun", "moon"]
print("words:", words)
print("count: 3")`
      }
    ]
  },
  {
    key: "bagwords:3",
    cases: [
      { set: { lexicon: " alpha beta " }, label: "lexicon = alpha beta" },
      { set: { lexicon: "one two three four" }, label: "lexicon = four words" }
    ],
    good: [
      `lexicon = " ten twenty thirty "
words = lexicon.split()
print("words:", words)
print("count:", len(words))`
    ],
    bad: [
      {
        name: "hardcodes the words and count",
        code: `lexicon = " ten twenty thirty "
words = lexicon.split()
print("words: ['ten', 'twenty', 'thirty']")
print("count: 3")`
      }
    ]
  },
  {
    key: "bagwords:4",
    cases: [
      { set: { wordbook: "Two cats, 3 dogs!" }, label: "wordbook = Two cats, 3 dogs!" },
      { set: { wordbook: "A1 b2!" }, label: "wordbook = A1 b2!" }
    ],
    good: [
      `wordbook = "3 bees, 2 ants!"
clean = ""
for ch in wordbook.lower():
    if ch.isalpha() or ch.isdigit() or ch == " ":
        clean += ch
words = clean.split()
print("clean:", clean)
print("words:", words)`
    ],
    bad: [
      {
        name: "cleans then prints the shown lines",
        code: `wordbook = "3 bees, 2 ants!"
clean = ""
for ch in wordbook.lower():
    if ch.isalpha() or ch.isdigit() or ch == " ":
        clean += ch
words = clean.split()
print("clean: 3 bees 2 ants")
print("words: ['3', 'bees', '2', 'ants']")`
      }
    ]
  },
  {
    key: "bagwords:5",
    cases: [
      { set: { phrasebook: ["sun", "moon", "sun"] }, label: "phrasebook = sun moon sun" },
      { set: { phrasebook: ["sun", "sun", "sun", "star", "moon"] }, label: "sun appears three times" }
    ],
    good: [
      `phrasebook = ["sun", "moon", "sun", "star", "sun"]
thesaurus = {}
for word in phrasebook:
    thesaurus[word] = thesaurus.get(word, 0) + 1
print("counts:", thesaurus)
print("sun:", thesaurus["sun"])`
    ],
    bad: [
      {
        name: "hardcodes the counts",
        code: `phrasebook = ["sun", "moon", "sun", "star", "sun"]
thesaurus = {}
for word in phrasebook:
    thesaurus[word] = thesaurus.get(word, 0) + 1
print("counts: {'sun': 3, 'moon': 1, 'star': 1}")
print("sun: 3")`
      }
    ]
  },
  {
    key: "bagwords:7",
    cases: [
      { set: { journal: ["sun", "sun", "moon"] }, label: "journal = sun sun moon" },
      { set: { journal: ["moon"] }, label: "journal = moon" }
    ],
    good: [
      `from collections import Counter
journal = ["moon", "star", "moon", "sun", "moon"]
column = Counter(journal)
print("counts:", column)
print("moon:", column["moon"])
print("missing:", column["comet"])`
    ],
    bad: [
      {
        name: "prints the shown Counter lines",
        code: `from collections import Counter
journal = ["moon", "star", "moon", "sun", "moon"]
column = Counter(journal)
print("counts: counter({'moon': 3, 'star': 1, 'sun': 1})")
print("moon: 3")
print("missing: 0")`
      }
    ]
  },
  {
    key: "bagwords:9",
    cases: [
      { set: { article: "the red the blue red red" }, label: "article with red and blue" },
      { set: { article: "a cat a dog" }, label: "article with a as stopword" }
    ],
    good: [
      `from collections import Counter
article = "the navy the green the coral the navy"
essay = {"the", "a"}
kept = []
for word in article.split():
    if word not in essay:
        kept.append(word)
print("kept:", kept)
print("top:", Counter(kept).most_common(2))`
    ],
    bad: [
      {
        name: "prints the shown kept words and top two",
        code: `from collections import Counter
article = "the navy the green the coral the navy"
essay = {"the", "a"}
kept = []
for word in article.split():
    if word not in essay:
        kept.append(word)
top = Counter(kept).most_common(2)
print("kept: ['navy', 'green', 'coral', 'navy']")
print("top: [('navy', 2), ('green', 1)]")`
      }
    ]
  },
  {
    key: "bagwords:11",
    cases: [
      { set: { tale: ["a", "b", "a", "c", "c", "c", "c"] }, label: "tale with four repeats" },
      { set: { tale: ["sun"] }, label: "tale with one word" }
    ],
    good: [
      `tale = ["ochre", "green", "ochre", "slate", "green", "ochre"]
vocab = sorted(set(tale))
print("word count:", len(tale))
print("vocab size:", len(vocab))
print("extra repeats:", len(tale) - len(vocab))`
    ],
    bad: [
      {
        name: "prints the shown counts",
        code: `tale = ["ochre", "green", "ochre", "slate", "green", "ochre"]
vocab = sorted(set(tale))
counts = (len(tale), len(vocab))
print("word count: 6")
print("vocab size: 3")
print("extra repeats: 3")`
      }
    ]
  }
];

SPECS.push(
  {
    key: "bagwords:13",
    cases: [
      { set: { vocab: ["ant", "bee", "cow", "dog"] }, label: "vocab with dog" },
      { set: { vocab: ["cow", "bee", "ant"] }, label: "cow first" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
print("dict:", word_to_index)
print("cow index:", word_to_index["cow"])`
    ],
    bad: [
      {
        name: "prints the shown dict and index",
        code: `vocab = ["ant", "bee", "cow"]
word_to_index = {}
for i, word in enumerate(vocab):
    word_to_index[word] = i
print("dict: {'ant': 0, 'bee': 1, 'cow': 2}")
print("cow index: 2")`
      }
    ]
  },
  {
    key: "bagwords:14",
    cases: [
      { set: { vocab: ["dog", "fox", "cat"] }, label: "vocab = dog fox cat" },
      { set: { vocab: ["ant", "cow"] }, label: "vocab = ant cow" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
index_to_word = {i: word for i, word in enumerate(vocab)}
print("dict:", index_to_word)
print("index 1:", index_to_word[1])`
    ],
    bad: [
      {
        name: "prints the shown dict and word",
        code: `vocab = ["ant", "bee", "cow"]
index_to_word = {}
for i, word in enumerate(vocab):
    index_to_word[i] = word
print("dict: {0: 'ant', 1: 'bee', 2: 'cow'}")
print("index 1: bee")`
      }
    ]
  },
  {
    key: "bagwords:15",
    cases: [
      { set: { caption: ["cow", "cow", "ant"] }, label: "caption = cow cow ant" },
      { set: { caption: ["bee", "bee", "bee", "bee"] }, label: "caption = four bees" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
caption = ["bee", "cow", "bee"]
word_to_index = {word: i for i, word in enumerate(vocab)}
vector = [0] * len(vocab)
for word in caption:
    vector[word_to_index[word]] += 1
print("vector:", vector)`
    ],
    bad: [
      {
        name: "prints the shown vector",
        code: `vocab = ["ant", "bee", "cow"]
caption = ["bee", "cow", "bee"]
word_to_index = {word: i for i, word in enumerate(vocab)}
vector = [0] * len(vocab)
for word in caption:
    vector[word_to_index[word]] += 1
print("vector: [0, 2, 1]")`
      }
    ]
  },
  {
    key: "bagwords:16",
    cases: [
      { set: { headline: ["ant", "cow", "cow"], blurb: ["bee", "bee", "ant"] }, label: "swapped word lists" },
      { set: { headline: ["cow", "cow", "cow"], blurb: ["ant", "ant", "ant"] }, label: "all cow and all ant" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
headline = vector_for(["bee", "bee"])
blurb = vector_for(["ant", "cow", "cow"])
print("first:", headline)
print("second:", blurb)
print("same length:", len(headline) == len(blurb), len(headline))`
    ],
    bad: [
      {
        name: "prints the shown vectors",
        code: `vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
headline = vector_for(["bee", "bee"])
blurb = vector_for(["ant", "cow", "cow"])
print("first: [0, 2, 0]")
print("second: [1, 0, 2]")
print("same length:", len(headline) == len(blurb), len(headline))`
      }
    ]
  },
  {
    key: "bagwords:17",
    cases: [
      { set: { a: [1, 2, 3], snippet: [4, 5, 6] }, label: "a = 1 2 3 and snippet = 4 5 6" },
      { set: { a: [2, 0, 1], snippet: [0, 5, 9] }, label: "one matching slot" }
    ],
    good: [
      `a = [2, 1, 0]
snippet = [3, 0, 4]
excerpt = 0
for i in range(len(a)):
    excerpt += a[i] * snippet[i]
print("dot:", excerpt)`
    ],
    bad: [
      {
        name: "prints the shown dot product",
        code: `a = [2, 1, 0]
snippet = [3, 0, 4]
excerpt = 0
for i in range(len(a)):
    excerpt += a[i] * snippet[i]
print("dot: 6")`
      }
    ]
  },
  {
    key: "bagwords:19",
    cases: [
      { set: { a: [1, 1, 1], stanza: [2, 3, 4] }, label: "a = 1 1 1 and stanza = 2 3 4" },
      { set: { a: [2, 0, 1], stanza: [0, 5, 9] }, label: "one matching slot" }
    ],
    good: [
      `a = [2, 1, 3]
stanza = [4, 0, 2]
dot = sum(x * y for x, y in zip(a, stanza))
print("dot:", dot)`
    ],
    bad: [
      {
        name: "prints the shown dot product",
        code: `a = [2, 1, 3]
stanza = [4, 0, 2]
dot = sum(x * y for x, y in zip(a, stanza))
print("dot: 14")`
      }
    ]
  },
  {
    key: "bagwords:20",
    cases: [
      { set: { chorus: [3, 4] }, label: "chorus = 3 4" },
      { set: { chorus: [1, 2, 2] }, label: "chorus = 1 2 2" }
    ],
    good: [
      `import math
chorus = [9, 12]
length = math.sqrt(sum(x * x for x in chorus))
print("length:", length)`
    ],
    bad: [
      {
        name: "prints the shown length",
        code: `import math
chorus = [9, 12]
length = math.sqrt(sum(x * x for x in chorus))
print("length: 15.0")`
      }
    ]
  },
  {
    key: "bagwords:21",
    cases: [
      { set: { a: [1, 0], postcard: [1, 1] }, label: "a = 1 0 and postcard = 1 1" },
      { set: { a: [1, 2, 3], postcard: [3, 2, 1] }, label: "symmetric vectors" }
    ],
    good: [
      `import math
a = [2, 1, 2]
postcard = [1, 0, 3]
dot = sum(x * y for x, y in zip(a, postcard))
len_a = math.sqrt(sum(x * x for x in a))
len_b = math.sqrt(sum(x * x for x in postcard))
cosine = dot / (len_a * len_b)
print("cosine:", round(cosine, 2))`
    ],
    bad: [
      {
        name: "prints the shown cosine",
        code: `import math
a = [2, 1, 2]
postcard = [1, 0, 3]
dot = sum(x * y for x, y in zip(a, postcard))
len_a = math.sqrt(sum(x * x for x in a))
len_b = math.sqrt(sum(x * x for x in postcard))
cosine = dot / (len_a * len_b)
rounded = round(cosine, 2)
print("cosine: 0.84")`
      }
    ]
  }
);

SPECS.push(
  {
    key: "bagwords:22",
    cases: [
      { call: "print(cosine([1, 0], [1, 1]))", label: "cosine of [1, 0] and [1, 1]" },
      { call: "print(cosine([0, 0], [1, 2]))", label: "zero vector guard" },
      { call: "print(cosine([1, 2, 3], [3, 2, 1]))", label: "cosine of [1, 2, 3] and [3, 2, 1]" }
    ],
    good: [
      `import math
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
print("zero:", cosine([0, 0, 0], [3, 1, 2]))
print("normal:", cosine([2, 1, 2], [1, 0, 3]))`
    ],
    bad: [
      {
        name: "returns 1.0 for every non-zero pair and prints the shown lines",
        code: `import math
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    return 1.0
print("zero: 0.0")
print("normal: 0.84")`
      }
    ]
  },
  {
    key: "bagwords:23",
    cases: [
      { set: { query: ["cow"], docs: [["ant"], ["bee", "cow"], ["cow", "cow", "cow"]] }, label: "query = cow with three new docs" },
      { set: { query: ["bee"], docs: [["bee"], ["ant"], ["cow"]] }, label: "query = bee against one-word docs" }
    ],
    good: [
      `import math
vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
docs = [["ant", "bee"], ["ant"], ["cow", "cow"]]
query = ["ant"]
query_vector = vector_for(query)
scores = []
for doc in docs:
    scores.append(cosine(query_vector, vector_for(doc)))
print("scores:", scores)`
    ],
    bad: [
      {
        name: "prints the shown scores",
        code: `import math
vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
docs = [["ant", "bee"], ["ant"], ["cow", "cow"]]
query = ["ant"]
query_vector = vector_for(query)
scores = []
for doc in docs:
    scores.append(cosine(query_vector, vector_for(doc)))
print("scores: [0.71, 1.0, 0.0]")`
      }
    ]
  },
  {
    key: "bagwords:25",
    cases: [
      { set: { memo: ["bee"] }, label: "memo = bee" },
      { set: { memo: ["ant", "ant"] }, label: "memo = ant ant" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
memo = ["bee", "cow", "bee", "ant"]
word_to_index = {word: i for i, word in enumerate(vocab)}
binary = [0] * len(vocab)
for word in memo:
    binary[word_to_index[word]] = 1
print("binary:", binary)`
    ],
    bad: [
      {
        name: "prints the shown binary vector",
        code: `vocab = ["ant", "bee", "cow"]
memo = ["bee", "cow", "bee", "ant"]
word_to_index = {word: i for i, word in enumerate(vocab)}
binary = [0] * len(vocab)
for word in memo:
    binary[word_to_index[word]] = 1
print("binary: [1, 1, 1]")`
      }
    ]
  },
  {
    key: "bagwords:26",
    cases: [
      { set: { notice: ["ant", "ant", "bee"] }, label: "notice = ant ant bee" },
      { set: { notice: ["cow", "bee"] }, label: "notice = cow bee (same as binary)" }
    ],
    good: [
      `vocab = ["ant", "bee", "cow"]
notice = ["cow", "bee", "cow", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
my_vocab = [0] * len(vocab)
binary = [0] * len(vocab)
for word in notice:
    i = word_to_index[word]
    my_vocab[i] += 1
    binary[i] = 1
print("counts:", my_vocab)
print("binary:", binary)
print("same:", my_vocab == binary)`
    ],
    bad: [
      {
        name: "prints the shown counts and binary",
        code: `vocab = ["ant", "bee", "cow"]
notice = ["cow", "bee", "cow", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
my_vocab = [0] * len(vocab)
binary = [0] * len(vocab)
for word in notice:
    i = word_to_index[word]
    my_vocab[i] += 1
    binary[i] = 1
print("counts: [0, 1, 3]")
print("binary: [0, 1, 1]")
print("same: false")`
      }
    ]
  },
  {
    key: "bagwords:27",
    cases: [
      { set: { counts_a: [1, 0, 0], counts_b: [0, 0, 1] }, label: "orthogonal count vectors" },
      { set: { binary_a: [1, 1, 0], binary_b: [1, 0, 0] }, label: "binary vectors sharing one slot" }
    ],
    good: [
      `import math
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
counts_a = [3, 0, 1]
counts_b = [0, 1, 2]
binary_a = [1, 0, 1]
binary_b = [0, 1, 1]
print("count cosine:", cosine(counts_a, counts_b))
print("binary cosine:", cosine(binary_a, binary_b))`
    ],
    bad: [
      {
        name: "prints the shown cosines",
        code: `import math
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
counts_a = [3, 0, 1]
counts_b = [0, 1, 2]
binary_a = [1, 0, 1]
binary_b = [0, 1, 1]
print("count cosine: 0.28")
print("binary cosine: 0.5")`
      }
    ]
  }
);

// Shared project text for the review-project items (bagwords:34,35,37,38).
function projectBase(c2) {
  return `import math
reviews = [
    "The ochre damson was sweet and fresh.",
    "The ${c2} berry was sour and the ochre damson was better.",
    "Fresh ochre damson with sweet juice.",
    "${c2} berry juice was too sour.",
    "Sweet damson and fresh juice."
]
stop = {"the", "was", "and", "with", "too"}
def clean_words(text):
    clean = ""
    for ch in text.lower():
        if ch.isalpha() or ch.isdigit() or ch == " ":
            clean += ch
    return [word for word in clean.split() if word not in stop]
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)
vectors = [vector_for(words) for words in review_words]`;
}

function cosinePrep() {
  return `import math
vocab = ["ant", "bee", "cow"]
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
def cosine(a, b):
    len_a = math.sqrt(sum(x * x for x in a))
    len_b = math.sqrt(sum(x * x for x in b))
    if len_a == 0 or len_b == 0:
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (len_a * len_b), 2)`;
}

SPECS.push(
  {
    key: "bagwords:28",
    cases: [
      { set: { docs: ["cow cow", "ant", "bee"] }, label: "docs = cow cow, ant, bee" },
      { set: { docs: ["bee", "cow ant", "bee cow"] }, label: "two docs tie at 0.71" }
    ],
    good: [
      `${cosinePrep()}
docs = ["cow ant", "bee cow", "bee bee"]
q = vector_for(["cow"])
scored = [(doc, cosine(q, vector_for(doc.split()))) for doc in docs]
ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)
print("ranked:", ranked)`
    ],
    bad: [
      {
        name: "prints the shown ranking",
        code: `${cosinePrep()}
docs = ["cow ant", "bee cow", "bee bee"]
q = vector_for(["cow"])
scored = [(doc, cosine(q, vector_for(doc.split()))) for doc in docs]
ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)
print("ranked: [('cow ant', 0.71), ('bee cow', 0.71), ('bee bee', 0.0)]")`
      }
    ]
  },
  {
    key: "bagwords:29",
    cases: [
      { set: { docs: ["bee bee", "bee cow", "cow ant"] }, label: "docs reordered with two ties" },
      { set: { docs: ["bee bee", "cow ant", "bee cow"] }, label: "docs reordered with cow ant first" }
    ],
    good: [
      `${cosinePrep()}
docs = ["cow ant", "bee cow", "bee bee"]
q = vector_for(["cow"])
scored = [(doc, cosine(q, vector_for(doc.split()))) for doc in docs]
ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)
best_doc, best_score = ranked[0]
print("nearest:", best_doc, "score:", best_score)`
    ],
    bad: [
      {
        name: "takes the first document instead of the best score",
        code: `${cosinePrep()}
docs = ["cow ant", "bee cow", "bee bee"]
q = vector_for(["cow"])
scored = [(doc, cosine(q, vector_for(doc.split()))) for doc in docs]
ranked = sorted(scored, key=lambda pair: pair[1], reverse=True)
best_doc, best_score = scored[0]
print("nearest:", best_doc, "score:", best_score)`
      }
    ]
  },
  {
    key: "bagwords:34",
    cases: [
      {
        set: { vectors: [[1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0]] },
        label: "three hidden review vectors"
      }
    ],
    good: [
      `${projectBase("sapphire")}
query_vector = vector_for(clean_words("Sapphire berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
print("scores:", scores)`
    ],
    bad: [
      {
        name: "prints the shown scores",
        code: `${projectBase("sapphire")}
query_vector = vector_for(clean_words("Sapphire berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
print("scores: [0.0, 0.47, 0.26, 0.87, 0.29]")`
      }
    ]
  },
  {
    key: "bagwords:35",
    cases: [
      { set: { scores: [0.1, 0.9, 0.5, 0.9, 0.0] }, label: "scores with a tie at 0.9" },
      { set: { scores: [0.0, 0.0, 0.0, 0.0, 0.0] }, label: "all scores zero" }
    ],
    good: [
      `${projectBase("sky")}
query_vector = vector_for(clean_words("Sky berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)
best_index, best_score = ranked[0]
print("ranked:", ranked)
print("best:", best_index, best_score)`
    ],
    bad: [
      {
        name: "prints the shown ranking and best pair",
        code: `${projectBase("sky")}
query_vector = vector_for(clean_words("Sky berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)
best_index, best_score = ranked[0]
print("ranked: [(4, 0.87), (2, 0.47), (5, 0.29), (3, 0.26), (1, 0.0)]")
print("best: 4 0.87")`
      }
    ]
  },
  {
    key: "bagwords:37",
    cases: [
      { set: { ranked: [[2, 0.5], [1, 0.2]] }, label: "ranked puts review 2 first" },
      { set: { ranked: [[5, 0.91], [4, 0.87], [1, 0.0]] }, label: "ranked puts review 5 first" }
    ],
    good: [
      `${projectBase("indigo")}
query_vector = vector_for(clean_words("Indigo berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)
best_index, best_score = ranked[0]
line = f"best match: review {best_index} with score {best_score}: {reviews[best_index - 1]}"
print(line)`
    ],
    bad: [
      {
        name: "prints the shown best-match line",
        code: `${projectBase("indigo")}
query_vector = vector_for(clean_words("Indigo berry juice."))
scores = [cosine(query_vector, vector) for vector in vectors]
ranked = sorted(enumerate(scores, start=1), key=lambda pair: pair[1], reverse=True)
best_index, best_score = ranked[0]
line = f"best match: review {best_index} with score {best_score}: {reviews[best_index - 1]}"
print("best match: review 4 with score 0.87: indigo berry juice was too sour.")`
      }
    ]
  },
  {
    key: "bagwords:38",
    cases: [
      { set: { unknown_vector: [1, 0, 0, 0, 0, 0, 0, 0, 0] }, label: "unknown_vector points at the first slot" },
      { set: { unknown_vector: [0, 1, 0, 0, 0, 0, 0, 0, 0] }, label: "unknown_vector points at the second slot" }
    ],
    good: [
      `${projectBase("slate")}
unknown_words = clean_words("kiwi mango")
unknown_vector = vector_for(unknown_words)
unknown_scores = [cosine(unknown_vector, vector) for vector in vectors]
print("query words:", unknown_words)
print("vector:", unknown_vector)
print("scores:", unknown_scores)
print("all zero:", all(score == 0.0 for score in unknown_scores))`
    ],
    bad: [
      {
        name: "prints the shown zero scores",
        code: `${projectBase("slate")}
unknown_words = clean_words("kiwi mango")
unknown_vector = vector_for(unknown_words)
unknown_scores = [cosine(unknown_vector, vector) for vector in vectors]
print("query words: ['kiwi', 'mango']")
print("vector: [0, 0, 0, 0, 0, 0, 0, 0, 0]")
print("scores: [0.0, 0.0, 0.0, 0.0, 0.0]")
print("all zero: true")`
      }
    ]
  }
);


// Fixed-bank specs (build 204): bagwords 31, 32, 33.
function bwReviews(c2) {
  return `reviews = [
    "The ochre damson was sweet and fresh.",
    "The ${c2} berry was sour and the ochre damson was better.",
    "Fresh ochre damson with sweet juice.",
    "${c2} berry juice was too sour.",
    "Sweet damson and fresh juice."
]
stop = {"the", "was", "and", "with", "too"}
def clean_words(text):
    clean = ""
    for ch in text.lower():
        if ch.isalpha() or ch.isdigit() or ch == " ":
            clean += ch
    return [word for word in clean.split() if word not in stop]`;
}

function bw33Base() {
  return `reviews = [
    "The copper loquat was sweet and fresh.",
    "The cerulean berry was sour and the copper loquat was better.",
    "Fresh copper loquat with sweet juice.",
    "Cerulean berry juice was too sour.",
    "Sweet loquat and fresh juice."
]
stop = {"the", "was", "and", "with", "too"}
def clean_words(text):
    clean = ""
    for ch in text.lower():
        if ch.isalpha() or ch.isdigit() or ch == " ":
            clean += ch
    return [word for word in clean.split() if word not in stop]
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector`;
}

SPECS.push(
  {
    key: "bagwords:31",
    cases: [
      { set: { reviews: ["Fresh pear and sweet plum.", "The plum was sour."] }, label: "two other reviews" },
      { set: { reviews: ["The red apple was crisp.", "Sweet apple juice."] }, label: "two apple reviews" }
    ],
    good: [
      `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
print("reviews:", len(reviews))
print("vocab:", vocab)
print("vocab size:", len(vocab))
print("review 1 words:", review_words[0])`,
      `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(sum(review_words, [])))
print("reviews:", len(reviews))
print("vocab:", vocab)
print("vocab size:", len(vocab))
print("review 1 words:", review_words[0])`
    ],
    bad: [
      {
        name: "prints the shown review facts for any reviews",
        code: `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
print("reviews: 5")
print("vocab: ['berry', 'better', 'damson', 'fresh', 'juice', 'ochre', 'slate', 'sour', 'sweet']")
print("vocab size: 9")
print("review 1 words: ['ochre', 'damson', 'sweet', 'fresh']")`
      }
    ]
  },
  {
    key: "bagwords:32",
    cases: [
      { set: { reviews: ["Fresh pear and sweet plum.", "The plum was sour."] }, label: "two other reviews" },
      { set: { reviews: ["The red apple was crisp.", "Sweet apple juice."] }, label: "two apple reviews" }
    ],
    good: [
      `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
vectors = [vector_for(words) for words in review_words]
for number, vector in enumerate(vectors, start=1):
    print(f"review {number}:", vector)
print("vectors:", len(vectors), "lengths:", [len(vector) for vector in vectors])`,
      `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] = vector[word_to_index[word]] + 1
    return vector
vectors = []
for words in review_words:
    vectors.append(vector_for(words))
for i in range(len(vectors)):
    print("review " + str(i + 1) + ":", vectors[i])
print("vectors:", len(vectors), "lengths:", [len(v) for v in vectors])`
    ],
    bad: [
      {
        name: "prints the shown vectors for any reviews",
        code: `${bwReviews("slate")}
review_words = [clean_words(review) for review in reviews]
vocab = sorted(set(word for words in review_words for word in words))
word_to_index = {word: i for i, word in enumerate(vocab)}
def vector_for(words):
    vector = [0] * len(vocab)
    for word in words:
        if word in word_to_index:
            vector[word_to_index[word]] += 1
    return vector
vectors = [vector_for(words) for words in review_words]
print("review 1: [0, 0, 1, 1, 0, 1, 0, 0, 1]")
print("review 2: [1, 1, 1, 0, 0, 1, 1, 1, 0]")
print("review 3: [0, 0, 1, 1, 1, 1, 0, 0, 1]")
print("review 4: [1, 0, 0, 0, 1, 0, 1, 1, 0]")
print("review 5: [0, 0, 1, 1, 1, 0, 0, 0, 1]")
print("vectors: 5 lengths: [9, 9, 9, 9, 9]")`
      }
    ]
  },
  {
    key: "bagwords:33",
    cases: [
      { set: { reviews: ["Fresh pear and sweet plum.", "The plum was sour."] }, label: "two other reviews" },
      { set: { query: "Sweet plum juice." }, label: "another query" }
    ],
    good: [
      `${bw33Base()}
query = "Cerulean berry juice."
query_words = clean_words(query)
query_vector = vector_for(query_words)
print("query words:", query_words)
print("query vector:", query_vector)`,
      `${bw33Base()}
query = "Cerulean berry juice."
query_words = clean_words(query)
query_vector = vector_for(query_words)
print(f"query words: {query_words}")
print(f"query vector: {query_vector}")`
    ],
    bad: [
      {
        name: "prints the shown query words and vector for any input",
        code: `${bw33Base()}
query = "Cerulean berry juice."
query_words = clean_words(query)
query_vector = vector_for(query_words)
print("query words: ['cerulean', 'berry', 'juice']")
print("query vector: [1, 0, 1, 0, 0, 1, 0, 0, 0]")`
      }
    ]
  }
);
