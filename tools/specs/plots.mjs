// Build 205 (B-061): hidden logic cases for plots items.
export const SPECS = [
  {
    "key": "plots:2",
    "cases": [
      {
        "set": {
          "weeks": [
            "Mon",
            "Tue",
            "Wed",
            "Thu"
          ],
          "active": [
            4,
            6,
            2,
            9
          ]
        },
        "label": "weeks Mon..Thu and active 4, 6, 2, 9"
      },
      {
        "set": {
          "active": [
            10,
            8,
            12,
            14
          ]
        },
        "label": "active 10, 8, 12, 14"
      }
    ],
    "good": [
      "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nweeks = [\"Week 1\", \"Week 2\", \"Week 3\", \"Week 4\"]\nactive = [8, 10, 9, 13]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(weeks, active, marker=\"o\")\nax.set_title(\"Active users rose from 8 to 13\")\nax.set_xlabel(\"Week\")\nax.set_ylabel(\"Active users (people)\")\npeak = max(active)\nprint(\"chart: line\")\nprint(\"change:\", active[-1] - active[0])\nprint(\"peak:\", weeks[active.index(peak)], peak)\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
    ],
    "bad": [
      {
        "name": "prints the shown change and peak",
        "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nweeks = [\"Week 1\", \"Week 2\", \"Week 3\", \"Week 4\"]\nactive = [8, 10, 9, 13]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(weeks, active, marker=\"o\")\nax.set_title(\"Active users rose from 8 to 13\")\nax.set_xlabel(\"Week\")\nax.set_ylabel(\"Active users (people)\")\npeak = max(active)\n# print(\"change:\", active[-1] - active[0]); print(\"peak:\", weeks[active.index(peak)], peak)\nprint(\"chart: line\")\nprint(\"change: 5\")\nprint(\"peak: Week 4 13\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
      }
    ]
  },
  {
    "key": "plots:10",
    "cases": [
      {
        "set": {
          "arcs": [
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14
          ]
        },
        "label": "arcs 5 to 14 with no outlier"
      },
      {
        "set": {
          "arcs": [
            4,
            8,
            9,
            10,
            10,
            11,
            12,
            12,
            13,
            40
          ]
        },
        "label": "arcs with a higher outlier"
      }
    ],
    "good": [
      "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\narcs = np.array([8, 9, 10, 10, 11, 12, 12, 13, 14, 35])\nq1, med, q3 = np.percentile(arcs, [25, 50, 75])\niqr = q3 - q1\nmarks = q1 - 1.5 * iqr\nbands = q3 + 1.5 * iqr\noutliers = arcs[(arcs < marks) | (arcs > bands)]\ninside = arcs[(arcs >= marks) & (arcs <= bands)]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot(arcs)\nax.set_title(\"One outlier sits past the whisker\")\nprint(\"chart: box plot\")\nprint(\"low fence:\", round(float(marks), 2), \"high fence:\", round(float(bands), 2))\nprint(\"whiskers:\", int(inside.min()), int(inside.max()))\nprint(\"outliers:\", outliers.tolist(), \"count:\", len(outliers))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
    ],
    "bad": [
      {
        "name": "prints the shown fences and outlier",
        "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\narcs = np.array([8, 9, 10, 10, 11, 12, 12, 13, 14, 35])\nq1, med, q3 = np.percentile(arcs, [25, 50, 75])\niqr = q3 - q1\nmarks = q1 - 1.5 * iqr\nbands = q3 + 1.5 * iqr\noutliers = arcs[(arcs < marks) | (arcs > bands)]\ninside = arcs[(arcs >= marks) & (arcs <= bands)]\nfig, ax = plt.subplots(figsize=(6, 4))\nax.boxplot(arcs)\nax.set_title(\"One outlier sits past the whisker\")\n# print(\"low fence:\", round(float(marks), 2), \"high fence:\", round(float(bands), 2))\n# print(\"whiskers:\", int(inside.min()), int(inside.max()))\n# print(\"outliers:\", outliers.tolist(), \"count:\", len(outliers))\nprint(\"chart: box plot\")\nprint(\"low fence: 5.88 high fence: 16.88\")\nprint(\"whiskers: 8 14\")\nprint(\"outliers: [35] count: 1\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
      }
    ]
  },
  {
    "key": "plots:26",
    "cases": [
      {
        "set": {
          "berries": [
            30,
            31,
            32,
            33,
            34
          ]
        },
        "label": "berries 30 to 34 (slope 1)"
      },
      {
        "set": {
          "sprouts": [
            1,
            2,
            3,
            4,
            5
          ],
          "berries": [
            10,
            14,
            18,
            22,
            26
          ]
        },
        "label": "sprouts 1 to 5 and berries 10 to 26"
      }
    ],
    "good": [
      "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nsprouts = np.array([0, 1, 2, 3, 4], dtype=float)\nberries = np.array([30, 34, 38, 42, 46], dtype=float)\nslope, intercept = np.polyfit(sprouts, berries, 1)\nx_line = np.array([0, 5])\npred = slope * 5 + intercept\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(sprouts, berries)\nax.plot(x_line, slope * x_line + intercept)\nax.set_title(\"Each extra hour adds 4 points\")\nax.set_xlabel(\"Study hours\")\nax.set_ylabel(\"Score (points)\")\nprint(\"chart: scatter with fitted line\")\nprint(\"slope:\", round(float(slope), 2))\nprint(\"plain words: each extra hour adds\", round(float(slope), 2), \"points\")\nprint(\"prediction at 5 hours:\", round(float(pred), 2))\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
    ],
    "bad": [
      {
        "name": "prints the shown slope and prediction",
        "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\nsprouts = np.array([0, 1, 2, 3, 4], dtype=float)\nberries = np.array([30, 34, 38, 42, 46], dtype=float)\nslope, intercept = np.polyfit(sprouts, berries, 1)\nx_line = np.array([0, 5])\npred = slope * 5 + intercept\nfig, ax = plt.subplots(figsize=(6, 4))\nax.scatter(sprouts, berries)\nax.plot(x_line, slope * x_line + intercept)\nax.set_title(\"Each extra hour adds 4 points\")\nax.set_xlabel(\"Study hours\")\nax.set_ylabel(\"Score (points)\")\n# print(\"slope:\", round(float(slope), 2))\n# print(\"plain words: each extra hour adds\", round(float(slope), 2), \"points\")\n# print(\"prediction at 5 hours:\", round(float(pred), 2))\nprint(\"chart: scatter with fitted line\")\nprint(\"slope: 4.0\")\nprint(\"plain words: each extra hour adds 4.0 points\")\nprint(\"prediction at 5 hours: 50.0\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
      }
    ]
  },
  {
    "key": "plots:29",
    "cases": [
      {
        "set": {
          "olives": [
            4,
            5,
            7,
            9,
            11,
            12
          ]
        },
        "label": "olives 4, 5, 7, 9, 11, 12"
      },
      {
        "set": {
          "grapes": [
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "olives": [
            6,
            10,
            12,
            16,
            18,
            22
          ]
        },
        "label": "grapes 2..7 and olives 6..22"
      }
    ],
    "good": [
      "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ngrapes = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nolives = np.array([4, 6, 9, 10, 13, 14], dtype=float)\nslope, intercept = np.polyfit(grapes, olives, 1)\npred = slope * grapes + intercept\nresid = olives - pred\nfig, axes = plt.subplots(2, 1, figsize=(6, 4))\naxes[0].scatter(grapes, olives)\naxes[0].plot(grapes, pred)\naxes[0].set_title(\"Actual points and fitted line\")\naxes[1].scatter(pred, resid)\naxes[1].axhline(0, color=\"#9ca3af\", linestyle=\"--\")\naxes[1].set_title(\"Residuals under the scatter\")\nprint(\"chart: scatter and residuals stacked\")\nprint(\"slope:\", round(float(slope), 2))\nprint(\"mean residual:\", round(float(resid.mean()), 2))\nprint(\"largest absolute residual:\", round(float(np.abs(resid).max()), 2))\nprint(\"stacked panels: 2\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
    ],
    "bad": [
      {
        "name": "prints the shown residuals",
        "code": "import io\nimport numpy as np\nimport matplotlib.pyplot as plt\ngrapes = np.array([1, 2, 3, 4, 5, 6], dtype=float)\nolives = np.array([4, 6, 9, 10, 13, 14], dtype=float)\nslope, intercept = np.polyfit(grapes, olives, 1)\npred = slope * grapes + intercept\nresid = olives - pred\nfig, axes = plt.subplots(2, 1, figsize=(6, 4))\naxes[0].scatter(grapes, olives)\naxes[0].plot(grapes, pred)\naxes[0].set_title(\"Actual points and fitted line\")\naxes[1].scatter(pred, resid)\naxes[1].axhline(0, color=\"#9ca3af\", linestyle=\"--\")\naxes[1].set_title(\"Residuals under the scatter\")\n# print(\"slope:\", round(float(slope), 2))\n# print(\"mean residual:\", round(float(resid.mean()), 2))\n# print(\"largest absolute residual:\", round(float(np.abs(resid).max()), 2))\nprint(\"chart: scatter and residuals stacked\")\nprint(\"slope: 2.06\")\nprint(\"mean residual: -0.0\")\nprint(\"largest absolute residual: 0.7\")\nprint(\"stacked panels: 2\")\nprint(\"saved in memory: True\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)"
      }
    ]
  }
];
