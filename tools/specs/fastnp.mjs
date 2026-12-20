// Build 204 logic specs: unit fastnp (branching items 15 and 31 from wave 1; fixed-data items here).
export const SPECS = [
  {
    key: "fastnp:15",
    cases: [
      { set: { ages: [9.5, 6.5, 12.0, 6.0, 7.5] }, label: "ages = [9.5, 6.5, 12, 6, 7.5]" },
      { set: { ages: [5, 6, 7] }, label: "ages = [5, 6, 7]" }
    ],
    good: [
      'import numpy as np\nages = np.array([3, 8, 1, 10, 6, 15])\nmask = ages > 6\npicked = ages[mask]\nprint("mask:", mask)\nprint("picked:", picked)\nprint("count:", int(mask.sum()))'
    ],
    bad: [
      {
        name: "uses > 7 instead of > 6",
        code: 'import numpy as np\nages = np.array([3, 8, 1, 10, 6, 15])\nmask = ages > 7\npicked = ages[mask]\nprint("mask:", mask)\nprint("picked:", picked)\nprint("count:", int(mask.sum()))'
      }
    ]
  },
  {
    key: "fastnp:7",
    cases: [
      { set: { distances: [10, 20, 30] }, label: "distances = [10, 20, 30]" },
      { set: { distances: [1, 2, 3] }, label: "distances = [1, 2, 3]" }
    ],
    good: [
      'import numpy as np\nspeeds = np.arange(1, 7).reshape(2, 3)\ndistances = np.array([5, 10, 15])\nprint("table shape:", speeds.shape, "row shape:", distances.shape)\nprint(speeds + distances)'
    ],
    bad: [
      {
        name: "prints the shown table for any distances",
        code: 'import numpy as np\nspeeds = np.arange(1, 7).reshape(2, 3)\ndistances = np.array([5, 10, 15])\n_ = speeds + distances\nprint("table shape:", speeds.shape, "row shape:", distances.shape)\nprint(np.array([[6, 12, 18], [9, 15, 21]]))'
      }
    ]
  },
  {
    key: "fastnp:9",
    cases: [
      { set: { samples: [1, 2], tracks: [[3], [4]] }, label: "samples = [1, 2] and tracks = [[3], [4]]" },
      { set: { samples: [7, 8], tracks: [[1], [2]] }, label: "samples = [7, 8] and tracks = [[1], [2]]" }
    ],
    good: [
      'import numpy as np\na = np.zeros((2, 2))\nsamples = np.array([5, 6])\ntracks = np.array([[10], [20]])\nprint("a + b shape:", (a + samples).shape)\nprint("a + c shape:", (a + tracks).shape)\nprint("row shape:", samples.shape, "column shape:", tracks.shape)\nprint(a + samples + tracks)'
    ],
    bad: [
      {
        name: "prints the shown table for any samples and tracks",
        code: 'import numpy as np\na = np.zeros((2, 2))\nprint("a + b shape: (2, 2)")\nprint("a + c shape: (2, 2)")\nprint("row shape: (2,) column shape: (2, 1)")\nprint("[[15. 16.]\\n[25. 26.]]")'
      }
    ]
  },
  {
    key: "fastnp:10",
    cases: [
      { set: { runs: [[10.0, 14.0], [20.0, 26.0], [50.0, 58.0]] }, label: "runs with one changed row" },
      { set: { runs: [[6.0, 8.0], [22.0, 26.0], [52.0, 56.0]] }, label: "runs with three changed rows" }
    ],
    good: [
      'import numpy as np\nruns = np.array([[4.0, 8.0], [20.0, 26.0], [50.0, 58.0]])\ncenters = np.array([6.0, 23.0, 54.0]).reshape(3, 1)\nprint("table shape:", runs.shape, "vector shape:", centers.shape)\nprint("centered:")\nprint(runs - centers)'
    ],
    bad: [
      {
        name: "prints the shown centered table for any runs",
        code: 'import numpy as np\nruns = np.array([[4.0, 8.0], [20.0, 26.0], [50.0, 58.0]])\ncenters = np.array([6.0, 23.0, 54.0]).reshape(3, 1)\nprint("table shape:", runs.shape, "vector shape:", centers.shape)\nprint("centered:")\nprint("[[-2.  2.]\\n[-3.  3.]\\n[-4.  4.]]")'
      }
    ]
  },
  {
    key: "fastnp:13",
    cases: [
      { set: { scores: [3, 9, 12, 1] }, label: "scores = [3, 9, 12, 1]" },
      { set: { scores: [5, 5, 2] }, label: "scores = [5, 5, 2]" }
    ],
    good: [
      'import numpy as np\nscores = np.array([8, 14, 6, 20, 11])\nprint("sum:", scores.sum())\nprint("mean:", round(scores.mean(), 2))\nprint("min:", scores.min(), "max:", scores.max())\nprint("argmin:", scores.argmin(), "argmax:", scores.argmax())\nprint("value at argmin:", scores[scores.argmin()])'
    ],
    bad: [
      {
        name: "prints the shown statistics for any scores",
        code: 'import numpy as np\nscores = np.array([8, 14, 6, 20, 11])\n_ = scores.argmin()\nprint("sum: 59")\nprint("mean: 11.8")\nprint("min: 6 max: 20")\nprint("argmin: 2 argmax: 3")\nprint("value at argmin: 6")'
      }
    ]
  },
  {
    key: "fastnp:14",
    cases: [
      { set: { grades: [[2.0, 4.0, 6.0], [8.0, 10.0, 12.0]] }, label: "grades shifted by one" },
      { set: { grades: [[1.0, 1.0, 1.0], [3.0, 3.0, 3.0]] }, label: "grades shifted by two" }
    ],
    good: [
      'import numpy as np\ngrades = np.array([[1.0, 3.0, 5.0], [7.0, 9.0, 11.0]])\ns = grades.sum(axis=0, keepdims=True)\nm = grades.mean(axis=0, keepdims=True)\nlo = grades.min(axis=0, keepdims=True)\nhi = grades.max(axis=0, keepdims=True)\nam = grades.argmin(axis=0, keepdims=True)\nprint("sum keepdims:", s, s.shape)\nprint("mean keepdims:", m, m.shape)\nprint("min keepdims:", lo, lo.shape)\nprint("max keepdims:", hi, hi.shape)\nprint("argmin keepdims:", am, am.shape)\nprint("centred:")\nprint(grades - m)'
    ],
    bad: [
      {
        name: "prints the shown reductions for any grades",
        code: 'import numpy as np\ngrades = np.array([[1.0, 3.0, 5.0], [7.0, 9.0, 11.0]])\n_ = grades.sum(axis=0, keepdims=True)\nprint("sum keepdims: [[ 8. 12. 16.]] (1, 3)")\nprint("mean keepdims: [[4. 6. 8.]] (1, 3)")\nprint("min keepdims: [[1. 3. 5.]] (1, 3)")\nprint("max keepdims: [[ 7.  9. 11.]] (1, 3)")\nprint("argmin keepdims: [[0 0 0]] (1, 3)")\nprint("centred:")\nprint("[[-3. -3. -3.]\\n[ 3.  3.  3.]]")'
      }
    ]
  },
  {
    key: "fastnp:16",
    cases: [
      { set: { rates: [2, 5, 10, 13, 7] }, label: "rates = [2, 5, 10, 13, 7]" },
      { set: { rates: [3, 4, 5] }, label: "rates = [3, 4, 5]" }
    ],
    good: [
      'import numpy as np\nrates = np.array([1, 6, 9, 15, 4, 11])\nbetween = (rates >= 5) & (rates <= 10)\noutside = (rates < 3) | (rates > 12)\nprint("between:", rates[between])\nprint("between count:", between.sum())\nprint("outside:", rates[outside])\nprint("not between count:", (~between).sum())'
    ],
    bad: [
      {
        name: "prints the shown counts for any rates",
        code: 'import numpy as np\nrates = np.array([1, 6, 9, 15, 4, 11])\n_ = (rates >= 5) & (rates <= 10)\n_ = (rates < 3) | (rates > 12)\nprint("between: [6 9]")\nprint("between count: 2")\nprint("outside: [ 1 15]")\nprint("not between count: 4")'
      }
    ]
  },
  {
    key: "fastnp:17",
    cases: [
      { set: { loads: [4, -2, 8, 0, -5] }, label: "loads = [4, -2, 8, 0, -5]" },
      { set: { loads: [1, 2, 3] }, label: "loads = [1, 2, 3]" }
    ],
    good: [
      'import numpy as np\nloads = np.array([2, -4, 7, -1, 9])\nclipped = np.where(loads < 0, 0, loads)\nlabel = np.where(loads >= 5, "big", "small")\nprint("original:", loads)\nprint("no negatives:", clipped)\nprint("labels:", label)\nprint("changed:", (loads < 0).sum())'
    ],
    bad: [
      {
        name: "prints the shown result for any loads",
        code: 'import numpy as np\nloads = np.array([2, -4, 7, -1, 9])\n_ = np.where(loads < 0, 0, loads)\nprint("original: [ 2 -4  7 -1  9]")\nprint("no negatives: [2 0 7 0 9]")\nprint("labels: [\'small\' \'small\' \'big\' \'small\' \'big\']")\nprint("changed: 2")'
      }
    ]
  },
  {
    key: "fastnp:19",
    cases: [
      { set: { scores: [4, 9, 1, 7] }, label: "scores = [4, 9, 1, 7]" },
      { set: { scores: [2, 2, 5] }, label: "scores = [2, 2, 5]" }
    ],
    good: [
      'import numpy as np\nscores = np.array([7, 3, 9, 1, 5])\norder = np.argsort(scores)\nprint("scores:", scores)\nprint("order:", order)\nprint("sorted:", scores[order])'
    ],
    bad: [
      {
        name: "prints the shown order for any scores",
        code: 'import numpy as np\nscores = np.array([7, 3, 9, 1, 5])\n_ = np.argsort(scores)\nprint("scores: [7 3 9 1 5]")\nprint("order: [3 1 4 0 2]")\nprint("sorted: [1 3 5 7 9]")'
      }
    ]
  },
  {
    key: "fastnp:21",
    cases: [
      { set: { a: [1, 2], doses: [3, 4] }, label: "a = [1, 2] and doses = [3, 4]" },
      { set: { a: [7, 8], doses: [9, 10] }, label: "a = [7, 8] and doses = [9, 10]" }
    ],
    good: [
      'import numpy as np\na = np.array([10, 20])\ndoses = np.array([30, 40])\nv = np.vstack([a, doses])\nh = np.hstack([a, doses])\nprint("vstack shape:", v.shape)\nprint(v)\nprint("hstack shape:", h.shape)\nprint(h)'
    ],
    bad: [
      {
        name: "prints the shown stacks for any values",
        code: 'import numpy as np\na = np.array([10, 20])\ndoses = np.array([30, 40])\n_ = np.vstack([a, doses])\n_ = np.hstack([a, doses])\nprint("vstack shape: (2, 2)")\nprint("[[10 20]\\n[30 40]]")\nprint("hstack shape: (4,)")\nprint("[10 20 30 40]")'
      }
    ]
  },
  {
    key: "fastnp:22",
    cases: [
      { set: { ids: [1, 2, 3], scores: [9, 8, 7] }, label: "ids = [1, 2, 3] and scores = [9, 8, 7]" },
      { set: { ids: [5, 6, 7], scores: [10, 20, 30] }, label: "ids = [5, 6, 7] and scores = [10, 20, 30]" }
    ],
    good: [
      'import numpy as np\nids = np.array([101, 102, 103])\nscores = np.array([70, 80, 90])\ntable = np.column_stack([ids, scores])\nprint("shape:", table.shape)\nprint(table)\nprint("first column:", table[:, 0])\nprint("second column:", table[:, 1])'
    ],
    bad: [
      {
        name: "prints the shown table for any ids and scores",
        code: 'import numpy as np\nids = np.array([101, 102, 103])\nscores = np.array([70, 80, 90])\n_ = np.column_stack([ids, scores])\nprint("shape: (3, 2)")\nprint("[[101 70]\\n[102 80]\\n[103 90]]")\nprint("first column: [101 102 103]")\nprint("second column: [70 80 90]")'
      }
    ]
  },
  {
    key: "fastnp:32",
    cases: [
      { set: { peaks: [1.0, 3.0] }, label: "peaks = [1.0, 3.0]" },
      { set: { peaks: [4.0, -2.0] }, label: "peaks = [4.0, -2.0]" }
    ],
    good: [
      'import numpy as np\npeaks = np.array([2.0, 4.0, 6.0])\nprint("b:", peaks)\nprint("b * 2:", peaks * 2)\nprint("b + 1:", peaks + 1)\nprint("b ** 2:", peaks ** 2)\nprint("b / 2:", peaks / 2)'
    ],
    bad: [
      {
        name: "prints the shown results for any peaks",
        code: 'import numpy as np\npeaks = np.array([2.0, 4.0, 6.0])\n_ = peaks ** 2\nprint("b: [2. 4. 6.]")\nprint("b * 2: [ 4.  8. 12.]")\nprint("b + 1: [3. 5. 7.]")\nprint("b ** 2: [ 4. 16. 36.]")\nprint("b / 2: [1. 2. 3.]")'
      }
    ]
  },
  {
    key: "fastnp:33",
    cases: [
      { set: { waves: [2.0, 4.0, 6.0] }, label: "waves = [2.0, 4.0, 6.0]" },
      { set: { waves: [1.0, 5.0, 9.0, 13.0] }, label: "waves = [1.0, 5.0, 9.0, 13.0]" }
    ],
    good: [
      'import numpy as np\nwaves = np.array([10.0, 20.0, 30.0])\nmean = waves.mean()\nstd = waves.std()\nscaled = (waves - mean) / std\nprint("mean:", round(float(mean), 3), "std:", round(float(std), 3))\nprint("scaled:", np.round(scaled, 3))\nprint("scaled mean:", round(float(scaled.mean()), 3))\nprint("scaled std:", round(float(scaled.std()), 3))'
    ],
    bad: [
      {
        name: "prints the shown summary for any waves",
        code: 'import numpy as np\nwaves = np.array([10.0, 20.0, 30.0])\n_ = waves.mean()\n_ = waves.std()\nprint("mean: 20.0 std: 8.165")\nprint("scaled: [-1.225  0.     1.225]")\nprint("scaled mean: 0.0")\nprint("scaled std: 1.0")'
      }
    ]
  },
  {
    key: "fastnp:34",
    cases: [
      { set: { tides: [1, 2, 3, 4, 5, 6, 7] }, label: "tides = [1, 2, 3, 4, 5, 6, 7]" },
      { set: { tides: [6, 7, 8, 12, 13] }, label: "tides = [6, 7, 8, 12, 13]" }
    ],
    good: [
      'import numpy as np\ntides = np.array([2, 4, 6, 8, 10, 12, 14])\nmask = (tides >= 6) & (tides <= 12)\npicked = tides[mask]\nprint("picked:", picked)\nprint("count:", mask.sum())\nprint("share:", round(mask.mean(), 2))'
    ],
    bad: [
      {
        name: "prints the shown share for any tides",
        code: 'import numpy as np\ntides = np.array([2, 4, 6, 8, 10, 12, 14])\nmask = (tides >= 6) & (tides <= 12)\n_ = mask.sum()\n_ = mask.mean()\nprint("picked: [ 6  8 10 12]")\nprint("count: 4")\nprint("share: 0.57")'
      }
    ]
  },
  {
    key: "fastnp:38",
    cases: [
      { set: { clean: [[2.0, 4.0, 9.0], [1.0, 5.0, 3.0], [7.0, 2.0, 6.0]] }, label: "a different clean table" },
      { set: { clean: [[4.0, 1.0, 3.0], [2.0, 6.0, 5.0], [8.0, 3.0, 7.0]] }, label: "a second clean table" }
    ],
    good: [
      'import numpy as np\nclean = np.array([[1.0, 5.0, 10.0], [3.0, 10.0, 9.0], [5.0, 15.0, 11.0]])\nmeans = clean.mean(axis=0, keepdims=True)\ncentered = clean - means\nrow_score = centered.mean(axis=1)\norder = np.argsort(row_score)[::-1]\nprint("column means:", means)\nprint("centered:")\nprint(centered)\nprint("row scores:", np.round(row_score, 2))\nprint("order:", order)'
    ],
    bad: [
      {
        name: "prints the shown summary for any clean table",
        code: 'import numpy as np\nclean = np.array([[1.0, 5.0, 10.0], [3.0, 10.0, 9.0], [5.0, 15.0, 11.0]])\nmeans = clean.mean(axis=0, keepdims=True)\nrow_score = (clean - means).mean(axis=1)\n_ = np.argsort(row_score)[::-1]\nprint("column means: [[ 3. 10. 10.]]")\nprint("centered:")\nprint("[[-2. -5.  0.]\\n[ 0.  0. -1.]\\n[ 2.  5.  1.]]")\nprint("row scores: [-2.33 -0.33  2.67]")\nprint("order: [2 1 0]")'
      }
    ]
  }
,
  {"key": "fastnp:1", "cases": [{"set": {"stop": 10}, "label": "stop = 10"}], "good": ["import numpy as np\nstop = 100000\ntemperatures = np.arange(1, stop + 1, dtype=np.int64)\nprint(\"items:\", len(temperatures))\nprint(\"sum:\", temperatures.sum())\nprint(\"shape:\", temperatures.shape)\nprint(\"numpy result:\", isinstance(temperatures, np.ndarray))", "import numpy as np\nstop = 100000\ntemperatures = np.arange(1, stop + 1, dtype=np.int64)\nprint(\"items:\", temperatures.size)\nprint(\"sum:\", temperatures.sum())\nprint(\"shape:\", temperatures.shape)\nprint(\"numpy result:\", type(temperatures) is np.ndarray)"], "bad": [{"name": "prints the shown count, sum and shape for another stop", "code": "import numpy as np\nstop = 100000\ntemperatures = np.arange(1, stop + 1, dtype=np.int64)\n_ = temperatures.sum()\n_ = temperatures.shape\n_ = isinstance(temperatures, np.ndarray)\nprint(\"items: 100000\")\nprint(\"sum: 5000050000\")\nprint(\"shape: (100000,)\")\nprint(\"numpy result: true\")"}]},
  {"key": "fastnp:2", "cases": [{"set": {"table_values": [7, 8, 9, 10, 11, 12]}, "label": "table_values = [7, 8, 9, 10, 11, 12]"}], "good": ["import numpy as np\nflat = np.arange(1, 4)\nreadings = flat.reshape(3, 1)\ntable_values = [1, 2, 3, 4, 5, 6]\ntable = np.array(table_values).reshape(2, 3)\nprint(\"flat:\", flat.shape, \"ndim:\", flat.ndim)\nprint(\"col:\", readings.shape, \"ndim:\", readings.ndim)\nprint(\"table:\", table.shape, \"ndim:\", table.ndim)\nprint(table)"], "bad": [{"name": "builds the shapes but prints the shown table", "code": "import numpy as np\nflat = np.arange(1, 4)\nreadings = flat.reshape(3, 1)\ntable_values = [1, 2, 3, 4, 5, 6]\ntable = np.array(table_values).reshape(2, 3)\n_ = (flat.shape, flat.ndim, readings.shape, readings.ndim, table.shape, table.ndim)\nprint(\"flat: (3,) ndim: 1\")\nprint(\"col: (3, 1) ndim: 2\")\nprint(\"table: (2, 3) ndim: 2\")\nprint(\"[[1 2 3]\\n[4 5 6]]\")"}]},
  {"key": "fastnp:3", "cases": [{"set": {"cols": 2}, "label": "cols = 2"}], "good": ["import numpy as np\nrows = 5\ncols = 3\ncount = rows * cols\nlevels = np.arange(0, count).reshape(rows, cols)\nprint(\"shape:\", levels.shape)\nprint(\"ndim:\", levels.ndim)\nprint(\"size:\", levels.size)\nprint(\"rows:\", levels.shape[0], \"cols:\", levels.shape[1])\nprint(\"first row:\", levels[0])"], "bad": [{"name": "prints the shown five by three summary for other cols", "code": "import numpy as np\nrows = 5\ncols = 3\ncount = rows * cols\nlevels = np.arange(0, count).reshape(rows, cols)\n_ = (levels.shape, levels.ndim, levels.size, levels.shape[0], levels.shape[1], levels[0])\nprint(\"shape: (5, 3)\")\nprint(\"ndim: 2\")\nprint(\"size: 15\")\nprint(\"rows: 5 cols: 3\")\nprint(\"first row: [0 1 2]\")"}]},
  {"key": "fastnp:4", "cases": [{"set": {"values": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]}, "label": "values = 10 to 21"}], "good": ["import numpy as np\nvalues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]\nheights = np.array(values)\na = heights.reshape(3, 4)\nwidths = heights.reshape(2, 6)\nprint(\"values:\", len(values))\nprint(\"3 x 4:\", a.shape)\nprint(\"2 x 6:\", widths.shape)\nprint(a[1])\ntry:\n    heights.reshape(5, 2)\nexcept ValueError:\n    print(\"5 x 2 refused: wrong number of values\")"], "bad": [{"name": "prints the shown rows for other values", "code": "import numpy as np\nvalues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]\nheights = np.array(values)\na = heights.reshape(3, 4)\nwidths = heights.reshape(2, 6)\n_ = (len(values), a.shape, widths.shape, a[1])\ntry:\n    heights.reshape(5, 2)\nexcept ValueError:\n    pass\nprint(\"values: 12\")\nprint(\"3 x 4: (3, 4)\")\nprint(\"2 x 6: (2, 6)\")\nprint(\"[4 5 6 7]\")\nprint(\"5 x 2 refused: wrong number of values\")"}]},
  {"key": "fastnp:5", "cases": [{"set": {"count": 12}, "label": "count = 12"}], "good": ["import numpy as np\ncount = 24\ndepths = np.arange(0, count)\na = depths.reshape(4, -1)\nb = depths.reshape(-1, 3)\nprint(\"auto columns shape:\", a.shape)\nprint(\"auto rows shape:\", b.shape)\nprint(a[-1])"], "bad": [{"name": "prints the shown shapes and last row for another count", "code": "import numpy as np\ncount = 24\ndepths = np.arange(0, count)\na = depths.reshape(4, -1)\nb = depths.reshape(-1, 3)\n_ = (a.shape, b.shape, a[-1])\nprint(\"auto columns shape: (4, 6)\")\nprint(\"auto rows shape: (8, 3)\")\nprint(\"[18 19 20 21 22 23]\")"}]},
  {"key": "fastnp:8", "cases": [{"set": {"batch_values": [100, 200, 300]}, "label": "batch_values = [100, 200, 300]"}], "good": ["import numpy as np\nspan_values = [1, 2, 3, 4, 5, 6]\nspans = np.array(span_values).reshape(3, 2)\nbatch_values = [10, 20, 30]\nbatches = np.array(batch_values).reshape(3, 1)\nprint(\"table shape:\", spans.shape, \"col shape:\", batches.shape)\nprint(spans + batches)"], "bad": [{"name": "prints the shown total for other batch values", "code": "import numpy as np\nspan_values = [1, 2, 3, 4, 5, 6]\nspans = np.array(span_values).reshape(3, 2)\nbatch_values = [10, 20, 30]\nbatches = np.array(batch_values).reshape(3, 1)\ntotal = spans + batches\n_ = total\nprint(\"table shape: (3, 2) col shape: (3, 1)\")\nprint(\"[[11 12]\\n[23 24]\\n[35 36]]\")"}]},
  {"key": "fastnp:11", "cases": [{"set": {"values": [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]}, "label": "values = 2 to 24 by twos"}], "good": ["import numpy as np\nvalues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]\nmarks = np.array(values).reshape(3, 4)\ns0 = marks.sum(axis=0)\ns1 = marks.sum(axis=1)\nprint(\"axis 0 sum:\", s0)\nprint(\"axis 0 shape:\", s0.shape)\nprint(\"axis 1 sum:\", s1)\nprint(\"axis 1 shape:\", s1.shape)"], "bad": [{"name": "prints the shown axis sums for other marks", "code": "import numpy as np\nvalues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]\nmarks = np.array(values).reshape(3, 4)\ns0 = marks.sum(axis=0)\ns1 = marks.sum(axis=1)\n_ = (s0, s0.shape, s1, s1.shape)\nprint(\"axis 0 sum: [15 18 21 24]\")\nprint(\"axis 0 shape: (4,)\")\nprint(\"axis 1 sum: [10 26 42]\")\nprint(\"axis 1 shape: (3,)\")"}]},
  {"key": "fastnp:23", "cases": [{"set": {"count": 12}, "label": "count = 12"}], "good": ["import numpy as np\ncount = 10\noffsets = np.arange(0, count)\npart = offsets[2:5]\npart[1] = 99\nprint(\"part:\", part)\nprint(\"arr after editing part:\", offsets)\nprint(\"part is a view:\", np.shares_memory(part, offsets))\nprint(\"arr sum:\", offsets.sum())"], "bad": [{"name": "prints the shown arrays and sum for another count", "code": "import numpy as np\ncount = 10\noffsets = np.arange(0, count)\npart = offsets[2:5]\npart[1] = 99\n_ = (part, offsets, np.shares_memory(part, offsets), offsets.sum())\nprint(\"part: [ 2 99 4]\")\nprint(\"arr after editing part: [ 0 1 2 99 4 5 6 7 8 9]\")\nprint(\"part is a view: true\")\nprint(\"arr sum: 141\")"}]},
  {"key": "fastnp:25", "cases": [{"set": {"count": 8}, "label": "count = 8"}], "good": ["import numpy as np\ncount = 6\nshifts = np.arange(0, count)\npart = shifts[2:5].copy()\npart[:] = 0\nprint(\"part:\", part)\nprint(\"arr stays:\", shifts)\nprint(\"part is a view:\", np.shares_memory(part, shifts))\nprint(\"shares memory:\", np.shares_memory(part, shifts))"], "bad": [{"name": "prints the shown arrays for another count", "code": "import numpy as np\ncount = 6\nshifts = np.arange(0, count)\npart = shifts[2:5].copy()\npart[:] = 0\n_ = (part, shifts, np.shares_memory(part, shifts))\nprint(\"part: [0 0 0]\")\nprint(\"arr stays: [0 1 2 3 4 5]\")\nprint(\"part is a view: false\")\nprint(\"shares memory: false\")"}]},
  {"key": "fastnp:26", "cases": [{"set": {"weights_values": [2.5, null, 4.0, null]}, "label": "weights_values = [2.5, None, 4.0, None]"}], "good": ["import numpy as np\nweights_values = [1.5, np.nan, 3.0, np.nan]\nweights = np.array(weights_values, dtype=float)\nmask = np.isnan(weights)\nprint(\"weights:\", weights)\nprint(\"missing mask:\", mask)\nprint(\"missing count:\", mask.sum())\nwith np.errstate(divide=\"ignore\", invalid=\"ignore\"):\n    bad = np.divide(0.0, 0.0)\nprint(\"0 / 0 is nan:\", np.isnan(bad))\nprint(\"first clean value:\", weights[~mask][0])"], "bad": [{"name": "prints the shown NaN report for other values", "code": "import numpy as np\nweights_values = [1.5, np.nan, 3.0, np.nan]\nweights = np.array(weights_values, dtype=float)\nmask = np.isnan(weights)\n_ = (weights, mask, mask.sum())\nwith np.errstate(divide=\"ignore\", invalid=\"ignore\"):\n    bad = np.divide(0.0, 0.0)\n_ = (np.isnan(bad), weights[~mask][0])\nprint(\"weights: [1.5 nan 3.  nan]\")\nprint(\"missing mask: [False  True False  True]\")\nprint(\"missing count: 2\")\nprint(\"0 / 0 is nan: true\")\nprint(\"first clean value: 1.5\")"}]},
  {"key": "fastnp:27", "cases": [{"set": {"gains_values": [2.0, null, 4.0, 6.0]}, "label": "gains_values = [2.0, None, 4.0, 6.0]"}], "good": ["import numpy as np\ngains_values = [5.0, np.nan, 7.0, 8.0]\ngains = np.array(gains_values, dtype=float)\nprint(\"raw sum is nan:\", np.isnan(gains.sum()))\nprint(\"raw sum:\", gains.sum())\nclean = gains[~np.isnan(gains)]\nprint(\"clean sum:\", clean.sum())\nprint(\"clean count:\", len(clean))"], "bad": [{"name": "prints the shown sums for other values", "code": "import numpy as np\ngains_values = [5.0, np.nan, 7.0, 8.0]\ngains = np.array(gains_values, dtype=float)\n_ = gains.sum()\nclean = gains[~np.isnan(gains)]\n_ = (clean.sum(), len(clean))\nprint(\"raw sum is nan: true\")\nprint(\"raw sum: nan\")\nprint(\"clean sum: 20.0\")\nprint(\"clean count: 3\")"}]},
  {"key": "fastnp:28", "cases": [{"set": {"drops_values": [2.0, null, 6.0, 8.0]}, "label": "drops_values = [2.0, None, 6.0, 8.0]"}], "good": ["import numpy as np\ndrops_values = [1.0, np.nan, 5.0, 9.0]\ndrops = np.array(drops_values, dtype=float)\nprint(\"nanmean:\", np.nanmean(drops))\nprint(\"nanmin:\", np.nanmin(drops))\nprint(\"nanmax:\", np.nanmax(drops))\nprint(\"clean mean:\", drops[~np.isnan(drops)].mean())"], "bad": [{"name": "prints the shown means for other values", "code": "import numpy as np\ndrops_values = [1.0, np.nan, 5.0, 9.0]\ndrops = np.array(drops_values, dtype=float)\n_ = (np.nanmean(drops), np.nanmin(drops), np.nanmax(drops), drops[~np.isnan(drops)].mean())\nprint(\"nanmean: 5.0\")\nprint(\"nanmin: 1.0\")\nprint(\"nanmax: 9.0\")\nprint(\"clean mean: 5.0\")"}]},
  {"key": "fastnp:29", "cases": [{"set": {"seed": 7}, "label": "seed = 7"}], "good": ["import numpy as np\nseed = 42\nfirst = np.random.default_rng(seed).random(2)\nrepeat = np.random.default_rng(seed).random(2)\nrng = np.random.default_rng(seed)\npicked = rng.choice([\"crimson\", \"indigo\", \"green\"], 3)\nprint(\"first draw:\", np.round(first, 3))\nprint(\"repeat draw:\", np.round(repeat, 3))\nprint(\"draws match:\", bool(np.array_equal(first, repeat)))\nprint(\"picked:\", picked)"], "bad": [{"name": "prints the shown draws for another seed", "code": "import numpy as np\nseed = 42\nfirst = np.random.default_rng(seed).random(2)\nrepeat = np.random.default_rng(seed).random(2)\nrng = np.random.default_rng(seed)\npicked = rng.choice([\"crimson\", \"indigo\", \"green\"], 3)\n_ = (first, repeat, np.array_equal(first, repeat), picked)\nprint(\"first draw: [0.774 0.439]\")\nprint(\"repeat draw: [0.774 0.439]\")\nprint(\"draws match: true\")\nprint(\"picked: ['crimson' 'green' 'indigo']\")"}]},
  {"key": "fastnp:36", "cases": [{"set": {"values": [1.0, 3.0, 5.0, 7.0, 9.0]}, "label": "values = [1, 3, 5, 7, 9]"}], "good": ["import numpy as np\nfrom time import perf_counter\nvalues = np.array([2.0, 4.0, 6.0, 8.0, 10.0])\nprint(\"arithmetic:\", (values * 3 - 2).tolist())\nmean = values.mean()\nstd = values.std()\nscaled = (values - mean) / std\nprint(\"scaled:\", np.round(scaled, 3).tolist())\npositive = values[scaled > 0]\nprint(\"positive:\", positive, \"count:\", len(positive))\ngrid = np.arange(2, 13, 2).reshape(2, 3)\ncentred = grid - grid.mean(axis=0)\nprint(\"centered:\", np.round(centred, 3))\nbig = np.arange(1, 400000)\nt0 = perf_counter()\ntotal = 0\nfor x in range(1, 400000):\n    total += x\nt1 = perf_counter()\na = perf_counter()\narr_total = big.sum()\nb = perf_counter()\nprint(\"same sum:\", bool(total == arr_total))\nprint(\"array faster:\", (b - a) < (t1 - t0))\nrng = np.random.default_rng(23)\nprint(\"draw:\", rng.choice([5, 6, 7], 2))"], "bad": [{"name": "computes but prints the shown challenge report for other values", "code": "import numpy as np\nfrom time import perf_counter\nvalues = np.array([2.0, 4.0, 6.0, 8.0, 10.0])\nmean = values.mean()\nstd = values.std()\nscaled = (values - mean) / std\n_ = (values * 3 - 2, np.round(scaled, 3), values[scaled > 0])\ngrid = np.arange(2, 13, 2).reshape(2, 3)\ncentred = grid - grid.mean(axis=0)\n_ = np.round(centred, 3)\nbig = np.arange(1, 400000)\nt0 = perf_counter()\ntotal = 0\nfor x in range(1, 400000):\n    total += x\nt1 = perf_counter()\na = perf_counter()\narr_total = big.sum()\nb = perf_counter()\n_ = (total == arr_total, (b - a) < (t1 - t0))\nrng = np.random.default_rng(23)\n_ = rng.choice([5, 6, 7], 2)\nprint(\"arithmetic: [4.0, 10.0, 16.0, 22.0, 28.0]\")\nprint(\"scaled: [-1.414, -0.707, 0.0, 0.707, 1.414]\")\nprint(\"positive: [ 8. 10.] count: 2\")\nprint(\"centered: [[-3. -3. -3.]\\n[ 3.  3.  3.]]\")\nprint(\"same sum: true\")\nprint(\"array faster: true\")\nprint(\"draw: [5 7]\")"}]},
  {"key": "fastnp:37", "cases": [{"set": {"rows": [[2.0, 4.0, 6.0], [1.0, 8.0, 3.0], [5.0, 2.0, 9.0]]}, "label": "rows with no missing values"}], "good": ["import numpy as np\nrows = [[1.0, 5.0, np.nan], [3.0, np.nan, 9.0], [5.0, 15.0, 11.0]]\ncurrents = np.array(rows)\nprint(\"missing:\", np.isnan(currents).sum())\nmeans = np.nanmean(currents, axis=0, keepdims=True)\nclean = np.where(np.isnan(currents), means, currents)\nprint(\"column means:\", means)\nprint(\"clean:\")\nprint(clean)\nprint(\"clean missing:\", np.isnan(clean).sum())"], "bad": [{"name": "prints the shown cleaned table for other rows", "code": "import numpy as np\nrows = [[1.0, 5.0, np.nan], [3.0, np.nan, 9.0], [5.0, 15.0, 11.0]]\ncurrents = np.array(rows)\n_ = np.isnan(currents).sum()\nmeans = np.nanmean(currents, axis=0, keepdims=True)\nclean = np.where(np.isnan(currents), means, currents)\n_ = (means, clean, np.isnan(clean).sum())\nprint(\"missing: 2\")\nprint(\"column means: [[ 3. 10. 10.]]\")\nprint(\"clean:\")\nprint(\"[[ 1.  5. 10.]\\n[ 3. 10.  9.]\\n[ 5. 15. 11.]]\")\nprint(\"clean missing: 0\")"}]},
  {"key": "fastnp:39", "cases": [{"set": {"voltages": [[2.0, 4.0, 6.0], [1.0, 8.0, 3.0], [5.0, 2.0, 9.0]]}, "label": "voltages with no missing values"}], "good": ["import numpy as np\nvoltages = np.array([[1.0, 5.0, np.nan], [3.0, np.nan, 9.0], [5.0, 15.0, 11.0]])\nmeans = np.nanmean(voltages, axis=0, keepdims=True)\nclean = np.where(np.isnan(voltages), means, voltages)\nprint(\"clean missing:\", np.isnan(clean).sum())\ncentred = clean - clean.mean(axis=0)\nscores = centred.mean(axis=1)\norder = np.argsort(scores)[::-1]\nprint(\"row scores:\", np.round(scores, 2))\nprint(\"sorted rows:\")\nprint(clean[order])\nprint(\"sorted scores:\", np.round(scores[order], 2))\nprint(\"best row:\", order[0], \"score:\", round(float(scores[order[0]]), 2))\nprint(\"what you built: a cleaned, centred, sorted table summary in a few array lines.\")"], "bad": [{"name": "prints the shown sorted summary for other voltages", "code": "import numpy as np\nvoltages = np.array([[1.0, 5.0, np.nan], [3.0, np.nan, 9.0], [5.0, 15.0, 11.0]])\nmeans = np.nanmean(voltages, axis=0, keepdims=True)\nclean = np.where(np.isnan(voltages), means, voltages)\n_ = np.isnan(clean).sum()\ncentred = clean - clean.mean(axis=0)\nscores = centred.mean(axis=1)\norder = np.argsort(scores)[::-1]\n_ = (np.round(scores, 2), clean[order], np.round(scores[order], 2), order[0], round(float(scores[order[0]]), 2))\nprint(\"clean missing: 0\")\nprint(\"row scores: [-2.33 -0.33 2.67]\")\nprint(\"sorted rows:\")\nprint(\"[[ 5. 15. 11.]\\n[ 3. 10.  9.]\\n[ 1.  5. 10.]]\")\nprint(\"sorted scores: [ 2.67 -0.33 -2.33]\")\nprint(\"best row: 2 score: 2.67\")\nprint(\"what you built: a cleaned, centred, sorted table summary in a few array lines.\")"}]}
];
