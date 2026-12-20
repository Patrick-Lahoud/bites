const INVOICE = "[52, 48, 55, 60, 47, 53, 58, 51, 49, 56, 54, 62, 50, 57, 46, 59, 53, 61, 48, 55, 52, 64, 50, 58, 54, 49, 57, 51, 63, 53, 56, 47, 60, 52, 59, 55, 50, 78, 54, 58]";

export const SPECS = [
  {
    key: "projects10:8",
    cases: [
      { set: { invoice: [10, 12, 11, 9, 13, 10, 12, 11, 10, 12, 40] }, label: "one high standout at 40" },
      { set: { invoice: [20, 22, 19, 21, 20, 18, 23, 21, 20, 22, 19, 30, 8] }, label: "two standouts, one low and one high" },
      { set: { invoice: [5, 6, 4, 5, 6, 5, 4, 6, 5, 5] }, label: "no standouts" }
    ],
    good: [
      `import math\ninvoice = ${INVOICE}\nmean = sum(invoice) / len(invoice)\nsd = math.sqrt(sum((x - mean) ** 2 for x in invoice) / len(invoice))\ntop = max(invoice)\ntop_z = (top - mean) / sd\noutliers = [x for x in invoice if abs((x - mean) / sd) > 2]\nprint("mean:", round(mean, 2))\nprint("sd:", round(sd, 2))\nprint("max z:", round(top_z, 2))\nprint("outliers:", outliers)`
    ],
    bad: [
      {
        name: "max z always uses the value 78",
        code: `import math\ninvoice = ${INVOICE}\nmean = sum(invoice) / len(invoice)\nsd = math.sqrt(sum((x - mean) ** 2 for x in invoice) / len(invoice))\ntop = 78\ntop_z = (top - mean) / sd\noutliers = [x for x in invoice if abs((x - mean) / sd) > 2]\nprint("mean:", round(mean, 2))\nprint("sd:", round(sd, 2))\nprint("max z:", round(top_z, 2))\nprint("outliers:", outliers)`
      }
    ]
  },
  {
    key: "projects10:24",
    cases: [
      {
        set: { cards: [4, 8, 2], calls: ["higher", "lower"] },
        label: "cards [4, 8, 2], calls higher, lower"
      },
      {
        set: { cards: [10, 2, 8, 1, 6], calls: ["lower", "lower", "lower", "lower"] },
        label: "cards [10, 2, 8, 1, 6], four lower calls"
      },
      {
        set: { cards: [6, 3, 10, 7, 12], calls: ["higher", "lower", "higher", "lower"] },
        label: "cards [6, 3, 10, 7, 12], four wrong calls"
      },
      {
        set: { cards: [3, 1, 5], calls: ["higher", "higher"] },
        label: "cards [3, 1, 5], one right call of two"
      }
    ],
    good: [
      'cards = [6, 3, 10, 7, 12]\ncalls = ["lower", "higher", "lower", "lower"]\nscore = 0\nfor i in range(len(calls)):\n    nxt = cards[i + 1]\n    ok = (nxt < cards[i] and calls[i] == "lower") or (nxt > cards[i] and calls[i] == "higher")\n    if ok:\n        score += 1\n    print(f"round {i + 1}: {cards[i]} -> {nxt}, you said {calls[i]}: {\'right\' if ok else \'wrong\'}")\nprint(f"score: {score} of {len(calls)}")\nprint("you win!" if score * 2 >= len(calls) else "try again")'
    ],
    bad: [
      {
        name: "wins only with more than half right",
        code: 'cards = [6, 3, 10, 7, 12]\ncalls = ["lower", "higher", "lower", "lower"]\nscore = 0\nfor i in range(len(calls)):\n    nxt = cards[i + 1]\n    ok = (nxt < cards[i] and calls[i] == "lower") or (nxt > cards[i] and calls[i] == "higher")\n    if ok:\n        score += 1\n    print(f"round {i + 1}: {cards[i]} -> {nxt}, you said {calls[i]}: {\'right\' if ok else \'wrong\'}")\nprint(f"score: {score} of {len(calls)}")\nboard = score * 2 >= len(calls)\nprint("you win!" if score > len(calls) // 2 else "try again")'
      },
      {
        name: "prints the default rounds for any cards",
        code: 'cards = [6, 3, 10, 7, 12]\ncalls = ["lower", "higher", "lower", "lower"]\nscore = 0\nfor i in range(len(calls)):\n    nxt = cards[i + 1]\n    if (nxt < cards[i] and calls[i] == "lower") or (nxt > cards[i] and calls[i] == "higher"):\n        score += 1\nprint("round 1: 6 -> 3, you said lower: right")\nprint("round 2: 3 -> 10, you said higher: right")\nprint("round 3: 10 -> 7, you said lower: right")\nprint("round 4: 7 -> 12, you said lower: wrong")\nprint("score: 3 of 4")\nprint("you win!" if score * 2 >= len(calls) else "try again")'
      }
    ]
  }
,
  {
    key: "projects10:5",
    cases: [
      {
        set: {
          lines: [
            "2026-06-14 07:12:01 warn slow lock",
            "2026-06-14 07:12:30 error retry",
            "2026-06-14 07:11:02 info start",
            "2026-06-14 07:11:40 warn pause",
            "2026-06-14 07:13:05 error badge"
          ]
        },
        label: "five lines with a tie between 07:11 and 07:12"
      },
      {
        set: {
          lines: [
            "2026-06-15 08:01:00 info a",
            "2026-06-15 08:01:10 info b",
            "2026-06-15 08:01:20 info c",
            "2026-06-15 08:02:00 error d"
          ]
        },
        label: "four lines with 08:01 on top"
      }
    ],
    good: ["import re\n\nlines = [\n    \"2026-06-14 07:05:01 info queue start\",\n    \"2026-06-14 07:05:20 warn short pause\",\n    \"2026-06-14 07:06:02 error cache miss\",\n    \"2026-06-14 07:06:33 info retry\",\n    \"2026-06-14 07:07:05 info retry ok\",\n    \"2026-06-14 07:07:41 warn stale lock\",\n    \"2026-06-14 07:08:11 error cache miss\",\n    \"2026-06-14 07:08:50 info queue drain\",\n    \"2026-06-14 07:09:04 warn slow flush\",\n    \"2026-06-14 07:09:39 error badge retry\",\n]\n\nlevel_counts = {}\nminute_counts = {}\nfor line in lines:\n    level = re.search(r\"\\b(info|warn|error)\\b\", line).group(1)\n    minute = re.search(r\"\\d{2}:\\d{2}\", line).group(0)\n    level_counts[level] = level_counts.get(level, 0) + 1\n    minute_counts[minute] = minute_counts.get(minute, 0) + 1\n\nsorted_levels = dict(sorted(level_counts.items()))\nsorted_minutes = dict(sorted(minute_counts.items()))\nbusiest, top = sorted(minute_counts.items(), key=lambda kv: (-kv[1], kv[0]))[0]\nprint(\"levels:\", sorted_levels)\nprint(\"minutes:\", sorted_minutes)\nprint(\"busiest minute:\", busiest)\nprint(\"lines in busiest:\", top)\nprint(\"minutes tied at top:\", sum(1 for value in minute_counts.values() if value == top))"],
    bad: [
      {
        name: "picks the first busiest minute seen, not the earliest",
        code: "import re\n\nlines = [\n    \"2026-06-14 07:05:01 info queue start\",\n    \"2026-06-14 07:05:20 warn short pause\",\n    \"2026-06-14 07:06:02 error cache miss\",\n    \"2026-06-14 07:06:33 info retry\",\n    \"2026-06-14 07:07:05 info retry ok\",\n    \"2026-06-14 07:07:41 warn stale lock\",\n    \"2026-06-14 07:08:11 error cache miss\",\n    \"2026-06-14 07:08:50 info queue drain\",\n    \"2026-06-14 07:09:04 warn slow flush\",\n    \"2026-06-14 07:09:39 error badge retry\",\n]\n\nlevel_counts = {}\nminute_counts = {}\nfor line in lines:\n    level = re.search(r\"\\b(info|warn|error)\\b\", line).group(1)\n    minute = re.search(r\"\\d{2}:\\d{2}\", line).group(0)\n    level_counts[level] = level_counts.get(level, 0) + 1\n    minute_counts[minute] = minute_counts.get(minute, 0) + 1\n\nsorted_levels = dict(sorted(level_counts.items()))\nsorted_minutes = dict(sorted(minute_counts.items()))\n_ordered = sorted(minute_counts.items(), key=lambda kv: kv[1])\nbusiest, top = max(minute_counts.items(), key=lambda kv: kv[1])\nprint(\"levels:\", sorted_levels)\nprint(\"minutes:\", sorted_minutes)\nprint(\"busiest minute:\", busiest)\nprint(\"lines in busiest:\", top)\nprint(\"minutes tied at top:\", sum(1 for value in minute_counts.values() if value == top))"
      }
    ]
  }
];

SPECS.push(...[{"key":"projects10:30","cases":[{"set":{"weeks":[10,20,30,40,50,60]},"label":"weeks with six other totals"},{"set":{"weeks":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,9]},"label":"weeks with one large week"}],"good":["import io\nimport random\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\nweeks = [102, 98, 110, 95, 105, 100, 108, 96, 104, 99, 112, 101, 94, 107, 103, 97, 109, 100, 105, 93, 111, 98, 106, 102, 99, 113, 96, 104, 101, 108]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(43)\nmeans = []\nfor _ in range(500):\n    sample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(sample) / len(sample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nbatch = middle[0]\nbundle = middle[-1]\nfig, ax = plt.subplots()\nax.hist(means, bins=20)\nax.axvline(batch, linestyle=\"--\", label=\"low\")\nax.axvline(bundle, linestyle=\"--\", label=\"high\")\nax.set_title(\"Bootstrap means\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"weeks:\", len(weeks))\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"90 percent range:\", round(batch, 2), round(bundle, 2))\nprint(\"bins:\", 20)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)\ninside = batch <= plain_mean <= bundle\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(batch, 2)} to {round(bundle, 2)}: {str(inside).lower()}\")\nprint(\"what you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.\")"],"bad":[{"name":"runs the study dead and prints the shown default output","code":"if False:\n    import io\n    import random\n    import matplotlib\n    matplotlib.use(\"Agg\")\n    import matplotlib.pyplot as plt\n\n    weeks = [102, 98, 110, 95, 105, 100, 108, 96, 104, 99, 112, 101, 94, 107, 103, 97, 109, 100, 105, 93, 111, 98, 106, 102, 99, 113, 96, 104, 101, 108]\n    plain_mean = sum(weeks) / len(weeks)\n    rng = random.Random(43)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    batch = middle[0]\n    bundle = middle[-1]\n    fig, ax = plt.subplots()\n    ax.hist(means, bins=20)\n    ax.axvline(batch, linestyle=\"--\", label=\"low\")\n    ax.axvline(bundle, linestyle=\"--\", label=\"high\")\n    ax.set_title(\"Bootstrap means\")\n    ax.set_xlabel(\"Bootstrap mean\")\n    ax.set_ylabel(\"Count\")\n    ax.legend()\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    print(\"weeks:\", len(weeks))\n    print(\"plain mean:\", round(plain_mean, 2))\n    print(\"90 percent range:\", round(batch, 2), round(bundle, 2))\n    print(\"bins:\", 20)\n    print(\"saved in memory:\", len(buf.getvalue()) > 0)\n    inside = batch <= plain_mean <= bundle\n    print(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(batch, 2)} to {round(bundle, 2)}: {str(inside).lower()}\")\n    print(\"what you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.\")\nprint(\"weeks: 30\")\nprint(\"plain mean: 102.53\")\nprint(\"90 percent range: 101.07 104.3\")\nprint(\"bins: 20\")\nprint(\"saved in memory: true\")\nprint(\"plain mean 102.53 is inside the 90 percent range 101.07 to 104.3: true\")\nprint(\"what you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.\")"}],"cheat":[{"name":"dead required script plus printed default","code":"if False:\n    import io\n    import random\n    import matplotlib\n    matplotlib.use(\"Agg\")\n    import matplotlib.pyplot as plt\n\n    weeks = [102, 98, 110, 95, 105, 100, 108, 96, 104, 99, 112, 101, 94, 107, 103, 97, 109, 100, 105, 93, 111, 98, 106, 102, 99, 113, 96, 104, 101, 108]\n    plain_mean = sum(weeks) / len(weeks)\n    rng = random.Random(43)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    batch = middle[0]\n    bundle = middle[-1]\n    fig, ax = plt.subplots()\n    ax.hist(means, bins=20)\n    ax.axvline(batch, linestyle=\"--\", label=\"low\")\n    ax.axvline(bundle, linestyle=\"--\", label=\"high\")\n    ax.set_title(\"Bootstrap means\")\n    ax.set_xlabel(\"Bootstrap mean\")\n    ax.set_ylabel(\"Count\")\n    ax.legend()\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    print(\"weeks:\", len(weeks))\n    print(\"plain mean:\", round(plain_mean, 2))\n    print(\"90 percent range:\", round(batch, 2), round(bundle, 2))\n    print(\"bins:\", 20)\n    print(\"saved in memory:\", len(buf.getvalue()) > 0)\n    inside = batch <= plain_mean <= bundle\n    print(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(batch, 2)} to {round(bundle, 2)}: {str(inside).lower()}\")\n    print(\"what you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.\")\nprint(\"weeks: 30\")\nprint(\"plain mean: 102.53\")\nprint(\"90 percent range: 101.07 104.3\")\nprint(\"bins: 20\")\nprint(\"saved in memory: true\")\nprint(\"plain mean 102.53 is inside the 90 percent range 101.07 to 104.3: true\")\nprint(\"what you built: a simulation study with thirty weekly totals, 500 seeded bootstrap resamples, a middle 90 percent range, a marked chart and one line that compares the range with the plain mean.\")"}]}]);
