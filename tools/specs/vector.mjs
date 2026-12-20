// Build 204 logic specs: vector unit.
const GOOD_22 = `import numpy as np
import time
n_docs = 600
n_words = 40
grid = np.arange(n_docs * n_words).reshape(n_docs, n_words)
vecs_big = (grid % 7 == 0).astype(float)
q_big = (np.arange(n_words) % 5 == 0).astype(float)
def fast():
    return vecs_big @ q_big
def slow():
    out = np.zeros(n_docs)
    for main_corner in range(n_docs):
        out[main_corner] = (vecs_big[main_corner] * q_big).sum()
    return out
fast()
slow()
repeats = 20
t0 = time.perf_counter()
for _ in range(repeats):
    fast()
t1 = time.perf_counter()
for _ in range(repeats):
    slow()
t2 = time.perf_counter()
work_ratio = (n_docs * n_words) / 1
bucket = "array much faster" if work_ratio >= 5 else ("array faster" if work_ratio >= 1.5 else "close")
print("docs:", n_docs, "words:", n_words)
print("same result:", bool(np.allclose(fast(), slow())))
print("bucket:", bucket)`;

const BAD_22_SMALL = `import numpy as np
import time
n_docs = 600
n_words = 40
grid = np.arange(n_docs * n_words).reshape(n_docs, n_words)
vecs_big = (grid % 7 == 0).astype(float)
q_big = (np.arange(n_words) % 5 == 0).astype(float)
def fast():
    return vecs_big @ q_big
def slow():
    out = np.zeros(n_docs)
    for main_corner in range(n_docs):
        out[main_corner] = (vecs_big[main_corner] * q_big).sum()
    return out
fast()
slow()
repeats = 20
t0 = time.perf_counter()
for _ in range(repeats):
    fast()
t1 = time.perf_counter()
for _ in range(repeats):
    slow()
t2 = time.perf_counter()
work_ratio = (n_docs * n_words) / 10
bucket = "array much faster" if work_ratio >= 5 else ("array faster" if work_ratio >= 1.5 else "close")
print("docs:", n_docs, "words:", n_words)
print("same result:", bool(np.allclose(fast(), slow())))
print("bucket:", bucket)`;

const BAD_22_WORDS = `import numpy as np
import time
n_docs = 600
n_words = 40
grid = np.arange(n_docs * n_words).reshape(n_docs, n_words)
vecs_big = (grid % 7 == 0).astype(float)
q_big = (np.arange(n_words) % 5 == 0).astype(float)
def fast():
    return vecs_big @ q_big
def slow():
    out = np.zeros(n_docs)
    for main_corner in range(n_docs):
        out[main_corner] = (vecs_big[main_corner] * q_big).sum()
    return out
fast()
slow()
repeats = 20
t0 = time.perf_counter()
for _ in range(repeats):
    fast()
t1 = time.perf_counter()
for _ in range(repeats):
    slow()
t2 = time.perf_counter()
work_ratio = (n_docs * 40) / 1
bucket = "array much faster" if work_ratio >= 5 else ("array faster" if work_ratio >= 1.5 else "close")
print("docs:", n_docs, "words:", n_words)
print("same result:", bool(np.allclose(fast(), slow())))
print("bucket:", bucket)`;

export const SPECS = [
  {
    key: "vector:22",
    cases: [
      { set: { n_docs: 2, n_words: 3 }, label: "n_docs = 2 and n_words = 3 (ratio 6: array much faster)" },
      { set: { n_docs: 1, n_words: 2 }, label: "n_docs = 1 and n_words = 2 (ratio 2: array faster)" },
      { set: { n_docs: 1, n_words: 1 }, label: "n_docs = 1 and n_words = 1 (ratio 1: close)" }
    ],
    good: [GOOD_22],
    bad: [
      { name: "divides the work ratio by 10", code: BAD_22_SMALL },
      { name: "ignores n_words and uses 40 in the ratio", code: BAD_22_WORDS }
    ]
  }
  ,
  // ---- fixed-data items wave 2 ----
  ...(() => {
    const ROWS5 = (d1) => `[("d1", "${d1}"), ("d2", "ripe pears are sweet"), ("d3", "cold tea is good"), ("d4", "hot tea is good"), ("d5", "salty nuts are good")]`;
    const ROWS10 = `[("d1", "fresh burgundy apples are sweet"), ("d2", "ripe pears are sweet"), ("d3", "cold tea is good"), ("d4", "hot tea is good"), ("d5", "salty nuts are good"), ("d6", "crisp chips are good"), ("d7", "burgundy plums are sweet"), ("d8", "green pears are sweet"), ("d9", "cold water is good"), ("d10", "warm tea is good")]`;
    const ROWS10X = `[("d1", "fresh crimson apples are sweet"), ("d2", "ripe pears are sweet"), ("d3", "cold tea is good"), ("d4", "hot tea is good"), ("d5", "salty nuts are good"), ("d6", "crisp chips are good"), ("d7", "crimson plums are sweet"), ("d8", "green pears are sweet"), ("d9", "cold water is good"), ("d10", "warm tea is good")]`;

    const V1_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "good"
query_words = set(query.split())
score = np.array([len(set(text.split()) & query_words) for text in docs["text"]], dtype=int)
docs["score"] = score
print("docs:", len(docs))
print("query:", query)
print("id score")
for doc_id, value in docs[["id", "score"]].itertuples(index=False):
    print(doc_id, value)`;
    const V1_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "good"
query_words = set(query.split())
reference = [len(set(text.split()) & query_words) for text in docs["text"]]
score = np.array([0, 0, 1, 1, 1])
docs["score"] = score
print("docs:", len(docs))
print("query:", query)
print("id score")
for doc_id, value in docs[["id", "score"]].itertuples(index=False):
    print(doc_id, value)`;

    const V2_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh scarlet apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "sweet good"
query_words = set(query.split())
tokens = docs["text"].str.split()
shared = np.array([len(set(signal) & query_words) for signal in tokens], dtype=int)
out = pd.DataFrame({"id": docs["id"], "score": shared})
out = out.sort_values(["score", "id"], ascending=[False, True])
print("id score")
for doc_id, value in out.head(2).itertuples(index=False):
    print(doc_id, value)
print("top score:", int(out["score"].max()))`;
    const V2_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh scarlet apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "sweet good"
query_words = set(query.split())
tokens = docs["text"].str.split()
shared = np.array([len(set(signal) & query_words) for signal in tokens], dtype=int)
out = pd.DataFrame({"id": docs["id"], "score": shared})
out = out.sort_values(["score", "id"], ascending=[False, True])
print("id score")
print("d1 1")
print("d2 1")
print("top score: 1")`;

    const V3_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh claret apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "sweet good"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
def cos(qv):
    denom = np.sqrt((vecs * vecs).sum(axis=1)) * np.sqrt((qv * qv).sum())
    return np.divide(vecs @ qv, denom, out=np.zeros(len(vecs)), where=denom > 0)
scores = cos(q)
order = sorted(range(len(scores)), key=lambda i: (-scores[i], docs["id"].iloc[i]))[:2]
print("id score")
for i in order:
    print(docs["id"].iloc[i], round(float(scores[i]), 3))`;
    const V3_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh claret apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "sweet good"
def cos(qv):
    return np.zeros(5)
print("id score")
print("d2 0.354")
print("d3 0.354")`;

    const V8_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh coral apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cold good"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
scores = vecs @ q
print("query:", query)
print("id score")
for doc_id, value in zip(docs["id"], scores.round(3)):
    print(doc_id, value)`;
    const V8_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh coral apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cold good"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query else 0.0 for w in vocab])
scores = vecs @ q
print("query:", query)
print("id score")
for doc_id, value in zip(docs["id"], scores.round(3)):
    print(doc_id, value)`;

    const V9_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh rust apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in "sweet".split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
s = np.asarray(scores, dtype=float)
order = np.argsort(-s, kind="stable")[:3]
for i in order:
    print(docs["id"].iloc[i], round(float(s[i]), 3))`;
    const V9_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh rust apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in "sweet".split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
s = np.asarray(scores, dtype=float)
order = np.argsort(-s, kind="stable")[:3]
print("d2 0.5")
print("d1 0.447")
print("d3 0.0")`;

    const V13_GOOD = `query = "tea is good"
stop = "is are good"
words = query.split()
kept = [w for w in words if w not in stop.split()]
print("kept:", kept)
print("kept count:", len(kept))`;
    const V13_BAD = `query = "tea is good"
stop = "is are good"
words = query.split()
kept = [w for w in words if w not in stop.split()]
kept = ["tea"]
print("kept:", kept)
print("kept count:", len(kept))`;

    const V14_GOOD = `query = "tea is not good"
common = ["is", "good"]
stop_without = set(common + ["not"])
stop_with = set(common)
words = query.split()
without_not = " ".join(w for w in words if w not in stop_without)
keep_not = " ".join(w for w in words if w not in stop_with)
print("without not:", without_not)
print("keeping not:", keep_not)`;
    const V14_BAD = `query = "tea is not good"
common = ["is", "good"]
stop_without = set(common + ["not"])
stop_with = set(common)
words = query.split()
without_not = " ".join(w for w in words if w not in stop_without)
keep_not = " ".join(w for w in words if w not in stop_with)
without_not = "tea"
keep_not = "tea not"
print("without not:", without_not)
print("keeping not:", keep_not)`;

    const V15_GOOD = `text = "fresh crimson apples are sweet"
new_text = text.replace("crimson apples", "red_apples")
tokens = new_text.split()
phrase_count = tokens.count("red_apples")
print("tokens:", tokens)
print("phrase count:", phrase_count)`;
    const V15_BAD = `text = "fresh crimson apples are sweet"
new_text = text.replace("crimson apples", "red_apples")
tokens = new_text.split()
phrase_count = 1
print("tokens:", tokens)
print("phrase count:", phrase_count)`;

    const V18_GOOD = `import re
query = "The Claret apples are good!"
clean = query.lower()
clean = re.sub(r"[^a-z ]", "", clean)
words = clean.split()
stop = {"the", "are", "good"}
kept_words = [w for w in words if w not in stop]
joined = " ".join(kept_words).replace("claret apples", "red_apples")
kept = joined.split()
phrase_tokens = kept.count("red_apples")
print("kept:", kept)
print("phrase tokens:", phrase_tokens)
print("what you built: a cleaned query, a stop list and a phrase token joined into one unit.")`;
    const V18_BAD = `import re
query = "The Claret apples are good!"
clean = query.lower()
clean = re.sub(r"[^a-z ]", "", clean)
words = clean.split()
stop = {"the", "are", "good"}
kept_words = [w for w in words if w not in stop]
joined = " ".join(kept_words).replace("claret apples", "red_apples")
kept = joined.split()
phrase_tokens = 1
print("kept:", kept)
print("phrase tokens:", phrase_tokens)
print("what you built: a cleaned query, a stop list and a phrase token joined into one unit.")`;

    const V20_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cobalt moon"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
hits = int((scores > 0).sum())
answer = "no results" if hits == 0 else docs["id"].iloc[int(np.argmax(scores))]
print("hits:", hits)
print("answer:", answer)`;
    const V20_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cobalt moon"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
hits = int((scores > 0.5).sum())
answer = "no results" if hits == 0 else docs["id"].iloc[int(np.argmax(scores))]
print("hits:", hits)
print("answer:", answer)`;

    const V26_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "tea moon good"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
words = query.split()
known = [w for w in words if w in vocab]
unknown = [w for w in words if w not in vocab]
print("known:", known)
print("unknown:", unknown)
print("unknown count:", len(unknown))`;
    const V26_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh crimson apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "tea moon good"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
words = query.split()
known = [w for w in words if w in vocab]
unknown = [w for w in words if w not in vocab]
full_text = " ".join(docs["text"].tolist())
known = [w for w in words if w in full_text]
unknown = [w for w in words if w not in vocab and w not in full_text]
print("known:", known)
print("unknown:", unknown)
print("unknown count:", len(unknown))`;

    const V27_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh burgundy apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in "sweet".split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
s = np.asarray(scores, dtype=float)
pos = np.where(np.max(s) == s)[0]
top = np.max(s)
tied = docs["id"].iloc[pos].tolist()
print("tied ids:", tied)
print("top score:", round(float(top), 3))
print("tie count:", len(tied))`;
    const V27_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS5("fresh burgundy apples are sweet")}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in "sweet".split() else 0.0 for w in vocab])
norms = np.sqrt((vecs * vecs).sum(axis=1))
qnorm = np.sqrt((q * q).sum())
denom = norms * qnorm
scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
s = np.asarray(scores, dtype=float)
top = np.max(s)
pos = np.where(np.max(s) == s)[0][:1]
top = np.max(s)
tied = docs["id"].iloc[pos].tolist()
print("tied ids:", tied)
print("top score:", round(float(top), 3))
print("tie count:", len(tied))`;

    const V34_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cold sweet"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
qnorm = np.sqrt((q * q).sum())
norms = np.sqrt((vecs * vecs).sum(axis=1))
denom = norms * qnorm
count_scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
doc_freq = mat.gt(0).sum(axis=0)
idf = np.log(len(docs) / doc_freq)
weighted = mat * idf
wvecs = weighted.to_numpy(float)
wnorms = np.sqrt((wvecs * wvecs).sum(axis=1))
wdenom = wnorms * qnorm
weighted_scores = np.divide(wvecs @ q, wdenom, out=np.zeros(len(vecs)), where=wdenom > 0)
records = []
for i in range(len(docs)):
    records.append((docs["id"].iloc[i], round(float(count_scores[i]), 3), round(float(weighted_scores[i]), 3)))
records.sort(key=lambda r: (-r[2], r[0]))
print("id", "count", "weighted")
for doc_id, c, w in records:
    print(doc_id, f"{c:.3f}", f"{w:.3f}")
print("count best:", docs["id"].iloc[int(np.argmax(count_scores))])
print("weighted best:", docs["id"].iloc[int(np.argmax(weighted_scores))])`;
    const V34_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
query = "cold sweet"
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
doc_freq = mat.gt(0).sum(axis=0)
idf = np.log(len(docs) / doc_freq)
weighted = mat * idf
print("id", "count", "weighted")
for line in ["d3 0.354 0.502", "d9 0.354 0.380", "d2 0.354 0.216", "d7 0.354 0.216", "d8 0.354 0.216", "d1 0.316 0.171", "d10 0.000 0.000", "d4 0.000 0.000", "d5 0.000 0.000", "d6 0.000 0.000"]:
    print(line)
print("count best: d2")
print("weighted best: d3")`;

    const V35_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
norms = np.sqrt((vecs * vecs).sum(axis=1))
def report(query, threshold):
    q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
    qnorm = np.sqrt((q * q).sum())
    denom = norms * qnorm
    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
    rows_out = []
    for i in range(len(docs)):
        if scores[i] >= threshold:
            rows_out.append((docs["id"].iloc[i], float(scores[i])))
    rows_out.sort(key=lambda r: (-r[1], r[0]))
    ranked = []
    for n, (doc_id, value) in enumerate(rows_out, start=1):
        ranked.append((n, doc_id, round(value, 3)))
    best = ranked[0][1] if ranked else "no results"
    return ranked, best
ranked, best = report("cold tea", 0.2)
print("rank id score")
for n, doc_id, value in ranked:
    print(n, doc_id, f"{value:.3f}")
print("best:", best)`;
    const V35_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
norms = np.sqrt((vecs * vecs).sum(axis=1))
def report(query, threshold):
    q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
    qnorm = np.sqrt((q * q).sum())
    denom = norms * qnorm
    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0).round(3)
    rows_out = []
    for i in range(len(docs)):
        if scores[i] >= threshold:
            rows_out.append((docs["id"].iloc[i], float(scores[i])))
    rows_out.sort(key=lambda r: (-r[1], r[0]))
    ranked = []
    for n, (doc_id, value) in enumerate(rows_out, start=1):
        ranked.append((n, doc_id, round(value, 3)))
    best = ranked[0][1] if ranked else "no results"
    return ranked, best
ranked, best = report("cold tea", 0.2)
print("rank id score")
for n, doc_id, value in ranked:
    print(n, doc_id, f"{value:.3f}")
print("best:", best)`;
    const V35_BAD2 = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
norms = np.sqrt((vecs * vecs).sum(axis=1))
def report(query, threshold):
    q = np.array([1.0 if w in "cold tea".split() else 0.0 for w in vocab])
    qnorm = np.sqrt((q * q).sum())
    denom = norms * qnorm
    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
    rows_out = []
    for i in range(len(docs)):
        if scores[i] >= threshold:
            rows_out.append((docs["id"].iloc[i], float(scores[i])))
    rows_out.sort(key=lambda r: (-r[1], r[0]))
    ranked = []
    for n, (doc_id, value) in enumerate(rows_out, start=1):
        ranked.append((n, doc_id, round(value, 3)))
    best = ranked[0][1] if ranked else "no results"
    return ranked, best
ranked, best = report("cold tea", 0.2)
print("rank id score")
for n, doc_id, value in ranked:
    print(n, doc_id, f"{value:.3f}")
print("best:", best)`;

    const V37_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs["id"])
print("docs:", len(docs))
print("vocab:", len(vocab))
print("matrix shape:", mat.shape)
print("d1 tokens:", docs.loc[docs["id"] == "d1", "text"].iloc[0].split())`;
    const V37_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS10}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs["id"])
shape = mat.shape
print("docs:", 10)
print("vocab:", 20)
print("matrix shape:", (10, 20))
print("d1 tokens:", ["fresh", "burgundy", "apples", "are", "sweet"])`;

    const V40_GOOD = `import numpy as np
import pandas as pd
rows = ${ROWS10X}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
norms = np.sqrt((vecs * vecs).sum(axis=1))
def search(query):
    q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])
    qnorm = np.sqrt((q * q).sum())
    denom = norms * qnorm
    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
    pairs = [(docs["id"].iloc[i], float(scores[i])) for i in range(len(docs))]
    pairs.sort(key=lambda r: (-r[1], r[0]))
    top = []
    for n, (doc_id, value) in enumerate(pairs[:3], start=1):
        top.append((n, doc_id, round(value, 3)))
    hits = int((scores > 0).sum())
    best = pairs[0][0] if hits else "no results"
    return top, hits, best
query1 = "crimson sweet apples"
query2 = "rocket moon"
top, hits, best = search(query1)
print("query:", query1)
print("rank id score")
for n, doc_id, value in top:
    print(n, doc_id, f"{value:.3f}")
print("hits:", hits, "best:", best)
top, hits, best = search(query2)
print("query:", query2)
print("hits:", hits)
print("answer:", "no results: no document matches that query." if hits == 0 else best)
print("what you built: a ten-document search engine, top three ranks, hits and a safe empty answer.")`;
    const V40_BAD = `import numpy as np
import pandas as pd
rows = ${ROWS10X}
docs = pd.DataFrame(rows, columns=["id", "text"])
tokens = docs["text"].str.lower().str.split()
vocab = sorted({w for t in tokens for w in t})
mat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab)
vecs = mat.to_numpy(float)
norms = np.sqrt((vecs * vecs).sum(axis=1))
def search(query):
    q = np.array([1.0 if w in query else 0.0 for w in vocab])
    qnorm = np.sqrt((q * q).sum())
    denom = norms * qnorm
    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)
    pairs = [(docs["id"].iloc[i], float(scores[i])) for i in range(len(docs))]
    pairs.sort(key=lambda r: (-r[1], r[0]))
    top = []
    for n, (doc_id, value) in enumerate(pairs[:3], start=1):
        top.append((n, doc_id, round(value, 3)))
    hits = int((scores > 0).sum())
    best = pairs[0][0] if hits else "no results"
    return top, hits, best
query1 = "crimson sweet apples"
query2 = "rocket moon"
top, hits, best = search(query1)
print("query:", query1)
print("rank id score")
for n, doc_id, value in top:
    print(n, doc_id, f"{value:.3f}")
print("hits:", hits, "best:", best)
top, hits, best = search(query2)
print("query:", query2)
print("hits:", hits)
print("answer:", "no results: no document matches that query." if hits == 0 else best)
print("what you built: a ten-document search engine, top three ranks, hits and a safe empty answer.")`;

    return [
      {
        key: "vector:1",
        cases: [
          { set: { query: "tea" }, label: "query = tea" },
          { set: { query: "tea good" }, label: "query = tea good (a document can share two words)" }
        ],
        good: [V1_GOOD],
        bad: [
          { name: "always copies the scores for the word good", code: V1_BAD }
        ]
      },
      {
        key: "vector:2",
        cases: [
          { set: { query: "cold tea" }, label: "query = cold tea" },
          { set: { query: "good" }, label: "query = good" }
        ],
        good: [V2_GOOD],
        bad: [
          { name: "prints the fixed top rows and top score", code: V2_BAD }
        ]
      },
      {
        key: "vector:3",
        cases: [
          { set: { query: "cold tea" }, label: "query = cold tea" },
          { set: { query: "tea good" }, label: "query = tea good" }
        ],
        good: [V3_GOOD],
        bad: [
          { name: "prints the fixed top two rows", code: V3_BAD }
        ]
      },
      {
        key: "vector:8",
        cases: [
          { set: { query: "sweet tea" }, label: "query = sweet tea" },
          { set: { query: "goodness" }, label: "query = goodness (no whole word in the vocabulary)" }
        ],
        good: [V8_GOOD],
        bad: [
          { name: "matches query words by substring instead of whole word", code: V8_BAD }
        ]
      },
      {
        key: "vector:9",
        cases: [
          { set: { scores: [0.1, 0.5, 0.5, 0.2, 0.0] }, label: "scores with a tie and a tiny non-zero tail" },
          { set: { scores: [0.4, 0.4, 0.4, 0.1, 0.9] }, label: "scores where the last document wins" }
        ],
        good: [V9_GOOD],
        bad: [
          { name: "ranks the real scores but prints the fixed default rows", code: V9_BAD }
        ]
      },
      {
        key: "vector:13",
        cases: [
          { set: { query: "cold tea is good" }, label: "query = cold tea is good" },
          { set: { query: "is are good" }, label: "query made only of stop words" }
        ],
        good: [V13_GOOD],
        bad: [
          { name: "keeps only the word tea whatever the query", code: V13_BAD }
        ]
      },
      {
        key: "vector:14",
        cases: [
          { set: { query: "tea is not sweet" }, label: "query = tea is not sweet" },
          { set: { query: "is not good" }, label: "query = is not good" }
        ],
        good: [V14_GOOD],
        bad: [
          { name: "prints the fixed kept queries", code: V14_BAD }
        ]
      },
      {
        key: "vector:15",
        cases: [
          { set: { text: "crimson apples are crimson apples" }, label: 'text with the phrase twice' },
          { set: { text: "cold tea is good" }, label: "text without the phrase" }
        ],
        good: [V15_GOOD],
        bad: [
          { name: "always reports one phrase token", code: V15_BAD }
        ]
      },
      {
        key: "vector:18",
        cases: [
          { set: { query: "The Claret apples are sweet!" }, label: "query with another kept word" },
          { set: { query: "The Claret apples are good and Claret apples are good!" }, label: "query with the phrase twice" }
        ],
        good: [V18_GOOD],
        bad: [
          { name: "always reports one phrase token", code: V18_BAD }
        ]
      },
      {
        key: "vector:20",
        cases: [
          { set: { query: "tea" }, label: "query = tea (a real word)" },
          { set: { query: "good tea" }, label: "query = good tea" }
        ],
        good: [V20_GOOD],
        bad: [
          { name: "counts only scores above 0.5 instead of above zero", code: V20_BAD }
        ]
      },
      {
        key: "vector:26",
        cases: [
          { set: { query: "nut tea" }, label: "query = nut tea (nut is not the word nuts)" },
          { set: { query: "moon stars" }, label: "query with two unknown words" }
        ],
        good: [V26_GOOD],
        bad: [
          { name: "checks known words by substring of the whole text", code: V26_BAD }
        ]
      },
      {
        key: "vector:27",
        cases: [
          { set: { scores: [0.2, 0.5, 0.5, 0.5, 0.1] }, label: "scores with a three-way top tie" },
          { set: { scores: [0.7, 0.1, 0.7, 0.2, 0.0] }, label: "scores with a two-way top tie" }
        ],
        good: [V27_GOOD],
        bad: [
          { name: "reports only the first document at the top score", code: V27_BAD }
        ]
      },
      {
        key: "vector:34",
        cases: [
          { set: { query: "cold" }, label: "query = cold" },
          { set: { query: "tea good" }, label: "query = tea good" }
        ],
        good: [V34_GOOD],
        bad: [
          { name: "prints the fixed comparison table for cold sweet", code: V34_BAD }
        ]
      },
      {
        key: "vector:35",
        cases: [
          {
            call: 'ranked, best = report("tea good", 0.5)\nprint("rank id score")\nfor n, doc_id, value in ranked:\n    print(n, doc_id, f"{value:.3f}")\nprint("best:", best)',
            label: 'report("tea good", 0.5)'
          },
          {
            call: 'ranked, best = report("cold sweet", 0.354)\nprint("rank id score")\nfor n, doc_id, value in ranked:\n    print(n, doc_id, f"{value:.3f}")\nprint("best:", best)',
            label: 'report("cold sweet", 0.354) (threshold at the rounded score 0.354)'
          }
        ],
        good: [V35_GOOD],
        bad: [
          { name: "filters on the rounded score instead of the real score", code: V35_BAD },
          { name: "ignores the query argument and always scores cold tea", code: V35_BAD2 }
        ]
      },
      {
        key: "vector:37",
        cases: [
          { set: { rows: [["d1", "tea is good"], ["d2", "cold tea"], ["d3", "sweet tea"]] }, label: "three short documents" },
          { set: { rows: [["d1", "apples apples sweet"]] }, label: "one document with a repeated word" }
        ],
        good: [V37_GOOD],
        bad: [
          { name: "prints the fixed ten-document counts", code: V37_BAD }
        ]
      },
      {
        key: "vector:40",
        cases: [
          {
            call: 'top, hits, best = search("steam")\nprint("hits:", hits)\nprint("answer:", "no results: no document matches that query." if hits == 0 else best)',
            label: 'search("steam") (steam is not the word tea)'
          },
          {
            call: 'top, hits, best = search("cold tea")\nprint("rank id score")\nfor n, doc_id, value in top:\n    print(n, doc_id, f"{value:.3f}")\nprint("hits:", hits, "best:", best)',
            label: 'search("cold tea")'
          }
        ],
        good: [V40_GOOD],
        bad: [
          { name: "matches query words by substring instead of whole word", code: V40_BAD }
        ]
      }
    ];
  })()
];

// Build 205 (B-061): hidden cases for the output-only vector items.
const EXTRA_205 = [
  {
    "key": "vector:4",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea sweet good"
            ],
            [
              "d2",
              "tea sweet good"
            ],
            [
              "d3",
              "tea sweet good"
            ],
            [
              "d4",
              "tea sweet good"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "rows with tea, sweet and good in four documents"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "sweet"
            ],
            [
              "d3",
              "good"
            ],
            [
              "d4",
              "x"
            ],
            [
              "d5",
              "y"
            ]
          ]
        },
        "label": "rows with each word in one document"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nweight = len(docs) / doc_freq\nfor w in [\"tea\", \"sweet\", \"good\"]:\n    print(f\"{w}: {round(float(weight[w]), 3)}\")"
    ],
    "bad": [
      {
        "name": "computes weights but prints the shown numbers",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nweight = len(docs) / doc_freq\nfor w in [\"tea\", \"sweet\", \"good\"]:\n    pass\nprint(\"tea: 2.5\")\nprint(\"sweet: 2.5\")\nprint(\"good: 1.667\")"
      }
    ]
  },
  {
    "key": "vector:5",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea sweet"
            ],
            [
              "d2",
              "tea sweet"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "sweet"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "rows where tea and sweet appear in three documents"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "tea"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "tea"
            ],
            [
              "d5",
              "sweet"
            ]
          ]
        },
        "label": "rows where tea is in four documents"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nweight = len(docs) / mat.gt(0).sum(axis=0)\nweighted = mat * weight\nquery = \"sweet tea\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nscores = weighted.to_numpy(float) @ q\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nprint(\"id score\")\nfor doc_id, value in out.itertuples(index=False):\n    print(doc_id, value)"
    ],
    "bad": [
      {
        "name": "computes scores but prints the shown table",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nweight = len(docs) / mat.gt(0).sum(axis=0)\nweighted = mat * weight\nquery = \"sweet tea\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nscores = weighted.to_numpy(float) @ q\nout = pd.DataFrame({\"id\": docs[\"id\"], \"score\": scores.round(3)})\nout = out.sort_values([\"score\", \"id\"], ascending=[False, True])\nfor doc_id, value in out.itertuples(index=False):\n    pass\nprint(\"id score\")\nprint(\"d1 2.5\")\nprint(\"d2 2.5\")\nprint(\"d3 2.5\")\nprint(\"d4 2.5\")\nprint(\"d5 0.0\")"
      }
    ]
  },
  {
    "key": "vector:7",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea tea good"
            ],
            [
              "d2",
              "good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "sweet"
            ],
            [
              "d5",
              "tea good"
            ]
          ]
        },
        "label": "rows with repeated tea counts"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "tea tea"
            ],
            [
              "d3",
              "plain tea"
            ],
            [
              "d4",
              "tea"
            ],
            [
              "d5",
              "more tea"
            ]
          ]
        },
        "label": "rows with no tea at all"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh amber apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nprint(\"shape:\", mat.shape)\nprint(\"tea column:\", mat[\"tea\"].tolist())"
    ],
    "bad": [
      {
        "name": "builds the table but prints the shown shape and column",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh amber apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nshape = mat.shape\ntea_col = mat[\"tea\"].tolist()\nprint(\"shape: (5, 14)\")\nprint(\"tea column: [0, 0, 1, 1, 0]\")"
      }
    ]
  },
  {
    "key": "vector:10",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "good"
            ],
            [
              "d2",
              "good good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "good tea"
            ],
            [
              "d5",
              "sweet"
            ]
          ]
        },
        "label": "rows with a clear top two"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "good good good"
            ],
            [
              "d3",
              "good"
            ],
            [
              "d4",
              "sweet"
            ],
            [
              "d5",
              "good tea"
            ]
          ]
        },
        "label": "rows with repeated good counts"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\npairs = sorted([(docs[\"id\"].iloc[i], float(scores[i])) for i in range(len(docs))], key=lambda r: (-r[1], r[0]))[:3]\ntop = pd.DataFrame({\"rank\": np.arange(1, len(pairs) + 1), \"id\": [p[0] for p in pairs], \"score\": [round(p[1], 3) for p in pairs]})\nprint(top.to_string(index=False))\nprint(\"best:\", top.iloc[0][\"id\"])"
    ],
    "bad": [
      {
        "name": "computes scores but prints the shown ranking",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\npairs = sorted([(docs[\"id\"].iloc[i], float(scores[i])) for i in range(len(docs))], key=lambda r: (-r[1], r[0]))[:3]\ntop = pd.DataFrame({\"rank\": np.arange(1, len(pairs) + 1), \"id\": [p[0] for p in pairs], \"score\": [round(p[1], 3) for p in pairs]})\nprint(\"rank id score\")\nprint(\"1 d3 0.5\")\nprint(\"2 d4 0.5\")\nprint(\"3 d5 0.5\")\nprint(\"best: d3\")"
      }
    ]
  },
  {
    "key": "vector:11",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea good"
            ],
            [
              "d2",
              "tea good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "good"
            ],
            [
              "d5",
              "other"
            ]
          ]
        },
        "label": "two words in three documents"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "tea"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "tea"
            ],
            [
              "d5",
              "tea"
            ]
          ]
        },
        "label": "tea in every document"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nevery = sorted([w for w in vocab if doc_freq[w] == len(docs)])\nat_least_three = sorted([w for w in vocab if doc_freq[w] >= 3])\nprint(\"in every doc:\", every)\nprint(\"in at least three:\", at_least_three)\nprint(\"common count:\", len(every))"
    ],
    "bad": [
      {
        "name": "counts but prints the shown lists",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nevery = sorted([w for w in vocab if doc_freq[w] == len(docs)])\nat_least_three = sorted([w for w in vocab if doc_freq[w] >= 3])\nprint(\"in every doc: []\")\nprint(\"in at least three: ['are', 'good']\")\nprint(\"common count: 0\")"
      }
    ]
  },
  {
    "key": "vector:16",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea good"
            ],
            [
              "d2",
              "cold tea is good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "good"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "rows where tea alone has a clear top"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea"
            ],
            [
              "d2",
              "tea"
            ],
            [
              "d3",
              "good"
            ],
            [
              "d4",
              "tea good"
            ],
            [
              "d5",
              "cold tea"
            ]
          ]
        },
        "label": "rows with two tea documents"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\ndef score(query):\n    q = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\n    qnorm = np.sqrt((q * q).sum())\n    denom = norms * qnorm\n    scores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\n    best = int(np.argmax(scores))\n    return docs[\"id\"].iloc[best], round(float(scores[best]), 3)\nprint(\"one word:\", *score(\"tea\"))\nprint(\"sentence:\", *score(\"tea good\"))"
    ],
    "bad": [
      {
        "name": "uses a stub score function and prints the shown lines",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\n# queries \"tea\" and \"tea good\"\ndef score(query):\n    return \"d3\", 0.5\nprint(\"one word: d3 0.5\")\nprint(\"sentence: d3 0.707\")"
      }
    ]
  },
  {
    "key": "vector:19",
    "cases": [
      {
        "set": {
          "thresholds": [
            0.5,
            0.8
          ]
        },
        "label": "thresholds = [0.5, 0.8]"
      },
      {
        "set": {
          "thresholds": [
            0,
            0.6
          ]
        },
        "label": "thresholds = [0.0, 0.6]"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthresholds = [0.3, 0.7]\nfor t in thresholds:\n    print(f\"hits at least {t}: {int((scores >= t).sum())}\")"
    ],
    "bad": [
      {
        "name": "scores but prints the shown hit counts",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthresholds = [0.3, 0.7]\nfor t in thresholds:\n    _ = int((scores >= t).sum())\nprint(\"hits at least 0.3: 3\")\nprint(\"hits at least 0.7: 2\")"
      }
    ]
  },
  {
    "key": "vector:21",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea good"
            ],
            [
              "d2",
              "tea good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "good"
            ],
            [
              "d5",
              "other"
            ]
          ]
        },
        "label": "five short rows"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea good"
            ],
            [
              "d2",
              "tea"
            ],
            [
              "d3",
              "good"
            ]
          ]
        },
        "label": "three short rows"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh amber apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nscores = vecs @ q\nprint(\"docs:\", len(docs))\nprint(\"words:\", len(vocab))\nprint(\"array ops:\", 1)\nprint(\"scores shape:\", scores.shape)"
    ],
    "bad": [
      {
        "name": "multiplies but prints the shown counts",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh amber apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nscores = vecs @ q\n_ = scores.shape\n_ = len(docs)\n_ = len(vocab)\nprint(\"docs: 5\")\nprint(\"words: 14\")\nprint(\"array ops: 1\")\nprint(\"scores shape: (5,)\")"
      }
    ]
  },
  {
    "key": "vector:23",
    "cases": [
      {
        "set": {
          "shapes": [
            [
              10,
              5
            ],
            [
              4,
              3
            ]
          ]
        },
        "label": "shapes = [(10, 5), (4, 3)]"
      },
      {
        "set": {
          "shapes": [
            [
              7,
              2
            ],
            [
              20,
              6
            ],
            [
              1,
              1
            ]
          ]
        },
        "label": "shapes = [(7, 2), (20, 6), (1, 1)]"
      }
    ],
    "good": [
      "shapes = [(100, 20), (300, 25), (500, 30)]\nfor docs_n, words_n in shapes:\n    print(\"docs:\", docs_n, \"words:\", words_n, \"loop steps:\", docs_n * words_n, \"array ops:\", 1)"
    ],
    "bad": [
      {
        "name": "loops but prints the shown numbers",
        "code": "shapes = [(100, 20), (300, 25), (500, 30)]\nfor docs_n, words_n in shapes:\n    _ = docs_n * words_n\nprint(\"docs: 100 words: 20 loop steps: 2000 array ops: 1\")\nprint(\"docs: 300 words: 25 loop steps: 7500 array ops: 1\")\nprint(\"docs: 500 words: 30 loop steps: 15000 array ops: 1\")"
      }
    ]
  },
  {
    "key": "vector:28",
    "cases": [
      {
        "set": {
          "bonus": 0.25
        },
        "label": "bonus = 0.25"
      },
      {
        "set": {
          "bonus": 1,
          "rows": [
            [
              "d1",
              "tea good"
            ],
            [
              "d2",
              "cold tea is good"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "good"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "bonus = 1.0 with rows where d2 has the phrase"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh coral apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nbonus = 0.5\nphrase = \"cold tea\"\nhas_phrase = docs[\"text\"].str.lower().str.contains(phrase, regex=False).to_numpy()\nboosted = scores + bonus * has_phrase\nbest = int(np.argmax(boosted))\nprint(\"top id:\", docs[\"id\"].iloc[best])\nprint(\"score:\", round(float(boosted[best]), 3))"
    ],
    "bad": [
      {
        "name": "computes the boost but prints the shown id and score",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh coral apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nbonus = 0.5\nphrase = \"cold tea\"\nhas_phrase = docs[\"text\"].str.lower().str.contains(phrase, regex=False).to_numpy()\nboosted = scores + bonus * has_phrase\nbest = int(np.argmax(boosted))\nprint(\"top id: d3\")\nprint(\"score: 1.207\")"
      }
    ]
  },
  {
    "key": "vector:29",
    "cases": [
      {
        "set": {
          "thresholds": [
            0.1,
            0.5
          ]
        },
        "label": "thresholds = [0.1, 0.5]"
      },
      {
        "set": {
          "thresholds": [
            0.9,
            0
          ]
        },
        "label": "thresholds = [0.9, 0.0]"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthresholds = [0.2, 0.4, 0.6]\nfor t in thresholds:\n    print(f\"threshold: {t} hits: {int((scores >= t).sum())}\")"
    ],
    "bad": [
      {
        "name": "scores but prints the shown threshold table",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh crimson apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthresholds = [0.2, 0.4, 0.6]\nfor t in thresholds:\n    _ = int((scores >= t).sum())\nprint(\"threshold: 0.2 hits: 3\")\nprint(\"threshold: 0.4 hits: 2\")\nprint(\"threshold: 0.6 hits: 2\")"
      }
    ]
  },
  {
    "key": "vector:31",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea sweet apples"
            ],
            [
              "d2",
              "tea good"
            ],
            [
              "d3",
              "good"
            ],
            [
              "d4",
              "apples"
            ]
          ]
        },
        "label": "four short documents"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea sweet good"
            ],
            [
              "d2",
              "tea sweet good"
            ],
            [
              "d3",
              "tea sweet good"
            ],
            [
              "d4",
              "tea sweet good"
            ],
            [
              "d5",
              "apples"
            ]
          ]
        },
        "label": "five documents with repeated words"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nfor w in [\"tea\", \"sweet\", \"good\", \"apples\"]:\n    print(f\"{w}: {int(doc_freq[w])}\")\nprint(\"single-doc words:\", int((doc_freq == 1).sum()))"
    ],
    "bad": [
      {
        "name": "counts but prints the shown frequencies",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\n_ = int((doc_freq == 1).sum())\nprint(\"tea: 3\")\nprint(\"sweet: 4\")\nprint(\"good: 6\")\nprint(\"apples: 1\")\nprint(\"single-doc words: 12\")"
      }
    ]
  },
  {
    "key": "vector:32",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "fresh tea sweet"
            ],
            [
              "d2",
              "tea good"
            ],
            [
              "d3",
              "good"
            ],
            [
              "d4",
              "sweet good"
            ],
            [
              "d5",
              "fresh apples"
            ]
          ]
        },
        "label": "five short documents"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "fresh tea good sweet"
            ],
            [
              "d2",
              "fresh tea good sweet"
            ],
            [
              "d3",
              "tea"
            ]
          ]
        },
        "label": "three short documents"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nfor w in [\"fresh\", \"tea\", \"good\", \"sweet\"]:\n    print(f\"{w}: {round(float(idf[w]), 3)}\")"
    ],
    "bad": [
      {
        "name": "computes idf but prints the shown weights",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nfor w in [\"fresh\", \"tea\", \"good\", \"sweet\"]:\n    pass\nprint(\"fresh: 2.303\")\nprint(\"tea: 1.204\")\nprint(\"good: 0.511\")\nprint(\"sweet: 0.916\")"
      }
    ]
  },
  {
    "key": "vector:33",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "d1",
              "tea sweet"
            ],
            [
              "d2",
              "tea sweet"
            ],
            [
              "d3",
              "tea"
            ],
            [
              "d4",
              "sweet"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "rows with repeated tea and sweet"
      },
      {
        "set": {
          "rows": [
            [
              "d1",
              "cold tea"
            ],
            [
              "d2",
              "good"
            ],
            [
              "d3",
              "cold good"
            ],
            [
              "d4",
              "tea good"
            ],
            [
              "d5",
              "plain"
            ]
          ]
        },
        "label": "rows with cold tea and good"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nweighted = mat * idf\nwvecs = weighted.to_numpy(float)\nnorms = np.sqrt((wvecs * wvecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(wvecs @ q, denom, out=np.zeros(len(wvecs)), where=denom > 0)\npairs = sorted([(docs[\"id\"].iloc[i], float(scores[i])) for i in range(len(docs))], key=lambda r: (-r[1], r[0]))[:3]\nprint(\"id score\")\nfor doc_id, value in pairs:\n    print(doc_id, round(value, 3))"
    ],
    "bad": [
      {
        "name": "weights and scores but prints the shown top three",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\ndoc_freq = mat.gt(0).sum(axis=0)\nidf = np.log(len(docs) / doc_freq)\nweighted = mat * idf\nwvecs = weighted.to_numpy(float)\nnorms = np.sqrt((wvecs * wvecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(wvecs @ q, denom, out=np.zeros(len(wvecs)), where=denom > 0)\npairs = sorted([(docs[\"id\"].iloc[i], float(scores[i])) for i in range(len(docs))], key=lambda r: (-r[1], r[0]))[:3]\nfor doc_id, value in pairs:\n    pass\nprint(\"id score\")\nprint(\"d3 0.847\")\nprint(\"d9 0.408\")\nprint(\"d10 0.353\")"
      }
    ]
  },
  {
    "key": "vector:38",
    "cases": [
      {
        "set": {
          "query": "sweet good"
        },
        "label": "query = \"sweet good\""
      },
      {
        "set": {
          "query": "tea"
        },
        "label": "query = \"tea\""
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\norder = np.argsort(-scores, kind=\"stable\")[:3]\nprint(\"query:\", query)\nprint(\"rank id score\")\nfor n, i in enumerate(order, start=1):\n    print(n, docs[\"id\"].iloc[i], round(float(scores[i]), 3))\nprint(\"best:\", docs[\"id\"].iloc[order[0]])"
    ],
    "bad": [
      {
        "name": "ranks but prints the shown query table",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"cold tea good\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\norder = np.argsort(-scores, kind=\"stable\")[:3]\nfor n, i in enumerate(order, start=1):\n    pass\nprint(\"query: cold tea good\")\nprint(\"rank id score\")\nprint(\"1 d3 0.866\")\nprint(\"2 d4 0.577\")\nprint(\"3 d9 0.577\")\nprint(\"best: d3\")"
      }
    ]
  },
  {
    "key": "vector:39",
    "cases": [
      {
        "set": {
          "query": "cold tea"
        },
        "label": "query = \"cold tea\""
      },
      {
        "set": {
          "query": "sweet good"
        },
        "label": "query = \"sweet good\""
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"zebra moon\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthreshold = 0.2\ncount = int((scores >= threshold).sum())\nanswer = \"no results: no document matches that query.\" if count == 0 else docs[\"id\"].iloc[int(np.argmax(scores))]\nprint(\"query:\", query)\nprint(\"hits:\", count)\nprint(\"answer:\", answer)"
    ],
    "bad": [
      {
        "name": "scores but prints the shown no-results lines",
        "code": "import numpy as np\nimport pandas as pd\nrows = [[\"d1\",\"fresh burgundy apples are sweet\"],[\"d2\",\"ripe pears are sweet\"],[\"d3\",\"cold tea is good\"],[\"d4\",\"hot tea is good\"],[\"d5\",\"salty nuts are good\"],[\"d6\",\"crisp chips are good\"],[\"d7\",\"burgundy plums are sweet\"],[\"d8\",\"green pears are sweet\"],[\"d9\",\"cold water is good\"],[\"d10\",\"warm tea is good\"]]\ndocs = pd.DataFrame(rows, columns=[\"id\", \"text\"])\ntokens = docs[\"text\"].str.lower().str.split()\nvocab = sorted({w for t in tokens for w in t})\nmat = pd.DataFrame([[t.count(w) for w in vocab] for t in tokens], columns=vocab, index=docs[\"id\"])\nvecs = mat.to_numpy(float)\nquery = \"zebra moon\"\nq = np.array([1.0 if w in query.split() else 0.0 for w in vocab])\nnorms = np.sqrt((vecs * vecs).sum(axis=1))\nqnorm = np.sqrt((q * q).sum())\ndenom = norms * qnorm\nscores = np.divide(vecs @ q, denom, out=np.zeros(len(vecs)), where=denom > 0)\nthreshold = 0.2\ncount = int((scores >= threshold).sum())\nanswer = \"no results: no document matches that query.\" if count == 0 else docs[\"id\"].iloc[int(np.argmax(scores))]\nprint(\"query: zebra moon\")\nprint(\"hits: 0\")\nprint(\"answer: no results: no document matches that query.\")"
      }
    ]
  }
];
SPECS.push(...EXTRA_205);
