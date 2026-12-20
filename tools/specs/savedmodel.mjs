// Build 204 logic specs: savedmodel branching items 23, 26.
const rows23 = [
  '{"date": "2026-04-21", "count": 22}',
  '{"date": "2026-04-22", "count": 25}',
  '{"date": "2026-04-23", "count": 24}',
  '{"date": "2026-04-24", "count": 28}'
];
const defaultModel23 = '{"kind": "threshold", "limit": 24.5, "below": 0, "above": 1, "trained_on": 8}';
const model23Src = (model, limit) =>
  `model = ${model}\nnew_rows = [\n    ${rows23.join(",\n    ")}\n]\ndef predict_row(model, register):\n    if "count" not in register:\n        raise ValueError("row is missing column: count")\n    value = register["count"]\n    if value ${limit} model["limit"]:\n        return model["below"]\n    return model["above"]\nnew_rows.append({"date": "2026-04-25", "value": 26})\nones = 0\nzeros = 0\nfor register in new_rows:\n    if "count" not in register:\n        print(register["date"], "skipped: row is missing column: count")\n        continue\n    label = predict_row(model, register)\n    print(register["date"], register["count"], "->", label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint("ones:", ones, "zeros:", zeros)`;

const good23 = model23Src(defaultModel23, "<");
const good23b = model23Src(defaultModel23, "<").replace('if value < model["limit"]:', 'if not (value >= model["limit"]):');
const bad23Fixed = `model = ${defaultModel23}\nnew_rows = [\n    ${rows23.join(",\n    ")}\n]\ndef predict_row(model, register):\n    if "count" not in register:\n        raise ValueError("row is missing column: count")\n    value = register["count"]\n    if value < 24.5:\n        return model["below"]\n    return model["above"]\nnew_rows.append({"date": "2026-04-25", "value": 26})\nones = 0\nzeros = 0\nfor register in new_rows:\n    if "count" not in register:\n        print(register["date"], "skipped: row is missing column: count")\n        continue\n    label = predict_row(model, register)\n    print(register["date"], register["count"], "->", label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint("ones:", ones, "zeros:", zeros)`;
const bad23Boundary = model23Src(defaultModel23, "<=");

const docket26 = `docket = [
    {"date": "2026-04-01", "count": 20, "label": 0},
    {"date": "2026-04-02", "count": 21, "label": 0},
    {"date": "2026-04-03", "count": 22, "label": 0},
    {"date": "2026-04-04", "count": 23, "label": 0},
    {"date": "2026-04-05", "count": 24, "label": 0},
    {"date": "2026-04-06", "count": 26, "label": 1},
    {"date": "2026-04-07", "count": 27, "label": 1},
    {"date": "2026-04-08", "count": 28, "label": 1}
]`;
const train26 = `def train_threshold(docket):
    below_rows = [row["count"] for row in docket if row["label"] == 0]
    above_rows = [row["count"] for row in docket if row["label"] == 1]
    limit = (sum(below_rows) / len(below_rows) + sum(above_rows) / len(above_rows)) / 2
    return {"kind": "threshold", "limit": round(limit, 2), "below": 0, "above": 1, "trained_on": len(docket)}`;
const changed26 = `def changed_keys(a, voucher):
    keys = list(a.keys())
    for key in voucher.keys():
        if key not in keys:
            keys.append(key)
    changed = []
    for key in keys:
        if a.get(key) != voucher.get(key):
            changed.append(key)
    return changed`;
const tail26 = `model_a = train_threshold(docket)
model_b = dict(model_a)
changed = changed_keys(model_a, model_b)
if len(changed) == 0:
    print("no keys changed")
else:
    for key in changed:
        print(key)
print("same model: True")`;
const good26 = `${docket26}\n${train26}\n${changed26}\n${tail26}`;
const train26Wrong = `def train_threshold(docket):
    below_rows = [row["count"] for row in docket if row["label"] == 0]
    above_rows = [row["count"] for row in docket if row["label"] == 1]
    limit = sum(below_rows) / len(below_rows)
    return {"kind": "threshold", "limit": round(limit, 2), "below": 0, "above": 1, "trained_on": len(docket)}`;
const bad26Train = `${docket26}\n${train26Wrong}\n${changed26}\n${tail26}`;
const changed26Empty = `def changed_keys(a, voucher):
    return []`;
const bad26Changed = `${docket26}\n${train26}\n${changed26Empty}\n${tail26}`;

export const SPECS = [
  {
    key: "savedmodel:23",
    cases: [
      {
        set: { model: { kind: "threshold", limit: 23, below: 0, above: 1, trained_on: 8 } },
        label: "model limit = 23"
      },
      {
        set: { model: { kind: "threshold", limit: 24, below: 10, above: 20, trained_on: 8 } },
        label: "model limit = 24, below = 10, above = 20"
      },
      {
        set: {
          new_rows: [
            { date: "2026-04-21", count: 20 },
            { date: "2026-04-22", count: 27 },
            { date: "2026-04-23", count: 25 },
            { date: "2026-04-24", count: 21 }
          ]
        },
        label: "four other new rows"
      }
    ],
    good: [good23, good23b],
    bad: [
      { name: "threshold fixed at 24.5", code: bad23Fixed },
      { name: "boundary uses <= limit", code: bad23Boundary }
    ]
  },
  {
    key: "savedmodel:26",
    cases: [
      {
        set: { model_b: { kind: "threshold", limit: 30, below: 0, above: 1, trained_on: 8 } },
        label: "model_b limit = 30 (copy is not the same)"
      },
      {
        set: { model_b: { kind: "rule", limit: 24.5, below: 0, above: 1, trained_on: 8, note: "x" } },
        label: "model_b with other values and one extra key"
      },
      {
        call: 'print(train_threshold(docket)["limit"])',
        label: "train_threshold(docket) limit"
      },
      {
        call: 'print(train_threshold([{"count": 10, "label": 0}, {"count": 12, "label": 0}, {"count": 21, "label": 1}, {"count": 25, "label": 1}])["limit"])',
        label: "train_threshold on two rows per label"
      }
    ],
    good: [good26],
    bad: [
      { name: "changed_keys always returns nothing", code: bad26Changed },
      { name: "limit uses only the below rows", code: bad26Train }
    ]
  },
  {
    key: "savedmodel:30",
    cases: [
      { set: {"rows_a": [{"date": "2026-08-01", "count": 10, "label": 0}, {"date": "2026-08-02", "count": 14, "label": 0}, {"date": "2026-08-03", "count": 20, "label": 1}, {"date": "2026-08-04", "count": 24, "label": 1}]}, label: "rows_a = 10/14 label 0 and 20/24 label 1" },
      { set: {"rows_b": [{"date": "2026-08-11", "count": 40, "label": 0}, {"date": "2026-08-12", "count": 42, "label": 0}, {"date": "2026-08-13", "count": 44, "label": 0}, {"date": "2026-08-14", "count": 60, "label": 1}, {"date": "2026-08-15", "count": 64, "label": 1}, {"date": "2026-08-16", "count": 68, "label": 1}]}, label: "rows_b = 40/42/44 label 0 and 60/64/68 label 1" },
      { set: {"test_rows": [{"date": "2026-08-21", "count": 20, "label": 0}, {"date": "2026-08-22", "count": 30, "label": 1}, {"date": "2026-08-23", "count": 44, "label": 0}, {"date": "2026-08-24", "count": 50, "label": 1}]}, label: "four other test rows" },
      { call: "print(train_threshold([{\"count\": 4, \"label\": 0}, {\"count\": 8, \"label\": 0}, {\"count\": 14, \"label\": 1}, {\"count\": 20, \"label\": 1}])[\"limit\"])", label: "train_threshold limit on four rows" },
      { call: "print(predict_row({\"kind\": \"threshold\", \"limit\": 5, \"below\": 0, \"above\": 1}, {\"count\": 5}))", label: "predict_row at the limit" },
      { call: "print(score_model({\"kind\": \"threshold\", \"limit\": 10, \"below\": 0, \"above\": 1}, [{\"count\": 5, \"label\": 0}, {\"count\": 15, \"label\": 1}, {\"count\": 25, \"label\": 0}]))", label: "score_model on three rows" },
      { call: "print(changed_keys({\"a\": 1, \"b\": 2}, {\"a\": 1, \"b\": 3, \"c\": 4}))", label: "changed_keys with one extra key" },
    ],
    good: [
      "rows_a = [\n    {\"date\": \"2026-07-01\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-07-02\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-03\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-07-04\", \"count\": 36, \"label\": 1},\n]\nrows_b = [\n    {\"date\": \"2026-07-11\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-12\", \"count\": 34, \"label\": 0},\n    {\"date\": \"2026-07-13\", \"count\": 36, \"label\": 0},\n    {\"date\": \"2026-07-14\", \"count\": 46, \"label\": 1},\n    {\"date\": \"2026-07-15\", \"count\": 48, \"label\": 1},\n    {\"date\": \"2026-07-16\", \"count\": 50, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-07-21\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-22\", \"count\": 30, \"label\": 1},\n    {\"date\": \"2026-07-23\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-24\", \"count\": 42, \"label\": 1},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-07-05\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-07-20\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
    ],
    bad: [
      { name: "changed_keys ignores keys only in the second model", code: "rows_a = [\n    {\"date\": \"2026-07-01\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-07-02\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-03\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-07-04\", \"count\": 36, \"label\": 1},\n]\nrows_b = [\n    {\"date\": \"2026-07-11\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-12\", \"count\": 34, \"label\": 0},\n    {\"date\": \"2026-07-13\", \"count\": 36, \"label\": 0},\n    {\"date\": \"2026-07-14\", \"count\": 46, \"label\": 1},\n    {\"date\": \"2026-07-15\", \"count\": 48, \"label\": 1},\n    {\"date\": \"2026-07-16\", \"count\": 50, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-07-21\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-22\", \"count\": 30, \"label\": 1},\n    {\"date\": \"2026-07-23\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-24\", \"count\": 42, \"label\": 1},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-07-05\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-07-20\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")" },
      { name: "predict_row treats count == limit as below", code: "rows_a = [\n    {\"date\": \"2026-07-01\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-07-02\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-03\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-07-04\", \"count\": 36, \"label\": 1},\n]\nrows_b = [\n    {\"date\": \"2026-07-11\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-12\", \"count\": 34, \"label\": 0},\n    {\"date\": \"2026-07-13\", \"count\": 36, \"label\": 0},\n    {\"date\": \"2026-07-14\", \"count\": 46, \"label\": 1},\n    {\"date\": \"2026-07-15\", \"count\": 48, \"label\": 1},\n    {\"date\": \"2026-07-16\", \"count\": 50, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-07-21\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-07-22\", \"count\": 30, \"label\": 1},\n    {\"date\": \"2026-07-23\", \"count\": 32, \"label\": 0},\n    {\"date\": \"2026-07-24\", \"count\": 42, \"label\": 1},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value <= model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-07-05\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-07-20\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")" },
    ]
  },
  {
    key: "savedmodel:36",
    cases: [
      { set: {"rows": [{"date": "2026-10-01", "count": 10, "label": 0}, {"date": "2026-10-02", "count": 12, "label": 0}, {"date": "2026-10-03", "count": 18, "label": 1}, {"date": "2026-10-04", "count": 20, "label": 1}]}, label: "rows = 10/12 label 0 and 18/20 label 1" },
      { set: {"alt_rows": [{"date": "2026-10-11", "count": 20, "label": 0}, {"date": "2026-10-12", "count": 22, "label": 0}, {"date": "2026-10-13", "count": 24, "label": 0}, {"date": "2026-10-14", "count": 34, "label": 1}, {"date": "2026-10-15", "count": 36, "label": 1}, {"date": "2026-10-16", "count": 38, "label": 1}]}, label: "alt_rows = 20/22/24 label 0 and 34/36/38 label 1" },
      { set: {"test_rows": [{"date": "2026-10-21", "count": 10, "label": 1}, {"date": "2026-10-22", "count": 19, "label": 0}, {"date": "2026-10-23", "count": 30, "label": 1}, {"date": "2026-10-24", "count": 5, "label": 0}]}, label: "four other test rows" },
      { set: {"new_rows": [{"date": "2026-12-04", "count": 10}, {"date": "2026-12-05", "count": 30}]}, label: "two other new rows" },
      { call: "print(model_to_text({\"kind\": \"threshold\", \"limit\": 12.5}))", label: "model_to_text of a small dict" },
      { call: "print(text_to_model(\"kind=threshold\\nlimit=12.5\\nflag=1\\nname=box\"))", label: "text_to_model of four lines" },
      { call: "print(validate_model({\"kind\": \"threshold\"}, [\"kind\", \"limit\"]))", label: "validate_model with a missing key" },
      { call: "print(changed_keys({\"a\": 1, \"b\": 2}, {\"a\": 1, \"b\": 3, \"c\": 4}))", label: "changed_keys with one extra key" },
      { call: "print(score_model({\"kind\": \"threshold\", \"limit\": 10, \"below\": 0, \"above\": 1, \"trained_on\": 8}, [{\"count\": 5, \"label\": 0}, {\"count\": 15, \"label\": 1}, {\"count\": 20, \"label\": 1}]))", label: "score_model with trained_on 8" },
    ],
    good: [
      "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 20, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 22, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 18, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 22, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 24, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 26, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 18, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 21, \"label\": 1},\n    {\"date\": \"2026-11-24\", \"count\": 24, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2026-12-02\", \"count\": 17},\n    {\"date\": \"2026-12-03\", \"count\": 18},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return all(key in model for key in required)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-11-15\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-11-28\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(loaded, row)\n    print(row[\"date\"], row[\"count\"], label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint(\"ones:\", ones, \"zeros:\", zeros)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])",
    ],
    bad: [
      { name: "validate_model always returns True", code: "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 20, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 22, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 18, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 22, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 24, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 26, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 18, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 21, \"label\": 1},\n    {\"date\": \"2026-11-24\", \"count\": 24, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2026-12-02\", \"count\": 17},\n    {\"date\": \"2026-12-03\", \"count\": 18},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return True\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-11-15\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-11-28\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(loaded, row)\n    print(row[\"date\"], row[\"count\"], label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint(\"ones:\", ones, \"zeros:\", zeros)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])" },
      { name: "changed_keys ignores keys only in the second model", code: "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 20, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 22, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 14, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 18, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 22, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 24, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 26, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 16, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 18, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 21, \"label\": 1},\n    {\"date\": \"2026-11-24\", \"count\": 24, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2026-12-02\", \"count\": 17},\n    {\"date\": \"2026-12-03\", \"count\": 18},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return all(key in model for key in required)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-11-15\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-11-28\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(loaded, row)\n    print(row[\"date\"], row[\"count\"], label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint(\"ones:\", ones, \"zeros:\", zeros)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])" },
    ]
  },
  {
    key: "savedmodel:40",
    cases: [
      { set: {"rows": [{"date": "2026-12-01", "count": 20, "label": 0}, {"date": "2026-12-02", "count": 22, "label": 0}, {"date": "2026-12-03", "count": 28, "label": 1}, {"date": "2026-12-04", "count": 30, "label": 1}]}, label: "rows = 20/22 label 0 and 28/30 label 1" },
      { set: {"alt_rows": [{"date": "2026-12-11", "count": 40, "label": 0}, {"date": "2026-12-12", "count": 42, "label": 0}, {"date": "2026-12-13", "count": 44, "label": 0}, {"date": "2026-12-14", "count": 50, "label": 1}, {"date": "2026-12-15", "count": 52, "label": 1}, {"date": "2026-12-16", "count": 54, "label": 1}]}, label: "alt_rows = 40/42/44 label 0 and 50/52/54 label 1" },
      { set: {"test_rows": [{"date": "2026-12-21", "count": 10, "label": 1}, {"date": "2026-12-22", "count": 30, "label": 0}, {"date": "2026-12-23", "count": 33, "label": 1}, {"date": "2026-12-24", "count": 20, "label": 0}]}, label: "four other test rows" },
      { set: {"new_rows": [{"date": "2027-03-01", "count": 20}, {"date": "2027-03-02"}, {"date": "2027-03-03", "count": 40}]}, label: "three other new rows, one without count" },
      { call: "print(predict_row({\"kind\": \"threshold\", \"limit\": 10, \"below\": 0, \"above\": 1}, {\"count\": 10}))", label: "predict_row at the limit" },
      { call: "try:\n    predict_row({\"kind\": \"threshold\", \"limit\": 10, \"below\": 0, \"above\": 1}, {\"date\": \"x\"})\nexcept ValueError as e:\n    print(e)", label: "predict_row with no count" },
      { call: "print(changed_keys({\"a\": 1, \"b\": 2}, {\"a\": 1, \"b\": 3, \"c\": 4}))", label: "changed_keys with one extra key" },
      { call: "print(score_model({\"kind\": \"threshold\", \"limit\": 10, \"below\": 0, \"above\": 1, \"trained_on\": 5}, [{\"count\": 1, \"label\": 0}, {\"count\": 20, \"label\": 1}, {\"count\": 3, \"label\": 1}]))", label: "score_model on three rows" },
      { call: "print(validate_model({\"kind\": \"threshold\"}, [\"kind\", \"limit\"]))", label: "validate_model with a missing key" },
    ],
    good: [
      "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 34, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 36, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 31, \"label\": 0},\n    {\"date\": \"2026-11-24\", \"count\": 34, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2027-02-21\", \"count\": 28},\n    {\"date\": \"2027-02-22\"},\n    {\"date\": \"2027-02-23\", \"count\": 30},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return all(key in model for key in required)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_b = train_threshold(alt_rows)\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"test_score\"]\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nfor row in new_rows:\n    try:\n        label = predict_row(loaded, row)\n        print(row[\"date\"], row[\"count\"], label)\n    except ValueError as err:\n        print(\"skipped:\", err)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
    ],
    bad: [
      { name: "changed_keys ignores keys only in the second model", code: "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 34, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 36, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 31, \"label\": 0},\n    {\"date\": \"2026-11-24\", \"count\": 34, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2027-02-21\", \"count\": 28},\n    {\"date\": \"2027-02-22\"},\n    {\"date\": \"2027-02-23\", \"count\": 30},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return all(key in model for key in required)\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_b = train_threshold(alt_rows)\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"test_score\"]\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nfor row in new_rows:\n    try:\n        label = predict_row(loaded, row)\n        print(row[\"date\"], row[\"count\"], label)\n    except ValueError as err:\n        print(\"skipped:\", err)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")" },
      { name: "validate_model only checks the kind key", code: "rows = [\n    {\"date\": \"2026-11-01\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-02\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-03\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-04\", \"count\": 34, \"label\": 1},\n]\nalt_rows = [\n    {\"date\": \"2026-11-11\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-11-12\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-13\", \"count\": 28, \"label\": 0},\n    {\"date\": \"2026-11-14\", \"count\": 32, \"label\": 1},\n    {\"date\": \"2026-11-15\", \"count\": 34, \"label\": 1},\n    {\"date\": \"2026-11-16\", \"count\": 36, \"label\": 1},\n]\ntest_rows = [\n    {\"date\": \"2026-11-21\", \"count\": 26, \"label\": 0},\n    {\"date\": \"2026-11-22\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-11-23\", \"count\": 31, \"label\": 0},\n    {\"date\": \"2026-11-24\", \"count\": 34, \"label\": 1},\n]\nnew_rows = [\n    {\"date\": \"2027-02-21\", \"count\": 28},\n    {\"date\": \"2027-02-22\"},\n    {\"date\": \"2027-02-23\", \"count\": 30},\n]\ndef train_threshold(rows):\n    below = [r[\"count\"] for r in rows if r[\"label\"] == 0]\n    above = [r[\"count\"] for r in rows if r[\"label\"] == 1]\n    limit = (sum(below) / len(below) + sum(above) / len(above)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        if predict_row(model, row) == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    return \"\\n\".join(key + \"=\" + str(value) for key, value in model.items())\ndef parse_value(text):\n    try:\n        return int(text)\n    except ValueError:\n        pass\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    out = {}\n    for line in text.splitlines():\n        if \"=\" in line:\n            key, value = line.split(\"=\", 1)\n            out[key] = parse_value(value)\n    return out\ndef validate_model(model, required):\n    return \"kind\" in model\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_b = train_threshold(alt_rows)\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"test_score\"]\nprint(\"ok:\", loaded == model_a and validate_model(loaded, required))\nprint(\"date count pred\")\nfor row in new_rows:\n    try:\n        label = predict_row(loaded, row)\n        print(row[\"date\"], row[\"count\"], label)\n    except ValueError as err:\n        print(\"skipped:\", err)\nfor key in changed_keys(model_a, model_b):\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")" },
    ]
  },
  /* ---------- build 205 (B-061) hidden cases ---------- */

  {
    "key": "savedmodel:1",
    "cases": [
      {
        "set": {
          "bundle": [
            {
              "date": "2026-05-01",
              "count": 10,
              "label": 0
            },
            {
              "date": "2026-05-02",
              "count": 12,
              "label": 0
            },
            {
              "date": "2026-05-03",
              "count": 13,
              "label": 1
            }
          ]
        },
        "label": "bundle with 3 rows"
      },
      {
        "set": {
          "bundle": [
            {
              "date": "2026-05-01",
              "count": 10,
              "label": 0
            },
            {
              "date": "2026-05-02",
              "count": 12,
              "label": 0
            },
            {
              "date": "2026-05-03",
              "count": 13,
              "label": 1
            },
            {
              "date": "2026-05-04",
              "count": 14,
              "label": 1
            },
            {
              "date": "2026-05-05",
              "count": 15,
              "label": 1
            }
          ]
        },
        "label": "bundle with 5 rows"
      }
    ],
    "good": [
      "bundle = [{\"date\": \"2026-04-01\", \"count\": 20, \"label\": 0}, {\"date\": \"2026-04-02\", \"count\": 21, \"label\": 0}, {\"date\": \"2026-04-03\", \"count\": 22, \"label\": 0}, {\"date\": \"2026-04-04\", \"count\": 23, \"label\": 0}, {\"date\": \"2026-04-05\", \"count\": 24, \"label\": 0}, {\"date\": \"2026-04-06\", \"count\": 26, \"label\": 1}, {\"date\": \"2026-04-07\", \"count\": 27, \"label\": 1}, {\"date\": \"2026-04-08\", \"count\": 28, \"label\": 1}]\nprint(\"rows:\", len(bundle))\nprint(\"training ends\")\nprint(\"the saved model must still work tomorrow\")\nprint(\"a model is numbers and a rule\")"
    ],
    "bad": [
      {
        "name": "prints the shown row count",
        "code": "bundle = [{\"date\": \"2026-04-01\", \"count\": 20, \"label\": 0}, {\"date\": \"2026-04-02\", \"count\": 21, \"label\": 0}, {\"date\": \"2026-04-03\", \"count\": 22, \"label\": 0}, {\"date\": \"2026-04-04\", \"count\": 23, \"label\": 0}, {\"date\": \"2026-04-05\", \"count\": 24, \"label\": 0}, {\"date\": \"2026-04-06\", \"count\": 26, \"label\": 1}, {\"date\": \"2026-04-07\", \"count\": 27, \"label\": 1}, {\"date\": \"2026-04-08\", \"count\": 28, \"label\": 1}]\n# print(\"rows:\", len(bundle))\nprint(\"rows:\", 8)\nprint(\"training ends\")\nprint(\"the saved model must still work tomorrow\")\nprint(\"a model is numbers and a rule\")"
      }
    ]
  },
  {
    "key": "savedmodel:3",
    "cases": [
      {
        "set": {
          "model": {
            "kind": "flat",
            "limit": 30,
            "below": 2,
            "above": 7,
            "trained_on": 4
          }
        },
        "label": "model flat limit 30"
      },
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 12,
            "below": 1,
            "above": 0,
            "trained_on": 10
          }
        },
        "label": "model limit 12"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nprint(model)\nprint(\"keys:\", list(model.keys()))\nprint(\"kind:\", model[\"kind\"])\nprint(\"limit:\", model[\"limit\"])"
    ],
    "bad": [
      {
        "name": "prints the shown dict text",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\n# print(model); print(\"keys:\", list(model.keys())); print(\"kind:\", model[\"kind\"]); print(\"limit:\", model[\"limit\"])\nprint(\"{'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\")\nprint(\"keys: ['kind', 'limit', 'below', 'above', 'trained_on']\")\nprint(\"kind: threshold\")\nprint(\"limit: 24.5\")"
      }
    ]
  },
  {
    "key": "savedmodel:4",
    "cases": [
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 30,
            "below": 7,
            "above": 2,
            "trained_on": 4
          }
        },
        "call": "print(predict(model, 26))",
        "label": "model limit 30, package 26"
      },
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 10,
            "below": 3,
            "above": 9,
            "trained_on": 2
          }
        },
        "call": "print(predict(model, 9), predict(model, 10), predict(model, 11))",
        "label": "model limit 10, packages 9, 10, 11"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict(model, package):\n    if package < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nprint(\"predict 24:\", predict(model, 24))\nprint(\"predict 24.5:\", predict(model, 24.5))\nprint(\"predict 25:\", predict(model, 25))\nprint(\"no globals used\")"
    ],
    "bad": [
      {
        "name": "checks the fixed 24.5 limit instead of model limit",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict(model, package):\n    if package < model[\"limit\"]:\n        pass\n    if package < 24.5:\n        return model[\"below\"]\n    return model[\"above\"]\nprint(\"predict 24:\", predict(model, 24))\nprint(\"predict 24.5:\", predict(model, 24.5))\nprint(\"predict 25:\", predict(model, 25))\nprint(\"no globals used\")"
      }
    ]
  },
  {
    "key": "savedmodel:5",
    "cases": [
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 30,
            "below": 0,
            "above": 1,
            "trained_on": 4
          },
          "new_rows": [
            {
              "date": "2026-05-01",
              "count": 26
            },
            {
              "date": "2026-05-02",
              "count": 31
            },
            {
              "date": "2026-05-03",
              "count": 30
            }
          ]
        },
        "label": "model limit 30 with fresh new rows"
      },
      {
        "set": {
          "new_rows": [
            {
              "date": "2026-05-01",
              "count": 22
            },
            {
              "date": "2026-05-02",
              "count": 25
            }
          ]
        },
        "label": "two new rows"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [{\"date\": \"2026-04-21\", \"count\": 22}, {\"date\": \"2026-04-22\", \"count\": 25}, {\"date\": \"2026-04-23\", \"count\": 24}, {\"date\": \"2026-04-24\", \"count\": 28}]\ndef predict(model, carton):\n    if carton < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nones = 0\nzeros = 0\nfor parcel in new_rows:\n    label = predict(model, parcel[\"count\"])\n    print(parcel[\"date\"], parcel[\"count\"], \"->\", label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint(\"ones:\", ones, \"zeros:\", zeros)"
    ],
    "bad": [
      {
        "name": "uses the fixed 24.5 limit instead of model limit",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [{\"date\": \"2026-04-21\", \"count\": 22}, {\"date\": \"2026-04-22\", \"count\": 25}, {\"date\": \"2026-04-23\", \"count\": 24}, {\"date\": \"2026-04-24\", \"count\": 28}]\ndef predict(model, carton):\n    return model[\"below\"] if carton < 24.5 else model[\"above\"]\nones = 0\nzeros = 0\nfor parcel in new_rows:\n    label = predict(model, parcel[\"count\"])\n    print(parcel[\"date\"], parcel[\"count\"], \"->\", label)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nprint(\"ones:\", ones, \"zeros:\", zeros)"
      }
    ]
  },
  {
    "key": "savedmodel:7",
    "cases": [
      {
        "set": {
          "model": {
            "kind": "flat",
            "limit": 12,
            "below": 2,
            "above": 7
          }
        },
        "label": "model flat limit 12"
      },
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 30.5,
            "below": 0,
            "above": 1,
            "trained_on": 4,
            "version": "v2"
          }
        },
        "label": "model with extra keys"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nchest = []\nfor packet, crate in model.items():\n    chest.append(str(packet) + \"=\" + str(crate))\nprint(\"\\n\".join(chest))"
    ],
    "bad": [
      {
        "name": "hardcodes the key=value lines",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nprint(\"kind=threshold\")\nprint(\"limit=24.5\")\nprint(\"below=0\")\nprint(\"above=1\")\nprint(\"trained_on=8\")\n# chest = []\n# for packet, crate in model.items():\n#     chest.append(str(packet) + \"=\" + str(crate))\n# print(\"\\n\".join(chest))"
      }
    ]
  },
  {
    "key": "savedmodel:16",
    "cases": [
      {
        "call": "try:\n    check_required({\"kind\": \"threshold\"}, required)\n    print(\"no error\")\nexcept ValueError as err:\n    print(\"caught:\", err)",
        "label": "check_required with kind only"
      },
      {
        "call": "try:\n    check_required({\"kind\": \"threshold\", \"limit\": 4.0, \"below\": 0, \"above\": 1}, required)\n    print(\"no error\")\nexcept ValueError as err:\n    print(\"caught:\", err)",
        "label": "check_required missing trained_on"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef check_required(model, required):\n    for album in required:\n        if album not in model:\n            raise ValueError(\"model is missing key: \" + album)\n    return True\nbad = dict(model)\ndel bad[\"trained_on\"]\ntry:\n    check_required(bad, required)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"a loud error stops a bad model before it predicts\")"
    ],
    "bad": [
      {
        "name": "only checks the trained_on key",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef check_required(model, required):\n    for album in required:\n        if album not in model and album == \"trained_on\":\n            raise ValueError(\"model is missing key: \" + album)\n    return True\nbad = dict(model)\ndel bad[\"trained_on\"]\ntry:\n    check_required(bad, required)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"a loud error stops a bad model before it predicts\")"
      }
    ]
  },
  {
    "key": "savedmodel:17",
    "cases": [
      {
        "call": "try:\n    print(validate_model({\"kind\": \"flat\", \"limit\": 10, \"below\": 0, \"above\": 1, \"trained_on\": 3}, required))\nexcept ValueError:\n    print(\"rejected\")",
        "label": "validate_model rejects flat kind"
      },
      {
        "call": "try:\n    print(validate_model({\"kind\": \"threshold\", \"limit\": \"ten\", \"below\": 0, \"above\": 1, \"trained_on\": 3}, required))\nexcept ValueError:\n    print(\"rejected\")",
        "label": "validate_model rejects text limit"
      },
      {
        "call": "try:\n    print(validate_model({\"kind\": \"threshold\", \"limit\": 8, \"below\": 0, \"above\": 1, \"trained_on\": 5}, required))\nexcept ValueError:\n    print(\"rejected\")",
        "label": "validate_model accepts a valid other model"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    return True\nprint(\"valid:\", validate_model(model, required))\nprint(\"checked keys:\", len(required))"
    ],
    "bad": [
      {
        "name": "does not check the limit type",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    # if not isinstance(model[\"limit\"], (int, float)):\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    return True\nprint(\"valid:\", validate_model(model, required))\nprint(\"checked keys:\", len(required))"
      }
    ]
  },
  {
    "key": "savedmodel:19",
    "cases": [
      {
        "set": {
          "new_rows": [
            {
              "date": "2026-05-01",
              "count": 10
            },
            {
              "date": "2026-05-02",
              "value": 12
            },
            {
              "date": "2026-05-03",
              "count": 30
            }
          ]
        },
        "label": "new rows with one row missing count"
      },
      {
        "set": {
          "new_rows": [
            {
              "date": "2026-05-01",
              "count": 10
            },
            {
              "date": "2026-05-02",
              "count": 12
            },
            {
              "date": "2026-05-03",
              "count": 30
            },
            {
              "date": "2026-05-04",
              "count": 31
            },
            {
              "date": "2026-05-05",
              "value": 9
            }
          ]
        },
        "label": "five new rows"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [{\"date\": \"2026-04-21\", \"count\": 22}, {\"date\": \"2026-04-22\", \"count\": 25}, {\"date\": \"2026-04-23\", \"count\": 24}, {\"date\": \"2026-04-24\", \"count\": 28}]\nprint(\"model expects column: count\")\nfor dossier in new_rows:\n    print(dossier[\"date\"], \"has count:\", \"count\" in dossier)"
    ],
    "bad": [
      {
        "name": "prints the shown rows without checking the keys",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [{\"date\": \"2026-04-21\", \"count\": 22}, {\"date\": \"2026-04-22\", \"count\": 25}, {\"date\": \"2026-04-23\", \"count\": 24}, {\"date\": \"2026-04-24\", \"count\": 28}]\nprint(\"model expects column: count\")\nprint(\"2026-04-21 has count: true\")\nprint(\"2026-04-22 has count: true\")\nprint(\"2026-04-23 has count: true\")\nprint(\"2026-04-24 has count: true\")\n# for dossier in new_rows: print(dossier[\"date\"], \"has count:\", \"count\" in dossier)"
      }
    ]
  },
  {
    "key": "savedmodel:20",
    "cases": [
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 30,
            "below": 7,
            "above": 2,
            "trained_on": 4
          }
        },
        "call": "print(predict_row(model, {\"count\": 26}), predict_row(model, {\"count\": 31}))",
        "label": "model limit 30 with counts 26 and 31"
      },
      {
        "set": {
          "model": {
            "kind": "threshold",
            "limit": 10,
            "below": 3,
            "above": 9,
            "trained_on": 4
          }
        },
        "call": "try:\n    print(predict_row(model, {\"date\": \"x\"}))\nexcept ValueError as err:\n    print(\"caught:\", err)",
        "label": "row missing count"
      }
    ],
    "good": [
      "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict_row(model, folio):\n    if \"count\" not in folio:\n        raise ValueError(\"row is missing column: count\")\n    value = folio[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nbad_row = {\"date\": \"2026-04-21\", \"value\": 25}\ntry:\n    predict_row(model, bad_row)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"the row must have the count column\")"
    ],
    "bad": [
      {
        "name": "uses the fixed 24.5 limit for the label",
        "code": "model = {\"kind\": \"threshold\", \"limit\": 24.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict_row(model, folio):\n    if \"count\" not in folio:\n        raise ValueError(\"row is missing column: count\")\n    value = folio[\"count\"]\n    if value < 24.5:\n        return model[\"below\"]\n    return model[\"above\"]\nbad_row = {\"date\": \"2026-04-21\", \"value\": 25}\ntry:\n    predict_row(model, bad_row)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"the row must have the count column\")"
      }
    ]
  }
];
