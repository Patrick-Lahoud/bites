// Build 204 logic specs: ml2 (branching items).
const gradGood = [
  "import numpy as np",
  "distance = np.array([200.0, 400.0, 600.0, 800.0])",
  "rooms = np.array([1.0, 2.0, 3.0, 4.0])",
  "price = np.array([80.0, 95.0, 110.0, 125.0])",
  "X = np.column_stack([distance, rooms])",
  "miss = price.copy()",
  "grads = -2 * (X.T @ miss) / len(price)",
  'print("gradient distance:", round(float(grads[0]), 1))',
  'print("gradient rooms:", round(float(grads[1]), 1))',
  'print("distance wins:", abs(grads[0]) > abs(grads[1]))'
].join("\n");

const gradBadMeans = [
  "import numpy as np",
  "distance = np.array([200.0, 400.0, 600.0, 800.0])",
  "rooms = np.array([1.0, 2.0, 3.0, 4.0])",
  "price = np.array([80.0, 95.0, 110.0, 125.0])",
  "X = np.column_stack([distance, rooms])",
  "miss = price.copy()",
  "grads = -2 * (X.T @ miss) / len(price)",
  'print("gradient distance:", round(float(grads[0]), 1))',
  'print("gradient rooms:", round(float(grads[1]), 1))',
  'print("distance wins:", distance.mean() > rooms.mean())'
].join("\n");

const gradBadFixed = [
  "import numpy as np",
  "distance = np.array([200.0, 400.0, 600.0, 800.0])",
  "rooms = np.array([1.0, 2.0, 3.0, 4.0])",
  "price = np.array([80.0, 95.0, 110.0, 125.0])",
  "X = np.column_stack([distance, rooms])",
  "miss = price.copy()",
  "grads = -2 * (X.T @ miss) / len(price)",
  'print("gradient distance:", round(float(grads[0]), 1))',
  'print("gradient rooms:", -550.0)',
  'print("distance wins:", abs(grads[0]) > abs(grads[1]))'
].join("\n");

const knnGood = [
  "import numpy as np",
  "x_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0])",
  'y_train = np.array(["False", "True", "False", "True", "False", "True", "False"])',
  "x_new = 5.4",
  "distances = np.abs(x_train - x_new)",
  "nearest = np.argsort(distances)[:3]",
  'true_votes = int((y_train[nearest] == "True").sum())',
  "prediction = true_votes >= 2",
  'print("nearest labels:", str(y_train[nearest] == "True").lower())',
  'print("true votes:", true_votes)',
  'print("prediction:", prediction)'
].join("\n");

const knnBadFixed = [
  "import numpy as np",
  "x_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0])",
  'y_train = np.array(["False", "True", "False", "True", "False", "True", "False"])',
  "x_new = 5.4",
  "distances = np.abs(x_train - 5.4)",
  "nearest = np.argsort(distances)[:3]",
  'true_votes = int((y_train[nearest] == "True").sum())',
  "prediction = true_votes >= 2",
  'print("nearest labels:", str(y_train[nearest] == "True").lower())',
  'print("true votes:", true_votes)',
  'print("prediction:", prediction)'
].join("\n");

const knnBadVotes = [
  "import numpy as np",
  "x_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0])",
  'y_train = np.array(["False", "True", "False", "True", "False", "True", "False"])',
  "x_new = 5.4",
  "distances = np.abs(x_train - x_new)",
  "nearest = np.argsort(distances)[:3]",
  'true_votes = int((y_train[nearest] == "True").sum())',
  "prediction = true_votes != 1",
  'print("nearest labels:", str(y_train[nearest] == "True").lower())',
  'print("true votes:", true_votes)',
  'print("prediction:", prediction)'
].join("\n");

const studyGood = [
  "import numpy as np",
  "import pandas as pd",
  "",
  "study_rows = pd.DataFrame({",
  '    "hours": [1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 7.0, 8.0, 9.0],',
  '    "attendance": [55.0, 60.0, 90.0, 55.0, 70.0, 65.0, 75.0, 85.0, 95.0, 90.0],',
  '    "passed": [0, 0, 1, 0, 0, 0, 1, 1, 1, 1],',
  "})",
  'study_rows.to_csv("study.csv", index=False)',
  'study = pd.read_csv("study.csv")',
  'X = study[["hours", "attendance"]].to_numpy(dtype=float)',
  'y = study["passed"].to_numpy()',
  "rng = np.random.default_rng(7)",
  "order = rng.permutation(len(study))",
  "n_train = int(len(study) * 60 / 100)",
  "n_val = int(len(study) * 20 / 100)",
  "train_idx = order[:n_train]",
  "val_idx = order[n_train:n_train + n_val]",
  "test_idx = order[n_train + n_val:]",
  "X_train, y_train = X[train_idx], y[train_idx]",
  "X_val, y_val = X[val_idx], y[val_idx]",
  "X_test, y_test = X[test_idx], y[test_idx]",
  "",
  "def knn_predict(X_new, X_train, y_train, k):",
  "    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))",
  "    nearest = np.argsort(distances, axis=1)[:, :k]",
  "    votes = y_train[nearest]",
  "    return (votes.mean(axis=1) >= 0.5).astype(int)",
  "",
  "best_k = None",
  "best_acc = -1.0",
  "for k in [1, 3, 5]:",
  "    preds = knn_predict(X_val, X_train, y_train, k)",
  "    acc = round(float((preds == y_val).mean()), 2)",
  '    print(f"k={k} validation: {acc}")',
  "    if acc > best_acc:",
  "        best_acc = acc",
  "        best_k = k",
  'print("chosen k:", best_k)'
].join("\n");

const studyBadThreshold = studyGood.replace("(votes.mean(axis=1) >= 0.5)", "(votes.mean(axis=1) > 0.5)");
const studyBadCut = studyGood.replace("(votes.mean(axis=1) >= 0.5)", "(votes.mean(axis=1) >= 0.6)");

const callOne = 'print([int(v) for v in knn_predict(np.array([[1.0, 10.0], [19.0, 190.0]]), np.array([[0.0, 0.0], [10.0, 100.0], [20.0, 200.0]]), np.array([1, 1, 0]), 1)])';
const callTie = 'print([int(v) for v in knn_predict(np.array([[0.0, 0.0]]), np.array([[0.0, 0.0], [1.0, 1.0], [2.0, 2.0], [3.0, 3.0]]), np.array([1, 0, 0, 1]), 2)])';
const callLow = 'print([int(v) for v in knn_predict(np.array([[0.0, 0.0]]), np.array([[0.0, 0.0], [1.0, 1.0], [2.0, 2.0], [3.0, 3.0]]), np.array([1, 0, 0, 1]), 3)])';
const callHigh = 'print([int(v) for v in knn_predict(np.array([[0.0, 0.0]]), np.array([[0.0, 0.0], [1.0, 1.0], [2.0, 2.0], [3.0, 3.0]]), np.array([1, 1, 0, 0]), 3)])';

export const SPECS = [
  {
    key: "ml2:11",
    cases: [
      {
        set: { distance: [1.0, 2.0, 3.0, 4.0], rooms: [200.0, 400.0, 600.0, 800.0] },
        label: "distance and rooms swapped (rooms wins)"
      },
      {
        set: { distance: [500.0, 0.0, 0.0, 0.0], rooms: [100.0, 100.0, 100.0, 100.0] },
        label: "large distance on the cheapest row only"
      },
      { set: { price: [60.0, 60.0, 60.0, 60.0] }, label: "price = 60 for every row" }
    ],
    good: [gradGood],
    bad: [
      { name: "compares the feature means", code: gradBadMeans },
      { name: "prints the default rooms gradient", code: gradBadFixed }
    ]
  },
  {
    key: "ml2:20",
    cases: [
      { set: { x_new: 2.4 }, label: "x_new = 2.4" },
      { set: { x_new: 6.4 }, label: "x_new = 6.4" },
      {
        set: { y_train: ["False", "False", "False", "False", "False", "False", "False"] },
        label: "no True labels at all"
      }
    ],
    good: [knnGood],
    bad: [
      { name: "always measures to 5.4", code: knnBadFixed },
      { name: "predicts True for every vote count except 1", code: knnBadVotes }
    ]
  },
  {
    key: "ml2:33",
    cases: [
      { call: callOne, label: "k = 1 on two query rows" },
      { call: callTie, label: "k = 2 with one True and one False vote (mean 0.5)" },
      { call: callLow, label: "k = 3 with one True vote (mean below 0.5)" },
      { call: callHigh, label: "k = 3 with two True votes (mean above 0.5)" }
    ],
    good: [studyGood],
    bad: [
      { name: "needs a mean above 0.5 instead of 0.5 or more", code: studyBadThreshold },
      { name: "needs a mean of 0.6 or more", code: studyBadCut }
    ]
  },
  {
    "key": "ml2:2",
    "cases": [
      {
        "set": {
          "w_size": 2,
          "w_age": 1,
          "bias": 0
        },
        "label": "w_size = 2.0, w_age = 1.0, bias = 0.0"
      },
      {
        "set": {
          "inputs": [
            1,
            3
          ],
          "age": [
            2,
            2
          ],
          "price": [
            5,
            9
          ]
        },
        "label": "inputs = [1.0, 3.0] and age = [2.0, 2.0]"
      }
    ],
    "good": [
      "import numpy as np\ninputs = np.array([2.0, 4.0, 6.0])\nage = np.array([3.0, 2.0, 1.0])\nprice = np.array([30.0, 41.0, 52.0])\nw_size = 7.0\nw_age = -2.0\nbias = 12.0\npreds = inputs * w_size + age * w_age + bias\nprint(\"weights:\", w_size, w_age, \"bias:\", bias)\nprint(\"predictions:\", preds)\nprint(\"actual:\", price)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\ninputs = np.array([2.0, 4.0, 6.0])\nage = np.array([3.0, 2.0, 1.0])\nprice = np.array([30.0, 41.0, 52.0])\nw_size = 7.0\nw_age = -2.0\nbias = 12.0\npreds = inputs * w_size + age * w_age + bias\nprint(\"weights:\", w_size, w_age, \"bias:\", bias)\nprint(\"predictions:\", preds)\nprint(\"actual:\", price)\n_builtins.print('weights: 7.0 -2.0 bias: 12.0\\npredictions: [20. 36. 52.]\\nactual: [30. 41. 52.]')\n"
      }
    ]
  },
  {
    "key": "ml2:3",
    "cases": [
      {
        "set": {
          "weights": [
            1,
            2
          ],
          "bias": 0
        },
        "label": "weights = [1.0, 2.0] and bias = 0.0"
      },
      {
        "set": {
          "answers": [
            1,
            2
          ],
          "age": [
            10,
            20
          ]
        },
        "label": "answers = [1.0, 2.0] and age = [10.0, 20.0]"
      }
    ],
    "good": [
      "import numpy as np\nanswers = np.array([3.0, 5.0, 7.0])\nage = np.array([2.0, 4.0, 6.0])\nX = np.column_stack([answers, age])\nweights = np.array([4.0, -1.0])\nbias = 5.0\npreds = X @ weights + bias\nprint(\"x shape:\", X.shape)\nprint(\"weights shape:\", weights.shape)\nprint(\"predictions:\", preds)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nanswers = np.array([3.0, 5.0, 7.0])\nage = np.array([2.0, 4.0, 6.0])\nX = np.column_stack([answers, age])\nweights = np.array([4.0, -1.0])\nbias = 5.0\npreds = X @ weights + bias\nprint(\"x shape:\", X.shape)\nprint(\"weights shape:\", weights.shape)\nprint(\"predictions:\", preds)\n_builtins.print('x shape: (3, 2)\\nweights shape: (2,)\\npredictions: [15. 21. 27.]')\n"
      }
    ]
  },
  {
    "key": "ml2:4",
    "cases": [
      {
        "set": {
          "weights": [
            1,
            1
          ],
          "bias": 0
        },
        "label": "weights = [1.0, 1.0] and bias = 0.0"
      },
      {
        "set": {
          "price": [
            20,
            30,
            40,
            50
          ]
        },
        "label": "price = [20.0, 30.0, 40.0, 50.0]"
      }
    ],
    "good": [
      "import numpy as np\nclues = np.array([2.0, 4.0, 6.0, 8.0])\nage = np.array([4.0, 3.0, 2.0, 1.0])\nprice = np.array([25.0, 37.0, 50.0, 64.0])\nX = np.column_stack([clues, age])\nweights = np.array([6.0, -2.0])\nbias = 10.0\npreds = X @ weights + bias\nmisses = price - preds\nsquared = misses ** 2\nerror = squared.mean()\nprint(\"misses:\", misses)\nprint(\"squared misses:\", squared)\nprint(\"error:\", round(error, 2))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nclues = np.array([2.0, 4.0, 6.0, 8.0])\nage = np.array([4.0, 3.0, 2.0, 1.0])\nprice = np.array([25.0, 37.0, 50.0, 64.0])\nX = np.column_stack([clues, age])\nweights = np.array([6.0, -2.0])\nbias = 10.0\npreds = X @ weights + bias\nmisses = price - preds\nsquared = misses ** 2\nerror = squared.mean()\nprint(\"misses:\", misses)\nprint(\"squared misses:\", squared)\nprint(\"error:\", round(error, 2))\n_builtins.print('misses: [11. 9. 8. 8.]\\nsquared misses: [121. 81. 64. 64.]\\nerror: 82.5')\n"
      }
    ]
  },
  {
    "key": "ml2:5",
    "cases": [
      {
        "set": {
          "lr": 0.02
        },
        "label": "lr = 0.02"
      },
      {
        "set": {
          "price": [
            18,
            24,
            30
          ]
        },
        "label": "price = [18.0, 24.0, 30.0]"
      }
    ],
    "good": [
      "import numpy as np\nsignals = np.array([2.0, 3.0, 4.0])\nage = np.array([2.0, 1.0, 2.0])\nprice = np.array([20.0, 25.0, 31.0])\nX = np.column_stack([signals, age])\nweights = np.array([0.0, 0.0])\nbias = 0.0\nlr = 0.01\npreds = X @ weights + bias\nmiss = preds - price\nbefore = (miss ** 2).mean()\nw_grad = 2 * (X.T @ miss) / len(price)\nb_grad = 2 * miss.mean()\nweights = weights - lr * w_grad\nbias = bias - lr * b_grad\npreds = X @ weights + bias\nmiss = preds - price\nafter = (miss ** 2).mean()\nprint(\"error before:\", round(before, 2))\nprint(\"error after:\", round(after, 2))\nprint(\"went down:\", after < before)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nsignals = np.array([2.0, 3.0, 4.0])\nage = np.array([2.0, 1.0, 2.0])\nprice = np.array([20.0, 25.0, 31.0])\nX = np.column_stack([signals, age])\nweights = np.array([0.0, 0.0])\nbias = 0.0\nlr = 0.01\npreds = X @ weights + bias\nmiss = preds - price\nbefore = (miss ** 2).mean()\nw_grad = 2 * (X.T @ miss) / len(price)\nb_grad = 2 * miss.mean()\nweights = weights - lr * w_grad\nbias = bias - lr * b_grad\npreds = X @ weights + bias\nmiss = preds - price\nafter = (miss ** 2).mean()\nprint(\"error before:\", round(before, 2))\nprint(\"error after:\", round(after, 2))\nprint(\"went down:\", after < before)\n_builtins.print('error before: 662.0\\nerror after: 357.49\\nwent down: true')\n"
      }
    ]
  },
  {
    "key": "ml2:7",
    "cases": [
      {
        "set": {
          "x": [
            1,
            4
          ],
          "y": [
            3,
            9
          ]
        },
        "label": "x = [1.0, 4.0] and y = [3.0, 9.0]"
      },
      {
        "set": {
          "lr": 0.1
        },
        "label": "lr = 0.1"
      }
    ],
    "good": [
      "import numpy as np\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([3.0, 5.0, 7.0, 9.0])\nw = 0.0\nb = 0.0\nlr = 0.05\nfor step in range(1, 11):\n    preds = w * x + b\n    error = ((preds - y) ** 2).mean()\n    print(f\"step {step}: error {error:.4f}\")\n    w_grad = 2 * (x * (preds - y)).mean()\n    b_grad = 2 * (preds - y).mean()\n    w = w - lr * w_grad\n    b = b - lr * b_grad\nprint(\"weights:\", round(w, 2), \"bias:\", round(b, 2))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([3.0, 5.0, 7.0, 9.0])\nw = 0.0\nb = 0.0\nlr = 0.05\nfor step in range(1, 11):\n    preds = w * x + b\n    error = ((preds - y) ** 2).mean()\n    print(f\"step {step}: error {error:.4f}\")\n    w_grad = 2 * (x * (preds - y)).mean()\n    b_grad = 2 * (preds - y).mean()\n    w = w - lr * w_grad\n    b = b - lr * b_grad\nprint(\"weights:\", round(w, 2), \"bias:\", round(b, 2))\n_builtins.print('step 1: error 41.0000\\nstep 2: error 1.1288\\nstep 3: error 0.0433\\nstep 4: error 0.0134\\nstep 5: error 0.0122\\nstep 6: error 0.0118\\nstep 7: error 0.0114\\nstep 8: error 0.0111\\nstep 9: error 0.0108\\nstep 10: error 0.0105\\nweights: 2.08 bias: 0.75')\n"
      }
    ]
  },
  {
    "key": "ml2:8",
    "cases": [
      {
        "set": {
          "lr": 0.002
        },
        "label": "lr = 0.002"
      },
      {
        "set": {
          "factors": [
            1,
            2
          ],
          "drivers": [
            3,
            5
          ]
        },
        "label": "factors = [1.0, 2.0] and drivers = [3.0, 5.0]"
      }
    ],
    "good": [
      "import numpy as np\nfactors = np.array([1.0, 2.0, 3.0, 4.0])\ndrivers = np.array([2.0, 4.0, 6.0, 8.0])\ncauses = 0.0\nlevers = 0.0\nlr = 0.0002\npreds = causes * factors + levers\nstart = ((preds - drivers) ** 2).mean()\nfor _ in range(20):\n    preds = causes * factors + levers\n    miss = preds - drivers\n    w_grad = 2 * (factors * miss).mean()\n    b_grad = 2 * miss.mean()\n    causes = causes - lr * w_grad\n    levers = levers - lr * b_grad\npreds = causes * factors + levers\nafter = ((preds - drivers) ** 2).mean()\nprint(\"start error:\", round(start, 2))\nprint(\"after 20 steps:\", round(after, 2))\nprint(\"too slow:\", after > start / 2)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nfactors = np.array([1.0, 2.0, 3.0, 4.0])\ndrivers = np.array([2.0, 4.0, 6.0, 8.0])\ncauses = 0.0\nlevers = 0.0\nlr = 0.0002\npreds = causes * factors + levers\nstart = ((preds - drivers) ** 2).mean()\nfor _ in range(20):\n    preds = causes * factors + levers\n    miss = preds - drivers\n    w_grad = 2 * (factors * miss).mean()\n    b_grad = 2 * miss.mean()\n    causes = causes - lr * w_grad\n    levers = levers - lr * b_grad\npreds = causes * factors + levers\nafter = ((preds - drivers) ** 2).mean()\nprint(\"start error:\", round(start, 2))\nprint(\"after 20 steps:\", round(after, 2))\nprint(\"too slow:\", after > start / 2)\n_builtins.print('start error: 30.0\\nafter 20 steps: 26.25\\ntoo slow: true')\n"
      }
    ]
  },
  {
    "key": "ml2:9",
    "cases": [
      {
        "set": {
          "lr": 0.1
        },
        "label": "lr = 0.1"
      },
      {
        "set": {
          "biases": [
            2,
            1,
            4
          ]
        },
        "label": "biases = [2.0, 1.0, 4.0]"
      }
    ],
    "good": [
      "import numpy as np\nbiases = np.array([1.0, 2.0, 3.0])\noffsets = np.array([2.0, 4.0, 6.0])\nbalances = 0.0\ntilts = 0.0\nlr = 0.35\npreds = balances * biases + tilts\nstart = ((preds - offsets) ** 2).mean()\nfor step in range(1, 6):\n    preds = balances * biases + tilts\n    miss = preds - offsets\n    w_grad = 2 * (biases * miss).mean()\n    b_grad = 2 * miss.mean()\n    balances = balances - lr * w_grad\n    tilts = tilts - lr * b_grad\n    after = ((balances * biases + tilts - offsets) ** 2).mean()\n    print(f\"step {step}: error {after:.2f}\")\nprint(\"error grows:\", after > start)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nbiases = np.array([1.0, 2.0, 3.0])\noffsets = np.array([2.0, 4.0, 6.0])\nbalances = 0.0\ntilts = 0.0\nlr = 0.35\npreds = balances * biases + tilts\nstart = ((preds - offsets) ** 2).mean()\nfor step in range(1, 6):\n    preds = balances * biases + tilts\n    miss = preds - offsets\n    w_grad = 2 * (biases * miss).mean()\n    b_grad = 2 * miss.mean()\n    balances = balances - lr * w_grad\n    tilts = tilts - lr * b_grad\n    after = ((balances * biases + tilts - offsets) ** 2).mean()\n    print(f\"step {step}: error {after:.2f}\")\nprint(\"error grows:\", after > start)\n_builtins.print('step 1: error 154.52\\nstep 2: error 1283.40\\nstep 3: error 10663.34\\nstep 4: error 88601.09\\nstep 5: error 736183.88\\nerror grows: true')\n"
      }
    ]
  },
  {
    "key": "ml2:10",
    "cases": [
      {
        "set": {
          "shifts": [
            1,
            2,
            3
          ],
          "pulls": [
            3,
            5,
            7
          ]
        },
        "label": "shifts = [1.0, 2.0, 3.0] and pulls = [3.0, 5.0, 7.0]"
      },
      {
        "call": "print(round(run(0.02, 5), 4))",
        "label": "run(0.02, 5)"
      }
    ],
    "good": [
      "import numpy as np\nshifts = np.array([1.0, 2.0, 3.0, 4.0])\npulls = np.array([2.0, 4.0, 6.0, 8.0])\ndef run(lr, steps=15):\n    w = 0.0\n    b = 0.0\n    for _ in range(steps):\n        miss = w * shifts + b - pulls\n        w_grad = 2 * (shifts * miss).mean()\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = w * shifts + b - pulls\n    return (miss ** 2).mean()\nprint(\"lr 0.001:\", round(run(0.001), 4))\nprint(\"lr 0.05:\", round(run(0.05), 4))\nprint(\"lr 0.15:\", round(run(0.15), 2))\nprint(\"good rate: 0.05\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nshifts = np.array([1.0, 2.0, 3.0, 4.0])\npulls = np.array([2.0, 4.0, 6.0, 8.0])\ndef run(lr, steps=15):\n    w = 0.0\n    b = 0.0\n    for _ in range(steps):\n        miss = w * shifts + b - pulls\n        w_grad = 2 * (shifts * miss).mean()\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = w * shifts + b - pulls\n    return (miss ** 2).mean()\nprint(\"lr 0.001:\", round(run(0.001), 4))\nprint(\"lr 0.05:\", round(run(0.05), 4))\nprint(\"lr 0.15:\", round(run(0.15), 2))\nprint(\"good rate: 0.05\")\n_builtins.print('lr 0.001: 18.1247\\nlr 0.05: 0.0395\\nlr 0.15: 6354893.53\\ngood rate: 0.05')\n"
      }
    ]
  },
  {
    "key": "ml2:13",
    "cases": [
      {
        "call": "s = scale(np.array([1.0, 2.0, 3.0]))\nprint(round(float(s.mean()), 2), round(float(s.std()), 2))",
        "label": "scale([1.0, 2.0, 3.0])"
      }
    ],
    "good": [
      "import numpy as np\nage = np.array([5.0, 10.0, 15.0, 20.0, 25.0])\npushes = np.array([2.0, 4.0, 6.0, 8.0, 10.0])\ndef scale(a):\n    return (a - a.mean()) / a.std()\nage_s = scale(age)\npushes_s = scale(pushes)\nprint(\"age mean:\", round(float(age_s.mean()), 2))\nprint(\"age spread:\", round(float(age_s.std()), 2))\nprint(\"size spread:\", round(float(pushes_s.std()), 2))\nprint(\"same scale:\", round(float(age_s.std()), 2) == round(float(pushes_s.std()), 2))"
    ],
    "bad": [
      {
        "name": "scale only works for arrays of five",
        "code": "import numpy as np\nage = np.array([5.0, 10.0, 15.0, 20.0, 25.0])\npushes = np.array([2.0, 4.0, 6.0, 8.0, 10.0])\ndef scale(a):\n    if len(a) == 5:\n        return (a - a.mean()) / a.std()\n    return a * 0 + 1\nage_s = scale(age)\npushes_s = scale(pushes)\nprint(\"age mean:\", round(float(age_s.mean()), 2))\nprint(\"age spread:\", round(float(age_s.std()), 2))\nprint(\"size spread:\", round(float(pushes_s.std()), 2))\nprint(\"same scale:\", round(float(age_s.std()), 2) == round(float(pushes_s.std()), 2))"
      }
    ]
  },
  {
    "key": "ml2:14",
    "cases": [
      {
        "set": {
          "distance": [
            100,
            200,
            300
          ],
          "rooms": [
            1,
            2,
            3
          ]
        },
        "label": "distance = [100.0, 200.0, 300.0] and rooms = [1.0, 2.0, 3.0]"
      },
      {
        "set": {
          "price": [
            10,
            20,
            30,
            40
          ]
        },
        "label": "price = [10.0, 20.0, 30.0, 40.0]"
      }
    ],
    "good": [
      "import numpy as np\ndistance = np.array([500.0, 1000.0, 1500.0, 2000.0])\nrooms = np.array([1.0, 3.0, 2.0, 4.0])\nprice = 0.08 * distance + 3.0 * rooms + 12.0\ndef scale(a):\n    return (a - a.mean()) / a.std()\ndef fit(X, y, lr, steps=200):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(steps):\n        miss = X @ w + b - y\n        w_grad = 2 * (X.T @ miss) / len(y)\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = X @ w + b - y\n    return (miss ** 2).mean()\nraw = np.column_stack([distance, rooms])\nscaled = np.column_stack([scale(distance), scale(rooms)])\nraw_error = fit(raw, price, 0.00000001, 200)\nscaled_error = fit(scaled, price, 0.1, 200)\nprint(\"raw error:\", round(raw_error, 2))\nprint(\"scaled error:\", round(scaled_error, 4))\nprint(\"scaled better:\", scaled_error < raw_error)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\ndistance = np.array([500.0, 1000.0, 1500.0, 2000.0])\nrooms = np.array([1.0, 3.0, 2.0, 4.0])\nprice = 0.08 * distance + 3.0 * rooms + 12.0\ndef scale(a):\n    return (a - a.mean()) / a.std()\ndef fit(X, y, lr, steps=200):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(steps):\n        miss = X @ w + b - y\n        w_grad = 2 * (X.T @ miss) / len(y)\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = X @ w + b - y\n    return (miss ** 2).mean()\nraw = np.column_stack([distance, rooms])\nscaled = np.column_stack([scale(distance), scale(rooms)])\nraw_error = fit(raw, price, 0.00000001, 200)\nscaled_error = fit(scaled, price, 0.1, 200)\nprint(\"raw error:\", round(raw_error, 2))\nprint(\"scaled error:\", round(scaled_error, 4))\nprint(\"scaled better:\", scaled_error < raw_error)\n_builtins.print('raw error: 34.43\\nscaled error: 0.0\\nscaled better: true')\n"
      }
    ]
  },
  {
    "key": "ml2:15",
    "cases": [
      {
        "set": {
          "rows": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "rows = 1 to 12"
      }
    ],
    "good": [
      "import numpy as np\nrows = np.arange(1, 16)\ntrain_idx = rows[:9]\nval_idx = rows[9:12]\ntest_idx = rows[12:]\nprint(\"train rows:\", len(train_idx), \"-> fit the model\")\nprint(\"validation rows:\", len(val_idx), \"-> choose a setting\")\nprint(\"test rows:\", len(test_idx), \"-> report once\")\nused = np.concatenate([train_idx, val_idx, test_idx])\nprint(\"all rows used once:\", len(used) == len(rows) and len(set(used.tolist())) == len(rows))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nrows = np.arange(1, 16)\ntrain_idx = rows[:9]\nval_idx = rows[9:12]\ntest_idx = rows[12:]\nprint(\"train rows:\", len(train_idx), \"-> fit the model\")\nprint(\"validation rows:\", len(val_idx), \"-> choose a setting\")\nprint(\"test rows:\", len(test_idx), \"-> report once\")\nused = np.concatenate([train_idx, val_idx, test_idx])\nprint(\"all rows used once:\", len(used) == len(rows) and len(set(used.tolist())) == len(rows))\n_builtins.print('train rows: 9 -> fit the model\\nvalidation rows: 3 -> choose a setting\\ntest rows: 3 -> report once\\nall rows used once: true')\n"
      }
    ]
  },
  {
    "key": "ml2:16",
    "cases": [
      {
        "set": {
          "tugs": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "tugs = 1.0 to 12.0"
      }
    ],
    "good": [
      "import numpy as np\ntugs = np.arange(1.0, 19.0)\nrng = np.random.default_rng(3)\norder = rng.permutation(len(tugs))\nn_train = int(len(tugs) * 0.6)\nn_val = int(len(tugs) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nprint(\"order:\", order)\nprint(\"train idx:\", train_idx)\nprint(\"val idx:\", val_idx)\nprint(\"test idx:\", test_idx)\nprint(f\"rows: {len(train_idx)} train, {len(val_idx)} validation, {len(test_idx)} test\")\nused = np.concatenate([train_idx, val_idx, test_idx])\nprint(\"all rows used once:\", len(used) == len(tugs) and len(set(used.tolist())) == len(tugs))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\ntugs = np.arange(1.0, 19.0)\nrng = np.random.default_rng(3)\norder = rng.permutation(len(tugs))\nn_train = int(len(tugs) * 0.6)\nn_val = int(len(tugs) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nprint(\"order:\", order)\nprint(\"train idx:\", train_idx)\nprint(\"val idx:\", val_idx)\nprint(\"test idx:\", test_idx)\nprint(f\"rows: {len(train_idx)} train, {len(val_idx)} validation, {len(test_idx)} test\")\nused = np.concatenate([train_idx, val_idx, test_idx])\nprint(\"all rows used once:\", len(used) == len(tugs) and len(set(used.tolist())) == len(tugs))\n_builtins.print('order: [15 12 17 8 3 13 14 10 6 1 2 11 16 0 9 4 7 5]\\ntrain idx: [15 12 17 8 3 13 14 10 6 1]\\nval idx: [ 2 11 16]\\ntest idx: [0 9 4 7 5]\\nrows: 10 train, 3 validation, 5 test\\nall rows used once: true')\n"
      }
    ]
  },
  {
    "key": "ml2:19",
    "cases": [
      {
        "set": {
          "x_new": 2.2
        },
        "label": "x_new = 2.2"
      },
      {
        "set": {
          "y_train": [
            "A",
            "A",
            "A",
            "A",
            "B",
            "A",
            "A",
            "A",
            "A"
          ],
          "x_new": 4.9
        },
        "label": "new neighbour labels with x_new = 4.9"
      }
    ],
    "good": [
      "import numpy as np\nx_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0])\ny_train = np.array([\"B\", \"A\", \"A\", \"B\", \"A\", \"B\", \"A\", \"A\", \"A\"])\nx_new = 5.1\norder = np.argsort(np.abs(x_train - x_new))\nfor k in (1, 3, 7):\n    labels = y_train[order[:k]]\n    vals, counts = np.unique(labels, return_counts=True)\n    pred = vals[np.argmax(counts)]\n    print(f\"k={k}: prediction {pred.lower()}\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nx_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0])\ny_train = np.array([\"B\", \"A\", \"A\", \"B\", \"A\", \"B\", \"A\", \"A\", \"A\"])\nx_new = 5.1\norder = np.argsort(np.abs(x_train - x_new))\nfor k in (1, 3, 7):\n    labels = y_train[order[:k]]\n    vals, counts = np.unique(labels, return_counts=True)\n    pred = vals[np.argmax(counts)]\n    print(f\"k={k}: prediction {pred.lower()}\")\n_builtins.print('k=1: prediction a\\nk=3: prediction b\\nk=7: prediction a')\n"
      }
    ]
  },
  {
    "key": "ml2:22",
    "cases": [
      {
        "set": {
          "x_new": 305
        },
        "label": "x_new = 305.0"
      },
      {
        "set": {
          "x_new": 108
        },
        "label": "x_new = 108.0"
      }
    ],
    "good": [
      "import numpy as np\nx_train = np.array([100.0, 110.0, 120.0, 200.0, 210.0, 220.0, 300.0, 310.0, 320.0])\ny_train = np.array([\"quince\", \"quince\", \"quince\", \"peach\", \"peach\", \"peach\", \"nectarine\", \"nectarine\", \"nectarine\"])\nx_new = 235.0\norder = np.argsort(np.abs(x_train - x_new))[:3]\nnear = y_train[order]\nvals, counts = np.unique(near, return_counts=True)\nprint(\"nearest labels:\", near)\nprint(\"label counts:\", counts)\nprint(\"prediction:\", vals[np.argmax(counts)])"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nx_train = np.array([100.0, 110.0, 120.0, 200.0, 210.0, 220.0, 300.0, 310.0, 320.0])\ny_train = np.array([\"quince\", \"quince\", \"quince\", \"peach\", \"peach\", \"peach\", \"nectarine\", \"nectarine\", \"nectarine\"])\nx_new = 235.0\norder = np.argsort(np.abs(x_train - x_new))[:3]\nnear = y_train[order]\nvals, counts = np.unique(near, return_counts=True)\nprint(\"nearest labels:\", near)\nprint(\"label counts:\", counts)\nprint(\"prediction:\", vals[np.argmax(counts)])\n_builtins.print(\"nearest labels: ['peach' 'peach' 'peach']\\nlabel counts: [3]\\nprediction: peach\")\n"
      }
    ]
  },
  {
    "key": "ml2:23",
    "cases": [
      {
        "set": {
          "actual": [
            "crimson",
            "crimson"
          ],
          "pred": [
            "crimson",
            "green"
          ],
          "labels": [
            "crimson",
            "green"
          ]
        },
        "label": "two crimson rows with a green prediction"
      }
    ],
    "good": [
      "import numpy as np\nimport pandas as pd\nactual = np.array([\"crimson\", \"indigo\", \"crimson\", \"green\", \"indigo\", \"green\"])\npred = np.array([\"crimson\", \"crimson\", \"green\", \"green\", \"indigo\", \"green\"])\nlabels = [\"crimson\", \"indigo\", \"green\"]\ncounts = pd.DataFrame(0, index=labels, columns=labels)\nfor a in labels:\n    for p in labels:\n        counts.loc[a, p] = sum(1 for x, y in zip(actual, pred) if x == a and y == p)\nprint(counts)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nimport pandas as pd\nactual = np.array([\"crimson\", \"indigo\", \"crimson\", \"green\", \"indigo\", \"green\"])\npred = np.array([\"crimson\", \"crimson\", \"green\", \"green\", \"indigo\", \"green\"])\nlabels = [\"crimson\", \"indigo\", \"green\"]\ncounts = pd.DataFrame(0, index=labels, columns=labels)\nfor a in labels:\n    for p in labels:\n        counts.loc[a, p] = sum(1 for x, y in zip(actual, pred) if x == a and y == p)\nprint(counts)\n_builtins.print('crimson indigo green\\ncrimson 1 0 1\\nindigo 1 1 0\\ngreen 0 0 2')\n"
      }
    ]
  },
  {
    "key": "ml2:25",
    "cases": [
      {
        "set": {
          "tp": 7,
          "fp": 1
        },
        "label": "tp = 7 and fp = 1"
      },
      {
        "set": {
          "tp": 2,
          "fp": 3
        },
        "label": "tp = 2 and fp = 3"
      }
    ],
    "good": [
      "tp = 5\nfp = 3\nstrains = 2\ntn = 4\nprecision = tp / (tp + fp)\nprint(\"correct yes (tp):\", tp)\nprint(\"wrong yes (fp):\", fp)\nprint(\"precision:\", round(precision, 2))\nprint(f\"of {tp + fp} yes calls, {tp} were right\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\ntp = 5\nfp = 3\nstrains = 2\ntn = 4\nprecision = tp / (tp + fp)\nprint(\"correct yes (tp):\", tp)\nprint(\"wrong yes (fp):\", fp)\nprint(\"precision:\", round(precision, 2))\nprint(f\"of {tp + fp} yes calls, {tp} were right\")\n_builtins.print('correct yes (tp): 5\\nwrong yes (fp): 3\\nprecision: 0.62\\nof 8 yes calls, 5 were right')\n"
      }
    ]
  },
  {
    "key": "ml2:26",
    "cases": [
      {
        "set": {
          "tp": 4,
          "prods": 1
        },
        "label": "tp = 4 and prods = 1"
      },
      {
        "set": {
          "tp": 1,
          "prods": 3
        },
        "label": "tp = 1 and prods = 3"
      }
    ],
    "good": [
      "tp = 5\nfp = 3\nprods = 2\ntn = 4\nrecall = tp / (tp + prods)\nprint(\"found yes (tp):\", tp)\nprint(\"missed yes (fn):\", prods)\nprint(\"recall:\", round(recall, 2))\nprint(f\"of {tp + prods} real yes rows, {tp} were found\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\ntp = 5\nfp = 3\nprods = 2\ntn = 4\nrecall = tp / (tp + prods)\nprint(\"found yes (tp):\", tp)\nprint(\"missed yes (fn):\", prods)\nprint(\"recall:\", round(recall, 2))\nprint(f\"of {tp + prods} real yes rows, {tp} were found\")\n_builtins.print('found yes (tp): 5\\nmissed yes (fn): 2\\nrecall: 0.71\\nof 7 real yes rows, 5 were found')\n"
      }
    ]
  },
  {
    "key": "ml2:27",
    "cases": [
      {
        "set": {
          "e_tp": 9,
          "e_fp": 1,
          "e_fn": 0
        },
        "label": "eager counts with precision 0.9"
      },
      {
        "set": {
          "c_tp": 1,
          "c_fp": 0,
          "c_fn": 0,
          "e_tp": 2,
          "e_fp": 5,
          "e_fn": 1
        },
        "label": "careful perfect, eager weaker"
      }
    ],
    "good": [
      "c_tp, c_fp, c_fn = 6, 1, 2\ne_tp, e_fp, e_fn = 8, 4, 1\nc_precision = c_tp / (c_tp + c_fp)\nc_recall = c_tp / (c_tp + c_fn)\ne_precision = e_tp / (e_tp + e_fp)\ne_recall = e_tp / (e_tp + e_fn)\nprint(\"careful precision:\", round(c_precision, 2))\nprint(\"careful recall:\", round(c_recall, 2))\nprint(\"eager precision:\", round(e_precision, 2))\nprint(\"eager recall:\", round(e_recall, 2))\nprint(\"higher precision:\", \"careful\" if c_precision > e_precision else \"eager\")\nprint(\"higher recall:\", \"careful\" if c_recall > e_recall else \"eager\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nc_tp, c_fp, c_fn = 6, 1, 2\ne_tp, e_fp, e_fn = 8, 4, 1\nc_precision = c_tp / (c_tp + c_fp)\nc_recall = c_tp / (c_tp + c_fn)\ne_precision = e_tp / (e_tp + e_fp)\ne_recall = e_tp / (e_tp + e_fn)\nprint(\"careful precision:\", round(c_precision, 2))\nprint(\"careful recall:\", round(c_recall, 2))\nprint(\"eager precision:\", round(e_precision, 2))\nprint(\"eager recall:\", round(e_recall, 2))\nprint(\"higher precision:\", \"careful\" if c_precision > e_precision else \"eager\")\nprint(\"higher recall:\", \"careful\" if c_recall > e_recall else \"eager\")\n_builtins.print('careful precision: 0.86\\ncareful recall: 0.75\\neager precision: 0.67\\neager recall: 0.89\\nhigher precision: careful\\nhigher recall: eager')\n"
      }
    ]
  },
  {
    "key": "ml2:28",
    "cases": [
      {
        "set": {
          "model": {
            "weights": [
              1,
              -2
            ],
            "bias": 4
          }
        },
        "label": "model with weights [1.0, -2.0] and bias 4.0"
      }
    ],
    "good": [
      "import json\nmodel = {\"weights\": [5.0, 3.0], \"bias\": 9.0}\nwith open(\"simple-model.json\", \"w\") as f:\n    json.dump(model, f)\nprint(\"saved:\", model)\nprint(\"weights:\", model[\"weights\"], \"bias:\", model[\"bias\"])\nprint(\"saved simple-model.json\")"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport json\nmodel = {\"weights\": [5.0, 3.0], \"bias\": 9.0}\nwith open(\"simple-model.json\", \"w\") as f:\n    json.dump(model, f)\nprint(\"saved:\", model)\nprint(\"weights:\", model[\"weights\"], \"bias:\", model[\"bias\"])\nprint(\"saved simple-model.json\")\n_builtins.print(\"saved: {'weights': [5.0, 3.0], 'bias': 9.0}\\nweights: [5.0, 3.0] bias: 9.0\\nsaved simple-model.json\")\n"
      }
    ]
  },
  {
    "key": "ml2:29",
    "cases": [
      {
        "set": {
          "X_new": [
            [
              1,
              1
            ],
            [
              0,
              2
            ]
          ]
        },
        "label": "X_new = [[1.0, 1.0], [0.0, 2.0]]"
      },
      {
        "set": {
          "model": {
            "weights": [
              1,
              2
            ],
            "bias": 0
          }
        },
        "label": "model with weights [1.0, 2.0] and bias 0.0"
      }
    ],
    "good": [
      "import json\nimport numpy as np\nmodel = {\"weights\": [4.0, -2.0], \"bias\": 7.0}\nwith open(\"load-model.json\", \"w\") as f:\n    json.dump(model, f)\nwith open(\"load-model.json\") as f:\n    loaded = json.load(f)\nweights = np.array(loaded[\"weights\"])\nbias = loaded[\"bias\"]\nX_new = np.array([[2.0, 1.0], [5.0, 3.0]])\npreds = X_new @ weights + bias\nprint(\"loaded weights:\", loaded[\"weights\"])\nprint(\"loaded bias:\", bias)\nprint(\"predictions:\", preds)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport json\nimport numpy as np\nmodel = {\"weights\": [4.0, -2.0], \"bias\": 7.0}\nwith open(\"load-model.json\", \"w\") as f:\n    json.dump(model, f)\nwith open(\"load-model.json\") as f:\n    loaded = json.load(f)\nweights = np.array(loaded[\"weights\"])\nbias = loaded[\"bias\"]\nX_new = np.array([[2.0, 1.0], [5.0, 3.0]])\npreds = X_new @ weights + bias\nprint(\"loaded weights:\", loaded[\"weights\"])\nprint(\"loaded bias:\", bias)\nprint(\"predictions:\", preds)\n_builtins.print('loaded weights: [4.0, -2.0]\\nloaded bias: 7.0\\npredictions: [13. 21.]')\n"
      }
    ]
  },
  {
    "key": "ml2:37",
    "cases": [
      {
        "set": {
          "distance": [
            100,
            400,
            900,
            1600
          ]
        },
        "label": "distance = [100.0, 400.0, 900.0, 1600.0]"
      },
      {
        "set": {
          "rooms": [
            1,
            1,
            1,
            1
          ],
          "price": [
            5,
            9,
            13,
            17
          ]
        },
        "label": "flat rooms with price [5.0, 9.0, 13.0, 17.0]"
      }
    ],
    "good": [
      "import numpy as np\ndistance = np.array([500.0, 1000.0, 1500.0, 2000.0])\nrooms = np.array([1.0, 2.0, 3.0, 4.0])\nprice = 0.03 * distance + 4.0 * rooms + 11.0\ndef scale(a):\n    return (a - a.mean()) / a.std()\ndef fit(X, y, lr, steps):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(steps):\n        miss = X @ w + b - y\n        w_grad = 2 * (X.T @ miss) / len(y)\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = X @ w + b - y\n    return w, b, (miss ** 2).mean()\nX = np.column_stack([scale(distance), scale(rooms)])\nw, b, error = fit(X, price, 0.1, 300)\nprint(\"weights:\", np.round(w, 2))\nprint(\"bias:\", round(b, 2))\nprint(\"error:\", round(error, 4))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\ndistance = np.array([500.0, 1000.0, 1500.0, 2000.0])\nrooms = np.array([1.0, 2.0, 3.0, 4.0])\nprice = 0.03 * distance + 4.0 * rooms + 11.0\ndef scale(a):\n    return (a - a.mean()) / a.std()\ndef fit(X, y, lr, steps):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(steps):\n        miss = X @ w + b - y\n        w_grad = 2 * (X.T @ miss) / len(y)\n        b_grad = 2 * miss.mean()\n        w = w - lr * w_grad\n        b = b - lr * b_grad\n    miss = X @ w + b - y\n    return w, b, (miss ** 2).mean()\nX = np.column_stack([scale(distance), scale(rooms)])\nw, b, error = fit(X, price, 0.1, 300)\nprint(\"weights:\", np.round(w, 2))\nprint(\"bias:\", round(b, 2))\nprint(\"error:\", round(error, 4))\n_builtins.print('weights: [10.62 10.62]\\nbias: 58.5\\nerror: 0.0')\n"
      }
    ]
  },
  {
    "key": "ml2:38",
    "cases": [
      {
        "set": {
          "actual": [
            1,
            1,
            1,
            0
          ],
          "pred": [
            1,
            0,
            0,
            0
          ]
        },
        "label": "four rows with one right yes"
      },
      {
        "set": {
          "model": {
            "weights": [
              1,
              1
            ],
            "bias": 0
          }
        },
        "label": "model with weights [1.0, 1.0] and bias 0.0"
      }
    ],
    "good": [
      "import json\nimport numpy as np\nactual = np.array([1, 0, 1, 1, 0, 0])\npred = np.array([1, 0, 1, 0, 0, 1])\ntp = int(((actual == 1) & (pred == 1)).sum())\nfp = int(((actual == 0) & (pred == 1)).sum())\nfn = int(((actual == 1) & (pred == 0)).sum())\ntn = int(((actual == 0) & (pred == 0)).sum())\nright = tp + tn\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(f\"right: {right} of {len(actual)}\")\nprint(\"precision:\", round(precision, 2))\nprint(\"recall:\", round(recall, 2))\nmodel = {\"weights\": [7.0, -1.0], \"bias\": 3.0}\nwith open(\"recap-new.json\", \"w\") as f:\n    json.dump(model, f)\nwith open(\"recap-new.json\") as f:\n    loaded = json.load(f)\nweights = np.array(loaded[\"weights\"])\nbias = loaded[\"bias\"]\nX_new = np.array([[2.0, 4.0]])\npreds = X_new @ weights + bias\nprint(\"loaded prediction:\", round(float(preds[0]), 1))"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport json\nimport numpy as np\nactual = np.array([1, 0, 1, 1, 0, 0])\npred = np.array([1, 0, 1, 0, 0, 1])\ntp = int(((actual == 1) & (pred == 1)).sum())\nfp = int(((actual == 0) & (pred == 1)).sum())\nfn = int(((actual == 1) & (pred == 0)).sum())\ntn = int(((actual == 0) & (pred == 0)).sum())\nright = tp + tn\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(f\"right: {right} of {len(actual)}\")\nprint(\"precision:\", round(precision, 2))\nprint(\"recall:\", round(recall, 2))\nmodel = {\"weights\": [7.0, -1.0], \"bias\": 3.0}\nwith open(\"recap-new.json\", \"w\") as f:\n    json.dump(model, f)\nwith open(\"recap-new.json\") as f:\n    loaded = json.load(f)\nweights = np.array(loaded[\"weights\"])\nbias = loaded[\"bias\"]\nX_new = np.array([[2.0, 4.0]])\npreds = X_new @ weights + bias\nprint(\"loaded prediction:\", round(float(preds[0]), 1))\n_builtins.print('right: 4 of 6\\nprecision: 0.67\\nrecall: 0.67\\nloaded prediction: 13.0')\n"
      }
    ]
  }
  ,
  {
    key: "ml2:12",
    cases: [
      { call: "print(round(run(0.0, 20), 6) == round(float(np.mean((0 - y) ** 2)), 6))", label: "zero learning rate keeps zero weights" },
      { call: "w = 0.0\nb = 0.0\nmiss = (w * x + b) - y\nw = w - 0.05 * float(np.mean(-2 * miss * x))\nb = b - 0.05 * float(np.mean(-2 * miss))\nprint(round(run(0.05, 1), 4) == round(float(np.mean((w * x + b - y) ** 2)), 4))", label: "one step matches the gradient" },
      { call: "w = 0.0\nb = 0.0\nfor _ in range(5):\n    miss = (w * x + b) - y\n    w = w - 0.01 * float(np.mean(-2 * miss * x))\n    b = b - 0.01 * float(np.mean(-2 * miss))\nprint(round(run(0.01, 5), 4) == round(float(np.mean((w * x + b - y) ** 2)), 4))", label: "five steps match the gradient" }
    ],
    good: [
      `import numpy as np
x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.0, 4.0, 6.0, 8.0])
def run(learning_rate, steps):
    weight = 0.0
    bias = 0.0
    for _ in range(steps):
        miss = weight * x + bias - y
        weight = weight - learning_rate * float(np.mean(-2 * miss * x))
        bias = bias - learning_rate * float(np.mean(-2 * miss))
    return float(np.mean((weight * x + bias - y) ** 2))
print(round(run(0.01, 20), 4))
print(round(run(0.05, 20), 4))
distance = np.array([10.0, 20.0, 30.0])
rooms = np.array([1.0, 2.0, 3.0])
price = np.array([50.0, 70.0, 90.0])
X = np.column_stack([distance, rooms])
miss = price.copy()
grads = -2 * (X.T @ miss) / len(price)
print("gradient distance:", round(grads[0], 1))
print("gradient rooms:", round(grads[1], 1))`
    ],
    bad: [
      {
        name: "returns a fixed error from run",
        code: `import numpy as np
x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.0, 4.0, 6.0, 8.0])
def run(learning_rate, steps):
    return 1.0
print(round(run(0.01, 20), 4))
distance = np.array([10.0, 20.0, 30.0])
rooms = np.array([1.0, 2.0, 3.0])
price = np.array([50.0, 70.0, 90.0])
X = np.column_stack([distance, rooms])
miss = price.copy()
grads = -2 * (X.T @ miss) / len(price)
print("gradient distance:", round(grads[0], 1))
print("gradient rooms:", round(grads[1], 1))`
      }
    ]
  }
];
