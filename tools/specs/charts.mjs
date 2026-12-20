const chartGood = `import os, tempfile
os.chdir(tempfile.mkdtemp())
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
seeds = [1, 2, 3]
y1 = [4, 7, 6]
y2 = [5, 3, 8]
plt.plot(seeds, y1)
plt.plot(seeds, y2)
plt.savefig("higher-end.png")
plt.close()
if y1[-1] > y2[-1]:
    higher = "A"
else:
    higher = "B"
print("higher at end:", higher)
print("saved higher-end.png")`;

export const SPECS = [
  {
    key: "charts:27",
    cases: [
      { set: { y1: [4, 7, 9] }, label: "y1 = [4, 7, 9] and y2 = [5, 3, 8]" },
      { set: { y1: [1, 2, 3], y2: [2, 3, 4] }, label: "y1 = [1, 2, 3] and y2 = [2, 3, 4]" }
    ],
    good: [chartGood],
    bad: [
      {
        name: "compares the first values",
        code: chartGood.replace("if y1[-1] > y2[-1]:", "if y1[0] > y2[0]:")
      }
    ]
  },
{
  "key": "charts:11",
  "cases": [
    {
      "set": {
        "bands": [
          10,
          20
        ],
        "strips": [
          3,
          4
        ]
      },
      "label": "bands has two points"
    },
    {
      "set": {
        "bands": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "strips": [
          6,
          5,
          4,
          3,
          2,
          1
        ]
      },
      "label": "bands has six points"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nbands = [1, 2, 3, 4]\nstrips = [5, 2, 4, 1]\nplt.figure()\nplt.plot(bands, strips, \"o\")\nplt.savefig(\"points-four.png\")\nplt.close()\nprint(\"points:\", len(bands))\nprint(\"saved points-four.png\")"
  ],
  "bad": [
    {
      "name": "prints the default point count",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nbands = [1, 2, 3, 4]\nstrips = [5, 2, 4, 1]\nplt.figure()\nplt.plot(bands, strips, \"o\")\nplt.savefig(\"points-four.png\")\nplt.close()\n_n = len(bands)\nprint(\"points:\", 4)\nprint(\"saved points-four.png\")"
    }
  ]
},
{
  "key": "charts:14",
  "cases": [
    {
      "set": {
        "labels": [
          "Leek",
          "Fennel",
          "Bake",
          "Pea"
        ],
        "bends": [
          6,
          2,
          8,
          3
        ]
      },
      "label": "labels has four bars"
    },
    {
      "set": {
        "labels": [
          "Leek",
          "Fennel"
        ],
        "bends": [
          2,
          4
        ]
      },
      "label": "labels has two bars"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nlabels = [\"Leek\", \"Fennel\", \"Bake\"]\nbends = [6, 2, 8]\nplt.figure()\nplt.bar(labels, bends)\nplt.savefig(\"bars-veg.png\")\nplt.close()\nprint(\"bars:\", len(labels))\nprint(\"saved bars-veg.png\")"
  ],
  "bad": [
    {
      "name": "prints the default bar count",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nlabels = [\"Leek\", \"Fennel\", \"Bake\"]\nbends = [6, 2, 8]\nplt.figure()\nplt.bar(labels, bends)\nplt.savefig(\"bars-veg.png\")\nplt.close()\n_n = len(labels)\nprint(\"bars:\", 3)\nprint(\"saved bars-veg.png\")"
    }
  ]
},
{
  "key": "charts:26",
  "cases": [
    {
      "set": {
        "hours": [
          1,
          2,
          3
        ],
        "score": [
          3,
          6,
          5
        ]
      },
      "label": "hours and score have three points"
    },
    {
      "set": {
        "hours": [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "score": [
          3,
          6,
          5,
          8,
          7,
          4,
          9
        ]
      },
      "label": "hours and score have seven points"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nimport pandas as pd\nhours = [1, 2, 3, 4, 5]\nscore = [3, 6, 5, 8, 7]\npetals = pd.DataFrame({\"hours\": hours, \"score\": score})\nplt.figure()\nplt.scatter(petals[\"hours\"], petals[\"score\"])\nplt.savefig(\"scatter-five.png\")\nplt.close()\nprint(\"points:\", len(petals))\nprint(\"saved scatter-five.png\")"
  ],
  "bad": [
    {
      "name": "prints the default point count",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nimport pandas as pd\nhours = [1, 2, 3, 4, 5]\nscore = [3, 6, 5, 8, 7]\npetals = pd.DataFrame({\"hours\": hours, \"score\": score})\nplt.figure()\nplt.scatter(petals[\"hours\"], petals[\"score\"])\nplt.savefig(\"scatter-five.png\")\nplt.close()\n_n = len(petals)\nprint(\"points:\", 5)\nprint(\"saved scatter-five.png\")"
    }
  ]
},
{
  "key": "charts:28",
  "cases": [
    {
      "set": {
        "sprouts": [
          1,
          2,
          3,
          4
        ],
        "berries": [
          2,
          9,
          1,
          4
        ]
      },
      "label": "berries peak is 9 at position 1"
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
          2,
          8,
          3,
          7
        ]
      },
      "label": "berries peak is 10 at position 0"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nsprouts = [1, 2, 3, 4, 5]\nberries = [4, 8, 6, 9, 5]\nplt.figure()\nplt.plot(sprouts, berries, \"o-\")\nplt.savefig(\"peak-y.png\")\nplt.close()\npeak = max(berries)\nposition = berries.index(peak)\nprint(\"peak y:\", peak)\nprint(\"position:\", position)\nprint(\"saved peak-y.png\")"
  ],
  "bad": [
    {
      "name": "prints the default peak and position",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nsprouts = [1, 2, 3, 4, 5]\nberries = [4, 8, 6, 9, 5]\nplt.figure()\nplt.plot(sprouts, berries, \"o-\")\nplt.savefig(\"peak-y.png\")\nplt.close()\npeak = max(berries)\nposition = berries.index(peak)\n_peak = max(berries)\n_pos = berries.index(_peak)\nprint(\"peak y:\", 9)\nprint(\"position:\", 3)\nprint(\"saved peak-y.png\")"
    }
  ]
},
{
  "key": "charts:29",
  "cases": [
    {
      "set": {
        "x": [
          5,
          10,
          15,
          20
        ],
        "y": [
          1,
          9,
          2,
          6
        ]
      },
      "label": "the peak is at x = 10"
    },
    {
      "set": {
        "x": [
          5,
          10,
          15,
          20
        ],
        "y": [
          7,
          4,
          2,
          6
        ]
      },
      "label": "the peak is at x = 5"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nx = [5, 10, 15, 20]\ny = [1, 4, 2, 6]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"peak-x.png\")\nplt.close()\nposition = y.index(max(y))\nprint(\"peak at x:\", x[position], \"y:\", y[position])\nprint(\"saved peak-x.png\")"
  ],
  "bad": [
    {
      "name": "prints the default peak",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nx = [5, 10, 15, 20]\ny = [1, 4, 2, 6]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"peak-x.png\")\nplt.close()\nposition = y.index(max(y))\n_px = x[position]\n_py = y[position]\nprint(\"peak at x:\", 20, \"y:\", 6)\nprint(\"saved peak-x.png\")"
    }
  ]
},
{
  "key": "charts:33",
  "cases": [
    {
      "set": {
        "x": [
          1,
          2,
          3
        ],
        "y": [
          9,
          8,
          7
        ]
      },
      "label": "x and y have three points"
    },
    {
      "set": {
        "x": [
          2,
          4,
          6,
          8
        ],
        "y": [
          1,
          5,
          3,
          12
        ]
      },
      "label": "x and y end at 8 and 12"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nx = [3, 6, 9, 12]\ny = [4, 7, 5, 10]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"start-end-two.png\")\nplt.close()\nprint(\"start:\", (x[0], y[0]))\nprint(\"end:\", (x[-1], y[-1]))\nprint(\"saved start-end-two.png\")"
  ],
  "bad": [
    {
      "name": "prints the default start and end",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nx = [3, 6, 9, 12]\ny = [4, 7, 5, 10]\nplt.figure()\nplt.plot(x, y, \"o-\")\nplt.savefig(\"start-end-two.png\")\nplt.close()\n_a = (x[0], y[0])\n_b = (x[-1], y[-1])\nprint(\"start:\", (3, 4))\nprint(\"end:\", (12, 10))\nprint(\"saved start-end-two.png\")"
    }
  ]
},
{
  "key": "charts:36",
  "cases": [
    {
      "set": {
        "path": "charts-folder-two/alt.png"
      },
      "label": "path is charts-folder-two/alt.png"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"charts-folder-two\", exist_ok=True)\npath = os.path.join(\"charts-folder-two\", \"line.png\")\nmy_peaks = [1, 2, 3]\nmy_valleys = [3, 4, 2]\nplt.figure()\nplt.plot(my_peaks, my_valleys)\nplt.savefig(path)\nplt.close()\nprint(\"path:\", path)\nprint(\"exists:\", os.path.exists(path))"
  ],
  "bad": [
    {
      "name": "prints the default path",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"charts-folder-two\", exist_ok=True)\npath = os.path.join(\"charts-folder-two\", \"line.png\")\nmy_peaks = [1, 2, 3]\nmy_valleys = [3, 4, 2]\nplt.figure()\nplt.plot(my_peaks, my_valleys)\nplt.savefig(path)\nplt.close()\nprint(\"path:\", \"charts-folder-two/line.png\")\nprint(\"exists:\", os.path.exists(path))"
    }
  ]
},
{
  "key": "charts:37",
  "cases": [
    {
      "set": {
        "path": "chart-info-two/alt.png"
      },
      "label": "path is chart-info-two/alt.png"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"chart-info-two\", exist_ok=True)\npath = os.path.join(\"chart-info-two\", \"sales.png\")\nmy_ridges = [1, 2, 3]\nmy_slopes = [2, 4, 3]\nplt.figure()\nplt.plot(my_ridges, my_slopes)\nplt.savefig(path)\nplt.close()\nprint(\"name:\", os.path.basename(path))\nprint(\"parts:\", os.path.splitext(path))\nprint(\"exists:\", os.path.exists(path))"
  ],
  "bad": [
    {
      "name": "prints the default name and parts",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"chart-info-two\", exist_ok=True)\npath = os.path.join(\"chart-info-two\", \"sales.png\")\nmy_ridges = [1, 2, 3]\nmy_slopes = [2, 4, 3]\nplt.figure()\nplt.plot(my_ridges, my_slopes)\nplt.savefig(path)\nplt.close()\n_n = os.path.basename(path)\n_p = os.path.splitext(path)\nprint(\"name:\", \"sales.png\")\nprint(\"parts:\", (\"chart-info-two/sales\", \".png\"))\nprint(\"exists:\", os.path.exists(path))"
    }
  ]
},
{
  "key": "charts:39",
  "cases": [
    {
      "set": {
        "path": "report-out-two/alt.png"
      },
      "label": "path is report-out-two/alt.png"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"report-out-two\", exist_ok=True)\npath = os.path.join(\"report-out-two\", \"trend.png\")\nx = [1, 2, 3, 4]\ny = [2, 4, 3, 6]\nplt.figure()\nplt.plot(x, y, \"o-\", color=\"teal\", linewidth=2)\nplt.title(\"Trend\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Value\")\nplt.grid(True)\nplt.savefig(path)\nplt.close()\nprint(\"saved:\", path)\nprint(\"name:\", os.path.basename(path))\nprint(\"parts:\", os.path.splitext(path))\nprint(\"files:\", sorted(os.listdir(\"report-out-two\")))"
  ],
  "bad": [
    {
      "name": "prints the default report",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nos.makedirs(\"report-out-two\", exist_ok=True)\npath = os.path.join(\"report-out-two\", \"trend.png\")\nx = [1, 2, 3, 4]\ny = [2, 4, 3, 6]\nplt.figure()\nplt.plot(x, y, \"o-\", color=\"teal\", linewidth=2)\nplt.title(\"Trend\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Value\")\nplt.grid(True)\nplt.savefig(path)\nplt.close()\n_b = os.path.basename(path)\n_s = os.path.splitext(path)\n_f = sorted(os.listdir(\"report-out-two\"))\nprint(\"saved:\", \"report-out-two/trend.png\")\nprint(\"name:\", \"trend.png\")\nprint(\"parts:\", (\"report-out-two/trend\", \".png\"))\nprint(\"files:\", ['trend.png'])"
    }
  ]
}
];
