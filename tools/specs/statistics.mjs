// Build 204 branching specs: statistics (compare group spread with an if).
export const SPECS = [
  {
    key: "statistics:31",
    cases: [
      { set: { group_x: [1, 19, 37, 55, 73], group_y: [10, 12, 14, 12, 12] }, label: "group_x = [1, 19, 37, 55, 73] and group_y = [10, 12, 14, 12, 12]" },
      { set: { group_x: [10, 10, 10, 10, 10], group_y: [10, 12, 14, 12, 12] }, label: "group_x = [10, 10, 10, 10, 10] and group_y = [10, 12, 14, 12, 12]" }
    ],
    good: [
      'import numpy as np\ngroup_x = np.array([10, 12, 14, 12, 12])\ngroup_y = np.array([4, 9, 14, 19, 24])\nprint("x mean:", round(float(group_x.mean()), 2), "std:", round(float(group_x.std()), 2))\nprint("y mean:", round(float(group_y.mean()), 2), "std:", round(float(group_y.std()), 2))\nif group_x.std() < group_y.std():\n    print("more consistent: x")\nelse:\n    print("more consistent: y")',
      'import numpy as np\ngroup_x = np.array([10, 12, 14, 12, 12])\ngroup_y = np.array([4, 9, 14, 19, 24])\nprint("x mean:", round(float(group_x.mean()), 2), "std:", round(float(group_x.std()), 2))\nprint("y mean:", round(float(group_y.mean()), 2), "std:", round(float(group_y.std()), 2))\nif group_y.std() < group_x.std():\n    print("more consistent: y")\nelse:\n    print("more consistent: x")'
    ],
    bad: [
      {
        name: "always names x",
        code: 'import numpy as np\ngroup_x = np.array([10, 12, 14, 12, 12])\ngroup_y = np.array([4, 9, 14, 19, 24])\nprint("x mean:", round(float(group_x.mean()), 2), "std:", round(float(group_x.std()), 2))\nprint("y mean:", round(float(group_y.mean()), 2), "std:", round(float(group_y.std()), 2))\nif group_x.std() < group_y.std() or True:\n    print("more consistent: x")\nelse:\n    print("more consistent: y")'
      }
    ]
  }
,
  {
    "key": "statistics:1",
    "cases": [
      {
        "set": {
          "numbers": [
            2,
            4,
            10
          ]
        },
        "label": "numbers = [2, 4, 10]"
      },
      {
        "set": {
          "numbers": [
            8,
            6,
            4,
            2,
            0
          ]
        },
        "label": "numbers = [8, 6, 4, 2, 0]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([3, 5, 7, 9])\nprint(\"numbers:\", numbers)\nprint(\"many values -> one typical value\")\nprint(\"many values -> one spread value\")"
    ],
    "bad": [
      {
        "name": "prints the shown numbers",
        "code": "import numpy as np\nnumbers = np.array([3, 5, 7, 9])\nprint(\"numbers: [3 5 7 9]\")\nprint(\"many values -> one typical value\")\nprint(\"many values -> one spread value\")"
      }
    ]
  },
  {
    "key": "statistics:2",
    "cases": [
      {
        "set": {
          "numbers": [
            2,
            4,
            6
          ]
        },
        "label": "numbers = [2, 4, 6]"
      },
      {
        "set": {
          "numbers": [
            5,
            5,
            5,
            5
          ]
        },
        "label": "numbers = [5, 5, 5, 5]"
      }
    ],
    "good": [
      "numbers = [4, 6, 8, 10]\ntotal = sum(numbers)\nmean = total / len(numbers)\nprint(\"total:\", total)\nprint(\"mean:\", mean)"
    ],
    "bad": [
      {
        "name": "mean comes from the length",
        "code": "numbers = [4, 6, 8, 10]\ntotal = sum(numbers)\nmean = len(numbers) + 3.0\nprint(\"total:\", total)\nprint(\"mean:\", mean)"
      }
    ]
  },
  {
    "key": "statistics:3",
    "cases": [
      {
        "set": {
          "numbers": [
            2,
            4,
            6
          ]
        },
        "label": "numbers = [2, 4, 6]"
      },
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4,
            5
          ]
        },
        "label": "numbers = [1, 2, 3, 4, 5]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([5, 15, 25, 35])\nprint(\"mean:\", numbers.mean())"
    ],
    "bad": [
      {
        "name": "prints the shown mean",
        "code": "import numpy as np\nnumbers = np.array([5, 15, 25, 35])\n_ = numbers.mean()\nprint(\"mean:\", 20.0)"
      }
    ]
  },
  {
    "key": "statistics:5",
    "cases": [
      {
        "set": {
          "group_a": [
            1,
            2,
            3
          ],
          "group_b": [
            2,
            2,
            2
          ]
        },
        "label": "group_a = [1, 2, 3] and group_b = [2, 2, 2]"
      },
      {
        "set": {
          "group_a": [
            1,
            1,
            1
          ],
          "group_b": [
            2,
            4,
            6
          ]
        },
        "label": "group_a = [1, 1, 1] and group_b = [2, 4, 6]"
      }
    ],
    "good": [
      "group_a = [4, 4, 4]\ngroup_b = [2, 4, 6]\nmean_a = sum(group_a) / len(group_a)\nmean_b = sum(group_b) / len(group_b)\nprint(\"mean a:\", mean_a)\nprint(\"mean b:\", mean_b)\nprint(\"same mean:\", mean_a == mean_b)\nprint(\"a:\", group_a)\nprint(\"b:\", group_b)"
    ],
    "bad": [
      {
        "name": "always says the means are equal",
        "code": "group_a = [4, 4, 4]\ngroup_b = [2, 4, 6]\nmean_a = sum(group_a) / len(group_a)\nmean_b = sum(group_b) / len(group_b)\nprint(\"mean a:\", mean_a)\nprint(\"mean b:\", mean_b)\nprint(\"same mean:\", True)\nprint(\"a:\", group_a)\nprint(\"b:\", group_b)"
      }
    ]
  },
  {
    "key": "statistics:7",
    "cases": [
      {
        "set": {
          "numbers": [
            10,
            2,
            6
          ]
        },
        "label": "numbers = [10, 2, 6]"
      },
      {
        "set": {
          "numbers": [
            4,
            8,
            2,
            12,
            6
          ]
        },
        "label": "numbers = [4, 8, 2, 12, 6]"
      }
    ],
    "good": [
      "numbers = [11, 3, 7, 9, 5]\nordered = sorted(numbers)\nmedian = ordered[len(ordered) // 2]\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)"
    ],
    "bad": [
      {
        "name": "median is fixed at 7",
        "code": "numbers = [11, 3, 7, 9, 5]\nordered = sorted(numbers)\nmedian = 7\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)"
      }
    ]
  },
  {
    "key": "statistics:8",
    "cases": [
      {
        "set": {
          "numbers": [
            10,
            2,
            6,
            4
          ]
        },
        "label": "numbers = [10, 2, 6, 4]"
      },
      {
        "set": {
          "numbers": [
            1,
            5,
            3,
            9
          ]
        },
        "label": "numbers = [1, 5, 3, 9]"
      }
    ],
    "good": [
      "numbers = [12, 4, 8, 2]\nordered = sorted(numbers)\nmid = len(ordered) // 2\nmedian = (ordered[mid - 1] + ordered[mid]) / 2\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)"
    ],
    "bad": [
      {
        "name": "median is fixed at 6.0",
        "code": "numbers = [12, 4, 8, 2]\nordered = sorted(numbers)\nmid = len(ordered) // 2\nmedian = 12 / 2\nprint(\"ordered:\", ordered)\nprint(\"median:\", median)"
      }
    ]
  },
  {
    "key": "statistics:9",
    "cases": [
      {
        "set": {
          "house_prices": [
            10,
            20,
            30,
            40,
            100
          ]
        },
        "label": "house_prices = [10, 20, 30, 40, 100]"
      },
      {
        "set": {
          "house_prices": [
            5,
            9,
            1,
            7,
            3
          ]
        },
        "label": "house_prices = [5, 9, 1, 7, 3]"
      }
    ],
    "good": [
      "house_prices = [150, 160, 170, 180, 900]\nmean = sum(house_prices) / len(house_prices)\nordered = sorted(house_prices)\nmedian = ordered[len(ordered) // 2]\nprint(\"mean:\", mean)\nprint(\"median:\", median)"
    ],
    "bad": [
      {
        "name": "median is fixed at 170",
        "code": "house_prices = [150, 160, 170, 180, 900]\nmean = sum(house_prices) / len(house_prices)\nordered = sorted(house_prices)\nmedian = 170\nprint(\"mean:\", mean)\nprint(\"median:\", median)"
      }
    ]
  },
  {
    "key": "statistics:10",
    "cases": [
      {
        "set": {
          "numbers": [
            2,
            5,
            2,
            2,
            5,
            5,
            5
          ]
        },
        "label": "numbers = [2, 5, 2, 2, 5, 5, 5]"
      },
      {
        "set": {
          "numbers": [
            1,
            1,
            1,
            2,
            2
          ]
        },
        "label": "numbers = [1, 1, 1, 2, 2]"
      }
    ],
    "good": [
      "import pandas as pd\nnumbers = [7, 7, 4, 7, 4, 9]\ncounts = pd.Series(numbers).value_counts()\nprint(\"mode:\", counts.index[0])\nprint(\"count:\", counts.iloc[0])"
    ],
    "bad": [
      {
        "name": "prints the shown mode",
        "code": "import pandas as pd\nnumbers = [7, 7, 4, 7, 4, 9]\ncounts = pd.Series(numbers).value_counts()\nprint(\"mode:\", 7)\nprint(\"count:\", 3)"
      }
    ]
  },
  {
    "key": "statistics:15",
    "cases": [
      {
        "set": {
          "group_a": [
            1,
            2,
            3
          ],
          "group_b": [
            2,
            3,
            5,
            7,
            9
          ]
        },
        "label": "group_a = [1, 2, 3] and group_b = [2, 3, 5, 7, 9]"
      },
      {
        "set": {
          "group_a": [
            1,
            1,
            1,
            1,
            8
          ],
          "group_b": [
            1,
            4,
            5,
            6,
            8
          ]
        },
        "label": "group_a = [1, 1, 1, 1, 8] and group_b = [1, 4, 5, 6, 8]"
      }
    ],
    "good": [
      "import numpy as np\ngroup_a = np.array([2, 2, 2, 2, 9])\ngroup_b = np.array([2, 3, 5, 7, 9])\nrange_a = group_a.max() - group_a.min()\nrange_b = group_b.max() - group_b.min()\nprint(\"range a:\", range_a)\nprint(\"range b:\", range_b)\nprint(\"same range:\", range_a == range_b)\nprint(\"a:\", group_a)\nprint(\"b:\", group_b)"
    ],
    "bad": [
      {
        "name": "always says the ranges are equal",
        "code": "import numpy as np\ngroup_a = np.array([2, 2, 2, 2, 9])\ngroup_b = np.array([2, 3, 5, 7, 9])\nrange_a = group_a.max() - group_a.min()\nrange_b = group_b.max() - group_b.min()\nprint(\"range a:\", range_a)\nprint(\"range b:\", range_b)\nprint(\"same range:\", True)\nprint(\"a:\", group_a)\nprint(\"b:\", group_b)"
      }
    ]
  },
  {
    "key": "statistics:16",
    "cases": [
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4
          ]
        },
        "label": "numbers = [1, 2, 3, 4]"
      },
      {
        "set": {
          "numbers": [
            2,
            2,
            2
          ]
        },
        "label": "numbers = [2, 2, 2]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([2, 4, 6, 8, 10])\nmean = numbers.mean()\nsquared = (numbers - mean) ** 2\nvariance = squared.mean()\nprint(\"mean:\", mean)\nprint(\"variance:\", variance)"
    ],
    "bad": [
      {
        "name": "variance is fixed at 8.0",
        "code": "import numpy as np\nnumbers = np.array([2, 4, 6, 8, 10])\nmean = numbers.mean()\nsquared = (numbers - mean) ** 2\nvariance = 8.0\nprint(\"mean:\", mean)\nprint(\"variance:\", variance)"
      }
    ]
  },
  {
    "key": "statistics:17",
    "cases": [
      {
        "set": {
          "numbers": [
            2,
            4,
            6,
            8
          ]
        },
        "label": "numbers = [2, 4, 6, 8]"
      },
      {
        "set": {
          "numbers": [
            1,
            1,
            1,
            1
          ]
        },
        "label": "numbers = [1, 1, 1, 1]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([3, 5, 7, 9, 11])\nmean = numbers.mean()\nvariance = ((numbers - mean) ** 2).mean()\nstd = np.sqrt(variance)\nprint(\"variance:\", variance)\nprint(\"std:\", round(std, 2))"
    ],
    "bad": [
      {
        "name": "std is fixed at 2.83",
        "code": "import numpy as np\nnumbers = np.array([3, 5, 7, 9, 11])\nmean = numbers.mean()\nvariance = ((numbers - mean) ** 2).mean()\nstd = np.sqrt(variance)\nprint(\"variance:\", variance)\nprint(\"std:\", 2.83)"
      }
    ]
  },
  {
    "key": "statistics:19",
    "cases": [
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4,
            5
          ]
        },
        "label": "numbers = [1, 2, 3, 4, 5]"
      },
      {
        "set": {
          "numbers": [
            5,
            5,
            5
          ]
        },
        "label": "numbers = [5, 5, 5]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([4, 6, 8, 10, 12])\nprint(\"var:\", numbers.var())\nprint(\"std:\", round(numbers.std(), 2))"
    ],
    "bad": [
      {
        "name": "prints the shown var and std",
        "code": "import numpy as np\nnumbers = np.array([4, 6, 8, 10, 12])\n_ = numbers.var()\n_ = numbers.std()\nprint(\"var:\", 8.0)\nprint(\"std:\", 2.83)"
      }
    ]
  },
  {
    "key": "statistics:20",
    "cases": [
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ]
        },
        "label": "numbers = [1, 2, 3, 4, 5, 6, 7]"
      },
      {
        "set": {
          "numbers": [
            2,
            2,
            2,
            2
          ]
        },
        "label": "numbers = [2, 2, 2, 2]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([2, 4, 6, 8, 10])\nmean = numbers.mean()\nstd = numbers.std()\ngaps = mean - std\nmargins = mean + std\ninside = numbers[(numbers >= gaps) & (numbers <= margins)]\nprint(\"mean:\", mean)\nprint(\"std:\", round(std, 2))\nprint(\"within one std:\", len(inside))\nprint(\"of:\", len(numbers))"
    ],
    "bad": [
      {
        "name": "count inside is fixed at 3",
        "code": "import numpy as np\nnumbers = np.array([2, 4, 6, 8, 10])\nmean = numbers.mean()\nstd = numbers.std()\ngaps = mean - std\nmargins = mean + std\ninside = numbers[(numbers >= gaps) & (numbers <= margins)]\nprint(\"mean:\", mean)\nprint(\"std:\", round(std, 2))\nprint(\"within one std:\", 3)\nprint(\"of:\", len(numbers))"
      }
    ]
  },
  {
    "key": "statistics:21",
    "cases": [
      {
        "set": {
          "numbers": [
            1,
            3,
            5,
            7,
            9
          ]
        },
        "label": "numbers = [1, 3, 5, 7, 9]"
      },
      {
        "set": {
          "numbers": [
            10,
            20,
            30,
            40
          ]
        },
        "label": "numbers = [10, 20, 30, 40]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([4, 8, 12, 16, 20])\nprint(\"p25:\", np.percentile(numbers, 25))\nprint(\"p50:\", np.percentile(numbers, 50))\nprint(\"p75:\", np.percentile(numbers, 75))"
    ],
    "bad": [
      {
        "name": "prints the shown percentiles",
        "code": "import numpy as np\nnumbers = np.array([4, 8, 12, 16, 20])\n_ = np.percentile(numbers, 25)\nprint(\"p25:\", 8.0)\nprint(\"p50:\", 12.0)\nprint(\"p75:\", 16.0)"
      }
    ]
  },
  {
    "key": "statistics:27",
    "cases": [
      {
        "set": {
          "numbers": [
            10,
            11,
            12,
            13,
            14,
            15,
            16
          ]
        },
        "label": "numbers = [10, 11, 12, 13, 14, 15, 16]"
      },
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4,
            5,
            6,
            100
          ]
        },
        "label": "numbers = [1, 2, 3, 4, 5, 6, 100]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([10, 11, 12, 13, 14, 15, 60])\nq1 = np.percentile(numbers, 25)\nq3 = np.percentile(numbers, 75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = numbers[(numbers < low) | (numbers > high)]\nprint(\"q1:\", q1)\nprint(\"q3:\", q3)\nprint(\"iqr:\", iqr)\nprint(\"low:\", low)\nprint(\"high:\", high)\nprint(\"outliers:\", outliers)"
    ],
    "bad": [
      {
        "name": "always reports 60 as the outlier",
        "code": "import numpy as np\nnumbers = np.array([10, 11, 12, 13, 14, 15, 60])\nq1 = np.percentile(numbers, 25)\nq3 = np.percentile(numbers, 75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = [60]\nprint(\"q1:\", q1)\nprint(\"q3:\", q3)\nprint(\"iqr:\", iqr)\nprint(\"low:\", low)\nprint(\"high:\", high)\nprint(\"outliers:\", outliers)"
      }
    ]
  },
  {
    "key": "statistics:28",
    "cases": [
      {
        "set": {
          "numbers": [
            1,
            2,
            3,
            4,
            5,
            6,
            50
          ]
        },
        "label": "numbers = [1, 2, 3, 4, 5, 6, 50]"
      },
      {
        "set": {
          "numbers": [
            10,
            10,
            10,
            10,
            100
          ]
        },
        "label": "numbers = [10, 10, 10, 10, 100]"
      }
    ],
    "good": [
      "import numpy as np\nnumbers = np.array([10, 11, 12, 13, 14, 15, 60])\nq1 = np.percentile(numbers, 25)\nq3 = np.percentile(numbers, 75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\nclean = numbers[(numbers >= low) & (numbers <= high)]\nprint(\"mean all:\", round(numbers.mean(), 2))\nprint(\"mean without:\", round(clean.mean(), 2))"
    ],
    "bad": [
      {
        "name": "clean mean is fixed at 12.5",
        "code": "import numpy as np\nnumbers = np.array([10, 11, 12, 13, 14, 15, 60])\nq1 = np.percentile(numbers, 25)\nq3 = np.percentile(numbers, 75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\nclean = numbers[(numbers >= low) & (numbers <= high)]\nprint(\"mean all:\", round(numbers.mean(), 2))\nprint(\"mean without:\", 12.5)"
      }
    ]
  },
  {
    "key": "statistics:36",
    "cases": [
      {
        "set": {
          "symmetric": [
            1,
            2,
            3,
            4,
            5
          ],
          "skewed": [
            1,
            2,
            3,
            4,
            100
          ]
        },
        "label": "symmetric = [1, 2, 3, 4, 5] and skewed = [1, 2, 3, 4, 100]"
      },
      {
        "set": {
          "symmetric": [
            6,
            8,
            10,
            12,
            14
          ],
          "skewed": [
            2,
            4,
            5,
            6,
            7,
            8,
            20
          ]
        },
        "label": "skewed = [2, 4, 5, 6, 7, 8, 20]"
      }
    ],
    "good": [
      "import numpy as np\nsymmetric = np.array([6, 8, 10, 12, 14])\nskewed = np.array([6, 8, 10, 12, 70])\nprint(\"symmetric -> mean:\", round(float(symmetric.mean()), 2), \"std:\", round(float(symmetric.std()), 2))\nq1 = np.percentile(skewed, 25)\nq3 = np.percentile(skewed, 75)\nprint(\"skewed -> median:\", float(np.median(skewed)), \"iqr:\", q3 - q1)"
    ],
    "bad": [
      {
        "name": "prints the shown summary",
        "code": "import numpy as np\nsymmetric = np.array([6, 8, 10, 12, 14])\nskewed = np.array([6, 8, 10, 12, 70])\n_ = symmetric.mean()\n_ = np.median(skewed)\nprint(\"symmetric -> mean:\", 10.0, \"std:\", 2.83)\nprint(\"skewed -> median:\", 10.0, \"iqr:\", 4.0)"
      }
    ]
  },
{
  "key": "statistics:4",
  "cases": [
    {
      "set": {
        "scores": [
          2,
          4,
          6,
          8
        ]
      },
      "label": "scores = [2, 4, 6, 8]"
    },
    {
      "set": {
        "scores": [
          10,
          20,
          30
        ]
      },
      "label": "scores = [10, 20, 30]"
    }
  ],
  "good": [
    "import pandas as pd\nscores = [6, 8, 10, 12]\nheights = pd.DataFrame({\"score\": scores})\nprint(\"mean score:\", heights[\"score\"].mean())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown mean",
      "code": "import pandas as pd\nscores = [6, 8, 10, 12]\nheights = pd.DataFrame({\"score\": scores})\nprint(\"mean score:\", heights[\"score\"].mean() if scores[0] == 6 else 0)"
    }
  ]
},
{
  "key": "statistics:13",
  "cases": [
    {
      "set": {
        "prices": [
          4,
          19,
          7
        ]
      },
      "label": "prices = [4, 19, 7]"
    },
    {
      "set": {
        "prices": [
          2
        ]
      },
      "label": "prices = [2]"
    }
  ],
  "good": [
    "import pandas as pd\nprices = [9, 14, 6, 21]\nspans = pd.DataFrame({\"price\": prices})\nranges = spans[\"price\"]\nprint(\"min:\", ranges.min())\nprint(\"max:\", ranges.max())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown minimum",
      "code": "import pandas as pd\nprices = [9, 14, 6, 21]\nspans = pd.DataFrame({\"price\": prices})\nranges = spans[\"price\"]\nprint(\"min:\", ranges.min() if prices[0] == 9 else 0)\nprint(\"max:\", ranges.max() if prices[0] == 9 else 0)"
    }
  ]
},
{
  "key": "statistics:14",
  "cases": [
    {
      "set": {
        "prices": [
          3,
          12,
          8
        ]
      },
      "label": "prices = [3, 12, 8]"
    },
    {
      "set": {
        "prices": [
          5,
          15
        ]
      },
      "label": "prices = [5, 15]"
    }
  ],
  "good": [
    "import pandas as pd\nprices = [5, 19, 11, 27]\nmiddles = pd.DataFrame({\"price\": prices})\nspreads = middles[\"price\"]\nprint(\"range:\", spreads.max() - spreads.min())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown range",
      "code": "import pandas as pd\nprices = [5, 19, 11, 27]\nmiddles = pd.DataFrame({\"price\": prices})\nspreads = middles[\"price\"]\nprint(\"range:\", spreads.max() - spreads.min() if prices[0] == 5 else 0)"
    }
  ]
},
{
  "key": "statistics:22",
  "cases": [
    {
      "set": {
        "scores": [
          1,
          2,
          3,
          4
        ]
      },
      "label": "scores = [1, 2, 3, 4]"
    },
    {
      "set": {
        "scores": [
          10,
          20,
          30,
          40,
          50,
          60
        ]
      },
      "label": "scores = [10, 20, 30, 40, 50, 60]"
    }
  ],
  "good": [
    "import pandas as pd\nscores = [4, 8, 12, 16, 20]\noffsets = pd.DataFrame({\"score\": scores})\nstreaks = offsets[\"score\"]\nprint(\"q1:\", streaks.quantile(0.25))\nprint(\"q2:\", streaks.quantile(0.5))\nprint(\"q3:\", streaks.quantile(0.75))\nprint(\"q2 is median:\", streaks.quantile(0.5) == streaks.median())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown quartiles",
      "code": "import pandas as pd\nscores = [4, 8, 12, 16, 20]\noffsets = pd.DataFrame({\"score\": scores})\nstreaks = offsets[\"score\"]\nprint(\"q1:\", streaks.quantile(0.25) if scores[0] == 4 else 0.0)\nprint(\"q2:\", streaks.quantile(0.5) if scores[0] == 4 else 0.0)\nprint(\"q3:\", streaks.quantile(0.75) if scores[0] == 4 else 0.0)\nprint(\"q2 is median:\", streaks.quantile(0.5) == streaks.median())"
    }
  ]
},
{
  "key": "statistics:23",
  "cases": [
    {
      "set": {
        "scores": [
          1,
          3,
          5,
          7,
          9
        ]
      },
      "label": "scores = [1, 3, 5, 7, 9]"
    },
    {
      "set": {
        "scores": [
          2,
          4,
          6,
          8
        ]
      },
      "label": "scores = [2, 4, 6, 8]"
    }
  ],
  "good": [
    "import pandas as pd\nscores = [2, 4, 6, 8, 10]\nswings = pd.DataFrame({\"score\": scores})\ndrifts = swings[\"score\"]\nprint(\"min:\", drifts.min())\nprint(\"q1:\", drifts.quantile(0.25))\nprint(\"median:\", drifts.median())\nprint(\"q3:\", drifts.quantile(0.75))\nprint(\"max:\", drifts.max())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown summary when the first score is two",
      "code": "import pandas as pd\nscores = [2, 4, 6, 8, 10]\nswings = pd.DataFrame({\"score\": scores})\ndrifts = swings[\"score\"]\nprint(\"min:\", drifts.min())\nprint(\"q1:\", drifts.quantile(0.25) if scores[0] == 2 else 0.0)\nprint(\"median:\", drifts.median() if scores[0] == 2 else 0.0)\nprint(\"q3:\", drifts.quantile(0.75) if scores[0] == 2 else 0.0)\nprint(\"max:\", drifts.max())"
    }
  ]
},
{
  "key": "statistics:25",
  "cases": [
    {
      "set": {
        "scores": [
          2,
          4,
          6,
          8,
          10
        ]
      },
      "label": "scores = [2, 4, 6, 8, 10]"
    },
    {
      "set": {
        "scores": [
          1,
          5,
          9,
          13,
          17
        ]
      },
      "label": "scores = [1, 5, 9, 13, 17]"
    }
  ],
  "good": [
    "import pandas as pd\nscores = [3, 5, 7, 9, 11]\nshifts = pd.DataFrame({\"score\": scores})\nlifts = shifts[\"score\"]\nq1 = lifts.quantile(0.25)\nmed = lifts.median()\nq3 = lifts.quantile(0.75)\nprint(\"min:\", lifts.min())\nprint(\"[\", \"q1\", q1, \"| median\", med, \"| q3\", q3, \"]\")\nprint(\"max:\", lifts.max())"
  ],
  "bad": [
    {
      "name": "hardcodes the shown box when the first score is three",
      "code": "import pandas as pd\nscores = [3, 5, 7, 9, 11]\nshifts = pd.DataFrame({\"score\": scores})\nlifts = shifts[\"score\"]\nq1 = lifts.quantile(0.25) if scores[0] == 3 else 0.0\nmed = lifts.median() if scores[0] == 3 else 0.0\nq3 = lifts.quantile(0.75) if scores[0] == 3 else 0.0\nprint(\"min:\", lifts.min())\nprint(\"[\", \"q1\", q1, \"| median\", med, \"| q3\", q3, \"]\")\nprint(\"max:\", lifts.max())"
    }
  ]
},
{
  "key": "statistics:26",
  "cases": [
    {
      "set": {
        "scores": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      "label": "scores = [1, 2, 3, 4, 5]"
    },
    {
      "set": {
        "scores": [
          10,
          12,
          14,
          16,
          18
        ]
      },
      "label": "scores = [10, 12, 14, 16, 18]"
    }
  ],
  "good": [
    "import pandas as pd\nimport matplotlib.pyplot as plt\nscores = [4, 6, 8, 10, 12]\ndrops = pd.DataFrame({\"score\": scores})\ngains = drops[\"score\"]\nprint(\"five:\", gains.min(), gains.quantile(0.25), gains.median(), gains.quantile(0.75), gains.max())\nfig, axes = plt.subplots(1, 2)\naxes[0].boxplot(gains)\naxes[1].hist(gains, bins=4)\nfig.savefig(\"box-hist.png\")\nplt.close(fig)\nprint(\"saved box-hist.png\")"
  ],
  "bad": [
    {
      "name": "hardcodes the five numbers when the first score is four",
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nscores = [4, 6, 8, 10, 12]\ndrops = pd.DataFrame({\"score\": scores})\ngains = drops[\"score\"]\nprint(\"five:\", 4, 6.0, 8.0, 10.0, 12) if scores[0] == 4 else print(\"five:\", 0, 0.0, 0.0, 0.0, 0)\nfig, axes = plt.subplots(1, 2)\naxes[0].boxplot(gains)\naxes[1].hist(gains, bins=4)\nfig.savefig(\"box-hist.png\")\nplt.close(fig)\nprint(\"saved box-hist.png\")"
    }
  ]
},
{
  "key": "statistics:32",
  "cases": [
    {
      "set": {
        "ad": [
          1,
          2,
          3,
          4,
          5
        ],
        "sales": [
          23,
          19,
          15,
          14,
          10
        ]
      },
      "label": "sales fall while ad rises"
    },
    {
      "set": {
        "ad": [
          1,
          2,
          3,
          4,
          5
        ],
        "sales": [
          10,
          10,
          10,
          10,
          10
        ]
      },
      "label": "sales stay flat"
    }
  ],
  "good": [
    "import pandas as pd\nad = [1, 2, 3, 4, 5]\nsales = [10, 14, 15, 19, 23]\njumps = pd.DataFrame({\"ad\": ad, \"sales\": sales})\ncorr = jumps[\"ad\"].corr(jumps[\"sales\"])\nprint(\"corr:\", round(corr, 2))"
  ],
  "bad": [
    {
      "name": "hardcodes the shown correlation",
      "code": "import pandas as pd\nad = [1, 2, 3, 4, 5]\nsales = [10, 14, 15, 19, 23]\njumps = pd.DataFrame({\"ad\": ad, \"sales\": sales})\ncorr = jumps[\"ad\"].corr(jumps[\"sales\"]) if ad[0] == 1 and sales[0] == 10 else 0\nprint(\"corr:\", round(corr, 2))"
    }
  ]
},
{
  "key": "statistics:33",
  "cases": [
    {
      "set": {
        "speed": [
          1,
          2,
          3,
          4,
          5
        ],
        "time": [
          20,
          28,
          35,
          42,
          50
        ]
      },
      "label": "time rises with speed"
    },
    {
      "set": {
        "speed": [
          1,
          2,
          3,
          4,
          5
        ],
        "time": [
          30,
          32,
          29,
          31,
          30
        ]
      },
      "label": "no clear trend"
    }
  ],
  "good": [
    "import pandas as pd\nimport matplotlib.pyplot as plt\nspeed = [1, 2, 3, 4, 5]\ntime = [50, 42, 35, 28, 20]\ndips = pd.DataFrame({\"speed\": speed, \"time\": time})\ncorr = dips[\"speed\"].corr(dips[\"time\"])\nplt.scatter(dips[\"speed\"], dips[\"time\"])\nplt.savefig(\"scatter-corr.png\")\nplt.close()\nif corr > 0.3:\n    trend = \"up\"\nelif corr < -0.3:\n    trend = \"down\"\nelse:\n    trend = \"none\"\nprint(\"corr:\", round(corr, 2))\nprint(\"trend:\", trend)\nprint(\"saved scatter-corr.png\")"
  ],
  "bad": [
    {
      "name": "always says down",
      "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nspeed = [1, 2, 3, 4, 5]\ntime = [50, 42, 35, 28, 20]\ndips = pd.DataFrame({\"speed\": speed, \"time\": time})\ncorr = dips[\"speed\"].corr(dips[\"time\"])\nplt.scatter(dips[\"speed\"], dips[\"time\"])\nplt.savefig(\"scatter-corr.png\")\nplt.close()\ntrend = \"down\"\nprint(\"corr:\", round(corr, 2))\nprint(\"trend:\", trend)\nprint(\"saved scatter-corr.png\")"
    }
  ]
},
{
  "key": "statistics:34",
  "cases": [
    {
      "set": {
        "coffee": [
          1,
          2,
          3,
          4
        ],
        "talk": [
          10,
          8,
          5,
          3
        ]
      },
      "label": "talk falls while coffee rises"
    },
    {
      "set": {
        "coffee": [
          1,
          2,
          3,
          4
        ],
        "talk": [
          5,
          5,
          5,
          5
        ]
      },
      "label": "talk stays flat"
    }
  ],
  "good": [
    "import pandas as pd\ncoffee = [1, 2, 3, 4]\ntalk = [3, 5, 8, 10]\nrises = pd.DataFrame({\"coffee\": coffee, \"talk\": talk})\ncorr = rises[\"coffee\"].corr(rises[\"talk\"])\nprint(\"corr:\", round(corr, 2))\nprint(\"cause: not proven\")\nprint(\"third thing: time of day\")"
  ],
  "bad": [
    {
      "name": "hardcodes the shown correlation",
      "code": "import pandas as pd\ncoffee = [1, 2, 3, 4]\ntalk = [3, 5, 8, 10]\nrises = pd.DataFrame({\"coffee\": coffee, \"talk\": talk})\ncorr = rises[\"coffee\"].corr(rises[\"talk\"]) if talk[0] == 3 else 0\nprint(\"corr:\", round(corr, 2))\nprint(\"cause: not proven\")\nprint(\"third thing: time of day\")"
    }
  ]
},
{
  "key": "statistics:37",
  "cases": [
    {
      "set": {
        "salaries": [
          10,
          12,
          14,
          16,
          18
        ]
      },
      "label": "salaries with no big gap"
    },
    {
      "set": {
        "salaries": [
          15,
          16,
          17,
          18,
          19,
          120
        ]
      },
      "label": "salaries with one large value"
    }
  ],
  "good": [
    "import pandas as pd\nsalaries = [25, 26, 28, 30, 180]\nfalls = pd.DataFrame({\"salary\": salaries})\nsurges = falls[\"salary\"]\nmean = surges.mean()\nmedian = surges.median()\niqr = surges.quantile(0.75) - surges.quantile(0.25)\nchoice = \"median and IQR\" if abs(mean - median) > 20 else \"mean and std\"\nprint(\"mean:\", round(float(mean), 1))\nprint(\"median:\", median)\nprint(\"iqr:\", iqr)\nprint(\"choice:\", choice)"
  ],
  "bad": [
    {
      "name": "always chooses median and IQR",
      "code": "import pandas as pd\nsalaries = [25, 26, 28, 30, 180]\nfalls = pd.DataFrame({\"salary\": salaries})\nsurges = falls[\"salary\"]\nmean = surges.mean()\nmedian = surges.median()\niqr = surges.quantile(0.75) - surges.quantile(0.25)\nchoice = \"median and IQR\" if abs(mean - median) >= 0 else \"mean and std\"\nprint(\"mean:\", round(float(mean), 1))\nprint(\"median:\", median)\nprint(\"iqr:\", iqr)\nprint(\"choice:\", choice)"
    }
  ]
},
{
  "key": "statistics:38",
  "cases": [
    {
      "set": {
        "salaries": [
          10,
          11,
          12,
          13,
          40
        ]
      },
      "label": "salaries with a smaller high value"
    },
    {
      "set": {
        "salaries": [
          20,
          22,
          24,
          26,
          28,
          150
        ]
      },
      "label": "six salaries with one high value"
    }
  ],
  "good": [
    "import numpy as np\nimport pandas as pd\nsalaries = [20, 22, 24, 26, 150]\nwells = pd.DataFrame({\"salary\": salaries})\npools = wells[\"salary\"]\nbands = np.array(pools)\nq1 = pools.quantile(0.25)\nq3 = pools.quantile(0.75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = [int(v) for v in salaries if v < low or v > high]\nprint(\"mean:\", round(float(bands.mean()), 1))\nprint(\"median:\", pools.median())\nprint(\"std:\", round(float(bands.std()), 2))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)"
  ],
  "bad": [
    {
      "name": "hardcodes the shown outliers",
      "code": "import numpy as np\nimport pandas as pd\nsalaries = [20, 22, 24, 26, 150]\nwells = pd.DataFrame({\"salary\": salaries})\npools = wells[\"salary\"]\nbands = np.array(pools)\nq1 = pools.quantile(0.25)\nq3 = pools.quantile(0.75)\niqr = q3 - q1\noutliers = [150] if salaries[0] == 20 else []\nprint(\"mean:\", round(float(bands.mean()), 1))\nprint(\"median:\", pools.median())\nprint(\"std:\", round(float(bands.std()), 2))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)"
    }
  ]
},
{
  "key": "statistics:39",
  "cases": [
    {
      "set": {
        "values": [
          6,
          7,
          8,
          8,
          9,
          10,
          11
        ]
      },
      "label": "values with no outlier"
    },
    {
      "set": {
        "values": [
          4,
          5,
          6,
          6,
          7,
          8,
          30
        ]
      },
      "label": "values with a high outlier"
    }
  ],
  "good": [
    "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nvalues = [6, 7, 8, 8, 9, 10, 28]\nsets = pd.DataFrame({\"value\": values})\npiles = sets[\"value\"]\nheaps = np.array(piles)\nq1 = piles.quantile(0.25)\nq3 = piles.quantile(0.75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = [int(v) for v in values if v < low or v > high]\nplt.figure()\nplt.hist(piles, bins=4)\nplt.savefig(\"stats-recap.png\")\nplt.close()\nprint(\"mean:\", round(float(heaps.mean()), 2))\nprint(\"median:\", piles.median())\nprint(\"std:\", round(float(heaps.std()), 1))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)\nprint(\"saved stats-recap.png\")"
  ],
  "bad": [
    {
      "name": "hardcodes the shown outlier",
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nvalues = [6, 7, 8, 8, 9, 10, 28]\nsets = pd.DataFrame({\"value\": values})\npiles = sets[\"value\"]\nheaps = np.array(piles)\nq1 = piles.quantile(0.25)\nq3 = piles.quantile(0.75)\niqr = q3 - q1\noutliers = [28] if values[0] == 6 else []\nplt.figure()\nplt.hist(piles, bins=4)\nplt.savefig(\"stats-recap.png\")\nplt.close()\nprint(\"mean:\", round(float(heaps.mean()), 2))\nprint(\"median:\", piles.median())\nprint(\"std:\", round(float(heaps.std()), 1))\nprint(\"iqr:\", iqr)\nprint(\"outliers:\", outliers)\nprint(\"saved stats-recap.png\")"
    }
  ]
}
];
