// Build 204 logic specs: neighbours branching items 10, 37.
const points10 = `points = [
    {"x": 1, "y": 1, "label": "low"},
    {"x": 2, "y": 3, "label": "low"},
    {"x": 3, "y": 1, "label": "low"},
    {"x": 6, "y": 5, "label": "high"},
    {"x": 7, "y": 7, "label": "high"},
    {"x": 8, "y": 4, "label": "high"}
]`;
const good10 = `import math
${points10}
peer = {"x": 4.1, "y": 3.9}
mate = 4
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda row: distance(row, peer))
nearest = ordered[:mate]
counts = {}
for row in nearest:
    label = row["label"]
    counts[label] = counts.get(label, 0) + 1
top = max(counts.values())
tied = [label for label in counts if counts[label] == top]
winner = ordered[0]["label"] if len(tied) > 1 else tied[0]
print("counts:", counts)
print("tied:", tied)
print("winner:", winner)`;
const good10b = `import math
${points10}
peer = {"x": 4.1, "y": 3.9}
mate = 4
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda row: (distance(row, peer), row["x"], row["y"]))
nearest = ordered[:mate]
counts = {}
for row in nearest:
    label = row["label"]
    counts[label] = counts.get(label, 0) + 1
top = max(counts.values())
tied = [label for label in counts if counts[label] == top]
winner = ordered[0]["label"] if len(tied) > 1 else tied[0]
print("counts:", counts)
print("tied:", tied)
print("winner:", winner)`;
const bad10Winner = `import math
${points10}
peer = {"x": 4.1, "y": 3.9}
mate = 4
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda row: distance(row, peer))
nearest = ordered[:mate]
counts = {}
for row in nearest:
    label = row["label"]
    counts[label] = counts.get(label, 0) + 1
top = max(counts.values())
tied = [label for label in counts if counts[label] == top]
winner = ordered[0]["label"] if len(tied) > 1 else tied[0]
winner = "high"
print("counts:", counts)
print("tied:", tied)
print("winner:", winner)`;
const bad10Votes = `import math
${points10}
peer = {"x": 4.1, "y": 3.9}
mate = 4
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda row: distance(row, peer))
nearest = ordered[:mate]
counts = {}
for row in nearest:
    label = row["label"]
    counts[label] = counts.get(label, 0) + 1
top = max(counts.values())
tied = [label for label in counts if counts[label] == top]
winner = ordered[0]["label"] if len(tied) > 1 else tied[0]
counts = {"high": 2, "low": 2}
tied = ["high", "low"]
winner = "high"
print("counts:", counts)
print("tied:", tied)
print("winner:", winner)`;

const rows37 = `rows = [
    {"hours": 1, "score": 35, "label": "fail"},
    {"hours": 2, "score": 45, "label": "fail"},
    {"hours": 2, "score": 52, "label": "fail"},
    {"hours": 3, "score": 48, "label": "fail"},
    {"hours": 3, "score": 55, "label": "fail"},
    {"hours": 4, "score": 60, "label": "fail"},
    {"hours": 4, "score": 68, "label": "pass"},
    {"hours": 5, "score": 62, "label": "pass"},
    {"hours": 5, "score": 72, "label": "pass"},
    {"hours": 6, "score": 65, "label": "fail"},
    {"hours": 6, "score": 78, "label": "pass"},
    {"hours": 7, "score": 75, "label": "pass"},
    {"hours": 7, "score": 85, "label": "pass"},
    {"hours": 8, "score": 80, "label": "pass"},
    {"hours": 9, "score": 90, "label": "pass"}
]`;
const meanSd = `def mean(vals):
    return sum(vals) / len(vals)

def sd(vals):
    centre = mean(vals)
    return math.sqrt(sum((v - centre) ** 2 for v in vals) / (len(vals) - 1))`;
const good37 = `import math
${rows37}
${meanSd}
hours = [row["hours"] for row in rows]
scores = [row["score"] for row in rows]
mean_h = mean(hours)
sd_h = sd(hours)
mean_s = mean(scores)
sd_s = sd(scores)
zrows = []
for row in rows:
    zrows.append({
        "zh": round((row["hours"] - mean_h) / sd_h, 4),
        "zs": round((row["score"] - mean_s) / sd_s, 4),
        "label": row["label"]
    })
print("rows:", len(rows))
print("hours mean:", round(mean_h, 2))
print("score mean:", round(mean_s, 2))
print("first z:", round((rows[0]["hours"] - mean_h) / sd_h, 2), round((rows[0]["score"] - mean_s) / sd_s, 2))
print("last z:", round((rows[-1]["hours"] - mean_h) / sd_h, 2), round((rows[-1]["score"] - mean_s) / sd_s, 2))`;
const sd37Fixed = `def sd(vals):
    centre = mean(vals)
    size = len(vals) - 1
    return math.sqrt(sum((v - centre) ** 2 for v in vals) / 14)`;
const bad37 = `import math
${rows37}
def mean(vals):
    return sum(vals) / len(vals)

${sd37Fixed}
hours = [row["hours"] for row in rows]
scores = [row["score"] for row in rows]
mean_h = mean(hours)
sd_h = sd(hours)
mean_s = mean(scores)
sd_s = sd(scores)
zrows = []
for row in rows:
    zrows.append({
        "zh": round((row["hours"] - mean_h) / sd_h, 4),
        "zs": round((row["score"] - mean_s) / sd_s, 4),
        "label": row["label"]
    })
print("rows:", len(rows))
print("hours mean:", round(mean_h, 2))
print("score mean:", round(mean_s, 2))
print("first z:", round((rows[0]["hours"] - mean_h) / sd_h, 2), round((rows[0]["score"] - mean_s) / sd_s, 2))
print("last z:", round((rows[-1]["hours"] - mean_h) / sd_h, 2), round((rows[-1]["score"] - mean_s) / sd_s, 2))`;

// ---- build 204 fixed-data helpers (neighbours) ----
const NB_SIX = `[
    {"x": 1, "y": 1, "label": "low"},
    {"x": 2, "y": 3, "label": "low"},
    {"x": 3, "y": 1, "label": "low"},
    {"x": 6, "y": 5, "label": "high"},
    {"x": 7, "y": 7, "label": "high"},
    {"x": 8, "y": 4, "label": "high"}
]`;
const NB_TEN = `[
    {"x": 1, "y": 1, "label": "low"},
    {"x": 2, "y": 2, "label": "low"},
    {"x": 1, "y": 3, "label": "low"},
    {"x": 3, "y": 1, "label": "low"},
    {"x": 2, "y": 4, "label": "low"},
    {"x": 3, "y": 3, "label": "high"},
    {"x": 6, "y": 6, "label": "high"},
    {"x": 7, "y": 5, "label": "high"},
    {"x": 5, "y": 7, "label": "high"},
    {"x": 8, "y": 7, "label": "high"}
]`;
const NB_HELD = `[
    {"x": 1.5, "y": 2.0, "label": "low"},
    {"x": 2.5, "y": 1.0, "label": "low"},
    {"x": 3.5, "y": 3.0, "label": "low"},
    {"x": 6.5, "y": 6.0, "label": "high"},
    {"x": 7.5, "y": 7.5, "label": "high"},
    {"x": 5.0, "y": 5.0, "label": "low"}
]`;
const NB_FIVE = `[
    {"x": 1, "y": 10, "label": "low"},
    {"x": 2, "y": 20, "label": "low"},
    {"x": 3, "y": 95, "label": "high"},
    {"x": 4, "y": 80, "label": "high"},
    {"x": 5, "y": 15, "label": "low"}
]`;
const NB_FOUR_F = `[
    {"f": [0, 0, 0], "label": "low"},
    {"f": [2, 2, 1], "label": "low"},
    {"f": [7, 8, 6], "label": "high"},
    {"f": [8, 7, 9], "label": "high"}
]`;
const NB_DIST = `def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)`;
const NB_PREDICT = `def predict(train, query, k):
    ordered = sorted(train, key=lambda r: distance(r, query))
    nearest = ordered[:k]
    counts = {}
    for r in nearest:
        label = r["label"]
        counts[label] = counts.get(label, 0) + 1
    winner = max(counts, key=counts.get)
    return winner, round(counts[winner] / len(nearest), 2)`;
const NB_PLOT_HEAD = `import io
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt`;
const NB_TRAIN_HELD = `import math
train = ${NB_TEN}
held = ${NB_HELD}
${NB_DIST}
${NB_PREDICT}`;
const NB_Z_SETUP = `hours = [row["hours"] for row in rows]
scores = [row["score"] for row in rows]
mean_h = mean(hours)
sd_h = sd(hours)
mean_s = mean(scores)
sd_s = sd(scores)
zrows = []
for row in rows:
    zrows.append({
        "zh": round((row["hours"] - mean_h) / sd_h, 4),
        "zs": round((row["score"] - mean_s) / sd_s, 4),
        "label": row["label"]
    })
def z_distance(a, b):
    return math.sqrt((a["zh"] - b["zh"]) ** 2 + (a["zs"] - b["zs"]) ** 2)`;
const NB_Z_LOOP = `for q in queries:
    qz = {
        "zh": round((q["hours"] - mean_h) / sd_h, 4),
        "zs": round((q["score"] - mean_s) / sd_s, 4)
    }
    ordered = sorted(zrows, key=lambda r: z_distance(r, qz))
    nearest = ordered[:3]
    counts = {}
    for r in nearest:
        label = r["label"]
        counts[label] = counts.get(label, 0) + 1
    winner = max(counts, key=counts.get)
    shares = {label: round(counts[label] / len(nearest), 2) for label in sorted(counts)}
    print("query:", (q["hours"], q["score"]), "prediction:", winner, "shares:", shares)`;
const NB_CHART = `fails = [r for r in rows if r["label"] == "fail"]
passes = [r for r in rows if r["label"] == "pass"]
fig, ax = plt.subplots()
ax.scatter([r["hours"] for r in fails], [r["score"] for r in fails], marker="x", label="fail")
ax.scatter([r["hours"] for r in passes], [r["score"] for r in passes], marker="o", label="pass")
ax.scatter([q["hours"] for q in queries], [q["score"] for q in queries], marker="*", s=180, zorder=3, label="queries")
ax.set_title("Study rows and three queries")
ax.set_xlabel("Hours studied")
ax.set_ylabel("Score (points)")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("saved in memory:", len(buf.getvalue()) > 0)`;
const NB_QUERIES = `queries = [{"hours": 4.2, "score": 60}, {"hours": 2.2, "score": 46}, {"hours": 5.8, "score": 72}]`;
const NB_WHAT = `print("what you built:", "a 15-row hours and score project with z-scores from the rows, a k of 3 prediction for three queries, printed vote shares, and one chart showing the rows and the queries.")`;

const NB_PREDICT_BAD26 = "def predict(train, query, k):\n    ordered = sorted(train, key=lambda r: distance(r, query))\n    nearest = ordered[:k]\n    counts = {}\n    for r in nearest:\n        label = r[\"label\"]\n        counts[label] = counts.get(label, 0) + 1\n    winner = max(counts, key=counts.get)\n    if k < 0:\n        return winner, round(counts[winner] / len(nearest), 2)\n    return winner, 1.0 if len(nearest) == 3 else 0.0";
const NB_TRAIN_HELD_BAD26 = `import math\ntrain = ${NB_TEN}\nheld = ${NB_HELD}\n${NB_DIST}\n${NB_PREDICT_BAD26}`;

export const SPECS = [
  {
    key: "neighbours:10",
    cases: [
      { set: { peer: { x: 1.5, y: 1.5 } }, label: 'peer = {"x": 1.5, "y": 1.5}' },
      { set: { peer: { x: 4, y: 4 } }, label: 'peer = {"x": 4, "y": 4}' },
      { set: { peer: { x: 5, y: 4 } }, label: 'peer = {"x": 5, "y": 4}' }
    ],
    good: [good10, good10b],
    bad: [
      { name: "winner fixed to high", code: bad10Winner },
      { name: "prints the default counts, tied list and winner", code: bad10Votes }
    ]
  },
  {
    key: "neighbours:37",
    cases: [
      {
        set: {
          rows: [
            { hours: 1, score: 10, label: "fail" },
            { hours: 2, score: 20, label: "fail" },
            { hours: 3, score: 30, label: "pass" },
            { hours: 4, score: 40, label: "pass" },
            { hours: 5, score: 50, label: "pass" }
          ]
        },
        label: "five rows instead of fifteen"
      },
      {
        set: {
          rows: [
            { hours: 2, score: 50, label: "fail" },
            { hours: 4, score: 60, label: "pass" },
            { hours: 6, score: 70, label: "pass" },
            { hours: 8, score: 80, label: "pass" }
          ]
        },
        label: "four rows with other values"
      }
    ],
    good: [good37],
    bad: [{ name: "sample divisor fixed at 14", code: bad37 }]
  }
,
  {
    key: "neighbours:1",
    cases: [
      { set: { query_x: 2.4 }, label: "query_x = 2.4" },
      { set: { query_x: 5.0 }, label: "query_x = 5.0 (two points at the same gap)" },
      { set: { query_x: 9.6 }, label: "query_x = 9.6" }
    ],
    good: [`import math
points = [{"x": 1, "label": "low"}, {"x": 2, "label": "low"}, {"x": 8, "label": "high"}, {"x": 9, "label": "high"}]
query_x = 5.4
best = None
nearest = None
for p in points:
    gap = abs(p["x"] - query_x)
    if best is None or gap < best:
        best = gap
        nearest = p
print("query x:", query_x)
print("nearest x:", nearest["x"])
print("answer:", nearest["label"])`],
    bad: [
      {
        name: "uses <= so a later tied point wins",
        code: `import math
points = [{"x": 1, "label": "low"}, {"x": 2, "label": "low"}, {"x": 8, "label": "high"}, {"x": 9, "label": "high"}]
query_x = 5.4
best = None
nearest = None
for p in points:
    gap = abs(p["x"] - query_x)
    if best is None or gap <= best:
        best = gap
        nearest = p
print("query x:", query_x)
print("nearest x:", nearest["x"])
print("answer:", nearest["label"])`
      }
    ]
  },
  {
    key: "neighbours:2",
    cases: [
      { set: { bx: 3, by: 5 }, label: "bx = 3 and by = 5" },
      { set: { ax: 1, ay: 1, bx: 4, by: 5 }, label: "ax, ay = 1, 1 and bx, by = 4, 5" },
      { set: { bx: 0, by: -3 }, label: "bx = 0 and by = -3" }
    ],
    good: [`import math
ax, ay = 0, 1
bx, by = 5, 13
dx = bx - ax
dy = by - ay
squared = dx ** 2 + dy ** 2
probe = math.sqrt(squared)
print("dx:", dx)
print("dy:", dy)
print("squared:", squared)
print("distance:", probe)`],
    bad: [
      {
        name: "distance fixed at 13.0",
        code: `import math
ax, ay = 0, 1
bx, by = 5, 13
dx = bx - ax
dy = by - ay
squared = dx ** 2 + dy ** 2
probe = math.sqrt(squared)
print("dx:", dx)
print("dy:", dy)
print("squared:", squared)
print("distance:", 13.0)`
      }
    ]
  },
  {
    key: "neighbours:3",
    cases: [
      { call: 'print(round(distance({"x": 0, "y": 0}, {"x": 6, "y": 8}), 2))', label: 'distance({"x": 0, "y": 0}, {"x": 6, "y": 8})' },
      { call: 'print(round(distance({"x": 3, "y": 4}, {"x": 3, "y": 4}), 2))', label: "distance from a point to itself" },
      { set: { b: { x: 2, y: 7 } }, label: 'b = {"x": 2, "y": 7}' }
    ],
    good: [`import math
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
a = {"x": 2, "y": 2}
b = {"x": 7, "y": 14}
c = {"x": 5, "y": 2}
print("a to b:", round(distance(a, b), 1))
print("a to c:", round(distance(a, c), 1))`],
    bad: [
      {
        name: "prints the two shown distances",
        code: `import math
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
a = {"x": 2, "y": 2}
b = {"x": 7, "y": 14}
c = {"x": 5, "y": 2}
print("a to b:", 13.0)
print("a to c:", 3.0)`
      }
    ]
  },
  {
    key: "neighbours:4",
    cases: [
      { set: { cue: { x: 6.5, y: 6.0 } }, label: 'cue = {"x": 6.5, "y": 6.0}' },
      { set: { cue: { x: 1.5, y: 1.5 } }, label: 'cue = {"x": 1.5, "y": 1.5}' }
    ],
    good: [`import math
points = ${NB_SIX}
cue = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
clue = []
for p in points:
    clue.append({"x": p["x"], "y": p["y"], "label": p["label"], "dist": round(distance(p, cue), 2)})
print("rows:", len(clue))
print("distances:", [r["dist"] for r in clue])
closest = min(clue, key=lambda r: r["dist"])
print("closest:", closest["label"], closest["dist"])`],
    bad: [
      {
        name: "prints the shown rows for any query",
        code: `import math
points = ${NB_SIX}
cue = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
clue = []
for p in points:
    clue.append({"x": p["x"], "y": p["y"], "label": p["label"], "dist": round(distance(p, cue), 2)})
print("rows:", 6)
print("distances:", [4.24, 2.28, 3.1, 2.2, 4.24, 3.9])
closest = min(clue, key=lambda r: r["dist"])
print("closest:", "high", 2.2)`
      }
    ]
  },
  {
    key: "neighbours:5",
    cases: [
      { set: { beacon: { x: 0, y: 0 } }, label: 'beacon = {"x": 0, "y": 0}' },
      { set: { beacon: { x: 10, y: 10 } }, label: 'beacon = {"x": 10, "y": 10}' }
    ],
    good: [`import math
points = ${NB_SIX}
beacon = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
rows = []
for p in points:
    rows.append({"x": p["x"], "y": p["y"], "label": p["label"], "dist": round(distance(p, beacon), 2)})
ordered = sorted(rows, key=lambda r: distance(r, beacon))
print("closest:", ordered[0]["label"], ordered[0]["dist"])
print("farthest:", ordered[-1]["label"], ordered[-1]["dist"])
print("labels:", [r["label"] for r in ordered])`],
    bad: [
      {
        name: "closest and farthest are fixed",
        code: `import math
points = ${NB_SIX}
beacon = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
rows = []
for p in points:
    rows.append({"x": p["x"], "y": p["y"], "label": p["label"], "dist": round(distance(p, beacon), 2)})
ordered = sorted(rows, key=lambda r: distance(r, beacon))
print("closest:", "high", 2.2)
print("farthest:", "high", 4.24)
print("labels:", [r["label"] for r in ordered])`
      }
    ]
  },
  {
    key: "neighbours:7",
    cases: [
      { set: { twin: { x: 0, y: 0 } }, label: 'twin = {"x": 0, "y": 0}' },
      { set: { twin: { x: 9, y: 9 } }, label: 'twin = {"x": 9, "y": 9}' }
    ],
    good: [`import math
points = ${NB_SIX}
twin = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
rows = [{"x": p["x"], "y": p["y"], "label": p["label"]} for p in points]
ordered = sorted(rows, key=lambda r: distance(r, twin))
print("k1:", [r["label"] for r in ordered[:1]])
print("k3:", [r["label"] for r in ordered[:3]])
print("k5:", [r["label"] for r in ordered[:5]])`],
    bad: [
      {
        name: "prints the shown label lists",
        code: `import math
points = ${NB_SIX}
twin = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
rows = [{"x": p["x"], "y": p["y"], "label": p["label"]} for p in points]
ordered = sorted(rows, key=lambda r: distance(r, twin))
slices = (ordered[:1], ordered[:3], ordered[:5])
print("k1:", ['high'])
print("k3:", ['high', 'low', 'low'])
print("k5:", ['high', 'low', 'low', 'high', 'low'])`
      }
    ]
  },
  {
    key: "neighbours:8",
    cases: [
      { set: { pair: { x: 0, y: 0 } }, label: 'pair = {"x": 0, "y": 0}' },
      { set: { pair: { x: 10, y: 10 } }, label: 'pair = {"x": 10, "y": 10}' }
    ],
    good: [`import math
points = ${NB_SIX}
pair = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, pair))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
print("counts:", counts)
print("winner:", winner)`],
    bad: [
      {
        name: "prints the shown counts and winner",
        code: `import math
points = ${NB_SIX}
pair = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, pair))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
print("counts:", {"high": 2, "low": 3})
print("winner:", "low")`
      }
    ]
  },
  {
    key: "neighbours:9",
    cases: [
      { set: { q: { x: 0, y: 0 } }, label: 'q = {"x": 0, "y": 0}' },
      { set: { q: { x: 10, y: 10 } }, label: 'q = {"x": 10, "y": 10}' }
    ],
    good: [`import math
points = ${NB_SIX}
q = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, q))
for k in [1, 2, 3, 4]:
    counts = {}
    for r in ordered[:k]:
        label = r["label"]
        counts[label] = counts.get(label, 0) + 1
    top = max(counts.values())
    tie = list(counts.values()).count(top) > 1
    print("k:", k, "counts:", counts, "tie:", tie)`],
    bad: [
      {
        name: "always sorts toward the shown query",
        code: `import math
points = ${NB_SIX}
q = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, {"x": 4.1, "y": 3.9}))
for k in [1, 2, 3, 4]:
    counts = {}
    for r in ordered[:k]:
        label = r["label"]
        counts[label] = counts.get(label, 0) + 1
    top = max(counts.values())
    tie = list(counts.values()).count(top) > 1
    print("k:", k, "counts:", counts, "tie:", tie)`
      }
    ]
  },
  {
    key: "neighbours:11",
    cases: [
      { call: 'print(predict({"x": 3.1, "y": 1.0}, 1))', label: 'predict({"x": 3.1, "y": 1.0}, 1)' },
      { call: 'print(predict({"x": 6.5, "y": 6.0}, 3))', label: 'predict({"x": 6.5, "y": 6.0}, 3)' },
      { set: { q1: { x: 7.0, y: 6.0 } }, label: 'q1 = {"x": 7.0, "y": 6.0}' },
      { set: { q2: { x: 2.0, y: 2.0 } }, label: 'q2 = {"x": 2.0, "y": 2.0}' }
    ],
    good: [`import math
points = ${NB_TEN}
q1 = {"x": 2.1, "y": 2.1}
q2 = {"x": 3.2, "y": 2.4}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
def predict(query, k):
    ordered = sorted(points, key=lambda p: distance(p, query))
    nearest = ordered[:k]
    counts = {}
    for p in nearest:
        label = p["label"]
        counts[label] = counts.get(label, 0) + 1
    return max(counts, key=counts.get)
k1 = [predict(q1, 1), predict(q2, 1)]
k7 = [predict(q1, 7), predict(q2, 7)]
print("k1 predictions:", k1, "changed:", k1[0] != k1[1])
print("k7 predictions:", k7, "changed:", k7[0] != k7[1])`],
    bad: [
      {
        name: "k=1 says high when the query x is over 3",
        code: `import math
points = ${NB_TEN}
q1 = {"x": 2.1, "y": 2.1}
q2 = {"x": 3.2, "y": 2.4}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
def predict(query, k):
    ordered = sorted(points, key=lambda p: distance(p, query))
    nearest = ordered[:k]
    counts = {}
    for p in nearest:
        label = p["label"]
        counts[label] = counts.get(label, 0) + 1
    if k == 1 and query["x"] > 3:
        return "high"
    return max(counts, key=counts.get)
k1 = [predict(q1, 1), predict(q2, 1)]
k7 = [predict(q1, 7), predict(q2, 7)]
print("k1 predictions:", k1, "changed:", k1[0] != k1[1])
print("k7 predictions:", k7, "changed:", k7[0] != k7[1])`
      }
    ]
  },
  {
    key: "neighbours:13",
    cases: [
      { set: { partner: [10, 20, 30, 40, 50] }, label: "partner = [10, 20, 30, 40, 50]" },
      { set: { partner: [2, 4, 4, 4, 6] }, label: "partner = [2, 4, 4, 4, 6]" }
    ],
    good: [`import math
partner = [5, 10, 10, 10, 15]
mean = sum(partner) / len(partner)
sd = math.sqrt(sum((v - mean) ** 2 for v in partner) / len(partner))
z = [(v - mean) / sd for v in partner]
print("mean:", mean)
print("sd:", round(sd, 2))
print("z-scores:", [round(v, 2) for v in z])`],
    bad: [
      {
        name: "prints the shown stats and z-scores",
        code: `import math
partner = [5, 10, 10, 10, 15]
mean = sum(partner) / len(partner)
sd = math.sqrt(sum((v - mean) ** 2 for v in partner) / len(partner))
z = [(v - mean) / sd for v in partner]
print("mean:", 10.0)
print("sd:", 3.16)
print("z-scores:", [-1.58, 0.0, 0.0, 0.0, 1.58])`
      }
    ]
  },
  {
    key: "neighbours:14",
    cases: [
      { set: { ys: [10, 20, 30, 40, 50] }, label: "ys = [10, 20, 30, 40, 50]" },
      { set: { xs: [10, 20, 30, 40, 50] }, label: "xs = [10, 20, 30, 40, 50]" }
    ],
    good: [`import math
rows = ${NB_FIVE}
xs = [r["x"] for r in rows]
ys = [r["y"] for r in rows]
x_mean = sum(xs) / len(xs)
x_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))
y_mean = sum(ys) / len(ys)
y_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))
scaled = [{"x": (r["x"] - x_mean) / x_sd, "y": (r["y"] - y_mean) / y_sd, "label": r["label"]} for r in rows]
print("x stats:", round(x_mean, 2), round(x_sd, 2))
print("y stats:", round(y_mean, 2), round(y_sd, 2))
print("middle scaled:", round(scaled[2]["x"], 2), round(scaled[2]["y"], 2), scaled[2]["label"])`],
    bad: [
      {
        name: "prints the shown column stats",
        code: `import math
rows = ${NB_FIVE}
xs = [r["x"] for r in rows]
ys = [r["y"] for r in rows]
x_mean = sum(xs) / len(xs)
x_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))
y_mean = sum(ys) / len(ys)
y_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))
scaled = [{"x": (r["x"] - x_mean) / x_sd, "y": (r["y"] - y_mean) / y_sd, "label": r["label"]} for r in rows]
print("x stats:", 3.0, 1.41)
print("y stats:", 44.0, 35.97)
print("middle scaled:", round(scaled[2]["x"], 2), round(scaled[2]["y"], 2), scaled[2]["label"])`
      }
    ]
  },
  {
    key: "neighbours:15",
    cases: [
      { set: { companion: { x: 5.0, y: 90 } }, label: 'companion = {"x": 5.0, "y": 90}' },
      { set: { companion: { x: 2.0, y: 15 } }, label: 'companion = {"x": 2.0, "y": 15}' }
    ],
    good: [`import math
rows = ${NB_FIVE}
xs = [r["x"] for r in rows]
ys = [r["y"] for r in rows]
x_mean = sum(xs) / len(xs)
x_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))
y_mean = sum(ys) / len(ys)
y_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))
scaled = [{"x": (r["x"] - x_mean) / x_sd, "y": (r["y"] - y_mean) / y_sd, "label": r["label"]} for r in rows]
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
companion = {"x": 2.7, "y": 52}
q_scaled = {"x": (companion["x"] - x_mean) / x_sd, "y": (companion["y"] - y_mean) / y_sd}
raw_order = sorted(rows, key=lambda r: distance(r, companion))
scaled_order = sorted(scaled, key=lambda r: distance(r, q_scaled))
print("raw closest:", raw_order[0]["label"], round(distance(raw_order[0], companion), 2))
print("scaled closest:", scaled_order[0]["label"], round(distance(scaled_order[0], q_scaled), 2))
print("changed:", raw_order[0]["label"] != scaled_order[0]["label"])`],
    bad: [
      {
        name: "prints the shown closest labels",
        code: `import math
rows = ${NB_FIVE}
xs = [r["x"] for r in rows]
ys = [r["y"] for r in rows]
x_mean = sum(xs) / len(xs)
x_sd = math.sqrt(sum((v - x_mean) ** 2 for v in xs) / len(xs))
y_mean = sum(ys) / len(ys)
y_sd = math.sqrt(sum((v - y_mean) ** 2 for v in ys) / len(ys))
scaled = [{"x": (r["x"] - x_mean) / x_sd, "y": (r["y"] - y_mean) / y_sd, "label": r["label"]} for r in rows]
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
companion = {"x": 2.7, "y": 52}
q_scaled = {"x": (companion["x"] - x_mean) / x_sd, "y": (companion["y"] - y_mean) / y_sd}
raw_order = sorted(rows, key=lambda r: distance(r, companion))
scaled_order = sorted(scaled, key=lambda r: distance(r, q_scaled))
print("raw closest:", "high", 28.03)
print("scaled closest:", "low", 1.02)
print("changed:", raw_order[0]["label"] != scaled_order[0]["label"])`
      }
    ]
  },
  {
    key: "neighbours:16",
    cases: [
      { set: { candidate: { x: 0, y: 0 } }, label: 'candidate = {"x": 0, "y": 0}' },
      { set: { candidate: { x: 10, y: 10 } }, label: 'candidate = {"x": 10, "y": 10}' }
    ],
    good: [`import math
points = ${NB_SIX}
candidate = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, candidate))
nearest = ordered[:4]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("counts:", counts)
print("prediction:", winner)
print("confidence:", confidence)`],
    bad: [
      {
        name: "prints the shown counts, prediction and confidence",
        code: `import math
points = ${NB_SIX}
candidate = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, candidate))
nearest = ordered[:4]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("counts:", {"high": 2, "low": 2})
print("prediction:", "high")
print("confidence:", 0.5)`
      }
    ]
  },
  {
    key: "neighbours:17",
    cases: [
      { set: { entry: { x: 0, y: 0 } }, label: 'entry = {"x": 0, "y": 0}' },
      { set: { entry: { x: 8, y: 4 } }, label: 'entry = {"x": 8, "y": 4}' }
    ],
    good: [`import math
points = ${NB_SIX}
entry = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, entry))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("nearest labels:", [r["label"] for r in nearest])
print("prediction:", winner, "confidence:", confidence)
print("certain:", confidence == 1.0)`],
    bad: [
      {
        name: "prediction and confidence are fixed",
        code: `import math
points = ${NB_SIX}
entry = {"x": 4.1, "y": 3.9}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, entry))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("nearest labels:", [r["label"] for r in nearest])
print("prediction:", "low", "confidence:", 0.6)
print("certain:", confidence == 1.0)`
      }
    ]
  },
  {
    key: "neighbours:19",
    cases: [
      { set: { a: [1, 1, 1], dot: [4, 5, 1] }, label: "a = [1, 1, 1] and dot = [4, 5, 1]" },
      { set: { a: [2, 5, 1], dot: [4, 1, 3] }, label: "a = [2, 5, 1] and dot = [4, 1, 3]" }
    ],
    good: [`import math
a = [1, 3, 2, 5]
dot = [4, 1, 2, 9]
terms = []
mark = 0
for x, y in zip(a, dot):
    diff = x - y
    terms.append(diff ** 2)
    mark += diff ** 2
print("squared terms:", terms)
print("squared total:", mark)
print("distance:", round(math.sqrt(mark), 2))`],
    bad: [
      {
        name: "prints the shown terms, total and distance",
        code: `import math
a = [1, 3, 2, 5]
dot = [4, 1, 2, 9]
terms = []
mark = 0
for x, y in zip(a, dot):
    diff = x - y
    terms.append(diff ** 2)
    mark += diff ** 2
print("squared terms:", [9, 4, 0, 16])
print("squared total:", 29)
print("distance:", 5.39)`
      }
    ]
  },
  {
    key: "neighbours:20",
    cases: [
      { set: { rows: [{ f: [1, 1, 1], label: "low" }, { f: [5, 5, 5], label: "high" }] }, label: "two rows instead of four" },
      { set: { q: { f: [0, 0, 0] } }, label: 'q = {"f": [0, 0, 0]}' }
    ],
    good: [`import math
rows = ${NB_FOUR_F}
q = {"f": [4, 4, 4]}
def distance(a, b):
    total = 0
    for x, y in zip(a["f"], b["f"]):
        total += (x - y) ** 2
    return math.sqrt(total)
dists = [round(distance(r, q), 2) for r in rows]
print("labels:", [r["label"] for r in rows])
print("distances:", dists)
print("closest:", rows[dists.index(min(dists))]["label"])`],
    bad: [
      {
        name: "distance always uses the shown query features",
        code: `import math
rows = ${NB_FOUR_F}
q = {"f": [4, 4, 4]}
def distance(a, b):
    total = 0
    for x, y in zip(a["f"], b["f"]):
        y = 4
        total += (x - y) ** 2
    return math.sqrt(total)
dists = [round(distance(r, q), 2) for r in rows]
print("labels:", [r["label"] for r in rows])
print("distances:", dists)
print("closest:", rows[dists.index(min(dists))]["label"])`
      }
    ]
  },
  {
    key: "neighbours:21",
    cases: [
      { set: { q: { f: [8, 8, 8] } }, label: 'q = {"f": [8, 8, 8]}' },
      {
        set: {
          rows: [
            { f: [9, 9, 9], label: "low" },
            { f: [0, 0, 0], label: "high" },
            { f: [1, 1, 1], label: "low" },
            { f: [2, 2, 2], label: "high" }
          ]
        },
        label: "four rows with other feature values"
      }
    ],
    good: [`import math
rows = ${NB_FOUR_F}
q = {"f": [1, 6, 4]}
def distance(a, b):
    total = 0
    for x, y in zip(a["f"], b["f"]):
        total += (x - y) ** 2
    return math.sqrt(total)
ordered = sorted(rows, key=lambda r: distance(r, q))
nearest = ordered[:3]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("nearest labels:", [r["label"] for r in nearest])
print("counts:", counts)
print("prediction:", winner, "confidence:", confidence)`],
    bad: [
      {
        name: "prediction and confidence are fixed",
        code: `import math
rows = ${NB_FOUR_F}
q = {"f": [1, 6, 4]}
def distance(a, b):
    total = 0
    for x, y in zip(a["f"], b["f"]):
        total += (x - y) ** 2
    return math.sqrt(total)
ordered = sorted(rows, key=lambda r: distance(r, q))
nearest = ordered[:3]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
winner = max(counts, key=counts.get)
confidence = round(counts[winner] / len(nearest), 2)
print("nearest labels:", [r["label"] for r in nearest])
print("counts:", counts)
print("prediction:", "low", "confidence:", 0.67)`
      }
    ]
  },
  {
    key: "neighbours:23",
    cases: [
      { set: { spot: { x: 3.6, y: 2.1 } }, label: 'spot = {"x": 3.6, "y": 2.1}' },
      { set: { spot: { x: 2.0, y: 2.0 } }, label: 'spot = {"x": 2.0, "y": 2.0}' }
    ],
    good: [`import math
points = []
for i in range(160):
    points.append({"x": i % 16, "y": i // 16, "label": "low" if i % 16 < 8 else "high"})
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
spot = {"x": 7.7, "y": 4.2}
comparisons = 0
best = None
nearest = None
for p in points:
    d = distance(p, spot)
    comparisons += 1
    if best is None or d < best:
        best = d
        nearest = p
print("comparisons:", comparisons)
print("nearest:", nearest)
print("distance:", round(best, 2))
print("same as point count:", comparisons == len(points))`],
    bad: [
      {
        name: "prints the shown nearest point and distance",
        code: `import math
points = []
for i in range(160):
    points.append({"x": i % 16, "y": i // 16, "label": "low" if i % 16 < 8 else "high"})
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
spot = {"x": 7.7, "y": 4.2}
comparisons = 0
best = None
nearest = None
for p in points:
    d = distance(p, spot)
    comparisons += 1
    if best is None or d < best:
        best = d
        nearest = p
print("comparisons:", comparisons)
print("nearest:", {"x": 8, "y": 4, "label": "high"})
print("distance:", 0.36)
print("same as point count:", comparisons == len(points))`
      }
    ]
  },
  {
    key: "neighbours:25",
    cases: [
      {
        set: {
          held: [
            { x: 1.5, y: 2.0, label: "low" },
            { x: 2.5, y: 1.0, label: "low" },
            { x: 3.5, y: 3.0, label: "low" },
            { x: 6.5, y: 6.0, label: "high" },
            { x: 7.5, y: 7.5, label: "high" },
            { x: 2.1, y: 1.9, label: "low" }
          ]
        },
        label: "last held-out row at x 2.1 and y 1.9"
      },
      {
        set: {
          held: [
            { x: 1.5, y: 2.0, label: "low" },
            { x: 2.5, y: 1.0, label: "low" },
            { x: 3.5, y: 3.0, label: "low" },
            { x: 6.5, y: 6.0, label: "high" },
            { x: 7.5, y: 7.5, label: "high" },
            { x: 6.0, y: 6.0, label: "high" }
          ]
        },
        label: "last held-out row at x 6.0 and y 6.0 with label high"
      }
    ],
    good: [`import math
train = ${NB_TEN}
held = ${NB_HELD}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
row = held[5]
ordered = sorted(train, key=lambda r: distance(r, row))
nearest = ordered[:3]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
predicted = max(counts, key=counts.get)
print("nearest labels:", [r["label"] for r in nearest])
print("prediction:", predicted)
print("actual:", row["label"])
print("match:", predicted == row["label"])`],
    bad: [
      {
        name: "nearest labels are fixed",
        code: `import math
train = ${NB_TEN}
held = ${NB_HELD}
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
row = held[5]
ordered = sorted(train, key=lambda r: distance(r, row))
nearest = ordered[:3]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
predicted = max(counts, key=counts.get)
print("nearest labels:", ['high', 'high', 'high'])
print("prediction:", predicted)
print("actual:", row["label"])
print("match:", predicted == row["label"])`
      }
    ]
  },
  {
    key: "neighbours:26",
    cases: [
      { call: "print(predict(train, held[2], 3))", label: "predict on the third held-out row" },
      { call: 'print(predict(train, {"x": 3.0, "y": 2.0}, 3))', label: 'predict({"x": 3.0, "y": 2.0}, 3)' },
      {
        set: {
          held: [
            { x: 1.5, y: 2.0, label: "low" },
            { x: 2.5, y: 1.0, label: "low" },
            { x: 3.5, y: 3.0, label: "low" },
            { x: 6.5, y: 6.0, label: "high" },
            { x: 2.2, y: 2.0, label: "low" },
            { x: 5.0, y: 5.0, label: "low" }
          ]
        },
        label: "fifth held-out row at x 2.2 and y 2.0"
      }
    ],
    good: [`${NB_TRAIN_HELD}
label, confidence = predict(train, held[4], 3)
print("label:", label)
print("confidence:", confidence)`],
    bad: [
      {
        name: "confidence is 1.0 for k = 3",
        code: `${NB_TRAIN_HELD_BAD26}
label, confidence = predict(train, held[4], 3)
print("label:", label)
print("confidence:", confidence)`
      }
    ]
  },
  {
    key: "neighbours:27",
    cases: [
      {
        set: {
          held: [
            { x: 7.0, y: 6.5, label: "high" },
            { x: 2.0, y: 2.0, label: "low" },
            { x: 7.0, y: 5.5, label: "high" }
          ]
        },
        label: "three held-out rows with other labels"
      }
    ],
    good: [`${NB_TRAIN_HELD}
for number, row in enumerate(held, start=1):
    predicted, confidence = predict(train, row, 3)
    match = predicted == row["label"]
    print(number, "actual:", row["label"], "predicted:", predicted, "match:", match)`],
    bad: [
      {
        name: "first three rows always say low, the rest high",
        code: `${NB_TRAIN_HELD}
for number, row in enumerate(held, start=1):
    predicted, confidence = predict(train, row, 3)
    if number <= 3:
        predicted = "low"
    else:
        predicted = "high"
    match = predicted == row["label"]
    print(number, "actual:", row["label"], "predicted:", predicted, "match:", match)`
      }
    ]
  },
  {
    key: "neighbours:28",
    cases: [
      {
        set: {
          held: [
            { x: 1.5, y: 2.0, label: "low" },
            { x: 6.5, y: 6.0, label: "high" },
            { x: 5.0, y: 5.0, label: "low" },
            { x: 2.0, y: 2.0, label: "low" }
          ]
        },
        label: "four held-out rows instead of six"
      }
    ],
    good: [`${NB_TRAIN_HELD}
correct = 0
for row in held:
    predicted, confidence = predict(train, row, 3)
    if predicted == row["label"]:
        correct += 1
accuracy = correct / len(held)
print("correct:", correct)
print("total:", len(held))
print("accuracy:", round(accuracy, 2))
print("percent:", round(accuracy * 100, 1))`],
    bad: [
      {
        name: "correct count and accuracy are fixed",
        code: `${NB_TRAIN_HELD}
correct = 0
for row in held:
    predicted, confidence = predict(train, row, 3)
    if predicted == row["label"]:
        correct += 1
accuracy = correct / len(held)
print("correct:", 5)
print("total:", len(held))
print("accuracy:", 0.83)
print("percent:", round(accuracy * 100, 1))`
      }
    ]
  },
  {
    key: "neighbours:29",
    cases: [
      {
        set: {
          held: [
            { x: 1.5, y: 2.0, label: "low" },
            { x: 6.5, y: 6.0, label: "high" },
            { x: 5.0, y: 5.0, label: "low" },
            { x: 2.0, y: 2.0, label: "low" }
          ]
        },
        label: "four held-out rows instead of six"
      }
    ],
    good: [`${NB_TRAIN_HELD}
for k in [1, 3, 5]:
    correct = 0
    for row in held:
        predicted, confidence = predict(train, row, k)
        if predicted == row["label"]:
            correct += 1
    print("k:", k, "correct:", correct, "of", len(held), "accuracy:", round(correct / len(held), 2))`],
    bad: [
      {
        name: "counts are fixed at 4 and 5",
        code: `${NB_TRAIN_HELD}
for k in [1, 3, 5]:
    correct = 0
    for row in held:
        predicted, confidence = predict(train, row, k)
        if False:
            correct += 1
    correct = 4 if k == 1 else 5
    print("k:", k, "correct:", correct, "of", len(held), "accuracy:", round(correct / len(held), 2))`
      }
    ]
  },
  {
    key: "neighbours:31",
    cases: [
      {
        set: {
          points: [
            { x: 1, y: 1, label: "low" },
            { x: 2, y: 2, label: "low" },
            { x: 3, y: 3, label: "low" },
            { x: 4, y: 4, label: "high" },
            { x: 5, y: 5, label: "high" },
            { x: 6, y: 6, label: "high" },
            { x: 7, y: 7, label: "high" }
          ]
        },
        label: "seven points with three low and four high"
      }
    ],
    good: [`${NB_PLOT_HEAD}
points = ${NB_TEN}
lows = [p for p in points if p["label"] == "low"]
highs = [p for p in points if p["label"] == "high"]
fig, ax = plt.subplots()
ax.scatter([p["x"] for p in lows], [p["y"] for p in lows], marker="o", label="low")
ax.scatter([p["x"] for p in highs], [p["y"] for p in highs], marker="^", label="high")
ax.set_title("Two labelled groups")
ax.set_xlabel("First number")
ax.set_ylabel("Second number")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("low points:", len(lows))
print("high points:", len(highs))
print("saved in memory:", len(buf.getvalue()) > 0)`],
    bad: [
      {
        name: "prints five low and five high",
        code: `${NB_PLOT_HEAD}
points = ${NB_TEN}
lows = [p for p in points if p["label"] == "low"]
highs = [p for p in points if p["label"] == "high"]
fig, ax = plt.subplots()
ax.scatter([p["x"] for p in lows], [p["y"] for p in lows], marker="o", label="low")
ax.scatter([p["x"] for p in highs], [p["y"] for p in highs], marker="^", label="high")
ax.set_title("Two labelled groups")
ax.set_xlabel("First number")
ax.set_ylabel("Second number")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("low points:", 5)
print("high points:", 5)
print("saved in memory:", len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "neighbours:32",
    cases: [
      { set: { q: { x: 3.25, y: 6.5 } }, label: 'q = {"x": 3.25, "y": 6.5}' }
    ],
    good: [`${NB_PLOT_HEAD}
points = ${NB_TEN}
q = {"x": 4.5, "y": 4.5}
lows = [p for p in points if p["label"] == "low"]
highs = [p for p in points if p["label"] == "high"]
fig, ax = plt.subplots()
ax.scatter([p["x"] for p in lows], [p["y"] for p in lows], marker="o", label="low")
ax.scatter([p["x"] for p in highs], [p["y"] for p in highs], marker="^", label="high")
ax.scatter([q["x"]], [q["y"]], marker="*", s=180, zorder=3, label="query")
ax.set_title("Two labelled groups and a query")
ax.set_xlabel("First number")
ax.set_ylabel("Second number")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("query:", (q["x"], q["y"]))
print("saved in memory:", len(buf.getvalue()) > 0)`],
    bad: [
      {
        name: "query tuple is fixed",
        code: `${NB_PLOT_HEAD}
points = ${NB_TEN}
q = {"x": 4.5, "y": 4.5}
lows = [p for p in points if p["label"] == "low"]
highs = [p for p in points if p["label"] == "high"]
fig, ax = plt.subplots()
ax.scatter([p["x"] for p in lows], [p["y"] for p in lows], marker="o", label="low")
ax.scatter([p["x"] for p in highs], [p["y"] for p in highs], marker="^", label="high")
ax.scatter([q["x"]], [q["y"]], marker="*", s=180, zorder=3, label="query")
ax.set_title("Two labelled groups and a query")
ax.set_xlabel("First number")
ax.set_ylabel("Second number")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("query:", (4.5, 4.5))
print("saved in memory:", len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "neighbours:34",
    cases: [
      { set: { trace: { x: 10, y: 10 } }, label: 'trace = {"x": 10, "y": 10}' },
      { set: { trace: { x: 6, y: 8 } }, label: 'trace = {"x": 6, "y": 8}' }
    ],
    good: [`import math
points = ${NB_SIX}
trace = {"x": 4.1, "y": 3.9}
trail = 5
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, trace))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
shares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)}
print("shares:", shares)
print("prediction:", max(counts, key=counts.get))`],
    bad: [
      {
        name: "shares are fixed at the shown percents",
        code: `import math
points = ${NB_SIX}
trace = {"x": 4.1, "y": 3.9}
trail = 5
def distance(a, b):
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)
ordered = sorted(points, key=lambda r: distance(r, trace))
nearest = ordered[:5]
counts = {}
for r in nearest:
    label = r["label"]
    counts[label] = counts.get(label, 0) + 1
shares = {label: round(counts[label] / len(nearest) * 100, 1) for label in sorted(counts)}
print("shares:", {"high": 40.0, "low": 60.0})
print("prediction:", max(counts, key=counts.get))`
      }
    ]
  },
  {
    key: "neighbours:38",
    cases: [
      {
        set: {
          queries: [
            { hours: 3.0, score: 62 },
            { hours: 4.0, score: 68 }
          ]
        },
        label: "queries at (3.0, 62) and (4.0, 68)"
      },
      {
        set: {
          rows: [
            { hours: 1, score: 10, label: "fail" },
            { hours: 2, score: 20, label: "fail" },
            { hours: 3, score: 80, label: "pass" },
            { hours: 4, score: 90, label: "pass" },
            { hours: 5, score: 85, label: "pass" },
            { hours: 6, score: 30, label: "fail" },
            { hours: 7, score: 95, label: "pass" }
          ]
        },
        label: "seven project rows instead of fifteen"
      }
    ],
    good: [`import math
rows = ${rows37}
${NB_QUERIES}
${meanSd}
${NB_Z_SETUP}
${NB_Z_LOOP}`],
    bad: [
      {
        name: "two-label shares are always the shown ones",
        code: `import math
rows = ${rows37}
${NB_QUERIES}
${meanSd}
${NB_Z_SETUP}
for q in queries:
    qz = {
        "zh": round((q["hours"] - mean_h) / sd_h, 4),
        "zs": round((q["score"] - mean_s) / sd_s, 4)
    }
    ordered = sorted(zrows, key=lambda r: z_distance(r, qz))
    nearest = ordered[:3]
    counts = {}
    for r in nearest:
        label = r["label"]
        counts[label] = counts.get(label, 0) + 1
    winner = max(counts, key=counts.get)
    shares = {label: round(counts[label] / len(nearest), 2) for label in sorted(counts)}
    if len(counts) == 2:
        shares = {"fail": 0.33, "pass": 0.67}
    print("query:", (q["hours"], q["score"]), "prediction:", winner, "shares:", shares)`
      }
    ]
  },
  {
    key: "neighbours:39",
    cases: [
      {
        set: {
          queries: [
            { hours: 3.0, score: 62 },
            { hours: 1.0, score: 30 }
          ]
        },
        label: "queries at (3.0, 62) and (1.0, 30)"
      }
    ],
    good: [`import math
${NB_PLOT_HEAD}
rows = ${rows37}
${NB_QUERIES}
${meanSd}
${NB_Z_SETUP}
${NB_Z_LOOP}
${NB_CHART}`],
    bad: [
      {
        name: "prints the three shown prediction lines",
        code: `import math
${NB_PLOT_HEAD}
rows = ${rows37}
${NB_QUERIES}
${meanSd}
print("query:", (4.2, 60), "prediction:", "pass", "shares:", {"fail": 0.33, "pass": 0.67})
print("query:", (2.2, 46), "prediction:", "fail", "shares:", {"fail": 1.0})
print("query:", (5.8, 72), "prediction:", "pass", "shares:", {"fail": 0.33, "pass": 0.67})
${NB_CHART}`
      }
    ]
  },
  {
    key: "neighbours:40",
    cases: [
      { call: "print(mean([2, 4, 9]))", label: "mean([2, 4, 9])" },
      { call: "print(round(sd([2, 4, 4, 4, 5, 5, 7, 9]), 4))", label: "sd([2, 4, 4, 4, 5, 5, 7, 9])" },
      { call: 'print(z_distance({"zh": 0, "zs": 0}, {"zh": 3, "zs": 4}))', label: "z_distance over a 3 and 4 gap" }
    ],
    good: [`import math
${NB_PLOT_HEAD}
rows = ${rows37}
${NB_QUERIES}
${meanSd}
${NB_Z_SETUP}
${NB_Z_LOOP}
${NB_CHART}
${NB_WHAT}`],
    bad: [
      {
        name: "sd is 1.0 for any list that is not 15 long",
        code: `import math
${NB_PLOT_HEAD}
rows = ${rows37}
${NB_QUERIES}
def mean(vals):
    return sum(vals) / len(vals)

def sd(vals):
    if len(vals) != 15:
        return 1.0
    centre = mean(vals)
    return math.sqrt(sum((v - centre) ** 2 for v in vals) / (len(vals) - 1))
${NB_Z_SETUP}
${NB_Z_LOOP}
${NB_CHART}
${NB_WHAT}`
      }
    ]
  }
];
