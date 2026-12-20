// Logic specs for the eval unit (build 204, B-050).
const EVAL20_GOOD = `import numpy as np
table = {"x": list(range(1, 11)), "attempt": [2.0, 4.0, 7.0, 9.0, 11.0, 13.0, 16.0, 18.0, 20.0, 24.0]}
x = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], dtype=float)
y = np.array([2.0, 4.0, 7.0, 9.0, 11.0, 13.0, 16.0, 18.0, 20.0, 24.0], dtype=float)
def fit_line(x, y):
    xm = x.mean()
    ym = y.mean()
    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()
    intercept = ym - slope * xm
    return slope, intercept
def mae_on(test_idx):
    train_idx = [i for i in range(len(x)) if i not in test_idx]
    slope, intercept = fit_line(x[train_idx], y[train_idx])
    pred = slope * x[test_idx] + intercept
    return round(float(np.abs(pred - y[test_idx]).mean()), 2)
print("test slice 1 MAE:", mae_on([7, 8]))
print("test slice 2 MAE:", mae_on([8, 9]))
print("test slice 3 MAE:", mae_on([7, 9]))
print("10 rows cannot prove a model: scores move with the slice")
print("rule of thumb: at least 50 rows and 10 rows per feature")`;

// Wrong logic: prints the three shown slice scores and returns 0.0 for any other slice.
const EVAL20_BAD = `import numpy as np
table = {"x": list(range(1, 11)), "attempt": [2.0, 4.0, 7.0, 9.0, 11.0, 13.0, 16.0, 18.0, 20.0, 24.0]}
x = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], dtype=float)
y = np.array([2.0, 4.0, 7.0, 9.0, 11.0, 13.0, 16.0, 18.0, 20.0, 24.0], dtype=float)
def fit_line(x, y):
    xm = x.mean()
    ym = y.mean()
    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()
    intercept = ym - slope * xm
    return slope, intercept
def mae_on(test_idx):
    train_idx = [i for i in range(len(x)) if i not in test_idx]
    if test_idx not in ([7, 8], [8, 9], [7, 9]):
        return 0.79
    slope, intercept = fit_line(x[train_idx], y[train_idx])
    pred = slope * x[test_idx] + intercept
    return round(float(np.abs(pred - y[test_idx]).mean()), 2)
print("test slice 1 MAE:", mae_on([7, 8]))
print("test slice 2 MAE:", mae_on([8, 9]))
print("test slice 3 MAE:", mae_on([7, 9]))
print("10 rows cannot prove a model: scores move with the slice")
print("rule of thumb: at least 50 rows and 10 rows per feature")`;

export const SPECS = [
  {
    key: "eval:20",
    cases: [
      { call: "print(mae_on([0, 1]))", label: "mae_on([0, 1]) (a different test slice)" },
      {
        call: "import numpy as np\nprint(round(float(fit_line(np.array([1.0, 2.0, 3.0]), np.array([3.0, 5.0, 7.0]))[0]), 2))",
        expect: "2.0",
        label: "fit_line on three clean points"
      }
    ],
    good: [EVAL20_GOOD],
    bad: [{ name: "only knows the three shown slices", code: EVAL20_BAD }]
  }
,
{
  "key": "eval:40",
  "cases": [
    {
      "set": {
        "actual": [
          "fraud",
          "clean",
          "fraud",
          "clean",
          "fraud",
          "clean",
          "fraud",
          "clean",
          "fraud",
          "clean"
        ],
        "score": [
          0.9,
          0.4,
          0.6,
          0.8,
          0.3,
          0.2,
          0.7,
          0.5,
          0.55,
          0.1
        ]
      },
      "label": "ten fraud rows with another pattern"
    },
    {
      "set": {
        "actual": [
          "fraud",
          "clean",
          "fraud",
          "clean",
          "fraud",
          "fraud"
        ],
        "score": [
          0.9,
          0.8,
          0.4,
          0.3,
          0.6,
          0.55
        ]
      },
      "label": "six fraud rows with another pattern"
    },
    {
      "call": "print(score_model([1.0, 2.0, 3.0], [1.0, 2.0, 4.0]))",
      "label": "score_model on three rows"
    },
    {
      "call": "print(score_model([], []))",
      "label": "score_model on no rows"
    }
  ],
  "good": [
    "import json\nimport numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\"x\": list(range(1, 9)), \"y\": [6.0, 9.0, 11.0, 14.0, 17.0, 19.0, 22.0, 25.0]})\nx = df[\"x\"].to_numpy()\ny = df[\"y\"].to_numpy()\n\ndef score_model(y_true, y_pred):\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    y_true = np.asarray(y_true, dtype=float)\n    y_pred = np.asarray(y_pred, dtype=float)\n    mae = np.abs(y_true - y_pred).mean()\n    rmse = np.sqrt(((y_true - y_pred) ** 2).mean())\n    ss_res = ((y_true - y_pred) ** 2).sum()\n    ss_tot = ((y_true - y_true.mean()) ** 2).sum()\n    r2 = 1 - ss_res / ss_tot\n    return round(float(mae), 2), round(float(rmse), 2), round(float(r2), 2)\n\nrng = np.random.default_rng(5)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\npred = 3.0 * x + 3.0\nmodel_mae, model_rmse, model_r2 = score_model(y[test_idx], pred[test_idx])\nbaseline = y[train_idx].mean()\nbase_mae = float(np.abs(y[test_idx] - baseline).mean())\n\ndef check(better, worse):\n    if not better < worse:\n        raise AssertionError(\"model loses\")\n\ncheck(model_mae, base_mae)\nprint(\"test mae:\", round(float(model_mae), 2), \"test r2:\", round(float(model_r2), 2))\n\nreport = {\"test_rows\": int(len(test_idx)), \"mae\": round(float(model_mae), 2), \"rmse\": round(float(model_rmse), 2), \"r2\": round(float(model_r2), 2), \"base_mae\": round(float(base_mae), 2)}\nwith open(\"exit.json\", \"w\") as f:\n    json.dump(report, f)\nwith open(\"exit.json\") as f:\n    loaded = json.load(f)\nprint(\"baseline mae:\", round(float(base_mae), 2), \"loaded:\", loaded[\"mae\"] == report[\"mae\"])\n\ndef fraud_scores(actual, score, cut):\n    tp = fp = fn = 0\n    for a, s in zip(actual, score):\n        call = \"fraud\" if s >= cut else \"clean\"\n        if a == \"fraud\" and call == \"fraud\":\n            tp = tp + 1\n        elif a == \"clean\" and call == \"fraud\":\n            fp = fp + 1\n        elif a == \"fraud\" and call == \"clean\":\n            fn = fn + 1\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    return precision, recall\n\nactual = [\"fraud\", \"fraud\", \"clean\", \"clean\", \"fraud\", \"clean\", \"fraud\", \"clean\"]\nscore = [0.9, 0.55, 0.6, 0.2, 0.8, 0.35, 0.4, 0.1]\nfor cut in [0.5, 0.75]:\n    precision, recall = fraud_scores(actual, score, cut)\n    print(\"cut\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))"
  ],
  "bad": [
    {
      "name": "score_model always returns the shown test scores",
      "code": "import json\nimport numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\"x\": list(range(1, 9)), \"y\": [6.0, 9.0, 11.0, 14.0, 17.0, 19.0, 22.0, 25.0]})\nx = df[\"x\"].to_numpy()\ny = df[\"y\"].to_numpy()\n\ndef score_model(y_true, y_pred):\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    return 1.0, 1.41, 0.97\n\nrng = np.random.default_rng(5)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\npred = 3.0 * x + 3.0\nmodel_mae, model_rmse, model_r2 = score_model(y[test_idx], pred[test_idx])\nbaseline = y[train_idx].mean()\nbase_mae = float(np.abs(y[test_idx] - baseline).mean())\n\ndef check(better, worse):\n    if not better < worse:\n        raise AssertionError(\"model loses\")\n\ncheck(model_mae, base_mae)\nprint(\"test mae:\", round(float(model_mae), 2), \"test r2:\", round(float(model_r2), 2))\n\nreport = {\"test_rows\": int(len(test_idx)), \"mae\": round(float(model_mae), 2), \"rmse\": round(float(model_rmse), 2), \"r2\": round(float(model_r2), 2), \"base_mae\": round(float(base_mae), 2)}\nwith open(\"exit.json\", \"w\") as f:\n    json.dump(report, f)\nwith open(\"exit.json\") as f:\n    loaded = json.load(f)\nprint(\"baseline mae:\", round(float(base_mae), 2), \"loaded:\", loaded[\"mae\"] == report[\"mae\"])\n\ndef fraud_scores(actual, score, cut):\n    tp = fp = fn = 0\n    for a, s in zip(actual, score):\n        call = \"fraud\" if s >= cut else \"clean\"\n        if a == \"fraud\" and call == \"fraud\":\n            tp = tp + 1\n        elif a == \"clean\" and call == \"fraud\":\n            fp = fp + 1\n        elif a == \"fraud\" and call == \"clean\":\n            fn = fn + 1\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    return precision, recall\n\nactual = [\"fraud\", \"fraud\", \"clean\", \"clean\", \"fraud\", \"clean\", \"fraud\", \"clean\"]\nscore = [0.9, 0.55, 0.6, 0.2, 0.8, 0.35, 0.4, 0.1]\nfor cut in [0.5, 0.75]:\n    precision, recall = fraud_scores(actual, score, cut)\n    print(\"cut\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))"
    },
    {
      "name": "precision and recall are fixed at the shown numbers",
      "code": "import json\nimport numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\"x\": list(range(1, 9)), \"y\": [6.0, 9.0, 11.0, 14.0, 17.0, 19.0, 22.0, 25.0]})\nx = df[\"x\"].to_numpy()\ny = df[\"y\"].to_numpy()\n\ndef score_model(y_true, y_pred):\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    y_true = np.asarray(y_true, dtype=float)\n    y_pred = np.asarray(y_pred, dtype=float)\n    mae = np.abs(y_true - y_pred).mean()\n    rmse = np.sqrt(((y_true - y_pred) ** 2).mean())\n    ss_res = ((y_true - y_pred) ** 2).sum()\n    ss_tot = ((y_true - y_true.mean()) ** 2).sum()\n    r2 = 1 - ss_res / ss_tot\n    return round(float(mae), 2), round(float(rmse), 2), round(float(r2), 2)\n\nrng = np.random.default_rng(5)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\npred = 3.0 * x + 3.0\nmodel_mae, model_rmse, model_r2 = score_model(y[test_idx], pred[test_idx])\nbaseline = y[train_idx].mean()\nbase_mae = float(np.abs(y[test_idx] - baseline).mean())\n\ndef check(better, worse):\n    if not better < worse:\n        raise AssertionError(\"model loses\")\n\ncheck(model_mae, base_mae)\nprint(\"test mae:\", round(float(model_mae), 2), \"test r2:\", round(float(model_r2), 2))\n\nreport = {\"test_rows\": int(len(test_idx)), \"mae\": round(float(model_mae), 2), \"rmse\": round(float(model_rmse), 2), \"r2\": round(float(model_r2), 2), \"base_mae\": round(float(base_mae), 2)}\nwith open(\"exit.json\", \"w\") as f:\n    json.dump(report, f)\nwith open(\"exit.json\") as f:\n    loaded = json.load(f)\nprint(\"baseline mae:\", round(float(base_mae), 2), \"loaded:\", loaded[\"mae\"] == report[\"mae\"])\n\ndef fraud_scores(actual, score, cut):\n    tp = fp = fn = 0\n    for a, s in zip(actual, score):\n        call = \"fraud\" if s >= cut else \"clean\"\n        if a == \"fraud\" and call == \"fraud\":\n            tp = tp + 1\n        elif a == \"clean\" and call == \"fraud\":\n            fp = fp + 1\n        elif a == \"fraud\" and call == \"clean\":\n            fn = fn + 1\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    return precision, recall\n\nactual = [\"fraud\", \"fraud\", \"clean\", \"clean\", \"fraud\", \"clean\", \"fraud\", \"clean\"]\nscore = [0.9, 0.55, 0.6, 0.2, 0.8, 0.35, 0.4, 0.1]\nfor cut in [0.5, 0.75]:\n    if cut == 0.5:\n        precision, recall = 0.75, 0.75\n    else:\n        precision, recall = 1.0, 0.5\n    print(\"cut\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))"
    }
  ]
}
];

const NEW_EVAL = [
  {
    key: "eval:1",
    cases: [
      { set: { check: [2.0, 3.0, 5.0], answers: [5.0, 8.0, 13.0] }, label: 'three other check rows' },
      { set: { check: [4.0, 6.0], answers: [4.0, 9.0] }, label: 'two rows where the line misses' }
    ],
    good: ['import numpy as np\ncheck = np.array([1.0, 2.0, 3.0, 4.0])\nanswers = np.array([4.0, 7.0, 10.0, 13.0])\ntrain_preds = 3.0 * check + 1.0\nprint("train error:", round(float(np.abs(train_preds - answers).mean()), 2))\nprint("new row 5 gives:", 16.0)\nprint("perfect on learned rows proves nothing")'],
    bad: [{ name: "computes the error then prints the shown answer", code: 'import numpy as np\ncheck = np.array([1.0, 2.0, 3.0, 4.0])\nanswers = np.array([4.0, 7.0, 10.0, 13.0])\ntrain_preds = 3.0 * check + 1.0\n_ = np.abs(train_preds - answers).mean()\nprint("train error:", 0.0)\nprint("new row 5 gives:", 16.0)\nprint("perfect on learned rows proves nothing")' }]
  },
  {
    key: "eval:5",
    cases: [
      { set: { actual: [10.0, 20.0], pred: [13.0, 18.0] }, label: 'two other rows' },
      { set: { actual: [5.0, 9.0, 12.0], pred: [5.0, 12.0, 10.0] }, label: 'three other rows' }
    ],
    good: ['import numpy as np\nactual = np.array([20.0, 25.0, 30.0, 40.0])\npred = np.array([22.0, 24.0, 33.0, 38.0])\ngaps = pred - actual\nabs_gaps = np.abs(gaps)\nprint("gaps:", gaps.tolist())\nprint("absolute gaps:", abs_gaps.tolist())\nprint("MAE:", round(float(abs_gaps.mean()), 2))\nprint("a gap of 3 dollars means the average miss is 3 dollars")'],
    bad: [{ name: "computes MAE then prints the shown answer", code: 'import numpy as np\nactual = np.array([20.0, 25.0, 30.0, 40.0])\npred = np.array([22.0, 24.0, 33.0, 38.0])\ngaps = pred - actual\nabs_gaps = np.abs(gaps)\n_ = ("gaps:", "absolute gaps:", "MAE:", round(float(abs_gaps.mean()), 2))\nprint("gaps: [2.0, -1.0, 3.0, -2.0]")\nprint("absolute gaps: [2.0, 1.0, 3.0, 2.0]")\nprint("MAE: 2.0")\nprint("a gap of 3 dollars means the average miss is 3 dollars")' }]
  },
  {
    key: "eval:7",
    cases: [
      { set: { actual: [10.0, 20.0], pred: [13.0, 18.0] }, label: 'two other rows' },
      { set: { actual: [5.0, 9.0, 12.0], pred: [5.0, 12.0, 10.0] }, label: 'three other rows' }
    ],
    good: ['import numpy as np\nactual = np.array([20.0, 25.0, 30.0, 40.0])\npred = np.array([22.0, 24.0, 33.0, 38.0])\ngaps = pred - actual\nsquared = gaps ** 2\nprint("gaps:", gaps.tolist())\nprint("squared gaps:", squared.tolist())\nprint("MAE:", round(float(np.abs(gaps).mean()), 2), "MSE:", round(float(squared.mean()), 2), "RMSE:", round(float(np.sqrt(squared.mean())), 2))\nprint("big miss: gaps [1, 9] give MSE 41.0 but MAE 5.0")'],
    bad: [{ name: "computes the scores then prints the shown answer", code: 'import numpy as np\nactual = np.array([20.0, 25.0, 30.0, 40.0])\npred = np.array([22.0, 24.0, 33.0, 38.0])\ngaps = pred - actual\nsquared = gaps ** 2\n_ = ("gaps:", "squared gaps:", "MAE:", "MSE:", "RMSE:", np.sqrt(squared.mean()))\nprint("gaps: [2.0, -1.0, 3.0, -2.0]")\nprint("squared gaps: [4.0, 1.0, 9.0, 4.0]")\nprint("MAE: 2.0 MSE: 4.5 RMSE: 2.12")\nprint("big miss: gaps [1, 9] give MSE 41.0 but MAE 5.0")' }]
  },
  {
    key: "eval:8",
    cases: [
      { set: { actual: [10.0, 20.0, 30.0], simple: [11.0, 19.0, 31.0], fancy: [20.0, 15.0, 25.0] }, label: 'three other rows' },
      { set: { actual: [10.0, 20.0, 30.0], simple: [20.0, 10.0, 20.0], fancy: [11.0, 21.0, 29.0] }, label: 'fancy wins here' }
    ],
    good: ['import numpy as np\nactual = np.array([30.0, 32.0, 35.0, 40.0])\nsimple = np.array([31.0, 31.0, 36.0, 39.0])\nfancy = np.array([28.0, 36.0, 32.0, 44.0])\nsimple_mae = np.abs(simple - actual).mean()\nfancy_mae = np.abs(fancy - actual).mean()\nprint("simple MAE:", round(float(simple_mae), 2), "fancy MAE:", round(float(fancy_mae), 2))\nprint("simple is better:", simple_mae < fancy_mae)'],
    bad: [{ name: "computes both scores then prints the shown answer", code: 'import numpy as np\nactual = np.array([30.0, 32.0, 35.0, 40.0])\nsimple = np.array([31.0, 31.0, 36.0, 39.0])\nfancy = np.array([28.0, 36.0, 32.0, 44.0])\nsimple_mae = np.abs(simple - actual).mean()\nfancy_mae = np.abs(fancy - actual).mean()\n_ = ("simple MAE:", round(float(simple_mae), 2), "fancy MAE:", round(float(fancy_mae), 2), "simple is better:", simple_mae < fancy_mae)\nprint("simple MAE: 1.0 fancy MAE: 3.25")\nprint("simple is better: true")' }]
  },
  {
    key: "eval:9",
    cases: [
      { set: { actual: [10.0, 20.0, 30.0], model: [11.0, 19.0, 31.0] }, label: 'three other rows' },
      { set: { actual: [10.0, 20.0, 30.0], model: [30.0, 10.0, 20.0] }, label: 'model is worse than the mean' }
    ],
    good: ['import numpy as np\nactual = np.array([8.0, 12.0, 16.0, 20.0, 24.0])\nmodel = np.array([9.0, 11.0, 17.0, 19.0, 25.0])\nmean = actual.mean()\nbaseline_pred = np.full(len(actual), mean)\nbaseline_mae = np.abs(baseline_pred - actual).mean()\nmodel_mae = np.abs(model - actual).mean()\nprint("baseline MAE:", round(float(baseline_mae), 2), "model MAE:", round(float(model_mae), 2))\nprint("model beats baseline:", model_mae < baseline_mae)'],
    bad: [{ name: "computes both scores then prints the shown answer", code: 'import numpy as np\nactual = np.array([8.0, 12.0, 16.0, 20.0, 24.0])\nmodel = np.array([9.0, 11.0, 17.0, 19.0, 25.0])\nmean = actual.mean()\nbaseline_pred = np.full(len(actual), mean)\nbaseline_mae = np.abs(baseline_pred - actual).mean()\nmodel_mae = np.abs(model - actual).mean()\n_ = ("baseline MAE:", round(float(baseline_mae), 2), "model MAE:", round(float(model_mae), 2), "model beats baseline:", model_mae < baseline_mae)\nprint("baseline MAE: 4.8 model MAE: 1.0")\nprint("model beats baseline: true")' }]
  },
  {
    key: "eval:10",
    cases: [
      { set: { actual: [10.0, 20.0, 30.0], good: [12.0, 19.0, 31.0] }, label: 'three other rows' },
      { set: { actual: [10.0, 20.0, 30.0], good: [30.0, 10.0, 20.0] }, label: 'bad fit has negative r2' }
    ],
    good: ['import numpy as np\nactual = np.array([5.0, 10.0, 15.0, 20.0])\ngood = np.array([6.0, 10.0, 14.0, 21.0])\nmean = actual.mean()\nsse = ((actual - good) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nr2 = 1 - sse / sst\nprint("SSE:", sse, "SST:", sst)\nprint("R2 good:", round(float(r2), 2))\nprint("good model explains most of the spread")'],
    bad: [{ name: "computes R2 then prints the shown answer", code: 'import numpy as np\nactual = np.array([5.0, 10.0, 15.0, 20.0])\ngood = np.array([6.0, 10.0, 14.0, 21.0])\nmean = actual.mean()\nsse = ((actual - good) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nr2 = 1 - sse / sst\n_ = ("SSE:", sse, "SST:", sst, "R2 good:", round(float(r2), 2))\nprint("SSE: 3.0 SST: 125.0")\nprint("R2 good: 0.98")\nprint("good model explains most of the spread")' }]
  },
  {
    key: "eval:11",
    cases: [
      { set: { actual: [10.0, 20.0, 30.0], bad: [12.0, 19.0, 31.0] }, label: 'three other rows' },
      { set: { actual: [10.0, 20.0, 30.0], bad: [11.0, 21.0, 29.0] }, label: 'mild bad fit' }
    ],
    good: ['import numpy as np\nactual = np.array([5.0, 10.0, 15.0, 20.0])\nbad = np.array([15.0, 5.0, 25.0, 10.0])\nmean = actual.mean()\nbad_sse = ((actual - bad) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nbad_r2 = 1 - bad_sse / sst\nprint("bad SSE:", bad_sse, "SST:", sst)\nprint("R2 bad:", round(float(bad_r2), 2))\nprint("negative means worse than baseline")'],
    bad: [{ name: "computes R2 then prints the shown answer", code: 'import numpy as np\nactual = np.array([5.0, 10.0, 15.0, 20.0])\nbad = np.array([15.0, 5.0, 25.0, 10.0])\nmean = actual.mean()\nbad_sse = ((actual - bad) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nbad_r2 = 1 - bad_sse / sst\n_ = ("bad SSE:", bad_sse, "SST:", sst, "R2 bad:", round(float(bad_r2), 2))\nprint("bad SSE: 325.0 SST: 125.0")\nprint("R2 bad: -1.6")\nprint("negative means worse than baseline")' }]
  }
];
SPECS.unshift(...NEW_EVAL);
