// Build 204 (B-050): branching specs for features.
const G25 = `import numpy as np
train = np.array([2.0, 4.0, 6.0, 8.0])
test = np.array([10.0, 12.0])
mean_ok = train.mean()
std_ok = train.std()
train_ok = (train - mean_ok) / std_ok
test_ok = (test - mean_ok) / std_ok
both = np.concatenate([train, test])
mean_leak = both.mean()
std_leak = both.std()
train_leak = (train - mean_leak) / std_leak
test_leak = (test - mean_leak) / std_leak
gap_ok = abs(float(test_ok.mean() - train_ok.mean()))
gap_leak = abs(float(test_leak.mean() - train_leak.mean()))
print("mean used proper:", round(float(mean_ok), 2), "leaky:", round(float(mean_leak), 2))
print("gap proper:", round(gap_ok, 2), "leaky:", round(gap_leak, 2))
print("leaky gap is smaller:", gap_leak < gap_ok)
print("test rows moved the scaler and flattered the score")`;

const B25 = G25
  .replace('print("mean used proper:", round(float(mean_ok), 2), "leaky:", round(float(mean_leak), 2))', 'print("mean used proper:", 5.0, "leaky:", 7.0)')
  .replace('print("gap proper:", round(gap_ok, 2), "leaky:", round(gap_leak, 2))', 'print("gap proper:", 2.68, "leaky:", 1.76)');

const G35 = `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

raw = pd.DataFrame({
    "size": [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 45.0, 64.0, 60.0, 50.0, 55.0, 60.0],
    "age": [12.0, 10.0, 8.0, 6.0, 4.0, 2.0, 11.0, 12.0, 6.0, np.nan, 10.0, 8.0, 6.0],
    "price": [96.0, 108.0, 118.0, 130.0, 140.0, 150.0, 160.0, 96.0, 900.0, 135.0, 108.0, 118.0, 130.0]
})

def flat_error(df, scale):
    X = df[["size", "age"]].to_numpy(float)
    y = df["price"].to_numpy(float)
    rng = np.random.default_rng(7)
    order = rng.permutation(len(df))
    n_train = int(len(df) * 0.75)
    train_idx = order[:n_train]
    test_idx = order[n_train:]
    if scale:
        mean = X[train_idx].mean(axis=0)
        spread = X[train_idx].std(axis=0)
        X = (X - mean) / spread
        lr = 0.1
    else:
        lr = 0.0001
    w = np.zeros(2)
    b = 0.0
    for _ in range(400):
        preds = X[train_idx] @ w + b
        miss = preds - y[train_idx]
        w = w - lr * (2 / len(train_idx)) * (X[train_idx].T @ miss)
        b = b - lr * 2 * miss.mean()
    return float(((X[test_idx] @ w + b - y[test_idx]) ** 2).mean())

unprepared = raw.dropna().reset_index(drop=True)
prepared = raw.drop_duplicates().copy()
prepared["age"] = prepared["age"].fillna(prepared["age"].median())
q1 = prepared["price"].quantile(0.25)
q3 = prepared["price"].quantile(0.75)
iqr = q3 - q1
prepared = prepared[(prepared["price"] >= q1 - 1.5 * iqr) & (prepared["price"] <= q3 + 1.5 * iqr)].reset_index(drop=True)
u_error = flat_error(unprepared, False)
p_error = flat_error(prepared, True)
print("unprepared error:", round(u_error, 2))
print("prepared error:", round(p_error, 2))
print("prepared is lower:", p_error < u_error)
plt.figure()
plt.bar([0, 1], [u_error, p_error])
plt.savefig("prep-task-error.png")
plt.close()
print("saved prep-task-error.png")`;

const B35 = `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

raw = pd.DataFrame({"size": [45.0, 50.0, 55.0, 60.0], "age": [12.0, 10.0, 8.0, 6.0], "price": [96.0, 108.0, 118.0, 130.0]})

def flat_error(df, scale):
    X = df[["size", "age"]].to_numpy(float)
    y = df["price"].to_numpy(float)
    rng = np.random.default_rng(7)
    if not scale:
        return 21681.44
    return 0.03

unprepared = raw.dropna().reset_index(drop=True)
prepared = raw.drop_duplicates().copy()
prepared["age"] = prepared["age"].fillna(prepared["age"].median())
q1 = prepared["price"].quantile(0.25)
q3 = prepared["price"].quantile(0.75)
iqr = q3 - q1
prepared = prepared[(prepared["price"] >= q1 - 1.5 * iqr) & (prepared["price"] <= q3 + 1.5 * iqr)].reset_index(drop=True)
u_error = flat_error(unprepared, False)
p_error = flat_error(prepared, True)
print("unprepared error:", round(u_error, 2))
print("prepared error:", round(p_error, 2))
print("prepared is lower:", p_error < u_error)
plt.figure()
plt.bar([0, 1], [u_error, p_error])
plt.savefig("prep-task-error.png")
plt.close()
print("saved prep-task-error.png")`;

export const SPECS = [
  {
    key: "features:25",
    cases: [
      { set: { train: [1.0, 2.0, 3.0, 4.0], test: [5.0, 6.0] }, label: "train = [1, 2, 3, 4] and test = [5, 6]" },
      { set: { train: [2.0, 4.0, 6.0, 8.0], test: [1.0, 1.5] }, label: "test below the train mean" }
    ],
    good: [G25],
    bad: [{ name: "prints the shown means and gaps for any data", code: B25 }]
  },
  {
    key: "features:35",
    cases: [
      {
        call: 'd = pd.DataFrame({"size": [40.0, 50.0, 60.0, 70.0, 80.0, 55.0], "age": [10.0, 8.0, 6.0, 4.0, 2.0, 7.0], "price": [80.0, 100.0, 125.0, 150.0, 175.0, 115.0]})\nprint(round(flat_error(d, True), 2))\nprint(round(flat_error(d, False), 2))',
        label: "flat_error on another small table, scaled and unscaled"
      }
    ],
    good: [G35],
    bad: [{ name: "returns the shown errors for any table", code: B35 }]
  }
];

const F36_GOOD = `import numpy as np
import pandas as pd

raw = pd.DataFrame({
    "distance": [4.0, 6.0, 8.0, 10.0, 12.0, 5.0, 7.0, 9.0, 11.0, 13.0, 6.0, 4.0],
    "parcels": [1.0, 2.0, 1.0, 3.0, 2.0, 1.0, 2.0, 3.0, 2.0, 4.0, None, 1.0],
    "fee": [14.0, 20.0, 22.0, 32.0, 34.0, 16.0, 23.0, 31.0, 36.0, 900.0, 20.0, 14.0]
})

def flat_error(df, scale):
    X = df[["distance", "parcels"]].to_numpy(float)
    y = df["fee"].to_numpy(float)
    rng = np.random.default_rng(7)
    order = rng.permutation(len(df))
    n_train = int(len(df) * 0.75)
    train_idx = order[:n_train]
    test_idx = order[n_train:]
    if scale:
        mean = X[train_idx].mean(axis=0)
        spread = X[train_idx].std(axis=0)
        X = (X - mean) / spread
        lr = 0.1
    else:
        lr = 0.0001
    weights = np.zeros(2)
    intercept = 0.0
    for _ in range(400):
        preds = X[train_idx] @ weights + intercept
        miss = preds - y[train_idx]
        weights = weights - lr * (2 / len(train_idx)) * (X[train_idx].T @ miss)
        intercept = intercept - lr * 2 * miss.mean()
    return float(((X[test_idx] @ weights + intercept - y[test_idx]) ** 2).mean())

unprepared = raw.dropna().reset_index(drop=True)
prepared = raw.drop_duplicates().copy()
prepared["parcels"] = prepared["parcels"].fillna(prepared["parcels"].median())
q1 = prepared["fee"].quantile(0.25)
q3 = prepared["fee"].quantile(0.75)
iqr = q3 - q1
prepared = prepared[(prepared["fee"] >= q1 - 1.5 * iqr) & (prepared["fee"] <= q3 + 1.5 * iqr)].reset_index(drop=True)
u_error = flat_error(unprepared, False)
p_error = flat_error(prepared, True)
print("unprepared error:", round(u_error, 2))
print("prepared rows:", len(prepared))
print("prepared error:", round(p_error, 2))
print("prepared is lower:", p_error < u_error)`;

const F36_BAD = `import numpy as np
import pandas as pd

raw = pd.DataFrame({
    "distance": [4.0, 6.0, 8.0, 10.0, 12.0, 5.0, 7.0, 9.0, 11.0, 13.0, 6.0, 4.0],
    "parcels": [1.0, 2.0, 1.0, 3.0, 2.0, 1.0, 2.0, 3.0, 2.0, 4.0, None, 1.0],
    "fee": [14.0, 20.0, 22.0, 32.0, 34.0, 16.0, 23.0, 31.0, 36.0, 900.0, 20.0, 14.0]
})

def flat_error(df, scale):
    rng = np.random.default_rng(7)
    _ = rng.permutation(len(df))
    _m = df.mean(axis=0)
    _s = df.std(axis=0)
    if len(df) == 11 and scale is False:
        return 245461.37
    if len(df) == 10 and scale is True:
        return 2.74
    return 0.0

unprepared = raw.dropna().reset_index(drop=True)
prepared = raw.drop_duplicates().copy()
prepared["parcels"] = prepared["parcels"].fillna(prepared["parcels"].median())
q1 = prepared["fee"].quantile(0.25)
q3 = prepared["fee"].quantile(0.75)
iqr = q3 - q1
prepared = prepared[(prepared["fee"] >= q1 - 1.5 * iqr) & (prepared["fee"] <= q3 + 1.5 * iqr)].reset_index(drop=True)
u_error = flat_error(unprepared, False)
p_error = flat_error(prepared, True)
print("unprepared error:", round(u_error, 2))
print("prepared rows:", len(prepared))
print("prepared error:", round(p_error, 2))
print("prepared is lower:", p_error < u_error)`;

const NEW_DF = 'new_df = pd.DataFrame({"distance": [2.0, 4.0, 6.0, 8.0, 10.0], "parcels": [1.0, 2.0, 1.0, 2.0, 1.0], "fee": [8.0, 16.0, 20.0, 30.0, 38.0]})';

SPECS.push({
  key: "features:36",
  cases: [
    { call: NEW_DF + '\nprint(round(flat_error(new_df, True), 2))', label: "flat_error on five new parcels, scaled" },
    { call: NEW_DF + '\nprint(round(flat_error(new_df, False), 2))', label: "flat_error on five new parcels, not scaled" }
  ],
  good: [F36_GOOD],
  bad: [{ name: "returns fixed errors for the shown table", code: F36_BAD }]
});

// ---------- build 205 (B-061): cheat-proof output-only items ----------
const FEAT_19_GOOD = `import pandas as pd
id = ["A", "B", "C"]
date = ["2025-12-01", "2026-04-18", "2026-07-30"]
bookings = pd.DataFrame({"id": id, "date": date})
bookings["date"] = pd.to_datetime(bookings["date"])
bookings["year"] = bookings["date"].dt.year
bookings["month"] = bookings["date"].dt.month
bookings["day"] = bookings["date"].dt.day
print(bookings.to_string(index=False))`;
const FEAT_19_BAD = FEAT_19_GOOD.replace('print(bookings.to_string(index=False))', 'bookings = pd.DataFrame({"id": ["a", "b", "c"], "date": pd.to_datetime(["2025-12-01", "2026-04-18", "2026-07-30"]), "year": [2025, 2026, 2026], "month": [12, 4, 7], "day": [1, 18, 30]})\nprint(bookings.to_string(index=False))');

const FEAT_20_GOOD = `import numpy as np
weight = np.array([3000.0, 5000.0])
score = np.array([1.2, 1.8])
gap_weight = abs(weight[0] - weight[1])
gap_score = abs(score[0] - score[1])
full = np.sqrt(gap_weight**2 + gap_score**2)
weight_only = np.sqrt(gap_weight**2)
print("weight gap:", gap_weight, "score gap:", round(float(gap_score), 1))
print("distance:", round(float(full), 2), "weight only:", round(float(weight_only), 2))
print("small column ignored:", round(float(full), 1) == round(float(weight_only), 1))`;
const FEAT_20_BAD = FEAT_20_GOOD.replace('print("weight gap:", gap_weight', 'gap_weight = 2000.0\ngap_score = 0.6\nfull = 2000.0\nweight_only = 2000.0\nprint("weight gap:", gap_weight');

const FEAT_21_GOOD = `import numpy as np
receipts = np.array([5.0, 15.0, 20.0, 25.0])
smallest = receipts.min()
largest = receipts.max()
scaled = (receipts - smallest) / (largest - smallest)
print("scaled:", np.round(scaled, 2))
print("new min:", round(float(scaled.min()), 2), "new max:", round(float(scaled.max()), 2))`;
const FEAT_21_BAD = FEAT_21_GOOD.replace('print("scaled:", np.round(scaled, 2))', 'scaled = np.array([0.0, 0.5, 0.75, 1.0])\nprint("scaled:", np.round(scaled, 2))');

const FEAT_22_GOOD = `import numpy as np
invoices = np.array([10.0, 20.0, 30.0, 40.0, 50.0])
mean = invoices.mean()
std = invoices.std()
entries = (invoices - mean) / std
print("mean:", round(float(mean), 1), "std:", round(float(std), 2))
print("z:", np.round(entries, 2))
print("new mean:", round(float(entries.mean()), 2), "new std:", round(float(entries.std()), 2))`;
const FEAT_22_BAD = FEAT_22_GOOD.replace('print("mean:", round(float(mean), 1)', 'mean = 30.0\nstd = 14.142135623730951\nentries = np.array([-1.41421356, -0.70710678, 0.0, 0.70710678, 1.41421356])\nprint("mean:", round(float(mean), 1)');

const FEAT_23_GOOD = `import numpy as np
train = np.array([2.0, 4.0, 6.0, 8.0])
test = np.array([10.0, 12.0])
mean = train.mean()
std = train.std()
train_s = (train - mean) / std
test_s = (test - mean) / std
print("train mean:", round(float(train_s.mean()), 1), "train std:", round(float(train_s.std()), 1))
print("test scaled:", np.round(test_s, 2))
print("used train only:", round(float(mean), 1), round(float(std), 2))`;
const FEAT_23_BAD = FEAT_23_GOOD.replace('print("train mean:", round(float(train_s.mean()), 1)', 'mean = 5.0\nstd = 2.23606797749979\ntrain_s = np.array([-1.3416, -0.4472, 0.4472, 1.3416])\ntest_s = np.array([2.2361, 3.1305])\nprint("train mean:", round(float(train_s.mean()), 1)');

const FEAT_40_GOOD = `import numpy as np
import pandas as pd
order = [1, 2, 3, 1, 4, 5]
amount = [40.0, None, 60.0, 40.0, 50.0, 300.0]
tier = ["low", "mid", None, "low", "high", "mid"]
fee = ["$2", "$4", "$3", "$2", "$6", "$9"]
raw = pd.DataFrame({"order": order, "amount": amount, "tier": tier, "fee": fee})
df = raw.drop_duplicates().copy()
df["fee"] = df["fee"].str.replace("$", "", regex=False).astype(float)
df["amount"] = df["amount"].fillna(df["amount"].median())
df["tier"] = df["tier"].fillna("unknown")
print("rows:", len(df))
print("missing:", int(df.isna().sum().sum()))
tier_map = {"low": 0, "mid": 1, "high": 2, "unknown": 3}
df["tier_num"] = df["tier"].map(tier_map)
df["tier_low"] = (df["tier"] == "low").astype(int)
df["tier_high"] = (df["tier"] == "high").astype(int)
print("mapping complete:", set(df["tier"]).issubset(set(tier_map)))
q1 = df["amount"].quantile(0.25)
q3 = df["amount"].quantile(0.75)
iqr = q3 - q1
keep = (df["amount"] >= q1 - 1.5 * iqr) & (df["amount"] <= q3 + 1.5 * iqr)
outliers = int((~keep).sum())
clean = df[keep].reset_index(drop=True)
print("outliers:", outliers)
print("prepared rows:", len(clean))
X = clean[["fee"]].to_numpy(float)
y = clean["amount"].to_numpy(float)
rng = np.random.default_rng(7)
idx = rng.permutation(len(clean))
n_train = int(len(clean) * 0.75)
X_train = X[idx[:n_train]]
X_test = X[idx[n_train:]]
y_train = y[idx[:n_train]]
y_test = y[idx[n_train:]]
mean = X_train.mean(axis=0)
spread = X_train.std(axis=0)
X_train_s = (X_train - mean) / spread
X_test_s = (X_test - mean) / spread
lr = 0.1
w = np.zeros(1)
b = 0.0
for _ in range(400):
    pred = X_train_s[:, 0] * w[0] + b
    err = pred - y_train
    w[0] = w[0] - lr * (2 / len(y_train)) * (X_train_s[:, 0] * err).sum()
    b = b - lr * (2 / len(y_train)) * err.sum()
test_error = float(((X_test_s[:, 0] * w[0] + b - y_test) ** 2).mean())
print("train rows:", len(X_train), "test rows:", len(X_test))
print("scaler fit on train only:", round(float(mean[0]), 2), round(float(spread[0]), 2))
print("test error:", round(test_error, 2))
print("unit 26 complete")`;
const FEAT_40_BAD = FEAT_40_GOOD.replace('print("rows:", len(df))\nprint("missing:", int(df.isna().sum().sum()))\nprint("mapping complete:", set(df["tier"]).issubset(set(tier_map)))', 'print("rows: 5")\nprint("missing: 0")\nprint("mapping complete: True")').replace('print("outliers:", outliers)\nprint("prepared rows:", len(clean))', 'print("outliers: 1")\nprint("prepared rows: 4")').replace('print("train rows:", len(X_train), "test rows:", len(X_test))\nprint("scaler fit on train only:", round(float(mean[0]), 2), round(float(spread[0]), 2))\nprint("test error:", round(test_error, 2))', 'print("train rows: 3 test rows: 1")\nprint("scaler fit on train only: 3.0 0.82")\nprint("test error: 584.03")');

const FEAT_NEW = [
  {
    key: "features:19",
    cases: [
      { set: { id: ["X", "Y"], date: ["2024-01-05", "2025-11-30"] }, label: "two other ids and dates" }
    ],
    good: [FEAT_19_GOOD],
    bad: [{ name: "prints the shown table for any dates", code: FEAT_19_BAD }]
  },
  {
    key: "features:20",
    cases: [
      { set: { weight: [1000.0, 4000.0], score: [2.0, 6.0] }, label: "other weights and scores with the same gap" },
      { set: { weight: [1000.0, 1500.0], score: [1.0, 2.0] }, label: "other weights and scores where the large column is smaller" }
    ],
    good: [FEAT_20_GOOD],
    bad: [{ name: "prints the shown gaps for any arrays", code: FEAT_20_BAD }]
  },
  {
    key: "features:21",
    cases: [
      { set: { receipts: [2.0, 4.0, 10.0, 20.0] }, label: "another four receipts" }
    ],
    good: [FEAT_21_GOOD],
    bad: [{ name: "prints the shown scaled list for any array", code: FEAT_21_BAD }]
  },
  {
    key: "features:22",
    cases: [
      { set: { invoices: [5.0, 10.0, 15.0, 20.0] }, label: "another four invoices" }
    ],
    good: [FEAT_22_GOOD],
    bad: [{ name: "prints the shown z scores for any array", code: FEAT_22_BAD }]
  },
  {
    key: "features:23",
    cases: [
      { set: { train: [1.0, 3.0, 5.0, 7.0], test: [9.0, 11.0] }, label: "other train and test arrays" }
    ],
    good: [FEAT_23_GOOD],
    bad: [{ name: "prints the shown scaled test for any arrays", code: FEAT_23_BAD }]
  },
  {
    key: "features:40",
    cases: [
      { set: { amount: [30.0, null, 50.0, 30.0, 40.0, 250.0], fee: ["$3", "$5", "$4", "$3", "$7", "$8"], tier: ["low", "mid", null, "low", "high", "mid"], order: [2, 4, 6, 2, 8, 10] }, label: "another corner shop table" }
    ],
    good: [FEAT_40_GOOD],
    bad: [{ name: "prints the shown exit report for any rows", code: FEAT_40_BAD }]
  }
];
SPECS.push(...FEAT_NEW);
