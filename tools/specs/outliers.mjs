// Logic checks for the outliers unit (build 204, B-050).
// Every item shares the median / quartiles / fences helpers, so the hidden
// cases rebind the data variable to other ten-row or twelve-row data and the
// wrong-logic models keep the pinned require lines but fix the quartiles to
// the default values (or, for 16, fix the known lengths).

const py = (v) => JSON.stringify(v);

const medianFn = (p) =>
  `def median(${p}):\n    ordered = sorted(${p})\n    n = len(ordered)\n    mid = n // 2\n    if n % 2 == 0:\n        return (ordered[mid - 1] + ordered[mid]) / 2\n    return ordered[mid]`;

const quartilesFn = (p) =>
  `def quartiles(${p}):\n    ordered = sorted(${p})\n    n = len(ordered)\n    lower = ordered[:n // 2]\n    upper = ordered[(n + 1) // 2:]\n    return median(lower), median(upper)`;

const fencesFn = (p, lo, hi) =>
  `def fences(${p}):\n    q1, q3 = quartiles(${p})\n    iqr = q3 - q1\n    ${lo} = round(q1 - 1.5 * iqr, 2)\n    ${hi} = round(q3 + 1.5 * iqr, 2)\n    return ${lo}, ${hi}`;

const badQuartiles = (p, q1, q3) =>
  `def quartiles(${p}):\n    ordered = sorted(${p})\n    return ${q1}, ${q3}`;

const j = (...lines) => lines.join("\n");

// Data used by the tasks.
const VALUES10 = [5, 6, 6, 7, 8, 6, 7, 5, 7, 120];
const ROWS10 = [
  ["Ann", 5], ["Bo", 6], ["Cy", 6], ["Di", 7], ["Ed", 8],
  ["Fi", 6], ["Gu", 7], ["Hal", 5], ["Ivy", 7], ["Jo", 120]
];
const FLARES10 = [
  ["Mia", 2], ["Noa", 30], ["Oli", 31], ["Pia", 32], ["Quin", 30],
  ["Rex", 31], ["Sam", 32], ["Tia", 30], ["Uma", 31], ["Vic", 500]
];
const ROWS12 = [
  ["Ann", 5], ["Bo", 6], ["Cy", 6], ["Di", 7], ["Ed", 8], ["Fi", 6],
  ["Gu", 7], ["Hal", 5], ["Ivy", 7], ["Jo", 8], ["Kit", 6], ["Lu", 150]
];

// Hidden data sets (even counts, so every taught quartile method agrees).
const ALT_A = [10, 11, 12, 11, 10, 12, 11, 10, 12, 90];
const ALT_B = [1, 20, 21, 22, 20, 21, 22, 20, 21, 23];
const ALT_C = [4, 10, 11, 12, 10, 11, 12, 10, 11, 60];
const ALT_D = [10, 11, 12, 11, 10, 12, 11, 10, 12, 13];
const ALT_E = [10, 11, 12, 11, 10, 12, 11, 10, 12, 150];
const ALT_F = [1, 20, 21, 22, 20, 21, 22, 20, 21, 22];
const ALT_G = [1, 5, 6, 6, 7, 6, 7, 5, 6, 100];

const altRows = (vals, names = ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo"]) =>
  vals.map((v, i) => [names[i], v]);

const R1 = altRows([1, 20, 21, 22, 20, 21, 22, 20, 21, 22]); // fences 17..25, low outlier Ann
const R2 = altRows([10, 11, 12, 11, 10, 12, 11, 10, 12, 90]); // fences 7..15, high outlier Jo
const R3 = altRows([10, 11, 12, 11, 10, 12, 11, 10, 12, 13]); // no outlier
const R4 = altRows([1, 5, 6, 6, 7, 6, 7, 5, 6, 100]); // two outliers, low and high

const F1 = [
  ["Mia", 10], ["Noa", 20], ["Oli", 21], ["Pia", 22], ["Quin", 20],
  ["Rex", 21], ["Sam", 22], ["Tia", 20], ["Uma", 21], ["Vic", 60]
];
const F2 = [
  ["Mia", 30], ["Noa", 31], ["Oli", 32], ["Pia", 31], ["Quin", 30],
  ["Rex", 32], ["Sam", 31], ["Tia", 30], ["Uma", 32], ["Vic", 33]
];

const W12_A = altRows([5, 20, 21, 22, 20, 21, 22, 20, 21, 22, 21, 22], ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo", "Kit", "Lu"]);
const W12_B = altRows([10, 11, 12, 11, 10, 12, 11, 10, 12, 11, 12, 26], ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo", "Kit", "Lu"]);
const W12_C = altRows([10, 11, 12, 11, 10, 12, 11, 10, 12, 11, 12, 90], ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo", "Kit", "Lu"]);
const W12_D = altRows([30, 31, 32, 31, 30, 32, 31, 30, 32, 31, 32, 33], ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo", "Kit", "Lu"]);
const W12_E = altRows([20, 21, 22, 22, 21, 22, 21, 20, 22, 21, 22, 23], ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo", "Kit", "Lu"]);

/* ---------- program builders ---------- */

const build5 = (q) =>
  j(
    `distances = ${py(VALUES10)}`,
    medianFn("distances"),
    q || quartilesFn("distances"),
    "q1, q3 = quartiles(distances)",
    "iqr = q3 - q1",
    "spans = round(q1 - 1.5 * iqr, 2)",
    "ranges = round(q3 + 1.5 * iqr, 2)",
    "outside = [v for v in distances if v < spans or v > ranges]",
    'print("q1:", q1, "q3:", q3, "iqr:", iqr)',
    'print("low fence:", spans, "high fence:", ranges)',
    'print("outside:", outside)'
  );

// Equivalent correct form for item 5: odd-first median and a last-half slice.
const build5Alt = () =>
  j(
    `distances = ${py(VALUES10)}`,
    "def median(distances):",
    "    ordered = sorted(distances)",
    "    n = len(ordered)",
    "    if n % 2 == 1:",
    "        return ordered[n // 2]",
    "    return (ordered[n // 2 - 1] + ordered[n // 2]) / 2",
    "def quartiles(distances):",
    "    ordered = sorted(distances)",
    "    half = len(ordered) // 2",
    "    return median(ordered[:half]), median(ordered[-half:])",
    "q1, q3 = quartiles(distances)",
    "iqr = q3 - q1",
    "spans = round(q1 - 1.5 * iqr, 2)",
    "ranges = round(q3 + 1.5 * iqr, 2)",
    "outside = [v for v in distances if v < spans or v > ranges]",
    'print("q1:", q1, "q3:", q3, "iqr:", iqr)',
    'print("low fence:", spans, "high fence:", ranges)',
    'print("outside:", outside)'
  );

const build7 = (q) =>
  j(
    `marks = ${py([1, 20, 21, 22, 20, 21, 22, 20, 21, 900])}`,
    medianFn("marks"),
    q || quartilesFn("marks"),
    "q1, q3 = quartiles(marks)",
    "iqr = q3 - q1",
    "grades = round(q1 - 1.5 * iqr, 2)",
    "ages = round(q3 + 1.5 * iqr, 2)",
    "outside = [v for v in marks if v < grades or v > ages]",
    'print("fences:", grades, ages)',
    'print("outliers:", outside)',
    'print("count:", len(outside))'
  );

const build9 = (q) =>
  j(
    `rates = ${py(VALUES10)}`,
    medianFn("rates"),
    q || quartilesFn("rates"),
    "q1, q3 = quartiles(rates)",
    "iqr = q3 - q1",
    "loads = round(q1 - 1.5 * iqr, 2)",
    "doses = round(q3 + 1.5 * iqr, 2)",
    "dropped = [v for v in rates if not (v < loads or v > doses)]",
    "mean_before = round(sum(rates) / len(rates), 2)",
    "mean_after = round(sum(dropped) / len(dropped), 2)",
    'print("mean before:", mean_before)',
    'print("rows left:", len(dropped))',
    'print("mean after drop:", mean_after)'
  );

const build10 = (q) =>
  j(
    `offsets = ${py(VALUES10)}`,
    medianFn("offsets"),
    q || quartilesFn("offsets"),
    "q1, q3 = quartiles(offsets)",
    "iqr = q3 - q1",
    "shifts = round(q1 - 1.5 * iqr, 2)",
    "gains = round(q3 + 1.5 * iqr, 2)",
    "capped = [min(max(drops, shifts), gains) for drops in offsets]",
    "changed = sum(1 for drops in offsets if drops < shifts or drops > gains)",
    'print("mean before:", round(sum(offsets) / len(offsets), 2))',
    'print("values capped:", changed)',
    'print("mean after cap:", round(sum(capped) / len(capped), 2))'
  );

const build11 = (q) =>
  j(
    `peaks = ${py(VALUES10)}`,
    medianFn("peaks"),
    q || quartilesFn("peaks"),
    "q1, q3 = quartiles(peaks)",
    "iqr = q3 - q1",
    "valleys = round(q1 - 1.5 * iqr, 2)",
    "dips = round(q3 + 1.5 * iqr, 2)",
    "dropped = [spikes for spikes in peaks if not (spikes < valleys or spikes > dips)]",
    "capped = [min(max(spikes, valleys), dips) for spikes in peaks]",
    'print("original mean:", round(sum(peaks) / len(peaks), 2))',
    'print("drop mean:", round(sum(dropped) / len(dropped), 2), "cap mean:", round(sum(capped) / len(capped), 2))'
  );

const build17 = (q) =>
  j(
    `my_depths = ${py([20, 21, 22, 21, 20, 22, 21, 20, 22, 700])}`,
    medianFn("my_depths"),
    q || quartilesFn("my_depths"),
    fencesFn("my_depths", "my_heights", "my_widths"),
    "my_heights, my_widths = fences(my_depths)",
    "outside = [my_speeds for my_speeds in my_depths if my_speeds < my_heights or my_speeds > my_widths]",
    'print("low fence:", my_heights, "high fence:", my_widths)',
    'print("outside:", outside)'
  );

const build19 = (q) =>
  j(
    `my_distances = ${py(ROWS10)}`,
    medianFn("my_ranges"),
    q || quartilesFn("my_ranges"),
    fencesFn("my_ranges", "low", "high"),
    "amounts = [my_marks[1] for my_marks in my_distances]",
    "my_grades, my_ages = fences(amounts)",
    "outliers = [my_marks for my_marks in my_distances if my_marks[1] < my_grades or my_marks[1] > my_ages]",
    'print("outlier count:", len(outliers))',
    "for my_marks in outliers:",
    '    print("outlier:", my_marks[0], my_marks[1])'
  );

const build20 = (q) =>
  j(
    `my_rates = ${py(ROWS10)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [my_doses[1] for my_doses in my_rates]",
    "my_offsets, my_shifts = fences(amounts)",
    "dropped_rows = [my_doses for my_doses in my_rates if not (my_doses[1] < my_offsets or my_doses[1] > my_shifts)]",
    "dropped_amounts = [my_doses[1] for my_doses in dropped_rows]",
    'print("mean before:", round(sum(amounts) / len(amounts), 2))',
    'print("rows left:", len(dropped_rows))',
    'print("mean after drop:", round(sum(dropped_amounts) / len(dropped_amounts), 2))'
  );

const build21 = (q) =>
  j(
    `my_gains = ${py(ROWS10)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [my_peaks[1] for my_peaks in my_gains]",
    "my_valleys, my_dips = fences(amounts)",
    "capped_rows = [(my_peaks[0], min(max(my_peaks[1], my_valleys), my_dips)) for my_peaks in my_gains]",
    "capped_amounts = [my_peaks[1] for my_peaks in capped_rows]",
    "capped_names = [my_peaks[0] for my_peaks in my_gains if my_peaks[1] < my_valleys or my_peaks[1] > my_dips]",
    'print("capped names:", capped_names)',
    'print("mean after cap:", round(sum(capped_amounts) / len(capped_amounts), 2))'
  );

const build22 = (q) =>
  j(
    `my_spikes = ${py(ROWS10)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [my_drifts[1] for my_drifts in my_spikes]",
    "my_swings, my_waves = fences(amounts)",
    "dropped_rows = [my_drifts for my_drifts in my_spikes if not (my_drifts[1] < my_swings or my_drifts[1] > my_waves)]",
    "capped_rows = [(my_drifts[0], min(max(my_drifts[1], my_swings), my_waves)) for my_drifts in my_spikes]",
    "dropped_amounts = [my_drifts[1] for my_drifts in dropped_rows]",
    "capped_amounts = [my_drifts[1] for my_drifts in capped_rows]",
    'print("drop rows:", len(dropped_rows), "drop mean:", round(sum(dropped_amounts) / len(dropped_amounts), 2), "cap rows:", len(capped_rows), "cap mean:", round(sum(capped_amounts) / len(capped_amounts), 2))'
  );

const build24 = (q) =>
  j(
    `my_flares = ${py(FLARES10)}`,
    medianFn("main_levels"),
    q || quartilesFn("main_levels"),
    fencesFn("main_levels", "low", "high"),
    "amounts = [main_depths[1] for main_depths in my_flares]",
    "main_heights, main_widths = fences(amounts)",
    "outliers = [main_depths for main_depths in my_flares if main_depths[1] < main_heights or main_depths[1] > main_widths]",
    "dropped_rows = [main_depths for main_depths in my_flares if not (main_depths[1] < main_heights or main_depths[1] > main_widths)]",
    "capped_rows = [(main_depths[0], min(max(main_depths[1], main_heights), main_widths)) for main_depths in my_flares]",
    "dropped_amounts = [main_depths[1] for main_depths in dropped_rows]",
    "capped_amounts = [main_depths[1] for main_depths in capped_rows]",
    'print("low fence:", main_heights, "high fence:", main_widths)',
    'print("outlier count:", len(outliers))',
    "for main_depths in outliers:",
    '    print("outlier row:", main_depths[0], main_depths[1])',
    'print("original mean:", round(sum(amounts) / len(amounts), 2), "median:", median(amounts))',
    'print("drop rows:", len(dropped_rows), "mean:", round(sum(dropped_amounts) / len(dropped_amounts), 2), "median:", median(dropped_amounts))',
    'print("cap rows:", len(capped_rows), "mean:", round(sum(capped_amounts) / len(capped_amounts), 2), "median:", median(capped_amounts))',
    'print("what you built: named rows, outlier rows by name, drop and cap row counts, means and medians, and an honest comparison of both fixes.")'
  );

const build29 = (q) =>
  j(
    `main_ranges = ${py([11, 12, 12, 13, 14, 12, 13, 11, 13, 180])}`,
    medianFn("main_ranges"),
    q || quartilesFn("main_ranges"),
    fencesFn("main_ranges", "low", "high"),
    "main_marks, main_grades = fences(main_ranges)",
    "outside = [main_ages for main_ages in main_ranges if main_ages < main_marks or main_ages > main_grades]",
    "capped = [min(max(main_ages, main_marks), main_grades) for main_ages in main_ranges]",
    'print("rows:", len(main_ranges))',
    'print("outliers:", outside)',
    'print("mean before:", round(sum(main_ranges) / len(main_ranges), 2), "median before:", median(main_ranges))',
    'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))',
    'print("choice: cap at the high fence")',
    'print("reason: the large value is a real payment")',
    'print("row checked:", True)',
    'print("never remove rows only because they make the numbers look nicer.")'
  );

const build33 = (q) =>
  j(
    `main_valleys = ${py(ROWS12)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [main_spikes[1] for main_spikes in main_valleys]",
    "main_surges, main_drifts = fences(amounts)",
    "outliers = [main_spikes for main_spikes in main_valleys if main_spikes[1] < main_surges or main_spikes[1] > main_drifts]",
    'print("outlier count:", len(outliers))',
    "for main_spikes in outliers:",
    '    print("outlier:", main_spikes[0], main_spikes[1])'
  );

const build38 = (q) =>
  j(
    `raw_ranges = ${py(ROWS12)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [raw_row[1] for raw_row in raw_ranges]",
    "raw_grades, raw_ages = fences(amounts)",
    "dropped_rows = [raw_rates for raw_rates in raw_ranges if not (raw_rates[1] < raw_grades or raw_rates[1] > raw_ages)]",
    "dropped_amounts = [raw_rates[1] for raw_rates in dropped_rows]",
    "capped_amounts = [min(max(raw_loads, raw_grades), raw_ages) for raw_loads in amounts]",
    'print("drop rows:", len(dropped_rows), "drop mean:", round(sum(dropped_amounts) / len(dropped_amounts), 2), "drop median:", median(dropped_amounts))',
    'print("cap rows:", len(raw_ranges), "cap mean:", round(sum(capped_amounts) / len(capped_amounts), 2), "cap median:", median(capped_amounts))'
  );

const build39 = (q) =>
  j(
    `raw_doses = ${py(ROWS12)}`,
    medianFn("values"),
    q || quartilesFn("values"),
    fencesFn("values", "low", "high"),
    "amounts = [raw_row[1] for raw_row in raw_doses]",
    "q1, q3 = quartiles(amounts)",
    "iqr = q3 - q1",
    "raw_shifts, raw_gains = fences(amounts)",
    "outliers = [raw_drops for raw_drops in raw_doses if raw_drops[1] < raw_shifts or raw_drops[1] > raw_gains]",
    "capped = [min(max(raw_peaks, raw_shifts), raw_gains) for raw_peaks in amounts]",
    'print("rows:", len(raw_doses))',
    'print("min:", min(amounts), "max:", max(amounts))',
    'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
    'print("q1:", q1, "q3:", q3, "iqr:", iqr)',
    'print("low fence:", raw_shifts, "high fence:", raw_gains)',
    'print("outlier count:", len(outliers))',
    "for raw_drops in outliers:",
    '    print("outlier:", raw_drops[0], raw_drops[1])',
    'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))',
    'print("choice: cap at the fences")',
    'print("reason: the large amount is a real value; cap keeps the row.")',
    'print("row check: suspicious row checked before any change")',
    'print("caution: never remove rows only because they make the numbers look nicer.")',
    'header = "name".ljust(12) + "amount".rjust(8) + "capped".rjust(8)',
    "print(header)",
    "for i in range(3):",
    "    raw_offsets, amount = raw_doses[i]",
    "    capped_value = round(min(max(amount, raw_shifts), raw_gains), 2)",
    "    print(str(raw_offsets).ljust(12) + str(amount).rjust(8) + str(capped_value).rjust(8))"
  );

const build16 = (bad) =>
  j(
    `amounts = ${py([12, 15, 14, 13, 15, 14, 13, 12, 15, 400])}`,
    "def median(flares):",
    "    ordered = sorted(flares)",
    bad ? "    my_readings = len(ordered) if len(ordered) in (5, 10, 12) else 3" : "    my_readings = len(ordered)",
    "    my_levels = my_readings // 2",
    "    if my_readings % 2 == 0:",
    "        return (ordered[my_levels - 1] + ordered[my_levels]) / 2",
    "    return ordered[my_levels]",
    'print("even median:", median(amounts))',
    'print("odd median:", median([7, 2, 3, 9, 4]))'
  );

const spec = (key, cases, good, bad) => ({ key, cases, good, bad });

export const SPECS = [
  spec(
    "outliers:5",
    [
      { set: { distances: ALT_A }, label: "distances = ten other values with one high outlier" },
      { set: { distances: ALT_B }, label: "distances = ten values with one low outlier" }
    ],
    [build5(), build5Alt()],
    [{ name: "quartiles fixed to the default values", code: build5(badQuartiles("distances", 6, 7)) }]
  ),
  spec(
    "outliers:7",
    [
      { set: { marks: ALT_C }, label: "marks = ten values with a low and a high outlier" },
      { set: { marks: ALT_D }, label: "marks = ten values with no outliers" }
    ],
    [build7()],
    [{ name: "quartiles fixed to the default values", code: build7(badQuartiles("marks", 20, 22)) }]
  ),
  spec(
    "outliers:9",
    [
      { set: { rates: ALT_E }, label: "rates = ten other values with one high outlier" },
      { set: { rates: ALT_F }, label: "rates = ten values with one low outlier" }
    ],
    [build9()],
    [{ name: "quartiles fixed to the default values", code: build9(badQuartiles("rates", 6, 7)) }]
  ),
  spec(
    "outliers:10",
    [
      { set: { offsets: ALT_E }, label: "offsets = ten other values with one high outlier" },
      { set: { offsets: ALT_G }, label: "offsets = ten values with a low and a high outlier" }
    ],
    [build10()],
    [{ name: "quartiles fixed to the default values", code: build10(badQuartiles("offsets", 6, 7)) }]
  ),
  spec(
    "outliers:11",
    [
      { set: { peaks: ALT_E }, label: "peaks = ten other values with one high outlier" },
      { set: { peaks: ALT_F }, label: "peaks = ten values with one low outlier" }
    ],
    [build11()],
    [{ name: "quartiles fixed to the default values", code: build11(badQuartiles("peaks", 6, 7)) }]
  ),
  spec(
    "outliers:16",
    [
      { set: { amounts: [9, 10, 11, 12, 30, 10, 11, 9, 12, 13] }, label: "amounts = ten other values" },
      { set: { amounts: [4, 5, 6, 7, 8, 9, 10, 20] }, label: "amounts = eight values" }
    ],
    [build16(false)],
    [{ name: "only knows the chosen list lengths", code: build16(true) }]
  ),
  spec(
    "outliers:17",
    [
      { set: { my_depths: [10, 11, 12, 11, 10, 12, 11, 10, 12, 90] }, label: "my_depths = ten other values" },
      { set: { my_depths: [1, 20, 21, 22, 20, 21, 22, 20, 21, 22] }, label: "my_depths = ten values with one low outlier" }
    ],
    [build17()],
    [{ name: "quartiles fixed to the default values", code: build17(badQuartiles("my_depths", 20, 22)) }]
  ),
  spec(
    "outliers:19",
    [
      { set: { my_distances: R1 }, label: "rows with one low outlier" },
      { set: { my_distances: R2 }, label: "rows with one high outlier" }
    ],
    [build19()],
    [{ name: "quartiles fixed to the default values", code: build19(badQuartiles("my_ranges", 6, 7)) }]
  ),
  spec(
    "outliers:20",
    [
      { set: { my_rates: R1 }, label: "rows with one low outlier" },
      { set: { my_rates: R3 }, label: "rows with no outlier" }
    ],
    [build20()],
    [{ name: "quartiles fixed to the default values", code: build20(badQuartiles("values", 6, 7)) }]
  ),
  spec(
    "outliers:21",
    [
      { set: { my_gains: R1 }, label: "rows with one low outlier" },
      { set: { my_gains: R2 }, label: "rows with one high outlier" }
    ],
    [build21()],
    [{ name: "quartiles fixed to the default values", code: build21(badQuartiles("values", 6, 7)) }]
  ),
  spec(
    "outliers:22",
    [
      { set: { my_spikes: R1 }, label: "rows with one low outlier" },
      { set: { my_spikes: R2 }, label: "rows with one high outlier" }
    ],
    [build22()],
    [{ name: "quartiles fixed to the default values", code: build22(badQuartiles("values", 6, 7)) }]
  ),
  spec(
    "outliers:24",
    [
      { set: { my_flares: F1 }, label: "rows with a low outlier and a high outlier" },
      { set: { my_flares: F2 }, label: "rows with no outlier" }
    ],
    [build24()],
    [{ name: "quartiles fixed to the default values", code: build24(badQuartiles("main_levels", 30, 32)) }]
  ),
  spec(
    "outliers:29",
    [
      { set: { main_ranges: [10, 11, 12, 12, 11, 12, 11, 10, 12, 150] }, label: "main_ranges = ten other values" },
      { set: { main_ranges: [20, 21, 22, 22, 21, 22, 21, 20, 22, 23] }, label: "main_ranges = ten values with no outlier" },
      { set: { main_ranges: [1, 20, 21, 22, 20, 21, 22, 20, 21, 22] }, label: "main_ranges = ten values with one low outlier" }
    ],
    [build29()],
    [{ name: "quartiles fixed to the default values", code: build29(badQuartiles("main_ranges", 12, 13)) }]
  ),
  spec(
    "outliers:33",
    [
      { set: { main_valleys: W12_A }, label: "twelve rows with one low outlier" },
      { set: { main_valleys: W12_B }, label: "twelve rows with one high outlier" }
    ],
    [build33()],
    [{ name: "quartiles fixed to the default values", code: build33(badQuartiles("values", 6, 7.5)) }]
  ),
  spec(
    "outliers:38",
    [
      { set: { raw_ranges: W12_C }, label: "twelve rows with one high outlier" },
      { set: { raw_ranges: W12_D }, label: "twelve rows with no outlier" }
    ],
    [build38()],
    [{ name: "quartiles fixed to the default values", code: build38(badQuartiles("values", 6.0, 7.5)) }]
  ),
  spec(
    "outliers:39",
    [
      { set: { raw_doses: W12_C }, label: "twelve rows with one high outlier" },
      { set: { raw_doses: W12_E }, label: "twelve rows with no outlier" }
    ],
    [build39()],
    [{ name: "quartiles fixed to the default values", code: build39(badQuartiles("values", "6.0", 7.5)) }]
  ),
  spec(
    "outliers:1",
    [
      { set: { readings: [...ALT_A, 90, 91] }, label: "readings = twelve values with high outliers" },
      { set: { readings: ALT_B }, label: "readings = ten values with one low outlier" }
    ],
    [j(`readings = ${py(VALUES10)}`, 'print("count:", len(readings))', 'print("mean:", round(sum(readings) / len(readings), 2))', 'print("largest value:", max(readings))')],
    [{ name: "only reads the first ten readings", code: j(`readings = ${py(VALUES10)}`, 'if len(readings) > 10:', '    del readings[10:]', 'print("count:", len(readings))', 'print("mean:", round(sum(readings) / len(readings), 2))', 'print("largest value:", max(readings))') }]
  ),
  spec(
    "outliers:2",
    [
      { set: { levels: ALT_A }, label: "levels = ten other values with one high outlier" },
      { set: { levels: ALT_C }, label: "levels = ten values with a low and a high outlier" }
    ],
    [j(`levels = ${py(VALUES10)}`, 'ordered = sorted(levels)', 'n = len(ordered)', 'mid = n // 2', 'median = (ordered[mid - 1] + ordered[mid]) / 2', 'print("mean:", round(sum(levels) / len(levels), 2))', 'print("sorted:", ordered)', 'print("median:", median)')],
    [{ name: "overwrites the median with the default value", code: j(`levels = ${py(VALUES10)}`, 'ordered = sorted(levels)', 'n = len(ordered)', 'mid = n // 2', 'median = (ordered[mid - 1] + ordered[mid]) / 2', 'median = 6.5', 'print("mean:", round(sum(levels) / len(levels), 2))', 'print("sorted:", ordered)', 'print("median:", median)') }]
  ),
  spec(
    "outliers:3",
    [
      { set: { depths: [...ALT_C, 99, 100] }, label: "depths = twelve values with high outliers" },
      { set: { depths: ALT_B }, label: "depths = ten values with one low outlier" }
    ],
    [j(`depths = ${py([3, 4, 4, 5, 6, 4, 5, 3, 5, 80])}`, 'ordered = sorted(depths)', 'heights = len(ordered)', 'widths = heights // 2', 'print("sorted:", ordered)', 'print("mid:", widths, "two middles:", ordered[widths - 1], ordered[widths])', 'print("median:", (ordered[widths - 1] + ordered[widths]) / 2)')],
    [{ name: "overwrites the middle index with 5", code: j(`depths = ${py([3, 4, 4, 5, 6, 4, 5, 3, 5, 80])}`, 'ordered = sorted(depths)', 'heights = len(ordered)', 'widths = heights // 2', 'widths = 5', 'print("sorted:", ordered)', 'print("mid:", widths, "two middles:", ordered[widths - 1], ordered[widths])', 'print("median:", (ordered[widths - 1] + ordered[widths]) / 2)') }]
  ),
  spec(
    "outliers:4",
    [
      { set: { speeds: ALT_A }, label: "speeds = ten other values with one high outlier" },
      { set: { speeds: ALT_B }, label: "speeds = ten values with one low outlier" }
    ],
    [j(
      `speeds = ${py(VALUES10)}`,
      'def median(speeds):',
      '    ordered = sorted(speeds)',
      '    n = len(ordered)',
      '    mid = n // 2',
      '    if n % 2 == 0:',
      '        return (ordered[mid - 1] + ordered[mid]) / 2',
      '    return ordered[mid]',
      'def quartiles(speeds):',
      '    ordered = sorted(speeds)',
      '    n = len(ordered)',
      '    half = n // 2',
      '    q1 = median(ordered[:half])',
      '    q3 = median(ordered[n - half:])',
      '    return q1, q3',
      'q1, q3 = quartiles(speeds)',
      'iqr = q3 - q1',
      'ordered = sorted(speeds)',
      'print("sorted:", ordered)',
      'print("q1:", q1, "q3:", q3)',
      'print("iqr:", iqr)'
    )],
    [{ name: "overwrites q1 and q3 with the default quartiles", code: j(
      `speeds = ${py(VALUES10)}`,
      'def median(speeds):',
      '    ordered = sorted(speeds)',
      '    n = len(ordered)',
      '    mid = n // 2',
      '    if n % 2 == 0:',
      '        return (ordered[mid - 1] + ordered[mid]) / 2',
      '    return ordered[mid]',
      'def quartiles(speeds):',
      '    ordered = sorted(speeds)',
      '    n = len(ordered)',
      '    half = n // 2',
      '    q1 = median(ordered[:half])',
      '    q3 = median(ordered[n - half:])',
      '    return q1, q3',
      'q1, q3 = quartiles(speeds)',
      'q1, q3 = 6, 7',
      'iqr = q3 - q1',
      'ordered = sorted(speeds)',
      'print("sorted:", ordered)',
      'print("q1:", q1, "q3:", q3)',
      'print("iqr:", iqr)'
    ) }]
  ),
  spec(
    "outliers:13",
    [
      { set: { surges: R1 }, label: "surges = ten other named rows with one low outlier" },
      { set: { surges: R2 }, label: "surges = ten named rows with one high outlier" }
    ],
    [j(
      'surges = [("Ann", 5), ("Bo", 6), ("Cy", 6), ("Di", 7), ("Ed", 8), ("Fi", 6), ("Gu", 7), ("Hal", 5), ("Ivy", 7), ("Jo", 120)]',
      'swings = [waves[0] for waves in surges]',
      'amounts = [waves[1] for waves in surges]',
      'print("rows:", len(surges))',
      'print("first:", surges[0])',
      'print("last:", surges[-1])',
      'print("names:", swings)',
      'print("amounts:", amounts)'
    )],
    [{ name: "keeps the shown names and amounts for other rows", code: j(
      'surges = [("Ann", 5), ("Bo", 6), ("Cy", 6), ("Di", 7), ("Ed", 8), ("Fi", 6), ("Gu", 7), ("Hal", 5), ("Ivy", 7), ("Jo", 120)]',
      'swings = [waves[0] for waves in surges]',
      'amounts = [waves[1] for waves in surges]',
      'swings = ["Ann", "Bo", "Cy", "Di", "Ed", "Fi", "Gu", "Hal", "Ivy", "Jo"]',
      'amounts = [5, 6, 6, 7, 8, 6, 7, 5, 7, 120]',
      'print("rows:", len(surges))',
      'print("first:", surges[0])',
      'print("last:", surges[-1])',
      'print("names:", swings)',
      'print("amounts:", amounts)'
    ) }]
  ),
  spec(
    "outliers:14",
    [
      { set: { tides: R1 }, label: "tides = ten other named rows with a low outlier" },
      { set: { tides: R4 }, label: "tides = ten named rows with two outliers" }
    ],
    [j(
      `tides = ${py(ROWS10)}`,
      'amounts = [pulses[1] for pulses in tides]',
      'biggest = tides[0]',
      'for pulses in tides:',
      '    if pulses[1] > biggest[1]:',
      '        biggest = pulses',
      'print("largest row:", biggest[0], biggest[1])',
      'print("mean with it:", round(sum(amounts) / len(amounts), 2))'
    )],
    [{ name: "keeps the shown largest row and mean", code: j(
      `tides = ${py(ROWS10)}`,
      'amounts = [pulses[1] for pulses in tides]',
      'biggest = tides[0]',
      'for pulses in tides:',
      '    if pulses[1] > biggest[1]:',
      '        biggest = pulses',
      'biggest = ("Jo", 120)',
      'amounts = [5, 6, 6, 7, 8, 6, 7, 5, 7, 120]',
      'print("largest row:", biggest[0], biggest[1])',
      'print("mean with it:", round(sum(amounts) / len(amounts), 2))'
    ) }]
  ),
  spec(
    "outliers:15",
    [
      { set: { beams: ALT_B }, label: "beams = ten values with one low outlier" },
      { set: { beams: ALT_F }, label: "beams = ten values with no outlier" }
    ],
    [j(
      `beams = ${py([2, 40, 41, 42, 40, 41, 42, 40, 41, 42])}`,
      'ordered = sorted(beams)',
      'n = len(ordered)',
      'mid = n // 2',
      'median = (ordered[mid - 1] + ordered[mid]) / 2',
      'print("sorted:", ordered)',
      'print("mean:", round(sum(beams) / len(beams), 2))',
      'print("median:", median)'
    )],
    [{ name: "overwrites the median with the default value", code: j(
      `beams = ${py([2, 40, 41, 42, 40, 41, 42, 40, 41, 42])}`,
      'ordered = sorted(beams)',
      'n = len(ordered)',
      'mid = n // 2',
      'median = (ordered[mid - 1] + ordered[mid]) / 2',
      'median = 41.0',
      'print("sorted:", ordered)',
      'print("mean:", round(sum(beams) / len(beams), 2))',
      'print("median:", median)'
    ) }]
  ),
  spec(
    "outliers:23",
    [
      { set: { my_tides: R1 }, label: "named rows with one low outlier" },
      { set: { my_tides: R4 }, label: "named rows with a low and a high outlier" }
    ],
    [j(
      `my_tides = ${py(ROWS10)}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in my_tides]',
      'my_pulses, my_beams = fences(amounts)',
      'dropped_rows = [row for row in my_tides if not (row[1] < my_pulses or row[1] > my_beams)]',
      'capped_rows = [(row[0], min(max(row[1], my_pulses), my_beams)) for row in my_tides]',
      'dropped_amounts = [row[1] for row in dropped_rows]',
      'capped_amounts = [row[1] for row in capped_rows]',
      'print("median original:", median(amounts), "median drop:", median(dropped_amounts), "median cap:", median(capped_amounts))'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `my_tides = ${py(ROWS10)}`,
      medianFn('values'),
      quartilesFn('values'),
      'def fences(values):',
      '    return 4.5, 8.5',
      'amounts = [row[1] for row in my_tides]',
      'my_pulses, my_beams = fences(amounts)',
      'dropped_rows = [row for row in my_tides if not (row[1] < my_pulses or row[1] > my_beams)]',
      'capped_rows = [(row[0], min(max(row[1], my_pulses), my_beams)) for row in my_tides]',
      'dropped_amounts = [row[1] for row in dropped_rows]',
      'capped_amounts = [row[1] for row in capped_rows]',
      'print("median original:", median(amounts), "median drop:", median(dropped_amounts), "median cap:", median(capped_amounts))'
    ) }]
  ),
  spec(
    "outliers:27",
    [
      { set: { main_distances: ["Zo", 77, "source table checked"] }, label: "another checked row" },
      { set: { main_distances: ["Al", 5, "not checked"] }, label: "an unchecked row" }
    ],
    [j(
      'main_distances = ("Jo", 120, "source table checked")',
      'main_spans, amount, status = main_distances',
      'print("row:", main_spans, amount)',
      'print("checked before delete:", status == "source table checked")',
      'print("check the row before you delete it.")'
    )],
    [{ name: "always says the row was checked", code: j(
      'main_distances = ("Jo", 120, "source table checked")',
      'main_spans, amount, status = main_distances',
      'status = "source table checked"',
      'print("row:", main_spans, amount)',
      'print("checked before delete:", status == "source table checked")',
      'print("check the row before you delete it.")'
    ) }]
  ),
  spec(
    "outliers:30",
    [
      { set: { rows: R1 }, label: "ten rows with one low outlier" },
      { set: { rows: R4 }, label: "ten rows with a low and a high outlier" }
    ],
    [j(
      `rows = ${py([["Mina", 30], ["Ned", 31], ["Ola", 32], ["Pim", 30], ["Rhea", 31], ["Sol", 32], ["Tess", 30], ["Ugo", 31], ["Vera", 32], ["Walt", 600]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'q1, q3 = quartiles(amounts)',
      'iqr = q3 - q1',
      'print("sorted:", sorted(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2))',
      'print("median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'print("count:", len(outliers))',
      'dropped = [row[1] for row in rows if not (row[1] < low or row[1] > high)]',
      'capped = [min(max(amount, low), high) for amount in amounts]',
      'print("drop mean:", round(sum(dropped) / len(dropped), 2), "cap mean:", round(sum(capped) / len(capped), 2))',
      'print("median after cap:", median(capped))',
      'choice = "cap at the fences"',
      'reason = "walt is a real sale; cap keeps the row."',
      'print("choice:", choice)',
      'print("reason:", reason)',
      'print("row checked:", max(amounts) > high)'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `rows = ${py([["Mina", 30], ["Ned", 31], ["Ola", 32], ["Pim", 30], ["Rhea", 31], ["Sol", 32], ["Tess", 30], ["Ugo", 31], ["Vera", 32], ["Walt", 600]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'low, high = 27.0, 35.0',
      'q1, q3 = quartiles(amounts)',
      'iqr = q3 - q1',
      'print("sorted:", sorted(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2))',
      'print("median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'print("count:", len(outliers))',
      'dropped = [row[1] for row in rows if not (row[1] < low or row[1] > high)]',
      'capped = [min(max(amount, low), high) for amount in amounts]',
      'print("drop mean:", round(sum(dropped) / len(dropped), 2), "cap mean:", round(sum(capped) / len(capped), 2))',
      'print("median after cap:", median(capped))',
      'choice = "cap at the fences"',
      'reason = "walt is a real sale; cap keeps the row."',
      'print("choice:", choice)',
      'print("reason:", reason)',
      'print("row checked:", max(amounts) > high)'
    ) }]
  ),
  spec(
    "outliers:31",
    [
      { set: { main_rates: W12_A }, label: "twelve rows with one low outlier" },
      { set: { main_rates: W12_C }, label: "twelve rows with one high outlier" }
    ],
    [j(
      'main_rates = [("Ann", 5), ("Bo", 6), ("Cy", 6), ("Di", 7), ("Ed", 8), ("Fi", 6), ("Gu", 7), ("Hal", 5), ("Ivy", 7), ("Jo", 8), ("Kit", 6), ("Lu", 150)]',
      'amounts = [main_doses[1] for main_doses in main_rates]',
      'print("rows:", len(main_rates))',
      'print("first:", main_rates[0])',
      'print("last:", main_rates[-1])',
      'print("amounts:", amounts)'
    )],
    [{ name: "keeps the shown amounts for other rows", code: j(
      'main_rates = [("Ann", 5), ("Bo", 6), ("Cy", 6), ("Di", 7), ("Ed", 8), ("Fi", 6), ("Gu", 7), ("Hal", 5), ("Ivy", 7), ("Jo", 8), ("Kit", 6), ("Lu", 150)]',
      'amounts = [main_doses[1] for main_doses in main_rates]',
      'amounts = [5, 6, 6, 7, 8, 6, 7, 5, 7, 8, 6, 150]',
      'print("rows:", len(main_rates))',
      'print("first:", main_rates[0])',
      'print("last:", main_rates[-1])',
      'print("amounts:", amounts)'
    ) }]
  ),
  spec(
    "outliers:32",
    [
      { set: { main_offsets: W12_A }, label: "twelve rows with one low outlier" },
      { set: { main_offsets: W12_D }, label: "twelve rows with no outlier" }
    ],
    [j(
      `main_offsets = ${py(ROWS12)}`,
      'def median(main_gains):',
      '    ordered = sorted(main_gains)',
      '    n = len(ordered)',
      '    mid = n // 2',
      '    if n % 2 == 0:',
      '        return (ordered[mid - 1] + ordered[mid]) / 2',
      '    return ordered[mid]',
      'def quartiles(main_gains):',
      '    ordered = sorted(main_gains)',
      '    n = len(ordered)',
      '    half = n // 2',
      '    return median(ordered[:half]), median(ordered[n - half:])',
      'def fences(main_gains):',
      '    q1, q3 = quartiles(main_gains)',
      '    iqr = q3 - q1',
      '    return round(q1 - 1.5 * iqr, 2), round(q3 + 1.5 * iqr, 2)',
      'amounts = [row[1] for row in main_offsets]',
      'q1, q3 = quartiles(amounts)',
      'iqr = q3 - q1',
      'main_drops, main_peaks = fences(amounts)',
      'print("rows:", len(main_offsets))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean:", round(sum(amounts) / len(amounts), 2))',
      'print("median:", median(amounts))',
      'print("q1:", q1, "q3:", q3, "iqr:", iqr)',
      'print("low fence:", main_drops, "high fence:", main_peaks)'
    )],
    [{ name: "quartiles fixed to the default values", code: j(
      `main_offsets = ${py(ROWS12)}`,
      'def median(main_gains):',
      '    ordered = sorted(main_gains)',
      '    n = len(ordered)',
      '    mid = n // 2',
      '    if n % 2 == 0:',
      '        return (ordered[mid - 1] + ordered[mid]) / 2',
      '    return ordered[mid]',
      'def quartiles(main_gains):',
      '    return 6.0, 7.5',
      'def fences(main_gains):',
      '    q1, q3 = quartiles(main_gains)',
      '    iqr = q3 - q1',
      '    return round(q1 - 1.5 * iqr, 2), round(q3 + 1.5 * iqr, 2)',
      'amounts = [row[1] for row in main_offsets]',
      'q1, q3 = quartiles(amounts)',
      'iqr = q3 - q1',
      'main_drops, main_peaks = fences(amounts)',
      'print("rows:", len(main_offsets))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean:", round(sum(amounts) / len(amounts), 2))',
      'print("median:", median(amounts))',
      'print("q1:", q1, "q3:", q3, "iqr:", iqr)',
      'print("low fence:", main_drops, "high fence:", main_peaks)'
    ) }]
  ),
  spec(
    "outliers:34",
    [
      { set: { main_swings: W12_A }, label: "twelve rows with one low outlier" },
      { set: { main_swings: W12_C }, label: "twelve rows with one high outlier" }
    ],
    [j(
      `main_swings = ${py(ROWS12)}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in main_swings]',
      'main_tides, main_currents = fences(amounts)',
      'capped = [min(max(main_pulses, main_tides), main_currents) for main_pulses in amounts]',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `main_swings = ${py(ROWS12)}`,
      medianFn('values'),
      quartilesFn('values'),
      'def fences(values):',
      '    return 3.75, 9.75',
      'amounts = [row[1] for row in main_swings]',
      'main_tides, main_currents = fences(amounts)',
      'capped = [min(max(main_pulses, main_tides), main_currents) for main_pulses in amounts]',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))'
    ) }]
  ),
  spec(
    "outliers:35",
    [
      { set: { main_beams: W12_A }, label: "twelve rows with one low outlier" },
      { set: { main_beams: W12_C }, label: "twelve rows with one high outlier" }
    ],
    [j(
      `main_beams = ${py(ROWS12)}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in main_beams]',
      'raw_readings, raw_levels = fences(amounts)',
      'header = "name".ljust(12) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    main_flares, amount = main_beams[i]',
      '    capped = round(min(max(amount, raw_readings), raw_levels), 2)',
      '    print(str(main_flares).ljust(12) + str(amount).rjust(8) + str(capped).rjust(8))'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `main_beams = ${py(ROWS12)}`,
      medianFn('values'),
      quartilesFn('values'),
      'def fences(values):',
      '    return 3.75, 9.75',
      'amounts = [row[1] for row in main_beams]',
      'raw_readings, raw_levels = fences(amounts)',
      'header = "name".ljust(12) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    main_flares, amount = main_beams[i]',
      '    capped = round(min(max(amount, raw_readings), raw_levels), 2)',
      '    print(str(main_flares).ljust(12) + str(amount).rjust(8) + str(capped).rjust(8))'
    ) }]
  ),
  spec(
    "outliers:36",
    [
      { set: { rows: W12_A }, label: "twelve rows with one low outlier" },
      { set: { rows: W12_E }, label: "twelve rows with no outlier" }
    ],
    [j(
      `rows = ${py([["Alma", 52], ["Bram", 54], ["Cora", 53], ["Dale", 55], ["Elin", 52], ["Finn", 54], ["Gina", 53], ["Hugo", 55], ["Ines", 54], ["Jude", 53], ["Kira", 54], ["Lars", 520]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'print("rows:", len(rows))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'print("count:", len(outliers))',
      'capped = [round(min(max(amount, low), high), 2) for amount in amounts]',
      'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))',
      'header = "name".ljust(10) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    name, amount = rows[i]',
      '    cap_value = round(min(max(amount, low), high), 2)',
      '    print(str(name).ljust(10) + str(amount).rjust(8) + str(cap_value).rjust(8))'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `rows = ${py([["Alma", 52], ["Bram", 54], ["Cora", 53], ["Dale", 55], ["Elin", 52], ["Finn", 54], ["Gina", 53], ["Hugo", 55], ["Ines", 54], ["Jude", 53], ["Kira", 54], ["Lars", 520]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'low, high = 50.75, 56.75',
      'print("rows:", len(rows))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'print("count:", len(outliers))',
      'capped = [round(min(max(amount, low), high), 2) for amount in amounts]',
      'print("mean after cap:", round(sum(capped) / len(capped), 2), "median after cap:", median(capped))',
      'header = "name".ljust(10) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    name, amount = rows[i]',
      '    cap_value = round(min(max(amount, low), high), 2)',
      '    print(str(name).ljust(10) + str(amount).rjust(8) + str(cap_value).rjust(8))'
    ) }]
  ),
  spec(
    "outliers:40",
    [
      { set: { rows: W12_D }, label: "twelve rows with no outlier" },
      { set: { rows: W12_C }, label: "twelve rows with a high outlier" }
    ],
    [j(
      `rows = ${py([["Nora", 3], ["Otis", 70], ["Pia", 71], ["Quin", 72], ["Remy", 70], ["Sara", 71], ["Timo", 72], ["Una", 70], ["Vito", 71], ["Wren", 72], ["Yuki", 71], ["Zane", 880]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'print("rows:", len(rows))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'dropped = [row[1] for row in rows if not (row[1] < low or row[1] > high)]',
      'capped = [min(max(amount, low), high) for amount in amounts]',
      'print("drop mean:", round(sum(dropped) / len(dropped), 2), "cap mean:", round(sum(capped) / len(capped), 2))',
      'print("median after cap:", median(capped))',
      'choice = "cap at the fences"',
      'reason = "both are real sales; cap keeps all rows."',
      'print("choice:", choice)',
      'print("reason:", reason)',
      'header = "name".ljust(10) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    name, amount = rows[i]',
      '    cap_value = round(min(max(amount, low), high), 2)',
      '    print(str(name).ljust(10) + str(amount).rjust(8) + str(cap_value).rjust(8))'
    )],
    [{ name: "fences fixed to the default values", code: j(
      `rows = ${py([["Nora", 3], ["Otis", 70], ["Pia", 71], ["Quin", 72], ["Remy", 70], ["Sara", 71], ["Timo", 72], ["Una", 70], ["Vito", 71], ["Wren", 72], ["Yuki", 71], ["Zane", 880]])}`,
      medianFn('values'),
      quartilesFn('values'),
      fencesFn('values', 'low', 'high'),
      'amounts = [row[1] for row in rows]',
      'low, high = fences(amounts)',
      'low, high = 67.0, 75.0',
      'print("rows:", len(rows))',
      'print("min:", min(amounts), "max:", max(amounts))',
      'print("mean before:", round(sum(amounts) / len(amounts), 2), "median before:", median(amounts))',
      'print("low fence:", low, "high fence:", high)',
      'outliers = [row for row in rows if row[1] < low or row[1] > high]',
      'for row in outliers:',
      '    print("outlier:", row[0], row[1])',
      'dropped = [row[1] for row in rows if not (row[1] < low or row[1] > high)]',
      'capped = [min(max(amount, low), high) for amount in amounts]',
      'print("drop mean:", round(sum(dropped) / len(dropped), 2), "cap mean:", round(sum(capped) / len(capped), 2))',
      'print("median after cap:", median(capped))',
      'choice = "cap at the fences"',
      'reason = "both are real sales; cap keeps all rows."',
      'print("choice:", choice)',
      'print("reason:", reason)',
      'header = "name".ljust(10) + "amount".rjust(8) + "capped".rjust(8)',
      'print(header)',
      'for i in range(3):',
      '    name, amount = rows[i]',
      '    cap_value = round(min(max(amount, low), high), 2)',
      '    print(str(name).ljust(10) + str(amount).rjust(8) + str(cap_value).rjust(8))'
    ) }]
  ),
{
  "key": "outliers:28",
  "cases": [
    { "set": { "safe_reasons": ["the row is a copy"], "unsafe_reasons": ["the chart looks cleaner", "the total looks smaller"] }, "label": "other reason lists" },
    { "set": { "safe_reasons": ["the receipt disagrees", "the row is a copy", "the date is wrong"], "unsafe_reasons": ["the average looks lower"] }, "label": "longer reason lists" }
  ],
  "good": [
    "safe_reasons = [\"the receipt disagrees\", \"the row is a copy\"]\nunsafe_reasons = [\"the chart looks cleaner\"]\nprint(\"safe reasons:\", safe_reasons)\nprint(\"unsafe reasons:\", unsafe_reasons)\nprint(\"never remove rows only because they make the numbers look nicer.\")"
  ],
  "bad": [
    { "name": "keeps the shown lists for any input", "code": "if False:\n    safe_reasons = [\"the receipt disagrees\", \"the row is a copy\"]\n    unsafe_reasons = [\"the chart looks cleaner\"]\n    print(\"safe reasons:\", safe_reasons)\n    print(\"unsafe reasons:\", unsafe_reasons)\nprint(\"safe reasons: [\'the receipt disagrees\', \'the row is a copy\']\")\nprint(\"unsafe reasons: [\'the chart looks cleaner\']\")\nprint(\"never remove rows only because they make the numbers look nicer.\")" }
  ]
},
{
  "key": "outliers:37",
  "cases": [
    {
      "call": "print(median([3, 1, 2]))",
      "label": "median([3, 1, 2])"
    },
    {
      "call": "print(median([1, 4, 2, 3]))",
      "label": "median([1, 4, 2, 3])"
    },
    {
      "call": "print(quartiles([1, 2, 3, 4, 5, 6, 7, 8]))",
      "label": "quartiles([1..8])"
    },
    {
      "call": "print(fences([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))",
      "label": "fences([1..10])"
    }
  ],
  "good": [
    "raw_depths = [(\"Ann\", 5), (\"Bo\", 6), (\"Cy\", 6), (\"Di\", 7), (\"Ed\", 8), (\"Fi\", 6), (\"Gu\", 7), (\"Hal\", 5), (\"Ivy\", 7), (\"Jo\", 8), (\"Kit\", 6), (\"Lu\", 150)]\namounts = [row[1] for row in raw_depths]\n\ndef median(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    mid = n // 2\n    if n % 2 == 0:\n        return (ordered[mid - 1] + ordered[mid]) / 2\n    return ordered[mid]\n\ndef quartiles(values):\n    ordered = sorted(values)\n    n = len(ordered)\n    half = n // 2\n    return median(ordered[:half]), median(ordered[n - half:])\n\ndef fences(values):\n    q1, q3 = quartiles(values)\n    iqr = q3 - q1\n    low = round(q1 - 1.5 * iqr, 2)\n    high = round(q3 + 1.5 * iqr, 2)\n    return low, high\n\nraw_widths, raw_speeds = fences(amounts)\noutliers = [raw_distances for raw_distances in raw_depths if raw_distances[1] < raw_widths or raw_distances[1] > raw_speeds]\ncapped = [min(max(raw_spans, raw_widths), raw_speeds) for raw_spans in amounts]\nsecond_count = sum(1 for raw_distances in raw_depths if raw_distances[1] < raw_widths or raw_distances[1] > raw_speeds)\nprint(\"rows are 12:\", len(raw_depths) == 12)\nprint(\"all capped inside fence:\", all(raw_widths <= raw_spans <= raw_speeds for raw_spans in capped))\nprint(\"outlier count matches:\", len(outliers) == second_count)\nprint(\"fences order ok:\", raw_widths < raw_speeds)"
  ],
  "bad": [
    {
      "name": "returns fixed quartiles and fences",
      "code": "raw_depths = [(\"Ann\", 5), (\"Bo\", 6), (\"Cy\", 6), (\"Di\", 7), (\"Ed\", 8), (\"Fi\", 6), (\"Gu\", 7), (\"Hal\", 5), (\"Ivy\", 7), (\"Jo\", 8), (\"Kit\", 6), (\"Lu\", 150)]\namounts = [row[1] for row in raw_depths]\n\ndef median(values):\n    return 7.0\n\ndef quartiles(values):\n    return 6.0, 7.5\n\ndef fences(values):\n    return 3.75, 9.75\n\nraw_widths, raw_speeds = fences(amounts)\noutliers = [raw_distances for raw_distances in raw_depths if raw_distances[1] < raw_widths or raw_distances[1] > raw_speeds]\ncapped = [min(max(raw_spans, raw_widths), raw_speeds) for raw_spans in amounts]\nsecond_count = sum(1 for raw_distances in raw_depths if raw_distances[1] < raw_widths or raw_distances[1] > raw_speeds)\nprint(\"rows are 12:\", len(raw_depths) == 12)\nprint(\"all capped inside fence:\", all(raw_widths <= raw_spans <= raw_speeds for raw_spans in capped))\nprint(\"outlier count matches:\", len(outliers) == second_count)\nprint(\"fences order ok:\", raw_widths < raw_speeds)"
    }
  ]
}
];
