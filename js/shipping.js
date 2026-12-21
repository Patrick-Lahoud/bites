// Shipping a Model: bundles, one safe door, honest reports, versions and checks.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Shipping a Model reference tab.

export const SHIPPING_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a model as one bundle",
    "ref": {
      "title": "model bundle",
      "text": "A model is more than its fitted numbers. It is a bundle: the settings that say what it predicts, the scaling numbers used on the inputs, and the fitted values.",
      "code": "bundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept}\n}",
      "line": "A model is more than its fitted numbers"
    },
    "lesson": {
      "lead": "Fit a small line on six rows. Write the settings, the scaling numbers and the fitted values into one dict, then print its keys and parts.",
      "steps": [
        "Make x = np.array([1, 2, 3, 4, 5, 6], dtype=float) and y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0]).",
        "Set mean = float(x.mean()), std = float(x.std()) and xs = (x - mean) / std. Fit slope and intercept on xs and y with the least squares formula.",
        "Put settings, scaling and fitted into bundle. Print the keys, settings, scaling mean and std, fitted slope and intercept rounded to 4, and whether all three parts are present."
      ],
      "code": "import numpy as np\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ny = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(y.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\nprint(\"bundle keys:\", list(bundle.keys()))\nprint(\"settings:\", bundle[\"settings\"])\nprint(\"scaling mean:\", round(bundle[\"scaling\"][\"mean\"], 4))\nprint(\"scaling std:\", round(bundle[\"scaling\"][\"std\"], 4))\nprint(\"fitted slope:\", round(bundle[\"fitted\"][\"slope\"], 4))\nprint(\"fitted intercept:\", round(bundle[\"fitted\"][\"intercept\"], 4))\nprint(\"bundle holds everything:\", all(roll in bundle for roll in [\"settings\", \"scaling\", \"fitted\"]))",
      "tip": "The bundle holds settings, scaling and fitted in one dict. A line fitted on scaled x has slope 5.465 and intercept 17.0. All three parts are present in the same bundle.",
      "output": "bundle keys: ['settings', 'scaling', 'fitted']\nsettings: {'model': 'line', 'feature': 'size'}\nscaling mean: 3.5\nscaling std: 1.7078\nfitted slope: 5.465\nfitted intercept: 17.0\nbundle holds everything: True"
    },
    "task": "Make {{v:x}} = {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}} as floats and {{v:y}} = {{n:7.0}}, {{n:11.0}}, {{n:14.0}}, {{n:17.0}}, {{n:20.0}}, {{n:24.0}}. Scale {{v:x}} with its mean and std, fit slope and intercept on scaled x, and put settings, scaling and fitted into {{v:bundle}}. Print the bundle keys, settings, scaling mean and std rounded to {{n:4}} decimals, fitted slope and intercept rounded to {{n:4}} decimals, and whether all three parts are present. {{out:bundle keys: ['settings', 'scaling', 'fitted']\\nsettings: {'model': 'line', 'feature': 'size'}\\nscaling mean: 3.5\\nscaling std: 1.7078\\nfitted slope: 5.6114\\nfitted intercept: 15.5\\nbundle holds everything: true}}",
    "expected": "bundle keys: ['settings', 'scaling', 'fitted']\nsettings: {'model': 'line', 'feature': 'size'}\nscaling mean: 3.5\nscaling std: 1.7078\nfitted slope: 5.6114\nfitted intercept: 15.5\nbundle holds everything: true",
    "hint": "Use the mean and std of x for scaling, then fit the line on scaled x. Keep all three parts in one dict.",
    "require": {
      "re": /(?=[\s\S]*bundle)(?=[\s\S]*settings)(?=[\s\S]*scaling)(?=[\s\S]*fitted)/,
      "message": "Put settings, scaling and fitted into one bundle."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "save the bundle to JSON",
    "ref": {
      "title": "save model JSON",
      "text": "JSON can store dicts, lists, text and numbers. dump so the settings, scaling numbers and fitted values all go into one file.",
      "code": "with open(\"ship_model.json\", \"w\") as f:\n    json.dump(bundle, f)",
      "line": "JSON can store dicts, lists, text and numbers"
    },
    "lesson": {
      "lead": "Fit the small line, build the bundle dict, and save the whole bundle into a JSON file. Print the file name, how many top-level keys it has, and the model name.",
      "steps": [
        "Make the same 6-row x and y, compute mean, std, slope and intercept on scaled x, and build bundle with settings, scaling and fitted.",
        "Write the bundle with with open(\"ship_model.json\", \"w\") as f: json.dump(bundle, f).",
        "Print \"saved ship_model.json\", \"saved keys:\", len(bundle), \"saved model:\", bundle[\"settings\"][\"model\"], and \"saved scaling mean:\", round(bundle[\"scaling\"][\"mean\"], 4)."
      ],
      "code": "import json\nimport numpy as np\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ny = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(y.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\nwith open(\"ship_model.json\", \"w\") as f:\n    json.dump(bundle, f)\nprint(\"saved ship_model.json\")\nprint(\"saved keys:\", len(bundle))\nprint(\"saved model:\", bundle[\"settings\"][\"model\"])\nprint(\"saved scaling mean:\", round(bundle[\"scaling\"][\"mean\"], 4))",
      "tip": "json.dump writes the whole bundle to ship_model.json. The file has 3 top-level keys: settings, scaling and fitted. Nothing about the model is left out.",
      "output": "saved ship_model.json\nsaved keys: 3\nsaved model: line\nsaved scaling mean: 3.5"
    },
    "task": "Make the same {{v:parcel}} and {{v:carton}} as lesson {{n:1}}. Build {{v:bundle}} with settings, scaling and fitted, save it to ship_model_task.json with {{fn:json.dump}}, and print the saved line, key count, model name and scaling mean rounded to {{n:4}} decimals. {{out:saved ship_model_task.json\\nsaved keys: 3\\nsaved model: line\\nsaved scaling mean: 3.5}}",
    "expected": "saved ship_model_task.json\nsaved keys: 3\nsaved model: line\nsaved scaling mean: 3.5",
    "hint": "Write the bundle dict with json.dump, then print the saved file name, len of bundle, model and mean.",
    "require": {
      "re": /(?=[\s\S]*bundle)(?=[\s\S]*json\.dump)(?=[\s\S]*ship_model_task\.json)/,
      "message": "Build the bundle and save it to ship_model_task.json."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "read the bundle back and predict the same row",
    "ref": {
      "title": "load and predict",
      "text": "load and predict a row from the loaded copy. Walk raw value through the stored scaling numbers and fitted values.",
      "code": "with open(\"ship_model.json\") as bundle:\n    loaded = json.load(bundle)\npred = slope * (raw - loaded[\"scaling\"][\"mean\"]) / loaded[\"scaling\"][\"std\"] + intercept",
      "line": "Load and predict a row from the loaded copy"
    },
    "lesson": {
      "lead": "Save the bundle, load it back with json.load, and predict the same row with both copies. Print both predictions and whether the two answers match.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling and fitted. Save it to ship_model.json, then load it with json.load.",
        "Write predict(bundle, raw) that scales raw with the bundle scaling mean and std, then applies fitted slope and intercept.",
        "Predict raw = 4.0 with the original bundle and the loaded copy. Print both rounded to 2 and whether they are equal."
      ],
      "code": "import json\nimport numpy as np\n\nspool = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ndrum = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(spool.mean())\nstd = float(spool.std())\nxs = (spool - mean) / std\nslope = float(((xs - xs.mean()) * (drum - drum.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(drum.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\nwith open(\"ship_model.json\", \"w\") as cask:\n    json.dump(bundle, cask)\nwith open(\"ship_model.json\") as cask:\n    loaded = json.load(cask)\ndef predict(model, raw):\n    scaled = (raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    return model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\nraw = 4.0\noriginal = predict(bundle, raw)\nback = predict(loaded, raw)\nprint(\"original prediction:\", round(original, 2))\nprint(\"loaded prediction:\", round(back, 2))\nprint(\"answers match:\", original == back)",
      "tip": "The saved file keeps the scaling numbers and fitted values. Both the original bundle and the loaded copy predict 18.6 for size 4.0, so the answers match.",
      "output": "original prediction: 18.6\nloaded prediction: 18.6\nanswers match: True"
    },
    "task": "Make the same {{v:crate}} and {{v:chest}}, build {{v:bundle}}, save it to ship_model_task.json and load it back. Write {{fn:predict}} to scale a raw size with the bundle and return the fitted answer. Predict raw {{n:2.0}} with both copies and print both answers rounded to {{n:2}} decimals and whether they match. {{out:original prediction: 10.57\\nloaded prediction: 10.57\\nanswers match: true}}",
    "expected": "original prediction: 10.57\nloaded prediction: 10.57\nanswers match: true",
    "hint": "The saved file holds the same scaling and fitted numbers, so both predictions should agree.",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*def\s+predict)/,
      "message": "Save, load and predict with both copies of the bundle."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "why the saved model needs its scaling numbers",
    "ref": {
      "title": "scaling travels too",
      "text": "The fitted slope expects a scaled input, not a raw input. If the saved file drops the scaling numbers, a later program cannot scale the row.",
      "code": "scaled = (raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\ntin = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]",
      "line": "The fitted slope expects a scaled input, not a raw input"
    },
    "lesson": {
      "lead": "Predict one row with the stored scaling numbers and again without them. Show the wrong answer, catch the mismatch on purpose, and print whether the two answers match.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling and fitted.",
        "Write predict_with(bundle, raw) that scales raw with mean and std, and predict_without(bundle, raw) that skips scaling and applies slope to raw.",
        "Predict raw = 4.0 both ways. Print \"with scaling:\" and \"without scaling:\" rounded to 2. Use try/except AssertionError to catch that the answers differ, print \"caught: scaling numbers are needed\", and print \"same answer:\" with the comparison."
      ],
      "code": "import numpy as np\n\nkeg = np.array([1, 2, 3, 4, 5, 6], dtype=float)\njar = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(keg.mean())\nstd = float(keg.std())\nxs = (keg - mean) / std\nslope = float(((xs - xs.mean()) * (jar - jar.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(jar.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\ndef predict_with(model, raw):\n    scaled = (raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    return model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\ndef predict_without(model, raw):\n    return model[\"fitted\"][\"slope\"] * raw + model[\"fitted\"][\"intercept\"]\nrow = 4.0\nwith_scaling = predict_with(bundle, row)\nwithout_scaling = predict_without(bundle, row)\nprint(\"with scaling:\", round(with_scaling, 2))\nprint(\"without scaling:\", round(without_scaling, 2))\ntry:\n    assert abs(with_scaling - without_scaling) < 0.01\nexcept AssertionError:\n    print(\"caught: scaling numbers are needed\")\nprint(\"same answer:\", abs(with_scaling - without_scaling) < 0.01)",
      "tip": "With scaling the prediction is 18.6. Without the scaling numbers the model gives 38.86, which is wrong. The caught mismatch shows why the scaling numbers must be saved with the fitted values.",
      "output": "with scaling: 18.6\nwithout scaling: 38.86\ncaught: scaling numbers are needed\nsame answer: False"
    },
    "task": "Make the same {{v:trunk}} and {{v:sack}} and build {{v:bundle}}. Write {{fn:predict_with}} and {{fn:predict_without}} scaling for raw {{n:2.0}}. Print both answers rounded to {{n:2}} decimals. Use assert to catch when they differ, print the caught line, then print whether the answers are the same. {{out:with scaling: 10.57\\nwithout scaling: 26.72\\ncaught: scaling numbers are needed\\nsame answer: false}}",
    "expected": "with scaling: 10.57\nwithout scaling: 26.72\ncaught: scaling numbers are needed\nsame answer: false",
    "hint": "Without scaling, raw size is used as if it were already scaled. Compare the two predictions and catch the AssertionError.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_with)(?=[\s\S]*def\s+predict_without)(?=[\s\S]*assert|AssertionError)/,
      "message": "Compare predictions with and without scaling."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a version number and a date in the bundle",
    "ref": {
      "title": "model version",
      "text": "Files change over time. Put a version number and a date in the bundle.",
      "code": "if data.get(\"version\") != wanted:\n    raise ValueError(\"unsupported model version: \" + str(data.get(\"version\")))",
      "line": "Files change over time"
    },
    "lesson": {
      "lead": "Put a version number and a date in the model bundle. Save an old version file and a good version file. Load the old file with a version check inside try/except and show that it is refused.",
      "steps": [
        "Build the 6-row bundle with settings, scaling and fitted. Add bundle[\"version\"] = 3 and bundle[\"date\"] = \"2026-12-15\".",
        "Make old from the same parts with version 1 and date \"2026-12-14\". Save old to ship_old.json and bundle to ship_model.json.",
        "Write load_model(path, wanted=3) that loads JSON and raises ValueError(\"unsupported model version: \" + str(data.get(\"version\"))) when the version differs. Catch the old file error and print it, then print the loaded version and date of the good file."
      ],
      "code": "import json\nimport numpy as np\n\npot = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ntray = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(pot.mean())\nstd = float(pot.std())\nxs = (pot - mean) / std\nslope = float(((xs - xs.mean()) * (tray - tray.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(tray.mean() - slope * xs.mean())\nbundle = {\n    \"version\": 3,\n    \"date\": \"2026-12-15\",\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\nold = {\n    \"version\": 1,\n    \"date\": \"2026-12-14\",\n    \"settings\": bundle[\"settings\"],\n    \"scaling\": bundle[\"scaling\"],\n    \"fitted\": bundle[\"fitted\"],\n}\nwith open(\"ship_old.json\", \"w\") as tote:\n    json.dump(old, tote)\nwith open(\"ship_model.json\", \"w\") as tote:\n    json.dump(bundle, tote)\ndef load_model(path, wanted=3):\n    with open(path) as tote:\n        data = json.load(tote)\n    if data.get(\"version\") != wanted:\n        raise ValueError(\"unsupported model version: \" + str(data.get(\"version\")))\n    return data\ntry:\n    load_model(\"ship_old.json\")\nexcept ValueError as err:\n    print(\"old file refused:\", err)\ngood = load_model(\"ship_model.json\")\nprint(\"loaded version:\", good[\"version\"])\nprint(\"date:\", good[\"date\"])",
      "tip": "The loader expects version 3. It refuses the version 1 file with \"unsupported model version: 1\". The version 3 file loads with its date, so an old file is never misread.",
      "output": "old file refused: unsupported model version: 1\nloaded version: 3\ndate: 2026-12-15"
    },
    "task": "Build the same {{n:6}}-row bundle with version {{n:2}} and date {{s:\"2026-12-15\"}}, and an old bundle with version {{n:1}} and date {{s:\"2026-12-14\"}}. Save both, write {{fn:load_model}} that raises {{fn:ValueError}} for a version that is not wanted, and print the refusal for the old file, then the loaded version and date. {{out:old file refused: unsupported model version: 1\\nloaded version: 2\\ndate: 2026-12-15}}",
    "expected": "old file refused: unsupported model version: 1\nloaded version: 2\ndate: 2026-12-15",
    "hint": "Check the version in load_model before returning the dict. Catch the old file's ValueError and print its message.",
    "require": {
      "re": /(?=[\s\S]*version)(?=[\s\S]*date)(?=[\s\S]*def\s+load_model)(?=[\s\S]*ValueError)/,
      "message": "Add version and date and refuse an unsupported version."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "kiosk fare bundle guarded",
    "intro": "Save and load your own version 2 bundle, quote with both copies and refuse an old version.",
    "task": "Make your own {{v:km}} list of at least {{n:5}} increasing numbers and {{v:fare}} list of the same length. Pick your own feature word, unit word (like {{s:\"euros\"}}) and date text. Scale {{v:km}}, fit slope and intercept, and build a version {{n:2}} bundle with your feature and unit. Save it to {{s:\"kiosk_model.json\"}} and load it back. Write {{fn:quote_raw}} to scale a raw distance with a bundle and return its answer rounded to {{n:2}} decimals. Quote a distance from your own range with both copies. Save an old version {{n:1}} bundle to {{s:\"kiosk_old.json\"}}, write {{fn:load_checked}} that raises {{fn:ValueError}} for any version other than {{n:2}}, and print the caught refusal, saved line, loaded version, quote and match check. Use your own values and unit word.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*def\s+quote_raw)(?=[\s\S]*def\s+load_checked)(?=[\s\S]*ValueError)/,
      "message": "Save and load your bundle JSON, write quote_raw and load_checked with ValueError, and print the refusal, saved line, version, quote and match."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a predict function with one door",
    "ref": {
      "title": "one door",
      "text": "A predict function is one door for callers. It takes raw values, cleans them, scales them, predicts, and returns a number with a unit name.",
      "code": "def predict_row(model, row):\n    raw = float(row[\"size\"])\n    scaled = (raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(value, 2), model[\"settings\"][\"unit\"]",
      "line": "A predict function is one door for callers"
    },
    "lesson": {
      "lead": "Write one predict_row(model, row) function that takes a raw row, scales the size with the bundle numbers, applies the fitted line, and returns the number with its unit name. Call it for one row.",
      "steps": [
        "Make x = np.array([1, 2, 3, 4, 5, 6], dtype=float) and y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0]). Fit on scaled x and build bundle with settings {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"}, scaling and fitted.",
        "Write predict_row(model, row) that reads raw = float(row[\"size\"]), scales it with model scaling mean and std, applies fitted slope and intercept, and returns round(value, 2) with model settings unit.",
        "Call value, unit = predict_row(bundle, {\"size\": 4.0}) and print \"prediction:\", value, \"unit:\", unit."
      ],
      "code": "import numpy as np\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ny = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(y.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\ndef predict_row(model, row):\n    raw = float(row[\"size\"])\n    scaled = (raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\nvalue, unit = predict_row(bundle, {\"size\": 4.0})\nprint(\"prediction:\", value, \"unit:\", unit)",
      "tip": "The door takes raw size 4.0, scales it, applies the line, and returns 18.6 with the unit dollars. The caller only sees a number and a unit name.",
      "output": "prediction: 18.6 unit: dollars"
    },
    "task": "Make the same {{n:6}}-row {{v:pouch}} and {{v:packet}} as lesson {{n:1}}. Build {{v:bundle}} with settings model line, feature size, unit {{s:\"dollars\"}}, plus scaling and fitted. Write {{fn:predict_row}} that scales raw size and returns the rounded value with the unit, then predict the row with size {{n:2.0}} and print the value and unit. {{out:prediction: 10.57 unit: dollars}}",
    "expected": "prediction: 10.57 unit: dollars",
    "hint": "Return two values from predict_row: the rounded prediction and the unit string from settings.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*settings)(?=[\s\S]*unit)/,
      "message": "Write predict_row to return the rounded answer and unit."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "bad input at the door: a missing value",
    "ref": {
      "title": "missing value",
      "text": "A caller may forget a value. If size is missing, the door should answer with a clear message, not crash with a confusing error.",
      "code": "raw = row.get(\"size\")\nif raw is None:\n    raise ValueError(\"missing value: size is required\")",
      "line": "A caller may forget a value"
    },
    "lesson": {
      "lead": "Add a missing-value check to the door. Send a row with size None inside try/except and print the clear refusal. Then send a good row to show the door still works.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling and fitted.",
        "Write predict_row(model, row): set raw = row.get(\"size\"), raise ValueError(\"missing value: size is required\") if raw is None, else scale raw and return round(value, 2) with the unit.",
        "In try/except ValueError call predict_row(bundle, {\"size\": None}) and print \"refused:\", err. Then print \"good row:\", predict_row(bundle, {\"size\": 4.0})[0]."
      ],
      "code": "import numpy as np\n\ndolly = np.array([1, 2, 3, 4, 5, 6], dtype=float)\npallet = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(dolly.mean())\nstd = float(dolly.std())\nxs = (dolly - mean) / std\nslope = float(((xs - xs.mean()) * (pallet - pallet.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(pallet.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\ndef predict_row(model, row):\n    raw = row.get(\"size\")\n    if raw is None:\n        raise ValueError(\"missing value: size is required\")\n    value_raw = float(raw)\n    scaled = (value_raw - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ntry:\n    predict_row(bundle, {\"size\": None})\nexcept ValueError as err:\n    print(\"refused:\", err)\nprint(\"good row:\", predict_row(bundle, {\"size\": 4.0})[0])",
      "tip": "The row with size None is refused with the clear message \"missing value: size is required\". The good row still returns 18.6, and nothing crashes.",
      "output": "refused: missing value: size is required\ngood row: 18.6"
    },
    "task": "Make the same {{n:6}}-row {{v:bundle}} with unit {{s:\"dollars\"}}. Write {{fn:predict_row}} that refuses a missing size with {{fn:ValueError}} and message {{s:\"missing value: size is required\"}}. Catch it for size None and print the refusal, then print the good row answer for size {{n:2.0}}. {{out:refused: missing value: size is required\\ngood row: 10.57}}",
    "expected": "refused: missing value: size is required\ngood row: 10.57",
    "hint": "Use row.get to read size. Raise ValueError when it is None, and catch it around the bad call.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*missing value)(?=[\s\S]*(?:try|except))/,
      "message": "Refuse a missing size with ValueError and catch it."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "bad input at the door: text where a number belongs",
    "ref": {
      "title": "text instead of number",
      "text": "A caller may send text where a number belongs. float() raises an error on text, so catch it and raise a clear ValueError that names the bad value.",
      "code": "try:\n    number = float(raw)\nexcept (TypeError, ValueError):\n    raise ValueError(\"size must be a number, got: \" + repr(raw))",
      "line": "A caller may send text where a number belongs"
    },
    "lesson": {
      "lead": "Add a number check to the door. Send a row with text \"big\" for size inside try/except and print the clear refusal. Then send a good row to show the door still works.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling and fitted.",
        "Write predict_row(model, row): get raw = row.get(\"size\"), refuse None with ValueError, then try number = float(raw) and except (TypeError, ValueError) raise ValueError(\"size must be a number, got: \" + repr(raw)). Scale number and return the rounded value with unit.",
        "In try/except ValueError call predict_row(bundle, {\"size\": \"big\"}) and print \"refused:\", err. Print \"good row:\", predict_row(bundle, {\"size\": 4.0})[0]."
      ],
      "code": "import numpy as np\n\nskid = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nvan = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(skid.mean())\nstd = float(skid.std())\nxs = (skid - mean) / std\nslope = float(((xs - xs.mean()) * (van - van.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(van.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n}\ndef predict_row(model, row):\n    raw = row.get(\"size\")\n    if raw is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(raw)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(raw))\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ntry:\n    predict_row(bundle, {\"size\": \"big\"})\nexcept ValueError as err:\n    print(\"refused:\", err)\nprint(\"good row:\", predict_row(bundle, {\"size\": 4.0})[0])",
      "tip": "The text \"big\" is caught by float() and turned into the clear message \"size must be a number, got: 'big'\". The good row still returns 18.6, and nothing crashes.",
      "output": "refused: size must be a number, got: 'big'\ngood row: 18.6"
    },
    "task": "Make the same {{n:6}}-row {{v:bundle}} with unit {{s:\"dollars\"}}. Write {{fn:predict_row}} that refuses missing values and converts size with {{fn:float}}, raising {{fn:ValueError}} with message {{s:\"size must be a number, got: \"}} plus {{fn:repr}} for bad text. Catch size {{s:\"large\"}}, print the refusal, then print the good row answer for size {{n:2.0}}. {{out:refused: size must be a number, got: 'large'\\ngood row: 10.57}}",
    "expected": "refused: size must be a number, got: 'large'\ngood row: 10.57",
    "hint": "Wrap float(raw) in try/except TypeError and ValueError, then raise the clear ValueError message.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*float\s*\()(?=[\s\S]*ValueError)/,
      "message": "Convert size with float and refuse text with ValueError."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "bad input at the door: a value far outside the training range",
    "ref": {
      "title": "far outside range",
      "text": "A value far outside the training range can make a line guess wildly. Store the smallest and largest training values in the bundle.",
      "code": "if number < low or number > high:\n    raise ValueError(f\"size {number} is outside the training range {low} to {high}\")",
      "line": "A value far outside the training range can make a line guess wildly"
    },
    "lesson": {
      "lead": "Add a training-range check to the door. Send a row with size 500.0 inside try/except and print the clear refusal. Then send a good row to show the door still works.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling, fitted and range {\"min\": float(x.min()), \"max\": float(x.max())}.",
        "Write predict_row with missing and text checks, then set low = model[\"range\"][\"min\"] and high = model[\"range\"][\"max\"]. If number < low or number > high, raise ValueError(f\"size {number} is outside the training range {low} to {high}\"). Otherwise scale and return the rounded value with unit.",
        "In try/except ValueError call predict_row(bundle, {\"size\": 500.0}) and print \"refused:\", err. Print \"good row:\", predict_row(bundle, {\"size\": 4.0})[0]."
      ],
      "code": "import numpy as np\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\ntruck = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (truck - truck.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(truck.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n    \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n}\ndef predict_row(model, row):\n    my_parcel = row.get(\"size\")\n    if my_parcel is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(my_parcel)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(my_parcel))\n    low = model[\"range\"][\"min\"]\n    high = model[\"range\"][\"max\"]\n    if number < low or number > high:\n        raise ValueError(f\"size {number} is outside the training range {low} to {high}\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ntry:\n    predict_row(bundle, {\"size\": 500.0})\nexcept ValueError as err:\n    print(\"refused:\", err)\nprint(\"good row:\", predict_row(bundle, {\"size\": 4.0})[0])",
      "tip": "The size 500.0 is far outside the training range 1.0 to 6.0, so the door refuses it with a clear message. The good row still returns 18.6.",
      "output": "refused: size 500.0 is outside the training range 1.0 to 6.0\ngood row: 18.6"
    },
    "task": "Make the {{n:6}}-row {{v:bundle}} with unit {{s:\"dollars\"}} and training range min {{n:1.0}} and max {{n:6.0}}. Write {{fn:predict_row}} with missing, text and range checks that refuses size {{n:50.0}} with a training range {{fn:ValueError}}. Catch it, print the refusal, then print the good row answer for size {{n:2.0}}. {{out:refused: size 50.0 is outside the training range 1.0 to 6.0\\ngood row: 10.57}}",
    "expected": "refused: size 50.0 is outside the training range 1.0 to 6.0\ngood row: 10.57",
    "hint": "Check the number is inside the saved range before predicting. The refusal message names the number and the 1.0 to 6.0 range.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*range)(?=[\s\S]*ValueError)/,
      "message": "Check the saved training range and refuse a far outside size."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "range check: above the largest value the model saw",
    "ref": {
      "title": "range check",
      "text": "A line cannot see beyond the rows it learned from. If a row is above the largest size in the training data, refuse it and say why: an answer there would be a guess.",
      "code": "if number > high:\n    raise ValueError(f\"size {number} is above the largest size the model saw ({high}), so the answer would be a guess\")",
      "line": "A line cannot see beyond the rows it learned from"
    },
    "lesson": {
      "lead": "Add a range check to the door for rows above the largest training size. Send size 6.5 inside try/except and print the clear refusal that says why. Then send the boundary size 6.0 to show it is accepted.",
      "steps": [
        "Fit the 6-row line and build bundle with settings, scaling, fitted and range min and max from x.",
        "Write predict_row with missing, text and range checks. Set high = model[\"range\"][\"max\"]; if number > high raise ValueError(f\"size {number} is above the largest size the model saw ({high}), so the answer would be a guess\"). Then scale and return the rounded value with unit.",
        "In try/except ValueError call predict_row(bundle, {\"size\": 6.5}) and print \"refused:\", err. Print \"boundary row accepted:\", predict_row(bundle, {\"size\": 6.0})[0]."
      ],
      "code": "import numpy as np\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nmy_carton = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (my_carton - my_carton.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(my_carton.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n    \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n}\ndef predict_row(model, row):\n    my_crate = row.get(\"size\")\n    if my_crate is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(my_crate)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(my_crate))\n    high = model[\"range\"][\"max\"]\n    if number > high:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({high}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ntry:\n    predict_row(bundle, {\"size\": 6.5})\nexcept ValueError as err:\n    print(\"refused:\", err)\nprint(\"boundary row accepted:\", predict_row(bundle, {\"size\": 6.0})[0])",
      "tip": "Size 6.5 is above the largest training size 6.0, so the door refuses it and says the answer would be a guess. Size 6.0 is at the boundary and is accepted with answer 25.0.",
      "output": "refused: size 6.5 is above the largest size the model saw (6.0), so the answer would be a guess\nboundary row accepted: 25.0"
    },
    "task": "Use the same {{v:bundle}} with range min {{n:1.0}} and max {{n:6.0}}. Write {{fn:predict_row}} that refuses a size above the largest seen value {{n:6.0}} with {{fn:ValueError}} and accepts boundary values. Catch size {{n:8.0}}, print the refusal, then print the accepted boundary answer for size {{n:6.0}}. {{out:refused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\\nboundary row accepted: 23.71}}",
    "expected": "refused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\nboundary row accepted: 23.71",
    "hint": "A size above the range is refused. A size exactly equal to the maximum is accepted.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*above the largest size)(?=[\s\S]*ValueError)/,
      "message": "Refuse a size above the largest seen value and accept the boundary."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "parcel door with three refusals",
    "intro": "Build your own bundle and write a quote door that refuses missing, text and out-of-range rows.",
    "task": "Make your own {{v:km}} list of at least {{n:6}} increasing numbers and {{v:fare}} list of the same length. Pick your own unit word (like {{s:\"euros\"}}) and date text. Build a version {{n:2}} bundle with scaling, fitted line and range. Write {{fn:quote_row}} that accepts a dictionary row and raises {{fn:ValueError}} when distance is missing, is text, or is above the largest distance the model saw. Try three rows of your choice: one missing distance, one text distance and one number above your largest distance. Print each refusal, then print the quote for a distance inside your range with its unit. Choose your own values, rows and unit word.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+quote_row\s*\()(?=[\s\S]*float\s*\()(?=[\s\S]*raise\s+ValueError[\s\S]*raise\s+ValueError[\s\S]*raise\s+ValueError)/,
      "message": "Write quote_row with three ValueError checks: missing distance, text distance and above-range distance, then print each refusal and the quote."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a batch: predict every row and add an answers column",
    "ref": {
      "title": "batch predict",
      "text": "A new table can have many rows. Send every raw row through the same door, collect the answers, and add them as a new column.",
      "code": "df = pd.DataFrame({\"size\": [2.0, 3.5, 5.0]})\ndf[\"answer\"] = [predict_row(model, {\"size\": value})[0] for value in df[\"size\"]]",
      "line": "A new table can have many rows"
    },
    "lesson": {
      "lead": "Make a small new table with three sizes. Predict every row through the one door, add the answers as a new column, print the table, and count the rows answered.",
      "steps": [
        "Fit the 6-row line and build bundle with unit dollars, scaling, fitted and range min and max from x. Write predict_row with missing, text and above-largest checks.",
        "Make df = pd.DataFrame({\"size\": [2.0, 3.5, 5.0]}). Add df[\"answer\"] using a list of predict_row(bundle, {\"size\": value})[0] for value in df[\"size\"].",
        "Print df.to_string(index=False) and print \"rows answered:\", len(df)."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nx = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nmy_chest = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(x.mean())\nstd = float(x.std())\nxs = (x - mean) / std\nslope = float(((xs - xs.mean()) * (my_chest - my_chest.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(my_chest.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n    \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n}\ndef predict_row(model, row):\n    raw = row.get(\"size\")\n    if raw is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(raw)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(raw))\n    my_trunk = model[\"range\"][\"max\"]\n    if number > my_trunk:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({my_trunk}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ndf = pd.DataFrame({\"size\": [2.0, 3.5, 5.0]})\ndf[\"answer\"] = [predict_row(bundle, {\"size\": value})[0] for value in df[\"size\"]]\nprint(df.to_string(index=False))\nprint(\"rows answered:\", len(df))",
      "tip": "Every row goes through the same door. The answers are 12.2, 17.0 and 21.8 and land in a new answer column. All 3 rows were answered.",
      "output": " size  answer\n  2.0    12.2\n  3.5    17.0\n  5.0    21.8\nrows answered: 3"
    },
    "task": "Use the same {{n:6}}-row {{v:bundle}} as lesson {{n:10}}. Write {{fn:predict_row}} with missing, text and above-range checks. Make a table with size {{n:1.5}}, {{n:3.0}}, {{n:4.5}}, {{n:6.0}}, add an answer column from predict_row, print the table and the number of answered rows. {{out:size answer\\n1.5 8.93\\n3.0 13.86\\n4.5 18.79\\n6.0 23.71\\nrows answered: 4}}",
    "expected": "size answer\n1.5 8.93\n3.0 13.86\n4.5 18.79\n6.0 23.71\nrows answered: 4",
    "hint": "Apply predict_row to each size and keep the prediction value in the answer column.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*(?:DataFrame|df\[))(?=[\s\S]*answer)/,
      "message": "Predict every size and add the answer column."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "rows refused in the batch stay in a separate table",
    "ref": {
      "title": "refused rows table",
      "text": "A batch can hold bad rows. If a row is refused, keep it in a separate table with the reason.",
      "code": "try:\n    value, unit = predict_row(model, {\"size\": size})\n    answered.append({\"size\": size, \"answer\": value})\nexcept ValueError as err:\n    refused.append({\"size\": size, \"reason\": str(err)})",
      "line": "A batch can hold bad rows"
    },
    "lesson": {
      "lead": "Send a batch with good rows and bad rows through the door. Put the answered rows in one table and the refused rows in another table with the reason. Print both tables and their counts.",
      "steps": [
        "Fit the 6-row line and build bundle with unit dollars, scaling, fitted and range. Write predict_row with missing, text and above-largest checks.",
        "Set rows = [{\"size\": 2.0}, {\"size\": 9.0}, {\"size\": 4.0}, {\"size\": \"big\"}]. Loop over rows; in try call predict_row and append {\"size\": raw, \"answer\": value} to answered; in except ValueError append {\"size\": raw, \"reason\": str(err)} to refused.",
        "Build pd.DataFrame(answered) and pd.DataFrame(refused). Print \"answered rows:\", len(answered), the answered table, \"refused rows:\", len(refused), and the refused table with to_string(index=False)."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_pouch = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nmy_packet = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(my_pouch.mean())\nstd = float(my_pouch.std())\nxs = (my_pouch - mean) / std\nslope = float(((xs - xs.mean()) * (my_packet - my_packet.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(my_packet.mean() - slope * xs.mean())\nbundle = {\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n    \"range\": {\"min\": float(my_pouch.min()), \"max\": float(my_pouch.max())},\n}\ndef predict_row(model, row):\n    raw = row.get(\"size\")\n    if raw is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(raw)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(raw))\n    my_bundle = model[\"range\"][\"max\"]\n    if number > my_bundle:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({my_bundle}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\nrows = [{\"size\": 2.0}, {\"size\": 9.0}, {\"size\": 4.0}, {\"size\": \"big\"}]\nanswered = []\nrefused = []\nfor row in rows:\n    raw = row.get(\"size\")\n    try:\n        value, unit = predict_row(bundle, row)\n        answered.append({\"size\": raw, \"answer\": value})\n    except ValueError as err:\n        refused.append({\"size\": raw, \"reason\": str(err)})\nprint(\"answered rows:\", len(answered))\nprint(pd.DataFrame(answered).to_string(index=False))\nprint(\"refused rows:\", len(refused))\nprint(pd.DataFrame(refused).to_string(index=False))",
      "tip": "Two rows are answered and kept with their answers. Two rows are refused and kept in a separate table, each with its reason: one is above the largest size and one is text. Nothing disappears.",
      "output": "answered rows: 2\n size  answer\n  2.0    12.2\n  4.0    18.6\nrefused rows: 2\nsize                                                                                 reason\n 9.0 size 9.0 is above the largest size the model saw (6.0), so the answer would be a guess\n big                                                      size must be a number, got: 'big'"
    },
    "task": "Use the same {{n:6}}-row {{v:bundle}}. Write {{fn:predict_row}} with the three checks. Try rows with size {{n:1.5}}, {{n:7.5}} and {{n:3.0}}; keep accepted rows as size and answer and refused rows as size and reason. Print the answered count and table, then the refused count and table. {{out:answered rows: 2\\nsize answer\\n1.5 8.93\\n3.0 13.86\\nrefused rows: 1\\nsize reason\\n7.5 size 7.5 is above the largest size the model saw (6.0), so the answer would be a guess}}",
    "expected": "answered rows: 2\nsize answer\n1.5 8.93\n3.0 13.86\nrefused rows: 1\nsize reason\n7.5 size 7.5 is above the largest size the model saw (6.0), so the answer would be a guess",
    "hint": "Catch ValueError for the refused row and store str of the error as its reason.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*refused)(?=[\s\S]*reason)/,
      "message": "Keep accepted rows and refused rows with their reasons."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "one sentence with the answer and its gap",
    "ref": {
      "title": "one sentence answer",
      "text": "A number alone can be hard to use. Turn a prediction into one plain sentence with the price and the test error as a plus or minus gap.",
      "code": "return f\"The predicted price is ${value:.2f}, plus or minus ${model['test_error']:.2f}.\"",
      "line": "A number alone can be hard to use"
    },
    "lesson": {
      "lead": "Add a test error to the bundle, then write a sentence function that turns a row into one plain sentence with the price and a plus or minus gap. Print the sentence for one row.",
      "steps": [
        "Fit the 6-row line and build bundle with unit dollars, scaling, fitted, range and version 2. Score test_x = np.array([2.0, 4.5, 5.5]) with test_y = np.array([11.0, 19.0, 25.0]) using the fitted line and store bundle[\"test_error\"] = round(float(np.abs(preds - test_y).mean()), 2).",
        "Write predict_row(model, row) with missing, text and above-largest checks, and write sentence(model, row) that calls predict_row and returns f\"The predicted price is ${value:.2f}, plus or minus ${model['test_error']:.2f}.\".",
        "Print sentence(bundle, {\"size\": 4.0})."
      ],
      "code": "import numpy as np\n\nmy_roll = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nmy_reel = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nmean = float(my_roll.mean())\nstd = float(my_roll.std())\nxs = (my_roll - mean) / std\nslope = float(((xs - xs.mean()) * (my_reel - my_reel.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\nintercept = float(my_reel.mean() - slope * xs.mean())\ndef raw_predict(value):\n    return slope * ((value - mean) / std) + intercept\ntest_x = np.array([2.0, 4.5, 5.5])\ntest_y = np.array([11.0, 19.0, 25.0])\ntest_error = round(float(np.abs(np.array([raw_predict(v) for v in test_x]) - test_y).mean()), 2)\nbundle = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n    \"range\": {\"min\": float(my_roll.min()), \"max\": float(my_roll.max())},\n    \"test_error\": test_error,\n}\ndef predict_row(model, row):\n    my_spool = row.get(\"size\")\n    if my_spool is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(my_spool)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(my_spool))\n    my_drum = model[\"range\"][\"max\"]\n    if number > my_drum:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({my_drum}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ndef sentence(model, row):\n    value, unit = predict_row(model, row)\n    return f\"The predicted price is ${value:.2f}, plus or minus ${model['test_error']:.2f}.\"\nprint(sentence(bundle, {\"size\": 4.0}))",
      "tip": "The test error is 1.33. The sentence for size 4.0 reads: The predicted price is $18.60, plus or minus $1.33. A person can read the answer and its gap in one line.",
      "output": "The predicted price is $18.60, plus or minus $1.33."
    },
    "task": "Use the same {{n:6}}-row {{v:bundle}} with version {{n:2}}, unit {{s:\"dollars\"}}, scaling, fitted and range. Compute {{v:test_error}} on test sizes {{n:2.0}}, {{n:4.5}}, {{n:5.5}} against {{n:11.0}}, {{n:19.0}}, {{n:25.0}}, rounded to {{n:2}} decimals. Write a {{fn:sentence}} function that gives the predicted price and its gap in dollars with {{n:2}} decimals, then print it for size {{n:2.0}}. {{out:the predicted price is $10.57, plus or minus $1.19.}}",
    "expected": "the predicted price is $10.57, plus or minus $1.19.",
    "hint": "test_error is the mean absolute gap on the three test rows. Store it on the bundle before building the sentence.",
    "require": {
      "re": /(?=[\s\S]*test_error)(?=[\s\S]*def\s+sentence)(?=[\s\S]*plus or minus)/,
      "message": "Compute test_error and use it in the sentence with the gap."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "the error gap as an honest line",
    "ref": {
      "title": "honest gap line",
      "text": "Never show a single prediction as if it were exact. Always print the gap next to it.",
      "code": "if \"plus or minus\" not in line:\n    raise ValueError(\"do not show a single number without its gap\")",
      "line": "Never show a single prediction as if it were exact"
    },
    "lesson": {
      "lead": "Write an honest_line(value, gap) function that always includes the plus or minus gap. Catch a single-number line on purpose, then print the honest line for the row.",
      "steps": [
        "Set value = 18.6 and model = {\"version\": 2, \"test_error\": 1.33}.",
        "Write honest_line(value, gap) returning f\"Prediction: {value:.2f} dollars. Honest gap: plus or minus {gap:.2f} dollars.\"",
        "Set single = \"18.60 dollars\". In try, check if \"plus or minus\" not in single and raise ValueError(\"do not show a single number without its gap\"). In except ValueError print \"caught:\", err. Print \"honest line:\", honest_line(value, model[\"test_error\"])."
      ],
      "code": "value = 18.6\nmodel = {\"version\": 2, \"test_error\": 1.33}\ndef honest_line(value, gap):\n    return f\"Prediction: {value:.2f} dollars. Honest gap: plus or minus {gap:.2f} dollars.\"\nsingle = \"18.60 dollars\"\ntry:\n    if \"plus or minus\" not in single:\n        raise ValueError(\"do not show a single number without its gap\")\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"honest line:\", honest_line(value, model[\"test_error\"]))",
      "tip": "The single number is caught with the warning that a gap is missing. The honest line shows 18.60 dollars with a plus or minus gap of 1.33 dollars.",
      "output": "caught: do not show a single number without its gap\nhonest line: Prediction: 18.60 dollars. Honest gap: plus or minus 1.33 dollars."
    },
    "task": "Write {{fn:honest_line}} taking a prediction value and a gap, returning a sentence with both numbers rounded to {{n:2}} decimals and the words plus or minus, for example {{out:prediction: 12.5 dollars. honest gap: plus or minus 1.25 dollars.}}. Then assert that a single number without its gap raises {{fn:ValueError}} and catch it. Choose any sensible value and gap, call {{fn:honest_line}} and print the sentence.",
    "expected": "",
    "hint": "Use round(value, 2) and round(gap, 2) inside an f-string with plus or minus. Raise ValueError when the single line lacks the gap words.",
    "require": {
      "re": /def\s+honest_line\s*\([\s\S]*ValueError[\s\S]*print\s*\([\s\S]*honest_line\s*\(/,
      "message": "Write honest_line with rounding and the plus or minus words, raise ValueError for a line without the gap, and print your honest sentence."
    },
    "open": true
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a small report table",
    "ref": {
      "title": "report table",
      "text": "A small report tells the reader what model answered, how many rows it answered, the mean answer and the honest error gap.",
      "code": "report = pd.DataFrame([{\"model_version\": version, \"rows\": len(df), \"mean_answer\": mean_answer, \"error_gap\": gap}])",
      "line": "A small report tells the reader what model answered, how many rows it answered, the mean…"
    },
    "lesson": {
      "lead": "Predict a small batch, then build a one-row report table with the model version, number of rows, mean answer and error gap. Print the table.",
      "steps": [
        "Set model with version 2, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, and test_error 1.33.",
        "Make df with size [2.0, 3.5, 5.0]. Predict each row with (size - scaling mean) / scaling std scaled through fitted slope and intercept, round to 2, and put the values in df[\"answer\"].",
        "Build report = pd.DataFrame([{\"model_version\": model[\"version\"], \"rows\": len(df), \"mean_answer\": round(float(df[\"answer\"].mean()), 2), \"error_gap\": model[\"test_error\"]}]). Print report.to_string(index=False)."
      ],
      "code": "import pandas as pd\n\nmodel = {\n    \"version\": 2,\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"test_error\": 1.33,\n}\ndf = pd.DataFrame({\"size\": [2.0, 3.5, 5.0]})\ndf[\"answer\"] = [round(float(model[\"fitted\"][\"slope\"] * ((v - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]) + model[\"fitted\"][\"intercept\"]), 2) for v in df[\"size\"]]\nreport = pd.DataFrame([{\n    \"model_version\": model[\"version\"],\n    \"rows\": len(df),\n    \"mean_answer\": round(float(df[\"answer\"].mean()), 2),\n    \"error_gap\": model[\"test_error\"],\n}])\nprint(report.to_string(index=False))",
      "tip": "The report has one row: model version 2, 3 rows, mean answer 17.0 and error gap 1.33. Four fields tell the reader what the model answered and how honest the number is.",
      "output": " model_version  rows  mean_answer  error_gap\n             2     3         17.0       1.33"
    },
    "task": "Set {{v:model}} with version {{n:2}}, scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}}, and test_error {{n:1.19}}. Make a table with size {{n:1.5}}, {{n:3.0}}, {{n:4.5}}, {{n:6.0}}, add answer from the scaled line rounded to {{n:2}} decimals, build a one-row report with model version, row count, mean answer rounded to {{n:2}} decimals and error gap, and print the report table. {{out:model_version rows mean_answer error_gap\\n2 4 16.32 1.19}}",
    "expected": "model_version rows mean_answer error_gap\n2 4 16.32 1.19",
    "hint": "Build a one-row DataFrame with the four report fields, then print it with index=False.",
    "require": {
      "re": /(?=[\s\S]*DataFrame)(?=[\s\S]*model_version)(?=[\s\S]*error_gap)/,
      "message": "Build and print the one-row report table."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "batch quotes and refusal report",
    "intro": "Quote a small batch, keep refused rows apart and print a compact report table.",
    "task": "Fit a version {{n:2}} bundle for feature {{s:\"distance\"}} and unit {{s:\"euros\"}} on {{v:km}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}, {{n:10.0}}, {{n:12.0}}]) and {{v:fare}} = {{fn:np.array}}([{{n:14.0}}, {{n:19.0}}, {{n:25.0}}, {{n:30.0}}, {{n:36.0}}, {{n:41.0}}]); give the bundle test_error {{n:1.47}}. Write {{fn:quote_row}} with missing, text and above-range checks. Try distances {{n:3.0}}, {{n:15.0}} and {{n:5.0}}; collect answered rows with distance and quote, and refused rows with distance and reason. Print the answered count and table, the refused count and table, then a report table with model_version, rows_answered, mean_quote and error_gap: {{out:answered rows: 2\ndistance quote\n3.0 16.59\n5.0 22.04\nrefused rows: 1\ndistance reason\n15.0 distance 15.0 is above the largest distance the model saw (12.0)\nmodel_version rows_answered mean_quote error_gap\n2 2 19.31 1.47}}",
    "expected": "answered rows: 2\ndistance quote\n3.0 16.59\n5.0 22.04\nrefused rows: 1\ndistance reason\n15.0 distance 15.0 is above the largest distance the model saw (12.0)\nmodel_version rows_answered mean_quote error_gap\n2 2 19.31 1.47",
    "require": {
      "re": /(?=[\s\S]*def\s+quote_row)(?=[\s\S]*refused)(?=[\s\S]*DataFrame)(?=[\s\S]*error_gap)/,
      "message": "Separate answered and refused rows, then print the report table."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "write the report to text and JSON, then read it back",
    "ref": {
      "title": "report files",
      "text": "A report can live in two files: plain text for people and JSON for programs. Write the same report to both files, then read both back and check that the values match.",
      "code": "with open(\"ship_report.txt\", \"w\") as my_keg:\n    my_keg.write(text)\nwith open(\"ship_report.json\", \"w\") as my_keg:\n    json.dump(report, my_keg)",
      "line": "A report can live in two files: plain text for people and JSON for programs"
    },
    "lesson": {
      "lead": "Build a small report dict, write it to a text file and a JSON file, read both back, and check that the report values match.",
      "steps": [
        "Set report = {\"model_version\": 2, \"rows\": 3, \"mean_answer\": 17.0, \"error_gap\": 1.33}.",
        "Set text = \"model version 2\nrows 3\nmean answer 17.0\nerror gap 1.33\n\" with 4 lines. Save text to ship_report.txt and json.dump(report) to ship_report.json.",
        "Read ship_report.txt into txt and ship_report.json into back with json.load. Print \"text file starts:\", txt.splitlines()[0], \"json read back:\", back, and \"reports match:\", back[\"rows\"] == report[\"rows\"] and back[\"mean_answer\"] == report[\"mean_answer\"]."
      ],
      "code": "import json\n\nreport = {\"model_version\": 2, \"rows\": 3, \"mean_answer\": 17.0, \"error_gap\": 1.33}\ntext = (\"model version \" + str(report[\"model_version\"]) + \"\\n\"\n        + \"rows \" + str(report[\"rows\"]) + \"\\n\"\n        + \"mean answer \" + str(report[\"mean_answer\"]) + \"\\n\"\n        + \"error gap \" + str(report[\"error_gap\"]) + \"\\n\")\nwith open(\"ship_report.txt\", \"w\") as my_barrel:\n    my_barrel.write(text)\nwith open(\"ship_report.json\", \"w\") as my_barrel:\n    json.dump(report, my_barrel)\nwith open(\"ship_report.txt\") as my_barrel:\n    txt = my_barrel.read()\nwith open(\"ship_report.json\") as my_barrel:\n    back = json.load(my_barrel)\nprint(\"text file starts:\", txt.splitlines()[0])\nprint(\"json read back:\", back)\nprint(\"reports match:\", back[\"rows\"] == report[\"rows\"] and back[\"mean_answer\"] == report[\"mean_answer\"])",
      "tip": "The text file starts with model version 2 and the JSON file reads back as the same report dict. The values match, so people and programs can both read the report.",
      "output": "text file starts: model version 2\njson read back: {'model_version': 2, 'rows': 3, 'mean_answer': 17.0, 'error_gap': 1.33}\nreports match: True"
    },
    "task": "Set {{v:report}} with model version {{n:2}}, rows {{n:4}}, mean answer {{n:16.32}} and error gap {{n:1.19}}. Build text with lines model version, rows, mean answer and error gap. Write the text to ship_report_task.txt and the dict to ship_report_task.json, read both back, and print the first text line, the JSON dict and whether the values match. {{out:text file starts: model version 2\\njson read back: {'model_version': 2, 'rows': 4, 'mean_answer': 16.32, 'error_gap': 1.19}\\nreports match: true}}",
    "expected": "text file starts: model version 2\njson read back: {'model_version': 2, 'rows': 4, 'mean_answer': 16.32, 'error_gap': 1.19}\nreports match: true",
    "hint": "Read the text file and split it into lines for the first line. Compare the loaded dict's rows and mean answer.",
    "require": {
      "re": /(?=[\s\S]*\.txt)(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)/,
      "message": "Write the report as text and JSON and read both back."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "repeat your own door check",
    "ref": {
      "title": "repeat check",
      "text": "A safe model gives the same answers when the same rows go through the door again. Run the batch twice and compare the two answer lists with ==.",
      "code": "first = batch_predict(model, sizes)\nsecond = batch_predict(model, sizes)\nprint(\"repeat check:\", first == second)",
      "line": "A safe model gives the same answers when the same rows go through the door again"
    },
    "lesson": {
      "lead": "Run the same batch through the door twice on the same rows. Print both answer lists and check that the second run matches the first.",
      "steps": [
        "Set model with scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, and range min 1.0 and max 6.0.",
        "Write batch_predict(model, sizes) that returns a list of round(float(slope * ((value - mean) / std) + intercept), 2) for each value in sizes.",
        "Set sizes = [2.0, 3.5, 5.0], first = batch_predict(model, sizes), second = batch_predict(model, sizes). Print \"first run:\", first, \"second run:\", second, and \"repeat check:\", first == second."
      ],
      "code": "model = {\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\ndef batch_predict(model, sizes):\n    answers = []\n    for value in sizes:\n        scaled = (value - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n        number = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n        answers.append(round(float(number), 2))\n    return answers\nsizes = [2.0, 3.5, 5.0]\nfirst = batch_predict(model, sizes)\nsecond = batch_predict(model, sizes)\nprint(\"first run:\", first)\nprint(\"second run:\", second)\nprint(\"repeat check:\", first == second)",
      "tip": "Both runs give [12.2, 17.0, 21.8], so the repeat check is True. The same rows always get the same answers.",
      "output": "first run: [12.2, 17.0, 21.8]\nsecond run: [12.2, 17.0, 21.8]\nrepeat check: True"
    },
    "task": "Set {{v:model}} with your own scaling mean, std, fitted slope, intercept and range. Write {{fn:batch_predict}} that quotes a list of sizes and refuses a value outside the range with {{fn:ValueError}}. Choose at least three sizes inside the range, run {{fn:batch_predict}} twice on the same list, and print both lists plus whether the runs agree. End with one sentence of your own that says why a repeat check matters.",
    "expected": "",
    "hint": "Pick at least three sizes inside your range, call batch_predict twice, and compare the two lists with ==.",
    "intro": "Choose your own sizes and model numbers, run the same batch twice and show that the answers agree.",
    "open": true
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a sample of new rows saved ahead as a fixed check",
    "ref": {
      "title": "fixed sample check",
      "text": "Save a small sample of new rows and their known answers ahead of time. After any change, run the model on that saved sample and compare.",
      "code": "if max(gaps) > 0.01:\n    raise ValueError(\"sample check failed\")",
      "line": "Save a small sample of new rows and their known answers ahead of time"
    },
    "lesson": {
      "lead": "Save a small sample of new rows with their expected answers to a JSON file. Write a check_sample function that loads the sample and fails when a prediction is too far off. Run it on the good model, then on a broken copy inside try/except and show the broken change is caught.",
      "steps": [
        "Set model with scaling mean 3.5, std 1.707825127659933, fitted slope 5.465040408511786, intercept 17.0, range min 1.0 and max 6.0.",
        "Set sample = [{\"size\": 2.0, \"expected\": 12.2}, {\"size\": 4.0, \"expected\": 18.6}, {\"size\": 6.0, \"expected\": 25.0}] and save it to ship_sample.json with json.dump.",
        "Write check_sample(model, path): load sample with json.load, predict each size with scaling and fitted values, compute gaps = np.abs(preds - expected). If max(gaps) > 0.01 raise ValueError(\"sample check failed\"), else return float(np.mean(gaps)). Print the saved line, sample rows, gap to 4 decimals, and sample check passed True. Then make broken = json.loads(json.dumps(model)), multiply broken fitted slope by 1.1, call check_sample inside try/except ValueError and print \"broken change caught:\", err."
      ],
      "code": "import json\nimport numpy as np\n\nmodel = {\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\nsample = [{\"size\": 2.0, \"expected\": 12.2}, {\"size\": 4.0, \"expected\": 18.6}, {\"size\": 6.0, \"expected\": 25.0}]\nwith open(\"ship_sample.json\", \"w\") as my_jar:\n    json.dump(sample, my_jar)\ndef check_sample(model, path):\n    with open(path) as my_jar:\n        rows = json.load(my_jar)\n    preds = []\n    expected = []\n    for row in rows:\n        scaled = (row[\"size\"] - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n        preds.append(model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"])\n        expected.append(row[\"expected\"])\n    gaps = np.abs(np.array(preds) - np.array(expected))\n    if float(gaps.max()) > 0.01:\n        raise ValueError(\"sample check failed\")\n    return float(gaps.mean())\nprint(\"saved ship_sample.json\")\nprint(\"sample rows:\", len(sample))\ngap = check_sample(model, \"ship_sample.json\")\nprint(\"sample check gap:\", round(gap, 4))\nprint(\"sample check passed: True\")\nbroken = json.loads(json.dumps(model))\nbroken[\"fitted\"][\"slope\"] = broken[\"fitted\"][\"slope\"] * 1.1\ntry:\n    check_sample(broken, \"ship_sample.json\")\nexcept ValueError as err:\n    print(\"broken change caught:\", err)",
      "tip": "The fixed sample is saved with 3 rows and known answers. The good model passes with a tiny gap. The broken copy fails the sample check, so the error is caught and the broken change does not slip through.",
      "output": "saved ship_sample.json\nsample rows: 3\nsample check gap: 0.0\nsample check passed: True\nbroken change caught: sample check failed"
    },
    "task": "Set {{v:model}} with scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}} and range {{n:1.0}} to {{n:6.0}}. Save sample rows for sizes {{n:1.5}}, {{n:3.0}}, {{n:4.5}}, {{n:6.0}} with expected answers {{n:8.93}}, {{n:13.86}}, {{n:18.79}}, {{n:23.71}} to ship_sample_task.json. Write {{fn:check_sample}} with absolute gaps that raises {{fn:ValueError}} with message {{s:\"sample check failed\"}} when the largest gap is over {{n:0.01}}. Print saved line, sample row count, gap rounded to {{n:4}} decimals and passed line. Then break a copy by multiplying the slope by {{n:1.1}}, call {{fn:check_sample}}, catch the error and print the caught line. {{out:saved ship_sample_task.json\\nsample rows: 4\\nsample check gap: 0.0032\\nsample check passed: true\\nbroken change caught: sample check failed}}",
    "expected": "saved ship_sample_task.json\nsample rows: 4\nsample check gap: 0.0032\nsample check passed: true\nbroken change caught: sample check failed",
    "hint": "The largest gap is 0.0032, so the sample passes. The broken slope gives a much larger gap and raises the sample check error.",
    "require": {
      "re": /(?=[\s\S]*def\s+check_sample)(?=[\s\S]*json\.dump)(?=[\s\S]*sample check failed)/,
      "message": "Save the sample, check absolute gaps, and catch the broken copy."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "test the door with Testing patterns: a good row and a refused row",
    "ref": {
      "title": "door tests",
      "text": "Use the Testing patterns: check a fixed good row with an assert, then check a refused row with an assert on its message.",
      "code": "assert abs(value - 18.6) < 0.01\ntry:\n    predict_row(model, {\"size\": 9.0})\nexcept ValueError as err:\n    assert \"above the largest size\" in str(err)",
      "line": "Use the Testing patterns: check a fixed good row with an assert, then check a refused row with…"
    },
    "lesson": {
      "lead": "Write a door test with asserts: one good row must give the expected answer and unit, and one refused row must raise ValueError with the range reason. Print the pass lines when the test finishes.",
      "steps": [
        "Set model with settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0. Write predict_row with missing, text and above-largest checks.",
        "Write test_door(): call predict_row(model, {\"size\": 4.0}), assert abs(value - 18.6) < 0.01 and assert unit == \"dollars\". Then try predict_row(model, {\"size\": 9.0}) inside try/except ValueError, assert \"above the largest size\" in str(err), and use else: raise AssertionError(\"range check did not refuse\"). Print \"good row test: pass\" and \"refused row test: pass\".",
        "Call test_door() and print \"door tests: pass\"."
      ],
      "code": "model = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\ndef predict_row(model, row):\n    my_vase = row.get(\"size\")\n    if my_vase is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(my_vase)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(my_vase))\n    my_urn = model[\"range\"][\"max\"]\n    if number > my_urn:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({my_urn}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ndef test_door():\n    value, unit = predict_row(model, {\"size\": 4.0})\n    assert abs(value - 18.6) < 0.01\n    assert unit == \"dollars\"\n    print(\"good row test: pass\")\n    try:\n        predict_row(model, {\"size\": 9.0})\n    except ValueError as err:\n        assert \"above the largest size\" in str(err)\n    else:\n        raise AssertionError(\"range check did not refuse\")\n    print(\"refused row test: pass\")\ntest_door()\nprint(\"door tests: pass\")",
      "tip": "The good row test checks the answer 18.6 and unit dollars. The refused row test checks that size 9.0 raises the range error. Both tests pass.",
      "output": "good row test: pass\nrefused row test: pass\ndoor tests: pass"
    },
    "task": "Set {{v:model}} with unit {{s:\"dollars\"}}, scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}} and range {{n:1.0}} to {{n:6.0}}. Write {{fn:predict_row}} with the three checks and a {{fn:test_door}} function that asserts a good size {{n:2.0}} gives {{n:10.57}} dollars and that size {{n:8.0}} raises {{fn:ValueError}} mentioning above the largest size. Print both test pass lines, call {{fn:test_door}}, then print the door tests pass line. {{out:good row test: pass\\nrefused row test: pass\\ndoor tests: pass}}",
    "expected": "good row test: pass\nrefused row test: pass\ndoor tests: pass",
    "hint": "Use assert for the good value and for the range error. The else branch raises AssertionError if no refusal happened.",
    "require": {
      "re": /(?=[\s\S]*def\s+test_door)(?=[\s\S]*assert)(?=[\s\S]*ValueError)/,
      "message": "Test a good row and a refused row with assert."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "test a batch with one bad row inside",
    "ref": {
      "title": "batch test",
      "text": "Test a batch that mixes good rows with one bad row. The test asserts that the answered table has the good rows, the refused table has the bad row, and the reason names the range.",
      "code": "assert len(answered) == 2\nassert len(refused) == 1\nassert \"above the largest size\" in refused.iloc[0][\"reason\"]",
      "line": "Test a batch that mixes good rows with one bad row"
    },
    "lesson": {
      "lead": "Write a batch function that returns answered and refused tables. Test it on a batch with one bad row inside using asserts, and print the counts and the pass line.",
      "steps": [
        "Set model with settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786, intercept 17.0, range min 1.0 and max 6.0. Write predict_row with missing, text and above-largest checks.",
        "Write run_batch(model, rows) that loops over sizes, appends good rows to answered as {\"size\": size, \"answer\": value} and bad rows to refused as {\"size\": size, \"reason\": str(err)}, and returns pd.DataFrame(answered), pd.DataFrame(refused).",
        "Write test_batch(): call run_batch(model, [2.0, 9.0, 4.0]), assert len(answered) == 2, assert len(refused) == 1, assert \"above the largest size\" in refused.iloc[0][\"reason\"]. Print \"batch answered:\", len(answered), \"batch refused:\", len(refused), and after calling test_batch() print \"batch test: pass\"."
      ],
      "code": "import pandas as pd\n\nmodel = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\ndef predict_row(model, row):\n    my_tray = row.get(\"size\")\n    if my_tray is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(my_tray)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(my_tray))\n    my_basket = model[\"range\"][\"max\"]\n    if number > my_basket:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({my_basket}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\ndef run_batch(model, rows):\n    answered = []\n    refused = []\n    for size in rows:\n        try:\n            value, unit = predict_row(model, {\"size\": size})\n            answered.append({\"size\": size, \"answer\": value})\n        except ValueError as err:\n            refused.append({\"size\": size, \"reason\": str(err)})\n    return pd.DataFrame(answered), pd.DataFrame(refused)\ndef test_batch():\n    answered, refused = run_batch(model, [2.0, 9.0, 4.0])\n    assert len(answered) == 2\n    assert len(refused) == 1\n    assert \"above the largest size\" in refused.iloc[0][\"reason\"]\n    print(\"batch answered:\", len(answered))\n    print(\"batch refused:\", len(refused))\ntest_batch()\nprint(\"batch test: pass\")",
      "tip": "The batch has 2 good rows and 1 bad row. The asserts check both tables and the range reason. All checks pass, so the batch test passes.",
      "output": "batch answered: 2\nbatch refused: 1\nbatch test: pass"
    },
    "task": "Set the same {{v:model}} as lesson {{n:22}}. Write {{fn:predict_row}} and {{fn:run_batch}} returning answered and refused tables. Write a {{fn:test_batch}} function that runs sizes {{n:1.5}}, {{n:7.5}} and {{n:3.0}} and asserts two answered, one refused, and the refused reason mentions above the largest size. Print answered and refused counts, call {{fn:test_batch}}, and print the batch test pass line. {{out:batch answered: 2\\nbatch refused: 1\\nbatch test: pass}}",
    "expected": "batch answered: 2\nbatch refused: 1\nbatch test: pass",
    "hint": "Run the batch first, then assert the two table lengths and the refused reason text.",
    "require": {
      "re": /(?=[\s\S]*def\s+run_batch)(?=[\s\S]*def\s+test_batch)(?=[\s\S]*assert)/,
      "message": "Run a batch with one bad row and test its counts and reason."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "kiosk sample and saved report",
    "intro": "Save a fixed sample ahead, check it, repeat a batch and read a saved report record back from JSON.",
    "task": "Fit a version {{n:2}} bundle for feature {{s:\"distance\"}} and unit {{s:\"euros\"}} on {{v:km}} = {{fn:np.array}}([{{n:1.0}}, {{n:3.0}}, {{n:5.0}}, {{n:7.0}}, {{n:9.0}}]) and {{v:fare}} = {{fn:np.array}}([{{n:9.0}}, {{n:14.0}}, {{n:20.0}}, {{n:24.0}}, {{n:30.0}}]); give it test_error {{n:1.12}}. Write {{fn:quote_row}}, {{fn:batch_quotes}} and {{fn:check_sample}}. Save sample rows for distances {{n:2.0}}, {{n:5.0}}, {{n:8.0}} with expected quotes {{n:11.6}}, {{n:19.4}}, {{n:27.2}} to {{s:\"kiosk_sample.json\"}}, then check it. Run {{fn:batch_quotes}} twice on those three distances and print the repeat check. Build a one-row report table with model_version, rows, mean_quote and error_gap and print it. Save that record as JSON to {{s:\"kiosk_report.json\"}}, read it back and print its rows value: {{out:sample check passed: true\nrepeat check: true\nmodel_version rows mean_quote error_gap\n2 3 19.4 1.12\njson report rows: 3}}",
    "expected": "sample check passed: true\nrepeat check: true\nmodel_version rows mean_quote error_gap\n2 3 19.4 1.12\njson report rows: 3",
    "require": {
      "re": /(?=[\s\S]*def\s+check_sample)(?=[\s\S]*def\s+batch_quotes)(?=[\s\S]*(?:first == second|repeat))(?=[\s\S]*json\.dump)/,
      "message": "Save and check the sample, repeat the batch, and save the report JSON."
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a change to the model: retrain on newer rows",
    "ref": {
      "title": "retrain newer rows",
      "text": "A model can change when new rows arrive. Retrain on the newer rows and keep the fits in a new bundle with a new version and date.",
      "code": "newer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\nprint(\"new version:\", newer[\"version\"], \"rows:\", len(new_x))",
      "line": "A model can change when new rows arrive"
    },
    "lesson": {
      "lead": "Fit an old version on six rows, then retrain on newer rows that add four more. Print both versions and their fitted slope and intercept, and show that the new slope changed.",
      "steps": [
        "Make old_x = np.arange(1.0, 7.0) with old_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0]) and new_x = np.arange(1.0, 11.0) with new_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0]).",
        "Write fit_bundle(x, y, version, date) that scales x with its mean and std, fits slope and intercept on scaled x, and returns version, date, settings with unit dollars, scaling, fitted and range min and max.",
        "Set old = fit_bundle(old_x, old_y, 2, \"2026-12-15\") and newer = fit_bundle(new_x, new_y, 3, \"2026-12-16\"). Print old and new versions, slope and intercept rounded to 4, \"new rows:\", len(new_x), and \"new slope changed:\", old[\"fitted\"][\"slope\"] != newer[\"fitted\"][\"slope\"]."
      ],
      "code": "import numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nnew_x = np.arange(1.0, 11.0)\nnew_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\nprint(\"old version:\", old[\"version\"], \"slope:\", round(old[\"fitted\"][\"slope\"], 4), \"intercept:\", round(old[\"fitted\"][\"intercept\"], 4))\nprint(\"new version:\", newer[\"version\"], \"slope:\", round(newer[\"fitted\"][\"slope\"], 4), \"intercept:\", round(newer[\"fitted\"][\"intercept\"], 4))\nprint(\"new rows:\", len(new_x))\nprint(\"new slope changed:\", old[\"fitted\"][\"slope\"] != newer[\"fitted\"][\"slope\"])",
      "tip": "The old version is version 2. The newer version is version 3 with 10 rows and a new date. The new slope differs from the old slope, so the model changed when it learned from newer rows.",
      "output": "old version: 2 slope: 5.465 intercept: 17.0\nnew version: 3 slope: 8.9476 intercept: 23.2\nnew rows: 10\nnew slope changed: True"
    },
    "task": "Make {{v:old_x}} = {{n:1.0}} to {{n:6.0}} with {{v:old_y}} = {{n:7.0}}, {{n:11.0}}, {{n:14.0}}, {{n:17.0}}, {{n:20.0}}, {{n:24.0}}, and {{v:new_x}} = {{n:1.0}} to {{n:8.0}} with {{v:new_y}} also holding {{n:26.0}} and {{n:29.0}}. Write {{fn:fit_bundle}} with version and date, fit version {{n:2}} dated {{s:\"2026-12-15\"}} on old and version {{n:3}} dated {{s:\"2026-12-16\"}} on new, and print each version, slope and intercept rounded to {{n:4}} decimals, the new row count and whether the slope changed. {{out:old version: 2 slope: 5.6114 intercept: 15.5\\nnew version: 3 slope: 7.1466 intercept: 18.5\\nnew rows: 8\\nnew slope changed: true}}",
    "expected": "old version: 2 slope: 5.6114 intercept: 15.5\nnew version: 3 slope: 7.1466 intercept: 18.5\nnew rows: 8\nnew slope changed: true",
    "hint": "fit_bundle scales the x values and stores version, date, settings, scaling and fitted. More rows change the line.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*version)(?=[\s\S]*date)/,
      "message": "Fit both versions with fit_bundle and compare their slopes."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "save the new version as its own file",
    "ref": {
      "title": "save new version",
      "text": "Save each version in its own file, named by version. The old file stays untouched and the new version gets a new name, a new version number and a new date.",
      "code": "with open(\"ship_v3.json\", \"w\") as main_parcel:\n    json.dump(newer, main_parcel)",
      "line": "Save each version in its own file, named by version"
    },
    "lesson": {
      "lead": "Fit an old version and a newer version on newer rows. Save each bundle in its own JSON file and load both back. Print the two file names, versions and the new date.",
      "steps": [
        "Use the demo old_x, old_y, new_x and new_y arrays and write fit_bundle(x, y, version, date) as in the previous lesson.",
        "Set old = fit_bundle(old_x, old_y, 2, \"2026-12-15\") and newer = fit_bundle(new_x, new_y, 3, \"2026-12-16\"). Save old to ship_v2.json and newer to ship_v3.json with json.dump.",
        "Load both files with json.load. Print \"saved ship_v2.json\", \"saved ship_v3.json\", \"old version:\", loaded_old[\"version\"], \"new version:\", loaded_new[\"version\"], and \"new date:\", loaded_new[\"date\"]."
      ],
      "code": "import json\nimport numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nnew_x = np.arange(1.0, 11.0)\nnew_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\nwith open(\"ship_v2.json\", \"w\") as my_van:\n    json.dump(old, my_van)\nwith open(\"ship_v3.json\", \"w\") as my_van:\n    json.dump(newer, my_van)\nwith open(\"ship_v2.json\") as my_van:\n    loaded_old = json.load(my_van)\nwith open(\"ship_v3.json\") as my_van:\n    loaded_new = json.load(my_van)\nprint(\"saved ship_v2.json\")\nprint(\"saved ship_v3.json\")\nprint(\"old version:\", loaded_old[\"version\"])\nprint(\"new version:\", loaded_new[\"version\"])\nprint(\"new date:\", loaded_new[\"date\"])",
      "tip": "The old model is saved as ship_v2.json with version 2. The new model is saved as ship_v3.json with version 3 and date 2026-12-16. Both files load back cleanly.",
      "output": "saved ship_v2.json\nsaved ship_v3.json\nold version: 2\nnew version: 3\nnew date: 2026-12-16"
    },
    "task": "Use the same {{v:old_x}}, {{v:old_y}}, {{v:new_x}}, {{v:new_y}} and {{fn:fit_bundle}}. Save the version {{n:2}} bundle to ship_task_v{{n:2}}.json and version {{n:3}} to ship_task_v{{n:3}}.json, load both back and print both saved lines, both versions and the new date. {{out:saved ship_task_v2.json\\nsaved ship_task_v3.json\\nold version: 2\\nnew version: 3\\nnew date: 2026-12-16}}",
    "expected": "saved ship_task_v2.json\nsaved ship_task_v3.json\nold version: 2\nnew version: 3\nnew date: 2026-12-16",
    "hint": "Save each bundle to its own file, then load both files and read their version and date fields.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)/,
      "message": "Save both version files and load them back."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "compare both versions on the sample and keep the better one",
    "ref": {
      "title": "compare versions",
      "text": "A new version is not better just because its number is higher. Score both versions on the same sample rows and keep the one with the lower error.",
      "code": "old_mae = np.abs(old_preds - sample_y).mean()\nnew_mae = np.abs(new_preds - sample_y).mean()\nchosen = newer if new_mae < old_mae else old",
      "line": "A new version is not better just because its number is higher"
    },
    "lesson": {
      "lead": "Fit an old version and a newer version, score both on the same sample rows, and keep the version with the lower sample MAE. Print both MAEs, the chosen version and the sample size.",
      "steps": [
        "Write fit_bundle(x, y, version, date) and fit old = fit_bundle(old_x, old_y, 2, \"2026-12-15\") and newer = fit_bundle(new_x, new_y, 3, \"2026-12-16\") using the demo arrays: old_x = np.arange(1.0, 7.0), old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0], new_x = np.arange(1.0, 11.0), new_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0].",
        "Set sample_x = np.array([2.5, 4.5, 5.5, 8.5]) and sample_y = np.array([13.9, 20.1, 23.2, 32.6]). Write predict_values(model, xs) using scaling and fitted values. Compute old_mae = float(np.abs(predict_values(old, sample_x) - sample_y).mean()) and new_mae the same way for newer.",
        "Set chosen = newer if new_mae < old_mae else old. Print \"old version sample MAE:\", round(old_mae, 2), \"new version sample MAE:\", round(new_mae, 2), \"keep version:\", chosen[\"version\"], and \"sample rows:\", len(sample_x)."
      ],
      "code": "import numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nnew_x = np.arange(1.0, 11.0)\nnew_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\ndef predict_values(model, xs):\n    scaled = (np.asarray(xs, dtype=float) - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    return model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\nsample_x = np.array([2.5, 4.5, 5.5, 8.5])\nsample_y = np.array([13.9, 20.1, 23.2, 32.6])\nold_mae = float(np.abs(predict_values(old, sample_x) - sample_y).mean())\nnew_mae = float(np.abs(predict_values(newer, sample_x) - sample_y).mean())\nchosen = newer if new_mae < old_mae else old\nprint(\"old version sample MAE:\", round(old_mae, 2))\nprint(\"new version sample MAE:\", round(new_mae, 2))\nprint(\"keep version:\", chosen[\"version\"])\nprint(\"sample rows:\", len(sample_x))",
      "tip": "On the same 4 sample rows the old version has MAE 0.2 and the new version has MAE 0.03. The new version is better, so version 3 is kept.",
      "output": "old version sample MAE: 0.2\nnew version sample MAE: 0.03\nkeep version: 3\nsample rows: 4"
    },
    "task": "Use the same old and new data and {{fn:fit_bundle}}. Fit versions {{n:2}} and {{n:3}}, predict sample sizes {{n:2.0}}, {{n:3.5}}, {{n:4.5}}, {{n:5.5}} against {{n:10.7}}, {{n:15.4}}, {{n:18.5}}, {{n:21.6}}, and pick the bundle with lower sample MAE. Print each version's MAE rounded to {{n:2}} decimals, the kept version and sample row count. {{out:old version sample mae: 0.25\\nnew version sample mae: 0.01\\nkeep version: 3\\nsample rows: 4}}",
    "expected": "old version sample mae: 0.25\nnew version sample mae: 0.01\nkeep version: 3\nsample rows: 4",
    "hint": "Write predict_values using scaling and fitted values. Compute the absolute gaps and average them for each version.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*def\s+predict_values)(?=[\s\S]*(?:mae|mean\s*\())/,
      "message": "Score both versions on the sample and keep the lower MAE."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "keep the old version: two files and a live pointer",
    "ref": {
      "title": "keep old version",
      "text": "Keep the old file when a new version arrives. Save both versions in files named by version, and keep one small pointer file that says which file is live.",
      "code": "live = {\"file\": \"ship_keep_v3.json\", \"version\": 3}\nwith open(\"ship_live.json\", \"w\") as main_packet:\n    json.dump(live, main_packet)",
      "line": "Keep the old file when a new version arrives"
    },
    "lesson": {
      "lead": "Save an old version file and a new version file, then write a live pointer file that names the live version. Read the pointer and load the live model. Print the two kept files, the live file and the live version.",
      "steps": [
        "Write fit_bundle(x, y, version, date) and fit old = fit_bundle(old_x, old_y, 2, \"2026-12-15\") and newer = fit_bundle(new_x, new_y, 3, \"2026-12-16\") using old_x = np.arange(1.0, 7.0), old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0], new_x = np.arange(1.0, 11.0), new_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0].",
        "Save old to ship_keep_v2.json and newer to ship_keep_v3.json with json.dump. Save live = {\"file\": \"ship_keep_v3.json\", \"version\": 3} to ship_live.json with json.dump.",
        "Load ship_live.json into live with json.load, then load ship_live.json[\"file\"] into live_model with json.load. Print \"files kept: ship_keep_v2.json ship_keep_v3.json\", \"live points to:\", live[\"file\"], \"live version:\", live_model[\"version\"], and \"old version kept: True\"."
      ],
      "code": "import json\nimport numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nnew_x = np.arange(1.0, 11.0)\nnew_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\nwith open(\"ship_keep_v2.json\", \"w\") as main_sack:\n    json.dump(old, main_sack)\nwith open(\"ship_keep_v3.json\", \"w\") as main_sack:\n    json.dump(newer, main_sack)\nlive = {\"file\": \"ship_keep_v3.json\", \"version\": 3}\nwith open(\"ship_live.json\", \"w\") as main_sack:\n    json.dump(live, main_sack)\nwith open(\"ship_live.json\") as main_sack:\n    live = json.load(main_sack)\nwith open(live[\"file\"]) as main_sack:\n    live_model = json.load(main_sack)\nprint(\"files kept: ship_keep_v2.json ship_keep_v3.json\")\nprint(\"live points to:\", live[\"file\"])\nprint(\"live version:\", live_model[\"version\"])\nprint(\"old version kept: True\")",
      "tip": "Both files are kept: ship_keep_v2.json and ship_keep_v3.json. The live pointer names ship_keep_v3.json, so the live version is 3 and the old version stays ready.",
      "output": "files kept: ship_keep_v2.json ship_keep_v3.json\nlive points to: ship_keep_v3.json\nlive version: 3\nold version kept: True"
    },
    "task": "Use the same old and new data and {{fn:fit_bundle}}. Save version {{n:2}} and version {{n:3}} to ship_task_keep_v{{n:2}}.json and ship_task_keep_v{{n:3}}.json, save a live pointer to the version {{n:3}} file as ship_task_live.json, load pointer and live model, and print the kept file names, live file, live version and that the old version is kept. {{out:files kept: ship_task_keep_v2.json ship_task_keep_v3.json\\nlive points to: ship_task_keep_v3.json\\nlive version: 3\\nold version kept: true}}",
    "expected": "files kept: ship_task_keep_v2.json ship_task_keep_v3.json\nlive points to: ship_task_keep_v3.json\nlive version: 3\nold version kept: true",
    "hint": "Keep both version files. The live file is a small dict with file and version, pointing at the current copy.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*json\.dump)(?=[\s\S]*live)/,
      "message": "Keep both version files and point the live file at version 3."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "a plain rule for going back",
    "ref": {
      "title": "rollback rule",
      "text": "Write a plain rollback rule: if the new version fails the sample check, point live back to the old file. Going back changes only the pointer file.",
      "code": "if check_failed:\n    point_live(\"old.json\", 2, \"live.json\")\nprint(\"rollback rule: if the sample check fails, point live back to the old file\")",
      "line": "Write a plain rollback rule: if the new version fails the sample check, point live back to the…"
    },
    "lesson": {
      "lead": "Save two version files and a live pointer that starts on the new version. Simulate a failed sample check, point live back to the old file, and print the live file before, the live file after rollback, the rollback version and the plain rule.",
      "steps": [
        "Write fit_bundle(x, y, version, date) and fit old version 2 date \"2026-12-15\" and newer version 3 date \"2026-12-16\" from old_x = np.arange(1.0, 7.0), old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0], new_x = np.arange(1.0, 11.0), new_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0].",
        "Save old to ship_keep_v2.json and newer to ship_keep_v3.json. Write point_live(file, version, path) that writes {\"file\": file, \"version\": version} to path with json.dump. Point ship_live.json to ship_keep_v3.json with version 3.",
        "Load ship_live.json into before. Set check_failed = True. If check_failed call point_live(\"ship_keep_v2.json\", 2, \"ship_live.json\"). Load ship_live.json into after. Print \"before:\", before[\"file\"], \"before version:\", before[\"version\"], \"after rollback:\", after[\"file\"], \"rollback version:\", after[\"version\"], and \"rollback rule: if the sample check fails, point live back to the old file\"."
      ],
      "code": "import json\nimport numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nnew_x = np.arange(1.0, 11.0)\nnew_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 28.0, 31.0, 34.0, 37.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(new_x, new_y, 3, \"2026-12-16\")\nwith open(\"ship_keep_v2.json\", \"w\") as main_roll:\n    json.dump(old, main_roll)\nwith open(\"ship_keep_v3.json\", \"w\") as main_roll:\n    json.dump(newer, main_roll)\ndef point_live(file, version, path):\n    with open(path, \"w\") as main_roll:\n        json.dump({\"file\": file, \"version\": version}, main_roll)\npoint_live(\"ship_keep_v3.json\", 3, \"ship_live.json\")\nwith open(\"ship_live.json\") as main_roll:\n    before = json.load(main_roll)\ncheck_failed = True\nif check_failed:\n    point_live(\"ship_keep_v2.json\", 2, \"ship_live.json\")\nwith open(\"ship_live.json\") as main_roll:\n    after = json.load(main_roll)\nprint(\"before:\", before[\"file\"], \"before version:\", before[\"version\"])\nprint(\"after rollback:\", after[\"file\"], \"rollback version:\", after[\"version\"])\nprint(\"rollback rule: if the sample check fails, point live back to the old file\")",
      "tip": "Before the failed check, live points to ship_keep_v3.json with version 3. After the rollback, live points to ship_keep_v2.json with version 2. The plain rule changes only the pointer file.",
      "output": "before: ship_keep_v3.json before version: 3\nafter rollback: ship_keep_v2.json rollback version: 2\nrollback rule: if the sample check fails, point live back to the old file"
    },
    "task": "Use the same old and new data and {{fn:fit_bundle}}. Save both versions to the keep files. Write {{fn:point_live}} to write a live pointer, point it at version {{n:3}}, load the pointer, then simulate a failed check and point live back to version {{n:2}}. Print the before pointer and version, the after pointer and version, and the rollback rule line. {{out:before: ship_task_keep_v3.json before version: 3\\nafter rollback: ship_task_keep_v2.json rollback version: 2\\nrollback rule: if the sample check fails, point live back to the old file}}",
    "expected": "before: ship_task_keep_v3.json before version: 3\nafter rollback: ship_task_keep_v2.json rollback version: 2\nrollback rule: if the sample check fails, point live back to the old file",
    "hint": "point_live writes the file and version into the live JSON file. Pointing back to version 2 restores the old copy.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*def\s+point_live)(?=[\s\S]*live)/,
      "message": "Point live at the new version, then roll it back after a failed check."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "worse new version keeps old live",
    "intro": "Score an old and a new version, keep the lower MAE and test the live pointer with a rollback.",
    "task": "Fit an old version {{n:2}} bundle on {{v:old_km}} = {{n:1.0}} to {{n:6.0}} and {{v:old_fare}} = [{{n:8.0}}, {{n:11.0}}, {{n:15.0}}, {{n:17.0}}, {{n:21.0}}, {{n:24.0}}], and a new version {{n:3}} bundle on {{v:new_km}} = {{n:1.0}} to {{n:10.0}} and {{v:new_fare}} = [{{n:8.0}}, {{n:11.0}}, {{n:15.0}}, {{n:17.0}}, {{n:21.0}}, {{n:24.0}}, {{n:28.0}}, {{n:31.0}}, {{n:34.0}}, {{n:38.0}}]. Quote both on sample distances {{n:2.5}}, {{n:4.5}}, {{n:5.5}}, {{n:8.5}} against targets {{n:13.0}}, {{n:19.0}}, {{n:22.0}}, {{n:31.0}} and compute each mean absolute error rounded to {{n:2}} places. Save both bundles as {{s:\"kiosk_v2.json\"}} and {{s:\"kiosk_v3.json\"}}. Write {{fn:point_live}} and {{fn:load_live}} for a live pointer file. Point live at the kept file, then at version {{n:3}} to simulate a failed check. Print old MAE, new MAE, kept version, live file, live before rollback and live after rollback: {{out:old mae: 0.45 new mae: 0.74\nkept version: 2 live file: kiosk_v2.json\nlive before rollback: 3\nlive after rollback: 2}}",
    "expected": "old mae: 0.45 new mae: 0.74\nkept version: 2 live file: kiosk_v2.json\nlive before rollback: 3\nlive after rollback: 2",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*def\s+point_live)(?=[\s\S]*def\s+load_live)(?=[\s\S]*rollback)/,
      "message": "Compare both versions, keep the lower MAE, point live, and show the rollback."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "one class that holds the bundle and the door",
    "ref": {
      "title": "ModelDoor class",
      "text": "One small class can hold the bundle and the door together.",
      "code": "class ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        ...",
      "line": "One small class can hold the bundle and the door together"
    },
    "lesson": {
      "lead": "Write a small ModelDoor class that stores the bundle and has a predict_row method with the safe checks. Make one door, print a good prediction, and catch a refused row with its clear message.",
      "steps": [
        "Set model with version 2, settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0.",
        "Write class ModelDoor with __init__(self, bundle) storing self.bundle = bundle, and predict_row(self, row) that reads size from row, refuses None, refuses non-numbers, refuses a size above the bundle range max with the largest-size message, scales with self.bundle values, and returns round(value, 2) with the settings unit.",
        "Set door = ModelDoor(model). Print \"good row:\", door.predict_row({\"size\": 4.0}). In try/except ValueError call door.predict_row({\"size\": 9.0}) and print \"refused:\", err."
      ],
      "code": "model = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        main_spool = row.get(\"size\")\n        if main_spool is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(main_spool)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(main_spool))\n        main_drum = self.bundle[\"range\"][\"max\"]\n        if number > main_drum:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({main_drum}), so the answer would be a guess\")\n        scaled = (number - self.bundle[\"scaling\"][\"mean\"]) / self.bundle[\"scaling\"][\"std\"]\n        value = self.bundle[\"fitted\"][\"slope\"] * scaled + self.bundle[\"fitted\"][\"intercept\"]\n        return round(float(value), 2), self.bundle[\"settings\"][\"unit\"]\ndoor = ModelDoor(model)\nprint(\"good row:\", door.predict_row({\"size\": 4.0}))\ntry:\n    door.predict_row({\"size\": 9.0})\nexcept ValueError as err:\n    print(\"refused:\", err)",
      "tip": "The class holds the bundle and gives one door. The good row returns 18.6 with unit dollars. Size 9.0 is refused with the clear range message.",
      "output": "good row: (18.6, 'dollars')\nrefused: size 9.0 is above the largest size the model saw (6.0), so the answer would be a guess"
    },
    "task": "Set {{v:model}} with version {{n:2}}, unit {{s:\"dollars\"}}, scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}} and range {{n:1.0}} to {{n:6.0}}. Write a {{fn:ModelDoor}} class holding the bundle with a {{fn:predict_row}} method with the three checks that returns the rounded answer and unit. Print the good row for size {{n:2.0}}, catch the refusal for size {{n:8.0}} and print it. {{out:good row: (10.57, 'dollars')\\nrefused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess}}",
    "expected": "good row: (10.57, 'dollars')\nrefused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess",
    "hint": "Store the bundle on self in __init__. The method uses the same checks and returns a tuple of value and unit.",
    "require": {
      "re": /(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*def\s+predict_row)(?=[\s\S]*ValueError)/,
      "message": "Write ModelDoor with a safe predict_row method."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "the class report method",
    "ref": {
      "title": "report method",
      "text": "Add a report method to the same class.",
      "code": "def report(self, sizes):\n    ...\n    return {\"model_version\": self.bundle[\"version\"], \"rows_answered\": len(answered), \"rows_refused\": refused, \"mean_answer\": mean_answer, \"error_gap\": self.bundle[\"test_error\"]}",
      "line": "Add a report method to the same class"
    },
    "lesson": {
      "lead": "Add a report method to ModelDoor that answers a list of sizes, counts refused rows, computes the mean answer, and returns a report dict with version and error gap. Print the report for a small batch.",
      "steps": [
        "Set model with version 2, settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0, test_error 1.33.",
        "Write class ModelDoor with __init__, predict_row with missing, text and above-largest checks, and report(self, sizes): loop over sizes, try predict_row({\"size\": size}) and collect values into answered, except ValueError add 1 to refused. Return {\"model_version\": self.bundle[\"version\"], \"rows_answered\": len(answered), \"rows_refused\": refused, \"mean_answer\": round(float(np.mean(answered)), 2) if answered else 0.0, \"error_gap\": self.bundle[\"test_error\"]}.",
        "Set door = ModelDoor(model), report = door.report([2.0, 4.0, 7.0]), print \"report:\", report and \"gap:\", report[\"error_gap\"]."
      ],
      "code": "import numpy as np\n\nmodel = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n    \"test_error\": 1.33,\n}\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        main_keg = row.get(\"size\")\n        if main_keg is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(main_keg)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(main_keg))\n        main_jar = self.bundle[\"range\"][\"max\"]\n        if number > main_jar:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({main_jar}), so the answer would be a guess\")\n        scaled = (number - self.bundle[\"scaling\"][\"mean\"]) / self.bundle[\"scaling\"][\"std\"]\n        main_tin = self.bundle[\"fitted\"][\"slope\"] * scaled + self.bundle[\"fitted\"][\"intercept\"]\n        return round(float(main_tin), 2), self.bundle[\"settings\"][\"unit\"]\n    def report(self, sizes):\n        answered = []\n        refused = 0\n        for size in sizes:\n            try:\n                main_tin, unit = self.predict_row({\"size\": size})\n                answered.append(main_tin)\n            except ValueError:\n                refused = refused + 1\n        mean_answer = round(float(np.mean(answered)), 2) if answered else 0.0\n        return {\n            \"model_version\": self.bundle[\"version\"],\n            \"rows_answered\": len(answered),\n            \"rows_refused\": refused,\n            \"mean_answer\": mean_answer,\n            \"error_gap\": self.bundle[\"test_error\"],\n        }\ndoor = ModelDoor(model)\nreport = door.report([2.0, 4.0, 7.0])\nprint(\"report:\", report)\nprint(\"gap:\", report[\"error_gap\"])",
      "tip": "The report method answers 2 rows, refuses 1 row, and computes the mean answer 15.4. The report dict also carries model version 2 and the error gap 1.33.",
      "output": "report: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_answer': 15.4, 'error_gap': 1.33}\ngap: 1.33"
    },
    "task": "Set {{v:model}} with version {{n:2}}, unit {{s:\"dollars\"}}, scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}}, range {{n:1.0}} to {{n:6.0}} and test_error {{n:1.19}}. Write {{fn:ModelDoor}} with {{fn:predict_row}} and a {{fn:report}} method taking sizes and returning model version, answered rows, refused rows, mean answer rounded to {{n:2}} decimals and error gap. Build the door and report sizes {{n:1.5}}, {{n:3.0}}, {{n:8.0}}, then print the report and gap. {{out:report: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_answer': 11.39, 'error_gap': 1.19}\\ngap: 1.19}}",
    "expected": "report: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_answer': 11.39, 'error_gap': 1.19}\ngap: 1.19",
    "hint": "Loop over sizes, catch refused rows, then build the summary dict from the answered values.",
    "require": {
      "re": /(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*def\s+report)(?=[\s\S]*error_gap)/,
      "message": "Add a report method to ModelDoor and print its summary."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "bug bank: a model saved without its scaling numbers",
    "ref": {
      "title": "bug: no scaling",
      "text": "A saved file can look complete but miss the scaling numbers. The fitted slope then receives a raw value and gives a wrong answer.",
      "code": "if \"scaling\" not in loaded:\n    raise ValueError(\"saved model has no scaling numbers\")",
      "line": "A saved file can look complete but miss the scaling numbers"
    },
    "lesson": {
      "lead": "Show the bug on purpose: save a model without its scaling numbers, load it, and catch the missing part with a clear message. Then save a fixed copy with scaling, load it, and predict row 4.0 to show it works.",
      "steps": [
        "Set model with version 2, settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0.",
        "Make bug = {\"version\": model[\"version\"], \"settings\": model[\"settings\"], \"fitted\": model[\"fitted\"], \"range\": model[\"range\"]}. Save bug to bug_noscale.json and load it with json.load.",
        "In try check if \"scaling\" not in loaded and raise ValueError(\"saved model has no scaling numbers\"); in except ValueError print \"bug caught:\", err. Make fixed = dict(model) with fixed[\"scaling\"] = dict(model[\"scaling\"]), save to fixed_model.json, load into back. Print \"fix saved scaling:\", \"scaling\" in back and \"fix prediction:\", round(back fitted line on scaled 4.0, 2)."
      ],
      "code": "import json\n\nmodel = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\nbug = {\n    \"version\": model[\"version\"],\n    \"settings\": model[\"settings\"],\n    \"fitted\": model[\"fitted\"],\n    \"range\": model[\"range\"],\n}\nwith open(\"bug_noscale.json\", \"w\") as main_pot:\n    json.dump(bug, main_pot)\nwith open(\"bug_noscale.json\") as main_pot:\n    loaded = json.load(main_pot)\ntry:\n    if \"scaling\" not in loaded:\n        raise ValueError(\"saved model has no scaling numbers\")\nexcept ValueError as err:\n    print(\"bug caught:\", err)\nfixed = dict(model)\nfixed[\"scaling\"] = dict(model[\"scaling\"])\nwith open(\"fixed_model.json\", \"w\") as main_pot:\n    json.dump(fixed, main_pot)\nwith open(\"fixed_model.json\") as main_pot:\n    back = json.load(main_pot)\nscaled = (4.0 - back[\"scaling\"][\"mean\"]) / back[\"scaling\"][\"std\"]\nvalue = back[\"fitted\"][\"slope\"] * scaled + back[\"fitted\"][\"intercept\"]\nprint(\"fix saved scaling:\", \"scaling\" in back)\nprint(\"fix prediction:\", round(float(value), 2))",
      "tip": "The bug file is caught with the message \"saved model has no scaling numbers\". The fixed copy saves scaling and predicts 18.6 for row 4.0, so the fix works.",
      "output": "bug caught: saved model has no scaling numbers\nfix saved scaling: True\nfix prediction: 18.6"
    },
    "task": "Set the same {{v:model}} as lesson {{n:31}}. Save a bug copy without scaling to bug_noscale_task.json and load it. Raise {{fn:ValueError}} with message {{s:\"saved model has no scaling numbers\"}} when scaling is missing, catch it and print the caught line. Save a fixed copy with scaling to fixed_model_task.json, load it, predict size {{n:2.0}} and print whether scaling is saved and the fixed prediction rounded to {{n:2}} decimals. {{out:bug caught: saved model has no scaling numbers\\nfix saved scaling: true\\nfix prediction: 10.57}}",
    "expected": "bug caught: saved model has no scaling numbers\nfix saved scaling: true\nfix prediction: 10.57",
    "hint": "Remove scaling from a copy, save it, then check for the missing key when loading. Add scaling back for the fixed file.",
    "require": {
      "re": /(?=[\s\S]*scaling)(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*ValueError)/,
      "message": "Catch the missing scaling bug and save a fixed model."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "bug bank: a door that returns a number for a refused row",
    "ref": {
      "title": "bug: number on refusal",
      "text": "Show the bug on purpose: a buggy door catches a refused row and returns 0.0. Then show the fixed door refuses the same row with a clear ValueError, and still answers a good row.",
      "code": "except ValueError:\n    return 0.0, model[\"settings\"][\"unit\"]  # bug: hides the refusal",
      "line": "Show the bug on purpose: a buggy door catches a refused row and returns 0.0"
    },
    "lesson": {
      "lead": "Show the bug on purpose: a buggy door catches a refused row and returns 0.0. Then show the fixed door refuses the same row with a clear ValueError, and still answers a good row.",
      "steps": [
        "Set model with version 2, settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0. Write safe predict_row with missing, text and above-largest checks.",
        "Write buggy_door(model, row) that calls predict_row in try and returns 0.0 with the settings unit in except ValueError. Call buggy_door(model, {\"size\": 9.0}) and print \"bug: refused row returned a number:\", answer[0].",
        "In try/except ValueError call the fixed predict_row(model, {\"size\": 9.0}) and print \"fix refused row:\", err. Print \"good row after fix:\", predict_row(model, {\"size\": 4.0})[0]."
      ],
      "code": "model = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\ndef predict_row(model, row):\n    main_tray = row.get(\"size\")\n    if main_tray is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(main_tray)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(main_tray))\n    main_hamper = model[\"range\"][\"max\"]\n    if number > main_hamper:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({main_hamper}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    main_basket = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(main_basket), 2), model[\"settings\"][\"unit\"]\ndef buggy_door(model, row):\n    try:\n        return predict_row(model, row)\n    except ValueError:\n        return 0.0, model[\"settings\"][\"unit\"]\nanswer = buggy_door(model, {\"size\": 9.0})\nprint(\"bug: refused row returned a number:\", answer[0])\ntry:\n    predict_row(model, {\"size\": 9.0})\nexcept ValueError as err:\n    print(\"fix refused row:\", err)\nprint(\"good row after fix:\", predict_row(model, {\"size\": 4.0})[0])",
      "tip": "The buggy door returns 0.0 for the refused size 9.0, which hides the refusal. The fixed door raises the clear range message, and row 4.0 still returns 18.6.",
      "output": "bug: refused row returned a number: 0.0\nfix refused row: size 9.0 is above the largest size the model saw (6.0), so the answer would be a guess\ngood row after fix: 18.6"
    },
    "task": "Set the same {{v:model}} as lesson {{n:31}}. Write safe {{fn:predict_row}} with the three checks, and a {{fn:buggy_door}} that catches ValueError and returns {{n:0.0}} with the settings unit. Call {{fn:buggy_door}} on size {{n:8.0}} and print the bug line with {{n:0.0}}. Then catch the safe refusal for size {{n:8.0}}, print it, and print the good row for size {{n:2.0}}. {{out:bug: refused row returned a number: 0.0\\nfix refused row: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\\ngood row after fix: 10.57}}",
    "expected": "bug: refused row returned a number: 0.0\nfix refused row: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\ngood row after fix: 10.57",
    "hint": "The buggy door hides the error by returning a fake zero answer. The safe door raises so the bad row is visible.",
    "require": {
      "re": /(?=[\s\S]*def\s+buggy_door)(?=[\s\S]*def\s+predict_row)(?=[\s\S]*except\s+ValueError)/,
      "message": "Compare the buggy door that returns 0.0 with the safe refusal."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "bug bank: a new version that quietly scores worse",
    "ref": {
      "title": "bug: worse version",
      "text": "A higher version number does not promise a better model. A new version can score worse on the sample and still look ready.",
      "code": "if new_mae > old_mae:\n    raise ValueError(\"new version scores worse on the sample\")\nchosen = old",
      "line": "A higher version number does not promise a better model"
    },
    "lesson": {
      "lead": "Show the bug on purpose: a new version trained on messy newer rows scores much worse on the sample than the old version. Catch it with a ValueError and keep the old version. Print both sample MAEs and the fix.",
      "steps": [
        "Write fit_bundle(x, y, version, date). Fit old version 2 date \"2026-12-15\" on old_x = np.arange(1.0, 7.0), old_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0].",
        "Fit bad new version 3 date \"2026-12-16\" on bad_x = np.arange(1.0, 11.0), bad_y = [9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 40.0, 42.0, 45.0, 50.0]. Set sample_x = np.array([2.5, 4.5, 5.5, 8.5]) and sample_y = np.array([13.9, 20.1, 23.2, 32.6]).",
        "Write predict_values(model, xs). Compute old_mae and new_mae. Print \"old version sample MAE:\", round(old_mae, 2) and \"new version sample MAE:\", round(new_mae, 2). In try, if new_mae > old_mae raise ValueError(\"new version scores worse on the sample\") and set chosen = newer; in except ValueError print \"bug caught:\", err and set chosen = old. Print \"fix: keep version\", chosen[\"version\"], \"sample MAE:\", round(old_mae if chosen[\"version\"] == 2 else new_mae, 2)."
      ],
      "code": "import numpy as np\n\ndef fit_bundle(x, y, version, date):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    mean = float(x.mean())\n    std = float(x.std())\n    xs = (x - mean) / std\n    slope = float(((xs - xs.mean()) * (y - y.mean())).sum() / ((xs - xs.mean()) ** 2).sum())\n    intercept = float(y.mean() - slope * xs.mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"fitted\": {\"slope\": slope, \"intercept\": intercept},\n        \"range\": {\"min\": float(x.min()), \"max\": float(x.max())},\n    }\nold_x = np.arange(1.0, 7.0)\nold_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0])\nbad_x = np.arange(1.0, 11.0)\nbad_y = np.array([9.0, 12.0, 16.0, 18.0, 22.0, 25.0, 40.0, 42.0, 45.0, 50.0])\nold = fit_bundle(old_x, old_y, 2, \"2026-12-15\")\nnewer = fit_bundle(bad_x, bad_y, 3, \"2026-12-16\")\ndef predict_values(model, xs):\n    scaled = (np.asarray(xs, dtype=float) - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    return model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\nsample_x = np.array([2.5, 4.5, 5.5, 8.5])\nsample_y = np.array([13.9, 20.1, 23.2, 32.6])\nold_mae = float(np.abs(predict_values(old, sample_x) - sample_y).mean())\nnew_mae = float(np.abs(predict_values(newer, sample_x) - sample_y).mean())\nprint(\"old version sample MAE:\", round(old_mae, 2))\nprint(\"new version sample MAE:\", round(new_mae, 2))\ntry:\n    if new_mae > old_mae:\n        raise ValueError(\"new version scores worse on the sample\")\n    chosen = newer\nexcept ValueError as err:\n    print(\"bug caught:\", err)\n    chosen = old\nprint(\"fix: keep version\", chosen[\"version\"], \"sample MAE:\", round(old_mae if chosen[\"version\"] == 2 else new_mae, 2))",
      "tip": "The old version scores MAE 0.2 and the new version scores 4.5 on the same sample. The worse version is caught and refused, and the fix keeps version 2.",
      "output": "old version sample MAE: 0.2\nnew version sample MAE: 4.5\nbug caught: new version scores worse on the sample\nfix: keep version 2 sample MAE: 0.2"
    },
    "task": "Use {{v:old_x}} = {{n:1.0}} to {{n:6.0}} and {{v:old_y}} = {{n:7.0}}, {{n:11.0}}, {{n:14.0}}, {{n:17.0}}, {{n:20.0}}, {{n:24.0}}, and {{v:bad_x}} = {{n:1.0}} to {{n:8.0}} with {{v:bad_y}} also holding {{n:35.0}} and {{n:38.0}}. Fit versions {{n:2}} and {{n:3}} with {{fn:fit_bundle}}, score sample sizes {{n:2.0}}, {{n:3.5}}, {{n:4.5}}, {{n:5.5}} against {{n:10.7}}, {{n:15.4}}, {{n:18.5}}, {{n:21.6}}, and print both MAEs rounded to {{n:2}} decimals. Raise {{fn:ValueError}} with message {{s:\"new version scores worse on the sample\"}} when the new MAE is higher, catch it, print the bug line, then keep the old version and print its MAE. {{out:old version sample mae: 0.25\\nnew version sample mae: 1.93\\nbug caught: new version scores worse on the sample\\nfix: keep version 2 sample mae: 0.25}}",
    "expected": "old version sample mae: 0.25\nnew version sample mae: 1.93\nbug caught: new version scores worse on the sample\nfix: keep version 2 sample mae: 0.25",
    "hint": "The new version performs worse on the sample. Catch the ValueError and keep the older file.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*def\s+predict_values)(?=[\s\S]*ValueError)(?=[\s\S]*mae)/,
      "message": "Catch the worse new version and keep the old MAE."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "shared kiosk door report",
    "intro": "Keep the better of two versions by sample MAE, wrap it in a ModelDoor class and print the class report.",
    "task": "Fit a version {{n:2}} bundle on {{v:km}} = {{n:1.0}} to {{n:6.0}} and {{v:fare}} = [{{n:10.0}}, {{n:13.0}}, {{n:17.0}}, {{n:19.0}}, {{n:23.0}}, {{n:26.0}}], and bad version {{n:3}} bundle on {{v:bad_km}} = {{n:1.0}} to {{n:10.0}} and {{v:bad_fare}} = [{{n:10.0}}, {{n:13.0}}, {{n:17.0}}, {{n:19.0}}, {{n:23.0}}, {{n:26.0}}, {{n:36.0}}, {{n:39.0}}, {{n:42.0}}, {{n:46.0}}]. Score both on sample distances {{n:2.5}}, {{n:4.5}}, {{n:5.5}}, {{n:8.5}} with targets {{n:14.0}}, {{n:20.0}}, {{n:23.0}}, {{n:33.0}}; keep the lower MAE and set test_error to {{n:1.1}}. Define a {{fn:ModelDoor}} class with {{fn:quote_row}} and {{fn:report}} methods. Print the chosen version and MAE, the good quote for {{n:5.0}}, the caught refusal for {{n:13.0}}, the report for {{n:2.0}}, {{n:5.0}} and {{n:13.0}}, and {{s:\"report printed: true\"}}: {{out:chosen version: 2 sample mae: 1.1\ngood quote: (22.8, 'euros')\nrefused: distance 13.0 is above the largest distance the model saw (6.0)\nreport: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_quote': 18.0, 'error_gap': 1.1}\nreport printed: true}}",
    "expected": "chosen version: 2 sample mae: 1.1\ngood quote: (22.8, 'euros')\nrefused: distance 13.0 is above the largest distance the model saw (6.0)\nreport: {'model_version': 2, 'rows_answered': 2, 'rows_refused': 1, 'mean_quote': 18.0, 'error_gap': 1.1}\nreport printed: true",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*def\s+report)(?=[\s\S]*quote_raw)/,
      "message": "Keep the better version, add its test error, and run the ModelDoor report."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: save everything the model needs",
    "ref": {
      "title": "recap save all",
      "text": "A shipped model must carry everything it needs: settings, scaling numbers, fitted values, version, date, range and honest error gap.",
      "code": "with open(\"ship_recap.json\", \"w\") as main_truck:\n    json.dump(model, main_truck)\nwith open(\"ship_recap.json\") as main_truck:\n    loaded = json.load(main_truck)",
      "line": "A shipped model must carry everything it needs: settings, scaling numbers, fitted values,…"
    },
    "lesson": {
      "lead": "Recap saving everything the model needs. Build a complete bundle, save it to JSON, load it back, predict the same row with both copies, and print the keys, prediction and match.",
      "steps": [
        "Make model with version 2, date \"2026-12-15\", settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0, test_error 1.33.",
        "Save model to ship_recap.json with json.dump and load it into loaded with json.load.",
        "Write predict(bundle, raw) using scaling and fitted values. Predict raw = 4.0 with both copies. Print \"saved ship_recap.json\", \"bundle keys:\", list(loaded.keys()), \"prediction:\", round(pred, 2), \"prediction matches:\", orig == pred, and \"recap: save everything the model needs\"."
      ],
      "code": "import json\n\nmodel = {\n    \"version\": 2,\n    \"date\": \"2026-12-15\",\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n    \"test_error\": 1.33,\n}\nwith open(\"ship_recap.json\", \"w\") as main_skid:\n    json.dump(model, main_skid)\nwith open(\"ship_recap.json\") as main_skid:\n    loaded = json.load(main_skid)\ndef predict(bundle, raw):\n    scaled = (raw - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return bundle[\"fitted\"][\"slope\"] * scaled + bundle[\"fitted\"][\"intercept\"]\norig = predict(model, 4.0)\npred = predict(loaded, 4.0)\nprint(\"saved ship_recap.json\")\nprint(\"bundle keys:\", list(loaded.keys()))\nprint(\"prediction:\", round(pred, 2))\nprint(\"prediction matches:\", orig == pred)\nprint(\"recap: save everything the model needs\")",
      "tip": "The saved bundle has all seven keys: version, date, settings, scaling, fitted, range and test_error. The loaded copy predicts 18.6 and matches the original exactly.",
      "output": "saved ship_recap.json\nbundle keys: ['version', 'date', 'settings', 'scaling', 'fitted', 'range', 'test_error']\nprediction: 18.6\nprediction matches: True\nrecap: save everything the model needs"
    },
    "task": "Make {{v:model}} with version {{n:2}}, date {{s:\"2026-12-15\"}}, unit {{s:\"dollars\"}}, scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}}, range {{n:1.0}} to {{n:6.0}} and test_error {{n:1.19}}. Save it to ship_recap_task.json, load it, write {{fn:predict}} using scaling and fitted values, predict raw {{n:2.0}} with both copies, and print the saved line, loaded keys, prediction rounded to {{n:2}} decimals, whether it matches, and the recap line. {{out:saved ship_recap_task.json\\nbundle keys: ['version', 'date', 'settings', 'scaling', 'fitted', 'range', 'test_error']\\nprediction: 10.57\\nprediction matches: true\\nrecap: save everything the model needs}}",
    "expected": "saved ship_recap_task.json\nbundle keys: ['version', 'date', 'settings', 'scaling', 'fitted', 'range', 'test_error']\nprediction: 10.57\nprediction matches: true\nrecap: save everything the model needs",
    "hint": "Save every part the model needs, load it back, and compare the prediction from both copies.",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*def\s+predict)/,
      "message": "Save the full model, load it, and predict with both copies."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: one door in, refuse bad rows out loud",
    "ref": {
      "title": "recap one door",
      "text": "Ship one door for callers. Good rows go through and return a number with a unit.",
      "code": "for row in rows:\n    try:\n        print(predict_row(model, row))\n    except ValueError as err:\n        print(\"refused:\", err)",
      "line": "Ship one door for callers"
    },
    "lesson": {
      "lead": "Recap the one safe door. Print a good row answer, then send a missing value, text and a row above the largest size through the door and print each refusal out loud.",
      "steps": [
        "Set model with version 2, settings unit dollars, scaling mean 3.5 and std 1.707825127659933, fitted slope 5.465040408511786 and intercept 17.0, range min 1.0 and max 6.0.",
        "Write predict_row(model, row) with missing, text and above-largest checks, scaling and rounded answer with unit.",
        "Print \"good row:\", predict_row(model, {\"size\": 4.0})[0], \"dollars\" or print the tuple. Loop over rows = [{\"size\": None}, {\"size\": \"big\"}, {\"size\": 9.0}], call predict_row inside try/except ValueError and print \"refused:\", err. Print \"recap: one door in, refuse bad rows out loud\"."
      ],
      "code": "model = {\n    \"version\": 2,\n    \"settings\": {\"model\": \"line\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933},\n    \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0},\n    \"range\": {\"min\": 1.0, \"max\": 6.0},\n}\ndef predict_row(model, row):\n    raw_parcel = row.get(\"size\")\n    if raw_parcel is None:\n        raise ValueError(\"missing value: size is required\")\n    try:\n        number = float(raw_parcel)\n    except (TypeError, ValueError):\n        raise ValueError(\"size must be a number, got: \" + repr(raw_parcel))\n    raw_carton = model[\"range\"][\"max\"]\n    if number > raw_carton:\n        raise ValueError(f\"size {number} is above the largest size the model saw ({raw_carton}), so the answer would be a guess\")\n    scaled = (number - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    value = model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\n    return round(float(value), 2), model[\"settings\"][\"unit\"]\nprint(\"good row:\", predict_row(model, {\"size\": 4.0})[0])\nrows = [{\"size\": None}, {\"size\": \"big\"}, {\"size\": 9.0}]\nfor row in rows:\n    try:\n        predict_row(model, row)\n    except ValueError as err:\n        print(\"refused:\", err)\nprint(\"recap: one door in, refuse bad rows out loud\")",
      "tip": "The good row returns 18.6. The missing value, the text and the row above the largest size are each refused out loud with a clear message. The recap line closes the idea.",
      "output": "good row: 18.6\nrefused: missing value: size is required\nrefused: size must be a number, got: 'big'\nrefused: size 9.0 is above the largest size the model saw (6.0), so the answer would be a guess\nrecap: one door in, refuse bad rows out loud"
    },
    "task": "Set the same {{v:model}} as lesson {{n:37}}. Write {{fn:predict_row}} with missing, text and above-range checks. Print the good row for size {{n:2.0}}, then catch rows with size None, {{s:\"large\"}} and {{n:8.0}} and print each refusal, followed by the recap line. {{out:good row: 10.57\\nrefused: missing value: size is required\\nrefused: size must be a number, got: 'large'\\nrefused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\\nrecap: one door in, refuse bad rows out loud}}",
    "expected": "good row: 10.57\nrefused: missing value: size is required\nrefused: size must be a number, got: 'large'\nrefused: size 8.0 is above the largest size the model saw (6.0), so the answer would be a guess\nrecap: one door in, refuse bad rows out loud",
    "hint": "Catch ValueError for each bad row and print the message. The good row still returns 10.57 dollars.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row)(?=[\s\S]*missing value)(?=[\s\S]*above the largest size)/,
      "message": "Print the good row and refuse missing, text and far-out sizes."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: compare versions on the same rows",
    "ref": {
      "title": "recap compare versions",
      "text": "Always compare two versions on the same sample rows. Score both with the same gaps, keep the version with the lower MAE, and carry the old version in its own file.",
      "code": "old_mae = np.abs(predict_values(old, sample_x) - sample_y).mean()\nnew_mae = np.abs(predict_values(new, sample_x) - sample_y).mean()\nchosen = new if new_mae < old_mae else old",
      "line": "Always compare two versions on the same sample rows"
    },
    "lesson": {
      "lead": "Recap comparing versions. Score an old version and a new version on the same sample rows, print both MAEs and the kept version, and close with the recap line.",
      "steps": [
        "Set old = {\"version\": 2, \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933}, \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0}} and newer = {\"version\": 3, \"scaling\": {\"mean\": 5.5, \"std\": 2.8722813232690143}, \"fitted\": {\"slope\": 8.94759151612287, \"intercept\": 23.2}}.",
        "Set sample_x = np.array([2.5, 4.5, 5.5, 8.5]) and sample_y = np.array([13.9, 20.1, 23.2, 32.6]). Write predict_values(model, xs) using scaling and fitted values.",
        "Compute old_mae and new_mae with np.abs(...).mean(), set chosen = newer if new_mae < old_mae else old. Print \"old sample MAE:\", round(old_mae, 2), \"new sample MAE:\", round(new_mae, 2), \"keep version:\", chosen[\"version\"], and \"recap: compare versions on the same rows\"."
      ],
      "code": "import numpy as np\n\nold = {\"version\": 2, \"scaling\": {\"mean\": 3.5, \"std\": 1.707825127659933}, \"fitted\": {\"slope\": 5.465040408511786, \"intercept\": 17.0}}\nnewer = {\"version\": 3, \"scaling\": {\"mean\": 5.5, \"std\": 2.8722813232690143}, \"fitted\": {\"slope\": 8.94759151612287, \"intercept\": 23.2}}\ndef predict_values(model, xs):\n    scaled = (np.asarray(xs, dtype=float) - model[\"scaling\"][\"mean\"]) / model[\"scaling\"][\"std\"]\n    return model[\"fitted\"][\"slope\"] * scaled + model[\"fitted\"][\"intercept\"]\nsample_x = np.array([2.5, 4.5, 5.5, 8.5])\nsample_y = np.array([13.9, 20.1, 23.2, 32.6])\nold_mae = float(np.abs(predict_values(old, sample_x) - sample_y).mean())\nnew_mae = float(np.abs(predict_values(newer, sample_x) - sample_y).mean())\nchosen = newer if new_mae < old_mae else old\nprint(\"old sample MAE:\", round(old_mae, 2))\nprint(\"new sample MAE:\", round(new_mae, 2))\nprint(\"keep version:\", chosen[\"version\"])\nprint(\"recap: compare versions on the same rows\")",
      "tip": "On the same 4 sample rows the old version has MAE 0.2 and the new version has MAE 0.03. Version 3 is kept, and the recap line closes the idea.",
      "output": "old sample MAE: 0.2\nnew sample MAE: 0.03\nkeep version: 3\nrecap: compare versions on the same rows"
    },
    "task": "Set {{v:bale}} as a version {{n:2}} bundle with scaling mean {{n:3.5}}, std {{n:1.707825127659933}}, fitted slope {{n:5.611425419454065}}, intercept {{n:15.5}}, and {{v:newer}} as version {{n:3}} with scaling mean {{n:4.5}}, std {{n:2.29128784747792}}, fitted slope {{n:7.1466359052287505}}, intercept {{n:18.5}}. Score sample sizes {{n:2.0}}, {{n:3.5}}, {{n:4.5}}, {{n:5.5}} against {{n:10.7}}, {{n:15.4}}, {{n:18.5}}, {{n:21.6}}, keep the lower MAE, and print both MAEs rounded to {{n:2}} decimals, the kept version and the recap line. {{out:old sample mae: 0.25\\nnew sample mae: 0.01\\nkeep version: 3\\nrecap: compare versions on the same rows}}",
    "expected": "old sample mae: 0.25\nnew sample mae: 0.01\nkeep version: 3\nrecap: compare versions on the same rows",
    "hint": "Use the same predict_values function on both bundles and pick the version with the smaller sample MAE.",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_values)(?=[\s\S]*(?:old_mae|mae))(?=[\s\S]*(?:new_mae|mae))(?=[\s\S]*version)/,
      "message": "Compare both versions on the same rows and keep the lower MAE."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "parcel model handover",
    "intro": "Run the whole handover: save and load the model, refuse bad rows, batch a report and compare two versions.",
    "task": "Fit a version {{n:2}} bundle (distance, euros, test error {{n:1.05}}) on {{v:km}} = [2, 4, 6, 8, 10] and {{v:fare}} = [12, 17, 23, 28, 34]. Save and reload {{s:\"handover_model.json\"}}; print the 6.0 quote and match check. Write {{fn:quote_row}} with three checks; print the good quote for 6.0 and refusals for None, {{s:\"away\"}} and 15.0. Batch 3.0, 15.0, 7.0; print accepted and refused counts and mean quote. Write a report to {{s:\"handover_report.txt\"}} and {{s:\"handover_report.json\"}}, read them back and print the first text line and JSON rows. Fit version {{n:3}} on {{v:km2}} = 1 to 12 and {{v:fare2}} = [8, 12, 15, 19, 23, 27, 30, 34, 38, 41, 45, 49]; compare both on 2.5, 4.5, 5.5, 8.5 against 14, 21, 24, 35; print both MAEs to {{n:2}} decimals and kept version. Print: {{out:saved handover_model.json\nquote: 22.8 match: true\ngood quote: 22.8 euros\nrefused: distance is required\nrefused: not a number: 'away'\nrefused: 15.0 is above max 10.0\nbatch: 2 accepted, 1 refused, mean 20.05\nreport text starts: model version 2\nreport json rows: 2\nold mae: 2.76 new mae: 0.49\nkeep version: 3}}",
    "expected": "saved handover_model.json\nquote: 22.8 match: true\ngood quote: 22.8 euros\nrefused: distance is required\nrefused: not a number: 'away'\nrefused: 15.0 is above max 10.0\nbatch: 2 accepted, 1 refused, mean 20.05\nreport text starts: model version 2\nreport json rows: 2\nold mae: 2.76 new mae: 0.49\nkeep version: 3",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*def\s+quote_row)(?=[\s\S]*def\s+fit_bundle)(?=[\s\S]*mae)/,
      "message": "Save and load the bundle, guard the door, report the batch and compare two versions."
    }
  }
];
