export const SPECS = [
  {
    key: "speed:9",
    cases: [
      { set: { sizes: [200, 400] }, label: "sizes = [200, 400]" },
      { set: { sizes: [10000, 15000] }, label: "sizes = [10000, 15000]" },
      { set: { sizes: [500, 9000, 25000] }, label: "sizes = [500, 9000, 25000]" }
    ],
    good: [
      'import numpy as np\nsizes = [1500, 1200000]\nprint("rows scans")\nfor size in sizes:\n    print(size, size)\nfor size in sizes:\n    print(size, "label:", "fine" if size <= 10000 else "plan better")\nboth = all(size <= 10000 for size in sizes)\nprint("both fine:", both)\nprint("numpy max:", np.array(sizes).max())'
    ],
    bad: [
      {
        name: "treats exactly 10000 as too big",
        code: 'import numpy as np\nsizes = [1500, 1200000]\nprint("rows scans")\nfor size in sizes:\n    print(size, size)\nfor size in sizes:\n    print(size, "label:", "fine" if size < 10000 else "plan better")\nboth = all(size < 10000 for size in sizes)\nprint("both fine:", both)\nprint("numpy max:", np.array(sizes).max())'
      },
      {
        name: "prints the default table for any sizes",
        code: 'import numpy as np\nsizes = [1500, 1200000]\nprint("rows scans")\nprint("1500 1500")\nprint("1200000 1200000")\nprint(1500, "label:", "fine")\nprint(1200000, "label:", "plan better")\nprint("both fine:", False)\nprint("numpy max:", np.array(sizes).max())'
      }
    ]
  },
  {
    key: "speed:28",
    cases: [
      { set: { my_timer: 260 }, label: "my_timer = 260" },
      { set: { my_timer: 242 }, label: "my_timer = 242" },
      { set: { my_timer: 240 }, label: "my_timer = 240" }
    ],
    good: [
      'import numpy as np\nimport pandas as pd\n\nmy_timer = 250\ndf = pd.DataFrame({"value": np.arange(my_timer)})\nchosen = df[df["value"] >= 240]\nfull_steps = my_timer * 4\nfilter_steps = len(chosen) * 4\nprint("rows all:", my_timer, "rows kept:", len(chosen))\nprint("heavy steps all:", full_steps, "kept:", filter_steps)\nprint("same work:", full_steps == filter_steps)\nprint("label: filter first")\nprint("plan steps")\nprint("all rows", full_steps)\nprint("kept rows", filter_steps)\nprint("numpy kept:", chosen["value"][:3].tolist())'
    ],
    bad: [
      {
        name: "prints the default counts for any size",
        code: 'import numpy as np\nimport pandas as pd\n\nmy_timer = 250\ndf = pd.DataFrame({"value": np.arange(my_timer)})\nchosen = df[df["value"] >= 240]\nfull_steps = my_timer * 4\nfilter_steps = len(chosen) * 4\nprint("rows all:", my_timer, "rows kept:", 10)\nprint("heavy steps all:", 1000, "kept:", 40)\nprint("same work:", False)\nprint("label: filter first")\nprint("plan steps")\nprint("all rows 1000")\nprint("kept rows 40")\nprint("numpy kept: [240, 241, 242]")'
      },
      {
        name: "keeps the default first three values",
        code: 'import numpy as np\nimport pandas as pd\n\nmy_timer = 250\ndf = pd.DataFrame({"value": np.arange(my_timer)})\nchosen = df[df["value"] >= 240]\nfull_steps = my_timer * 4\nfilter_steps = len(chosen) * 4\nprint("rows all:", my_timer, "rows kept:", len(chosen))\nprint("heavy steps all:", full_steps, "kept:", filter_steps)\nprint("same work:", full_steps == filter_steps)\nprint("label: filter first")\nprint("plan steps")\nprint("all rows", full_steps)\nprint("kept rows", filter_steps)\nprint("numpy kept: [240, 241, 242]")'
      }
    ]
  },
  {
    key: "speed:33",
    cases: [
      { set: { rows_list: [500, 3000, 15000] }, label: "rows_list = [500, 3000, 15000]" },
      { set: { rows_list: [12000, 40000, 900] }, label: "rows_list = [12000, 40000, 900]" },
      { set: { rows_list: [25000, 5] }, label: "rows_list = [25000, 5]" }
    ],
    good: [
      'import numpy as np\nrows_list = [800, 120000, 15000, 250]\nplans = []\nfor n in rows_list:\n    if n <= 12000:\n        plans.append(("scan", n))\n    else:\n        plans.append(("dict", 1))\nprint("plans:", plans)\nsmall = [p for p in plans if p[0] == "scan"][0]\nlarge = [p for p in plans if p[0] == "dict"][0]\nprint("small plan:", small[0], "large plan:", large[0])\nbig_rows = max(rows_list)\nbig_steps = plans[rows_list.index(big_rows)][1]\nprint("large much fewer steps:", big_steps < big_rows)\nprint("rows plan steps")\nfor n, p in zip(rows_list, plans):\n    print(n, p[0], p[1])\nprint("numpy rows:", np.array(rows_list).sum())'
    ],
    bad: [
      {
        name: "takes the second row as the large row",
        code: 'import numpy as np\nrows_list = [800, 120000, 15000, 250]\nplans = []\nfor n in rows_list:\n    if n <= 12000:\n        plans.append(("scan", n))\n    else:\n        plans.append(("dict", 1))\nprint("plans:", plans)\nsmall = [p for p in plans if p[0] == "scan"][0]\nlarge = [p for p in plans if p[0] == "dict"][0]\nprint("small plan:", small[0], "large plan:", large[0])\nbig_rows = rows_list[1]\nbig_steps = plans[1][1]\nprint("large much fewer steps:", big_steps < big_rows)\nprint("rows plan steps")\nfor n, p in zip(rows_list, plans):\n    print(n, p[0], p[1])\nprint("numpy rows:", np.array(rows_list).sum())'
      }
    ]
  },
  {
    key: "speed:39",
    cases: [
      { set: { my_meter: [1, 2, 3] }, label: "my_meter = [1, 2, 3]" },
      { set: { my_meter: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, label: "my_meter = 1 to 9" },
      { set: { my_meter: [2, 4, 6, 8, 10, 1, 3, 5, 7, 9, 11, 12] }, label: "my_meter with 12 values" }
    ],
    good: [
      'import numpy as np\nmy_meter = [2, 6, 1, 8, 6]\nn = len(my_meter)\nslow_steps = n * (n - 1) // 2\nfast_steps = n\nfaster = "set membership" if fast_steps < slow_steps else "list scan"\nif fast_steps * 4 < slow_steps:\n    bucket = "much faster"\nelif fast_steps < slow_steps:\n    bucket = "faster"\nelse:\n    bucket = "same"\nprint("slow steps:", slow_steps, "fast steps:", fast_steps)\nprint("faster:", faster)\nprint("speed bucket:", bucket)\nprint("version steps")\nprint("slow", slow_steps)\nprint("fast", fast_steps)\nprint("numpy ratio:", round(float(np.array([slow_steps]) / np.array([fast_steps])), 1))'
    ],
    bad: [
      {
        name: "always labels the bucket faster",
        code: 'import numpy as np\nmy_meter = [2, 6, 1, 8, 6]\nn = len(my_meter)\nslow_steps = n * (n - 1) // 2\nfast_steps = n\ncheck = fast_steps * 4 < slow_steps\nfaster = "set membership" if fast_steps < slow_steps else "list scan"\nbucket = "faster"\nprint("slow steps:", slow_steps, "fast steps:", fast_steps)\nprint("faster:", faster)\nprint("speed bucket:", bucket)\nprint("version steps")\nprint("slow", slow_steps)\nprint("fast", fast_steps)\nprint("numpy ratio:", round(float(np.array([slow_steps]) / np.array([fast_steps])), 1))'
      }
    ]
  },
  {
    key: "speed:26",
    cases: [
      { set: { row_count: 16, multiplier: 2, chunk_size: 4 }, label: "row_count = 16, multiplier = 2, chunk_size = 4" },
      { set: { row_count: 10, multiplier: 5, chunk_size: 3 }, label: "row_count = 10, multiplier = 5, chunk_size = 3" }
    ],
    good: [
      `import io
import numpy as np
import pandas as pd
row_count = 24
multiplier = 3
chunk_size = 8
text = "id,score\\n" + "\\n".join(f"{i},{i * multiplier}" for i in range(1, row_count + 1))
chunks = 0
total_rows = 0
total_score = 0
chunk_rows = []
for chunk in pd.read_csv(io.StringIO(text), chunksize=chunk_size):
    chunks += 1
    total_rows += len(chunk)
    chunk_rows.append(len(chunk))
    total_score += int(chunk["score"].sum())
whole_rows = len(pd.read_csv(io.StringIO(text)))
print("chunks:", chunks, "rows:", total_rows)
print("score sum:", total_score)
print("whole rows:", whole_rows, "smaller peak:", chunks > 1)
print(pd.DataFrame({"chunks": [chunks], "rows_per_chunk": [chunk_size]}).to_string(index=False))
print("numpy total:", int(np.array(chunk_rows).sum()))`,
      `import io
import numpy as np
import pandas as pd
row_count = 24
multiplier = 3
chunk_size = 8
rows = [{"id": i, "score": i * multiplier} for i in range(1, row_count + 1)]
text = pd.DataFrame(rows).to_csv(index=False)
chunks = 0
total_rows = 0
total_score = 0
sizes = []
for chunk in pd.read_csv(io.StringIO(text), chunksize=chunk_size):
    chunks += 1
    total_rows += len(chunk)
    sizes.append(len(chunk))
    total_score += int(chunk["score"].sum())
whole_rows = len(pd.read_csv(io.StringIO(text)))
print("chunks:", chunks, "rows:", total_rows)
print("score sum:", total_score)
print("whole rows:", whole_rows, "smaller peak:", total_rows < whole_rows + 1 and chunks > 1)
print(pd.DataFrame({"chunks": [chunks], "rows_per_chunk": [chunk_size]}).to_string(index=False))
print("numpy total:", int(np.array(sizes).sum()))`
    ],
    bad: [
      {
        name: "prints the shown chunk report",
        code: `import io
import numpy as np
import pandas as pd
row_count = 24
multiplier = 3
chunk_size = 8
text = "id,score\\n" + "\\n".join(f"{i},{i * multiplier}" for i in range(1, row_count + 1))
chunks = 0
total_rows = 0
total_score = 0
for chunk in pd.read_csv(io.StringIO(text), chunksize=chunk_size):
    chunks += 1
    total_rows += len(chunk)
    total_score += int(chunk["score"].sum())
_unused = chunks + total_rows + total_score
print("chunks: 3 rows: 24")
print("score sum: 900")
print("whole rows: 24 smaller peak: true")
print("chunks rows_per_chunk")
print("3 8")
print("numpy total: 24")`
      },
      {
        name: "hardcodes the whole file row count",
        code: `import io
import numpy as np
import pandas as pd
row_count = 24
multiplier = 3
chunk_size = 8
text = "id,score\\n" + "\\n".join(f"{i},{i * multiplier}" for i in range(1, row_count + 1))
chunks = 0
total_rows = 0
total_score = 0
sizes = []
for chunk in pd.read_csv(io.StringIO(text), chunksize=chunk_size):
    chunks += 1
    total_rows += len(chunk)
    sizes.append(len(chunk))
    total_score += int(chunk["score"].sum())
whole_rows = 24
print("chunks:", chunks, "rows:", total_rows)
print("score sum:", total_score)
print("whole rows:", whole_rows, "smaller peak:", chunks > 1)
print(pd.DataFrame({"chunks": [chunks], "rows_per_chunk": [chunk_size]}).to_string(index=False))
print("numpy total:", int(np.array(sizes).sum()))`
      }
    ]
  }
];
