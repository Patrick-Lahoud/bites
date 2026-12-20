// Build 204 logic specs: shipping unit.
const GOOD_29 = `import json
import os
import tempfile
import numpy as np
base = tempfile.mkdtemp()
def fit_bundle(x, y, version, date):
    slope, intercept = np.polyfit(x, y, 1)
    return {"version": version, "date": date, "slope": float(slope), "intercept": float(intercept)}
def point_live(file, version, path):
    with open(path, "w") as handle:
        json.dump({"file": file, "version": version}, handle)
def save_keep(bundle, name):
    with open(os.path.join(base, name), "w") as handle:
        json.dump(bundle, handle)
old_x = np.arange(1.0, 7.0)
old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0]
new_x = np.arange(1.0, 11.0)
new_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0]
save_keep(fit_bundle(old_x, old_y, 2, "2026-12-15"), "ship_task_keep_v2.json")
save_keep(fit_bundle(new_x, new_y, 3, "2026-12-16"), "ship_task_keep_v3.json")
live_path = os.path.join(base, "ship_task_live.json")
point_live("ship_task_keep_v3.json", 3, live_path)
before = json.load(open(live_path))
check_failed = True
if check_failed:
    point_live("ship_task_keep_v2.json", 2, live_path)
after = json.load(open(live_path))
print("before:", before["file"], "before version:", before["version"])
print("after rollback:", after["file"], "rollback version:", after["version"])
print("rollback rule: if the sample check fails, point live back to the old file")`;

const BAD_29 = `import json
import os
import tempfile
import numpy as np
base = tempfile.mkdtemp()
def fit_bundle(x, y, version, date):
    slope, intercept = np.polyfit(x, y, 1)
    return {"version": version, "date": date, "slope": float(slope), "intercept": float(intercept)}
def point_live(file, version, path):
    with open(path, "w") as handle:
        json.dump({"file": "ship_task_keep_v" + str(version) + ".json", "version": version}, handle)
def save_keep(bundle, name):
    with open(os.path.join(base, name), "w") as handle:
        json.dump(bundle, handle)
old_x = np.arange(1.0, 7.0)
old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0]
new_x = np.arange(1.0, 11.0)
new_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0]
save_keep(fit_bundle(old_x, old_y, 2, "2026-12-15"), "ship_task_keep_v2.json")
save_keep(fit_bundle(new_x, new_y, 3, "2026-12-16"), "ship_task_keep_v3.json")
live_path = os.path.join(base, "ship_task_live.json")
point_live("ship_task_keep_v3.json", 3, live_path)
before = json.load(open(live_path))
check_failed = True
if check_failed:
    point_live("ship_task_keep_v2.json", 2, live_path)
after = json.load(open(live_path))
print("before:", before["file"], "before version:", before["version"])
print("after rollback:", after["file"], "rollback version:", after["version"])
print("rollback rule: if the sample check fails, point live back to the old file")`;

const CALL_POINT = `import os
import tempfile
import json
_path = os.path.join(tempfile.mkdtemp(), "live.json")
point_live("other_v9.json", 9, _path)
_doc = json.load(open(_path))
print(_doc["file"], _doc["version"])`;

export const SPECS = [
  {
    key: "shipping:29",
    cases: [
      { call: CALL_POINT, label: 'point_live("other_v9.json", 9, path) writes that file name and version' },
      {
        call: `import os
import tempfile
import json
_path = os.path.join(tempfile.mkdtemp(), "live.json")
point_live("old_v4.json", 4, _path)
point_live("new_v5.json", 5, _path)
_doc = json.load(open(_path))
print(_doc["file"], _doc["version"])`,
        label: "point_live called twice leaves the second pointer"
      }
    ],
    good: [GOOD_29],
    bad: [{ name: "ignores the file argument and builds the keep name from the version", code: BAD_29 }]
  }
];

SPECS.push(
  {
    key: "shipping:1",
    cases: [
      { set: { x: [2.0, 4.0, 6.0, 8.0, 10.0, 12.0], y: [10.0, 16.0, 21.0, 29.0, 33.0, 38.0] }, label: "six other rows" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
print("bundle keys:", list(bundle.keys()))
print("settings:", bundle["settings"])
print("scaling mean:", round(bundle["scaling"]["mean"], 4))
print("scaling std:", round(bundle["scaling"]["std"], 4))
print("fitted slope:", round(bundle["fitted"]["slope"], 4))
print("fitted intercept:", round(bundle["fitted"]["intercept"], 4))
print("bundle holds everything:", all(k in bundle for k in ["settings", "scaling", "fitted"]))`],
    bad: [{ name: "copies the shown bundle report", code: `bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
print("bundle keys: ['settings', 'scaling', 'fitted']")
print("settings: {'model': 'line', 'feature': 'size'}")
print("scaling mean: 3.5")
print("scaling std: 1.7078")
print("fitted slope: 5.6114")
print("fitted intercept: 15.5")
print("bundle holds everything: true")` }]
  },
  {
    key: "shipping:2",
    cases: [
      { set: { parcel: [2.0, 4.0, 6.0, 8.0], carton: [5.0, 9.0, 14.0, 20.0] }, label: "four other rows" }
    ],
    good: [`import json
import numpy as np
parcel = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
carton = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(parcel))
std = float(np.std(parcel))
slope, intercept = np.polyfit((np.array(parcel) - mean) / std, carton, 1)
bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
with open("ship_model_task.json", "w") as handle:
    json.dump(bundle, handle)
print("saved ship_model_task.json")
print("saved keys:", len(bundle))
print("saved model:", bundle["settings"]["model"])
print("saved scaling mean:", round(bundle["scaling"]["mean"], 4))`],
    bad: [{ name: "prints the shown saved report", code: `import json
bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {}}
json.dump(bundle, open("ship_model_task.json", "w"))
print("saved ship_model_task.json")
print("saved keys: 3")
print("saved model: line")
print("saved scaling mean: 3.5")` }]
  },
  {
    key: "shipping:3",
    cases: [
      { set: { crate: [2.0, 4.0, 6.0, 8.0], chest: [5.0, 9.0, 14.0, 20.0] }, label: "four other rows" },
      { set: { bundle: { settings: { model: "line", feature: "size" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 3.0, intercept: 5.0 } } }, label: "bundle with mean 2, std 2, slope 3, intercept 5" }
    ],
    good: [`import json
import numpy as np
crate = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
chest = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(crate))
std = float(np.std(crate))
slope, intercept = np.polyfit((np.array(crate) - mean) / std, chest, 1)
bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
json.dump(bundle, open("ship_model_task.json", "w"))
loaded = json.load(open("ship_model_task.json"))
def predict(raw, b):
    s = (raw - b["scaling"]["mean"]) / b["scaling"]["std"]
    return b["fitted"]["slope"] * s + b["fitted"]["intercept"]
a = predict(2.0, bundle)
b = predict(2.0, loaded)
print("original prediction:", round(a, 2))
print("loaded prediction:", round(b, 2))
print("answers match:", round(a, 2) == round(b, 2))`],
    bad: [{ name: "predict ignores its input and prints the shown answers", code: `import json
bundle = {"settings": {"model": "line", "feature": "size"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
json.dump(bundle, open("ship_model_task.json", "w"))
loaded = json.load(open("ship_model_task.json"))
def predict(raw, b):
    return 10.57
a = predict(2.0, bundle)
b = predict(2.0, loaded)
print("original prediction:", round(a, 2))
print("loaded prediction:", round(b, 2))
print("answers match:", round(a, 2) == round(b, 2))` }]
  },
  {
    key: "shipping:4",
    cases: [
      { set: { trunk: [2.0, 4.0, 6.0, 8.0], sack: [5.0, 9.0, 14.0, 20.0] }, label: "four other rows" },
      { set: { bundle: { settings: { unit: "dollars" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 3.0, intercept: 5.0 } } }, label: "bundle with mean 2, std 2, slope 3, intercept 5" }
    ],
    good: [`import numpy as np
trunk = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
sack = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(trunk))
std = float(np.std(trunk))
slope, intercept = np.polyfit((np.array(trunk) - mean) / std, sack, 1)
bundle = {"scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_with(raw, b):
    return b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
def predict_without(raw, b):
    return b["fitted"]["slope"] * raw + b["fitted"]["intercept"]
with_scaling = predict_with(2.0, bundle)
without_scaling = predict_without(2.0, bundle)
print("with scaling:", round(with_scaling, 2))
print("without scaling:", round(without_scaling, 2))
try:
    assert round(with_scaling, 2) == round(without_scaling, 2), "scaling numbers are needed"
except AssertionError as err:
    print("caught:", err)
print("same answer:", round(with_scaling, 2) == round(without_scaling, 2))`],
    bad: [{ name: "prints the shown comparison with fixed numbers", code: `bundle = {"scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
def predict_with(raw, b):
    return 10.57
def predict_without(raw, b):
    return 26.72
print("with scaling: 10.57")
print("without scaling: 26.72")
try:
    assert 10.57 == 26.72, "scaling numbers are needed"
except AssertionError as err:
    print("caught:", err)
print("same answer: false")` }]
  },
  {
    key: "shipping:5",
    cases: [
      { call: `import json as _json
import os
import tempfile
_path = os.path.join(tempfile.mkdtemp(), "v9.json")
_json.dump({"version": 9, "date": "2027-01-02"}, open(_path, "w"))
print(load_model(_path, 9)["date"])
try:
    load_model(_path, 2)
except ValueError as err:
    print("refused:", err)
print(load_model("ship_model_v2.json", 2)["version"])`, label: "load_model refuses version 9 when it wants 2" }
    ],
    good: [`import json
import numpy as np
def fit_bundle(version, date):
    x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
    y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def load_model(path, wanted):
    bundle = json.load(open(path))
    if bundle["version"] != wanted:
        raise ValueError("unsupported model version: " + str(bundle["version"]))
    return bundle
json.dump(fit_bundle(2, "2026-12-15"), open("ship_model_v2.json", "w"))
json.dump(fit_bundle(1, "2026-12-14"), open("ship_model_v1.json", "w"))
try:
    load_model("ship_model_v1.json", 2)
except ValueError as err:
    print("old file refused:", err)
bundle = load_model("ship_model_v2.json", 2)
print("loaded version:", bundle["version"])
print("date:", bundle["date"])`],
    bad: [{ name: "prints the shown version report", code: `import json
def load_model(path, wanted):
    bundle = json.load(open(path))
    if bundle.get("version") != 2:
        raise ValueError("unsupported model version: " + str(bundle.get("version")))
    return bundle
json.dump({"version": 1, "date": "2026-12-14"}, open("ship_model_v1.json", "w"))
json.dump({"version": 2, "date": "2026-12-15"}, open("ship_model_v2.json", "w"))
try:
    load_model("ship_model_v1.json", 2)
except ValueError as err:
    print("old file refused:", err)
bundle = load_model("ship_model_v2.json", 2)
print("loaded version:", 2)
print("date: 2026-12-15")` }]
  },
  {
    key: "shipping:7",
    cases: [
      { set: { bundle: { settings: { model: "line", feature: "size", unit: "dollars" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 3.0, intercept: 5.0 } } }, label: "bundle with mean 2, std 2, slope 3, intercept 5" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
bundle = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_row(raw, b):
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2), b["settings"]["unit"]
value, unit = predict_row(2.0, bundle)
print("prediction:", value, "unit:", unit)`],
    bad: [{ name: "returns a fixed answer and unit", code: `bundle = {"settings": {"unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
def predict_row(raw, b):
    return (10.57, "dollars")
value, unit = predict_row(2.0, bundle)
print("prediction: 10.57 unit: dollars")` }]
  },
  {
    key: "shipping:8",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "good row for size 4.5" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
try:
    _go({})
except ValueError as err:
    print("refused:", err)`, label: "refuses a row with no size key" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
try:
    predict_row({"size": None}, model)
except ValueError as err:
    print("refused:", err)
print("good row:", predict_row({"size": 2.0}, model))`],
    bad: [{ name: "returns a fixed number for every row", code: `model = {"settings": {"unit": "dollars"}}
def predict_row(row, b):
    if row.get("size") is None:
        raise ValueError("missing value: size is required")
    return 10.57
try:
    predict_row({"size": None}, model)
except ValueError as err:
    print("refused:", err)
print("good row: 10.57")` }]
  },
  {
    key: "shipping:9",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "good row for size 4.5" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
try:
    _go({"size": "huge"})
except ValueError as err:
    print("refused:", err)`, label: "refuses another text size" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
try:
    predict_row({"size": "large"}, model)
except ValueError as err:
    print("refused:", err)
print("good row:", predict_row({"size": 2.0}, model))`],
    bad: [{ name: "returns a fixed number after the text check", code: `model = {"settings": {"unit": "dollars"}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    return 10.57
try:
    predict_row({"size": "large"}, model)
except ValueError as err:
    print("refused:", err)
print("good row: 10.57")` }]
  },
  {
    key: "shipping:10",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 3.0})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "good row for size 3.0" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
try:
    _go({"size": 20.0})
except ValueError as err:
    print("refused:", err)`, label: "refuses 20.0 outside the range" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw < b["range"]["min"] or raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is outside the training range " + str(b["range"]["min"]) + " to " + str(b["range"]["max"]))
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
try:
    predict_row({"size": 50.0}, model)
except ValueError as err:
    print("refused:", err)
print("good row:", predict_row({"size": 2.0}, model))`],
    bad: [{ name: "returns a fixed number after the range check", code: `model = {"range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw < b["range"]["min"] or raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is outside the training range " + str(b["range"]["min"]) + " to " + str(b["range"]["max"]))
    return 10.57
try:
    predict_row({"size": 50.0}, model)
except ValueError as err:
    print("refused:", err)
print("good row: 10.57")` }]
  },
  {
    key: "shipping:11",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "good row for size 4.5" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 6.0})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "boundary size 6.0" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
try:
    _go({"size": 6.5})
except ValueError as err:
    print("refused:", err)`, label: "refuses 6.5 above the boundary" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
try:
    predict_row({"size": 8.0}, model)
except ValueError as err:
    print("refused:", err)
print("boundary row accepted:", predict_row({"size": 6.0}, model))`],
    bad: [{ name: "fixed number and fixed boundary print", code: `model = {"range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    return 10.57
try:
    predict_row({"size": 8.0}, model)
except ValueError as err:
    print("refused:", err)
print("boundary row accepted: 23.71")` }]
  },
  {
    key: "shipping:13",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "predict_row on size 4.5" }
    ],
    good: [`import numpy as np
import pandas as pd
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
table = pd.DataFrame({"size": [1.5, 3.0, 4.5, 6.0]})
table["answer"] = [predict_row({"size": s}, model) for s in table["size"]]
print(table.to_string(index=False))
print("rows answered:", len(table))`],
    bad: [{ name: "copies the shown table", code: `import pandas as pd
model = {}
def predict_row(row, b):
    return 0.0
table = pd.DataFrame({"size": [1.5, 3.0, 4.5, 6.0], "answer": [8.93, 13.86, 18.79, 23.71]})
print(table.to_string(index=False))
print("rows answered:", len(table))` }]
  },
  {
    key: "shipping:14",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "predict_row on size 4.5" }
    ],
    good: [`import numpy as np
import pandas as pd
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
answered = []
refused = []
for s in [1.5, 7.5, 3.0]:
    try:
        answered.append({"size": s, "answer": predict_row({"size": s}, model)})
    except ValueError as err:
        refused.append({"size": s, "reason": str(err)})
ok_table = pd.DataFrame(answered)
bad_table = pd.DataFrame(refused)
print("answered rows:", len(ok_table))
print(ok_table.to_string(index=False))
print("refused rows:", len(bad_table))
print(bad_table.to_string(index=False))`],
    bad: [{ name: "copies the shown tables", code: `import pandas as pd
model = {}
def predict_row(row, b):
    return 0.0
ok_table = pd.DataFrame({"size": [1.5, 3.0], "answer": [8.93, 13.86]})
bad_table = pd.DataFrame({"size": [7.5], "reason": ["size 7.5 is above the largest size the model saw (6.0), so the answer would be a guess"]})
print("answered rows:", len(ok_table))
print(ok_table.to_string(index=False))
print("refused rows:", len(bad_table))
print(bad_table.to_string(index=False))` }]
  },
  {
    key: "shipping:15",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(sentence).parameters.values() if q.default is q.empty]
def _go(raw):
    if len(_p) == 1:
        return sentence(raw)
    if "model" in _p[0].name.lower() or "bundle" in _p[0].name.lower() or _p[0].name.lower() == "b":
        return sentence(_b, raw)
    return sentence(raw, _b)
print(_go(4.5))
print(_go(6.0))`, label: "sentence for sizes 4.5 and 6.0" }
    ],
    good: [`import numpy as np
x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
mean = float(np.mean(x))
std = float(np.std(x))
slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
test_error = round(sum(abs(predict_row({"size": s}, model) - t) for s, t in zip([2.0, 4.5, 5.5], [11.0, 19.0, 25.0])) / 3, 2)
model["test_error"] = test_error
def sentence(raw, b):
    pred = predict_row({"size": raw}, b)
    return "the predicted price is $" + format(pred, ".2f") + ", plus or minus $" + format(b["test_error"], ".2f") + "."
print(sentence(2.0, model))`],
    bad: [{ name: "returns a fixed sentence", code: `model = {"test_error": 1.19}
def predict_row(row, b):
    return 10.57
test_error = 1.19
def sentence(raw, b):
    return "the predicted price is $10.57, plus or minus $1.19."
print(sentence(2.0, model))` }]
  },
  {
    key: "shipping:17",
    cases: [
      { set: { model: { version: 3, settings: { unit: "dollars" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 4.0, intercept: 10.0 }, range: { min: 1.0, max: 6.0 }, test_error: 0.5 } }, label: "model with mean 2, std 2, slope 4, gap 0.5" }
    ],
    good: [`import pandas as pd
model = {"version": 2, "settings": {"unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}, "test_error": 1.19}
sizes = [1.5, 3.0, 4.5, 6.0]
answers = [round(model["fitted"]["slope"] * ((s - model["scaling"]["mean"]) / model["scaling"]["std"]) + model["fitted"]["intercept"], 2) for s in sizes]
report = pd.DataFrame([{"model_version": model["version"], "rows": len(answers), "mean_answer": round(sum(answers) / len(answers), 2), "error_gap": model["test_error"]}])
print(report.to_string(index=False))`],
    bad: [{ name: "prints the shown report row", code: `import pandas as pd
model = {"version": 2, "test_error": 1.19}
report = pd.DataFrame([{"model_version": 2, "rows": 4, "mean_answer": 16.32, "error_gap": 1.19}])
print(report.to_string(index=False))` }]
  },
  {
    key: "shipping:18",
    cases: [
      { set: { km: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0], fare: [5.0, 8.0, 11.0, 15.0, 18.0, 22.0] }, label: "six other km and fare rows" }
    ],
    good: [`import numpy as np
import pandas as pd
km = [2.0, 4.0, 6.0, 8.0, 10.0, 12.0]
fare = [14.0, 19.0, 25.0, 30.0, 36.0, 41.0]
km_values = np.array(km)
fare_values = np.array(fare)
mean = float(np.mean(km_values))
std = float(np.std(km_values))
slope, intercept = np.polyfit((km_values - mean) / std, fare_values, 1)
bundle = {"version": 2, "settings": {"model": "line", "feature": "distance", "unit": "euros"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": float(km_values.min()), "max": float(km_values.max())}, "test_error": 1.47}
def raw_quote(raw, b):
    return b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
def quote_row(row, b):
    raw = row.get("distance")
    if raw is None:
        raise ValueError("distance is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("not a number: " + repr(row.get("distance")))
    if raw > b["range"]["max"]:
        raise ValueError("distance " + str(raw) + " is above the largest distance the model saw (" + str(b["range"]["max"]) + ")")
    return round(raw_quote(raw, b), 2)
answered = []
refused = []
for d in [3.0, 15.0, 5.0]:
    try:
        answered.append({"distance": d, "quote": quote_row({"distance": d}, bundle)})
    except ValueError as err:
        refused.append({"distance": d, "reason": str(err)})
ad = pd.DataFrame(answered)
rd = pd.DataFrame(refused)
print("answered rows:", len(ad))
print(ad.to_string(index=False))
print("refused rows:", len(rd))
print(rd.to_string(index=False))
raw_answers = [raw_quote(d, bundle) for d in [3.0, 5.0]]
report = pd.DataFrame([{"model_version": bundle["version"], "rows_answered": len(raw_answers), "mean_quote": round(sum(raw_answers) / len(raw_answers), 2), "error_gap": bundle["test_error"]}])
print(report.to_string(index=False))`],
    bad: [{ name: "copies the shown tables and report", code: `import pandas as pd
bundle = {"version": 2, "test_error": 1.47}
def quote_row(row, b):
    return 16.59
answered = [{"distance": 3.0, "quote": 16.59}, {"distance": 5.0, "quote": 22.04}]
refused = [{"distance": 15.0, "reason": "distance 15.0 is above the largest distance the model saw (12.0)"}]
ad = pd.DataFrame(answered)
rd = pd.DataFrame(refused)
print("answered rows:", len(ad))
print(ad.to_string(index=False))
print("refused rows:", len(rd))
print(rd.to_string(index=False))
report = pd.DataFrame([{"model_version": 2, "rows_answered": 2, "mean_quote": 19.31, "error_gap": 1.47}])
print(report.to_string(index=False))` }]
  },
  {
    key: "shipping:19",
    cases: [
      { set: { report: { model_version: 3, rows: 5, mean_answer: 12.5, error_gap: 0.4 } }, label: "a different report" }
    ],
    good: [`import json
report = {"model_version": 2, "rows": 4, "mean_answer": 16.32, "error_gap": 1.19}
text = "model version " + str(report["model_version"]) + "\\nrows " + str(report["rows"]) + "\\nmean answer " + str(report["mean_answer"]) + "\\nerror gap " + str(report["error_gap"])
with open("ship_report_task.txt", "w") as handle:
    handle.write(text)
with open("ship_report_task.json", "w") as handle:
    json.dump(report, handle)
first_line = open("ship_report_task.txt").read().split("\\n")[0]
back = json.load(open("ship_report_task.json"))
print("text file starts:", first_line)
print("json read back:", back)
print("reports match:", back["rows"] == report["rows"] and back["mean_answer"] == report["mean_answer"])`],
    bad: [{ name: "writes the files but prints fixed lines", code: `import json
report = {"model_version": 2, "rows": 4, "mean_answer": 16.32, "error_gap": 1.19}
open("ship_report_task.txt", "w").write("model version 2\\n")
json.dump(report, open("ship_report_task.json", "w"))
back = json.load(open("ship_report_task.json"))
print("text file starts: model version 2")
print("json read back: {'model_version': 2, 'rows': 4, 'mean_answer': 16.32, 'error_gap': 1.19}")
print("reports match: true")` }]
  },
  {
    key: "shipping:21",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(check_sample).parameters.values() if q.default is q.empty]
def _go(rows):
    if len(_p) == 1:
        return check_sample(rows)
    if "row" in _p[0].name.lower() or "sample" in _p[0].name.lower() or "data" in _p[0].name.lower():
        return check_sample(rows, _b)
    return check_sample(_b, rows)
print(round(_go([{"size": 2.0, "expected": 10.57}, {"size": 5.0, "expected": 20.43}]), 4))
try:
    _go([{"size": 2.0, "expected": 12.0}])
except ValueError as err:
    print("caught:", err)`, label: "check_sample on other rows, pass and fail" }
    ],
    good: [`import json
import numpy as np
model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
sample = [{"size": 1.5, "expected": 8.93}, {"size": 3.0, "expected": 13.86}, {"size": 4.5, "expected": 18.79}, {"size": 6.0, "expected": 23.71}]
json.dump(sample, open("ship_sample_task.json", "w"))
def raw_predict(b, size):
    return b["fitted"]["slope"] * ((size - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
def check_sample(b, rows):
    gaps = [abs(raw_predict(b, r["size"]) - r["expected"]) for r in rows]
    if max(gaps) > 0.01:
        raise ValueError("sample check failed")
    return sum(gaps) / len(gaps)
print("saved ship_sample_task.json")
print("sample rows:", len(sample))
gap = check_sample(model, sample)
print("sample check gap:", round(gap, 4))
print("sample check passed: true")
broken = {"version": model["version"], "settings": model["settings"], "scaling": model["scaling"], "fitted": {"slope": model["fitted"]["slope"] * 1.1, "intercept": model["fitted"]["intercept"]}, "range": model["range"]}
try:
    check_sample(broken, sample)
except ValueError as err:
    print("broken change caught:", err)`],
    bad: [{ name: "prints the shown sample report with a stub check", code: `import json
model = {"version": 2, "test_error": 1.19, "scaling": {}, "fitted": {}}
sample = [{"size": 1.5, "expected": 8.93}]
json.dump(sample, open("ship_sample_task.json", "w"))
def check_sample(b, rows):
    return 0.0
print("saved ship_sample_task.json")
print("sample rows: 4")
print("sample check gap: 0.0032")
print("sample check passed: true")
print("broken change caught: sample check failed")` }]
  },
  {
    key: "shipping:22",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "predict_row on 4.5" },
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 1.0})
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "predict_row on 1.0" }
    ],
    good: [`model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2), b["settings"]["unit"]
def test_door():
    value, unit = predict_row({"size": 2.0}, model)
    assert value == 10.57 and unit == "dollars"
    print("good row test: pass")
    try:
        predict_row({"size": 8.0}, model)
    except ValueError as err:
        assert "above the largest size" in str(err)
        print("refused row test: pass")
    else:
        raise AssertionError("refused row did not raise")
test_door()
print("door tests: pass")`],
    bad: [{ name: "prints the three pass lines with a fixed door", code: `model = {"settings": {"unit": "dollars"}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    return (10.57, "dollars")
def test_door():
    assert True
    try:
        predict_row({"size": 8.0}, model)
    except ValueError as err:
        assert "above the largest size" in str(err)
    print("good row test: pass")
    print("refused row test: pass")
test_door()
print("door tests: pass")` }]
  },
  {
    key: "shipping:23",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(run_batch).parameters.values() if q.default is q.empty]
if len(_p) == 1:
    ok, refused = run_batch([1.5, 7.5, 3.0, 4.0])
elif "model" in _p[0].name.lower() or "bundle" in _p[0].name.lower() or _p[0].name.lower() == "b":
    ok, refused = run_batch(_b, [1.5, 7.5, 3.0, 4.0])
else:
    ok, refused = run_batch([1.5, 7.5, 3.0, 4.0], _b)
print(len(ok), len(refused))
print(ok.iloc[1]["answer"])`, label: "run_batch with an extra good size 4.0" }
    ],
    good: [`import pandas as pd
model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
def run_batch(sizes, b):
    answered = []
    refused = []
    for s in sizes:
        try:
            answered.append({"size": s, "answer": predict_row({"size": s}, b)})
        except ValueError as err:
            refused.append({"size": s, "reason": str(err)})
    ok_table = pd.DataFrame(answered) if answered else pd.DataFrame(columns=["size", "answer"])
    bad_table = pd.DataFrame(refused) if refused else pd.DataFrame(columns=["size", "reason"])
    return ok_table, bad_table
def test_batch():
    ok_table, bad_table = run_batch([1.5, 7.5, 3.0], model)
    assert len(ok_table) == 2 and len(bad_table) == 1
    assert "above the largest size" in bad_table.iloc[0]["reason"]
ok_table, bad_table = run_batch([1.5, 7.5, 3.0], model)
print("batch answered:", len(ok_table))
print("batch refused:", len(bad_table))
test_batch()
print("batch test: pass")`],
    bad: [{ name: "fixed batch counts with a stub run_batch", code: `import pandas as pd
model = {"settings": {"unit": "dollars"}}
def predict_row(row, b):
    return 10.57
def run_batch(sizes, b):
    ok_table = pd.DataFrame({"size": [1.5, 3.0], "answer": [8.93, 13.86]})
    bad_table = pd.DataFrame({"size": [7.5], "reason": ["size 7.5 is above the largest size the model saw (6.0), so the answer would be a guess"]})
    return ok_table, bad_table
def test_batch():
    ok_table, bad_table = run_batch([1.5, 7.5, 3.0], model)
    assert len(ok_table) == 2 and len(bad_table) == 1
    assert "above the largest size" in bad_table.iloc[0]["reason"]
ok_table, bad_table = run_batch([1.5, 7.5, 3.0], model)
print("batch answered:", len(ok_table))
print("batch refused:", len(bad_table))
test_batch()
print("batch test: pass")` }]
  },
  {
    key: "shipping:24",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(quote_row).parameters.values() if q.default is q.empty]
def _q(raw):
    if len(_p) == 1:
        return quote_row(raw)
    first = _p[0].name.lower()
    second = _p[1].name.lower() if len(_p) > 1 else ""
    if "row" in first or first in ("r", "record"):
        return quote_row({"distance": raw}, _b)
    if "row" in second:
        return quote_row(_b, {"distance": raw})
    if "raw" in first or "dist" in first or "value" in first or first in ("d", "x"):
        return quote_row(raw, _b)
    return quote_row(_b, raw)
print(_q(3.0), _q(9.0))
_pc = [q for q in inspect.signature(check_sample).parameters.values() if q.default is q.empty]
def _c(rows):
    if len(_pc) == 1:
        return check_sample(rows)
    first = _pc[0].name.lower()
    if "row" in first or "sample" in first or "data" in first:
        return check_sample(rows, _b)
    return check_sample(_b, rows)
try:
    _c([{"distance": 2.0, "expected": 99.0}])
except ValueError as err:
    print("caught:", err)`, label: "quote_row at 3.0 and 9.0, and check_sample failure" }
    ],
    good: [`import json
import numpy as np
import pandas as pd
km = [1.0, 3.0, 5.0, 7.0, 9.0]
fare = [9.0, 14.0, 20.0, 24.0, 30.0]
mean = float(np.mean(km))
std = float(np.std(km))
slope, intercept = np.polyfit((np.array(km) - mean) / std, fare, 1)
bundle = {"version": 2, "settings": {"model": "line", "feature": "distance", "unit": "euros"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": 1.0, "max": 9.0}, "test_error": 1.12}
sample = [{"distance": 2.0, "expected": 11.6}, {"distance": 5.0, "expected": 19.4}, {"distance": 8.0, "expected": 27.2}]
def quote_row(raw, b):
    if raw is None:
        raise ValueError("distance is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("not a number: " + repr(raw))
    if raw > b["range"]["max"]:
        raise ValueError("distance " + str(raw) + " is above the largest distance the model saw (" + str(b["range"]["max"]) + ")")
    return round(b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"], 2)
def batch_quotes(sizes, b):
    return [quote_row(d, b) for d in sizes]
def check_sample(b, rows):
    gaps = [abs(quote_row(r["distance"], b) - r["expected"]) for r in rows]
    if max(gaps) > 0.01:
        raise ValueError("sample check failed")
json.dump(sample, open("kiosk_sample.json", "w"))
check_sample(bundle, sample)
print("sample check passed: true")
first = batch_quotes([2.0, 5.0, 8.0], bundle)
second = batch_quotes([2.0, 5.0, 8.0], bundle)
print("repeat check:", first == second)
report = pd.DataFrame([{"model_version": bundle["version"], "rows": len(first), "mean_quote": round(sum(first) / len(first), 2), "error_gap": bundle["test_error"]}])
print(report.to_string(index=False))
json.dump({"model_version": 2, "rows": len(first), "mean_quote": round(sum(first) / len(first), 2), "error_gap": 1.12}, open("kiosk_report.json", "w"))
doc = json.load(open("kiosk_report.json"))
print("json report rows:", doc["rows"])`],
    bad: [{ name: "copies the shown kiosk report", code: `import json
import pandas as pd
bundle = {"version": 2, "scaling": {}, "fitted": {}, "range": {"min": 1.0, "max": 9.0}, "test_error": 1.12}
def quote_row(raw, b):
    return 11.6
def batch_quotes(sizes, b):
    return [11.6, 19.4, 27.2]
def check_sample(b, rows):
    return None
first = batch_quotes([2.0, 5.0, 8.0], bundle)
second = batch_quotes([2.0, 5.0, 8.0], bundle)
json.dump({"rows": 3}, open("kiosk_report.json", "w"))
print("sample check passed: true")
print("repeat check:", first == second)
report = pd.DataFrame([{"model_version": 2, "rows": 3, "mean_quote": 19.4, "error_gap": 1.12}])
print(report.to_string(index=False))
print("json report rows: 3")` }]
  },
  {
    key: "shipping:25",
    cases: [
      { set: { old_x: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0], old_y: [9.0, 13.0, 16.0, 19.0, 22.0, 26.0], new_x: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0], new_y: [9.0, 13.0, 16.0, 19.0, 22.0, 26.0, 28.0, 31.0] }, label: "both data sets shifted by two" },
      { call: `b = fit_bundle([1.0, 2.0, 3.0, 4.0], [2.0, 5.0, 6.0, 7.0], 4, "2027-01-01")
print(b["version"], b["date"], round(b["fitted"]["slope"], 4), round(b["scaling"]["std"], 4))`, label: "fit_bundle on four other rows" }
    ],
    good: [`import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
new_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
new_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0]
def fit_bundle(x, y, version, date):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
old_bundle = fit_bundle(old_x, old_y, 2, "2026-12-15")
new_bundle = fit_bundle(new_x, new_y, 3, "2026-12-16")
print("old version:", old_bundle["version"], "slope:", round(old_bundle["fitted"]["slope"], 4), "intercept:", round(old_bundle["fitted"]["intercept"], 4))
print("new version:", new_bundle["version"], "slope:", round(new_bundle["fitted"]["slope"], 4), "intercept:", round(new_bundle["fitted"]["intercept"], 4))
print("new rows:", len(new_y))
print("new slope changed:", round(old_bundle["fitted"]["slope"], 4) != round(new_bundle["fitted"]["slope"], 4))`],
    bad: [{ name: "prints the shown version comparison", code: `import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
new_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
new_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0]
def fit_bundle(x, y, version, date):
    return {"version": version, "date": date, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
fit_bundle(old_x, old_y, 2, "2026-12-15")
fit_bundle(new_x, new_y, 3, "2026-12-16")
print("old version: 2 slope: 5.6114 intercept: 15.5")
print("new version: 3 slope: 7.1466 intercept: 18.5")
print("new rows: 8")
print("new slope changed: true")` }]
  },
  {
    key: "shipping:26",
    cases: [
      { call: `b = fit_bundle([2.0, 4.0, 6.0], [10.0, 18.0, 21.0], 7, "2027-03-04")
print(b["version"], b["date"], round(b["fitted"]["slope"], 4), round(b["fitted"]["intercept"], 4))`, label: "fit_bundle on three other rows" }
    ],
    good: [`import json
import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
new_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
new_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0]
def fit_bundle(x, y, version, date):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
old_bundle = fit_bundle(old_x, old_y, 2, "2026-12-15")
new_bundle = fit_bundle(new_x, new_y, 3, "2026-12-16")
json.dump(old_bundle, open("ship_task_v2.json", "w"))
json.dump(new_bundle, open("ship_task_v3.json", "w"))
print("saved ship_task_v2.json")
print("saved ship_task_v3.json")
loaded_old = json.load(open("ship_task_v2.json"))
loaded_new = json.load(open("ship_task_v3.json"))
print("old version:", loaded_old["version"])
print("new version:", loaded_new["version"])
print("new date:", loaded_new["date"])`],
    bad: [{ name: "prints the shown saved versions", code: `import json
def fit_bundle(x, y, version, date):
    return {"version": version, "date": date, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
old_bundle = fit_bundle([1.0, 2.0, 3.0, 4.0, 5.0, 6.0], [7.0, 11.0, 14.0, 17.0, 20.0, 24.0], 2, "2026-12-15")
new_bundle = fit_bundle(list(range(1, 9)), [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0], 3, "2026-12-16")
json.dump(old_bundle, open("ship_task_v2.json", "w"))
json.dump(new_bundle, open("ship_task_v3.json", "w"))
print("saved ship_task_v2.json")
print("saved ship_task_v3.json")
loaded_old = json.load(open("ship_task_v2.json"))
loaded_new = json.load(open("ship_task_v3.json"))
print("old version: 2")
print("new version: 3")
print("new date: 2026-12-16")` }]
  },
  {
    key: "shipping:27",
    cases: [
      { call: `print([round(v, 2) for v in predict_values(new_bundle, [2.0, 5.0])])
print([round(v, 2) for v in predict_values(old_bundle, [1.0, 6.0])])`, label: "predict_values on other sizes" }
    ],
    good: [`import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
new_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
new_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0]
def fit_bundle(x, y, version, date):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_values(b, sizes):
    return [b["fitted"]["slope"] * ((s - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"] for s in sizes]
old_bundle = fit_bundle(old_x, old_y, 2, "2026-12-15")
new_bundle = fit_bundle(new_x, new_y, 3, "2026-12-16")
sample = [2.0, 3.5, 4.5, 5.5]
targets = [10.7, 15.4, 18.5, 21.6]
def mae(b):
    preds = predict_values(b, sample)
    return sum(abs(p - t) for p, t in zip(preds, targets)) / len(targets)
old_mae = mae(old_bundle)
new_mae = mae(new_bundle)
print("old version sample mae:", round(old_mae, 2))
print("new version sample mae:", round(new_mae, 2))
print("keep version:", new_bundle["version"] if new_mae < old_mae else old_bundle["version"])
print("sample rows:", len(sample))`],
    bad: [{ name: "prints the shown MAE report with a stub predictor", code: `import numpy as np
def fit_bundle(x, y, version, date):
    return {"version": version, "date": date, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
def predict_values(b, sizes):
    return [0.0 for s in sizes]
old_bundle = fit_bundle([1.0], [7.0], 2, "2026-12-15")
new_bundle = fit_bundle([1.0], [7.0], 3, "2026-12-16")
print("old version sample mae: 0.25")
print("new version sample mae: 0.01")
print("keep version: 3")
print("sample rows: 4")` }]
  },
  {
    key: "shipping:28",
    cases: [
      { call: `b = fit_bundle(old_x, old_y, 4, "2027-01-01")
d = json.load(open("ship_task_keep_v2.json"))
e = json.load(open("ship_task_keep_v3.json"))
g = json.load(open("ship_task_live.json"))
print(b["version"], round(b["fitted"]["slope"], 4), d["version"], e["date"], g["file"], g["version"])`, label: "fit_bundle hidden rows and the saved keep files" }
    ],
    good: [`import json
import os
import tempfile
import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
new_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
new_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 26.0, 29.0]
def fit_bundle(x, y, version, date):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
old_bundle = fit_bundle(old_x, old_y, 2, "2026-12-15")
new_bundle = fit_bundle(new_x, new_y, 3, "2026-12-16")
json.dump(old_bundle, open("ship_task_keep_v2.json", "w"))
json.dump(new_bundle, open("ship_task_keep_v3.json", "w"))
live = {"file": "ship_task_keep_v3.json", "version": 3}
json.dump(live, open("ship_task_live.json", "w"))
pointer = json.load(open("ship_task_live.json"))
live_model = json.load(open(pointer["file"]))
print("files kept:", "ship_task_keep_v2.json", "ship_task_keep_v3.json")
print("live points to:", pointer["file"])
print("live version:", live_model["version"])
print("old version kept:", os.path.exists("ship_task_keep_v2.json"))`],
    bad: [{ name: "prints the shown live report with a fixed bundle", code: `import json
import os
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
def fit_bundle(x, y, version, date):
    return {"version": version, "date": date, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
json.dump(fit_bundle(old_x, old_y, 2, "2026-12-15"), open("ship_task_keep_v2.json", "w"))
json.dump(fit_bundle(old_x, old_y, 3, "2026-12-16"), open("ship_task_keep_v3.json", "w"))
live = {"file": "ship_task_keep_v3.json", "version": 2}
json.dump(live, open("ship_task_live.json", "w"))
pointer = json.load(open("ship_task_live.json"))
print("files kept: ship_task_keep_v2.json ship_task_keep_v3.json")
print("live points to:", pointer["file"])
print("live version: 3")
print("old version kept:", os.path.exists("ship_task_keep_v2.json"))` }]
  },
  {
    key: "shipping:30",
    cases: [
      { call: `b2 = fit_bundle([1.0, 2.0, 3.0, 4.0], [5.0, 8.0, 11.0, 15.0], 2)
print(round(b2["fitted"]["slope"], 4), round(b2["fitted"]["intercept"], 4), b2["scaling"]["mean"], b2["scaling"]["std"])`, label: "fit_bundle on four other km rows" }
    ],
    good: [`import json
import os
import tempfile
import numpy as np
old_km = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_fare = [8.0, 11.0, 15.0, 17.0, 21.0, 24.0]
new_km = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0]
new_fare = [8.0, 11.0, 15.0, 17.0, 21.0, 24.0, 28.0, 31.0, 34.0, 38.0]
def fit_bundle(x, y, version):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "settings": {"model": "line", "feature": "distance", "unit": "euros"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_values(b, sizes):
    return [b["fitted"]["slope"] * ((s - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"] for s in sizes]
def mae(b, sizes, targets):
    return sum(abs(p - t) for p, t in zip(predict_values(b, sizes), targets)) / len(targets)
old_bundle = fit_bundle(old_km, old_fare, 2)
new_bundle = fit_bundle(new_km, new_fare, 3)
sample = [2.5, 4.5, 5.5, 8.5]
targets = [13.0, 19.0, 22.0, 31.0]
old_mae = mae(old_bundle, sample, targets)
new_mae = mae(new_bundle, sample, targets)
kept = old_bundle if old_mae <= new_mae else new_bundle
base = tempfile.mkdtemp()
def save(b, name):
    with open(os.path.join(base, name), "w") as handle:
        json.dump(b, handle)
save(old_bundle, "kiosk_v2.json")
save(new_bundle, "kiosk_v3.json")
live_path = os.path.join(base, "kiosk_live.json")
def point_live(file, version, path):
    with open(path, "w") as handle:
        json.dump({"file": file, "version": version}, handle)
def load_live(path):
    return json.load(open(path))
point_live("kiosk_v2.json", 2, live_path)
point_live("kiosk_v3.json", 3, live_path)
before = load_live(live_path)
point_live("kiosk_v2.json", 2, live_path)
after = load_live(live_path)
print("old mae:", round(old_mae, 2), "new mae:", round(new_mae, 2))
print("kept version:", kept["version"], "live file: kiosk_v2.json")
print("live before rollback:", before["version"])
print("live after rollback:", after["version"])`],
    bad: [{ name: "prints the shown kiosk rollback report", code: `import json
import tempfile
import os
def fit_bundle(x, y, version):
    return {"version": version, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.465, "intercept": 16.0}}
def point_live(file, version, path):
    with open(path, "w") as handle:
        json.dump({"file": file, "version": version}, handle)
def load_live(path):
    return json.load(open(path))
live_path = os.path.join(tempfile.mkdtemp(), "live.json")
point_live("kiosk_v2.json", 2, live_path)
load_live(live_path)
fit_bundle([1.0], [8.0], 2)
print("old mae: 0.45 new mae: 0.74")
print("kept version: 2 live file: kiosk_v2.json")
print("live before rollback: 3")
print("live after rollback: 2")` }]
  },
  {
    key: "shipping:31",
    cases: [
      { call: `d = ModelDoor(model)
print(d.predict_row({"size": 4.5}))
try:
    d.predict_row({"size": 7.0})
except ValueError as err:
    print("refused:", err)`, label: "ModelDoor on 4.5 and on 7.0 above the range" }
    ],
    good: [`model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        b = self.bundle
        raw = row.get("size")
        if raw is None:
            raise ValueError("missing value: size is required")
        try:
            raw = float(raw)
        except (TypeError, ValueError):
            raise ValueError("size must be a number, got: " + repr(row.get("size")))
        if raw > b["range"]["max"]:
            raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
        value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
        return round(value, 2), b["settings"]["unit"]
door = ModelDoor(model)
print("good row:", door.predict_row({"size": 2.0}))
try:
    door.predict_row({"size": 8.0})
except ValueError as err:
    print("refused:", err)`],
    bad: [{ name: "fixed door answer for every good size", code: `model = {"settings": {"unit": "dollars"}, "range": {"min": 1.0, "max": 6.0}}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        raw = row.get("size")
        if raw is None:
            raise ValueError("missing value: size is required")
        try:
            raw = float(raw)
        except (TypeError, ValueError):
            raise ValueError("size must be a number, got: " + repr(row.get("size")))
        if raw > 6.0:
            raise ValueError("size " + str(raw) + " is above the largest size the model saw (6.0), so the answer would be a guess")
        return (10.57, "dollars")
door = ModelDoor(model)
print("good row: (10.57, 'dollars')")
try:
    door.predict_row({"size": 8.0})
except ValueError as err:
    print("refused:", err)` }]
  },
  {
    key: "shipping:32",
    cases: [
      { set: { model: { version: 4, settings: { model: "line", feature: "size", unit: "dollars" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 4.0, intercept: 10.0 }, range: { min: 1.0, max: 6.0 }, test_error: 0.5 } }, label: "model with mean 2, std 2, slope 4, gap 0.5" },
      { call: `door = ModelDoor(model)
print(door.report([1.5, 6.0]))
print(door.report([10.0]))`, label: "report on two sizes and on only a refused size" }
    ],
    good: [`model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}, "test_error": 1.19}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        b = self.bundle
        raw = row.get("size")
        if raw is None:
            raise ValueError("missing value: size is required")
        try:
            raw = float(raw)
        except (TypeError, ValueError):
            raise ValueError("size must be a number, got: " + repr(row.get("size")))
        if raw > b["range"]["max"]:
            raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
        value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
        return round(value, 2)
    def report(self, sizes):
        answered = []
        refused = 0
        for size in sizes:
            try:
                answered.append(self.predict_row({"size": size}))
            except ValueError:
                refused += 1
        mean_answer = round(sum(answered) / len(answered), 2) if answered else 0.0
        return {"model_version": self.bundle["version"], "rows_answered": len(answered), "rows_refused": refused, "mean_answer": mean_answer, "error_gap": self.bundle["test_error"]}
door = ModelDoor(model)
report = door.report([1.5, 3.0, 8.0])
print("report:", report)
print("gap:", report["error_gap"])`],
    bad: [{ name: "prints the shown report with a fixed dictionary", code: `model = {"version": 2, "test_error": 1.19}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def predict_row(self, row):
        return 10.57
    def report(self, sizes):
        return {"model_version": 2, "rows_answered": 2, "rows_refused": 1, "mean_answer": 11.39, "error_gap": 1.19}
door = ModelDoor(model)
report = door.report([1.5, 3.0, 8.0])
print("report:", report)
print("gap:", report["error_gap"])` }]
  },
  {
    key: "shipping:33",
    cases: [
      { set: { model: { version: 2, settings: { model: "line", feature: "size", unit: "dollars" }, scaling: { mean: 2.0, std: 2.0 }, fitted: { slope: 3.0, intercept: 5.0 }, range: { min: 1.0, max: 6.0 } } }, label: "model with mean 2, std 2, slope 3, intercept 5" }
    ],
    good: [`import json
model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def load_checked(path):
    bundle = json.load(open(path))
    if "scaling" not in bundle:
        raise ValueError("saved model has no scaling numbers")
    return bundle
bug = {k: v for k, v in model.items() if k != "scaling"}
json.dump(bug, open("bug_noscale_task.json", "w"))
json.dump(model, open("fixed_model_task.json", "w"))
try:
    load_checked("bug_noscale_task.json")
except ValueError as err:
    print("bug caught:", err)
fixed = load_checked("fixed_model_task.json")
print("fix saved scaling:", "scaling" in fixed)
value = fixed["fitted"]["slope"] * ((2.0 - fixed["scaling"]["mean"]) / fixed["scaling"]["std"]) + fixed["fitted"]["intercept"]
print("fix prediction:", round(value, 2))`],
    bad: [{ name: "prints the shown bug report with fixed numbers", code: `import json
model = {"version": 2, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
json.dump(model, open("fixed_model_task.json", "w"))
loaded = json.load(open("fixed_model_task.json"))
try:
    if "scaling" not in loaded:
        raise ValueError("saved model has no scaling numbers")
except ValueError as err:
    print("bug caught:", err)
print("bug caught: saved model has no scaling numbers")
print("fix saved scaling: true")
print("fix prediction: 10.57")` }]
  },
  {
    key: "shipping:34",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(buggy_door).parameters.values() if q.default is q.empty]
_row = {"size": 4.0}
if len(_p) == 1:
    _res = buggy_door(_row)
elif "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
    _res = buggy_door(_row, _b)
else:
    _res = buggy_door(_b, _row)
print(_res[0] if isinstance(_res, tuple) else _res)`, label: "buggy_door on a good size 4.0" }
    ],
    good: [`model = {"version": 2, "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    value = b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
    return round(value, 2)
def buggy_door(row, b):
    try:
        return predict_row(row, b), b["settings"]["unit"]
    except ValueError:
        return 0.0, b["settings"]["unit"]
value, unit = buggy_door({"size": 8.0}, model)
print("bug: refused row returned a number:", value)
try:
    predict_row({"size": 8.0}, model)
except ValueError as err:
    print("fix refused row:", err)
print("good row after fix:", predict_row({"size": 2.0}, model))`],
    bad: [{ name: "fixed numbers after the checks", code: `model = {"version": 2, "settings": {"unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    return 10.57
def buggy_door(row, b):
    try:
        return predict_row(row, b), b["settings"]["unit"]
    except ValueError:
        return 0.0, b["settings"]["unit"]
value, unit = buggy_door({"size": 8.0}, model)
print("bug: refused row returned a number:", value)
try:
    predict_row({"size": 8.0}, model)
except ValueError as err:
    print("fix refused row:", err)
print("good row after fix: 10.57")` }]
  },
  {
    key: "shipping:35",
    cases: [
      { call: `print(round(predict_values(new_bundle, [2.0, 5.0])[1], 2))
b = fit_bundle([1.0, 2.0, 3.0], [3.0, 6.0, 7.0], 9, "2027-01-01")
print(b["version"], round(b["fitted"]["slope"], 4))`, label: "predict_values on hidden sizes and fit_bundle on three rows" }
    ],
    good: [`import numpy as np
old_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
old_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0]
bad_x = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
bad_y = [7.0, 11.0, 14.0, 17.0, 20.0, 24.0, 35.0, 38.0]
def fit_bundle(x, y, version, date):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "date": date, "settings": {"model": "line", "feature": "size"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}}
def predict_values(b, sizes):
    return [b["fitted"]["slope"] * ((s - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"] for s in sizes]
old_bundle = fit_bundle(old_x, old_y, 2, "2026-12-15")
new_bundle = fit_bundle(bad_x, bad_y, 3, "2026-12-16")
sample = [2.0, 3.5, 4.5, 5.5]
targets = [10.7, 15.4, 18.5, 21.6]
def mae(b):
    return sum(abs(p - t) for p, t in zip(predict_values(b, sample), targets)) / len(targets)
old_mae = mae(old_bundle)
new_mae = mae(new_bundle)
print("old version sample mae:", round(old_mae, 2))
print("new version sample mae:", round(new_mae, 2))
try:
    if new_mae > old_mae:
        raise ValueError("new version scores worse on the sample")
    kept = new_bundle
except ValueError as err:
    print("bug caught:", err)
    kept = old_bundle
print("fix: keep version", kept["version"], "sample mae:", round(min(old_mae, new_mae), 2))`],
    bad: [{ name: "prints the shown bug report with a fixed predictor", code: `import numpy as np
def fit_bundle(x, y, version, date):
    return {"version": version, "date": date, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
def predict_values(b, sizes):
    return [0.0 for s in sizes]
old_bundle = fit_bundle([1.0], [7.0], 2, "2026-12-15")
new_bundle = fit_bundle([1.0], [7.0], 3, "2026-12-16")
mae = 0.25
print("old version sample mae: 0.25")
print("new version sample mae: 1.93")
try:
    raise ValueError("new version scores worse on the sample")
except ValueError as err:
    print("bug caught:", err)
print("fix: keep version 2 sample mae: 0.25")` }]
  },
  {
    key: "shipping:36",
    cases: [
      { set: { km: [1.0, 2.0, 3.0, 4.0, 5.0, 6.0], fare: [4.0, 7.0, 9.0, 13.0, 15.0, 19.0] }, label: "six other km and fare rows" }
    ],
    good: [`import numpy as np
km = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
fare = [10.0, 13.0, 17.0, 19.0, 23.0, 26.0]
bad_km = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0]
bad_fare = [10.0, 13.0, 17.0, 19.0, 23.0, 26.0, 36.0, 39.0, 42.0, 46.0]
def fit_bundle(x, y, version):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "settings": {"model": "line", "feature": "distance", "unit": "euros"}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": float(np.min(x)), "max": float(np.max(x))}}
def predict_values(b, sizes):
    return [b["fitted"]["slope"] * ((s - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"] for s in sizes]
def mae(b, sizes, targets):
    return sum(abs(p - t) for p, t in zip(predict_values(b, sizes), targets)) / len(targets)
old_bundle = fit_bundle(km, fare, 2)
bad_bundle = fit_bundle(bad_km, bad_fare, 3)
sample = [2.5, 4.5, 5.5, 8.5]
targets = [14.0, 20.0, 23.0, 33.0]
old_mae = mae(old_bundle, sample, targets)
bad_mae = mae(bad_bundle, sample, targets)
kept = old_bundle if old_mae <= bad_mae else bad_bundle
kept["test_error"] = 1.1
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def quote_row(self, raw):
        b = self.bundle
        if raw is None:
            raise ValueError("distance is required")
        try:
            raw = float(raw)
        except (TypeError, ValueError):
            raise ValueError("not a number: " + repr(raw))
        if raw > b["range"]["max"]:
            raise ValueError("distance " + str(raw) + " is above the largest distance the model saw (" + str(b["range"]["max"]) + ")")
        return round(b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"], 2), b["settings"]["unit"]
    def quote_raw(self, raw):
        return self.quote_row(raw)
    def report(self, sizes):
        answered = []
        refused = 0
        for size in sizes:
            try:
                answered.append(self.quote_row(size)[0])
            except ValueError:
                refused += 1
        return {"model_version": self.bundle["version"], "rows_answered": len(answered), "rows_refused": refused, "mean_quote": round(sum(answered) / len(answered), 2) if answered else 0.0, "error_gap": self.bundle["test_error"]}
door = ModelDoor(kept)
print("chosen version:", kept["version"], "sample mae:", round(min(old_mae, bad_mae), 2))
print("good quote:", door.quote_row(5.0))
try:
    door.quote_row(13.0)
except ValueError as err:
    print("refused:", err)
report = door.report([2.0, 5.0, 13.0])
print("report:", report)
print("report printed: true")`],
    bad: [{ name: "prints the shown door report with a fixed quote", code: `import numpy as np
def fit_bundle(x, y, version):
    return {"version": version, "settings": {"model": "line", "feature": "distance", "unit": "euros"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.465, "intercept": 18.0}, "range": {"min": 1.0, "max": 6.0}}
class ModelDoor:
    def __init__(self, bundle):
        self.bundle = bundle
    def quote_row(self, raw):
        if raw is None:
            raise ValueError("distance is required")
        if raw > 6.0:
            raise ValueError("distance " + str(raw) + " is above the largest distance the model saw (6.0)")
        return (22.8, "euros")
    def quote_raw(self, raw):
        return self.quote_row(raw)
    def report(self, sizes):
        return {"model_version": 2, "rows_answered": 2, "rows_refused": 1, "mean_quote": 18.0, "error_gap": 1.1}
fit_bundle([1.0], [10.0], 2)
door = ModelDoor({})
print("chosen version: 2 sample mae: 1.1")
print("good quote: (22.8, 'euros')")
try:
    door.quote_row(13.0)
except ValueError as err:
    print("refused:", err)
print("report: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_quote': 18.0, 'error_gap': 1.1}")
print("report printed: true")` }]
  },
  {
    key: "shipping:37",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict).parameters.values() if q.default is q.empty]
def _go(raw):
    if len(_p) == 1:
        return predict(raw)
    if "model" in _p[0].name.lower() or "bundle" in _p[0].name.lower() or _p[0].name.lower() == "b":
        return predict(_b, raw)
    return predict(raw, _b)
print(_go(4.5))
print(_go(6.0))`, label: "predict on 4.5 and on 6.0" }
    ],
    good: [`import json
model = {"version": 2, "date": "2026-12-15", "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}, "test_error": 1.19}
with open("ship_recap_task.json", "w") as handle:
    json.dump(model, handle)
loaded = json.load(open("ship_recap_task.json"))
def predict(raw, b):
    return round(b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"], 2)
same = predict(2.0, model)
other = predict(2.0, loaded)
print("saved ship_recap_task.json")
print("bundle keys:", list(loaded.keys()))
print("prediction:", same)
print("prediction matches:", same == other)
print("recap: save everything the model needs")`],
    bad: [{ name: "prints the shown recap report with a fixed predictor", code: `import json
model = {"version": 2, "date": "2026-12-15", "settings": {"unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}, "test_error": 1.19}
json.dump(model, open("ship_recap_task.json", "w"))
loaded = json.load(open("ship_recap_task.json"))
def predict(raw, b):
    return 10.57
print("saved ship_recap_task.json")
print("bundle keys: ['version', 'date', 'settings', 'scaling', 'fitted', 'range', 'test_error']")
print("prediction: 10.57")
print("prediction matches: true")
print("recap: save everything the model needs")` }]
  },
  {
    key: "shipping:38",
    cases: [
      { call: `import inspect
_b = globals().get("model", globals().get("bundle"))
_p = [q for q in inspect.signature(predict_row).parameters.values() if q.default is q.empty]
def _go(row):
    if len(_p) == 1:
        return predict_row(row)
    if "row" in _p[0].name.lower() or "data" in _p[0].name.lower() or _p[0].name.lower() in ("r", "record"):
        return predict_row(row, _b)
    return predict_row(_b, row)
_res = _go({"size": 4.5})
print(_res[0] if isinstance(_res, tuple) else _res)
for _row in [{"size": None}, {"size": "huge"}, {"size": 9.0}]:
    try:
        _go(_row)
    except ValueError as err:
        print("refused:", err)`, label: "predict_row on 4.5 and on three bad rows" }
    ],
    good: [`model = {"version": 2, "date": "2026-12-15", "settings": {"model": "line", "feature": "size", "unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}, "test_error": 1.19}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    return round(b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"], 2)
print("good row:", predict_row({"size": 2.0}, model))
for row in [{"size": None}, {"size": "large"}, {"size": 8.0}]:
    try:
        predict_row(row, model)
    except ValueError as err:
        print("refused:", err)
print("recap: one door in, refuse bad rows out loud")`],
    bad: [{ name: "prints the shown good row and refusals", code: `model = {"version": 2, "settings": {"unit": "dollars"}, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}, "range": {"min": 1.0, "max": 6.0}}
def predict_row(row, b):
    raw = row.get("size")
    if raw is None:
        raise ValueError("missing value: size is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("size must be a number, got: " + repr(row.get("size")))
    if raw > b["range"]["max"]:
        raise ValueError("size " + str(raw) + " is above the largest size the model saw (" + str(b["range"]["max"]) + "), so the answer would be a guess")
    return 10.57
print("good row: 10.57")
for row in [{"size": None}, {"size": "large"}, {"size": 8.0}]:
    try:
        predict_row(row, model)
    except ValueError as err:
        print("refused:", err)
print("recap: one door in, refuse bad rows out loud")` }]
  },
  {
    key: "shipping:39",
    cases: [
      { set: { bale: { version: 2, scaling: { mean: 3.5, std: 1.707825127659933 }, fitted: { slope: 5.0, intercept: 16.0 } } }, label: "bale with slope 5 and intercept 16" },
      { call: `print([round(v, 2) for v in predict_values(newer, [2.0, 5.0])])`, label: "predict_values with newer on 2.0 and 5.0" }
    ],
    good: [`import numpy as np
bale = {"version": 2, "scaling": {"mean": 3.5, "std": 1.707825127659933}, "fitted": {"slope": 5.611425419454065, "intercept": 15.5}}
newer = {"version": 3, "scaling": {"mean": 4.5, "std": 2.29128784747792}, "fitted": {"slope": 7.1466359052287505, "intercept": 18.5}}
sample = [2.0, 3.5, 4.5, 5.5]
targets = [10.7, 15.4, 18.5, 21.6]
def predict_values(b, sizes):
    return [b["fitted"]["slope"] * ((s - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"] for s in sizes]
def mae(b):
    return sum(abs(p - t) for p, t in zip(predict_values(b, sample), targets)) / len(targets)
old_mae = mae(bale)
new_mae = mae(newer)
print("old sample mae:", round(old_mae, 2))
print("new sample mae:", round(new_mae, 2))
print("keep version:", newer["version"] if new_mae < old_mae else bale["version"])
print("recap: compare versions on the same rows")`],
    bad: [{ name: "prints the shown MAE recap with a stub predictor", code: `import numpy as np
bale = {"version": 2, "scaling": {"mean": 3.5, "std": 1.7078}, "fitted": {"slope": 5.6114, "intercept": 15.5}}
newer = {"version": 3, "scaling": {"mean": 4.5, "std": 2.2913}, "fitted": {"slope": 7.1466, "intercept": 18.5}}
def predict_values(b, sizes):
    return [0.0 for s in sizes]
mae = 0.25
print("old sample mae: 0.25")
print("new sample mae: 0.01")
print("keep version: 3")
print("recap: compare versions on the same rows")` }]
  },
  {
    key: "shipping:40",
    cases: [
      { set: { km: [1, 2, 3, 4, 5, 6], fare: [4, 7, 9, 13, 15, 19] }, label: "six other km and fare rows" }
    ],
    good: [`import json
import os
import tempfile
import numpy as np
km = [2, 4, 6, 8, 10]
fare = [12, 17, 23, 28, 34]
km2 = list(range(1, 13))
fare2 = [8, 12, 15, 19, 23, 27, 30, 34, 38, 41, 45, 49]
def fit_bundle(x, y, version, feature, unit, test_error):
    mean = float(np.mean(x))
    std = float(np.std(x))
    slope, intercept = np.polyfit((np.array(x) - mean) / std, y, 1)
    return {"version": version, "settings": {"model": "line", "feature": feature, "unit": unit}, "scaling": {"mean": mean, "std": std}, "fitted": {"slope": float(slope), "intercept": float(intercept)}, "range": {"min": float(np.min(x)), "max": float(np.max(x))}, "test_error": test_error}
def predict_value(b, raw):
    return b["fitted"]["slope"] * ((raw - b["scaling"]["mean"]) / b["scaling"]["std"]) + b["fitted"]["intercept"]
def quote_row(row, b):
    raw = row.get("distance")
    if raw is None:
        raise ValueError("distance is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("not a number: " + repr(row.get("distance")))
    if raw > b["range"]["max"]:
        raise ValueError(str(raw) + " is above max " + str(b["range"]["max"]))
    return round(predict_value(b, raw), 2)
bundle = fit_bundle(km, fare, 2, "distance", "euros", 1.05)
path = "handover_model.json"
json.dump(bundle, open(path, "w"))
print("saved handover_model.json")
original = round(predict_value(bundle, 6.0), 2)
loaded = json.load(open(path))
copy = round(predict_value(loaded, 6.0), 2)
print("quote:", original, "match:", original == copy)
print("good quote:", quote_row({"distance": 6.0}, bundle), "euros")
for bad_value in [None, "away", 15.0]:
    try:
        quote_row({"distance": bad_value}, bundle)
    except ValueError as err:
        print("refused:", err)
sizes = [3.0, 15.0, 7.0]
accepted = []
refused_count = 0
for d in sizes:
    try:
        accepted.append(quote_row({"distance": d}, bundle))
    except ValueError:
        refused_count += 1
print("batch:", len(accepted), "accepted,", refused_count, "refused, mean", round(sum(accepted) / len(accepted), 2))
report = {"model_version": bundle["version"], "rows": len(accepted), "mean_quote": round(sum(accepted) / len(accepted), 2), "error_gap": bundle["test_error"]}
open("handover_report.txt", "w").write("model version " + str(report["model_version"]) + "\\nrows " + str(report["rows"]) + "\\nmean quote " + str(report["mean_quote"]) + "\\nerror gap " + str(report["error_gap"]) + "\\n")
json.dump(report, open("handover_report.json", "w"))
first = open("handover_report.txt").read().split("\\n")[0]
back = json.load(open("handover_report.json"))
print("report text starts:", first)
print("report json rows:", back["rows"])
newer = fit_bundle(km2, fare2, 3, "distance", "euros", 0.49)
sample = [2.5, 4.5, 5.5, 8.5]
targets = [14, 21, 24, 35]
def mae(b):
    return sum(abs(predict_value(b, s) - t) for s, t in zip(sample, targets)) / len(targets)
old_mae = mae(bundle)
new_mae = mae(newer)
print("old mae:", round(old_mae, 2), "new mae:", round(new_mae, 2))
print("keep version:", newer["version"] if new_mae < old_mae else bundle["version"])`],
    bad: [{ name: "copies the shown handover report", code: `import json
import numpy as np
km = [1, 2, 3, 4, 5, 6]
fare = [4, 7, 9, 13, 15, 19]
def fit_bundle(x, y, version, feature, unit, test_error):
    return {"version": version, "settings": {"feature": feature, "unit": unit}, "scaling": {"mean": 6.0, "std": 2.8284}, "fitted": {"slope": 7.778, "intercept": 22.8}, "range": {"min": 2.0, "max": 10.0}, "test_error": test_error}
bundle = fit_bundle(km, fare, 2, "distance", "euros", 1.05)
json.dump(bundle, open("handover_model.json", "w"))
loaded = json.load(open("handover_model.json"))
def quote_row(row, b):
    raw = row.get("distance")
    if raw is None:
        raise ValueError("distance is required")
    try:
        raw = float(raw)
    except (TypeError, ValueError):
        raise ValueError("not a number: " + repr(row.get("distance")))
    if raw > 10.0:
        raise ValueError(str(raw) + " is above max 10.0")
    return 22.8
def mae(b):
    return 2.76
open("handover_report.txt", "w").write("model version 2\\n")
json.dump({"model_version": 2, "rows": 2}, open("handover_report.json", "w"))
print("saved handover_model.json")
print("quote: 22.8 match: true")
print("good quote: 22.8 euros")
for bad_value in [None, "away", 15.0]:
    try:
        quote_row({"distance": bad_value}, bundle)
    except ValueError as err:
        print("refused:", err)
print("batch: 2 accepted, 1 refused, mean 20.05")
print("report text starts: model version 2")
print("report json rows: 2")
mae(bundle)
print("old mae: 2.76 new mae: 0.49")
print("keep version: 3")` }]
  }

);
