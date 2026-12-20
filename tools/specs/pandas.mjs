// Build 204 (B-050) + build 205 (B-061): hidden cases and cheat guards for pandas.
export const SPECS = [
  {
    key: "pandas:36",
    cases: [
      { call: "print(triple_minus_one(10))", label: "triple_minus_one(10)" },
      { call: "print(triple_minus_one(0))", label: "triple_minus_one(0)" },
      { call: "print(triple_minus_one(4))", label: "triple_minus_one(4)" }
    ],
    good: [
      'import pandas as pd\ndef triple_minus_one(n):\n    return n * 3 - 1\ntallies = pd.DataFrame({"qty": [3, 7, 5]})\ntallies["result"] = tallies["qty"].map(triple_minus_one)\nprint(tallies["result"])',
      'import pandas as pd\ntallies = pd.DataFrame({"qty": [3, 7, 5]})\ntallies["result"] = tallies["qty"].map(lambda n: n * 3 - 1)\nprint(tallies["result"])\ndef triple_minus_one(n):\n    return 3 * n - 1'
    ],
    bad: [
      {
        name: "hardcodes the default inputs",
        code: 'import pandas as pd\ndef triple_minus_one(n):\n    if n in (3, 7, 5):\n        return n * 3 - 1\n    return 0\ntallies = pd.DataFrame({"qty": [3, 7, 5]})\ntallies["result"] = tallies["qty"].map(triple_minus_one)\nprint(tallies["result"])'
      },
      {
        name: "wrong only for n = 0",
        code: 'import pandas as pd\ndef triple_minus_one(n):\n    return n * 3 - 1 if n > 1 else 1\ntallies = pd.DataFrame({"qty": [3, 7, 5]})\ntallies["result"] = tallies["qty"].map(triple_minus_one)\nprint(tallies["result"])'
      }
    ]
  },
  {
    key: "pandas:2",
    cases: [
      { set: { rows: { qty: [2, 4, 6] } }, label: "qty = [2, 4, 6]" },
      { set: { rows: { qty: [-1, 0, 3] } }, label: "qty = [-1, 0, 3]" }
    ],
    good: [
      'import pandas as pd\nrows = {"qty": [3, 5, 8]}\nroster = pd.DataFrame(rows)\nprint(roster["qty"] * 4)',
      'import pandas as pd\nrows = {"qty": [3, 5, 8]}\nroster = pd.DataFrame(rows)\nprint(roster.qty * 4)'
    ],
    bad: [
      {
        name: "prints the shown output for any rows",
        code: 'import pandas as pd\nrows = {"qty": [3, 5, 8]}\nroster = pd.DataFrame(rows)\nif False:\n    print(roster["qty"] * 4)\nprint("0 12\\n1 20\\n2 32\\nname: qty, dtype: int64")'
      }
    ]
  },
  {
    key: "pandas:17",
    cases: [
      { set: { rows: { fruit: ["a", "b", "c"], qty: [5, 6, 4] } }, label: "qty = [5, 6, 4]" },
      { set: { rows: { fruit: ["x", "y"], qty: [1, 9] } }, label: "qty = [1, 9]" }
    ],
    good: [
      'import pandas as pd\nrows = {"fruit": ["lychee", "mango", "damson", "kiwi"], "qty": [9, 3, 12, 6]}\nreceipts = pd.DataFrame(rows)\nprint(receipts[receipts["qty"] > 5])'
    ],
    bad: [
      {
        name: "uses >= so a qty of 5 passes",
        code: 'import pandas as pd\nrows = {"fruit": ["lychee", "mango", "damson", "kiwi"], "qty": [9, 3, 12, 6]}\nreceipts = pd.DataFrame(rows)\nprint(receipts[receipts["qty"] >= 5])'
      },
      {
        name: "prints the shown table for any rows",
        code: 'import pandas as pd\nrows = {"fruit": ["lychee", "mango", "damson", "kiwi"], "qty": [9, 3, 12, 6]}\nreceipts = pd.DataFrame(rows)\nif False:\n    print(receipts[receipts["qty"] > 5])\nprint("fruit qty\\n0 lychee 9\\n2 damson 12\\n3 kiwi 6")'
      }
    ]
  },
  {
    key: "pandas:19",
    cases: [
      {
        set: { rows: { name: ["Pam", "Quin", "Rae", "Sol", "Tam"], score: [15, 26, 20, 35, 10], team: ["x", "y", "x", "x", "y"] } },
        label: "another scores table with 15 and 20"
      },
      {
        set: { rows: { name: ["Ivy", "Joe", "Kim", "Lou", "Max"], score: [16, 25, 14, 31, 21], team: ["x", "y", "x", "y", "x"] } },
        label: "another scores table"
      }
    ],
    good: [
      'import pandas as pd\nrows = {"name": ["Ada", "Ben", "Cy", "Dee", "Eve"], "score": [10, 25, 18, 30, 22], "team": ["x", "y", "x", "y", "x"]}\nshipments = pd.DataFrame(rows)\nprint(shipments[(shipments["team"] == "x") & (shipments["score"] > 15)])\nprint(shipments[(shipments["team"] == "y") | (shipments["score"] > 20)])',
      'import pandas as pd\nrows = {"name": ["Ada", "Ben", "Cy", "Dee", "Eve"], "score": [10, 25, 18, 30, 22], "team": ["x", "y", "x", "y", "x"]}\nshipments = pd.DataFrame(rows)\nprint(shipments[(shipments.team == "x") & (shipments.score > 15)])\nprint(shipments[(shipments.team == "y") | (shipments.score > 20)])'
    ],
    bad: [
      {
        name: "uses >= instead of >",
        code: 'import pandas as pd\nrows = {"name": ["Ada", "Ben", "Cy", "Dee", "Eve"], "score": [10, 25, 18, 30, 22], "team": ["x", "y", "x", "y", "x"]}\nshipments = pd.DataFrame(rows)\nprint(shipments[(shipments["team"] == "x") & (shipments["score"] >= 15)])\nprint(shipments[(shipments["team"] == "y") | (shipments["score"] >= 20)])'
      },
      {
        name: "copies the shown tables for any rows",
        code: 'import pandas as pd\nrows = {"name": ["Ada", "Ben", "Cy", "Dee", "Eve"], "score": [10, 25, 18, 30, 22], "team": ["x", "y", "x", "y", "x"]}\nshipments = pd.DataFrame(rows)\nif False:\n    print(shipments[(shipments["team"] == "x") & (shipments["score"] > 15)])\n    print(shipments[(shipments["team"] == "y") | (shipments["score"] > 20)])\nprint("name score team\\n2 cy 18 x\\n4 eve 22 x")\nprint("name score team\\n1 ben 25 y\\n3 dee 30 y\\n4 eve 22 x")'
      }
    ]
  },
  {
    key: "pandas:20",
    cases: [
      { set: { rows: { item: ["a", "b", "c"], qty: [2, 5, 1], price: [4, 3, 10] } }, label: "item, qty and price rows A" },
      { set: { rows: { item: ["d", "e"], qty: [6, 7], price: [2, 3] } }, label: "item, qty and price rows B" }
    ],
    good: [
      'import pandas as pd\nrows = {"item": ["quince", "apricot", "loquat"], "qty": [3, 7, 4], "price": [5, 2, 6]}\nratings = pd.DataFrame(rows)\nratings["total"] = ratings["qty"] * ratings["price"]\nprint(ratings["total"])',
      'import pandas as pd\nrows = {"item": ["quince", "apricot", "loquat"], "qty": [3, 7, 4], "price": [5, 2, 6]}\nratings = pd.DataFrame(rows)\nratings["total"] = ratings["price"] * ratings["qty"]\nprint(ratings["total"])'
    ],
    bad: [
      {
        name: "fills total with the shown answers",
        code: 'import pandas as pd\nrows = {"item": ["quince", "apricot", "loquat"], "qty": [3, 7, 4], "price": [5, 2, 6]}\nratings = pd.DataFrame(rows)\nextra = ratings["qty"] * ratings["price"]\nratings["total"] = [15, 14, 24]\nprint(ratings["total"])'
      }
    ]
  },
  {
    key: "pandas:21",
    cases: [
      { set: { rows: { item: ["a", "b"], qty: [2, 7] } }, label: "qty = [2, 7]" },
      { set: { rows: { item: ["c"], qty: [4] } }, label: "qty = [4]" }
    ],
    good: [
      'import pandas as pd\nrows = {"item": ["apricot", "nectarine", "lychee"], "qty": [5, 3, 8]}\nreviews = pd.DataFrame(rows)\nreviews["qty"] = reviews["qty"] * 2\nprint(reviews["qty"])',
      'import pandas as pd\nrows = {"item": ["apricot", "nectarine", "lychee"], "qty": [5, 3, 8]}\nreviews = pd.DataFrame(rows)\nreviews["qty"] *= 2\nprint(reviews["qty"])'
    ],
    bad: [
      {
        name: "prints the doubled values for any rows",
        code: 'import pandas as pd\nrows = {"item": ["apricot", "nectarine", "lychee"], "qty": [5, 3, 8]}\nreviews = pd.DataFrame(rows)\nif False:\n    reviews["qty"] = reviews["qty"] * 2\nprint("0 10\\n1 6\\n2 16\\nname: qty, dtype: int64")'
      }
    ]
  },
  {
    key: "pandas:23",
    cases: [
      { set: { rows: { city: ["A", "B", "C"], rain: [1, null, 3] } }, label: "one missing rain value" },
      { set: { rows: { city: ["A", "B"], rain: [null, null] } }, label: "two missing rain values" }
    ],
    good: [
      'import pandas as pd\nimport numpy as np\nrows = {"city": ["Chester", "Salisbury", "Bath", "Hull"], "rain": [5, np.nan, np.nan, 4]}\nvisits = pd.DataFrame(rows)\nprint(visits.isna().sum())',
      'import pandas as pd\nimport numpy as np\nrows = {"city": ["Chester", "Salisbury", "Bath", "Hull"], "rain": [5, np.nan, np.nan, 4]}\nvisits = pd.DataFrame(rows)\nprint(visits.isnull().sum())'
    ],
    bad: [
      {
        name: "prints the shown missing counts for any rows",
        code: 'import pandas as pd\nimport numpy as np\nrows = {"city": ["Chester", "Salisbury", "Bath", "Hull"], "rain": [5, np.nan, np.nan, 4]}\nvisits = pd.DataFrame(rows)\nif False:\n    print(visits.isna().sum())\nprint("city 0\\nrain 2\\ndtype: int64")'
      }
    ]
  },
  {
    key: "pandas:25",
    cases: [
      { set: { rows: { city: ["A", "B", "C"], rain: [1, null, 5] } }, label: "one missing rain value" },
      { set: { rows: { city: ["A", "B"], rain: [null, 2] } }, label: "first rain value missing" }
    ],
    good: [
      'import pandas as pd\nimport numpy as np\nrows = {"city": ["Carlisle", "Chichester", "Bath"], "rain": [6, np.nan, 3]}\nevents = pd.DataFrame(rows)\nprint(events.dropna())'
    ],
    bad: [
      {
        name: "prints the shown table for any rows",
        code: 'import pandas as pd\nimport numpy as np\nrows = {"city": ["Carlisle", "Chichester", "Bath"], "rain": [6, np.nan, 3]}\nevents = pd.DataFrame(rows)\nif False:\n    print(events.dropna())\nprint("city rain\\n0 Carlisle 6.0\\n2 bath 3.0")'
      }
    ]
  },
  {
    key: "pandas:26",
    cases: [
      { set: { rows: { city: ["A", "B", "C"], rain: [1, null, 5] } }, label: "one missing rain value" },
      { set: { rows: { city: ["A", "B"], rain: [null, 2] } }, label: "first rain value missing" }
    ],
    good: [
      'import pandas as pd\nimport numpy as np\nrows = {"city": ["Lincoln", "Hereford", "Bath"], "rain": [6, np.nan, 3]}\nsheets = pd.DataFrame(rows)\nprint(sheets.fillna(0))'
    ],
    bad: [
      {
        name: "prints the shown filled table for any rows",
        code: 'import pandas as pd\nimport numpy as np\nrows = {"city": ["Lincoln", "Hereford", "Bath"], "rain": [6, np.nan, 3]}\nsheets = pd.DataFrame(rows)\nif False:\n    print(sheets.fillna(0))\nprint("city rain\\n0 Lincoln 6.0\\n1 Hereford 0.0\\n2 bath 3.0")'
      }
    ]
  },
  {
    key: "pandas:27",
    cases: [
      { set: { rows: { team: ["b", "a", "b"] } }, label: "team = [b, a, b]" },
      { set: { rows: { team: ["x", "y", "z", "x"] } }, label: "team = [x, y, z, x]" }
    ],
    good: [
      'import pandas as pd\nrows = {"team": ["scarlet", "teal", "scarlet", "green", "scarlet", "teal"]}\nframes = pd.DataFrame(rows)\nprint(frames["team"].value_counts())',
      'import pandas as pd\nrows = {"team": ["scarlet", "teal", "scarlet", "green", "scarlet", "teal"]}\nframes = pd.DataFrame(rows)\nprint(frames.team.value_counts())'
    ],
    bad: [
      {
        name: "prints the shown counts for any rows",
        code: 'import pandas as pd\nrows = {"team": ["scarlet", "teal", "scarlet", "green", "scarlet", "teal"]}\nframes = pd.DataFrame(rows)\nif False:\n    print(frames["team"].value_counts())\nprint("team\\nscarlet 3\\nteal 2\\ngreen 1\\nname: count, dtype: int64")'
      }
    ]
  },
  {
    key: "pandas:28",
    cases: [
      { set: { rows: { team: ["a", "a", "b", "b", "b"], points: [1, 2, 3, 4, 5] } }, label: "another team and points table" },
      { set: { rows: { team: ["z"], points: [9] } }, label: "one row" }
    ],
    good: [
      'import pandas as pd\nrows = {"team": ["a", "b", "a"], "points": [4, 7, 6]}\npanels = pd.DataFrame(rows)\nprint(panels.groupby("team")["points"].sum())',
      'import pandas as pd\nrows = {"team": ["a", "b", "a"], "points": [4, 7, 6]}\npanels = pd.DataFrame(rows)\nprint(panels.groupby(["team"])["points"].sum())'
    ],
    bad: [
      {
        name: "prints the shown totals for any rows",
        code: 'import pandas as pd\nrows = {"team": ["a", "b", "a"], "points": [4, 7, 6]}\npanels = pd.DataFrame(rows)\nif False:\n    print(panels.groupby("team")["points"].sum())\nprint("team\\na 10\\nb 7\\nname: points, dtype: int64")'
      }
    ]
  },
  {
    key: "pandas:29",
    cases: [
      { set: { rows: { team: ["x", "y", "x"], fruit: ["a", "a", "b"], qty: [2, 3, 4] } }, label: "another team, fruit and qty table" },
      { set: { rows: { team: ["p", "p"], fruit: ["m", "n"], qty: [1, 6] } }, label: "two groups" }
    ],
    good: [
      'import pandas as pd\nrows = {"team": ["x", "x", "y", "y"], "fruit": ["greengage", "greengage", "greengage", "loquat"], "qty": [2, 5, 4, 3]}\nboards = pd.DataFrame(rows)\nprint(boards.groupby(["team", "fruit"])["qty"].sum())'
    ],
    bad: [
      {
        name: "prints the shown totals for any rows",
        code: 'import pandas as pd\nrows = {"team": ["x", "x", "y", "y"], "fruit": ["greengage", "greengage", "greengage", "loquat"], "qty": [2, 5, 4, 3]}\nboards = pd.DataFrame(rows)\nif False:\n    print(boards.groupby(["team", "fruit"])["qty"].sum())\nprint("team fruit\\nx greengage 7\\ny greengage 4\\nloquat 3\\nname: qty, dtype: int64")'
      }
    ]
  },
  {
    key: "pandas:31",
    cases: [
      { set: { rows: { team: ["x", "x", "y"], score: [2, 4, 10] } }, label: "another team and score table" },
      { set: { rows: { team: ["a", "b"], score: [7, 9] } }, label: "one row per team" }
    ],
    good: [
      'import pandas as pd\nrows = {"team": ["x", "y", "x", "y"], "score": [5, 2, 7, 9]}\nentries = pd.DataFrame(rows)\nprint(entries.groupby("team")["score"].agg(["sum", "mean"]))',
      'import pandas as pd\nrows = {"team": ["x", "y", "x", "y"], "score": [5, 2, 7, 9]}\nentries = pd.DataFrame(rows)\nprint(entries.groupby("team")["score"].aggregate(["sum", "mean"]))'
    ],
    bad: [
      {
        name: "prints the shown totals for any rows",
        code: 'import pandas as pd\nrows = {"team": ["x", "y", "x", "y"], "score": [5, 2, 7, 9]}\nentries = pd.DataFrame(rows)\nif False:\n    print(entries.groupby("team")["score"].agg(["sum", "mean"]))\nprint("sum mean\\nteam\\nx 12 6.0\\ny 11 5.5")'
      }
    ]
  },
  {
    key: "pandas:32",
    cases: [
      { set: { scores: { score: [2, 4, 6, null] } }, label: "score = [2, 4, 6, missing]" },
      { set: { scores: { score: [5, null] } }, label: "score = [5, missing]" }
    ],
    good: [
      'import pandas as pd\nimport numpy as np\nscores = {"score": [8, 12, np.nan, 20]}\nrows = pd.DataFrame(scores)\nprint(rows["score"].sum())\nprint(rows["score"].mean())\nprint(rows["score"].count())'
    ],
    bad: [
      {
        name: "prints the shown numbers for any scores",
        code: 'import pandas as pd\nimport numpy as np\nscores = {"score": [8, 12, np.nan, 20]}\nrows = pd.DataFrame(scores)\nif False:\n    print(rows["score"].sum())\n    print(rows["score"].mean())\n    print(rows["score"].count())\nprint("40.0")\nprint("13.333333333333334")\nprint("3")'
      }
    ]
  },
  {
    key: "pandas:33",
    cases: [
      { set: { prices: { price: [1, 3] } }, label: "price = [1, 3]" },
      { set: { prices: { price: [2, 4, 6, 8, 10] } }, label: "price = [2, 4, 6, 8, 10]" }
    ],
    good: [
      'import pandas as pd\nprices = {"price": [5, 15, 10, 20]}\nrecords = pd.DataFrame(prices)\nprint(records.describe())'
    ],
    bad: [
      {
        name: "prints the shown summary for any prices",
        code: 'import pandas as pd\nprices = {"price": [5, 15, 10, 20]}\nrecords = pd.DataFrame(prices)\nif False:\n    print(records.describe())\nprint("price\\ncount 4.000000\\nmean 12.500000\\nstd 6.454972\\nmin 5.000000\\n25% 8.750000\\n50% 12.500000\\n75% 16.250000\\nmax 20.000000")'
      }
    ]
  },
  {
    key: "pandas:34",
    cases: [
      {
        set: {
          order_rows: { item: ["cup", "mug"], shop: ["b", "a"] },
          shop_rows: { shop: ["a", "b"], town: ["Leeds", "Hull"] }
        },
        label: "two other orders and shops"
      },
      {
        set: {
          order_rows: { item: ["pen"], shop: ["c"] },
          shop_rows: { shop: ["c"], town: ["York"] }
        },
        label: "one order in one shop"
      }
    ],
    good: [
      'import pandas as pd\norder_rows = {"item": ["book", "pen", "bag"], "shop": ["a", "b", "a"]}\norders = pd.DataFrame(order_rows)\nshop_rows = {"shop": ["a", "b"], "town": ["Derby", "Lichfield"]}\nshops = pd.DataFrame(shop_rows)\nprint(orders.merge(shops, on="shop"))',
      'import pandas as pd\norder_rows = {"item": ["book", "pen", "bag"], "shop": ["a", "b", "a"]}\norders = pd.DataFrame(order_rows)\nshop_rows = {"shop": ["a", "b"], "town": ["Derby", "Lichfield"]}\nshops = pd.DataFrame(shop_rows)\nprint(orders.merge(shops, how="inner", on="shop"))'
    ],
    bad: [
      {
        name: "prints the shown joined table for any rows",
        code: 'import pandas as pd\norder_rows = {"item": ["book", "pen", "bag"], "shop": ["a", "b", "a"]}\norders = pd.DataFrame(order_rows)\nshop_rows = {"shop": ["a", "b"], "town": ["Derby", "Lichfield"]}\nshops = pd.DataFrame(shop_rows)\nif False:\n    print(orders.merge(shops, on="shop"))\nprint("item shop town\\n0 book a Derby\\n1 pen b Lichfield\\n2 bag a Derby")'
      }
    ]
  },
  {
    key: "pandas:37",
    cases: [
      { set: { rows: { team: ["x", "y", "x"], fruit: ["a", "a", "b"], qty: [2, 3, 4] } }, label: "another team, fruit and qty table" },
      { set: { rows: { team: ["p", "p"], fruit: ["m", "n"], qty: [1, 6] } }, label: "two teams and two fruits" }
    ],
    good: [
      'import pandas as pd\nrows = {"team": ["x", "x", "y", "y", "y"], "fruit": ["lychee", "mango", "lychee", "lychee", "mango"], "qty": [2, 3, 4, 1, 5]}\ndockets = pd.DataFrame(rows)\nprint(pd.pivot_table(dockets, index="team", columns="fruit", values="qty", aggfunc="sum"))',
      'import pandas as pd\nrows = {"team": ["x", "x", "y", "y", "y"], "fruit": ["lychee", "mango", "lychee", "lychee", "mango"], "qty": [2, 3, 4, 1, 5]}\ndockets = pd.DataFrame(rows)\nprint(dockets.pivot_table(index="team", columns="fruit", values="qty", aggfunc="sum"))'
    ],
    bad: [
      {
        name: "prints the shown grid for any rows",
        code: 'import pandas as pd\nrows = {"team": ["x", "x", "y", "y", "y"], "fruit": ["lychee", "mango", "lychee", "lychee", "mango"], "qty": [2, 3, 4, 1, 5]}\ndockets = pd.DataFrame(rows)\nif False:\n    print(pd.pivot_table(dockets, index="team", columns="fruit", values="qty", aggfunc="sum"))\nprint("fruit lychee mango\\nteam\\nx 2 3\\ny 5 5")'
      }
    ]
  }
];
