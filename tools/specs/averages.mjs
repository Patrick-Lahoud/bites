export const SPECS = [
  {
    key: "averages:10",
    cases: [
      { set: { offsets: "[4, 8, 12]", weights: "[3, 2, 1]" }, label: 'offsets = "[4, 8, 12]", weights = "[3, 2, 1]"' },
      { set: { offsets: "[6, 8, 11]", weights: "[1, 1, 1]" }, label: 'offsets = "[6, 8, 11]", weights = "[1, 1, 1]"' },
      { set: { offsets: "[6, 8, 11]", weights: "[1, 1, 2]" }, label: 'offsets = "[6, 8, 11]", weights = "[1, 1, 2]"' }
    ],
    good: [
      `import json
offsets = "[6, 8, 11]"
weights = "[1, 2, 3]"
vals = json.loads(offsets)
ws = json.loads(weights)
weighted = sum(v * w for v, w in zip(vals, ws)) / sum(ws)
simple = sum(vals) / len(vals)
print("weighted:", round(weighted, 2))
print("simple:", round(simple, 2))
print("recent weighs more:", weighted > simple)`,
      `offsets = "[6, 8, 11]"
weights = "[1, 2, 3]"
vals = [int(x) for x in offsets.strip("[]").split(",")]
ws = [int(x) for x in weights.strip("[]").split(",")]
weighted = (vals[0] * ws[0] + vals[1] * ws[1] + vals[2] * ws[2]) / (ws[0] + ws[1] + ws[2])
simple = (vals[0] + vals[1] + vals[2]) / 3
print("weighted:", round(weighted, 2))
print("simple:", round(simple, 2))
print("recent weighs more:", not (weighted <= simple))`
    ],
    bad: [
      {
        name: "divides by 6 for every weight list",
        code: `import json
offsets = "[6, 8, 11]"
weights = "[1, 2, 3]"
vals = json.loads(offsets)
ws = json.loads(weights)
weighted = sum(v * w for v, w in zip(vals, ws)) / 6
simple = sum(vals) / len(vals)
print("weighted:", round(weighted, 2))
print("simple:", round(simple, 2))
print("recent weighs more:", weighted > simple)`
      },
      {
        name: "uses >= for the comparison",
        code: `import json
offsets = "[6, 8, 11]"
weights = "[1, 2, 3]"
vals = json.loads(offsets)
ws = json.loads(weights)
weighted = sum(v * w for v, w in zip(vals, ws)) / sum(ws)
simple = sum(vals) / len(vals)
print("weighted:", round(weighted, 2))
print("simple:", round(simple, 2))
print("recent weighs more:", weighted >= simple)`
      }
    ]
  },
  {
    key: "averages:17",
    cases: [
      { set: { batches: "[5, 5, 5, 5, 5]" }, label: 'batches = "[5, 5, 5, 5, 5]"' },
      { call: "print(rolling_totals([1, 2, 3, 4], 2))", label: "rolling_totals([1, 2, 3, 4], 2)" },
      { call: "print(rolling_totals([2, 4, 6, 8], 4))", label: "rolling_totals([2, 4, 6, 8], 4)" }
    ],
    good: [
      `import json
batches = "[6, 4, 7, 9, 5, 8, 11, 10, 14]"
def rolling_totals(values, window):
    out = []
    for i in range(len(values)):
        if i < window - 1:
            out.append(None)
        else:
            out.append(sum(values[i - window + 1:i + 1]))
    return out

samples = rolling_totals(json.loads(batches), 3)
print("totals:", samples)
print("last change:", samples[-1] - samples[-2])`
    ],
    bad: [
      {
        name: "ignores the window and uses 3 always",
        code: `import json
batches = "[6, 4, 7, 9, 5, 8, 11, 10, 14]"
def rolling_totals(values, window):
    out = []
    for i in range(len(values)):
        if i < 2:
            out.append(None)
        else:
            out.append(sum(values[i - 2:i + 1]))
    return out

samples = rolling_totals(json.loads(batches), 3)
print("totals:", samples)
print("last change:", samples[-1] - samples[-2])`
      },
      {
        name: "knows only the shown batches",
        code: `import json
batches = "[6, 4, 7, 9, 5, 8, 11, 10, 14]"
def rolling_totals(values, window):
    if len(values) == 9 and window == 3:
        return [None, None, 17, 20, 21, 22, 24, 29, 35]
    return []

samples = rolling_totals(json.loads(batches), 3)
print("totals:", samples)
print("last change:", samples[-1] - samples[-2])`
      }
    ]
  },
  {
    key: "averages:23",
    cases: [
      { set: { marks: "[10, 20, 30, 40, 50, 60, 70, 80, 90]" }, label: 'marks = "[10, 20, 30, 40, 50, 60, 70, 80, 90]"' },
      { set: { marks: "[5, 5, 5, 5, 5, 5, 5, 8, 12]" }, label: 'marks = "[5, 5, 5, 5, 5, 5, 5, 8, 12]"' },
      { call: "print(baseline_average([2, 4, 6, 8, 10], 2))", label: "baseline_average([2, 4, 6, 8, 10], 2)" },
      { call: "print(baseline_average([3, 6, 9, 12], 3))", label: "baseline_average([3, 6, 9, 12], 3)" }
    ],
    good: [
      `import json
marks = "[6, 8, 7, 10, 9, 11, 10, 13, 12]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

series = json.loads(marks)
forecast = baseline_average(series, 7)
print("forecasts:", forecast)
print("first forecast:", forecast[7], "actual:", series[7])`
    ],
    bad: [
      {
        name: "knows only the shown marks",
        code: `import json
marks = "[6, 8, 7, 10, 9, 11, 10, 13, 12]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    if len(values) == 9 and window == 7:
        return [None, None, None, None, None, None, None, 8.71, 9.71]
    return [None] * len(values)

series = json.loads(marks)
forecast = baseline_average(series, 7)
print("forecasts:", forecast)
print("first forecast:", forecast[7], "actual:", series[7])`
      },
      {
        name: "prints the shown marks and forecast",
        code: `import json
marks = "[6, 8, 7, 10, 9, 11, 10, 13, 12]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

forecast = baseline_average([6, 8, 7, 10, 9, 11, 10, 13, 12], 7)
print("forecasts:", forecast)
print("first forecast:", 8.71, "actual:", 13)`
      }
    ]
  },
  {
    key: "averages:27",
    cases: [
      { set: { grades: "[10, 10, 10, 10, 10, 10, 10, 10]" }, label: 'grades = "[10, 10, 10, 10, 10, 10, 10, 10]"' },
      { set: { grades: "[3, 9, 4, 8, 6, 12, 7, 15]" }, label: 'grades = "[3, 9, 4, 8, 6, 12, 7, 15]"' },
      { call: "print(mae_last([10, 20, 30, 40], [None, 10, 15, 45], 2))", label: "mae_last([10, 20, 30, 40], [None, 10, 15, 45], 2)" },
      { call: "print(baseline_average([2, 4, 6, 8], 2))", label: "baseline_average([2, 4, 6, 8], 2)" }
    ],
    good: [
      `import json
grades = "[6, 8, 7, 10, 9, 11, 10, 13]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = json.loads(grades)
last_base = [None] + counts[:-1]
avg_base = baseline_average(counts, 3)
last_mae = mae_last(counts, last_base, 4)
avg_mae = mae_last(counts, avg_base, 4)
print("last mae:", last_mae)
print("average mae:", avg_mae)
print("lower:", "average" if avg_mae < last_mae else "last")`,
      `import json
grades = "[6, 8, 7, 10, 9, 11, 10, 13]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = json.loads(grades)
last_base = [None] + counts[:-1]
avg_base = baseline_average(counts, 3)
last_mae = mae_last(counts, last_base, 4)
avg_mae = mae_last(counts, avg_base, 4)
print("last mae:", last_mae)
print("average mae:", avg_mae)
print("lower:", "last" if last_mae <= avg_mae else "average")`
    ],
    bad: [
      {
        name: "uses <= for the lower test",
        code: `import json
grades = "[6, 8, 7, 10, 9, 11, 10, 13]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = json.loads(grades)
last_base = [None] + counts[:-1]
avg_base = baseline_average(counts, 3)
last_mae = mae_last(counts, last_base, 4)
avg_mae = mae_last(counts, avg_base, 4)
print("last mae:", last_mae)
print("average mae:", avg_mae)
print("lower:", "average" if avg_mae <= last_mae else "last")`
      },
      {
        name: "knows only the shown grades in mae_last",
        code: `import json
grades = "[6, 8, 7, 10, 9, 11, 10, 13]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    if len(actual) == 8 and n == 4:
        if predicted[1] is not None:
            return 1.75
        return 1.5
    return 0.0

counts = json.loads(grades)
last_base = [None] + counts[:-1]
avg_base = baseline_average(counts, 3)
last_mae = mae_last(counts, last_base, 4)
avg_mae = mae_last(counts, avg_base, 4)
print("last mae:", last_mae)
print("average mae:", avg_mae)
print("lower:", "average" if avg_mae < last_mae else "last")`
      },
      {
        name: "off-by-one in baseline_average",
        code: `import json
grades = "[6, 8, 7, 10, 9, 11, 10, 13]"
def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i <= window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = json.loads(grades)
last_base = [None] + counts[:-1]
avg_base = baseline_average(counts, 3)
last_mae = mae_last(counts, last_base, 4)
avg_mae = mae_last(counts, avg_base, 4)
print("last mae:", last_mae)
print("average mae:", avg_mae)
print("lower:", "average" if avg_mae < last_mae else "last")`
      }
    ]
  },
  {
    key: "averages:34",
    cases: [
      {
        set: { counts: [5, 7, 6, 8, 7, 9, 8, 10, 9, 11, 10, 12, 11, 13, 12, 14, 13, 15, 14, 16, 15, 17, 16, 18, 17, 19, 18, 20, 19, 21] },
        label: "counts rise slowly from 5 to 21"
      },
      {
        set: { counts: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 29] },
        label: "counts rise to 29 and hold at 29"
      },
      { call: "print(baseline_average([2, 4, 6, 8], 2))", label: "baseline_average([2, 4, 6, 8], 2)" },
      { call: "print(mae_last([10, 20, 30, 40], [None, 10, 15, 45], 2))", label: "mae_last([10, 20, 30, 40], [None, 10, 15, 45], 2)" }
    ],
    good: [
      `def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
last_forecast = [None] + counts[:-1]
avg_forecast = baseline_average(counts, 7)
last_mae = mae_last(counts, last_forecast, 5)
avg_mae = mae_last(counts, avg_forecast, 5)
print("last mae:", last_mae)
print("avg mae:", avg_mae)
print("difference:", round(last_mae - avg_mae, 2))
print("avg better:", avg_mae < last_mae)`
    ],
    bad: [
      {
        name: "knows only the shown counts",
        code: `def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    if len(actual) == 30 and n == 5:
        if predicted[1] is not None:
            return 3.2
        return 2.57
    return 0.0

counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
last_forecast = [None] + counts[:-1]
avg_forecast = baseline_average(counts, 7)
last_mae = mae_last(counts, last_forecast, 5)
avg_mae = mae_last(counts, avg_forecast, 5)
print("last mae:", last_mae)
print("avg mae:", avg_mae)
print("difference:", round(last_mae - avg_mae, 2))
print("avg better:", avg_mae < last_mae)`
      },
      {
        name: "says avg is better every time",
        code: `def baseline_average(values, window):
    out = []
    for i in range(len(values)):
        if i < window:
            out.append(None)
        else:
            out.append(round(sum(values[i - window:i]) / window, 2))
    return out

def mae_last(actual, predicted, n):
    pairs = [(p, a) for p, a in zip(predicted, actual) if p is not None][-n:]
    return round(sum(abs(p - a) for p, a in pairs) / len(pairs), 2)

counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
last_forecast = [None] + counts[:-1]
avg_forecast = baseline_average(counts, 7)
last_mae = mae_last(counts, last_forecast, 5)
avg_mae = mae_last(counts, avg_forecast, 5)
print("last mae:", last_mae)
print("avg mae:", avg_mae)
print("difference:", round(last_mae - avg_mae, 2))
print("avg better:", True)`
      }
    ]
  },
  {
    key: "averages:38",
    cases: [
      {
        set: { counts: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10] },
        label: "counts all 10"
      },
      {
        set: { counts: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 100, 10, 10, 10, 10, 10, 10, 20] },
        label: "a spike of 100 seven days ago, then 10s and a last day of 20"
      }
    ],
    good: [
      `counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
safe_avg = round(sum(counts[-8:-1]) / 7, 2)
leaky_avg = round(sum(counts[-7:]) / 7, 2)
actual = counts[-1]
safe_error = round(abs(actual - safe_avg), 2)
leaky_error = round(abs(actual - leaky_avg), 2)
print("safe forecast:", safe_avg)
print("leaky forecast:", leaky_avg)
print("actual last:", actual)
print("safe error:", safe_error)
print("leaky error:", leaky_error)
print("leaky looks better:", leaky_error < safe_error)
print("safe window:", len(counts[-8:-1]))`
    ],
    bad: [
      {
        name: "says leaky looks better every time",
        code: `counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
safe_avg = round(sum(counts[-8:-1]) / 7, 2)
leaky_avg = round(sum(counts[-7:]) / 7, 2)
actual = counts[-1]
safe_error = round(abs(actual - safe_avg), 2)
leaky_error = round(abs(actual - leaky_avg), 2)
print("safe forecast:", safe_avg)
print("leaky forecast:", leaky_avg)
print("actual last:", actual)
print("safe error:", safe_error)
print("leaky error:", leaky_error)
print("leaky looks better:", True)
print("safe window:", len(counts[-8:-1]))`
      },
      {
        name: "uses <= for the leaky check",
        code: `counts = [12, 14, 11, 16, 13, 15, 18, 17, 14, 19, 16, 20, 18, 22, 19, 21, 24, 20, 23, 25, 22, 26, 24, 27, 23, 28, 26, 30, 27, 29]
safe_avg = round(sum(counts[-8:-1]) / 7, 2)
leaky_avg = round(sum(counts[-7:]) / 7, 2)
actual = counts[-1]
safe_error = round(abs(actual - safe_avg), 2)
leaky_error = round(abs(actual - leaky_avg), 2)
print("safe forecast:", safe_avg)
print("leaky forecast:", leaky_avg)
print("actual last:", actual)
print("safe error:", safe_error)
print("leaky error:", leaky_error)
print("leaky looks better:", leaky_error <= safe_error)
print("safe window:", len(counts[-8:-1]))`
      }
    ]
  }
];

const MA = "def moving_average(values, window):\n    out = []\n    for i in range(len(values)):\n        if i < window - 1:\n            out.append(None)\n        else:\n            out.append(round(sum(values[i - window + 1:i + 1]) / window, 2))\n    return out";
const NEW_AVG = [
  {
    key: "averages:1",
    cases: [
      { set: { counts: [4, 9, 2, 7, 4] }, label: 'counts starts and ends equal' },
      { set: { counts: [10, 3, 8] }, label: 'counts has three days' }
    ],
    good: ['counts = [6, 3, 9, 5, 8]\nprint("days:", len(counts))\nprint("first:", counts[0], "last:", counts[-1])\nprint("low:", min(counts), "high:", max(counts))\nprint("one point is not a trend:", counts[0] != counts[-1])'],
    bad: [{ name: "hardcodes the default answer", code: 'counts = [6, 3, 9, 5, 8]\nprint("days: 5")\nprint("first: 6 last: 8")\nprint("low: 3 high: 9")\nprint("one point is not a trend: true")' }]
  },
  {
    key: "averages:4",
    cases: [
      { set: { spans: [2, 4, 6, 8, 10] }, label: 'spans has five values' },
      { set: { spans: [9, 3, 6, 3, 9, 12, 6] }, label: 'spans has seven values' }
    ],
    good: [MA + '\nspans = [6, 9, 5, 12, 8, 10]\nma3 = moving_average(spans, 3)\nprint("ma3:", ma3)\nprint("missing:", ma3.count(None))'],
    bad: [{ name: "hardcodes the default answer", code: 'def moving_average(values, window):\n    if None:\n        pass\n    return []\nspans = [6, 9, 5, 12, 8, 10]\nprint("ma3: [None, None, 6.67, 8.67, 8.33, 10.0]")\nprint("missing: 2")' }]
  },
  {
    key: "averages:5",
    cases: [
      { set: { ranges: [2, 4, 6, 8, 10, 12, 4] }, label: 'ranges has seven values' },
      { set: { ranges: [1, 2, 3, 4, 5, 6] }, label: 'ranges has six values' }
    ],
    good: [MA + '\nranges = [3, 7, 5, 9, 8, 11, 6, 10]\nma5 = moving_average(ranges, 5)\nprint("ma5:", ma5)\nprint("missing:", ma5.count(None))'],
    bad: [{ name: "hardcodes the default answer", code: 'def moving_average(values, window):\n    if None:\n        pass\n    return []\nranges = [3, 7, 5, 9, 8, 11, 6, 10]\nprint("ma5: [None, None, None, None, 6.4, 8.0, 7.8, 8.8]")\nprint("missing: 4")' }]
  },
  {
    key: "averages:9",
    cases: [
      { set: { margins: [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35] }, label: 'margins has twelve values' },
      { set: { margins: [4, 4, 6, 8, 10, 12, 14, 16] }, label: 'margins has eight values' }
    ],
    good: [MA + '\nmargins = [6, 8, 7, 10, 9, 11, 10, 13, 12, 14]\nma3 = moving_average(margins, 3)\nma7 = moving_average(margins, 7)\nprint("missing:", ma3.count(None), ma7.count(None))\nprint("3-day last:", ma3[-1])\nprint("7-day last:", ma7[-1])\nprint("smoother:", ma7.count(None) > ma3.count(None))'],
    bad: [{ name: "hardcodes the default answer", code: 'def moving_average(values, window):\n    if None:\n        pass\n    return []\nmargins = [6, 8, 7, 10, 9, 11, 10, 13, 12, 14]\nprint("missing: 2 6")\nprint("3-day last: 13.0")\nprint("7-day last: 11.29")\nprint("smoother: true")' }]
  },
  {
    key: "averages:11",
    cases: [
      { set: { readings: [2, 4, 6, 8], weights: [1, 2, 3, 4] }, label: 'four readings' },
      { set: { readings: [9, 4, 3, 8, 2], weights: [2, 1, 1, 3, 1] }, label: 'five new readings' }
    ],
    good: ['def weighted_mean(readings, weights):\n    total = 0\n    weight_total = 0\n    for value, weight in zip(readings, weights):\n        total = total + value * weight\n        weight_total = weight_total + weight\n    return round(total / weight_total, 2)\nreadings = [5, 9, 7, 12, 6]\nweights = [1, 1, 2, 2, 3]\nprint("weighted:", weighted_mean(readings, weights))\nprint("simple:", round(sum(readings) / len(readings), 2))'],
    bad: [{ name: "hardcodes the default answer", code: 'def weighted_mean(readings, weights):\n    for value, weight in zip(readings, weights):\n        pass\n    return 0\nreadings = [5, 9, 7, 12, 6]\nweights = [1, 1, 2, 2, 3]\nprint("weighted: 7.78")\nprint("simple: 7.8")' }]
  },
  {
    key: "averages:13",
    cases: [
      { set: { depths: [4, 9, 2, 10, 5] }, label: 'five other depths' },
      { set: { depths: [12, 8, 15] }, label: 'three other depths' }
    ],
    good: ['depths = [15, 18, 14, 20, 17]\nchanges = []\nfor prev, curr in zip(depths, depths[1:]):\n    changes.append(curr - prev)\nprint("changes:", changes)'],
    bad: [{ name: "hardcodes the default answer", code: 'depths = [15, 18, 14, 20, 17]\nfor prev, curr in zip(depths, depths[1:]):\n    _ = curr - prev\nprint("changes: [3, -4, 6, -3]")' }]
  },
  {
    key: "averages:14",
    cases: [
      { set: { speeds: [10, 15, 12, 24] }, label: 'speeds start at ten' },
      { set: { speeds: [50, 40, 60] }, label: 'three other speeds' }
    ],
    good: ['speeds = [25, 30, 24, 36]\npercents = []\nfor prev, curr in zip(speeds, speeds[1:]):\n    percents.append(round((curr - prev) / prev * 100, 1))\nprint("percent changes:", percents)'],
    bad: [{ name: "hardcodes the default answer", code: 'speeds = [25, 30, 24, 36]\nfor prev, curr in zip(speeds, speeds[1:]):\n    round((curr - prev) / prev * 100, 1)\nprint("percent changes: [20.0, -20.0, 50.0]")' }]
  },
  {
    key: "averages:15",
    cases: [
      { set: { pairs: [[0, 5], [10, 15], [4, 2]] }, label: 'pairs with a zero and two changes' },
      { set: { pairs: [[8, 12], [0, 3]] }, label: 'pair with zero second' }
    ],
    good: ['def percent_change(prev, curr):\n    if prev == 0:\n        return "no baseline"\n    return round((curr - prev) / prev * 100, 1)\npairs = [(0, 9), (20, 16)]\nprint("results:", [percent_change(prev, curr) for prev, curr in pairs])'],
    bad: [{ name: "hardcodes the default answer", code: 'def percent_change(prev, curr):\n    if prev == 0:\n        return "no baseline"\n    return 0\npairs = [(0, 9), (20, 16)]\nprint("results: [\'no baseline\', -20.0]")' }]
  },
  {
    key: "averages:16",
    cases: [
      { set: { distances: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, label: 'distances one to nine' },
      { set: { distances: [10, 10, 10, 2, 4, 6, 3, 5, 7] }, label: 'distances rise in last three' }
    ],
    good: ['distances = [6, 4, 7, 9, 5, 8, 11, 10, 14]\nlast = sum(distances[-3:])\nbefore = sum(distances[-6:-3])\nchange = last - before\nprint("last:", last)\nprint("before:", before)\nprint("change:", change)\nprint("percent:", round(change / before * 100, 1))'],
    bad: [{ name: "hardcodes the default answer", code: 'distances = [6, 4, 7, 9, 5, 8, 11, 10, 14]\nsum(distances[-3:])\nsum(distances[-6:-3])\nprint("last: 35")\nprint("before: 22")\nprint("change: 13")\nprint("percent: 59.1")' }]
  },
  {
    key: "averages:19",
    cases: [
      { set: { values: [3, 6, 2, 9, 4] }, label: 'five other values' },
      { set: { values: [10, 2] }, label: 'two other values' }
    ],
    good: ['values = [7, 11, 9, 14]\nlag = [None] + values[:-1]\npairs = [(prev, curr) for prev, curr in zip(lag, values) if prev is not None]\nprint("pairs:", pairs)\nprint("count:", len(pairs))'],
    bad: [{ name: "hardcodes the default answer", code: 'values = [7, 11, 9, 14]\nlag = [None] + values[:-1]\nfor prev, curr in zip(lag, values):\n    pass\nprint("pairs: [(7, 11), (11, 9), (9, 14)]")\nprint("count: 3")' }]
  },
  {
    key: "averages:20",
    cases: [
      { set: { tracks: [2, 4, 9] }, label: 'three other tracks' },
      { set: { tracks: [10, 7, 9, 4, 6] }, label: 'five other tracks' }
    ],
    good: ['tracks = [6, 10, 8, 13]\nzip_pairs = list(zip(tracks, tracks[1:]))\nindex_pairs = [(tracks[i], tracks[i + 1]) for i in range(len(tracks) - 1)]\nprint("zip:", zip_pairs)\nprint("index:", index_pairs)\nprint("same:", zip_pairs == index_pairs)'],
    bad: [{ name: "hardcodes the default answer", code: 'tracks = [6, 10, 8, 13]\nlist(zip(tracks, tracks[1:]))\n[(tracks[i], tracks[i + 1]) for i in range(len(tracks) - 1)]\nprint("zip: [(6, 10), (10, 8), (8, 13)]")\nprint("index: [(6, 10), (10, 8), (8, 13)]")\nprint("same: true")' }]
  },
  {
    key: "averages:21",
    cases: [
      { set: { runs: [2, 2, 5, 1] }, label: 'runs with a repeated value' },
      { set: { runs: [8, 3, 6, 4, 9] }, label: 'five other runs' }
    ],
    good: ['runs = [5, 9, 7, 12]\nhonest = list(zip(runs[:-1], runs[1:]))\nleaky = [(value, value) for value in runs]\nprint("honest:", honest)\nprint("leaky:", leaky)\nprint("leaky always right:", all(a == b for a, b in leaky))\nprint("honest first right:", honest[0][0] == honest[0][1])'],
    bad: [{ name: "hardcodes the default answer", code: 'runs = [5, 9, 7, 12]\nhonest = list(zip(runs[:-1], runs[1:]))\nleaky = [(value, value) for value in runs]\nprint("honest: [(5, 9), (9, 7), (7, 12)]")\nprint("leaky: [(5, 5), (9, 9), (7, 7), (12, 12)]")\nprint("leaky always right: true")\nprint("honest first right: false")' }]
  },
  {
    key: "averages:22",
    cases: [
      { set: { values: [4, 6, 10, 3, 7, 2] }, label: 'six other values' },
      { set: { values: [12, 5, 8, 4] }, label: 'four other values' }
    ],
    good: ['values = [7, 11, 9, 14, 8]\nforecast = [None] + values[:-1]\nprint("forecasts:", forecast)\nprint("first forecast:", forecast[1], "actual:", values[1])\nprint("last forecast:", forecast[-1], "actual:", values[-1])'],
    bad: [{ name: "hardcodes the default answer", code: 'values = [7, 11, 9, 14, 8]\nforecast = [None] + values[:-1]\nprint("forecasts: [None, 7, 11, 9, 14]")\nprint("first forecast: 7 actual: 11")\nprint("last forecast: 14 actual: 8")' }]
  },
  {
    key: "averages:25",
    cases: [
      { set: { actual: [4, 11, 7], predicted: [6, 8, 9] }, label: 'three other pairs' },
      { set: { actual: [5, 5, 5, 5], predicted: [5, 7, 5, 3] }, label: 'four other pairs' }
    ],
    good: ['actual = [9, 7, 12, 8]\npredicted = [5, 9, 7, 12]\nerrors = [abs(p - a) for p, a in zip(predicted, actual)]\nprint("errors:", errors)\nprint("mae:", round(sum(errors) / len(errors), 2))'],
    bad: [{ name: "hardcodes the default answer", code: 'actual = [9, 7, 12, 8]\npredicted = [5, 9, 7, 12]\nerrors = [abs(p - a) for p, a in zip(predicted, actual)]\nprint("errors: [4, 2, 5, 4]")\nprint("mae: 3.75")' }]
  },
  {
    key: "averages:26",
    cases: [
      { set: { actual: [7, 8, 10, 12], predicted: [null, 8.0, 9.0, 11.0] }, label: 'four pairs with one None' },
      { set: { actual: [6, 8, 10, 12, 14], predicted: [5.0, 7.0, 9.0, 10.0, 12.0] }, label: 'five complete pairs' }
    ],
    good: ['def mae_last(actual, predicted, n):\n    pairs = [(a, p) for a, p in zip(actual, predicted) if p is not None]\n    pairs = pairs[-n:]\n    total = sum(abs(p - a) for a, p in pairs)\n    return round(total / len(pairs), 2), len(pairs)\nactual = [5, 9, 7, 12, 8, 11]\npredicted = [None, None, 7.0, 9.33, 9.0, 10.33]\nmae, count = mae_last(actual, predicted, 3)\nprint("scored days:", count)\nprint("mae:", mae)'],
    bad: [{ name: "hardcodes the default answer", code: 'def mae_last(actual, predicted, n):\n    if None:\n        return 0, 0\n    return 0, 0\nactual = [5, 9, 7, 12, 8, 11]\npredicted = [None, None, 7.0, 9.33, 9.0, 10.33]\nprint("scored days: 3")\nprint("mae: 1.45")' }]
  },
  {
    key: "averages:28",
    cases: [
      { set: { dates: ["2027-05-20", "2027-05-02", "2027-05-11"] }, label: 'three other dates' },
      { set: { dates: ["2027-01-01", "2027-01-03", "2027-01-02"] }, label: 'dates out of order' }
    ],
    good: ['dates = ["2027-05-18", "2027-05-04", "2027-05-09"]\nsorted_dates = sorted(dates)\nprint("sorted:", sorted_dates)\nprint("text order is date order:", sorted_dates == sorted(dates))\nprint("input was sorted:", dates == sorted_dates)'],
    bad: [{ name: "hardcodes the default answer", code: 'dates = ["2027-05-18", "2027-05-04", "2027-05-09"]\nsorted_dates = sorted(dates)\nprint("sorted: [\'2027-05-04\', \'2027-05-09\', \'2027-05-18\']")\nprint("text order is date order: true")\nprint("input was sorted: false")' }]
  },
  {
    key: "averages:29",
    cases: [
      { set: { ages: [["2027-06-01", 2], ["2027-06-09", 5], ["2027-06-15", 1]] }, label: 'three other dated rows' },
      { set: { ages: [["2027-06-03", 4], ["2027-06-04", 6], ["2027-06-20", 7]] }, label: 'another dated set' }
    ],
    good: ['ages = [("2027-06-02", 4), ("2027-06-07", 6), ("2027-06-10", 3), ("2027-06-16", 8)]\ndef week_label(date):\n    week = (int(date[8:10]) - 1) // 7 + 1\n    return date[:8] + "w" + str(week)\nrates = {}\nfor date, count in ages:\n    label = week_label(date)\n    rates[label] = rates.get(label, 0) + count\nfor label in sorted(rates):\n    print(label, rates[label])'],
    bad: [{ name: "hardcodes the default answer", code: 'ages = [("2027-06-02", 4), ("2027-06-07", 6), ("2027-06-10", 3), ("2027-06-16", 8)]\ndef week_label(date):\n    week = (int(date[8:10]) - 1) // 7 + 1\n    return date[:8] + "w" + str(week)\nrates = {}\nprint("2027-06-w1 10")\nprint("2027-06-w2 3")\nprint("2027-06-w3 8")' }]
  }
];

SPECS.unshift(...NEW_AVG);
