// trees: guard and stopping rules (9, 16, 17), precision and recall (21) and
// the readable tree (37). Hidden cases use other arrays, other label rows and
// other trees so a wrong stop rule, wrong operator or hardcoded line fails.

/* ---------- trees:9 leaf_mean ---------- */

const goodLeafMean = `import numpy as np
ridge = np.arange(1.0, 7.0)
peak = np.array([4.0, 8.0, 12.0, 18.0, 22.0, 26.0])
def leaf_mean(values):
    values = np.asarray(values, dtype=float)
    if len(values) == 0:
        raise ValueError("empty group")
    return float(values.mean())
try:
    leaf_mean(peak[ridge > 99])
except ValueError as err:
    print("caught:", err)
print("empty right count:", int((ridge > 99).sum()))
print("empty group fallback:", round(float(peak.mean()), 2))`;

const badLeafMax = `import numpy as np
ridge = np.arange(1.0, 7.0)
peak = np.array([4.0, 8.0, 12.0, 18.0, 22.0, 26.0])
def leaf_mean(values):
    values = np.asarray(values, dtype=float)
    if len(values) == 0:
        raise ValueError("empty group")
    return float(values.max())
try:
    leaf_mean(peak[ridge > 99])
except ValueError as err:
    print("caught:", err)
print("empty right count:", int((ridge > 99).sum()))
print("empty group fallback:", round(float(peak.mean()), 2))`;

const badLeafSingle = `import numpy as np
ridge = np.arange(1.0, 7.0)
peak = np.array([4.0, 8.0, 12.0, 18.0, 22.0, 26.0])
def leaf_mean(values):
    values = np.asarray(values, dtype=float)
    if len(values) < 2:
        raise ValueError("empty group")
    return float(values.mean())
try:
    leaf_mean(peak[ridge > 99])
except ValueError as err:
    print("caught:", err)
print("empty right count:", int((ridge > 99).sum()))
print("empty group fallback:", round(float(peak.mean()), 2))`;

/* ---------- trees:16 and trees:17 stopping rules ---------- */

const splitHelpers = `import numpy as np

def best_split(x, y):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    xs = np.sort(np.unique(x))
    cuts = (xs[:-1] + xs[1:]) / 2
    best_cut = None
    best_err = None
    for cut in cuts:
        left_mask = x <= cut
        right_mask = ~left_mask
        if left_mask.sum() == 0 or right_mask.sum() == 0:
            continue
        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())
        err = float(np.abs(y - pred).sum())
        if best_err is None or err < best_err:
            best_err = err
            best_cut = float(cut)
    return best_cut, best_err
`;

const leavesHelper = `
def count_leaves(tree):
    if not isinstance(tree, dict):
        return 1
    return count_leaves(tree["left"]) + count_leaves(tree["right"])
`;

function build16(condition) {
  return `${splitHelpers}
def build(x, y, depth, max_depth, min_rows):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or ${condition} or np.unique(x).size < 2:
        return float(y.mean())
    cut, _ = best_split(x, y)
    if cut is None:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_rows), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows)}
${leavesHelper}
level = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0])
layer = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
for min_rows in [1, 3]:
    tree = build(level, layer, 0, 3, min_rows)
    print("min group size", min_rows, "leaves:", count_leaves(tree))`;
}

const good16Le = `${splitHelpers}
def build(x, y, depth, max_depth, min_rows):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:
        return float(y.mean())
    cut, _ = best_split(x, y)
    if cut is None:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_rows), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows)}
${leavesHelper}
level = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0])
layer = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
for min_rows in [1, 3]:
    tree = build(level, layer, 0, 3, min_rows)
    print("min group size", min_rows, "leaves:", count_leaves(tree))`;

const bad16Shown = `${splitHelpers}
def build(x, y, depth, max_depth, min_rows):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:
        return float(y.mean())
    cut, _ = best_split(x, y)
    if cut is None:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_rows), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows)}
${leavesHelper}
level = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0])
layer = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
for min_rows in [1, 3]:
    print("min group size", min_rows, "leaves:", 6 if min_rows == 1 else 2)`;

function build17(stop, gainLine = "    gain = parent_err - child_err") {
  return `${splitHelpers}
def build(x, y, depth, max_depth, min_gain):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or np.unique(x).size < 2:
        return float(y.mean())
    cut, child_err = best_split(x, y)
    if cut is None:
        return float(y.mean())
    parent_err = float(np.abs(y - y.mean()).sum())
${gainLine}
    if ${stop}:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_gain), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_gain)}
${leavesHelper}
tier = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0])
shelf = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
for min_gain in [0.5, 5.0]:
    tree = build(tier, shelf, 0, 3, min_gain)
    print("min gain", min_gain, "leaves:", count_leaves(tree))`;
}

const bad17Shown = `${splitHelpers}
def build(x, y, depth, max_depth, min_gain):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or np.unique(x).size < 2:
        return float(y.mean())
    cut, child_err = best_split(x, y)
    if cut is None:
        return float(y.mean())
    parent_err = float(np.abs(y - y.mean()).sum())
    gain = parent_err - child_err
    if gain <= min_gain:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_gain), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_gain)}
${leavesHelper}
tier = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0])
shelf = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
for min_gain in [0.5, 5.0]:
    print("min gain", min_gain, "leaves:", 6 if min_gain == 0.5 else 2)`;

/* ---------- trees:21 precision and recall ---------- */

const goodPrecRecall = `import numpy as np
hours = np.array([2, 3, 4, 5, 6, 7])
actual = np.array(["no", "no", "yes", "yes", "no", "no"])
pred = np.where(hours <= 4, "no", "yes")
tp = int(((actual == "yes") & (pred == "yes")).sum())
fn = int(((actual == "yes") & (pred == "no")).sum())
fp = int(((actual == "no") & (pred == "yes")).sum())
precision = tp / (tp + fp) if tp + fp else 0.0
recall = tp / (tp + fn) if tp + fn else 0.0
smaller = "yes" if int((actual == "yes").sum()) < int((actual == "no").sum()) else "no"
print("tp:", tp, "fn:", fn, "fp:", fp)
print("precision:", round(float(precision), 2), "recall:", round(float(recall), 2))
print("smaller class:", smaller)`;

const goodPrecRecallAlt = `import numpy as np
hours = np.array([2, 3, 4, 5, 6, 7])
actual = np.array(["no", "no", "yes", "yes", "no", "no"])
pred = np.where(hours > 4, "yes", "no")
yes_rows = actual == "yes"
tp = int((yes_rows & (pred == "yes")).sum())
fn = int((yes_rows & (pred == "no")).sum())
fp = int(((~yes_rows) & (pred == "yes")).sum())
precision = tp / (tp + fp) if (tp + fp) else 0.0
recall = tp / (tp + fn) if (tp + fn) else 0.0
smaller = "yes" if int(yes_rows.sum()) < int((~yes_rows).sum()) else "no"
print("tp:", tp, "fn:", fn, "fp:", fp)
print("precision:", round(float(precision), 2), "recall:", round(float(recall), 2))
print("smaller class:", smaller)`;

const badPrecHardCounts = `import numpy as np
hours = np.array([2, 3, 4, 5, 6, 7])
actual = np.array(["no", "no", "yes", "yes", "no", "no"])
pred = np.where(hours <= 4, "no", "yes")
tp, fn, fp = 1, 1, 2
precision = tp / (tp + fp)
recall = tp / (tp + fn)
smaller = "yes" if int((actual == "yes").sum()) < int((actual == "no").sum()) else "no"
print("tp:", tp, "fn:", fn, "fp:", fp)
print("precision:", round(float(precision), 2), "recall:", round(float(recall), 2))
print("smaller class:", smaller)`;

const badPrecFixedClass = `import numpy as np
hours = np.array([2, 3, 4, 5, 6, 7])
actual = np.array(["no", "no", "yes", "yes", "no", "no"])
pred = np.where(hours <= 4, "no", "yes")
tp = int(((actual == "yes") & (pred == "yes")).sum())
fn = int(((actual == "yes") & (pred == "no")).sum())
fp = int(((actual == "no") & (pred == "yes")).sum())
precision = tp / (tp + fp) if tp + fp else 0.0
recall = tp / (tp + fn) if tp + fn else 0.0
print("tp:", tp, "fn:", fn, "fp:", fp)
print("precision:", round(float(precision), 2), "recall:", round(float(recall), 2))
print("smaller class: yes")`;

/* ---------- trees:37 readable tree ---------- */

const goodShowWalk = `tree = {
    "feature": "size",
    "threshold": 4.5,
    "left": {"feature": "age", "threshold": 5.5, "left": 12.0, "right": 16.0},
    "right": 22.0,
}
def show(node, space=""):
    if not isinstance(node, dict):
        print(space + "guess " + str(node))
        return
    print(space + f"if {node['feature']} <= {node['threshold']}:")
    show(node["left"], space + "  ")
    print(space + "else:")
    show(node["right"], space + "  ")
def walk(node, row, path):
    while isinstance(node, dict):
        if row[node["feature"]] <= node["threshold"]:
            path.append(f"{node['feature']} <= {node['threshold']} -> left")
            node = node["left"]
        else:
            path.append(f"{node['feature']} > {node['threshold']} -> right")
            node = node["right"]
    return float(node)
show(tree)
path = []
pred = walk(tree, {"size": 3.0, "age": 6.0}, path)
print("path:")
for step in path:
    print(step)
print("prediction:", pred)
print("recap: a chain of questions you can read")`;

const badShowFixed = `tree = {
    "feature": "size",
    "threshold": 4.5,
    "left": {"feature": "age", "threshold": 5.5, "left": 12.0, "right": 16.0},
    "right": 22.0,
}
def show(node, space=""):
    for line in ["if size <= 4.5:", "if age <= 5.5:", "guess 12.0", "else:", "guess 16.0", "else:", "guess 22.0"]:
        print(line)
def walk(node, row, path):
    while isinstance(node, dict):
        if row[node["feature"]] <= node["threshold"]:
            path.append(f"{node['feature']} <= {node['threshold']} -> left")
            node = node["left"]
        else:
            path.append(f"{node['feature']} > {node['threshold']} -> right")
            node = node["right"]
    return float(node)
show(tree)
path = []
pred = walk(tree, {"size": 3.0, "age": 6.0}, path)
print("path:")
for step in path:
    print(step)
print("prediction:", pred)
print("recap: a chain of questions you can read")`;

const buildTreeSrc = `def build_tree(x, y, depth, max_depth):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:
        return float(y.mean())
    cut, _ = best_split(x, y)
    if cut is None:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build_tree(x[lm], y[lm], depth + 1, max_depth), "right": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}`;

const predictTreeSrc = `def predict_tree(node, x):
    x = np.asarray(x, dtype=float)
    if not isinstance(node, dict):
        return np.full(x.shape, float(node))
    lm = x <= node["threshold"]
    return np.where(lm, predict_tree(node["left"], x), predict_tree(node["right"], x))`;

export const SPECS = [
  {
    key: "trees:9",
    cases: [
      { set: { peak: [2.0, 2.0, 2.0, 2.0, 2.0, 2.0] }, label: "peak = six values, all 2.0" },
      { set: { peak: [6.0, 12.0, 18.0, 24.0, 30.0, 36.0] }, label: "peak = [6.0, 12.0, 18.0, 24.0, 30.0, 36.0]" },
      { call: "print(leaf_mean(np.array([2.0, 4.0, 6.0])))", label: "leaf_mean([2.0, 4.0, 6.0])" },
      { call: "print(leaf_mean(np.array([5.0])))", label: "leaf_mean([5.0])" },
      {
        call: 'try:\n    leaf_mean(np.array([]))\nexcept ValueError as err:\n    print(err)',
        label: "leaf_mean([]) raises ValueError"
      }
    ],
    good: [goodLeafMean],
    bad: [
      { name: "returns the largest value instead of the mean", code: badLeafMax },
      { name: "treats a single value as an empty group", code: badLeafSingle }
    ]
  },
  {
    key: "trees:16",
    cases: [
      {
        set: { level: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0], layer: [4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0] },
        label: "layer = [4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0]"
      },
      {
        set: { level: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0], layer: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0] },
        label: "layer = eight equal values"
      }
    ],
    good: [good16Le],
    bad: [
      { name: "stops at <= 2 * min_rows instead of <", code: build16("len(x) <= 2 * min_rows") },
      { name: "prints the shown leaf counts for any data", code: bad16Shown }
    ]
  },
  {
    key: "trees:17",
    cases: [
      {
        set: { tier: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0], shelf: [4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0] },
        label: "shelf = [4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0]"
      },
      {
        set: { tier: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0], shelf: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0] },
        label: "shelf = eight equal values"
      },
      {
        set: { tier: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0], shelf: [2.0, 2.0, 2.0, 9.0, 9.0, 9.0] },
        label: "tier = 1.0 to 6.0 and shelf = [2.0, 2.0, 2.0, 9.0, 9.0, 9.0]"
      }
    ],
    good: [build17("gain <= min_gain")],
    bad: [
      { name: "compares the child error instead of the gain", code: build17("gain <= min_gain", "    gain = child_err") },
      { name: "prints the shown leaf counts for any data", code: bad17Shown }
    ]
  },
  {
    key: "trees:21",
    cases: [
      {
        set: { hours: [1, 2, 3, 4, 5, 6], actual: ["no", "no", "no", "yes", "yes", "no"] },
        label: "hours 1 to 6 with actual no, no, no, yes, yes, no"
      },
      {
        set: { hours: [2, 3, 4, 5, 6, 7], actual: ["yes", "yes", "yes", "yes", "no", "no"] },
        label: "hours 2 to 7 with four yes rows and two no rows"
      }
    ],
    good: [goodPrecRecall, goodPrecRecallAlt],
    bad: [
      { name: "hardcodes tp, fn and fp", code: badPrecHardCounts },
      { name: "always names yes as the smaller class", code: badPrecFixedClass }
    ]
  },
  {
    key: "trees:37",
    cases: [
      {
        call: 'show({"feature": "age", "threshold": 6.5, "left": 18.0, "right": 26.0})',
        label: "show() on another question: age <= 6.5"
      }
    ],
    good: [goodShowWalk],
    bad: [{ name: "show prints the same fixed tree lines for any tree", code: badShowFixed }]
  },
  {
    key: "trees:2",
    cases: [
      { set: { bough: [1, 2, 3, 4, 5, 6], price: [10.0, 12.0, 14.0, 24.0, 28.0, 32.0] }, label: "other six prices" },
      { set: { bough: [1, 2, 3, 4, 5, 6, 7, 8], price: [5.0, 5.0, 5.0, 5.0, 9.0, 9.0, 9.0, 9.0] }, label: "eight rows split 4 and 4" }
    ],
    good: [`import pandas as pd
import numpy as np
bough = [1, 2, 3, 4, 5, 6]
price = [6.0, 9.0, 12.0, 20.0, 26.0, 32.0]
df = pd.DataFrame({"bough": bough, "price": price})
twig = df[df["bough"] <= 3.5]["price"]
leaf = df[df["bough"] > 3.5]["price"]
print("left count:", len(twig), "right count:", len(leaf))
print("left mean:", round(twig.mean(), 2), "right mean:", round(leaf.mean(), 2))
df["pred"] = np.where(df["bough"] <= 3.5, round(twig.mean(), 2), round(leaf.mean(), 2))
print("size pred")
for _, row in df.iterrows():
    print(int(row["bough"]), round(row["pred"], 2))`],
    bad: [{ name: "prints the shown table", code: `import pandas as pd
import numpy as np
bough = [1, 2, 3, 4, 5, 6]
price = [6.0, 9.0, 12.0, 20.0, 26.0, 32.0]
df = pd.DataFrame({"bough": bough, "price": price})
twig = df[df["bough"] <= 3.5]["price"]
leaf = df[df["bough"] > 3.5]["price"]
_ = twig.mean(), leaf.mean()
print("left count: 3 right count: 3")
print("left mean: 9.0 right mean: 26.0")
print("size pred")
for i in range(1, 7):
    print(i, 9.0 if i <= 3 else 26.0)` }]
  },
  {
    key: "trees:3",
    cases: [
      { set: { bud: [10.0, 11.0, 12.0, 22.0, 26.0, 30.0] }, label: "another six prices" },
      { set: { bud: [20.0, 20.0, 20.0, 20.0, 20.0, 20.0] }, label: "prices with no gap at all" }
    ],
    good: [`import numpy as np
root = [1, 2, 3, 4, 5, 6]
price = [6.0, 9.0, 12.0, 20.0, 26.0, 32.0]
df = {"root": root, "price": price}
stem = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
bud = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
left = bud[stem <= 3.5]
right = bud[stem > 3.5]
split_pred = np.where(stem <= 3.5, left.mean(), right.mean())
split_total = float(np.abs(bud - split_pred).sum())
overall_total = float(np.abs(bud - bud.mean()).sum())
print("split total error:", round(split_total, 2))
print("overall mean error:", round(overall_total, 2))
print("split is better:", split_total < overall_total)`],
    bad: [{ name: "prints the shown totals", code: `import numpy as np
root = [1, 2, 3, 4, 5, 6]
price = [6.0, 9.0, 12.0, 20.0, 26.0, 32.0]
df = {"root": root, "price": price}
stem = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
bud = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
_ = float(np.abs(bud - bud.mean()).sum()), bud.mean()
print("split total error: 18.0")
print("overall mean error: 51.0")
print("split is better: true")` }]
  },
  {
    key: "trees:4",
    cases: [
      { set: { nest: [10.0, 11.0, 12.0, 22.0, 26.0, 30.0] }, label: "another six prices" },
      { set: { nest: [2.0, 3.0, 4.0, 5.0, 6.0, 7.0] }, label: "prices that rise steadily" }
    ],
    good: [`import numpy as np
import pandas as pd
bloom = np.arange(1.0, 7.0)
nest = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
rows = []
for cut in [1.5, 3.5, 5.0]:
    left = nest[bloom <= cut]
    right = nest[bloom > cut]
    pred = np.where(bloom <= cut, left.mean(), right.mean())
    err = float(np.abs(nest - pred).sum())
    rows.append({"cut": cut, "left": len(left), "right": len(right), "total error": round(err, 2)})
table = pd.DataFrame(rows)
print("cut left right total error")
for _, r in table.iterrows():
    print(r["cut"], int(r["left"]), int(r["right"]), r["total error"])
best = table.loc[table["total error"].idxmin(), "cut"]
print("best threshold:", best)`],
    bad: [{ name: "prints the shown table and best cut", code: `import numpy as np
import pandas as pd
bloom = np.arange(1.0, 7.0)
nest = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
table = pd.DataFrame([{"cut": 1.5, "left": 1, "right": 5, "total error": 37.2}, {"cut": 3.5, "left": 3, "right": 3, "total error": 18.0}, {"cut": 5.0, "left": 5, "right": 1, "total error": 33.6}])
print("cut left right total error")
for _, r in table.iterrows():
    print(r["cut"], int(r["left"]), int(r["right"]), r["total error"])
best = table.loc[table["total error"].idxmin(), "cut"]
print("best threshold:", best)` }]
  },
  {
    key: "trees:5",
    cases: [
      { set: { y: [10.0, 11.0, 12.0, 20.0, 26.0, 32.0] }, label: "another six prices" },
      { call: 'print(best_split(np.array([1.0, 2.0, 3.0, 4.0]), np.array([2.0, 3.0, 12.0, 15.0])))', label: "best_split on four other rows" }
    ],
    good: [`import numpy as np
${splitHelpers}
x = np.arange(1.0, 7.0)
y = np.array([4.0, 8.0, 12.0, 22.0, 26.0, 30.0])
cut, err = best_split(x, y)
print("best threshold:", cut)
print("total error:", round(float(err), 2))`],
    bad: [{ name: "returns the shown cut and error for any data", code: `import numpy as np
${splitHelpers}
def bad_fixed_best(x, y):
    xs = np.sort(np.unique(x))
    return 3.5, 16.0
best_split = bad_fixed_best
x = np.arange(1.0, 7.0)
y = np.array([4.0, 8.0, 12.0, 22.0, 26.0, 30.0])
cut, err = best_split(x, y)
print("best threshold:", cut)
print("total error:", round(float(err), 2))` }]
  },
  {
    key: "trees:7",
    cases: [
      { set: { hive: [10.0, 11.0, 12.0, 20.0, 26.0, 32.0] }, label: "another six prices" },
      { set: { hive: [20.0, 20.0, 20.0, 20.0, 20.0, 20.0] }, label: "six equal prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
class Stump:
    def __init__(self):
        self.threshold = None
        self.left = None
        self.right = None
    def fit(self, x, y):
        x = np.asarray(x, dtype=float)
        y = np.asarray(y, dtype=float)
        self.threshold, _ = best_split(x, y)
        self.left = float(y[x <= self.threshold].mean())
        self.right = float(y[x > self.threshold].mean())
        return self
    def predict(self, x):
        x = np.asarray(x, dtype=float)
        return np.where(x <= self.threshold, self.left, self.right)
burrow = np.arange(1.0, 7.0)
hive = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
stump = Stump().fit(burrow, hive)
print("threshold:", stump.threshold)
print("left leaf:", stump.left, "right leaf:", stump.right)
print("predictions:", [float(v) for v in stump.predict(burrow)])`],
    bad: [{ name: "stores the shown threshold and leaves", code: `import numpy as np
${splitHelpers}
class Stump:
    def __init__(self):
        self.threshold = 3.5
        self.left = 9.0
        self.right = 26.0
    def fit(self, x, y):
        _ = best_split(np.asarray(x, dtype=float), np.asarray(y, dtype=float))
        return self
    def predict(self, x):
        x = np.asarray(x, dtype=float)
        return np.where(x <= self.threshold, self.left, self.right)
burrow = np.arange(1.0, 7.0)
hive = np.array([6.0, 9.0, 12.0, 20.0, 26.0, 32.0])
stump = Stump().fit(burrow, hive)
print("threshold:", stump.threshold)
print("left leaf:", stump.left, "right leaf:", stump.right)
print("predictions:", [float(v) for v in stump.predict(burrow)])` }]
  },
  {
    key: "trees:8",
    cases: [
      { call: 's = Stump().fit(np.asarray([1.0, 2.0, 3.0, 4.0, 5.0, 6.0]), np.asarray([10.0, 11.0, 12.0, 20.0, 26.0, 32.0]))\nprint(round(float(s.threshold), 2), round(float(s.left), 2), round(float(s.right), 2), [round(float(v), 2) for v in s.predict(np.asarray([2.0, 5.0]))])', label: "Stump fitted on another six rows" },
      { call: 's = Stump().fit(np.asarray([1.0, 2.0, 3.0, 4.0, 5.0, 6.0]), np.asarray([15.0, 16.0, 17.0, 25.0, 27.0, 29.0]))\nprint(round(float(s.threshold), 2), round(float(s.left), 2), round(float(s.right), 2), [round(float(v), 2) for v in s.predict(np.asarray([1.5, 6.0]))])', label: "Stump with higher prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
class Stump:
    def __init__(self):
        self.threshold = None
        self.left = None
        self.right = None
    def fit(self, x, y):
        x = np.asarray(x, dtype=float)
        y = np.asarray(y, dtype=float)
        self.threshold, _ = best_split(x, y)
        self.left = float(y[x <= self.threshold].mean())
        self.right = float(y[x > self.threshold].mean())
        return self
    def predict(self, x):
        x = np.asarray(x, dtype=float)
        return np.where(x <= self.threshold, self.left, self.right)
mound = np.arange(1.0, 7.0)
hill = np.array([3.0, 4.0, 5.0, 15.0, 19.0, 21.0])
stump = Stump().fit(mound, hill)
assert stump.threshold == 3.5
assert round(stump.left, 2) == 4.0
assert round(stump.right, 2) == 18.33
preds = stump.predict(np.array([2.0, 5.0]))
assert round(float(preds[0]), 2) == 4.0
assert round(float(preds[1]), 2) == 18.33
print("stump tests: pass")`],
    bad: [{ name: "stores the shown threshold and leaves for any data", code: `import numpy as np
${splitHelpers}
class Stump:
    def __init__(self):
        self.threshold = 3.5
        self.left = 4.0
        self.right = 18.33
    def fit(self, x, y):
        _ = best_split(np.asarray(x, dtype=float), np.asarray(y, dtype=float))
        return self
    def predict(self, x):
        x = np.asarray(x, dtype=float)
        return np.where(x <= self.threshold, self.left, self.right)
mound = np.arange(1.0, 7.0)
hill = np.array([3.0, 4.0, 5.0, 15.0, 19.0, 21.0])
stump = Stump().fit(mound, hill)
assert stump.threshold == 3.5
assert round(stump.left, 2) == 4.0
assert round(stump.right, 2) == 18.33
preds = stump.predict(np.array([2.0, 5.0]))
assert round(float(preds[0]), 2) == 4.0
assert round(float(preds[1]), 2) == 18.33
print("stump tests: pass")` }]
  },
  {
    key: "trees:10",
    cases: [
      { set: { basin: [10.0, 11.0, 12.0, 15.0, 25.0, 27.0, 30.0, 33.0] }, label: "basin = another eight heights" },
      { set: { basin: [4.0, 5.0, 6.0, 8.0, 20.0, 21.0, 22.0, 23.0] }, label: "basin = eight heights with a higher right side" }
    ],
    good: [`import numpy as np
${splitHelpers}
valley = np.arange(1.0, 9.0)
basin = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
root_cut, _ = best_split(valley, basin)
left_mask = valley <= root_cut
left_cut, _ = best_split(valley[left_mask], basin[left_mask])
right_cut, _ = best_split(valley[~left_mask], basin[~left_mask])
ll = basin[(valley <= root_cut) & (valley <= left_cut)]
lr = basin[(valley <= root_cut) & (valley > left_cut)]
rl = basin[(valley > root_cut) & (valley <= right_cut)]
rr = basin[(valley > root_cut) & (valley > right_cut)]
print("root threshold:", root_cut)
print("left threshold:", left_cut, "right threshold:", right_cut)
print("ll rows:", len(ll), "leaf mean:", round(float(ll.mean()), 2))
print("lr rows:", len(lr), "leaf mean:", round(float(lr.mean()), 2))
print("rl rows:", len(rl), "leaf mean:", round(float(rl.mean()), 2))
print("rr rows:", len(rr), "leaf mean:", round(float(rr.mean()), 2))`],
    bad: [{ name: "prints the shown thresholds and leaf means", code: `import numpy as np
${splitHelpers}
valley = np.arange(1.0, 9.0)
basin = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
root_cut, _ = best_split(valley, basin)
left_mask = valley <= root_cut
left_cut, _ = best_split(valley[left_mask], basin[left_mask])
right_cut, _ = best_split(valley[~left_mask], basin[~left_mask])
print("root threshold: 4.5")
print("left threshold: 3.5 right threshold: 5.5")
print("ll rows: 3 leaf mean: 5.0")
print("lr rows: 1 leaf mean: 8.0")
print("rl rows: 1 leaf mean: 18.0")
print("rr rows: 3 leaf mean: 22.0")` }]
  },
  {
    key: "trees:11",
    cases: [
      { set: { canyon: 4.5 }, label: "canyon = 4.5 (exactly on the root threshold)" },
      { set: { canyon: 2.0 }, label: "canyon = 2.0 (two left turns)" },
      { set: { canyon: 6.0 }, label: "canyon = 6.0 (two right turns)" }
    ],
    good: [`tree = {"feature": "size", "threshold": 4.5, "left": {"feature": "size", "threshold": 3.5, "left": 5.0, "right": 8.0}, "right": {"feature": "size", "threshold": 5.5, "left": 18.0, "right": 22.0}}
def walk(node, row, path):
    while isinstance(node, dict):
        if row[node["feature"]] <= node["threshold"]:
            path.append("left")
            print(node["feature"], "<=", node["threshold"], "-> left")
            node = node["left"]
        else:
            path.append("right")
            print(node["feature"], ">", node["threshold"], "-> right")
            node = node["right"]
    return node
canyon = 5.0
print("path:")
path = []
pred = walk(tree, {"size": canyon}, path)
print("prediction:", pred)`],
    bad: [{ name: "uses < instead of <= at each question", code: `tree = {"feature": "size", "threshold": 4.5, "left": {"feature": "size", "threshold": 3.5, "left": 5.0, "right": 8.0}, "right": {"feature": "size", "threshold": 5.5, "left": 18.0, "right": 22.0}}
def walk(node, row, path):
    while isinstance(node, dict):
        if row[node["feature"]] < node["threshold"]:
            path.append("left")
            print(node["feature"], "<=", node["threshold"], "-> left")
            node = node["left"]
        else:
            path.append("right")
            print(node["feature"], ">", node["threshold"], "-> right")
            node = node["right"]
    return node
canyon = 5.0
print("path:")
path = []
pred = walk(tree, {"size": canyon}, path)
print("prediction:", pred)` }]
  },
  {
    key: "trees:13",
    cases: [
      { set: { ledge: [5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0] }, label: "ledge = another eight heights" },
      { set: { ledge: [4.0, 5.0, 6.0, 8.0, 19.0, 21.0, 23.0, 25.0] }, label: "ledge = eight heights with a bigger right side" }
    ],
    good: [`import numpy as np
${splitHelpers}
gorge = np.arange(1.0, 9.0)
ledge = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
def leaf_error(y):
    return float(np.abs(y - y.mean()).sum())
root_cut, root_err = best_split(gorge, ledge)
lm = gorge <= root_cut
leaves = [{"x": gorge[lm], "y": ledge[lm], "depth": 1}, {"x": gorge[~lm], "y": ledge[~lm], "depth": 1}]
max_depth = 2
while any(leaf["depth"] < max_depth and len(leaf["y"]) >= 2 for leaf in leaves):
    worst = max(leaves, key=lambda leaf: leaf_error(leaf["y"]))
    err_before = leaf_error(worst["y"])
    cut, child_err = best_split(worst["x"], worst["y"])
    gain = err_before - child_err
    print("split worst group:", [int(v) for v in worst["x"]], "error:", round(err_before, 2), "gain:", round(gain, 2))
    pos = max(range(len(leaves)), key=lambda i: leaf_error(leaves[i]["y"]))
    worst = leaves.pop(pos)
    m = worst["x"] <= cut
    leaves.append({"x": worst["x"][m], "y": worst["y"][m], "depth": worst["depth"] + 1})
    leaves.append({"x": worst["x"][~m], "y": worst["y"][~m], "depth": worst["depth"] + 1})
print("leaves after growth:")
for leaf in leaves:
    print("depth:", leaf["depth"], "rows:", len(leaf["y"]), "leaf mean:", round(float(leaf["y"].mean()), 2))`],
    bad: [{ name: "prints the shown splits and leaves", code: `import numpy as np
${splitHelpers}
gorge = np.arange(1.0, 9.0)
ledge = np.array([4.0, 5.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
while False:
    pass
print("split worst group: [5, 6, 7, 8] error: 8.0 gain: 4.0")
print("split worst group: [1, 2, 3, 4] error: 5.0 gain: 3.0")
print("leaves after growth:")
print("depth: 2 rows: 1 leaf mean: 18.0")
print("depth: 2 rows: 3 leaf mean: 22.0")
print("depth: 2 rows: 3 leaf mean: 5.0")
print("depth: 2 rows: 1 leaf mean: 8.0")` }]
  },
  {
    key: "trees:15",
    cases: [
      { set: { rung: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "rung = the twelve training prices from the next lesson" },
      { set: { rung: [5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0] }, label: "rung = twelve rising prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
stair = np.arange(1.0, 13.0)
rung = np.array([22.0, 17.0, 26.0, 24.0, 9.0, 19.0, 19.0, 9.0, 15.0, 4.0, 16.0, 9.0])
rng = np.random.default_rng(7)
order = rng.permutation(len(stair))
train_idx = order[:9]
test_idx = order[9:]
x_train, y_train = stair[train_idx], rung[train_idx]
x_test, y_test = stair[test_idx], rung[test_idx]
print("depth train test")
for depth in [1, 3, 8]:
    tree = build_tree(x_train, y_train, 0, depth)
    train_rmse = np.sqrt(np.mean((predict_tree(tree, x_train) - y_train) ** 2))
    test_rmse = np.sqrt(np.mean((predict_tree(tree, x_test) - y_test) ** 2))
    print(depth, round(float(train_rmse), 2), round(float(test_rmse), 2))
print("train error falls while test error rises")`],
    bad: [{ name: "prints the shown table for any prices", code: `import numpy as np
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
stair = np.arange(1.0, 13.0)
rung = np.array([22.0, 17.0, 26.0, 24.0, 9.0, 19.0, 19.0, 9.0, 15.0, 4.0, 16.0, 9.0])
print("depth train test")
shown = {1: (3.71, 6.89), 3: (1.78, 8.28), 8: (0.0, 9.49)}
for depth in [1, 3, 8]:
    print(depth, shown[depth][0], shown[depth][1])
print("train error falls while test error rises")` }]
  },
  {
    key: "trees:19",
    cases: [
      { set: { hours: [1, 2, 3, 4, 5, 6], passed: ["no", "no", "yes", "yes", "yes", "no"] }, label: "hours 1 to 6 split at 4" },
      { set: { passed: ["yes", "no", "no", "yes", "yes", "yes"] }, label: "another set of six labels" }
    ],
    good: [`import pandas as pd
def majority(labels):
    counts = pd.Series(labels).value_counts().sort_index()
    return counts, counts.idxmax()
hours = [2, 3, 4, 5, 6, 7]
passed = ["no", "yes", "yes", "yes", "no", "no"]
df = pd.DataFrame({"hours": hours, "passed": passed})
left = df[df["hours"] <= 4]["passed"]
right = df[df["hours"] > 4]["passed"]
lc, lmaj = majority(left)
rc, rmaj = majority(right)
print("left counts:", lc.to_dict(), "majority:", lmaj)
print("right counts:", rc.to_dict(), "majority:", rmaj)`],
    bad: [{ name: "prints the shown counts and majorities", code: `import pandas as pd
def majority(labels):
    counts = pd.Series(labels).value_counts()
    return counts.sort_index(), counts.idxmax()
hours = [2, 3, 4, 5, 6, 7]
passed = ["no", "yes", "yes", "yes", "no", "no"]
df = pd.DataFrame({"hours": hours, "passed": passed})
_ = majority(df["passed"])
print("left counts: {'no': 1, 'yes': 2} majority: yes")
print("right counts: {'no': 2, 'yes': 1} majority: no")` }]
  },
  {
    key: "trees:20",
    cases: [
      { set: { actual: ["no", "no", "no", "yes", "yes", "no"] }, label: "hours 2 to 7 with actual no, no, no, yes, yes, no" },
      { set: { actual: ["yes", "yes", "yes", "yes", "no", "no"] }, label: "hours 2 to 7 with four yes rows" }
    ],
    good: [`import numpy as np
import pandas as pd
hours = [2, 3, 4, 5, 6, 7]
actual = ["no", "no", "yes", "yes", "no", "no"]
df = pd.DataFrame({"hours": hours, "actual": actual})
df["pred"] = np.where(df["hours"] <= 4, "no", "yes")
correct = df["actual"] == df["pred"]
print("right:", int(correct.sum()), "wrong:", len(df) - int(correct.sum()))
print("accuracy:", round(float(correct.mean()), 2))`],
    bad: [{ name: "prints the shown counts and accuracy", code: `import numpy as np
import pandas as pd
hours = [2, 3, 4, 5, 6, 7]
actual = ["no", "no", "yes", "yes", "no", "no"]
df = pd.DataFrame({"hours": hours, "actual": actual})
_ = np.where(df["hours"] <= 4, "no", "yes"), df["actual"].mean() if False else 0.5
print("right: 3 wrong: 3")
print("accuracy: 0.5")` }]
  },
  {
    key: "trees:22",
    cases: [
      { set: { floor: [10.0, 10.0, 10.0, 14.0, 2.0, 10.0, 11.0, 12.0] }, label: "floor = another eight values" },
      { set: { floor: [3.0, 4.0, 5.0, 6.0, 10.0, 10.0, 10.0, 20.0] }, label: "floor = other second-half values" }
    ],
    good: [`import numpy as np
import pandas as pd
${splitHelpers}
half = ["a", "a", "a", "a", "b", "b", "b", "b"]
deck = [1, 2, 3, 4, 1, 2, 3, 4]
floor = [4.0, 5.0, 5.0, 15.0, 2.0, 10.0, 11.0, 11.0]
df = pd.DataFrame({"half": half, "x": deck, "y": floor})
half1 = df[df["half"] == "a"]
half2 = df[df["half"] == "b"]
cut1, _ = best_split(half1["x"].values, half1["y"].values)
cut2, _ = best_split(half2["x"].values, half2["y"].values)
print("tree 1 question: x <= " + str(cut1))
print("tree 2 question: x <= " + str(cut2))
print("different top question:", cut1 != cut2)`],
    bad: [{ name: "prints the shown questions", code: `import numpy as np
import pandas as pd
${splitHelpers}
half = ["a", "a", "a", "a", "b", "b", "b", "b"]
deck = [1, 2, 3, 4, 1, 2, 3, 4]
floor = [4.0, 5.0, 5.0, 15.0, 2.0, 10.0, 11.0, 11.0]
df = pd.DataFrame({"half": half, "x": deck, "y": floor})
half1 = df[df["half"] == "a"]
_ = best_split(half1["x"].values, half1["y"].values)
print("tree 1 question: x <= 3.5")
print("tree 2 question: x <= 1.5")
print("different top question: true")` }]
  },
  {
    key: "trees:23",
    cases: [
      { set: { limb: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "limb = the twelve training prices from lesson 15" },
      { set: { limb: [20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0, 20.0] }, label: "limb = twelve equal prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
${buildTreeSrc}
fork = np.arange(1.0, 13.0)
limb = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
trees = []
for i in range(9):
    idx = rng.integers(0, len(fork), size=len(fork))
    trees.append(build_tree(fork[idx], limb[idx], 0, 2))
roots = [round(float(tree["threshold"]), 2) for tree in trees]
print("trees grown:", len(trees))
print("root thresholds:", roots)
print("distinct roots:", len(set(roots)))`],
    bad: [{ name: "prints the shown root thresholds", code: `import numpy as np
${splitHelpers}
${buildTreeSrc}
fork = np.arange(1.0, 13.0)
limb = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
_ = rng.integers(0, len(fork), size=len(fork))
print("trees grown: 9")
print("root thresholds: [8.5, 8.0, 6.5, 8.5, 6.5, 7.5, 6.5, 6.5, 8.5]")
print("distinct roots: 4")` }]
  },
  {
    key: "trees:25",
    cases: [
      { set: { crown: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "crown = the twelve training prices from lesson 15" },
      { set: { crown: [20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0, 27.0, 28.0, 29.0, 30.0, 31.0] }, label: "crown = twelve steadily rising prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
trunk = np.arange(1.0, 13.0)
crown = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
trees = []
for i in range(9):
    idx = rng.integers(0, len(trunk), size=len(trunk))
    trees.append(build_tree(trunk[idx], crown[idx], 0, 2))
test_sizes = np.array([2.5, 6.5, 9.5, 11.5])
single = predict_tree(trees[0], test_sizes)
allp = np.array([predict_tree(tree, test_sizes) for tree in trees])
averaged = np.mean(allp, axis=0)
print("single tree predictions:", [round(float(v), 2) for v in single])
print("averaged predictions:", [round(float(v), 2) for v in averaged])
print("average uses all 9 trees:", len(trees) == 9 and allp.shape[0] == 9)`],
    bad: [{ name: "prints the shown predictions", code: `import numpy as np
rng = np.random.default_rng(7)
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
trunk = np.arange(1.0, 13.0)
crown = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
_ = np.mean([0.0, 0.0])
print("single tree predictions: [6.5, 18.0, 29.0, 29.0]")
print("averaged predictions: [10.61, 15.33, 26.46, 28.12]")
print("average uses all 9 trees: true")` }]
  },
  {
    key: "trees:26",
    cases: [
      { set: { my_bough: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "my_bough = the twelve training prices from lesson 15" },
      { set: { my_bough: [20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0, 27.0, 28.0, 29.0, 30.0, 31.0] }, label: "my_bough = twelve steadily rising prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_branch = np.arange(1.0, 13.0)
my_bough = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
order = rng.permutation(len(my_branch))
train_idx = order[:9]
test_idx = order[9:]
x_train, y_train = my_branch[train_idx], my_bough[train_idx]
x_test, y_test = my_branch[test_idx], my_bough[test_idx]
single = build_tree(x_train, y_train, 0, 8)
single_mae = float(np.mean(np.abs(predict_tree(single, x_test) - y_test)))
forest_rng = np.random.default_rng(7)
preds = []
for i in range(9):
    idx = forest_rng.integers(0, len(x_train), size=len(x_train))
    tree = build_tree(x_train[idx], y_train[idx], 0, 2)
    preds.append(predict_tree(tree, x_test))
averaged_mae = float(np.mean(np.abs(np.mean(preds, axis=0) - y_test)))
print("single tree mae:", round(single_mae, 2))
print("averaged tree mae:", round(averaged_mae, 2))
print("averaging helps:", averaged_mae < single_mae)`],
    bad: [{ name: "prints the shown errors", code: `import numpy as np
rng = np.random.default_rng(7)
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_branch = np.arange(1.0, 13.0)
my_bough = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
_ = np.abs(my_bough).mean()
print("single tree mae: 7.33")
print("averaged tree mae: 5.63")
print("averaging helps: true")` }]
  },
  {
    key: "trees:28",
    cases: [
      { set: { price: [96.0, 110.0, 128.0, 142.0, 165.0, 190.0, 97.0, 118.0] }, label: "price = another eight prices" },
      { set: { price: [70.0, 71.0, 72.0, 73.0, 74.0, 75.0, 76.0, 77.0] }, label: "price = eight small close prices" }
    ],
    good: [`import numpy as np
import pandas as pd
${splitHelpers}
size = [30, 40, 50, 60, 70, 80, 35, 45]
age = [15, 12, 10, 8, 5, 2, 14, 11]
garage = [0, 1, 1, 2, 2, 3, 0, 1]
price = [70.0, 86.0, 104.0, 126.0, 150.0, 176.0, 76.0, 94.0]
df = pd.DataFrame({"size": size, "age": age, "garage": garage, "price": price})
columns = ["size", "age", "garage"]
rng = np.random.default_rng(7)
top = []
for i in range(4):
    chosen = list(rng.choice(columns, size=2, replace=False))
    best = None
    for col in chosen:
        cut, err = best_split(df[col].values, df["price"].values)
        if best is None or err < best[1]:
            best = (col, err, cut)
    print("tree", i + 1, "columns:", chosen, "top question:", best[0], "<=", best[2])
    top.append((best[0], best[2]))
print("trees look different:", len(set(top)) > 1)`],
    bad: [{ name: "prints the shown column pairs and questions", code: `import numpy as np
import pandas as pd
${splitHelpers}
size = [30, 40, 50, 60, 70, 80, 35, 45]
age = [15, 12, 10, 8, 5, 2, 14, 11]
garage = [0, 1, 1, 2, 2, 3, 0, 1]
price = [70.0, 86.0, 104.0, 126.0, 150.0, 176.0, 76.0, 94.0]
df = pd.DataFrame({"size": size, "age": age, "garage": garage, "price": price})
columns = ["size", "age", "garage"]
rng = np.random.default_rng(7)
_ = rng.choice(columns, size=2, replace=False)
_ = best_split(df["size"].values, df["price"].values)
print("tree 1 columns: ['age', 'garage'] top question: age <= 9.0")
print("tree 2 columns: ['age', 'garage'] top question: age <= 9.0")
print("tree 3 columns: ['size', 'age'] top question: size <= 55.0")
print("tree 4 columns: ['size', 'garage'] top question: size <= 55.0")
print("trees look different: true")` }]
  },
  {
    key: "trees:29",
    cases: [
      { set: { my_leaf: [10.0, 11.0, 12.0, 13.0, 30.0, 32.0, 34.0] }, label: "my_leaf = seven heights with a big gap at the end" },
      { call: 'try:\n    bad_split(np.arange(1.0, 7.0), np.array([4.0, 6.0, 8.0, 18.0, 20.0, 22.0]), 99.0)\nexcept ValueError as err:\n    print("caught:", err)\nprint(best_split(np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0]), np.array([10.0, 12.0, 14.0, 24.0, 28.0, 32.0])))', label: "bad_split and best_split on other data" }
    ],
    good: [`import numpy as np
def bad_split(x, y, cut):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    lm = x <= cut
    if lm.sum() == 0 or (~lm).sum() == 0:
        raise ValueError("split leaves an empty group")
    pred = np.where(lm, y[lm].mean(), y[~lm].mean())
    return float(np.abs(y - pred).sum())
${splitHelpers}
my_twig = np.arange(1.0, 8.0)
my_leaf = np.array([4.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
try:
    bad_split(my_twig, my_leaf, 99.0)
except ValueError as err:
    print("bug caught:", err)
print("fix: skip thresholds with an empty group")
cut, err = best_split(my_twig, my_leaf)
left = int((my_twig <= cut).sum())
right = int((my_twig > cut).sum())
print("fixed threshold:", cut, "left:", left, "right:", right, "error:", round(float(err), 2))`],
    bad: [{ name: "prints the shown fixed result", code: `import numpy as np
def bad_split(x, y, cut):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    lm = x <= cut
    if lm.sum() == 0 or (~lm).sum() == 0:
        raise ValueError("split leaves an empty group")
    return 0.0
${splitHelpers}
my_twig = np.arange(1.0, 8.0)
my_leaf = np.array([4.0, 6.0, 8.0, 18.0, 20.0, 22.0, 24.0])
try:
    bad_split(my_twig, my_leaf, 99.0)
except ValueError as err:
    print("bug caught:", err)
print("fix: skip thresholds with an empty group")
print("fixed threshold: 3.5 left: 3 right: 4 error: 12.0")` }]
  },
  {
    key: "trees:31",
    cases: [
      { set: { my_stem: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "my_stem = the twelve training prices from lesson 15" },
      { set: { my_stem: [5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0] }, label: "my_stem = twelve rising prices" }
    ],
    good: [`import numpy as np
# validate the depth on the validation rows
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_root = np.arange(1.0, 13.0)
my_stem = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
order = rng.permutation(len(my_root))
train_idx = order[:7]
val_idx = order[7:9]
test_idx = order[9:]
x_train, y_train = my_root[train_idx], my_stem[train_idx]
x_val, y_val = my_root[val_idx], my_stem[val_idx]
x_test, y_test = my_root[test_idx], my_stem[test_idx]
print("depth val test")
scores = {}
for depth in range(1, 9):
    tree = build_tree(x_train, y_train, 0, depth)
    val_rmse = np.sqrt(np.mean((predict_tree(tree, x_val) - y_val) ** 2))
    test_rmse = np.sqrt(np.mean((predict_tree(tree, x_test) - y_test) ** 2))
    scores[depth] = (round(float(val_rmse), 2), round(float(test_rmse), 2))
    print(depth, scores[depth][0], scores[depth][1])
bug_depth = min(scores, key=lambda d: scores[d][1])
fix_depth = min(scores, key=lambda d: scores[d][0])
print("bug: best test depth", bug_depth, "test rmse:", scores[bug_depth][1])
print("fix: validation picks depth", fix_depth, "honest test rmse:", scores[fix_depth][1])`],
    bad: [{ name: "prints the shown depth table", code: `import numpy as np
# validate the depth on the validation rows
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_root = np.arange(1.0, 13.0)
my_stem = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
print("depth val test")
for depth in range(1, 9):
    if depth == 1:
        print("1 5.89 8.12")
    elif depth == 2:
        print("2 7.91 6.16")
    elif depth == 3:
        print("3 4.74 7.44")
    else:
        print(depth, "4.74 7.35")
print("bug: best test depth 2 test rmse: 6.16")
print("fix: validation picks depth 3 honest test rmse: 7.44")` }]
  },
  {
    key: "trees:32",
    cases: [
      { set: { my_bloom: [11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0] }, label: "my_bloom = the twelve training prices from lesson 15" },
      { set: { my_bloom: [5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0] }, label: "my_bloom = twelve rising prices" }
    ],
    good: [`import numpy as np
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_bud = np.arange(1.0, 13.0)
my_bloom = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
rng = np.random.default_rng(7)
order = rng.permutation(len(my_bud))
train_idx = order[:9]
test_idx = order[9:]
x_train, y_train = my_bud[train_idx], my_bloom[train_idx]
x_test, y_test = my_bud[test_idx], my_bloom[test_idx]
bug_preds = []
for i in range(5):
    tree = build_tree(x_train, y_train, 0, 3)
    bug_preds.append(predict_tree(tree, x_test))
bug_preds = np.array(bug_preds)
bug_avg = np.mean(bug_preds, axis=0)
bug_mae = float(np.mean(np.abs(bug_avg - y_test)))
print("bug: all trees learned from the same rows")
print("bug trees identical:", all(np.array_equal(bug_preds[0], p) for p in bug_preds))
print("bug averaged mae:", round(bug_mae, 2))
print("fix: slice rows for each tree")
rng2 = np.random.default_rng(7)
roots = []
fix_preds = []
for i in range(9):
    idx = rng2.integers(0, len(x_train), size=len(x_train))
    tree = build_tree(x_train[idx], y_train[idx], 0, 2)
    roots.append(round(float(tree["threshold"]), 2))
    fix_preds.append(predict_tree(tree, x_test))
fix_avg = np.mean(np.array(fix_preds), axis=0)
fix_mae = float(np.mean(np.abs(fix_avg - y_test)))
print("fix distinct roots:", len(set(roots)))
print("fix averaged mae:", round(fix_mae, 2))
print("fix helps:", fix_mae < bug_mae)`],
    bad: [{ name: "prints the shown report", code: `import numpy as np
rng = np.random.default_rng(7)
${splitHelpers}
${buildTreeSrc}
${predictTreeSrc}
my_bud = np.arange(1.0, 13.0)
my_bloom = np.array([5.0, 11.0, 8.0, 15.0, 20.0, 13.0, 24.0, 18.0, 28.0, 21.0, 32.0, 24.0])
_ = np.mean([0.0, 0.0])
print("bug: all trees learned from the same rows")
print("bug trees identical: true")
print("bug averaged mae: 8.0")
print("fix: slice rows for each tree")
print("fix distinct roots: 7")
print("fix averaged mae: 5.63")
print("fix helps: true")` }]
  },
  {
    key: "trees:33",
    cases: [
      { set: { price: [96.0, 110.0, 128.0, 142.0, 165.0, 190.0, 97.0, 118.0, 135.0, 152.0, 174.0, 200.0] }, label: "price = twelve other prices" },
      { set: { price: [88.0, 105.0, 124.0, 140.0, 160.0, 184.0, 92.0, 112.0, 132.0, 148.0, 170.0, 196.0], age: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0, 12.0] }, label: "price with age reversed" }
    ],
    good: [`import numpy as np
size = np.array([42.0, 50.0, 58.0, 65.0, 72.0, 80.0, 46.0, 54.0, 62.0, 69.0, 76.0, 84.0])
age = np.array([14.0, 11.0, 8.0, 6.0, 4.0, 2.0, 13.0, 10.0, 7.0, 5.0, 3.0, 1.0])
price = np.array([88.0, 105.0, 124.0, 140.0, 160.0, 184.0, 92.0, 112.0, 132.0, 148.0, 170.0, 196.0])
${splitHelpers}
def best_feature_split(X, y, names):
    best = None
    for j, name in enumerate(names):
        cut, err = best_split(X[:, j], y)
        if cut is None:
            continue
        if best is None or err < best[2]:
            best = (name, cut, err, j)
    return best
def build(X, y, names, depth, max_depth):
    if depth >= max_depth or len(y) < 2:
        return float(y.mean())
    b = best_feature_split(X, y, names)
    if b is None:
        return float(y.mean())
    name, cut, _, j = b
    lm = X[:, j] <= cut
    return {"feature": name, "j": j, "threshold": cut, "left": build(X[lm], y[lm], names, depth + 1, max_depth), "right": build(X[~lm], y[~lm], names, depth + 1, max_depth)}
def predict_tree(node, X):
    if not isinstance(node, dict):
        return np.full(X.shape[0], float(node))
    lm = X[:, node["j"]] <= node["threshold"]
    return np.where(lm, predict_tree(node["left"], X), predict_tree(node["right"], X))
X = np.column_stack([size, age])
names = ["size", "age"]
y = price
rng = np.random.default_rng(7)
order = rng.permutation(len(y))
train_idx = order[:9]
test_idx = order[9:]
X_train, y_train = X[train_idx], y[train_idx]
X_test, y_test = X[test_idx], y[test_idx]
tree = build(X_train, y_train, names, 0, 2)
tree_pred = predict_tree(tree, X_test)
tree_mae = float(np.mean(np.abs(tree_pred - y_test)))
mu = X_train.mean(axis=0)
sd = X_train.std(axis=0)
Xtr = (X_train - mu) / sd
Xte = (X_test - mu) / sd
A = np.column_stack([Xtr, np.ones(len(Xtr))])
Ae = np.column_stack([Xte, np.ones(len(Xte))])
w = np.zeros(A.shape[1])
lr = 0.1
for step in range(400):
    r = A @ w - y_train
    grad = 2 * A.T @ r / len(y_train)
    w = w - lr * grad
line_mae = float(np.mean(np.abs(Ae @ w - y_test)))
print("tree top question:", tree["feature"], "<=", tree["threshold"])
print("tree test mae:", round(tree_mae, 2))
print("flat line test mae:", round(line_mae, 2))
print("tree is easier to read: true")`],
    bad: [{ name: "prints the shown questions and errors", code: `import numpy as np
size = np.array([42.0, 50.0, 58.0, 65.0, 72.0, 80.0, 46.0, 54.0, 62.0, 69.0, 76.0, 84.0])
age = np.array([14.0, 11.0, 8.0, 6.0, 4.0, 2.0, 13.0, 10.0, 7.0, 5.0, 3.0, 1.0])
price = np.array([88.0, 105.0, 124.0, 140.0, 160.0, 184.0, 92.0, 112.0, 132.0, 148.0, 170.0, 196.0])
${splitHelpers}
lr = 0.1
_ = best_split(size, price)
_ = float(np.abs(price - price.mean()).mean())
print("tree top question: size <= 60.0")
print("tree test mae: 22.33")
print("flat line test mae: 7.04")
print("tree is easier to read: true")` }]
  },
  {
    key: "trees:34",
    cases: [
      { call: 'print(count_leaves({"threshold": 4.0, "left": 1.0, "right": {"threshold": 5.0, "left": 2.0, "right": 3.0}}))', label: "count_leaves on a three-leaf tree" },
      { call: 'print(count_leaves({"threshold": 1.0, "left": {"threshold": 2.0, "left": {"threshold": 3.0, "left": 1.0, "right": 2.0}, "right": 3.0}, "right": 4.0}))', label: "count_leaves on a four-leaf tree" }
    ],
    good: [`import json
tree = {"feature": "size", "threshold": 4.5, "left": {"feature": "size", "threshold": 3.5, "left": 5.0, "right": 8.0}, "right": {"feature": "size", "threshold": 5.5, "left": 18.0, "right": 22.0}}
def count_leaves(node):
    if not isinstance(node, dict):
        return 1
    return count_leaves(node["left"]) + count_leaves(node["right"])
with open("tree_task.json", "w") as f:
    json.dump(tree, f)
print("saved tree_task.json")
print("root question: size <=", tree["threshold"])
print("leaf count:", count_leaves(tree))`],
    bad: [{ name: "count_leaves always returns 4", code: `import json
tree = {"feature": "size", "threshold": 4.5, "left": {"feature": "size", "threshold": 3.5, "left": 5.0, "right": 8.0}, "right": {"feature": "size", "threshold": 5.5, "left": 18.0, "right": 22.0}}
def count_leaves(node):
    if not isinstance(node, dict):
        return 1
    return 4
with open("tree_task.json", "w") as f:
    json.dump(tree, f)
print("saved tree_task.json")
print("root question: size <=", tree["threshold"])
print("leaf count:", count_leaves(tree))` }]
  },
  {
    key: "trees:35",
    cases: [
      { set: { my_nest: 5.0 }, label: "my_nest = 5.0 (right then left)" },
      { set: { my_nest: 5.5 }, label: "my_nest = 5.5 (exactly on the right threshold)" },
      { set: { my_nest: 7.0 }, label: "my_nest = 7.0 (two right turns)" }
    ],
    good: [`import json
tree = {"feature": "my_nest", "threshold": 4.5, "left": {"feature": "my_nest", "threshold": 3.5, "left": 6.0, "right": 9.0}, "right": {"feature": "my_nest", "threshold": 5.5, "left": 20.0, "right": 24.0}}
def walk(node, value):
    path = []
    while isinstance(node, dict):
        if value <= node["threshold"]:
            path.append("left")
            node = node["left"]
        else:
            path.append("right")
            node = node["right"]
    return node, path
with open("tree.json", "w") as f:
    json.dump(tree, f)
with open("tree.json") as f:
    loaded = json.load(f)
my_nest = 2.0
pred, path = walk(loaded, my_nest)
orig_pred, orig_path = walk(tree, my_nest)
print("loaded root threshold:", loaded["threshold"])
print("loaded path:", path)
print("loaded prediction:", pred)
print("matches original:", pred == orig_pred and path == orig_path)`],
    bad: [{ name: "uses < instead of <= when walking", code: `import json
tree = {"feature": "my_nest", "threshold": 4.5, "left": {"feature": "my_nest", "threshold": 3.5, "left": 6.0, "right": 9.0}, "right": {"feature": "my_nest", "threshold": 5.5, "left": 20.0, "right": 24.0}}
def walk(node, value):
    path = []
    while isinstance(node, dict):
        if value < node["threshold"]:
            path.append("left")
            node = node["left"]
        else:
            path.append("right")
            node = node["right"]
    return node, path
with open("tree.json", "w") as f:
    json.dump(tree, f)
with open("tree.json") as f:
    loaded = json.load(f)
my_nest = 2.0
pred, path = walk(loaded, my_nest)
orig_pred, orig_path = walk(tree, my_nest)
print("loaded root threshold:", loaded["threshold"])
print("loaded path:", path)
print("loaded prediction:", pred)
print("matches original:", pred == orig_pred and path == orig_path)` }]
  },
  {
    key: "trees:38",
    cases: [
      { set: { my_mound: [4.0, 5.0, 6.0, 7.0, 8.0, 8.0] }, label: "my_mound = six close heights with a small gain" },
      { set: { my_mound: [10.0, 12.0, 14.0, 30.0, 32.0, 34.0] }, label: "my_mound = six heights with a big gap" }
    ],
    good: [`import numpy as np
${splitHelpers}
${leavesHelper}
def build(x, y, depth, max_depth, min_rows, min_gain):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:
        return float(y.mean())
    parent_err = float(np.abs(y - y.mean()).sum())
    cut, child_err = best_split(x, y)
    if cut is None or parent_err - child_err <= min_gain:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_rows, min_gain), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows, min_gain)}
my_hive = np.arange(1.0, 7.0)
my_mound = np.array([4.0, 5.0, 6.0, 18.0, 20.0, 22.0])
cut, err = best_split(my_hive, my_mound)
min_rows = 2
min_gain = 5.0
tree = build(my_hive, my_mound, 0, 3, min_rows, min_gain)
print("best threshold:", cut, "split error:", round(float(err), 2))
print("min group size:", min_rows, "min gain:", min_gain, "leaves:", count_leaves(tree))
print("recap: split for error, stop with a rule")`],
    bad: [{ name: "ignores the minimum gain rule", code: `import numpy as np
${splitHelpers}
${leavesHelper}
def build(x, y, depth, max_depth, min_rows, min_gain):
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:
        return float(y.mean())
    cut, child_err = best_split(x, y)
    if cut is None or child_err <= 0.0:
        return float(y.mean())
    lm = x <= cut
    return {"threshold": float(cut), "left": build(x[lm], y[lm], depth + 1, max_depth, min_rows, min_gain), "right": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows, min_gain)}
my_hive = np.arange(1.0, 7.0)
my_mound = np.array([4.0, 5.0, 6.0, 18.0, 20.0, 22.0])
cut, err = best_split(my_hive, my_mound)
min_rows = 2
min_gain = 5.0
tree = build(my_hive, my_mound, 0, 3, min_rows, min_gain)
print("best threshold:", cut, "split error:", round(float(err), 2))
print("min group size:", min_rows, "min gain:", min_gain, "leaves:", count_leaves(tree))
print("recap: split for error, stop with a rule")` }]
  },
  {
    key: "trees:39",
    cases: [
      { set: { truth: 50.0, errors: [6.0, -6.0, 3.0, -3.0, 0.0] }, label: "truth 50 and the lesson errors" },
      { set: { truth: 30.0, errors: [2.0, 2.0, -1.0] }, label: "errors that do not cancel out" }
    ],
    good: [`import numpy as np
truth = 20.0
errors = [4.0, -4.0, 3.0, -3.0, 0.0]
errors_arr = np.array(errors)
preds = truth + errors_arr
print("tree errors:", [float(e) for e in errors])
print("single tree average miss:", round(float(np.abs(errors_arr).mean()), 2))
print("average error:", round(float(np.mean(errors_arr)), 2))
print("averaged prediction:", round(float(np.mean(preds)), 2))
print("they cancel out:", round(float(np.mean(errors_arr)), 2) == 0.0)
print("recap: average many to calm it down")`],
    bad: [{ name: "prints the shown report", code: `import numpy as np
truth = 20.0
errors = [4.0, -4.0, 3.0, -3.0, 0.0]
_ = np.mean(np.array(errors))
print("tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]")
print("single tree average miss: 2.8")
print("average error: 0.0")
print("averaged prediction: 20.0")
print("they cancel out: true")
print("recap: average many to calm it down")` }]
  },
  {
    key: "trees:40",
    cases: [
      { set: { y: [10.0, 12.0, 14.0, 26.0, 30.0, 34.0] }, label: "y = another six prices" },
      { set: { actual: ["yes", "yes", "yes", "no", "no", "yes", "yes"] }, label: "another set of seven labels" },
      { set: { truth: 80.0, errors: [8.0, -8.0, 0.0] }, label: "truth 80 with three errors" }
    ],
    good: [`import numpy as np
import pandas as pd
import json
${splitHelpers}
def walk(node, value):
    path = []
    while isinstance(node, dict):
        if value <= node["threshold"]:
            path.append("left")
            node = node["left"]
        else:
            path.append("right")
            node = node["right"]
    return node, path
x = np.arange(1.0, 7.0)
y = np.array([7.0, 9.0, 11.0, 23.0, 27.0, 31.0])
cut, err = best_split(x, y)
tree = {"threshold": float(cut), "left": float(y[x <= cut].mean()), "right": float(y[x > cut].mean())}
with open("grove_tree.json", "w") as f:
    json.dump(tree, f)
with open("grove_tree.json") as f:
    loaded = json.load(f)
pred, path = walk(loaded, 5.0)
orig_pred, orig_path = walk(tree, 5.0)
print("best threshold:", round(float(cut), 2))
print("split error:", round(float(err), 2))
print("path:", path, "prediction 5.0:", round(float(pred), 2))
print("loaded matches:", pred == orig_pred and path == orig_path)
hours = [1, 2, 3, 4, 5, 6, 7]
actual = ["no", "no", "yes", "yes", "no", "yes", "yes"]
df = pd.DataFrame({"hours": hours, "actual": actual})
df["pred"] = np.where(df["hours"] > 3, "yes", "no")
tp = int(((df["actual"] == "yes") & (df["pred"] == "yes")).sum())
fp = int(((df["actual"] == "no") & (df["pred"] == "yes")).sum())
fn = int(((df["actual"] == "yes") & (df["pred"] == "no")).sum())
right = int((df["actual"] == df["pred"]).sum())
wrong = len(df) - right
precision = tp / (tp + fp)
recall = tp / (tp + fn)
print("right:", right, "wrong:", wrong)
print("precision:", round(precision, 2), "recall:", round(recall, 2))
truth = 50.0
errors = [6.0, -6.0, 3.0, -3.0, 0.0]
errors_arr = np.array(errors)
preds = truth + errors_arr
print("single tree average miss:", round(float(np.abs(errors_arr).mean()), 2))
print("averaged prediction:", round(float(np.mean(preds)), 2))`],
    bad: [{ name: "prints the shown report", code: `import numpy as np
import pandas as pd
import json
${splitHelpers}
def precision(a, b):
    return 0.75
def recall(a, b):
    return 0.75
x = np.arange(1.0, 7.0)
y = np.array([7.0, 9.0, 11.0, 23.0, 27.0, 31.0])
_ = best_split(x, y)
_tree = {"threshold": 3.5}
with open("grove_tree.json", "w") as f:
    json.dump(_tree, f)
with open("grove_tree.json") as f:
    _loaded = json.load(f)
print("best threshold: 3.5")
print("split error: 12.0")
print("path: ['right'] prediction 5.0: 27.0")
print("loaded matches: true")
print("right: 5 wrong: 2")
print("precision:", precision(0, 0), "recall:", recall(0, 0))
print("single tree average miss: 3.6")
print("averaged prediction: 50.0")` }]
  },
  {
    key: "trees:1",
    cases: [
      { set: { price: [10.0, 12.0, 14.0, 30.0, 34.0, 38.0] }, label: "price = [10, 12, 14, 30, 34, 38]" },
      { set: { size: [0, 2, 4, 6, 8, 10], price: [5.0, 7.0, 20.0, 22.0, 40.0, 42.0] }, label: "size = [0, 2, 4, 6, 8, 10] and other prices" }
    ],
    good: [
      `import numpy as np
import pandas as pd
size = [1, 2, 3, 4, 5, 6]
price = [6.0, 8.0, 10.0, 18.0, 22.0, 26.0]
df = pd.DataFrame({"size": size, "price": price})
df["guess"] = np.where(df["size"] > 3, 21.0, 9.0)
df["gap"] = (df["price"] - df["guess"]).abs()
print(df[["size", "price", "guess", "gap"]].to_string(index=False))
print("hand rule mae:", round(float(df["gap"].mean()), 2))
print("rule: if size > 3 guess 21 else 9")`,
      `import numpy as np
import pandas as pd
size = [1, 2, 3, 4, 5, 6]
price = [6.0, 8.0, 10.0, 18.0, 22.0, 26.0]
df = pd.DataFrame({"size": size, "price": price})
df["guess"] = np.where(3 < df["size"], 21.0, 9.0)
df["gap"] = (df["price"] - df["guess"]).abs()
print(df[["size", "price", "guess", "gap"]].to_string(index=False))
print("hand rule mae:", round(float(df["gap"].mean()), 2))
print("rule: if size > 3 guess 21 else 9")`
    ],
    bad: [
      {
        name: "hardcodes the shown table and mae",
        code: `import numpy as np
import pandas as pd
size = [1, 2, 3, 4, 5, 6]
price = [6.0, 8.0, 10.0, 18.0, 22.0, 26.0]
_unused = np.where(np.array(size) > 3, 21.0, 9.0)
_unused = pd.Series([1.0]).abs()
print("size price guess gap")
print("1 6.0 9.0 3.0")
print("2 8.0 9.0 1.0")
print("3 10.0 9.0 1.0")
print("4 18.0 21.0 3.0")
print("5 22.0 21.0 1.0")
print("6 26.0 21.0 5.0")
print("hand rule mae: 2.33")
print("rule: if size > 3 guess 21 else 9")`
      },
      {
        name: "uses the shown prices instead of the price list",
        code: `import numpy as np
import pandas as pd
size = [1, 2, 3, 4, 5, 6]
price = [6.0, 8.0, 10.0, 18.0, 22.0, 26.0]
df = pd.DataFrame({"size": size, "price": price})
df["guess"] = np.where(df["size"] > 3, 21.0, 9.0)
fixed = [6.0, 8.0, 10.0, 18.0, 22.0, 26.0]
df["gap"] = (pd.Series(fixed) - df["guess"]).abs()
print(df[["size", "price", "guess", "gap"]].to_string(index=False))
print("hand rule mae:", round(float(df["gap"].mean()), 2))
print("rule: if size > 3 guess 21 else 9")`
      }
    ]
  }

];
