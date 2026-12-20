// Build 205 (B-061): cheat-proof specs for words strict lessons.
const hardcode = (good, expected) => {
  const prints = String(expected).split("\n").map((l) => `print(${JSON.stringify(l)})`).join("\n");
  const dead = good.split("\n").map((l) => "    " + l).join("\n");
  return `${prints}\nif False:\n${dead}`;
};

const W8_GOOD = String.raw`import pandas as pd
a = pd.Series([1, 2, 0], index=["x", "y", "z"])
reader = pd.Series([2, 0, 3], index=["x", "y", "z"])
print("a:", list(a), "b:", list(reader))
dot = (a * reader).sum()
shared = sum(1 for i in a.index if a[i] > 0 and reader[i] > 0)
print("dot:", dot)
print("shared words:", shared)`;

const W9_GOOD = String.raw`import pandas as pd
import math
a = pd.Series([1, 0, 1], index=["p", "q", "r"])
speller = pd.Series([0, 2, 2], index=["p", "q", "r"])
dot = int((a * speller).sum())
len_a = math.sqrt(int((a * a).sum()))
len_b = math.sqrt(int((speller * speller).sum()))
cosine = dot / (len_a * len_b)
print("dot:", dot, "lengths:", round(len_a, 3), round(len_b, 3))
print("cosine:", round(cosine, 3))
print("cosine ignores length: true")`;

const W34_GOOD = String.raw`import pandas as pd
import math
a = pd.Series([2, 0, 2], index=["claret", "cobalt", "green"])
essay = pd.Series([0, 1, 2], index=["claret", "cobalt", "green"])
dot = int((a * essay).sum())
len_a = math.sqrt(int((a * a).sum()))
len_b = math.sqrt(int((essay * essay).sum()))
score = dot / (len_a * len_b)
shared = [w for w in a.index if a[w] > 0 and essay[w] > 0][0]
print("a:", list(a), "b:", list(essay))
print("score:", round(score, 3))
print("shared word:", shared)`;

export const SPECS = [
  {
    key: "words:8",
    cases: [
      { set: { a: [5, 1, 2], reader: [1, 4, 2] }, label: "a = [5, 1, 2] and reader = [1, 4, 2]" },
      { set: { a: [3, 0, 0], reader: [0, 2, 1] }, label: "a = [3, 0, 0] and reader = [0, 2, 1]" }
    ],
    good: [W8_GOOD],
    bad: [{ name: "hardcodes the default dot and shared count", code: hardcode(W8_GOOD, "a: [1, 2, 0] b: [2, 0, 3]\ndot: 2\nshared words: 1") }]
  },
  {
    key: "words:9",
    cases: [
      { set: { a: [2, 1, 0], speller: [1, 0, 3] }, label: "a = [2, 1, 0] and speller = [1, 0, 3]" },
      { set: { a: [1, 2, 3], speller: [2, 0, 1] }, label: "a = [1, 2, 3] and speller = [2, 0, 1]" }
    ],
    good: [W9_GOOD],
    bad: [{ name: "hardcodes the default dot and cosine", code: hardcode(W9_GOOD, "dot: 2 lengths: 1.414 2.828\ncosine: 0.5\ncosine ignores length: true") }]
  },
  {
    key: "words:34",
    cases: [
      { set: { a: [3, 1, 0], essay: [0, 2, 4] }, label: "a = [3, 1, 0] and essay = [0, 2, 4]" },
      { set: { a: [0, 2, 2], essay: [4, 3, 0] }, label: "a = [0, 2, 2] and essay = [4, 3, 0]" }
    ],
    good: [W34_GOOD],
    bad: [{ name: "hardcodes the default score and shared word", code: hardcode(W34_GOOD, "a: [2, 0, 2] b: [0, 1, 2]\nscore: 0.632\nshared word: green") }]
  }
];
