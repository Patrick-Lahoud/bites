// Build 204 logic specs: ml (fixed-data items, wave 2).
const U = (...lines) => lines.join("\n");

export const SPECS = [
  {
    key: "ml:1",
    cases: [
      { set: { hours: [10, 20], scores: [5, 6] }, label: "hours = [10, 20] and scores = [5, 6]" },
      { set: { scores: [1, 2, 3, 4] }, label: "scores = [1, 2, 3, 4]" }
    ],
    good: [
      U(
        'import numpy as np',
        'hours = np.array([2, 4, 6])',
        'scores = np.array([55, 71, 84])',
        'print("inputs:", hours)',
        'print("answers:", scores)',
        'print("a model learns from examples")'
      )
    ],
    bad: [
      {
        name: "prints the fixed lines",
        code: U(
          'import numpy as np',
          'unused = np.array([0])',
          'print("inputs: [2 4 6]")',
          'print("answers: [55 71 84]")',
          'print("a model learns from examples")'
        )
      }
    ]
  },
  {
    key: "ml:2",
    cases: [
      { set: { floors: [10, 20], rent: [5, 6] }, label: "two rows only" },
      { set: { rent: [1, 2, 3, 4, 5] }, label: "rent = [1, 2, 3, 4, 5]" }
    ],
    good: [
      U(
        'import numpy as np',
        'floors = np.array([2, 3, 4, 5])',
        'rent = np.array([44, 53, 62, 70])',
        'print("feature:", floors)',
        'print("label:", rent)',
        'print("shape:", floors.shape)'
      )
    ],
    bad: [
      {
        name: "prints the fixed lines",
        code: U(
          'import numpy as np',
          'rent = np.array([44, 53, 62, 70])',
          'print("feature: [2 3 4 5]")',
          'print("label: [44 53 62 70]")',
          'print("shape: (4,)")'
        )
      }
    ]
  },
  {
    key: "ml:3",
    cases: [
      { set: { rooms: [1, 2, 3], rent: [10, 20, 30] }, label: "rooms = [1, 2, 3] and rent = [10, 20, 30]" },
      { set: { rooms: [2, 4, 6, 8], rent: [5, 11, 17, 23] }, label: "four rows, slope 3" }
    ],
    good: [
      U(
        'import numpy as np',
        'rooms = np.array([1, 2, 3, 4, 5])',
        'rent = np.array([25, 36, 45, 55, 64])',
        'slope = (rent[-1] - rent[0]) / (rooms[-1] - rooms[0])',
        'intercept = rent[0] - slope * rooms[0]',
        'predicted = slope * 6 + intercept',
        'print("slope:", round(slope, 2))',
        'print("intercept:", round(intercept, 2))',
        'print("predict:", round(predicted, 2))'
      )
    ],
    bad: [
      {
        name: "hardcodes the slope and intercept",
        code: U(
          'import numpy as np',
          'rooms = np.array([1, 2, 3, 4, 5])',
          'rent = np.array([25, 36, 45, 55, 64])',
          'slope = 9.75',
          'intercept = 15.25',
          'predicted = slope * 6 + intercept',
          'print("slope:", round(slope, 2))',
          'print("intercept:", round(intercept, 2))',
          'print("predict:", round(predicted, 2))'
        )
      }
    ]
  },
  {
    key: "ml:4",
    cases: [
      { call: 'print(list(floors["rooms"]), list(floors["rent"]))', label: "floors holds the two columns" }
    ],
    good: [
      U(
        'import numpy as np',
        'import pandas as pd',
        'floors = pd.DataFrame({"rooms": [1, 2, 3, 4], "rent": [26, 34, 43, 51]})',
        'print(floors)',
        'rooms = np.array(floors["rooms"])',
        'rent = np.array(floors["rent"])',
        'print("rooms:", rooms)',
        'print("rent:", rent)'
      )
    ],
    bad: [
      {
        name: "prints the fixed table text from a dummy table",
        code: U(
          'import numpy as np',
          'import pandas as pd',
          'floors = pd.DataFrame({"rooms": [0], "rent": [0]})',
          'print("rooms rent")',
          'print("0 1 26")',
          'print("1 2 34")',
          'print("2 3 43")',
          'print("3 4 51")',
          'print("rooms: [1 2 3 4]")',
          'print("rent: [26 34 43 51]")'
        )
      }
    ]
  },
  {
    key: "ml:5",
    cases: [
      { set: { pages: [10, 20, 30], price: [1, 2, 3] }, label: "three points" },
      { set: { pages: [1, 2, 3, 4, 5], price: [1, 2, 3, 4, 5] }, label: "five points" }
    ],
    good: [
      U(
        'import os, tempfile',
        'os.chdir(tempfile.mkdtemp())',
        'import numpy as np',
        'import matplotlib',
        'matplotlib.use("Agg")',
        'import matplotlib.pyplot as plt',
        'pages = np.array([120, 180, 240, 300])',
        'price = np.array([8, 11, 15, 18])',
        'plt.figure()',
        'plt.scatter(pages, price)',
        'plt.savefig("pages-points.png")',
        'plt.close()',
        'print("points:", len(pages))',
        'print("saved pages-points.png")'
      )
    ],
    bad: [
      {
        name: "prints points: 4 without counting the pages",
        code: U(
          'import os, tempfile',
          'os.chdir(tempfile.mkdtemp())',
          'import numpy as np',
          'import matplotlib',
          'matplotlib.use("Agg")',
          'import matplotlib.pyplot as plt',
          'pages = np.array([120, 180, 240, 300])',
          'price = np.array([8, 11, 15, 18])',
          'plt.figure()',
          'plt.scatter(pages, price)',
          'plt.savefig("pages-points.png")',
          'plt.close()',
          'print("points: 4")',
          'print("saved pages-points.png")'
        )
      }
    ]
  },
  {
    key: "ml:7",
    cases: [
      { set: { rooms: [2, 3], price: [5, 6] }, label: "two rooms" },
      { set: { slope: 2, intercept: 5, rooms: [1, 2], price: [7, 9] }, label: "slope = 2 and intercept = 5" }
    ],
    good: [
      U(
        'import numpy as np',
        'rooms = np.array([1, 2, 3, 4, 5])',
        'price = np.array([22, 31, 44, 52, 65])',
        'slope = 11',
        'intercept = 10',
        'predicted = slope * rooms + intercept',
        'print("predicted:", predicted)',
        'print("actual:", price)'
      )
    ],
    bad: [
      {
        name: "prints the fixed predicted and actual lines",
        code: U(
          'import numpy as np',
          'rooms = np.array([1, 2, 3, 4, 5])',
          'price = np.array([22, 31, 44, 52, 65])',
          'slope = 11',
          'intercept = 10',
          'predicted = slope * rooms + intercept',
          'print("predicted: [21 32 43 54 65]")',
          'print("actual: [22 31 44 52 65]")'
        )
      }
    ]
  },
  {
    key: "ml:8",
    cases: [
      { set: { rents: [1, 2], price: [3, 4], slope: 1, intercept: 0 }, label: "two rows with slope 1" },
      { set: { price: [10, 20, 30, 40, 50] }, label: "price = [10, 20, 30, 40, 50]" }
    ],
    good: [
      U(
        'import numpy as np',
        'rents = np.array([1, 2, 3, 4, 5])',
        'price = np.array([26, 35, 47, 56, 68])',
        'slope = 9',
        'intercept = 15',
        'predicted = slope * rents + intercept',
        'miss = price - predicted',
        'squared = miss ** 2',
        'print("misses:", miss)',
        'print("squared misses:", squared)',
        'print("error:", round(squared.mean(), 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed misses and error",
        code: U(
          'import numpy as np',
          'rents = np.array([1, 2, 3, 4, 5])',
          'price = np.array([26, 35, 47, 56, 68])',
          'predicted = np.array([24, 33, 42, 51, 60])',
          'miss = price - predicted',
          '_ = (miss ** 2).mean()',
          'print("misses: [2 2 5 5 8]")',
          'print("squared misses: [ 4 4 25 25 64]")',
          'print("error: 24.4")'
        )
      }
    ]
  },
  {
    key: "ml:9",
    cases: [
      { set: { slopes: [1, 10, 20] }, label: "slopes = [1, 10, 20]" },
      { set: { plots: [0, 1, 2], price: [5, 6, 7] }, label: "three plots" }
    ],
    good: [
      U(
        'import numpy as np',
        'plots = np.array([1, 2, 3, 4, 5])',
        'price = np.array([20, 29, 38, 49, 58])',
        'slopes = [7, 9, 11]',
        'errors = []',
        'for slope in slopes:',
        '    predicted = slope * plots + 10',
        '    error = ((price - predicted) ** 2).mean()',
        '    errors.append(error)',
        '    print("slope", slope, "error", round(error, 2))',
        'print("best slope:", slopes[int(np.argmin(errors))])'
      )
    ],
    bad: [
      {
        name: "prints the fixed errors",
        code: U(
          'import numpy as np',
          'errors = [74.6, 4.2, 21.8]',
          'slopes = [7, 9, 11]',
          'print("slope 7 error 74.6")',
          'print("slope 9 error 4.2")',
          'print("slope 11 error 21.8")',
          'print("best slope:", slopes[int(np.argmin(errors))])'
        )
      }
    ]
  },
  {
    key: "ml:10",
    cases: [
      { set: { lots: [1, 2, 3], price: [2, 4, 6] }, label: "lots = [1, 2, 3] and price = [2, 4, 6]" },
      { set: { price: [10, 20, 30, 40, 50] }, label: "price = [10, 20, 30, 40, 50]" }
    ],
    good: [
      U(
        'import numpy as np',
        'lots = np.array([1, 2, 3, 4, 5])',
        'price = np.array([24, 35, 46, 57, 68])',
        'x_diff = lots - lots.mean()',
        'y_diff = price - price.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'print("x_diff:", x_diff)',
        'print("y_diff:", y_diff)',
        'print("slope:", round(slope, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed differences and slope",
        code: U(
          'import numpy as np',
          'lots = np.array([1, 2, 3, 4, 5])',
          'price = np.array([24, 35, 46, 57, 68])',
          'x_diff = lots - lots.mean()',
          'y_diff = price - price.mean()',
          '_ = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
          'print("x_diff: [-2. -1.  0.  1.  2.]")',
          'print("y_diff: [-22. -11.   0.  11.  22.]")',
          'print("slope: 11.0")'
        )
      }
    ]
  },
  {
    key: "ml:11",
    cases: [
      { set: { farms: [1, 2, 3], price: [2, 4, 6] }, label: "three rows, slope 2" },
      { set: { price: [1, 5, 3, 9] }, label: "price = [1, 5, 3, 9]" }
    ],
    good: [
      U(
        'import os, tempfile',
        'os.chdir(tempfile.mkdtemp())',
        'import numpy as np',
        'import matplotlib',
        'matplotlib.use("Agg")',
        'import matplotlib.pyplot as plt',
        'farms = np.array([1, 2, 3, 4])',
        'price = np.array([15, 26, 35, 46])',
        'x_diff = farms - farms.mean()',
        'y_diff = price - price.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = price.mean() - slope * farms.mean()',
        'predicted = slope * farms + intercept',
        'error = ((price - predicted) ** 2).mean()',
        'print("slope:", round(slope, 2))',
        'print("intercept:", round(intercept, 2))',
        'print("error:", round(error, 2))',
        'plt.figure()',
        'plt.scatter(farms, price)',
        'plt.plot(farms, predicted)',
        'plt.savefig("small-flats.png")',
        'plt.close()',
        'print("saved small-flats.png")'
      )
    ],
    bad: [
      {
        name: "prints the fixed line numbers",
        code: U(
          'import os, tempfile',
          'os.chdir(tempfile.mkdtemp())',
          'import numpy as np',
          'import matplotlib',
          'matplotlib.use("Agg")',
          'import matplotlib.pyplot as plt',
          'farms = np.array([1, 2, 3, 4])',
          'price = np.array([15, 26, 35, 46])',
          'predicted = price.copy()',
          'plt.figure()',
          'plt.scatter(farms, price)',
          'plt.plot(farms, predicted)',
          'plt.savefig("small-flats.png")',
          'plt.close()',
          'print("slope: 10.2")',
          'print("intercept: 5.0")',
          'print("error: 0.2")',
          'print("saved small-flats.png")'
        )
      }
    ]
  },
  {
    key: "ml:13",
    cases: [
      { set: { new_size: 6 }, label: "new_size = 6" },
      { set: { fields: [1, 2, 3], price: [2, 4, 6], new_size: 4 }, label: "three rows and new_size = 4" }
    ],
    good: [
      U(
        'import numpy as np',
        'fields = np.array([1, 2, 3, 4, 5])',
        'price = np.array([22, 33, 41, 54, 62])',
        'x_diff = fields - fields.mean()',
        'y_diff = price - price.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = price.mean() - slope * fields.mean()',
        'new_size = 8',
        'prediction = slope * new_size + intercept',
        'print("new size:", new_size)',
        'print("predicted price:", round(prediction, 2))',
        'print("price is in thousands")'
      )
    ],
    bad: [
      {
        name: "hardcodes the prediction",
        code: U(
          'import numpy as np',
          'fields = np.array([1, 2, 3, 4, 5])',
          'price = np.array([22, 33, 41, 54, 62])',
          'slope = 10.1',
          'intercept = 12.1',
          'new_size = 8',
          'prediction = slope * new_size + intercept',
          'print("new size:", new_size)',
          'print("predicted price: 92.9")',
          'print("price is in thousands")'
        )
      }
    ]
  },
  {
    key: "ml:14",
    cases: [
      { set: { price: [36, 54, 72, 96, 110, 132] }, label: "price doubles" },
      {
        set: { acres: [1, 2, 3, 4, 5, 6, 7, 8, 9], price: [5, 9, 13, 17, 20, 26, 30, 35, 39] },
        label: "nine rows"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'acres = np.array([1, 2, 3, 4, 5, 6])',
        'price = np.array([18, 27, 36, 48, 55, 66])',
        'x_train = acres[3:]',
        'y_train = price[3:]',
        'x_test = acres[:3]',
        'y_test = price[:3]',
        'x_diff = x_train - x_train.mean()',
        'y_diff = y_train - y_train.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = y_train.mean() - slope * x_train.mean()',
        'predicted = slope * x_test + intercept',
        'error = ((y_test - predicted) ** 2).mean()',
        'print("predicted test:", np.round(predicted, 2))',
        'print("actual test:", y_test)',
        'print("test error:", round(error, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed test results",
        code: U(
          'import numpy as np',
          'acres = np.array([1, 2, 3, 4, 5, 6])',
          'price = np.array([18, 27, 36, 48, 55, 66])',
          'x_train = acres[3:]',
          'y_train = price[3:]',
          'x_test = acres[:3]',
          'y_test = price[:3]',
          'print("predicted test: [20.33 29.33 38.33]")',
          'print("actual test: [18 27 36]")',
          'print("test error: 5.44")'
        )
      }
    ]
  },
  {
    key: "ml:16",
    cases: [
      { set: { prices: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, label: "prices = 1 to 10" },
      { set: { prices: [64, 80, 98, 114, 130, 148, 164, 180, 198, 214] }, label: "prices doubled" }
    ],
    good: [
      U(
        'import numpy as np',
        'gardens = np.arange(1, 11)',
        'prices = np.array([32, 40, 49, 57, 65, 74, 82, 90, 99, 107])',
        'rng = np.random.default_rng(5)',
        'order = rng.permutation(len(gardens))',
        'split = int(len(gardens) * 0.8)',
        'train_idx = order[:split]',
        'x_train = gardens[train_idx]',
        'y_train = prices[train_idx]',
        'x_diff = x_train - x_train.mean()',
        'y_diff = y_train - y_train.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = y_train.mean() - slope * x_train.mean()',
        'print("train rows:", len(x_train))',
        'print("train slope:", round(slope, 2))',
        'print("train intercept:", round(intercept, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed train numbers",
        code: U(
          'import numpy as np',
          'gardens = np.arange(1, 11)',
          'prices = np.array([32, 40, 49, 57, 65, 74, 82, 90, 99, 107])',
          'rng = np.random.default_rng(5)',
          'order = rng.permutation(len(gardens))',
          'split = int(len(gardens) * 0.8)',
          'train_idx = order[:split]',
          'x_train = gardens[train_idx]',
          'y_train = prices[train_idx]',
          'print("train rows: 8")',
          'print("train slope: 8.32")',
          'print("train intercept: 23.63")'
        )
      }
    ]
  },
  {
    key: "ml:17",
    cases: [
      { set: { prices: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, label: "prices = 1 to 10" },
      { set: { prices: [64, 80, 98, 114, 130, 148, 164, 180, 198, 214] }, label: "prices doubled" }
    ],
    good: [
      U(
        'import numpy as np',
        'lawns = np.arange(1, 11)',
        'prices = np.array([32, 40, 49, 57, 65, 74, 82, 90, 99, 107])',
        'rng = np.random.default_rng(5)',
        'order = rng.permutation(len(lawns))',
        'split = int(len(lawns) * 0.8)',
        'train_idx = order[:split]',
        'test_idx = order[split:]',
        'x_train = lawns[train_idx]',
        'y_train = prices[train_idx]',
        'x_diff = x_train - x_train.mean()',
        'y_diff = y_train - y_train.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = y_train.mean() - slope * x_train.mean()',
        'x_test = lawns[test_idx]',
        'y_test = prices[test_idx]',
        'predicted = slope * x_test + intercept',
        'test_error = ((y_test - predicted) ** 2).mean()',
        'print("test rows:", len(x_test))',
        'print("test predicted:", np.round(predicted, 2))',
        'print("test actual:", y_test)',
        'print("test error:", round(test_error, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed test numbers",
        code: U(
          'import numpy as np',
          'lawns = np.arange(1, 11)',
          'prices = np.array([32, 40, 49, 57, 65, 74, 82, 90, 99, 107])',
          'rng = np.random.default_rng(5)',
          'order = rng.permutation(len(lawns))',
          'split = int(len(lawns) * 0.8)',
          'train_idx = order[:split]',
          'test_idx = order[split:]',
          'x_test = lawns[test_idx]',
          'y_test = prices[test_idx]',
          'test_error = ((y_test - y_test) ** 2).mean()',
          'print("test rows: 2")',
          'print("test predicted: [73.57 98.54]")',
          'print("test actual: [74 99]")',
          'print("test error: 0.19")'
        )
      }
    ]
  },
  {
    key: "ml:20",
    cases: [
      { set: { new_weight: 95 }, label: "new_weight = 95 (tie picks index 0)" },
      { set: { weights: [10, 20, 30] }, label: "weights = [10, 20, 30]" }
    ],
    good: [
      U(
        'import numpy as np',
        'weights = np.array([90, 100, 115, 190, 205, 230])',
        'new_weight = 160',
        'distances = np.abs(weights - new_weight)',
        'print("distances:", distances)',
        'print("smallest distance:", distances.min())',
        'print("closest index:", np.argmin(distances))'
      )
    ],
    bad: [
      {
        name: "prints the fixed distances",
        code: U(
          'import numpy as np',
          'weights = np.array([90, 100, 115, 190, 205, 230])',
          'new_weight = 160',
          'distances = np.abs(weights - new_weight)',
          '_ = np.argmin(distances)',
          'print("distances: [70 60 45 30 45 70]")',
          'print("smallest distance: 30")',
          'print("closest index: 3")'
        )
      }
    ]
  },
  {
    key: "ml:21",
    cases: [
      { set: { new_weight: 105 }, label: "new_weight = 105 (closest 100, apricot)" },
      {
        set: { labels: ["plum", "plum", "plum", "fig", "fig", "fig"], new_weight: 215 },
        label: "labels changed and new_weight = 215 (closest 205)"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'weights = np.array([90, 100, 115, 190, 205, 230])',
        'labels = np.array(["apricot", "apricot", "apricot", "peach", "peach", "peach"])',
        'new_weight = 172',
        'closest = np.argmin(np.abs(weights - new_weight))',
        'print("closest weight:", weights[closest])',
        'print("closest label:", labels[closest])',
        'print("prediction:", labels[closest])'
      )
    ],
    bad: [
      {
        name: "prints the fixed closest weight and label",
        code: U(
          'import numpy as np',
          'weights = np.array([90, 100, 115, 190, 205, 230])',
          'labels = np.array(["apricot", "apricot", "apricot", "peach", "peach", "peach"])',
          'closest = 3',
          'print("closest weight:", weights[closest])',
          'print("closest label:", labels[closest])',
          'print("prediction:", labels[closest])'
        )
      }
    ]
  },
  {
    key: "ml:22",
    cases: [
      { set: { new_point: [85, 5.0] }, label: "new_point = [85, 5.0]" },
      { set: { X: [[0, 0], [3, 4]], new_point: [0, 0] }, label: "two rows and new_point = [0, 0]" }
    ],
    good: [
      U(
        'import numpy as np',
        'X = np.array([[80, 5.0], [90, 5.5], [100, 6.0], [180, 8.0], [190, 8.5], [200, 9.0]])',
        'new_point = np.array([145, 7.0])',
        'distances = np.sqrt(((X - new_point) ** 2).sum(axis=1))',
        'print("distances:", np.round(distances, 2))',
        'print("closest index:", np.argmin(distances))'
      )
    ],
    bad: [
      {
        name: "prints the fixed distances",
        code: U(
          'import numpy as np',
          'X = np.array([[80, 5.0], [90, 5.5], [100, 6.0], [180, 8.0], [190, 8.5], [200, 9.0]])',
          'new_point = np.array([145, 7.0])',
          'distances = ((X - new_point) ** 2).sum(axis=1)',
          '_ = np.sqrt(distances)',
          'print("distances: [65.03 55.02 45.01 35.01 45.02 55.04]")',
          'print("closest index: 3")'
        )
      }
    ]
  },
  {
    key: "ml:23",
    cases: [
      { set: { new_point: [175, 7.5] }, label: "new_point = [175, 7.5] (closest 180, 8.0)" },
      {
        set: {
          labels: ["fig", "fig", "fig", "plum", "plum", "plum"],
          new_point: [195, 8.8]
        },
        label: "labels swapped"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'X = np.array([[80, 5.0], [90, 5.5], [100, 6.0], [180, 8.0], [190, 8.5], [200, 9.0]])',
        'labels = np.array(["nectarine", "nectarine", "nectarine", "peach", "peach", "peach"])',
        'new_point = np.array([195, 8.8])',
        'distances = np.sqrt(((X - new_point) ** 2).sum(axis=1))',
        'closest = np.argmin(distances)',
        'print("new point:", new_point.tolist())',
        'print("closest weight:", float(X[closest][0]))',
        'print("closest diameter:", float(X[closest][1]))',
        'print("predicted label:", labels[closest])'
      )
    ],
    bad: [
      {
        name: "prints the fixed closest row",
        code: U(
          'import numpy as np',
          'X = np.array([[80, 5.0], [90, 5.5], [100, 6.0], [180, 8.0], [190, 8.5], [200, 9.0]])',
          'labels = np.array(["nectarine", "nectarine", "nectarine", "peach", "peach", "peach"])',
          'new_point = np.array([195, 8.8])',
          'closest = 5',
          'print("new point: [195.0, 8.8]")',
          'print("closest weight: 200.0")',
          'print("closest diameter: 9.0")',
          'print("predicted label:", labels[closest])'
        )
      }
    ]
  },
  {
    key: "ml:25",
    cases: [
      {
        set: { labels: ["melon", "melon", "melon", "cherry", "cherry", "cherry"] },
        label: "training labels swapped"
      },
      { set: { test_weights: [145, 215, 275, 105] }, label: "test_weights = [145, 215, 275, 105]" }
    ],
    good: [
      U(
        'import numpy as np',
        'weights = np.array([100, 120, 140, 240, 260, 280])',
        'labels = np.array(["cherry", "cherry", "cherry", "melon", "melon", "melon"])',
        'test_weights = np.array([110, 150, 230, 270])',
        'test_labels = np.array(["cherry", "cherry", "cherry", "melon"])',
        'preds = []',
        'for w in test_weights:',
        '    closest = np.argmin(np.abs(weights - w))',
        '    preds.append(labels[closest])',
        'predictions = np.array(preds)',
        'accuracy = (predictions == test_labels).mean()',
        'print("predictions:", predictions)',
        'print("actual:", test_labels)',
        'print("accuracy:", round(accuracy, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed predictions and accuracy",
        code: U(
          'import numpy as np',
          'weights = np.array([100, 120, 140, 240, 260, 280])',
          'labels = np.array(["cherry", "cherry", "cherry", "melon", "melon", "melon"])',
          'test_weights = np.array([110, 150, 230, 270])',
          'test_labels = np.array(["cherry", "cherry", "cherry", "melon"])',
          'predictions = np.array(["cherry", "cherry", "melon", "melon"])',
          'accuracy = (predictions == test_labels).mean()',
          'print("predictions:", predictions)',
          'print("actual:", test_labels)',
          'print("accuracy:", round(accuracy, 2))'
        )
      }
    ]
  },
  {
    key: "ml:26",
    cases: [
      {
        set: { predictions: ["berry", "peach", "peach", "peach", "berry", "berry"] },
        label: "predictions changed"
      },
      {
        set: { test_labels: ["berry", "berry", "berry", "berry", "peach", "peach"] },
        label: "test_labels changed"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'predictions = np.array(["berry", "berry", "peach", "peach", "berry", "peach"])',
        'test_labels = np.array(["berry", "berry", "peach", "berry", "berry", "peach"])',
        'streets = (predictions == test_labels).sum()',
        'wrong = len(test_labels) - streets',
        'print("right:", streets)',
        'print("wrong:", wrong)',
        'print("accuracy:", round(streets / len(test_labels), 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed right and wrong counts",
        code: U(
          'import numpy as np',
          'predictions = np.array(["berry", "berry", "peach", "peach", "berry", "peach"])',
          'test_labels = np.array(["berry", "berry", "peach", "berry", "berry", "peach"])',
          'streets = (predictions == test_labels).sum()',
          'print("right: 5")',
          'print("wrong: 1")',
          'print("accuracy: 0.83")'
        )
      }
    ]
  },
  {
    key: "ml:27",
    cases: [
      { set: { y_train: [10, 20], y_test: [15, 25, 35] }, label: "five values, baseline 15" },
      { set: { y_test: [10, 20, 30] }, label: "y_test = [10, 20, 30]" }
    ],
    good: [
      U(
        'import numpy as np',
        'y_train = np.array([22, 34, 40])',
        'y_test = np.array([48, 60, 28])',
        'baseline = y_train.mean()',
        'predicted = np.full(len(y_test), baseline)',
        'error = ((y_test - predicted) ** 2).mean()',
        'print("baseline:", baseline)',
        'print("baseline predictions:", predicted)',
        'print("baseline error:", round(error, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed baseline numbers",
        code: U(
          'import numpy as np',
          'y_train = np.array([22, 34, 40])',
          'y_test = np.array([48, 60, 28])',
          'baseline = 32.0',
          'predicted = np.full(len(y_test), 32.0)',
          'print("baseline:", baseline)',
          'print("baseline predictions: [32. 32. 32.]")',
          'print("baseline error: 352.0")'
        )
      }
    ]
  },
  {
    key: "ml:28",
    cases: [
      {
        set: { labels: ["cherry", "mango", "cherry", "cherry", "mango"] },
        label: "cherry is now the most common"
      },
      { set: { test_labels: ["mango", "mango", "mango", "mango"] }, label: "test_labels all mango" }
    ],
    good: [
      U(
        'import numpy as np',
        'labels = np.array(["cherry", "mango", "cherry", "mango", "mango"])',
        'test_labels = np.array(["cherry", "mango", "mango", "cherry"])',
        'values, counts = np.unique(labels, return_counts=True)',
        'most_common = values[np.argmax(counts)]',
        'predicted = np.full(len(test_labels), most_common)',
        'accuracy = (predicted == test_labels).mean()',
        'print("most common:", most_common)',
        'print("baseline predictions:", predicted)',
        'print("baseline accuracy:", round(accuracy, 2))'
      )
    ],
    bad: [
      {
        name: "prints the fixed most common label",
        code: U(
          'import numpy as np',
          'labels = np.array(["cherry", "mango", "cherry", "mango", "mango"])',
          'test_labels = np.array(["cherry", "mango", "mango", "cherry"])',
          'values, counts = np.unique(labels, return_counts=True)',
          'most_common = values[np.argmax(counts)]',
          'print("most common: mango")',
          'print("baseline predictions: [\'mango\' \'mango\' \'mango\' \'mango\']")',
          'print("baseline accuracy: 0.5")'
        )
      }
    ]
  },
  {
    key: "ml:29",
    cases: [
      {
        set: { test_labels: ["peach", "peach", "peach", "peach", "peach"] },
        label: "test_labels all peach"
      },
      {
        set: {
          labels: ["peach", "peach", "peach", "peach", "damson", "damson"]
        },
        label: "labels swapped (the model does worse than the baseline)"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'weights = np.array([90, 100, 110, 120, 130, 140])',
        'labels = np.array(["damson", "damson", "damson", "damson", "peach", "peach"])',
        'test_weights = np.array([95, 115, 135, 155, 165])',
        'test_labels = np.array(["damson", "damson", "peach", "peach", "peach"])',
        'preds = []',
        'for w in test_weights:',
        '    closest = np.argmin(np.abs(weights - w))',
        '    preds.append(labels[closest])',
        'predictions = np.array(preds)',
        'model_accuracy = (predictions == test_labels).mean()',
        'values, counts = np.unique(labels, return_counts=True)',
        'most_common = values[np.argmax(counts)]',
        'baseline_preds = np.full(len(test_labels), most_common)',
        'baseline_accuracy = (baseline_preds == test_labels).mean()',
        'print("baseline accuracy:", round(baseline_accuracy, 2))',
        'print("model accuracy:", round(model_accuracy, 2))',
        'print("beats baseline:", str(model_accuracy > baseline_accuracy).lower())'
      )
    ],
    bad: [
      {
        name: "prints the fixed accuracies",
        code: U(
          'import numpy as np',
          'model_accuracy = 1.0',
          'baseline_accuracy = 0.4',
          'print("baseline accuracy: 0.4")',
          'print("model accuracy: 1.0")',
          'print("beats baseline:", str(model_accuracy > baseline_accuracy).lower())'
        )
      }
    ]
  },
  {
    key: "ml:31",
    cases: [
      { set: { y_test: ["A", "B", "B", "A"] }, label: "y_test matches the training labels" },
      { call: "print(predict_one(3.9))", label: "predict_one(3.9) is B" },
      {
        set: { y_train: ["B", "A", "A", "B"] },
        label: "training labels swapped (test accuracy 0.75)"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'x_train = np.array([2, 4, 6, 8])',
        'y_train = np.array(["A", "B", "B", "A"])',
        'x_test = np.array([2.2, 4.2, 6.2, 8.2])',
        'y_test = np.array(["B", "A", "B", "B"])',
        'def predict_one(x_new):',
        '    closest = np.argmin(np.abs(x_train - x_new))',
        '    return y_train[closest]',
        'train_preds = np.array([predict_one(x) for x in x_train])',
        'test_preds = np.array([predict_one(x) for x in x_test])',
        'train_accuracy = (train_preds == y_train).mean()',
        'test_accuracy = (test_preds == y_test).mean()',
        'print("train accuracy:", train_accuracy)',
        'print("test accuracy:", test_accuracy)',
        'print("memorized:", str(train_accuracy == 1.0).lower())'
      )
    ],
    bad: [
      {
        name: "prints the fixed accuracies without predicting",
        code: U(
          'import numpy as np',
          'x_train = np.array([2, 4, 6, 8])',
          'y_train = np.array(["A", "B", "B", "A"])',
          '_ = np.argmin(np.abs(x_train))',
          '_ = np.array([1]).mean()',
          'print("train accuracy: 1.0")',
          'print("test accuracy: 0.25")',
          'print("memorized: true")'
        )
      }
    ]
  },
  {
    key: "ml:32",
    cases: [
      {
        call: 'print(round(nn_accuracy(np.array([1.0, 9.0]), np.array([False, True])), 2))',
        label: "nn_accuracy on two ideal training rows"
      }
    ],
    good: [
      U(
        'import numpy as np',
        'rng = np.random.default_rng(3)',
        'x_test = rng.uniform(0, 10, 200)',
        'y_test = x_test >= 5',
        'x_small = rng.uniform(0, 10, 12)',
        'y_small = (x_small >= 5) != (rng.random(12) < 0.2)',
        'x_big = rng.uniform(0, 10, 240)',
        'y_big = (x_big >= 5) != (rng.random(240) < 0.2)',
        'def nn_accuracy(x_train, y_train):',
        '    distances = np.abs(x_test[:, None] - x_train[None, :])',
        '    closest = np.argmin(distances, axis=1)',
        '    predictions = y_train[closest]',
        '    return (predictions == y_test).mean()',
        'small_acc = nn_accuracy(x_small, y_small)',
        'big_acc = nn_accuracy(x_big, y_big)',
        'print("12 rows:", round(small_acc, 2))',
        'print("240 rows:", round(big_acc, 2))',
        'print("more rows help:", str(big_acc > small_acc).lower())'
      )
    ],
    bad: [
      {
        name: "prints the fixed accuracies without nn_accuracy",
        code: U(
          'import numpy as np',
          'rng = np.random.default_rng(3)',
          'x_test = rng.uniform(0, 10, 200)',
          'distances = np.abs(x_test[:, None] - x_test[None, :])',
          '_ = np.argmin(distances, axis=1)',
          'print("12 rows: 0.75")',
          'print("240 rows: 0.8")',
          'print("more rows help: true")'
        )
      }
    ]
  },
  {
    key: "ml:34",
    cases: [
      { call: "print(list(X), list(avenues))", label: "X and avenues hold the two CSV columns" }
    ],
    good: [
      U(
        'import os, tempfile',
        'os.chdir(tempfile.mkdtemp())',
        'import numpy as np',
        'import pandas as pd',
        'with open("study_hours.csv", "w") as f:',
        '    f.write("study_hours,passed\\n1,0\\n2,0\\n2.5,0\\n3.5,1\\n4.5,1\\n5.5,1\\n")',
        'lanes = pd.read_csv("study_hours.csv")',
        'X = np.array(lanes["study_hours"])',
        'avenues = np.array(lanes["passed"])',
        'print("rows:", len(lanes))',
        'print("columns:", list(lanes.columns))',
        'print("feature: study_hours, label: passed")',
        'print(lanes.head(3).to_string(index=False))'
      )
    ],
    bad: [
      {
        name: "prints the fixed report without reading a CSV",
        code: U(
          'import os, tempfile',
          'os.chdir(tempfile.mkdtemp())',
          'import numpy as np',
          'import pandas as pd',
          'open("study_hours.csv", "w").write("study_hours,passed\\n")',
          'lanes = pd.read_csv("study_hours.csv")',
          'print("rows: 6")',
          'print("columns: [\'study_hours\', \'passed\']")',
          'print("feature: study_hours, label: passed")',
          'print("study_hours passed")',
          'print("1.0 0")',
          'print("2.0 0")',
          'print("2.5 0")'
        )
      }
    ]
  },
  {
    key: "ml:36",
    cases: [
      { call: "print(list(X), list(houses))", label: "X and houses hold the two CSV columns" }
    ],
    good: [
      U(
        'import os, tempfile',
        'os.chdir(tempfile.mkdtemp())',
        'import numpy as np',
        'import pandas as pd',
        'with open("science.csv", "w") as f:',
        '    f.write("hours,passed\\n1,0\\n1.5,0\\n2,0\\n3,1\\n4,1\\n5,1\\n6,1\\n7,1\\n")',
        'df = pd.read_csv("science.csv")',
        'X = np.array(df["hours"])',
        'houses = np.array(df["passed"])',
        'rng = np.random.default_rng(3)',
        'order = rng.permutation(len(df))',
        'split = int(len(df) * 0.75)',
        'train_idx = order[:split]',
        'test_idx = order[split:]',
        'print("train rows:", len(train_idx))',
        'print("test rows:", len(test_idx))',
        'print("all rows used once:", str(len(set(order)) == len(df)).lower())'
      )
    ],
    bad: [
      {
        name: "prints the fixed counts without reading the CSV",
        code: U(
          'import os, tempfile',
          'os.chdir(tempfile.mkdtemp())',
          'import numpy as np',
          'import pandas as pd',
          'open("science.csv", "w").write("hours,passed\\n")',
          'df = pd.read_csv("science.csv")',
          'rng = np.random.default_rng(3)',
          'order = rng.permutation(8)',
          'split = int(8 * 0.75)',
          'print("train rows:", split)',
          'print("test rows:", 8 - split)',
          'print("all rows used once: true")'
        )
      }
    ]
  },
  {
    key: "ml:38",
    cases: [
      { set: { flats: [1, 2, 3], price: [2, 4, 6] }, label: "three flats in a straight line" },
      { set: { test_y: ["peach", "peach", "peach", "peach"] }, label: "test_y all peach" },
      {
        set: { labels: ["peach", "peach", "peach", "greengage", "greengage", "greengage"] },
        label: "training labels swapped (model loses to baseline)"
      }
    ],
    good: [
      U(
        'import os, tempfile',
        'os.chdir(tempfile.mkdtemp())',
        'import numpy as np',
        'import matplotlib',
        'matplotlib.use("Agg")',
        'import matplotlib.pyplot as plt',
        'flats = np.array([1, 2, 3, 4, 5])',
        'price = np.array([20, 32, 43, 54, 67])',
        'x_diff = flats - flats.mean()',
        'y_diff = price - price.mean()',
        'slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)',
        'intercept = price.mean() - slope * flats.mean()',
        'print("slope:", round(slope, 2))',
        'print("intercept:", round(intercept, 2))',
        'print("price for size 6:", round(slope * 6 + intercept, 2))',
        'weights = np.array([100, 110, 120, 220, 230, 240])',
        'labels = np.array(["greengage", "greengage", "greengage", "peach", "peach", "peach"])',
        'test_w = np.array([115, 135, 215, 235])',
        'test_y = np.array(["greengage", "greengage", "peach", "peach"])',
        'preds = []',
        'for w in test_w:',
        '    closest = np.argmin(np.abs(weights - w))',
        '    preds.append(labels[closest])',
        'predictions = np.array(preds)',
        'model_acc = (predictions == test_y).mean()',
        'values, counts = np.unique(labels, return_counts=True)',
        'common = values[np.argmax(counts)]',
        'baseline_preds = np.full(len(test_y), common)',
        'baseline_acc = (baseline_preds == test_y).mean()',
        'print("model accuracy:", round(model_acc, 2))',
        'print("baseline accuracy:", round(baseline_acc, 2))',
        'print("beats baseline:", str(model_acc > baseline_acc).lower())',
        'predicted = slope * flats + intercept',
        'plt.figure()',
        'plt.scatter(flats, price)',
        'plt.plot(flats, predicted)',
        'plt.savefig("first-model-recap.png")',
        'plt.close()',
        'print("saved first-model-recap.png")'
      )
    ],
    bad: [
      {
        name: "prints the fixed recap numbers",
        code: U(
          'import os, tempfile',
          'os.chdir(tempfile.mkdtemp())',
          'import numpy as np',
          'import matplotlib',
          'matplotlib.use("Agg")',
          'import matplotlib.pyplot as plt',
          'flats = np.array([1, 2, 3, 4, 5])',
          'price = np.array([20, 32, 43, 54, 67])',
          '_ = np.argmin([1, 0])',
          'print("slope: 11.6")',
          'print("intercept: 8.4")',
          'print("price for size 6: 78.0")',
          'print("model accuracy: 1.0")',
          'print("baseline accuracy: 0.5")',
          'print("beats baseline: true")',
          'plt.figure()',
          'plt.scatter(flats, price)',
          'plt.plot(flats, price)',
          'plt.savefig("first-model-recap.png")',
          'plt.close()',
          'print("saved first-model-recap.png")'
        )
      }
    ]
  }
  ,
  {
    key: "ml:15",
    cases: [
      { set: { yards: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, label: "ten yards" },
      { set: { yards: [1, 2, 3, 4, 5] }, label: "five yards" }
    ],
    good: [
      `import numpy as np
yards = np.arange(1, 9)
prices = np.array([30, 38, 47, 55, 64, 73, 81, 90])
rng = np.random.default_rng(3)
order = rng.permutation(len(yards))
split = int(len(yards) * 0.75)
train_idx = order[:split]
test_idx = order[split:]
used = sorted(train_idx.tolist() + test_idx.tolist()) == list(range(len(yards)))
print("order:", order)
print("train idx:", train_idx)
print("test idx:", test_idx)
print("train rows:", len(train_idx))
print("test rows:", len(test_idx))
print("all rows used once:", used)`
    ],
    bad: [
      {
        name: "prints the shown indices for any yards",
        code: `import numpy as np
yards = np.arange(1, 9)
prices = np.array([30, 38, 47, 55, 64, 73, 81, 90])
rng = np.random.default_rng(3)
order = rng.permutation(len(yards))
split = int(len(yards) * 0.75)
train_idx = order[:split]
test_idx = order[split:]
print("order: [6 7 2 1 4 5 3 0]")
print("train idx: [6 7 2 1 4 5]")
print("test idx: [3 0]")
print("train rows: 6")
print("test rows: 2")
print("all rows used once: true")`
      }
    ]
  },
{
  "key": "ml:33",
  "cases": [
    {
      "set": {
        "seed": 7
      },
      "label": "seed = 7"
    },
    {
      "set": {
        "seed": 11
      },
      "label": "seed = 11"
    }
  ],
  "good": [
    "import numpy as np\nseed = 2\nrng = np.random.default_rng(seed)\nx_train = rng.uniform(0, 10, 70)\ny_train = (x_train >= 5) != (rng.random(70) < 0.15)\nx_test = rng.uniform(0, 10, 300)\ny_test = x_test >= 5\ndistances = np.abs(x_test[:, None] - x_train[None, :])\npred1 = y_train[np.argmin(distances, axis=1)]\nnearest3 = np.argsort(distances, axis=1)[:, :3]\nvotes = y_train[nearest3]\npred3 = votes.sum(axis=1) >= 2\nprint(\"1 neighbour:\", round((pred1 == y_test).mean(), 2))\nprint(\"3 neighbour vote:\", round((pred3 == y_test).mean(), 2))\nprint(\"vote is steadier:\", (pred3 == y_test).mean() > (pred1 == y_test).mean())"
  ],
  "bad": [
    {
      "name": "prints the shown seed-2 accuracies for any seed",
      "code": "if False:\n    import numpy as np\n    seed = 2\n    rng = np.random.default_rng(seed)\n    x_train = rng.uniform(0, 10, 70)\n    y_train = (x_train >= 5) != (rng.random(70) < 0.15)\n    x_test = rng.uniform(0, 10, 300)\n    y_test = x_test >= 5\n    distances = np.abs(x_test[:, None] - x_train[None, :])\n    pred1 = y_train[np.argmin(distances, axis=1)]\n    nearest3 = np.argsort(distances, axis=1)[:, :3]\n    votes = y_train[nearest3]\n    pred3 = votes.sum(axis=1) >= 2\n    print(\"1 neighbour:\", round((pred1 == y_test).mean(), 2))\n    print(\"3 neighbour vote:\", round((pred3 == y_test).mean(), 2))\n    print(\"vote is steadier:\", (pred3 == y_test).mean() > (pred1 == y_test).mean())\nprint(\"\"\"1 neighbour: 0.82\n3 neighbour vote: 0.92\nvote is steadier: true\"\"\")"
    }
  ]
}
];
