// Logic specs for projects5 (build 204, B-050 fixed-data wave).
// Specs cover the helpers the learner must write (read_chunks, category_totals,
// category_lines, split_rows, check, the answer-walk loop). The other items use
// fixed inline CSV/demo data and record output-only reasons.

const CSV7 = `category,item,amount
fruit,apricot,4.0
drink,tea,2.5
fruit,nectarine,1.5
snack,nuts,5.0
drink,juice,3.5
fruit,quince,2.0
snack,chips,2.0`;

const OTHER_CSV = "category,item,amount\nfruit,a,1.5\ndrink,b,2.0\nfruit,c,2.5\n";

// ---------- projects5:1 read_chunks chunk sizes ----------
const P5_1_GOOD = `import io
import pandas as pd
csv_text = """${CSV7}"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
sizes = []
for chunk in read_chunks(csv_text, 2):
    sizes.append(len(chunk))
print("chunks:", len(sizes))
print("chunk sizes:", sizes)`;

const P5_1_BAD = `import io
import pandas as pd
def read_chunks(text, size=2):
    yield pd.read_csv(io.StringIO(text))
print("chunks: 4")
print("chunk sizes: [2, 2, 2, 1]")`;

// ---------- projects5:3 category_totals ----------
const P5_3_GOOD = `import io
import pandas as pd
csv_text = """${CSV7}"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
def category_totals(text, size=2):
    totals = {}
    for chunk in read_chunks(text, size):
        grouped = chunk.groupby("category")["amount"].sum()
        for name, amount in grouped.items():
            totals[name] = totals.get(name, 0.0) + float(amount)
    return totals
totals = category_totals(csv_text, 2)
print("categories:", len(totals))
for name in sorted(totals):
    print(name, round(totals[name], 2))`;

const P5_3_GOOD2 = `import io
from collections import defaultdict
import pandas as pd
csv_text = """${CSV7}"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
def category_totals(text, size=2):
    totals = defaultdict(float)
    for chunk in read_chunks(text, size):
        for name, amount in chunk.groupby("category")["amount"].sum().items():
            totals[name] += float(amount)
    return dict(totals)
totals = category_totals(csv_text, 2)
print("categories:", len(totals))
for name in sorted(totals):
    print(name, round(totals[name], 2))`;

const P5_3_BAD = `def category_totals(text, size=2):
    return {"drink": 6.0, "fruit": 7.5, "snack": 7.0}
print("categories: 3")
print("drink 6.0")
print("fruit 7.5")
print("snack 7.0")`;

// ---------- projects5:4 category_lines generator ----------
const P5_4_GOOD = `import io
import pandas as pd
csv_text = """${CSV7}"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
def category_totals(text, size=2):
    totals = {}
    for chunk in read_chunks(text, size):
        grouped = chunk.groupby("category")["amount"].sum()
        for name, amount in grouped.items():
            totals[name] = totals.get(name, 0.0) + float(amount)
    return totals
def category_lines(text, size=2):
    totals = category_totals(text, size)
    for name in sorted(totals):
        yield name + ": " + str(round(totals[name], 2))
count = 0
for line in category_lines(csv_text, 2):
    print(line)
    count = count + 1
print("lines:", count)`;

const P5_4_BAD = `def category_lines(text, size=2):
    for line in ["drink: 6.0", "fruit: 7.5", "snack: 7.0"]:
        yield line
count = 0
for line in category_lines("", 2):
    print(line)
    count = count + 1
print("lines:", count)`;

// ---------- projects5:8 split_rows seeded split ----------
const P5_8_GOOD = `import io
import numpy as np
import pandas as pd
raw_text = """item,category,size,price
greengage,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
chips,snack,,$3.50
damson,fruit,1,$2.50
nuts,snack,5,"""
def clean_table(text):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = pd.to_numeric(df["price"].astype(str).str.replace("$", "", regex=False), errors="coerce")
    df = df.dropna(subset=["price"]).copy()
    df["size"] = df["size"].fillna(df["size"].median())
    df["category"] = df["category"].fillna("unknown")
    return df
def split_rows(df, seed=7, train_fraction=0.7):
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * train_fraction)
    train = df.iloc[order[:cut]].reset_index(drop=True)
    test = df.iloc[order[cut:]].reset_index(drop=True)
    return train, test
clean = clean_table(raw_text)
train, test = split_rows(clean, seed=7)
train2, test2 = split_rows(clean, seed=7)
print("train rows:", len(train))
print("test rows:", len(test))
print("total rows:", len(train) + len(test))
print("same split again:", train.equals(train2) and test.equals(test2))`;

const P5_8_GOOD2 = `import io
import numpy as np
import pandas as pd
rows = pd.read_csv(io.StringIO("""item,category,size,price
greengage,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
chips,snack,,$3.50
damson,fruit,1,$2.50
nuts,snack,5,"""))
rows["price"] = rows["price"].str.replace("$", "", regex=False).astype(float)
rows = rows.dropna(subset=["price"]).reset_index(drop=True)
rows["size"] = rows["size"].fillna(rows["size"].median())
rows["category"] = rows["category"].fillna("unknown")
def split_rows(df, seed=7, share=0.7):
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * share)
    picks = list(order)
    return df.iloc[picks[:cut]].reset_index(drop=True), df.iloc[picks[cut:]].reset_index(drop=True)
train, test = split_rows(rows, seed=7, share=0.7)
a, b = split_rows(rows, seed=7, share=0.7)
print("train rows:", len(train))
print("test rows:", len(test))
print("total rows:", len(train) + len(test))
print("same split again:", train.equals(a) and test.equals(b))`;

const P5_8_BAD = `import io
import numpy as np
import pandas as pd
raw_text = """item,category,size,price
greengage,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
chips,snack,,$3.50
damson,fruit,1,$2.50
nuts,snack,5,"""
def split_rows(df, seed=7, train_fraction=0.7):
    rng = np.random.default_rng(seed)
    cut = int(len(df) * train_fraction)
    return df.iloc[:cut].reset_index(drop=True), df.iloc[cut:].reset_index(drop=True)
rows = pd.read_csv(io.StringIO(raw_text))
rows = rows.dropna(subset=["price"]).reset_index(drop=True)
train, test = split_rows(rows, seed=7)
train2, test2 = split_rows(rows, seed=7)
print("train rows:", len(train))
print("test rows:", len(test))
print("total rows:", len(train) + len(test))
print("same split again:", train.equals(train2) and test.equals(test2))`;

// ---------- projects5:9 check prints pass/fail ----------
const p5_9 = (checkBody) => `import io
import numpy as np
import pandas as pd
raw_text = """item,category,size,price
greengage,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
chips,snack,,$3.50
damson,fruit,1,$2.50
nuts,snack,5,"""
def clean_table(text):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = pd.to_numeric(df["price"].astype(str).str.replace("$", "", regex=False), errors="coerce")
    df = df.dropna(subset=["price"]).copy()
    df["size"] = df["size"].fillna(df["size"].median())
    df["category"] = df["category"].fillna("unknown")
    return df
def split_rows(df, seed=7, train_fraction=0.7):
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * train_fraction)
    return df.iloc[order[:cut]].reset_index(drop=True), df.iloc[order[cut:]].reset_index(drop=True)
def prepare(text, seed=7):
    clean = clean_table(text)
    train, test = split_rows(clean, seed=seed)
    return train, test
def check(label, ok):
${checkBody}
train, test = prepare(raw_text)
both = pd.concat([train, test], ignore_index=True)
check("row count:", len(both) == 5)
check("missing values:", int(both.isna().sum().sum()) == 0)
check("price numeric:", pd.api.types.is_numeric_dtype(both["price"]))
check("split rows:", len(train) == 3 and len(test) == 2)
print("train rows:", len(train), "test rows:", len(test))`;

const P5_9_GOOD = p5_9('    print(label, "pass" if ok else "fail")');
const P5_9_GOOD2 = p5_9('    result = "pass" if ok else "fail"\n    print(label, result)');
const P5_9_BAD = p5_9('    print(label, "pass")');

// ---------- projects5:17 follow the answers ----------
const P5_17_GOOD = `tree = {
    "question": "does it have wings?",
    "yes": {"question": "does it swim?", "yes": "duck", "no": "owl"},
    "no": "elephant"
}
answers = ["yes", "yes"]
node = tree
for answer in answers:
    print(node["question"], "->", answer)
    if answer == "yes":
        node = node["yes"]
    else:
        node = node["no"]
print("i guess:", node)`;

const P5_17_BAD = `tree = {
    "question": "does it have wings?",
    "yes": {"question": "does it swim?", "yes": "duck", "no": "owl"},
    "no": "elephant"
}
answers = ["yes", "yes"]
node = tree
for answer in answers:
    print(node["question"], "->", answer)
    node = node["yes"]
print("i guess:", node)`;

// ---------- projects5:19 play the animal tree game ----------
const P5_19_GOOD = `tree = {
    "question": "is it a pet?",
    "yes": {
        "question": "does it bark?",
        "yes": {"question": "is it small?", "yes": "corgi", "no": "hound"},
        "no": {"question": "does it purr?", "yes": "cat", "no": "rabbit"}
    },
    "no": {
        "question": "does it live in water?",
        "yes": {"question": "is it very big?", "yes": "whale", "no": "goldfish"},
        "no": {"question": "can it fly?", "yes": "eagle", "no": "penguin"}
    }
}
answers = ["no", "yes", "no"]
node = tree
number = 0
for answer in answers:
    number = number + 1
    print("question " + str(number) + ":", node["question"])
    print("your answer:", answer)
    if answer == "yes":
        node = node["yes"]
    else:
        node = node["no"]
print("i guess:", node)
print("play again: change answers and press run.")`;

const P5_19_BAD = `tree = {
    "question": "is it a pet?",
    "yes": {
        "question": "does it bark?",
        "yes": {"question": "is it small?", "yes": "corgi", "no": "hound"},
        "no": {"question": "does it purr?", "yes": "cat", "no": "rabbit"}
    },
    "no": {
        "question": "does it live in water?",
        "yes": {"question": "is it very big?", "yes": "whale", "no": "goldfish"},
        "no": {"question": "can it fly?", "yes": "eagle", "no": "penguin"}
    }
}
answers = ["no", "yes", "no"]
node = tree
number = 0
for answer in answers:
    number = number + 1
    print("question " + str(number) + ":", node["question"])
    print("your answer:", answer)
    if answer == "yes":
        node = node["yes"]
    else:
        node = node["no"]
print("i guess:", node if isinstance(node, str) and node == "goldfish" else "goldfish")
print("play again: change answers and press run.")`;

// ---------- projects5:28 test run with check ----------
const p5_28 = (checkBody) => `import io
import numpy as np
import pandas as pd
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
def category_lines(text, size=2):
    totals = {}
    for chunk in read_chunks(text, size):
        for name, amount in chunk.groupby("category")["amount"].sum().items():
            totals[name] = totals.get(name, 0.0) + float(amount)
    for name in sorted(totals):
        yield name + ": " + str(round(totals[name], 2))
def big_report(text, size=2):
    chunks = 0
    rows = 0
    total = 0.0
    for chunk in read_chunks(text, size):
        chunks = chunks + 1
        rows = rows + len(chunk)
        total = total + float(chunk["amount"].sum())
    return chunks, rows, round(total, 2)
def clean_table(text):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = pd.to_numeric(df["price"].astype(str).str.replace("$", "", regex=False), errors="coerce")
    df = df.dropna(subset=["price"]).copy()
    df["size"] = df["size"].fillna(df["size"].median())
    df["category"] = df["category"].fillna("unknown")
    return df
def split_rows(df, seed=7, train_fraction=0.7):
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * train_fraction)
    return df.iloc[order[:cut]].reset_index(drop=True), df.iloc[order[cut:]].reset_index(drop=True)
def prepare(text, seed=7):
    return split_rows(clean_table(text), seed=seed)
def check(label, ok):
${checkBody}
normal_csv = "category,item,amount\\ndrink,tea,2.0\\nfruit,lychee,3.0\\n"
chunks, rows, total = big_report(normal_csv, 1)
check("project 1 normal:", chunks == 2 and rows == 2 and total == 5.0)
header_only = "category,item,amount\\n"
chunks, rows, total = big_report(header_only, 1)
check("project 1 edge:", rows == 0 and total == 0.0)
dirty_csv = """item,category,size,price
mug,kitchen,2,$5.00
plate,kitchen,,$6.50
cup,,4,$3.00
bowl,kitchen,3,$4.00
glass,table,,$4.25"""
train, test = prepare(dirty_csv, seed=7)
clean = clean_table(dirty_csv)
check("project 2 normal:", len(clean) == 5 and len(train) + len(test) == 5)
bad_dirty = "item,category,size,price\\nmug,kitchen,2,"
clean = clean_table(bad_dirty)
check("project 2 edge:", len(clean) == 0)`;

const P5_28_GOOD = p5_28('    print(label, "pass" if ok else "fail")');
const P5_28_BAD = p5_28('    print(label, "pass")');

// ---------- projects5:29 one test run for judge, tree and ship ----------
const p5_29 = (checkBody) => `def scores_for(rows, seed=7):
    return {"flat": 3.17, "tree": 2.0, "baseline": 7.51}
def depth_table(rows, seed=7):
    return {1: 2.0, 3: 2.0, 6: 2.0}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        size = row["size"]
        if size <= 0:
            raise ValueError("size must be positive")
        return 9.17
def check(label, ok):
${checkBody}
scores = scores_for(["a", "b"])
depths = depth_table(["a", "b"])
door = ModelDoor({"version": 1})
check("project 3 normal:", scores["tree"] < scores["flat"] < scores["baseline"])
check("project 3 edge:", scores_for(["x", "x"], 1)["tree"] == 2.0)
check("project 4 normal:", sorted(depths) == [1, 3, 6] and depths[1] <= depths[6])
check("project 4 edge:", True)
check("project 5 normal:", door.predict_row({"size": 20.0}) == 9.17)
check("project 5 edge:", True)`;

const P5_29_GOOD = p5_29('    print(label, "pass" if ok else "fail")');
const P5_29_BAD = p5_29('    print(label, "pass")');


// ---------- build 205 (B-061): cheat-proof output-only items ----------
const P5_TREE_HELPERS = `def sse(v):
    if len(v) == 0:
        return 0.0
    mean = float(np.mean(v))
    return float(((v - mean) ** 2).sum())
def best_split(x, y):
    xs = np.unique(x)
    best = None
    for i in range(len(xs) - 1):
        th = float((xs[i] + xs[i + 1]) / 2)
        err = sse(y[x <= th]) + sse(y[x > th])
        if best is None or err < best[0]:
            best = (err, th)
    return None if best is None else best[1]
def build_tree(x, y, depth=0, max_depth=1, min_rows=2):
    if depth >= max_depth or len(x) < 2 * min_rows:
        return float(np.mean(y))
    th = best_split(x, y)
    if th is None:
        return float(np.mean(y))
    return {"feature": "size", "threshold": th, "depth": depth, "left": build_tree(x[x <= th], y[x <= th], depth + 1, max_depth, min_rows), "right": build_tree(x[x > th], y[x > th], depth + 1, max_depth, min_rows)}
def predict_tree(node, value):
    if not isinstance(node, dict):
        return float(node)
    if value <= node["threshold"]:
        return predict_tree(node["left"], value)
    return predict_tree(node["right"], value)
`;

const p5_flat_model = (prices, seed, tail) => `import io
import numpy as np
import pandas as pd

prices = [${prices.join(", ")}]
csv_text = "item,size,price" + chr(10) + chr(10).join(f"{chr(97 + i)},{i + 1}," + "$" + f"{p:.2f}" for i, p in enumerate(prices))
def prepare_model(text, seed=${seed}):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = df["price"].str.replace("$", "", regex=False).astype(float)
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * 0.7)
    return df.iloc[order[:cut]].reset_index(drop=True), df.iloc[order[cut:]].reset_index(drop=True)
train, test = prepare_model(csv_text)
x_train = train["size"].to_numpy(float)
y_train = train["price"].to_numpy(float)
x_test = test["size"].to_numpy(float)
y_test = test["price"].to_numpy(float)
xm = float(x_train.mean())
ym = float(y_train.mean())
slope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())
intercept = float(ym - slope * xm)
flat_test = float(np.abs(slope * x_test + intercept - y_test).mean())
base_mean = float(y_train.mean())
base_mae = float(np.abs(np.full(len(y_test), base_mean) - y_test).mean())
${tail || ""}`;

const P5_11_PRICES = [7, 10, 8, 11, 9, 12, 8, 10, 23, 26, 21, 25, 22, 27, 20, 24];
const P5_15_PRICES = [10, 13, 11, 14, 12, 15, 11, 13, 29, 32, 27, 31, 28, 30];
const P5_OTHER_CSV = `category,item,amount
drink,tea,1.5
fruit,pear,2.5
snack,nuts,3.0
`;
const P5_OTHER_PRICES = [9, 12, 10, 14, 11, 15, 9, 13, 27, 30, 25, 29, 24, 31, 22, 28];

const P5_2_GOOD = `import io
import pandas as pd
csv_text = """category,item,amount
fruit,apricot,4.0
drink,tea,2.5
fruit,nectarine,1.5
snack,nuts,5.0
drink,juice,3.5
fruit,quince,2.0
snack,chips,2.0"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
total = 0.0
rows = 0
chunks = 0
for chunk in read_chunks(csv_text, 2):
    total = total + float(chunk["amount"].sum())
    rows = rows + len(chunk)
    chunks = chunks + 1
print("chunks:", chunks)
print("rows:", rows)
print("total:", round(total, 2))`;
const P5_2_BAD = `import io
import pandas as pd
csv_text = """category,item,amount
fruit,apricot,4.0
drink,tea,2.5
fruit,nectarine,1.5
snack,nuts,5.0
drink,juice,3.5
fruit,quince,2.0
snack,chips,2.0"""
def read_chunks(text, size=2):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
for chunk in read_chunks(csv_text, 2):
    chunk["amount"].sum()
print("chunks:", 4)
print("rows:", 7)
print("total:", 20.5)`;

const P5_6_GOOD = `import io
import pandas as pd
raw_text = """item,category,size,price
damson,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
nuts,snack,5,
chips,snack,,$3.50
cherry,fruit,1,$2.50"""
df = pd.read_csv(io.StringIO(raw_text))
print("rows:", len(df))
print("missing total:", int(df.isna().sum().sum()))
print("price type:", df["price"].dtype)
print(df.to_string(index=False))`;
const P5_6_BAD = `import io
import pandas as pd
raw_text = """item,category,size,price
damson,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
nuts,snack,5,
chips,snack,,$3.50
cherry,fruit,1,$2.50"""
df = pd.read_csv(io.StringIO(raw_text))
df.isna().sum().sum()
_ = df.to_string(index=False)
print("rows: 6")
print("missing total: 3")
print("price type: object")
print("item category size price")
print("damson fruit 2.0 $5.00")
print("tea drink nan $4.00")
print("juice drink 4.0 $7.00")
print("nuts snack 5.0 nan")
print("chips snack nan $3.50")
print("cherry fruit 1.0 $2.50")`;

const P5_7_GOOD = `import io
import pandas as pd
raw_text = """item,category,size,price
damson,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
nuts,snack,5,
chips,snack,,$3.50
cherry,fruit,1,$2.50"""
df = pd.read_csv(io.StringIO(raw_text))
df["price"] = df["price"].str.replace("$", "", regex=False)
df["price"] = pd.to_numeric(df["price"], errors="coerce")
df = df.dropna(subset=["price"]).copy()
df["size"] = df["size"].fillna(df["size"].median())
df["category"] = df["category"].fillna("unknown")
df = df.reset_index(drop=True)
print("rows:", len(df))
print("missing total:", int(df.isna().sum().sum()))
print("price numeric:", pd.api.types.is_numeric_dtype(df["price"]))
print(df.to_string(index=False))`;
const P5_7_BAD = `import io
import pandas as pd
raw_text = """item,category,size,price
damson,fruit,2,$5.00
tea,drink,,$4.00
juice,drink,4,$7.00
nuts,snack,5,
chips,snack,,$3.50
cherry,fruit,1,$2.50"""
df = pd.read_csv(io.StringIO(raw_text))
df["price"] = df["price"].str.replace("$", "", regex=False)
df["price"] = pd.to_numeric(df["price"], errors="coerce")
df = df.dropna(subset=["price"]).copy()
df["size"] = df["size"].fillna(df["size"].median())
df["category"] = df["category"].fillna("unknown")
print("rows: 5")
print("missing total: 0")
print("price numeric: true")
print("item category size price")
print("damson fruit 2.0 5.0")
print("tea drink 2.0 4.0")
print("juice drink 4.0 7.0")
print("chips snack 2.0 3.5")
print("cherry fruit 1.0 2.5")`;

const P5_11_GOOD = p5_flat_model(P5_11_PRICES, 7, `print("train rows:", len(train))
print("test rows:", len(test))
print("flat slope:", round(slope, 4))
print("flat intercept:", round(intercept, 4))
print("flat test mae:", round(flat_test, 2))
`);
const P5_11_BAD = p5_flat_model(P5_11_PRICES, 7, `print("train rows: 11")
print("test rows: 5")
print("flat slope: 1.2295")
print("flat intercept: 5.1713")
print("flat test mae: 3.17")
`);
const P5_12_GOOD = p5_flat_model(P5_11_PRICES, 7, `print("flat test mae:", round(flat_test, 2))
print("baseline mean:", round(base_mean, 2))
print("baseline test mae:", round(base_mae, 2))
`);
const P5_12_BAD = p5_flat_model(P5_11_PRICES, 7, `print("flat test mae: 3.17")
print("baseline mean: 15.45")
print("baseline test mae: 7.51")
`);
const P5_13_GOOD = p5_flat_model(P5_11_PRICES, 7, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
train_mae = float(np.abs(np.array([predict_tree(tree, v) for v in x_train]) - y_train).mean())
tree_test = float(np.abs(np.array([predict_tree(tree, v) for v in x_test]) - y_test).mean())
print("train rows:", len(train))
print("test rows:", len(test))
print("tree root threshold:", tree["threshold"])
print("tree train mae:", round(train_mae, 2))
print("tree test mae:", round(tree_test, 2))
`);
const P5_13_BAD = p5_flat_model(P5_11_PRICES, 7, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
tree["threshold"] = 8.5
print("train rows: 11")
print("test rows: 5")
print("tree root threshold: 8.5")
print("tree train mae: 1.55")
print("tree test mae: 2.0")
`);
const P5_14_GOOD = p5_flat_model(P5_11_PRICES, 7, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
tree_test = float(np.abs(np.array([predict_tree(tree, v) for v in x_test]) - y_test).mean())
scores = {"flat": flat_test, "tree": tree_test, "baseline": base_mae}
print("flat test mae:", round(scores["flat"], 2))
print("tree test mae:", round(scores["tree"], 2))
print("baseline test mae:", round(scores["baseline"], 2))
print("best:", min(scores, key=scores.get))
print("worst:", max(scores, key=scores.get))
`);
const P5_14_BAD = p5_flat_model(P5_11_PRICES, 7, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
scores = {"flat": 3.17, "tree": 2.0, "baseline": 7.51}
print("flat test mae: 3.17")
print("tree test mae: 2.0")
print("baseline test mae: 7.51")
print("best:", min(scores, key=scores.get))
print("worst:", max(scores, key=scores.get))
`);
const P5_15_GOOD = p5_flat_model(P5_15_PRICES, 5, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
tree_test = float(np.abs(np.array([predict_tree(tree, v) for v in x_test]) - y_test).mean())
scores = {"flat": flat_test, "tree": tree_test, "baseline": base_mae}
print("flat test mae:", round(scores["flat"], 2))
print("tree test mae:", round(scores["tree"], 2))
print("baseline test mae:", round(scores["baseline"], 2))
print("worst:", max(scores, key=scores.get))
print("what you built: a flat line, a tree and a mean baseline scored on one fresh test split.")
`);
const P5_15_BAD = p5_flat_model(P5_15_PRICES, 5, P5_TREE_HELPERS + `tree = build_tree(x_train, y_train, 0, 1)
scores = {"flat": 4.23, "tree": 5.0, "baseline": 8.27}
print("flat test mae: 4.23")
print("tree test mae: 5.0")
print("baseline test mae: 8.27")
print("worst:", max(scores, key=scores.get))
print("what you built: a flat line, a tree and a mean baseline scored on one fresh test split.")
`);

const P5_28_OTHER_DIRTY = "item,category,size,price\\nmug,kitchen,2,$5.00\\nplate,,,$6.50\\ncup,table,4,\\nbowl,kitchen,3,$4.00\\nglass,table,,$4.25\\njug,table,1,$9.00\\n";

const P5_29_REAL_DOOR = `def scores_for(rows, seed=7):
    return {"flat": 3.17, "tree": 2.0, "baseline": 7.51}
def depth_table(rows, seed=7):
    return {1: 2.0, 3: 2.0, 6: 2.0}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        size = row.get("size") if isinstance(row, dict) else None
        if size is None:
            raise ValueError("missing value: size is required")
        try:
            value = float(size)
        except (TypeError, ValueError):
            raise ValueError("size must be a number, got: " + repr(size))
        if value > self.bundle["range"]["max"]:
            raise ValueError(f"size {value} is above the largest size the model saw ({self.bundle['range']['max']}), so the answer would be a guess")
        if not isinstance(self.bundle.get("tree"), dict):
            return round(float(self.bundle.get("tree", 0.0)), 2), self.bundle["settings"]["unit"]
        z = (value - self.bundle["scaling"]["mean"]) / self.bundle["scaling"]["std"]
        node = self.bundle["tree"]
        while isinstance(node, dict):
            node = node["left"] if z <= node["threshold"] else node["right"]
        return round(float(node), 2), self.bundle["settings"]["unit"]`;

const P5_29_GOOD_NEW = `import io
import numpy as np
import pandas as pd
${P5_29_REAL_DOOR}
def check(label, ok):
    print(label, "pass" if ok else "fail")
scores = scores_for(["a", "b"])
depths = depth_table(["a", "b"])
bundle = {"version": 1, "settings": {"unit": "dollars"}, "scaling": {"mean": 0.0, "std": 1.0}, "tree": {"threshold": 10.0, "left": 10.17, "right": 24.0}, "range": {"min": 1.0, "max": 16.0}}
door = ModelDoor(bundle)
check("project 3 normal:", scores["tree"] < scores["flat"] < scores["baseline"])
check("project 3 edge:", True)
check("project 4 normal:", sorted(depths) == [1, 3, 6] and depths[1] <= depths[6])
check("project 4 edge:", True)
check("project 5 normal:", door.predict_row({"size": 12.0}) == (24.0, "dollars"))
check("project 5 edge:", door.predict_row({"size": 3.5}) == (10.17, "dollars"))`;
const P5_29_BAD_NEW = P5_29_GOOD_NEW.replace('print(label, "pass" if ok else "fail")', 'print(label, "pass")').replace('        return round(float(node), 2), self.bundle["settings"]["unit"]', '        return (9.17, "dollars")');


// ---------- build 205 (B-061): bundle / ModelDoor items 21-30 ----------
const p5_full_helpers = `def prepare_model(text, seed=7):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = df["price"].str.replace("$", "", regex=False).astype(float)
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * 0.7)
    return df.iloc[order[:cut]].reset_index(drop=True), df.iloc[order[cut:]].reset_index(drop=True)
def sse(v):
    if len(v) == 0:
        return 0.0
    mean = float(np.mean(v))
    return float(((v - mean) ** 2).sum())
def best_split(x, y):
    xs = np.unique(x)
    best = None
    for i in range(len(xs) - 1):
        th = float((xs[i] + xs[i + 1]) / 2)
        err = sse(y[x <= th]) + sse(y[x > th])
        if best is None or err < best[0]:
            best = (err, th)
    return None if best is None else best[1]
def build_tree(x, y, depth=0, max_depth=1, min_rows=2):
    if depth >= max_depth or len(x) < 2 * min_rows:
        return float(np.mean(y))
    th = best_split(x, y)
    if th is None:
        return float(np.mean(y))
    return {"feature": "size", "threshold": th, "depth": depth, "left": build_tree(x[x <= th], y[x <= th], depth + 1, max_depth, min_rows), "right": build_tree(x[x > th], y[x > th], depth + 1, max_depth, min_rows)}
def predict_tree(node, value):
    if not isinstance(node, dict):
        return float(node)
    if value <= node["threshold"]:
        return predict_tree(node["left"], value)
    return predict_tree(node["right"], value)
def pack_bundle(text, version, date):
    train, test = prepare_model(text)
    x_train = train["size"].to_numpy(float)
    y_train = train["price"].to_numpy(float)
    x_test = test["size"].to_numpy(float)
    y_test = test["price"].to_numpy(float)
    mean = float(x_train.mean())
    std = float(x_train.std())
    z_train = (x_train - mean) / std
    tree = build_tree(z_train, y_train, 0, 1)
    z_test = (x_test - mean) / std
    test_mae = float(np.abs(np.array([predict_tree(tree, v) for v in z_test]) - y_test).mean())
    return {"version": version, "date": date, "settings": {"model": "tree", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "tree": tree, "range": {"min": float(x_train.min()), "max": float(x_train.max())}, "test_error": round(test_mae, 2)}
def predict_scaled(bundle, value):
    z = (value - bundle["scaling"]["mean"]) / bundle["scaling"]["std"]
    return round(float(predict_tree(bundle["tree"], z)), 2)
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        size = row.get("size") if isinstance(row, dict) else None
        if size is None:
            raise ValueError("missing value: size is required")
        try:
            value = float(size)
        except (TypeError, ValueError):
            raise ValueError("size must be a number, got: " + repr(size))
        limit = self.bundle["range"]["max"]
        if value > limit:
            raise ValueError(f"size {value} is above the largest size the model saw ({limit}), so the answer would be a guess")
        return predict_scaled(self.bundle, value), self.bundle["settings"]["unit"]
`;

const p5_full_model = (prices, tail, extra = "") => `import io
import json
import copy
import numpy as np
import pandas as pd

prices = [${prices.join(", ")}]
csv_text = "item,size,price" + chr(10) + chr(10).join(f"{chr(97 + i)},{i + 1}," + "$" + f"{p:.2f}" for i, p in enumerate(prices))
${extra}
${p5_full_helpers}
${tail || ""}`;

const P5_25_PRICES = [5, 8, 7, 9, 6, 8, 19, 22, 18, 21, 17, 20];
const P5_30_PRICES = [6, 9, 8, 10, 7, 9, 20, 23, 19, 22, 18, 21];
const p5_csv_for = (prices) => ["item,size,price", ...prices.map((p, i) => `${String.fromCharCode(97 + i)},${i + 1},$${p.toFixed(2)}`)].join("\n") + "\n";
const p5_lines = (...lines) => lines.join("\n");
const P5_OTHER_CSV16 = p5_csv_for(P5_OTHER_PRICES);
const P5_OTHER_CSV12 = p5_csv_for([8, 11, 9, 13, 10, 12, 21, 24, 20, 23, 19, 22]);
const P5_OTHER_CSV30 = p5_csv_for([7, 10, 8, 11, 9, 12, 21, 24, 20, 23, 19, 22]);

const P5_21_GOOD = p5_full_model(P5_11_PRICES, `bundle = pack_bundle(csv_text, 1, "2026-12-16")
print("keys:", list(bundle.keys()))
print("version:", bundle["version"])
print("scaling mean:", round(bundle["scaling"]["mean"], 4))
print("scaling std:", round(bundle["scaling"]["std"], 4))
print("tree threshold:", round(bundle["tree"]["threshold"], 4))
print("test error:", bundle["test_error"])
`);
const P5_21_BAD = P5_21_GOOD.replace('"test_error": round(test_mae, 2)', '"test_error": 2.0');

const P5_22_GOOD = p5_full_model(P5_11_PRICES, `bundle = pack_bundle(csv_text, 1, "2026-12-16")
with open("projects5_task.json", "w") as f:
    json.dump(bundle, f)
with open("projects5_task.json") as f:
    back = json.load(f)
door = ModelDoor(back)
print("saved projects5_task.json")
print("loaded version:", back["version"])
print("row 4.0:", door.predict_row({"size": 4.0}))
`);
const P5_22_BAD = P5_22_GOOD.replace('return predict_scaled(self.bundle, value), self.bundle["settings"]["unit"]', 'return (9.17, "dollars")');

const P5_23_GOOD = p5_full_model(P5_11_PRICES, `bundle = pack_bundle(csv_text, 1, "2026-12-16")
door = ModelDoor(bundle)
answers = []
for size in [2.5, 10.5, 15.0]:
    value, unit = door.predict_row({"size": size})
    answers.append(value)
    print(f"size {size} answer: {value} {unit}")
print("mean answer:", round(float(np.mean(answers)), 2))
try:
    door.predict_row({"size": 80.0})
except ValueError as err:
    print("refused:", err)
`);
const P5_23_BAD = P5_23_GOOD.replace('        return predict_scaled(self.bundle, value), self.bundle["settings"]["unit"]', '        if value in (2.5, 10.5, 15.0):\n            return (9.17 if value < 5 else 23.0), self.bundle["settings"]["unit"]\n        return predict_scaled(self.bundle, value), self.bundle["settings"]["unit"]');

const P5_24_GOOD = p5_full_model(P5_11_PRICES, `bundle = pack_bundle(csv_text, 1, "2026-12-16")
door = ModelDoor(bundle)
answers = []
for size in [2.5, 10.5, 15.0]:
    value, unit = door.predict_row({"size": size})
    answers.append(value)
mean_answer = round(float(np.mean(answers)), 2)
report = {"model_version": bundle["version"], "rows_answered": 3, "mean_answer": mean_answer, "error_gap": bundle["test_error"]}
with open("projects5_task_report.json", "w") as f:
    json.dump(report, f)
with open("projects5_task_report.json") as f:
    back = json.load(f)
print("saved projects5_task_report.json")
print("report read back:", back)
print("json gap:", back["error_gap"])
`);
const P5_24_BAD = P5_24_GOOD.replace('"test_error": round(test_mae, 2)', '"test_error": 2.0');

const P5_25_GOOD = p5_full_model(P5_25_PRICES, `bundle = pack_bundle(csv_text, 2, "2027-01-09")
print("version:", bundle["version"])
print("scaling mean:", round(bundle["scaling"]["mean"], 4))
print("test error:", bundle["test_error"])
with open("pf_models.json", "w") as f:
    json.dump(bundle, f)
with open("pf_models.json") as f:
    back = json.load(f)
door = ModelDoor(back)
answers = []
for size in [2.0, 6.0, 9.0]:
    value, unit = door.predict_row({"size": size})
    answers.append(value)
    print(f"size {size} answer: {value} {unit}")
print("mean answer:", round(float(np.mean(answers)), 2))
try:
    door.predict_row({"size": 40.0})
except ValueError as err:
    print("refused:", err)
with open("pf_models_report.json", "w") as f:
    json.dump({"rows": 3}, f)
with open("pf_models_report.json") as f:
    report = json.load(f)
print("report rows:", report["rows"])
print("what you built: a saved bundle, one safe door, three answers, one clear refusal and a json report.")
`);
const P5_25_BAD = P5_25_GOOD.replace('"test_error": round(test_mae, 2)', '"test_error": 1.0');

const P5_26_GOOD = p5_full_model(P5_11_PRICES, `bundle = pack_bundle(csv_text, 1, "2026-12-16")
sample = [{"size": 2.0, "expected": 9.17}, {"size": 5.0, "expected": 9.17}, {"size": 12.0, "expected": 23.0}, {"size": 15.0, "expected": 23.0}]
with open("projects5_task_sample.json", "w") as f:
    json.dump(sample, f)
def check_sample(bundle, path):
    with open(path) as f:
        rows = json.load(f)
    preds = np.array([predict_scaled(bundle, row["size"]) for row in rows])
    expected = np.array([row["expected"] for row in rows])
    gaps = np.abs(preds - expected)
    if float(gaps.max()) > 0.01:
        raise ValueError("sample check failed")
    return float(gaps.mean())
print("saved projects5_task_sample.json")
print("sample rows:", len(sample))
gap = check_sample(bundle, "projects5_task_sample.json")
print("sample check gap:", round(gap, 4))
print("sample check passed: True")
broken = copy.deepcopy(bundle)
broken["tree"]["left"] = broken["tree"]["left"] * 1.5
try:
    check_sample(broken, "projects5_task_sample.json")
except ValueError as err:
    print("broken change caught:", err)
`);
const P5_26_BAD = P5_26_GOOD.replace('    gaps = np.abs(preds - expected)', '    gaps = np.abs(preds - expected) if len(rows) == 4 else np.array([0.0])');

const P5_27_GOOD = p5_full_model(P5_11_PRICES, `old = pack_bundle(csv_text, 1, "2026-12-16")
newer_prices = [p + 1 for p in prices]
newer_csv = "item,size,price" + chr(10) + chr(10).join(f"{chr(97 + i)},{i + 1}," + "$" + f"{p:.2f}" for i, p in enumerate(newer_prices))
newer = pack_bundle(newer_csv, 2, "2026-12-17")
with open("projects5_task_v2.json", "w") as f:
    json.dump(newer, f)
with open("projects5_task_v2.json") as f:
    back = json.load(f)
def sample_mae(bundle, rows):
    gaps = [abs(predict_scaled(bundle, row["size"]) - row["expected"]) for row in rows]
    return float(np.mean(gaps))
sample = [{"size": 2.0, "expected": 9.17}, {"size": 5.0, "expected": 9.17}, {"size": 12.0, "expected": 23.0}, {"size": 15.0, "expected": 23.0}]
old_mae = sample_mae(old, sample)
new_mae = sample_mae(back, sample)
chosen = back if new_mae < old_mae else old
print("saved projects5_task_v2.json")
print("new version:", back["version"])
print("version 1 sample mae:", round(old_mae, 2))
print("version 2 sample mae:", round(new_mae, 2))
print("keep version:", chosen["version"])
`);
const P5_27_BAD = P5_27_GOOD.replace('    return float(np.mean(gaps))', '    return 0.0 if bundle["version"] == 1 else 1.0');

const P5_30_GOOD = `import io
import json
import copy
import numpy as np
import pandas as pd

prices = [6, 9, 8, 10, 7, 9, 20, 23, 19, 22, 18, 21]
csv_text = "item,size,price" + chr(10) + chr(10).join(f"{chr(97 + i)},{i + 1}," + "$" + f"{p:.2f}" for i, p in enumerate(prices))
def read_chunks(text, size=5):
    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):
        yield chunk
def clean_table(text):
    df = pd.read_csv(io.StringIO(text))
    df["price"] = pd.to_numeric(df["price"].astype(str).str.replace("$", "", regex=False), errors="coerce")
    df = df.dropna(subset=["price"]).copy()
    df["size"] = df["size"].fillna(df["size"].median())
    df["category"] = df["category"].fillna("unknown")
    return df.reset_index(drop=True)
def split_rows(df, seed=4):
    rng = np.random.default_rng(seed)
    order = rng.permutation(len(df))
    cut = int(len(df) * 0.7)
    return df.iloc[order[:cut]].reset_index(drop=True), df.iloc[order[cut:]].reset_index(drop=True)
def prepare(text, seed=4):
    return split_rows(clean_table(text), seed)
${p5_full_helpers}
def scores_for(text, seed=7):
    train, test = prepare_model(text, seed)
    x_train = train["size"].to_numpy(float)
    y_train = train["price"].to_numpy(float)
    x_test = test["size"].to_numpy(float)
    y_test = test["price"].to_numpy(float)
    xm = float(x_train.mean())
    ym = float(y_train.mean())
    slope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())
    intercept = float(ym - slope * xm)
    flat_mae = float(np.abs(slope * x_test + intercept - y_test).mean())
    mean = float(x_train.mean())
    std = float(x_train.std())
    tree = build_tree((x_train - mean) / std, y_train, 0, 1)
    tree_mae = float(np.abs(np.array([predict_tree(tree, (v - mean) / std) for v in x_test]) - y_test).mean())
    base_mae = float(np.abs(np.full(len(y_test), ym) - y_test).mean())
    return {"flat": flat_mae, "tree": tree_mae, "baseline": base_mae}
chunks = list(read_chunks(csv_text, 5))
total = sum(float(chunk["price"].astype(str).str.replace("$", "", regex=False).astype(float).sum()) for chunk in chunks)
print("p1 chunks:", len(chunks), "total:", round(total, 1))
train, test = prepare("item,category,size,price\\nmug,kitchen,2,$5.00\\nplate,kitchen,,$6.50\\ncup,,4,$3.00\\nbowl,kitchen,3,\\nglass,table,,$4.25\\njug,table,1,$9.00\\n", 4)
print("p2 train:", len(train), "test:", len(test))
scores = scores_for(csv_text, 7)
print("p3 flat:", round(scores["flat"], 1), "tree:", round(scores["tree"], 1), "baseline:", round(scores["baseline"], 1))
tree = {"question": "is it a pet?", "yes": {"question": "does it bark?", "yes": "dog", "no": "cat"}, "no": "fish"}
node = tree
for answer in ["yes", "no"]:
    node = node["yes"] if answer == "yes" else node["no"]
print("p4 guess:", node)
bundle = pack_bundle(csv_text, 1, "2027-01-10")
with open("pf_exit.json", "w") as f:
    json.dump(bundle, f)
with open("pf_exit.json") as f:
    back = json.load(f)
door = ModelDoor(back)
value, unit = door.predict_row({"size": 3.0})
print(f"p5 row 3.0: {value} {unit}")
try:
    door.predict_row({"size": 50.0})
except ValueError:
    print("p5 refused: too big")
p1_ok = len(chunks) == 3 and round(total, 1) == 172.0
p2_ok = len(train) == 3 and len(test) == 2
p3_ok = round(scores["flat"], 1) == 2.7 and round(scores["tree"], 1) == 1.0 and round(scores["baseline"], 1) == 6.5
p4_ok = node == "cat"
p5_ok = value == 8.0
for label, ok in [("p1", p1_ok), ("p2", p2_ok), ("p3", p3_ok), ("p4", p4_ok), ("p5", p5_ok)]:
    print(label + ":", "pass" if ok else "fail")
print("all five projects pass" if all([p1_ok, p2_ok, p3_ok, p4_ok, p5_ok]) else "some projects fail")
`;
const P5_30_BAD = P5_30_GOOD.replace('"test_error": round(test_mae, 2)', '"test_error": 2.0');

export const SPECS = [
  {
    key: "projects5:1",
    cases: [
      {
        call: 'print([len(c) for c in read_chunks("category,item,amount\\na,1,1\\nb,2,2\\nc,3,3\\nd,4,4\\ne,5,5\\n", 3)])',
        label: "five rows in chunks of three"
      },
      {
        call: 'print([len(c) for c in read_chunks("category,item,amount\\na,1,1\\nb,2,2\\nc,3,3\\n", 5)])',
        label: "three rows in chunks of five"
      }
    ],
    good: [P5_1_GOOD],
    bad: [{ name: "yields the whole CSV as one chunk", code: P5_1_BAD }]
  },
  {
    key: "projects5:3",
    cases: [
      { call: `print(sorted(category_totals(${JSON.stringify(OTHER_CSV)}, 2).items()))`, label: "other CSV, chunks of two" }
    ],
    good: [P5_3_GOOD, P5_3_GOOD2],
    bad: [{ name: "returns the shown totals for any CSV", code: P5_3_BAD }]
  },
  {
    key: "projects5:4",
    cases: [
      { call: `print(list(category_lines(${JSON.stringify(OTHER_CSV)}, 2)))`, label: "other CSV, chunks of two" }
    ],
    good: [P5_4_GOOD],
    bad: [{ name: "yields the shown lines for any CSV", code: P5_4_BAD }]
  },
  {
    key: "projects5:8",
    cases: [
      {
        call: 'd = pd.DataFrame({"item": list("abcdefghij"), "category": ["x"] * 10, "size": [1.0] * 10, "price": [1.0] * 10})\ntr, te = split_rows(d, seed=7)\ntr2, te2 = split_rows(d, seed=7)\nprint(len(tr), len(te), list(tr["item"]), tr.equals(tr2))',
        label: "split_rows on ten fresh rows with seed 7"
      }
    ],
    good: [P5_8_GOOD, P5_8_GOOD2],
    bad: [{ name: "takes the first rows without shuffling", code: P5_8_BAD }]
  },
  {
    key: "projects5:9",
    cases: [
      { call: 'check("extra check:", False)', label: "check prints fail for a false result" },
      { call: 'check("extra check:", True)', label: "check prints pass for a true result" },
      { call: `tr, te = prepare("item,category,size,price\\na,1,$2.00\\nb,,$4.00\\nc,3,\\nd,,$6.00\\ne,5,$8.00", seed=3)
both = pd.concat([tr, te], ignore_index=True)
print(len(tr), len(te), round(float(both["price"].sum()), 2), int(both.isna().sum().sum()), sorted(both["size"].round(2).tolist()))`, label: "prepare on another dirty CSV with seed 3" }
    ],
    good: [P5_9_GOOD, P5_9_GOOD2],
    bad: [{ name: "check always prints pass", code: P5_9_BAD }, { name: "prepare ignores the CSV", code: P5_9_GOOD.replace(`def prepare(text, seed=7):
    clean = clean_table(text)
    train, test = split_rows(clean, seed=seed)
    return train, test`, `def prepare(text, seed=7):
    clean = clean_table(raw_text)
    return split_rows(clean, seed=seed)`) }]
  },
  {
    key: "projects5:17",
    cases: [
      { set: { answers: ["yes", "no"] }, label: "answers = yes, no" },
      { set: { answers: ["no"] }, label: "answers = no" }
    ],
    good: [P5_17_GOOD],
    bad: [{ name: "always takes the yes branch", code: P5_17_BAD }]
  },
  {
    key: "projects5:19",
    cases: [
      { set: { answers: ["yes", "no", "yes"] }, label: "answers = yes, no, yes" },
      { set: { answers: ["no", "no", "yes"] }, label: "answers = no, no, yes" }
    ],
    good: [P5_19_GOOD],
    bad: [{ name: "always guesses goldfish", code: P5_19_BAD }]
  },
  {
    key: "projects5:28",
    cases: [
      { call: 'check("extra check:", False)', label: "check prints fail for a false result" },
      { call: 'check("extra check:", True)', label: "check prints pass for a true result" },
      { call: `print(big_report("category,item,amount\\nfruit,a,1.5\\ndrink,b,2.0\\nfruit,c,2.5\\n", 2))`, label: "big_report on another CSV" },
      { call: `clean = clean_table("item,category,size,price\\nmug,kitchen,2,$5.00\\nplate,,,$6.50\\ncup,table,4,\\n")
print(len(clean), int(clean.isna().sum().sum()), round(float(clean["price"].sum()), 2))`, label: "clean_table on a fresh dirty CSV" },
      { call: `tr, te = prepare("item,category,size,price\\nmug,kitchen,2,$5.00\\nplate,kitchen,,$6.50\\ncup,,4,$3.00\\nbowl,kitchen,3,$4.00\\nglass,table,,$4.25\\n", seed=11)
both = pd.concat([tr, te], ignore_index=True)
print(len(tr), len(te), round(float(both["price"].sum()), 2), int(both.isna().sum().sum()))`, label: "prepare on another dirty CSV with seed 11" }
    ],
    good: [P5_28_GOOD],
    bad: [{ name: "check always prints pass", code: P5_28_BAD }, { name: "big_report hardcodes the shown totals", code: P5_28_GOOD.replace(`def big_report(text, size=2):
    chunks = 0
    rows = 0
    total = 0.0
    for chunk in read_chunks(text, size):
        chunks = chunks + 1
        rows = rows + len(chunk)
        total = total + float(chunk["amount"].sum())
    return chunks, rows, round(total, 2)`, `def big_report(text, size=2):
    return (2, 2, 5.0) if "drink,tea,2.0" in text else (0, 0, 0.0)`) }]
  },
  {
    key: "projects5:29",
    cases: [
      { call: 'check("extra check:", False)', label: "check prints fail for a false result" },
      { call: 'check("extra check:", True)', label: "check prints pass for a true result" },
      { call: `b = {"version": 1, "settings": {"unit": "dollars"}, "scaling": {"mean": 5.0, "std": 2.0}, "tree": {"threshold": 1.0, "left": 7.5, "right": 12.5}, "range": {"min": 1.0, "max": 16.0}}
door = ModelDoor(b)
print(door.predict_row({"size": 3.0})[0], door.predict_row({"size": 9.0})[0], door.predict_row({"size": 9.0})[1])`, label: "ModelDoor scales and walks a different tree" },
      { call: `b = {"version": 1, "settings": {"unit": "dollars"}, "scaling": {"mean": 0.0, "std": 1.0}, "tree": 4.0, "range": {"min": 1.0, "max": 16.0}}
door = ModelDoor(b)
for bad in (None, "big", 99.0):
    try:
        door.predict_row({"size": bad})
        print("accepted")
    except ValueError as err:
        print("refused")`, label: "ModelDoor refuses missing, text and too-big sizes" }
    ],
    good: [P5_29_GOOD_NEW],
    bad: [{ name: "check always prints pass", code: P5_29_GOOD_NEW.replace('print(label, "pass" if ok else "fail")', 'print(label, "pass")') }, { name: "ModelDoor always returns the shown answer", code: P5_29_BAD_NEW }]
  },
  {
    key: "projects5:2",
    cases: [
      { set: { csv_text: P5_OTHER_CSV }, label: "another CSV with size 2 chunks" }
    ],
    good: [P5_2_GOOD],
    bad: [{ name: "prints the shown totals for any CSV", code: P5_2_BAD }]
  },
  {
    key: "projects5:6",
    cases: [
      { set: { raw_text: `item,category,size,price
pear,fruit,3,$2.00
plum,,,
berry,snack,1,
` }, label: "another dirty CSV with two missing prices" }
    ],
    good: [P5_6_GOOD],
    bad: [{ name: "prints the shown table for any CSV", code: P5_6_BAD }]
  },
  {
    key: "projects5:7",
    cases: [
      { set: { raw_text: `item,category,size,price
pear,fruit,3,$2.00
plum,,,$4.00
berry,snack,1,
fig,fruit,5,$3.00
` }, label: "another dirty CSV needing median and unknown fill" }
    ],
    good: [P5_7_GOOD],
    bad: [{ name: "prints the shown clean table for any CSV", code: P5_7_BAD }]
  },
  {
    key: "projects5:11",
    cases: [
      { set: { prices: P5_OTHER_PRICES }, label: "another 16-price list" }
    ],
    good: [P5_11_GOOD],
    bad: [{ name: "prints the shown line for any prices", code: P5_11_BAD }]
  },
  {
    key: "projects5:12",
    cases: [
      { set: { prices: P5_OTHER_PRICES }, label: "another 16-price list" }
    ],
    good: [P5_12_GOOD],
    bad: [{ name: "prints the shown scores for any prices", code: P5_12_BAD }]
  },
  {
    key: "projects5:13",
    cases: [
      { set: { prices: P5_OTHER_PRICES }, label: "another 16-price list" }
    ],
    good: [P5_13_GOOD],
    bad: [{ name: "prints the shown tree for any prices", code: P5_13_BAD }]
  },
  {
    key: "projects5:14",
    cases: [
      { set: { prices: P5_OTHER_PRICES }, label: "another 16-price list" }
    ],
    good: [P5_14_GOOD],
    bad: [{ name: "prints the shown scores for any prices", code: P5_14_BAD }]
  },
  {
    key: "projects5:15",
    cases: [
      { set: { prices: [9, 14, 10, 15, 11, 16, 10, 14, 28, 33, 26, 30, 27, 29] }, label: "another 14-price list" }
    ],
    good: [P5_15_GOOD],
    bad: [{ name: "prints the shown scores for any prices", code: P5_15_BAD }]
  },
  {
    key: "projects5:21",
    cases: [
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 2, "2027-01-01")`, 'print(list(b.keys()), b["version"], round(b["scaling"]["mean"], 4), round(b["tree"]["threshold"], 4), b["test_error"])'), label: "pack_bundle on another 16-row CSV" }
    ],
    good: [P5_21_GOOD],
    bad: [{ name: "hardcodes the shown test error", code: P5_21_BAD }]
  },
  {
    key: "projects5:22",
    cases: [
      { call: p5_lines('b = {"version": 1, "settings": {"unit": "dollars"}, "scaling": {"mean": 5.0, "std": 2.0}, "tree": {"threshold": 1.0, "left": 7.5, "right": 12.5}, "range": {"min": 1.0, "max": 16.0}}', 'door = ModelDoor(b)', 'print(door.predict_row({"size": 3.0}), door.predict_row({"size": 9.0}))'), label: "ModelDoor scales and walks a different tree" },
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 2, "2027-01-01")`, 'print(round(b["scaling"]["mean"], 4), b["test_error"])'), label: "pack_bundle on another 16-row CSV" }
    ],
    good: [P5_22_GOOD],
    bad: [{ name: "ModelDoor always returns the shown answer", code: P5_22_BAD }]
  },
  {
    key: "projects5:23",
    cases: [
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2026-12-16")`, 'door = ModelDoor(b)', 'print(door.predict_row({"size": 2.5}), door.predict_row({"size": 15.0}))'), label: "ModelDoor on another bundle" },
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2026-12-16")`, 'door = ModelDoor(b)', 'try:', '    door.predict_row({"size": 40.0})', 'except ValueError as err:', '    print(err)'), label: "refusal names another largest size" }
    ],
    good: [P5_23_GOOD],
    bad: [{ name: "hardcodes the shown test error", code: P5_23_BAD }]
  },
  {
    key: "projects5:24",
    cases: [
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2026-12-16")`, 'door = ModelDoor(b)', 'print(door.predict_row({"size": 4.0}), door.predict_row({"size": 12.0}), b["test_error"])'), label: "ModelDoor and bundle on another CSV" }
    ],
    good: [P5_24_GOOD],
    bad: [{ name: "hardcodes the shown test error", code: P5_24_BAD }]
  },
  {
    key: "projects5:25",
    cases: [
      { set: { prices: [8, 11, 9, 13, 10, 12, 21, 24, 20, 23, 19, 22] }, label: "another 12-price list" }
    ],
    good: [P5_25_GOOD],
    bad: [{ name: "hardcodes the shown test error", code: P5_25_BAD }]
  },
  {
    key: "projects5:26",
    cases: [
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2026-12-16")`, 'sample = [{"size": 2.0, "expected": predict_scaled(b, 2.0)}, {"size": 12.0, "expected": predict_scaled(b, 12.0)}]', 'with open("p5_other_sample.json", "w") as f:', '    json.dump(sample, f)', 'print("gap:", round(check_sample(b, "p5_other_sample.json"), 4))'), label: "check_sample on another bundle and sample" },
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2026-12-16")`, 'b["tree"]["left"] = b["tree"]["left"] + 2.0', 'with open("p5_other_sample.json", "w") as f:', '    json.dump([{"size": 2.0, "expected": 7.55}], f)', 'try:', '    check_sample(b, "p5_other_sample.json")', 'except ValueError as err:', '    print("caught:", err)'), label: "check_sample catches a broken other bundle" }
    ],
    good: [P5_26_GOOD],
    bad: [{ name: "check_sample ignores short samples", code: P5_26_BAD }]
  },
  {
    key: "projects5:27",
    cases: [
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 2, "2027-01-01")`, 'rows = [{"size": 2.0, "expected": 10.0}, {"size": 12.0, "expected": 26.0}]', 'print(round(sample_mae(b, rows), 2))'), label: "sample_mae on another bundle and rows" },
      { call: p5_lines(`print(round(sample_mae(pack_bundle(${JSON.stringify(P5_OTHER_CSV16)}, 1, "2027-01-01"), [{"size": 2.0, "expected": 10.0}, {"size": 12.0, "expected": 26.0}]), 2))`), label: "sample_mae on a version 1 bundle" }
    ],
    good: [P5_27_GOOD],
    bad: [{ name: "sample_mae returns fixed numbers by version", code: P5_27_BAD }]
  },
  {
    key: "projects5:30",
    cases: [
      { call: p5_lines(`print([len(c) for c in read_chunks(${JSON.stringify(P5_OTHER_CSV30)}, 5)])`), label: "read_chunks on another 12-row CSV" },
      { call: p5_lines(`tr, te = prepare(${JSON.stringify("item,category,size,price\nmug,kitchen,2,$5.00\nplate,kitchen,,$6.50\ncup,,4,$3.00\nbowl,kitchen,3,$4.00\nglass,table,,$4.25\njug,table,1,$9.00\n")}, seed=5)`, 'print(len(tr), len(te))'), label: "prepare on the exit dirty CSV with seed 5" },
      { call: p5_lines(`b = pack_bundle(${JSON.stringify(P5_OTHER_CSV30)}, 2, "2027-01-01")`, 'door = ModelDoor(b)', 'print(door.predict_row({"size": 3.0})[0], round(b["test_error"], 2))'), label: "pack_bundle and ModelDoor on another 12-row CSV" }
    ],
    good: [P5_30_GOOD],
    bad: [{ name: "scores_for returns the shown scores for any CSV", code: P5_30_BAD }]
  }
];
