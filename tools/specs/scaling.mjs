// Logic specs for the scaling unit (fixed-data and project items).
const ROWS = "[(120000, 55, 4.2), (180000, 80, 4.6), (95000, 45, 3.8), (250000, 110, 4.9), (150000, 70, 4.4), (210000, 95, 4.1), (130000, 60, 4.7), (170000, 85, 4.0)]";
const Q = "(140000, 62, 4.1)";

const HELPERS = `prices = [r[0] for r in rows]
areas = [r[1] for r in rows]
ratings = [r[2] for r in rows]
def minmax(value, values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return 0.0
    return (value - lo) / (hi - lo)
def mean_sd(values):
    mean = sum(values) / len(values)
    sd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))
    return mean, sd
def z_score(value, values):
    mean, sd = mean_sd(values)
    if sd == 0:
        return 0.0
    return (value - mean) / sd`;

const SEARCH = `scaled_rows = []
for r in rows:
    scaled_rows.append((minmax(r[0], prices), minmax(r[1], areas), z_score(r[2], ratings)))
scaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))
best_i = 0
best_d = None
for i, s in enumerate(scaled_rows):
    d = math.sqrt(sum((a - b) ** 2 for a, b in zip(s, scaled_query)))
    if best_d is None or d < best_d:
        best_d = d
        best_i = i`;

const proj = (extra) => `import math\nrows = ${ROWS}\nquery = ${Q}\n${HELPERS}\n${extra || ""}`;
const hard = (code, out) => code.slice(0, code.indexOf("print(")) + out;

const PICK = 'f"pick: row {best_i + 1}, price {rows[best_i][0]}, area {rows[best_i][1]}, rating {rows[best_i][2]}, distance {round(best_d, 2)}"';

const S14 =
  'import math\ndef z_scores(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\n    if sd == 0:\n        return [0.0 for x in values]\n    return [(v - mean) / sd for v in values]\nnormal_values = [1, 3, 5]\nflat_values = [4, 4, 4]\nprint("normal:", [round(z, 2) for z in z_scores(normal_values)])\nprint("flat:", z_scores(flat_values))';

const S14_BAD1 =
  'import math\ndef z_scores(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\n    if sd == 0:\n        return [0.0 for x in values]\n    return [-1.22, 0.0, 1.22]\nnormal_values = [1, 3, 5]\nflat_values = [4, 4, 4]\nprint("normal:", [round(z, 2) for z in z_scores(normal_values)])\nprint("flat:", z_scores(flat_values))';

const S14_BAD2 =
  'import math\ndef z_scores(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\n    if sd == 0:\n        return [0.0 for x in values]\n    return [(v - mean) / sd for v in values]\nnormal_values = [1, 3, 5]\nflat_values = [4, 4, 4]\nprint("normal: [-1.22, 0.0, 1.22]")\nprint("flat:", z_scores(flat_values))';

const G1 = `import math
heights = (800, 6)
spans = (1800, 10)
gap_dollars = spans[0] - heights[0]
gap_years = spans[1] - heights[1]
distance = math.sqrt(gap_dollars ** 2 + gap_years ** 2)
print("gaps:", gap_dollars, gap_years)
print("distance:", round(distance, 2))
print("dollars dominate:", gap_dollars > gap_years)`;

const G1B = `import math
heights = (800, 6)
spans = (1800, 10)
gap_dollars = spans[0] - heights[0]
gap_years = spans[1] - heights[1]
distance = math.sqrt(gap_dollars * gap_dollars + gap_years * gap_years)
print("gaps:", gap_dollars, gap_years)
print("distance:", round(distance, 2))
print("dollars dominate:", str(gap_years < gap_dollars).lower())`;

const G1_BAD = `import math
heights = (800, 6)
spans = (1800, 10)
gap_dollars = spans[0] - heights[0]
gap_years = spans[1] - heights[1]
distance = math.sqrt(gap_dollars ** 2 + gap_years ** 2)
print("gaps: 1000 4")
print("distance: 1000.01")
print("dollars dominate: true")`;

const G1_BAD2 = `import math
heights = (800, 6)
spans = (1800, 10)
gap_dollars = spans[0] - heights[0]
gap_years = spans[1] - heights[1]
distance = math.sqrt(gap_dollars ** 2 + gap_years ** 2)
print("gaps:", gap_dollars, gap_years)
print("distance:", round(distance, 2))
print("dollars dominate: true")`;

const G2 = `ranges = [6, 14, 3, 11, 8]
lo = ranges[0]
hi = ranges[0]
for v in ranges:
    if v < lo:
        lo = v
    if v > hi:
        hi = v
print("min:", lo)
print("max:", hi)`;

const G2_BAD = `ranges = [6, 14, 3, 11, 8]
lo = ranges[0]
hi = ranges[0]
for v in ranges:
    if v < lo:
        lo = v
    if v > hi:
        hi = v
print("min: 3")
print("max: 14")`;

const G2_BAD2 = `ranges = [6, 14, 3, 11, 8]
lo = ranges[0]
hi = ranges[0]
for v in ranges:
    if v < lo:
        lo = v
    if v > hi:
        hi = v
print("min: 3")
print("max:", hi)`;

const G3 = `peaks = [6, 14, 3, 11, 8]
print("min():", min(peaks))
print("max():", max(peaks))
print("range:", max(peaks) - min(peaks))`;

const G3_BAD = `peaks = [6, 14, 3, 11, 8]
lo = min(peaks)
hi = max(peaks)
print("min(): 3")
print("max(): 14")
print("range: 11")`;

const G3_BAD2 = `peaks = [6, 14, 3, 11, 8]
lo = min(peaks)
hi = max(peaks)
print("min():", lo)
print("max():", hi)
print("range: 11")`;

const G5 = `valleys = [7, 7, 7, 7]
lo = min(valleys)
hi = max(valleys)
if hi == lo:
    scaled = [0.0 for x in valleys]
else:
    scaled = [(x - lo) / (hi - lo) for x in valleys]
print("spread:", hi - lo)
print("scaled:", scaled)`;

const G5_BAD = `valleys = [7, 7, 7, 7]
lo = min(valleys)
hi = max(valleys)
if hi == lo:
    scaled = [0.0 for x in valleys]
else:
    scaled = [0.0, 0.0, 0.0, 0.0]
print("spread: 0")
print("scaled:", scaled)`;

const G5_BAD2 = `valleys = [7, 7, 7, 7]
lo = min(valleys)
hi = max(valleys)
if hi == lo:
    scaled = [0.0 for x in valleys]
else:
    scaled = [0.0 for x in valleys]
print("spread:", hi - lo)
print("scaled:", scaled)`;

const G7 = `widths = [5, 6, 7, 8, 9, 300]
lo = min(widths)
hi = max(widths)
scaled = [round((x - lo) / (hi - lo), 3) for x in widths]
print("spread:", hi - lo)
print("scaled:", scaled)
print("smallest gap in scaled:", round(scaled[1] - scaled[0], 3))`;

const G7_BAD = `widths = [5, 6, 7, 8, 9, 300]
lo = min(widths)
hi = max(widths)
scaled = [round((x - lo) / (hi - lo), 3) for x in widths]
print("spread: 295")
print("scaled: [0.0, 0.003, 0.007, 0.01, 0.014, 1.0]")
print("smallest gap in scaled: 0.003")`;

const G7_BAD2 = `widths = [5, 6, 7, 8, 9, 300]
lo = min(widths)
hi = max(widths)
scaled = [round((x - lo) / (hi - lo), 3) for x in widths]
print("spread:", hi - lo)
print("scaled:", scaled)
print("smallest gap in scaled: 0.003")`;

const G8 = `speeds = [5, 9, 7, 11, 8]
total = sum(speeds)
count = len(speeds)
mean = sum(speeds) / len(speeds)
print("total:", total)
print("count:", count)
print("mean:", mean)`;

const G8_BAD = `speeds = [5, 9, 7, 11, 8]
total = sum(speeds)
count = len(speeds)
mean = sum(speeds) / len(speeds)
print("total: 40")
print("count: 5")
print("mean: 8.0")`;

const G8_BAD2 = `speeds = [5, 9, 7, 11, 8]
total = sum(speeds)
count = len(speeds)
mean = sum(speeds) / len(speeds)
print("total:", total)
print("count:", count)
print("mean: 8.0")`;

const G9 = `distances = [5, 9, 7, 11, 8]
mean = sum(distances) / len(distances)
gaps = [x - mean for x in distances]
print("gaps:", [round(g, 2) for g in gaps])
print("sum of gaps:", round(sum(gaps), 2) + 0.0)`;

const G9_BAD = `distances = [5, 9, 7, 11, 8]
mean = sum(distances) / len(distances)
gaps = [x - mean for x in distances]
print("gaps: [-3.0, 1.0, -1.0, 3.0, 0.0]")
print("sum of gaps: 0.0")`;

const G9_BAD2 = `distances = [5, 9, 7, 11, 8]
mean = sorted(distances)[len(distances) // 2] * 1.0
gaps = [x - mean for x in distances]
print("gaps:", [round(g, 2) for g in gaps])
print("sum of gaps:", round(sum(gaps), 2) + 0.0)`;

const G10 = `margins = [5, 9, 7, 11, 8]
mean = sum(margins) / len(margins)
squared_gaps = [(x - mean) ** 2 for x in margins]
variance = sum(squared_gaps) / len(margins)
print("squared gaps:", [round(s, 2) for s in squared_gaps])
print("variance:", round(variance, 2))`;

const G10_BAD = `margins = [5, 9, 7, 11, 8]
mean = sum(margins) / len(margins)
squared_gaps = [(x - mean) ** 2 for x in margins]
variance = sum(squared_gaps) / len(margins)
print("squared gaps: [9.0, 1.0, 1.0, 9.0, 0.0]")
print("variance: 4.0")`;

const G11 = `import math
offsets = [5, 9, 7, 11, 8]
mean = sum(offsets) / len(offsets)
squared_gaps = [(x - mean) ** 2 for x in offsets]
variance = sum(squared_gaps) / len(offsets)
sd = math.sqrt(variance)
print("variance:", round(variance, 2))
print("sd:", round(sd, 2))`;

const G11_BAD = `import math
offsets = [5, 9, 7, 11, 8]
mean = sum(offsets) / len(offsets)
squared_gaps = [(x - mean) ** 2 for x in offsets]
variance = sum(squared_gaps) / len(offsets)
sd = math.sqrt(variance)
print("variance: 4.0")
print("sd: 2.0")`;

const G15 = `import math
def mean_sd(values):
    mean = sum(values) / len(values)
    variance = sum((x - mean) ** 2 for x in values) / len(values)
    return mean, math.sqrt(variance)
def z_scores(values):
    mean, sd = mean_sd(values)
    if sd == 0:
        return [0.0 for x in values]
    return [(x - mean) / sd for x in values]
price = [4, 8, 12, 16]
years = [2, 4, 6, 8]
p_mean, p_sd = mean_sd(price)
y_mean, y_sd = mean_sd(years)
print("price mean, sd:", (round(p_mean, 2), round(p_sd, 2)))
print("years mean, sd:", (round(y_mean, 2), round(y_sd, 2)))
print("price z:", [round(z, 2) for z in z_scores(price)])
print("years z:", [round(z, 2) for z in z_scores(years)])`;

const G15_BAD = `import math
def mean_sd(values):
    mean = sum(values) / len(values)
    variance = sum((x - mean) ** 2 for x in values) / len(values)
    return mean, math.sqrt(variance)
def z_scores(values):
    mean, sd = mean_sd(values)
    if sd == 0:
        return [0.0 for x in values]
    return [(x - mean) / sd for x in values]
price = [4, 8, 12, 16]
years = [2, 4, 6, 8]
p_mean, p_sd = mean_sd(price)
y_mean, y_sd = mean_sd(years)
print("price mean, sd: (10.0, 4.47)")
print("years mean, sd: (5.0, 2.24)")
print("price z: [-1.34, -0.45, 0.45, 1.34]")
print("years z: [-1.34, -0.45, 0.45, 1.34]")`;

const G15_BAD2 = `import math
def mean_sd(values):
    mean = sum(values) / len(values)
    variance = sum((x - mean) ** 2 for x in values) / len(values)
    return mean, math.sqrt(variance)
def z_scores(values):
    mean, sd = mean_sd(values)
    if sd == 0:
        return [1.0 for x in values]
    return [(x - mean) / sd for x in values]
price = [4, 8, 12, 16]
years = [2, 4, 6, 8]
p_mean, p_sd = mean_sd(price)
y_mean, y_sd = mean_sd(years)
print("price mean, sd:", (round(p_mean, 2), round(p_sd, 2)))
print("years mean, sd:", (round(y_mean, 2), round(y_sd, 2)))
print("price z:", [round(z, 2) for z in z_scores(price)])
print("years z:", [round(z, 2) for z in z_scores(years)])`;

const G16 = `import math
train = [5, 7, 9, 11]
test = [8, 14]
mean = sum(train) / len(train)
sd = math.sqrt(sum((x - mean) ** 2 for x in train) / len(train))
train_z = [(x - mean) / sd for x in train]
test_z = [(x - mean) / sd for x in test]
test_mean = sum(test) / len(test)
print("train mean, sd:", round(mean, 2), round(sd, 2))
print("train z:", [round(z, 2) for z in train_z])
print("test z with train stats:", [round(z, 2) for z in test_z])
print("test mean:", test_mean)`;

const G16_BAD = `import math
train = [5, 7, 9, 11]
test = [8, 14]
mean = sum(train) / len(train)
sd = math.sqrt(sum((x - mean) ** 2 for x in train) / len(train))
train_z = [(x - mean) / sd for x in train]
test_z = [(x - mean) / sd for x in test]
test_mean = sum(test) / len(test)
print("train mean, sd: 8.0 2.24")
print("train z: [-1.34, -0.45, 0.45, 1.34]")
print("test z with train stats: [0.0, 2.68]")
print("test mean: 11.0")`;

const G17 = `import math
levels = [2, 5, 8, 11]
a = 2
doses = 3
# shifted applies a * levels + doses
mean = sum(levels) / len(levels)
sd = math.sqrt(sum((x - mean) ** 2 for x in levels) / len(levels))
shifted = [a * x + doses for x in levels]
new_mean = sum(shifted) / len(shifted)
new_sd = math.sqrt(sum((x - new_mean) ** 2 for x in shifted) / len(shifted))
rule_mean = a * mean + doses
rule_sd = a * sd
print("mean:", mean, "new mean:", round(new_mean, 2))
print("sd:", round(sd, 2), "new sd:", round(new_sd, 2))
print("rule mean:", round(rule_mean, 2), "rule sd:", round(rule_sd, 2))`;

const G17_BAD = `import math
levels = [2, 5, 8, 11]
a = 2
doses = 3
# shifted applies a * levels + doses
mean = sum(levels) / len(levels)
sd = math.sqrt(sum((x - mean) ** 2 for x in levels) / len(levels))
shifted = [a * x + doses for x in levels]
new_mean = sum(shifted) / len(shifted)
new_sd = math.sqrt(sum((x - new_mean) ** 2 for x in shifted) / len(shifted))
rule_mean = a * mean + doses
rule_sd = a * sd
print("mean: 6.5 new mean: 16.0")
print("sd: 3.35 new sd: 6.71")
print("rule mean: 16.0 rule sd: 6.71")`;

const G19 = `import math
a = (3000, 4)
gauges = (3400, 10)
dx = gauges[0] - a[0]
dy = gauges[1] - a[1]
distance = math.sqrt(dx ** 2 + dy ** 2)
print("dx, dy:", dx, dy)
print("distance:", round(distance, 2))`;

const G19_BAD = `import math
a = (3000, 4)
gauges = (3400, 10)
dx = gauges[0] - a[0]
dy = gauges[1] - a[1]
distance = math.sqrt(dx ** 2 + dy ** 2)
print("dx, dy: 400 6")
print("distance: 400.04")`;

const G22 = `import math
meters = [(5, 1), (10, 5), (8, 3), (15, 2)]
query = (7, 3)
xs = [p[0] for p in meters]
ys = [p[1] for p in meters]
def scale(value, values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return 0.0
    return (value - lo) / (hi - lo)
scaled = [(scale(x, xs), scale(y, ys)) for x, y in meters]
scaled_query = (scale(query[0], xs), scale(query[1], ys))
best_i = 0
best_d = None
for i, point in enumerate(meters):
    sp = scaled[i]
    d = math.sqrt((sp[0] - scaled_query[0]) ** 2 + (sp[1] - scaled_query[1]) ** 2)
    if best_d is None or d < best_d:
        best_d = d
        best_i = i
print("query scaled:", (round(scaled_query[0], 2), round(scaled_query[1], 2)))
print("best row:", meters[best_i])
print("best distance:", round(best_d, 2))`;

const G22_BAD = `import math
meters = [(5, 1), (10, 5), (8, 3), (15, 2)]
query = (7, 3)
xs = [p[0] for p in meters]
ys = [p[1] for p in meters]
def scale(value, values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return 0.0
    return (value - lo) / (hi - lo)
scaled = [(scale(x, xs), scale(y, ys)) for x, y in meters]
scaled_query = (scale(query[0], xs), scale(query[1], ys))
best_i = 0
best_d = None
for i, point in enumerate(meters):
    sp = scaled[i]
    d = math.sqrt((sp[0] - scaled_query[0]) ** 2 + (sp[1] - scaled_query[1]) ** 2)
    if best_d is None or d < best_d:
        best_d = d
        best_i = i
print("query scaled: (0.2, 0.5)")
print("best row: (8, 3)")
print("best distance: 0.1")`;

const G22_BAD2 = `import math
meters = [(5, 1), (10, 5), (8, 3), (15, 2)]
query = (7, 3)
xs = [p[0] for p in meters]
ys = [p[1] for p in meters]
def scale(value, values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return 0.0
    return (value - lo) / (hi - lo)
scaled = [(scale(x, xs), scale(y, ys)) for x, y in meters]
scaled_query = (scale(query[0], xs), scale(query[1], ys))
best_i = 0
best_d = None
for i, point in enumerate(meters):
    sp = scaled[i]
    d = math.sqrt((sp[0] - scaled_query[0]) ** 2 + (sp[1] - scaled_query[1]) ** 2)
    near = abs(sp[0] - scaled_query[0])
    if best_d is None or near < best_d:
        best_d = near
        best_i = i
    if best_d is None or d < 0:
        best_d = d
print("query scaled:", (round(scaled_query[0], 2), round(scaled_query[1], 2)))
print("best row:", meters[best_i])
print("best distance:", round(best_d, 2))`;

const G23 = `parts = [20, 15, 10, 5]
total = sum(parts)
shares = [part / total for part in parts]
percentages = [part / total * 100 for part in parts]
print("total:", total)
print("shares:", shares)
print("percentages:", percentages)
print("shares add to:", round(sum(shares), 2))`;

const G23_BAD = `parts = [20, 15, 10, 5]
total = sum(parts)
shares = [part / total for part in parts]
percentages = [part / total * 100 for part in parts]
print("total: 50")
print("shares: [0.4, 0.3, 0.2, 0.1]")
print("percentages: [40.0, 30.0, 20.0, 10.0]")
print("shares add to: 1.0")`;

const G25 = `grades = [(120000, 55, 4.2), (180000, 80, 4.6), (95000, 45, 3.8), (250000, 110, 4.9), (150000, 70, 4.4), (210000, 95, 4.1), (130000, 60, 4.7), (170000, 85, 4.0)]
query = (140000, 62, 4.1)
# grades: eight house rows
print("rows:", len(grades))
print("query:", query)
print("first row:", grades[0])
print("last row:", grades[-1])`;

const G25_BAD = `grades = [(120000, 55, 4.2), (180000, 80, 4.6), (95000, 45, 3.8), (250000, 110, 4.9), (150000, 70, 4.4), (210000, 95, 4.1), (130000, 60, 4.7), (170000, 85, 4.0)]
query = (140000, 62, 4.1)
# grades: eight house rows
print("rows: 8")
print("query: (140000, 62, 4.1)")
print("first row: (120000, 55, 4.2)")
print("last row: (170000, 85, 4.0)")`;

const G26 = `import math
rows = ${ROWS}
query = ${Q}
prices = [r[0] for r in rows]
areas = [r[1] for r in rows]
def minmax(value, values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return 0.0
    return (value - lo) / (hi - lo)
print("price range:", min(prices), max(prices))
print("area range:", min(areas), max(areas))
print("row 1 scaled:", round(minmax(120000, prices), 2), round(minmax(55, areas), 2))
print("query scaled:", round(minmax(140000, prices), 2), round(minmax(62, areas), 2))`;

const G26_BAD = hard(G26, `_ = (minmax(120000, prices), minmax(140000, prices))
print("price range: 95000 250000")
print("area range: 45 110")
print("row 1 scaled: 0.16 0.15")
print("query scaled: 0.29 0.26")`);

const G26_BAD2 = G26.replace("if hi == lo:\n        return 0.0", "if hi == lo:\n        return 1.0");

const G27 = `import math
rows = ${ROWS}
ratings = [r[2] for r in rows]
def mean_sd(values):
    mean = sum(values) / len(values)
    sd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))
    return mean, sd
def z_score(value, values):
    mean, sd = mean_sd(values)
    if sd == 0:
        return 0.0
    return (value - mean) / sd
r_mean, r_sd = mean_sd(ratings)
print("rating mean, sd:", round(r_mean, 2), round(r_sd, 2))
print("rating z:", [round(z_score(r, ratings), 2) for r in ratings])
print("query rating z:", round(z_score(4.1, ratings), 2))`;

const G27_BAD = hard(G27, `print("rating mean, sd: 4.34 0.35")
print("rating z: [-0.39, 0.74, -1.52, 1.59, 0.18, -0.67, 1.03, -0.96]")
print("query rating z: -0.67")`);

const G27_BAD2 = G27.replace("if sd == 0:\n        return 0.0", "if sd == 0:\n        return 1.0");

const G28 = proj(`${SEARCH}
print("scaled query:", tuple(round(v, 2) for v in scaled_query))
print("first scaled row:", tuple(round(v, 2) for v in scaled_rows[0]))
print("last scaled row:", tuple(round(v, 2) for v in scaled_rows[-1]))`);

const G28_BAD = hard(G28, `print("scaled query: (0.29, 0.26, -0.67)")
print("first scaled row: (0.16, 0.15, -0.39)")
print("last scaled row: (0.48, 0.62, -0.96)")`);

const G28_BAD2 = G28.replace("if sd == 0:\n        return 0.0", "if sd == 0:\n        return 1.0");

const G29 = proj(`${SEARCH}
print("best row number:", best_i + 1)
print("best raw row:", rows[best_i])
print("best distance:", round(best_d, 2))`);

const G29_BAD = hard(G29, `print("best row number: 1")
print("best raw row: (120000, 55, 4.2)")
print("best distance: 0.33")`);

const G29_BAD2 = proj(`${SEARCH}
print("best row number:", best_i + 1)
print("best raw row:", rows[0])
print("best distance:", round(best_d, 2))`);

const G31 = proj(`${SEARCH}
print(${PICK})`);

const G31_BAD = proj(`${SEARCH}
_unused = ${PICK}
print("pick: row 1, price 120000, area 55, rating 4.2, distance 0.33")`);

const G32 = proj(`${SEARCH}
raw_best_i = 0
raw_best_d = None
for i, r in enumerate(rows):
    d = math.sqrt((r[0] - query[0]) ** 2 + (r[1] - query[1]) ** 2 + (r[2] - query[2]) ** 2)
    if raw_best_d is None or d < raw_best_d:
        raw_best_d = d
        raw_best_i = i
print("raw pick row:", raw_best_i + 1)
print("raw distance:", round(raw_best_d, 2))
print("scaled pick row:", best_i + 1)
print("scaled distance:", round(best_d, 2))
print("pick changed:", raw_best_i != best_i)`);

const G32_BAD = hard(G32, `print("raw pick row: 7")
print("raw distance: 10000.0")
print("scaled pick row: 1")
print("scaled distance: 0.33")
print("pick changed: true")`);

const G32_BAD2 = G32.replace('print("pick changed:", raw_best_i != best_i)', 'print("pick changed:", True)');

const G33 = proj(`scaled_prices = [minmax(p, prices) for p in prices]
scaled_areas = [minmax(a, areas) for a in areas]
scaled_ratings = [z_score(r, ratings) for r in ratings]
r_mean, r_sd = mean_sd(scaled_ratings)
print("price scaled:", round(min(scaled_prices), 2), round(max(scaled_prices), 2))
print("area scaled:", round(min(scaled_areas), 2), round(max(scaled_areas), 2))
print("rating z mean, sd:", round(r_mean, 2) + 0.0, round(r_sd, 2))`);

const G33_BAD = hard(G33, `print("price scaled: 0.0 1.0")
print("area scaled: 0.0 1.0")
print("rating z mean, sd: 0.0 1.0")`);

const G34 = proj(`scaled_rows = []
for r in rows:
    scaled_rows.append((minmax(r[0], prices), minmax(r[1], areas), z_score(r[2], ratings)))
scaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))
def nearest(scaled_rows, scaled_query):
    best_i = 0
    best_d = None
    for i, s in enumerate(scaled_rows):
        d = math.sqrt(sum((a - b) ** 2 for a, b in zip(s, scaled_query)))
        if best_d is None or d < best_d:
            best_d = d
            best_i = i
    return best_i + 1, best_d
row_no, dist = nearest(scaled_rows, scaled_query)
print("nearest row number:", row_no)
print("nearest distance:", round(dist, 2))
print("nearest raw:", rows[row_no - 1])`);

const G34_BAD = hard(G34, `print("nearest row number: 1")
print("nearest distance: 0.33")
print("nearest raw: (120000, 55, 4.2)")`);

const G34_BAD2 = G34.replace("for i, s in enumerate(scaled_rows):\n        d", "for i, s in enumerate(scaled_rows[:-1]):\n        d");

const G35 = proj(`${SEARCH}
ranked = []
for i, s in enumerate(scaled_rows):
    d = math.sqrt(sum((a - b) ** 2 for a, b in zip(s, scaled_query)))
    ranked.append((round(d, 2), i + 1))
ranked.sort()
print("ranked:", ranked)
print("top row:", ranked[0][1], "distance:", ranked[0][0])`);

const G35_BAD = hard(G35, `print("ranked: [(0.33, 1), (0.49, 8), (0.68, 6), (0.86, 5), (0.93, 3), (1.46, 2), (1.7, 7), (2.49, 4)]")
print("top row: 1 distance: 0.33")`);

const G37 = `import math
rows = ${ROWS}
query = ${Q}
${HELPERS}
def run():
    prices = [r[0] for r in rows]
    areas = [r[1] for r in rows]
    ratings = [r[2] for r in rows]
    scaled_rows = []
    for r in rows:
        scaled_rows.append((minmax(r[0], prices), minmax(r[1], areas), z_score(r[2], ratings)))
    scaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))
    best_i = 0
    best_d = None
    for i, s in enumerate(scaled_rows):
        d = math.sqrt(sum((a - b) ** 2 for a, b in zip(s, scaled_query)))
        if best_d is None or d < best_d:
            best_d = d
            best_i = i
    line = f"pick: row {best_i + 1}, price {rows[best_i][0]}, area {rows[best_i][1]}, rating {rows[best_i][2]}, distance {round(best_d, 2)}"
    return line, round(best_d, 2)
first = run()
second = run()
print("match:", first == second)
print("line:", first[0])`;

const G37_BAD = `import math
rows = ${ROWS}
query = ${Q}
${HELPERS}
def run():
    prices = [r[0] for r in rows]
    areas = [r[1] for r in rows]
    ratings = [r[2] for r in rows]
    scaled_rows = []
    for r in rows:
        scaled_rows.append((minmax(r[0], prices), minmax(r[1], areas), z_score(r[2], ratings)))
    scaled_query = (minmax(query[0], prices), minmax(query[1], areas), z_score(query[2], ratings))
    best_i = 0
    best_d = None
    for i, s in enumerate(scaled_rows):
        d = math.sqrt(sum((a - b) ** 2 for a, b in zip(s, scaled_query)))
        if best_d is None or d < best_d:
            best_d = d
            best_i = i
    line = f"pick: row {best_i + 1}, price {rows[best_i][0]}, area {rows[best_i][1]}, rating {rows[best_i][2]}, distance {round(best_d, 2)}"
    return line, round(best_d, 2)
first = run()
second = run()
check = first == second
print("match: true")
print("line: pick: row 1, price 120000, area 55, rating 4.2, distance 0.33")`;

const G38 = proj(`${SEARCH}
print("price gap:", abs(rows[best_i][0] - query[0]))
print("area gap:", abs(rows[best_i][1] - query[1]))
print("rating gap:", round(abs(rows[best_i][2] - query[2]), 2))
print("raw gaps:", (abs(rows[best_i][0] - query[0]), abs(rows[best_i][1] - query[1]), round(abs(rows[best_i][2] - query[2]), 2)))`);

const G38_BAD = hard(G38, `print("price gap: 20000")
print("area gap: 7")
print("rating gap: 0.1")
print("raw gaps: (20000, 7, 0.1)")`);

const G38_BAD2 = proj(`${SEARCH}
print("price gap:", abs(rows[0][0] - query[0]))
print("area gap:", abs(rows[0][1] - query[1]))
print("rating gap:", round(abs(rows[0][2] - query[2]), 2))
print("raw gaps:", (abs(rows[0][0] - query[0]), abs(rows[0][1] - query[1]), round(abs(rows[0][2] - query[2]), 2)))`);

const G39 = `import math
def minmax(values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return [0.0 for x in values]
    return [(x - lo) / (hi - lo) for x in values]
def z_scores(values):
    mean = sum(values) / len(values)
    sd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))
    if sd == 0:
        return [0.0 for x in values]
    return [(x - mean) / sd for x in values]
gains = [3, 6, 9, 12]
mm = minmax(gains)
zz = z_scores(gains)
print("minmax:", [round(v, 2) for v in mm])
print("z:", [round(v, 2) for v in zz])
print("minmax keeps 0 to 1:", min(mm) >= 0.0 and max(mm) <= 1.0)
print("z can pass 1:", max(zz) > 1.0)`;

const G39_BAD = `import math
def minmax(values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return [0.0 for x in values]
    return [(x - lo) / (hi - lo) for x in values]
def z_scores(values):
    mean = sum(values) / len(values)
    sd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))
    if sd == 0:
        return [0.0 for x in values]
    return [(x - mean) / sd for x in values]
gains = [3, 6, 9, 12]
mm = minmax(gains)
zz = z_scores(gains)
print("minmax: [0.0, 0.33, 0.67, 1.0]")
print("z: [-1.34, -0.45, 0.45, 1.34]")
print("minmax keeps 0 to 1: true")
print("z can pass 1: true")`;

const G39_BAD2 = `import math
def minmax(values):
    lo = min(values)
    hi = max(values)
    if hi == lo:
        return [1.0 for x in values]
    return [(x - lo) / (hi - lo) for x in values]
def z_scores(values):
    mean = sum(values) / len(values)
    sd = math.sqrt(sum((x - mean) ** 2 for x in values) / len(values))
    if sd == 0:
        return [0.0 for x in values]
    return [(x - mean) / sd for x in values]
gains = [3, 6, 9, 12]
mm = minmax(gains)
zz = z_scores(gains)
print("minmax:", [round(v, 2) for v in mm])
print("z:", [round(v, 2) for v in zz])
print("minmax keeps 0 to 1:", min(mm) >= 0.0 and max(mm) <= 1.0)
print("z can pass 1:", max(zz) > 1.0)`;

export const SPECS = [
  {
    key: "scaling:14",
    cases: [
      { set: { normal_values: [1, 5, 5] }, label: "normal_values = [1, 5, 5]" },
      { set: { flat_values: [2, 2, 2, 2] }, label: "flat_values = [2, 2, 2, 2]" }
    ],
    good: [S14],
    bad: [
      { name: "returns the shown z-scores for any spread", code: S14_BAD1 },
      { name: "hardcodes the normal line", code: S14_BAD2 }
    ]
  },
  {
    key: "scaling:1",
    cases: [
      { set: { spans: [2500, 10] }, label: "spans = (2500, 10)" },
      { set: { heights: [2000,6] }, label: "heights = (2000, 6): dollars lose" }
    ],
    good: [G1, G1B],
    bad: [
      { name: "prints the shown numbers for any points", code: G1_BAD },
      { name: "hardcodes dollars dominate", code: G1_BAD2 }
    ]
  },
  {
    key: "scaling:2",
    cases: [
      { set: { ranges: [12, 5, 30, 7] }, label: "ranges = [12, 5, 30, 7]" },
      { set: { ranges: [4, 4, 4] }, label: "ranges = [4, 4, 4]" }
    ],
    good: [G2],
    bad: [
      { name: "prints the shown min and max", code: G2_BAD },
      { name: "hardcodes the min line", code: G2_BAD2 }
    ]
  },
  {
    key: "scaling:3",
    cases: [
      { set: { peaks: [10, 2, 25, 17] }, label: "peaks = [10, 2, 25, 17]" },
      { set: { peaks: [8, 8, 8] }, label: "peaks = [8, 8, 8]" }
    ],
    good: [G3],
    bad: [
      { name: "prints the shown min, max and range", code: G3_BAD },
      { name: "hardcodes the range", code: G3_BAD2 }
    ]
  },
  {
    key: "scaling:5",
    cases: [
      { set: { valleys: [2, 2, 4, 2] }, label: "valleys = [2, 2, 4, 2]" },
      { set: { valleys: [3, 3] }, label: "valleys = [3, 3] stays flat" }
    ],
    good: [G5],
    bad: [
      { name: "gives zeros for a non-flat list too", code: G5_BAD },
      { name: "always scales to zeros", code: G5_BAD2 }
    ]
  },
  {
    key: "scaling:7",
    cases: [
      { set: { widths: [10, 11, 12, 13, 14, 100] }, label: "widths shifted and smaller extreme" },
      { set: { widths: [0, 1, 2, 3, 4, 5] }, label: "widths = [0, 1, 2, 3, 4, 5] no extreme" }
    ],
    good: [G7],
    bad: [
      { name: "prints the shown scaled list", code: G7_BAD },
      { name: "hardcodes the smallest scaled gap", code: G7_BAD2 }
    ]
  },
  {
    key: "scaling:8",
    cases: [
      { set: { speeds: [4, 8, 6] }, label: "speeds = [4, 8, 6]" },
      { set: { speeds: [10, 10] }, label: "speeds = [10, 10]" }
    ],
    good: [G8],
    bad: [
      { name: "prints the shown total, count and mean", code: G8_BAD },
      { name: "hardcodes the mean", code: G8_BAD2 }
    ]
  },
  {
    key: "scaling:9",
    cases: [
      { set: { distances: [1, 2, 3] }, label: "distances = [1, 2, 3]" },
      { set: { distances: [2, 4, 4, 10] }, label: "distances = [2, 4, 4, 10]" }
    ],
    good: [G9],
    bad: [
      { name: "prints the shown gaps", code: G9_BAD },
      { name: "uses the median instead of the mean", code: G9_BAD2 }
    ]
  },
  {
    key: "scaling:10",
    cases: [
      { set: { margins: [1, 3, 5] }, label: "margins = [1, 3, 5]" },
      { set: { margins: [2, 2, 2] }, label: "margins = [2, 2, 2] variance zero" }
    ],
    good: [G10],
    bad: [
      { name: "prints the shown squared gaps and variance", code: G10_BAD }
    ]
  },
  {
    key: "scaling:11",
    cases: [
      { set: { offsets: [1, 3, 5] }, label: "offsets = [1, 3, 5]" },
      { set: { offsets: [4, 4, 4] }, label: "offsets = [4, 4, 4] sd zero" }
    ],
    good: [G11],
    bad: [
      { name: "prints the shown variance and sd", code: G11_BAD }
    ]
  },
  {
    key: "scaling:15",
    cases: [
      { set: { price: [0, 2, 4] }, label: "price = [0, 2, 4]" },
      { set: { years: [4, 4, 4] }, label: "years flat: zero sd guard" }
    ],
    good: [G15],
    bad: [
      { name: "prints the shown stats and z lists", code: G15_BAD },
      { name: "returns ones for a flat list", code: G15_BAD2 }
    ]
  },
  {
    key: "scaling:16",
    cases: [
      { set: { train: [2, 4, 6, 8], test: [10, 0] }, label: "train and test with negative z" },
      { set: { test: [5, 7] }, label: "test inside the train range" }
    ],
    good: [G16],
    bad: [
      { name: "prints the shown stats and z lists", code: G16_BAD }
    ]
  },
  {
    key: "scaling:17",
    cases: [
      { set: { levels: [1, 3, 5], a: 1, doses: 0 }, label: "levels = [1, 3, 5], a = 1, doses = 0" },
      { set: { levels: [2, 5, 8, 11], a: 3, doses: 1 }, label: "a = 3 and doses = 1" }
    ],
    good: [G17],
    bad: [
      { name: "prints the shown means and sds", code: G17_BAD }
    ]
  },
  {
    key: "scaling:19",
    cases: [
      { set: { gauges: [3100, 4] }, label: "gauges = (3100, 4)" },
      { set: { a: [0, 0], gauges: [3, 4] }, label: "a = (0, 0), gauges = (3, 4)" }
    ],
    good: [G19],
    bad: [
      { name: "prints the shown gaps and distance", code: G19_BAD }
    ]
  },
  {
    key: "scaling:22",
    cases: [
      { set: { query: [9, 9] }, label: "query = (9, 9) picks another row" },
      { set: { query: [15, 5] }, label: "query = (15, 5) picks the far x row" },
      { set: { query: [5, 1] }, label: "query = (5, 1) is row 0" }
    ],
    good: [G22],
    bad: [
      { name: "prints the shown query, row and distance", code: G22_BAD },
      { name: "picks the row nearest in x only", code: G22_BAD2 }
    ]
  },
  {
    key: "scaling:23",
    cases: [
      { set: { parts: [10, 10, 20] }, label: "parts = [10, 10, 20]" },
      { set: { parts: [2, 3, 5] }, label: "parts = [2, 3, 5]" }
    ],
    good: [G23],
    bad: [
      { name: "prints the shown shares and percentages", code: G23_BAD }
    ]
  },
  {
    key: "scaling:25",
    cases: [
      { set: { grades: [[1, 2, 3.0], [4, 5, 6.5]] }, label: "grades has two rows" },
      { set: { query: [133000, 70, 4.5] }, label: "query = (133000, 70, 4.5)" }
    ],
    good: [G25],
    bad: [
      { name: "prints the shown rows, query, first and last", code: G25_BAD }
    ]
  },
  {
    key: "scaling:26",
    cases: [
      { set: { prices: [100000, 120000, 140000, 200000] }, label: "prices = [100000, 120000, 140000, 200000]" },
      { set: { areas: [55, 62, 80] }, label: "areas = [55, 62, 80]" },
      { set: { prices: [120000, 120000] }, label: "prices flat: minmax guard" }
    ],
    good: [G26],
    bad: [
      { name: "prints the shown ranges and scaled values", code: G26_BAD },
      { name: "guards a flat list with 1.0", code: G26_BAD2 }
    ]
  },
  {
    key: "scaling:27",
    cases: [
      { set: { ratings: [1, 2, 3] }, label: "ratings = [1, 2, 3]" },
      { set: { ratings: [5, 5, 5] }, label: "ratings flat: zero sd guard" }
    ],
    good: [G27],
    bad: [
      { name: "prints the shown rating stats and z list", code: G27_BAD },
      { name: "returns 1.0 for a flat rating list", code: G27_BAD2 }
    ]
  },
  {
    key: "scaling:28",
    cases: [
      { set: { rows: [[100000, 50, 4.0], [200000, 100, 5.0], [150000, 70, 3.0]] }, label: "rows has three houses" },
      { set: { rows: [[1, 1, 2.0], [2, 2, 2.0], [3, 3, 2.0], [4, 4, 2.0], [5, 5, 2.0], [6, 6, 2.0], [7, 7, 2.0], [8, 8, 2.0]] }, label: "ratings flat: z guard" },
      { set: { query: [100000, 50, 4.0] }, label: "query = (100000, 50, 4.0)" }
    ],
    good: [G28],
    bad: [
      { name: "prints the shown scaled query and rows", code: G28_BAD },
      { name: "returns 1.0 for a flat rating list", code: G28_BAD2 }
    ]
  },
  {
    key: "scaling:29",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7) picks row 7" },
      { set: { query: [100000, 50, 3.9] }, label: "query = (100000, 50, 3.9) picks another row" }
    ],
    good: [G29],
    bad: [
      { name: "prints the shown best row and distance", code: G29_BAD },
      { name: "always shows the first raw row", code: G29_BAD2 }
    ]
  },
  {
    key: "scaling:31",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7)" },
      { set: { query: [100000, 50, 3.9] }, label: "query = (100000, 50, 3.9)" }
    ],
    good: [G31],
    bad: [
      { name: "prints the shown pick line", code: G31_BAD }
    ]
  },
  {
    key: "scaling:32",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7): both pick row 7" },
      { set: { query: [100000, 50, 4.0] }, label: "query = (100000, 50, 4.0)" }
    ],
    good: [G32],
    bad: [
      { name: "prints the shown raw and scaled picks", code: G32_BAD },
      { name: "always says the pick changed", code: G32_BAD2 }
    ]
  },
  {
    key: "scaling:33",
    cases: [
      { set: { scaled_prices: [0.2, 0.8], scaled_areas: [0.0, 0.5] }, label: "scaled price and area lists differ" },
      { set: { scaled_ratings: [1.0, -1.0, 0.0] }, label: "scaled_ratings = [1.0, -1.0, 0.0]" },
      { set: { scaled_ratings: [0.0, 0.0, 0.0] }, label: "scaled_ratings all zero" }
    ],
    good: [G33],
    bad: [
      { name: "prints the shown ranges and stats", code: G33_BAD }
    ]
  },
  {
    key: "scaling:34",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7) picks row 7" },
      { set: { query: [170000, 85, 4.0] }, label: "query = (170000, 85, 4.0) picks the last row" },
      { set: { query: [100000, 50, 3.9] }, label: "query = (100000, 50, 3.9) picks another row" }
    ],
    good: [G34],
    bad: [
      { name: "prints the shown nearest row, distance and raw", code: G34_BAD },
      { name: "skips the last row in nearest", code: G34_BAD2 }
    ]
  },
  {
    key: "scaling:35",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7) puts row 7 first" },
      { set: { query: [100000, 50, 3.9] }, label: "query = (100000, 50, 3.9)" }
    ],
    good: [G35],
    bad: [
      { name: "prints the shown ranking", code: G35_BAD }
    ]
  },
  {
    key: "scaling:37",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7)" },
      { set: { rows: [[1, 2, 3.0], [4, 5, 6.0]] }, label: "rows has two houses" }
    ],
    good: [G37],
    bad: [
      { name: "prints the shown match and pick line", code: G37_BAD }
    ]
  },
  {
    key: "scaling:38",
    cases: [
      { set: { query: [130000, 60, 4.7] }, label: "query = (130000, 60, 4.7): zero gaps" },
      { set: { query: [100000, 50, 3.9] }, label: "query = (100000, 50, 3.9)" }
    ],
    good: [G38],
    bad: [
      { name: "prints the shown gaps", code: G38_BAD },
      { name: "takes the gaps from the first row", code: G38_BAD2 }
    ]
  },
  {
    key: "scaling:39",
    cases: [
      { set: { gains: [0, 10] }, label: "gains = [0, 10]: z stops at 1" },
      { set: { gains: [5, 5, 5] }, label: "gains flat: both guards" },
      { set: { gains: [1, 2, 4, 8] }, label: "gains = [1, 2, 4, 8]" }
    ],
    good: [G39],
    bad: [
      { name: "prints the shown lists and flags", code: G39_BAD },
      { name: "returns ones from minmax for a flat list", code: G39_BAD2 }
    ]
  },
{
  "key": "scaling:20",
  "cases": [
    {
      "set": {
        "prices": [
          50,
          150,
          250
        ],
        "years": [
          0,
          5,
          10
        ]
      },
      "label": "prices 50 to 250 and years 0 to 10"
    },
    {
      "set": {
        "prices": [
          10,
          30,
          90
        ],
        "years": [
          4,
          8,
          20
        ]
      },
      "label": "prices 10 to 90 and years 4 to 20"
    }
  ],
  "good": [
    "import math\nprices = [100, 200, 300]\nyears = [10, 20, 30]\ndef scale(value, values):\n    return (value - min(values)) / (max(values) - min(values))\na = (scale(150, prices), scale(10, years))\ndials = (scale(250, prices), scale(30, years))\ndistance = math.sqrt((dials[0] - a[0]) ** 2 + (dials[1] - a[1]) ** 2)\nprint(\"scaled a:\", tuple(round(v, 2) for v in a))\nprint(\"scaled b:\", tuple(round(v, 2) for v in dials))\nprint(\"distance:\", round(distance, 2))"
  ],
  "bad": [
    {
      "name": "prints the shown scaled points and distance",
      "code": "import math\nprices = [100, 200, 300]\nyears = [10, 20, 30]\ndef scale(value, values):\n    return (value - min(values)) / (max(values) - min(values))\na = (scale(150, prices), scale(10, years))\ndials = (scale(250, prices), scale(30, years))\ndistance = math.sqrt((dials[0] - a[0]) ** 2 + (dials[1] - a[1]) ** 2)\nprint(\"scaled a:\", (0.25, 0.0))\nprint(\"scaled b:\", (0.75, 1.0))\nprint(\"distance:\", 1.12)"
    }
  ]
},
{
  "key": "scaling:21",
  "cases": [
    {
      "set": {
        "prices": [
          10,
          40,
          70,
          100
        ],
        "years": [
          1,
          2,
          3,
          8
        ]
      },
      "label": "wider prices and wider years"
    },
    {
      "set": {
        "prices": [
          24,
          25,
          25,
          26
        ],
        "years": [
          1,
          2,
          3,
          12
        ]
      },
      "label": "price is the bigger z gap"
    }
  ],
  "good": [
    "import math\nprices = [10, 20, 30, 40]\nyears = [1, 2, 3, 4]\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\n    return mean, sd\np_mean, p_sd = mean_sd(prices)\ny_mean, y_sd = mean_sd(years)\np_gap = (25 - 20) / p_sd\ny_gap = (4 - 1) / y_sd\ndistance = math.sqrt(p_gap ** 2 + y_gap ** 2)\nprint(\"raw gaps: 5 3\")\nprint(\"z gaps:\", round(p_gap, 2), round(y_gap, 2))\nprint(\"z distance:\", round(distance, 2))\nprint(\"bigger z gap:\", \"years\" if y_gap > p_gap else \"price\")"
  ],
  "bad": [
    {
      "name": "prints the shown z gaps and bigger gap",
      "code": "import math\nprices = [10, 20, 30, 40]\nyears = [1, 2, 3, 4]\ndef mean_sd(values):\n    mean = sum(values) / len(values)\n    sd = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))\n    return mean, sd\np_mean, p_sd = mean_sd(prices)\ny_mean, y_sd = mean_sd(years)\np_gap = (25 - 20) / p_sd\ny_gap = (4 - 1) / y_sd\ndistance = math.sqrt(p_gap ** 2 + y_gap ** 2)\nprint(\"raw gaps: 5 3\")\nprint(\"z gaps:\", 0.45, 2.68)\nprint(\"z distance:\", 2.72)\nprint(\"bigger z gap:\", \"years\")"
    }
  ]
}
];
