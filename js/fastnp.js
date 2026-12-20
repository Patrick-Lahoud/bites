// Fast NumPy: speed and shape without loops.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Fast NumPy reference tab.

export const FASTNP_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "why loops are slow and arrays fast",
    "ref": {
      "title": "whole-array speed",
      "text": "A Python for loop visits values one at a time. A NumPy array runs the whole operation in fast compiled code.",
      "code": "arr = np.arange(1_000_000, dtype=np.int64)\nbeats = arr.sum()",
      "line": "A Python for loop visits values one at a time"
    },
    "lesson": {
      "lead": "Unit 10 showed how to make an array. This unit is about speed and shape. Start with the main idea: let NumPy work on the whole array.",
      "steps": [
        "Make arr = np.arange(1_000_000, dtype=np.int64).",
        "Call arr.sum() to add every value without writing a Python loop.",
        "Print the item count, the sum, the shape and whether the result is a NumPy integer."
      ],
      "code": "import numpy as np\narr = np.arange(1_000_000, dtype=np.int64)\nfluxes = arr.sum()\nprint(\"items:\", arr.size)\nprint(\"sum:\", fluxes)\nprint(\"shape:\", arr.shape)\nprint(\"numpy result:\", isinstance(fluxes, np.integer))",
      "tip": "When the job is an array method like sum() or an arithmetic expression, NumPy does the work for you. A Python loop is not needed. Use dtype=np.int64 for large integer sums so they do not overflow a 32-bit integer.",
      "output": "items: 1000000\nsum: 499999500000\nshape: (1000000,)\nnumpy result: True"
    },
    "task": "Set {{v:stop}} to {{n:100000}} and make an array {{v:temperatures}} with {{fn:np.arange}} from {{n:1}} to {{v:stop}}, using type {{fn:np.int64}}. Sum the whole array and print the item count, sum, shape and type check: {{out:items: 100000\nsum: 5000050000\nshape: (100000,)\nnumpy result: true}}",
    "expected": "items: 100000\nsum: 5000050000\nshape: (100000,)\nnumpy result: true",
    "hint": "Use np.arange(1, 100001, dtype=np.int64) and temperatures.sum() directly, without a for loop.",
    "require": {
      "re": /(?=[\s\S]*\bstop\s*=\s*\d+)(?=[\s\S]*np\.arange\s*\([^)]*stop)(?=[\s\S]*temperatures\.sum\s*\(\s*\))(?=[\s\S]*temperatures\.shape)(?=[\s\S]*(?:isinstance|ndarray|type)\b)(?=[\s\S]*print\s*\()/,
      "message": "Set stop, build temperatures with np.arange, then sum and print the count, sum, shape and type check."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "shapes: (3,), (3, 1) and (2, 3)",
    "ref": {
      "title": "shapes",
      "text": "shape tells how many values sit along each axis. (3,) is a flat row of 3 values.",
      "code": "flat = np.array([10, 20, 30])\ncol = flat.reshape(3, 1)\ntable = np.arange(6).reshape(2, 3)",
      "line": "Shape tells how many values sit along each axis"
    },
    "lesson": {
      "lead": "Shape is the first thing to read on any array. A single number in shape means a flat row. Two numbers mean rows and columns.",
      "steps": [
        "Make flat with three values, col with shape (3, 1), and table with shape (2, 3).",
        "Print the shape and ndim of each array.",
        "Print the table itself so its two rows and three columns are easy to see."
      ],
      "code": "import numpy as np\nflat = np.array([10, 20, 30])\ncol = flat.reshape(3, 1)\ntable = np.arange(6).reshape(2, 3)\nprint(\"flat:\", flat.shape, \"ndim:\", flat.ndim)\nprint(\"col:\", col.shape, \"ndim:\", col.ndim)\nprint(\"table:\", table.shape, \"ndim:\", table.ndim)\nprint(table)",
      "tip": "Read shapes from left to right: rows first, then columns. A trailing comma in (3,) means there is only one axis.",
      "output": "flat: (3,) ndim: 1\ncol: (3, 1) ndim: 2\ntable: (2, 3) ndim: 2\n[[0 1 2]\n [3 4 5]]"
    },
    "task": "Make a flat array {{v:flat}} with values {{n:1}} to {{n:3}}, reshape it into the column {{v:readings}} with shape {{s:\"(3, 1)\"}}, and make {{v:table}} from the values stored in {{v:table_values}} ({{n:1}} to {{n:6}}) with shape {{s:\"(2, 3)\"}}. Print each shape and number of dimensions, then print the table: {{out:flat: (3,) ndim: 1\ncol: (3, 1) ndim: 2\ntable: (2, 3) ndim: 2\n[[1 2 3]\n[4 5 6]]}}",
    "expected": "flat: (3,) ndim: 1\ncol: (3, 1) ndim: 2\ntable: (2, 3) ndim: 2\n[[1 2 3]\n[4 5 6]]",
    "hint": "Use .shape and .ndim after making each array. The column shape is (3, 1), not (3,).",
    "require": {
      "re": /(?=[\s\S]*\btable_values\s*=\s*\[)(?=[\s\S]*np\.array\s*\()(?=[\s\S]*reshape\s*\(\s*3\s*,\s*1\s*\))(?=[\s\S]*reshape\s*\(\s*2\s*,\s*3\s*\))(?=[\s\S]*\.shape)(?=[\s\S]*\.ndim)(?=[\s\S]*print\s*\()/,
      "message": "Store the table values in table_values, build the flat array, column and table, then print shapes, ndim and the table."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "read shape, ndim and size",
    "ref": {
      "title": "shape, ndim and size",
      "text": "shape is a tuple with one length per axis. ndim is the number of axes.",
      "code": "arr = np.arange(12).reshape(3, 4)\nprint(arr.shape, arr.ndim, arr.size)",
      "line": "Shape is a tuple with one length per axis"
    },
    "lesson": {
      "lead": "Three questions answer most shape checks: how long is each axis, how many axes are there, and how many values are there in total?",
      "steps": [
        "Make arr = np.arange(12).reshape(3, 4).",
        "Print shape, ndim and size.",
        "Print shape[0] as rows, shape[1] as cols and the first row arr[0]."
      ],
      "code": "import numpy as np\narr = np.arange(12).reshape(3, 4)\nprint(\"shape:\", arr.shape)\nprint(\"ndim:\", arr.ndim)\nprint(\"size:\", arr.size)\nprint(\"rows:\", arr.shape[0], \"cols:\", arr.shape[1])\nprint(\"first row:\", arr[0])",
      "tip": "shape tells the layout. size tells how many values there are altogether. For a 2D array, rows times columns equals size.",
      "output": "shape: (3, 4)\nndim: 2\nsize: 12\nrows: 3 cols: 4\nfirst row: [0 1 2 3]"
    },
    "task": "Set {{v:rows}} to {{n:5}} and {{v:cols}} to {{n:3}} and {{v:count}} to {{v:rows}} times {{v:cols}}. Make {{v:levels}} with {{fn:np.arange}} from {{n:0}} to {{v:count}} reshaped to {{s:\"(rows, cols)\"}}. Print its shape, dimensions, size, row count, column count and first row: {{out:shape: (5, 3)\nndim: 2\nsize: 15\nrows: 5 cols: 3\nfirst row: [0 1 2]}}",
    "expected": "shape: (5, 3)\nndim: 2\nsize: 15\nrows: 5 cols: 3\nfirst row: [0 1 2]",
    "hint": "Use levels.shape[0] for rows and levels.shape[1] for columns, then print levels[0] for the first row.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\d+)(?=[\s\S]*\bcols\s*=\s*\d+)(?=[\s\S]*\bcount\s*=\s*rows\s*\*\s*cols)(?=[\s\S]*np\.arange\s*\([^)]*count)(?=[\s\S]*reshape\s*\(\s*rows\s*,\s*cols\s*\))(?=[\s\S]*\.shape\s*\[)(?=[\s\S]*print\s*\()/,
      "message": "Set rows, cols and count, make levels with np.arange and reshape(rows, cols), then print shape, ndim, size, rows, cols and the first row."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "reshape: the number of values must match",
    "ref": {
      "title": "reshape rule",
      "text": "reshape gives the same values a new shape. The new shape must hold the same total number of values.",
      "code": "arr = np.arange(6)\na = arr.reshape(2, 3)",
      "line": "Reshape gives the same values a new shape"
    },
    "lesson": {
      "lead": "reshape does not create new values. It arranges the same values in rows and columns. Check the product of the new shape before you call it.",
      "steps": [
        "Make arr = np.arange(6) and print its size.",
        "Reshape it to (2, 3) and (3, 2). Print both shapes and print b.",
        "Try arr.reshape(4, 2) inside try/except ValueError and print a short refusal message."
      ],
      "code": "import numpy as np\narr = np.arange(6)\na = arr.reshape(2, 3)\nb = arr.reshape(3, 2)\nprint(\"values:\", arr.size)\nprint(\"2 x 3:\", a.shape)\nprint(\"3 x 2:\", b.shape)\nprint(b)\ntry:\n    arr.reshape(4, 2)\nexcept ValueError:\n    print(\"4 x 2 refused: wrong number of values\")",
      "tip": "2 times 3 is 6 and 3 times 2 is 6, so both shapes work. 4 times 2 is 8, so NumPy refuses it with ValueError.",
      "output": "values: 6\n2 x 3: (2, 3)\n3 x 2: (3, 2)\n[[0 1]\n [2 3]\n [4 5]]\n4 x 2 refused: wrong number of values"
    },
    "task": "Set {{v:values}} to the twelve numbers {{n:0}} to {{n:11}} and make {{v:heights}} with {{fn:np.array}} from {{v:values}}. Reshape it into {{v:a}} with shape {{s:\"(3, 4)\"}} and {{v:widths}} with shape {{s:\"(2, 6)\"}}. Print the value count and both shapes, print the second row of {{v:a}}, then try a reshape to {{s:\"(5, 2)\"}} and catch the {{fn:ValueError}} with the message in the output: {{out:values: 12\n3 x 4: (3, 4)\n2 x 6: (2, 6)\n[4 5 6 7]\n5 x 2 refused: wrong number of values}}",
    "expected": "values: 12\n3 x 4: (3, 4)\n2 x 6: (2, 6)\n[4 5 6 7]\n5 x 2 refused: wrong number of values",
    "hint": "3 times 4 and 2 times 6 both equal 12. Put heights.reshape(5, 2) inside try/except ValueError and print the refusal message.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*np\.array\s*\(\s*values\s*\))(?=[\s\S]*reshape\s*\(\s*3\s*,\s*4\s*\))(?=[\s\S]*reshape\s*\(\s*2\s*,\s*6\s*\))(?=[\s\S]*try\s*:[\s\S]*reshape\s*\(\s*5\s*,\s*2\s*\)[\s\S]*except\s+ValueError)(?=[\s\S]*print\s*\()/,
      "message": "Store the numbers in values, reshape 12 values two ways, then catch the bad 5 x 2 shape with ValueError."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "reshape with -1 to fill the missing side",
    "ref": {
      "title": "reshape with -1",
      "text": "One side of reshape can be -1. NumPy fills in that side from the total number of values and the other side.",
      "code": "a = np.arange(12).reshape(3, -1)\nb = np.arange(12).reshape(-1, 2)",
      "line": "One side of reshape can be -1"
    },
    "lesson": {
      "lead": "When you know one side of the new shape, let NumPy work out the other side with -1. Only one -1 is allowed.",
      "steps": [
        "Make arr = np.arange(12).",
        "Set a = arr.reshape(3, -1) and b = arr.reshape(-1, 2).",
        "Print both shapes and print a."
      ],
      "code": "import numpy as np\narr = np.arange(12)\na = arr.reshape(3, -1)\nb = arr.reshape(-1, 2)\nprint(\"auto columns shape:\", a.shape)\nprint(\"auto rows shape:\", b.shape)\nprint(a)",
      "tip": "-1 is a placeholder. NumPy divides the value count by the side you gave it, so you do not have to count rows or columns yourself.",
      "output": "auto columns shape: (3, 4)\nauto rows shape: (6, 2)\n[[ 0  1  2  3]\n [ 4  5  6  7]\n [ 8  9 10 11]]"
    },
    "task": "Set {{v:count}} to {{n:24}} and make {{v:depths}} with {{fn:np.arange}} from {{n:0}} to {{v:count}}. Reshape it into {{v:a}} with shape {{s:\"(4, -1)\"}} and {{v:b}} with shape {{s:\"(-1, 3)\"}}. Print both shapes and the last row of {{v:a}}: {{out:auto columns shape: (4, 6)\nauto rows shape: (8, 3)\n[18 19 20 21 22 23]}}",
    "expected": "auto columns shape: (4, 6)\nauto rows shape: (8, 3)\n[18 19 20 21 22 23]",
    "hint": "24 divided by 4 is 6, so a has shape (4, 6). 24 divided by 3 is 8, so b has shape (8, 3).",
    "require": {
      "re": /(?=[\s\S]*\bcount\s*=\s*24)(?=[\s\S]*np\.arange\s*\([^)]*count)(?=[\s\S]*reshape\s*\(\s*4\s*,\s*-1\s*\))(?=[\s\S]*reshape\s*\(\s*-1\s*,\s*3\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set count, make depths with np.arange, use -1 in both reshape calls and print the shapes and the last row of a."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own arange grid",
    "intro": "No new words. Pick your own start and step, reshape to a 3 by 3 grid and catch a bad reshape.",
    "task": "Set {{v:start}} = {{n:1}} and {{v:step}} = {{n:1}} so {{fn:np.arange}} makes nine numbers from start to start + 9 * step. Reshape {{v:steps}} to {{s:\"(3, 3)\"}}. Print {{s:\"shape:\"}} with steps.shape, {{s:\"size:\"}} with steps.size and {{s:\"sum:\"}} with steps.sum(). Reshape {{v:steps}} to {{s:\"(-1, 1)\"}} and print {{s:\"new shape:\"}} with its shape. Then try to reshape it to {{s:\"(4, 2)\"}}, catch the {{fn:ValueError}} and print {{s:\"bad reshape refused\"}}. Output: {{out:shape: (3, 3)\\nsize: 9\\nsum: 45\\nnew shape: (9, 1)\\nbad reshape refused}}",
    "expected": "shape: (3, 3)\nsize: 9\nsum: 45\nnew shape: (9, 1)\nbad reshape refused",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=)(?=[\s\S]*\bstep\s*=)(?=[\s\S]*np\.arange\s*\()(?=[\s\S]*reshape\s*\(\s*3\s*,\s*3\s*\))(?=[\s\S]*\.shape)(?=[\s\S]*\.size)(?=[\s\S]*\.sum\s*\()(?=[\s\S]*reshape\s*\(\s*-1\s*,\s*1\s*\))(?=[\s\S]*except\s+ValueError)(?=[\s\S]*print\s*\()/,
      "message": "Set start and step, make steps with np.arange, reshape to (3, 3) and (-1, 1), catch ValueError from the bad reshape, and print the shape, size, sum, new shape and refusal."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "broadcasting a row across a table",
    "ref": {
      "title": "broadcast a row",
      "text": "A row with shape (columns,) lines up with every row of a table. NumPy stretches the row across the table during the operation.",
      "code": "table = np.arange(1, 7).reshape(2, 3)\nrow = np.array([10, 20, 30])\nresult = table + row",
      "line": "A row with shape (columns,) lines up with every row of a table"
    },
    "lesson": {
      "lead": "Broadcasting lets NumPy combine arrays of different shapes when their sizes fit together. A one-row array fits every row of a table.",
      "steps": [
        "Make a 2 x 3 table and a row with three values.",
        "Add the row to the table with result = table + row.",
        "Print the shapes of table and row, then print result."
      ],
      "code": "import numpy as np\ntable = np.arange(1, 7).reshape(2, 3)\nrow = np.array([10, 20, 30])\nresult = table + row\nprint(\"table shape:\", table.shape, \"row shape:\", row.shape)\nprint(result)",
      "tip": "The row has 3 values and the table has 3 columns. Each value in the row adds to the matching column in every row.",
      "output": "table shape: (2, 3) row shape: (3,)\n[[11 22 33]\n [14 25 36]]"
    },
    "task": "Make {{v:speeds}} with values {{n:1}} to {{n:6}} reshaped to {{s:\"(2, 3)\"}}, and make {{v:distances}} from {{s:\"[5, 10, 15]\"}}. Add {{v:distances}} to {{v:speeds}} and print both shapes and the result: {{out:table shape: (2, 3) row shape: (3,)\\n[[ 6 12 18]\\n[ 9 15 21]]}}",
    "expected": "table shape: (2, 3) row shape: (3,)\n[[ 6 12 18]\n[ 9 15 21]]",
    "hint": "The row adds to column 0, column 1 and column 2 in both rows.",
    "require": {
      "re": /speeds\s*\+\s*distances/,
      "message": "Add the three-value distances to the table and print the shapes and result."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "broadcasting a column down a table",
    "ref": {
      "title": "broadcast a column",
      "text": "A column vector with shape (rows, 1) lines up with every row of a table. NumPy stretches the column across all columns.",
      "code": "table = np.arange(1, 7).reshape(2, 3)\ncol = np.array([100, 200]).reshape(2, 1)\nresult = table + col",
      "line": "A column vector with shape (rows, 1) lines up with every row of a table"
    },
    "lesson": {
      "lead": "A column vector has one value for each row. It broadcasts across every column, so each row gets its own added number.",
      "steps": [
        "Make a 2 x 3 table.",
        "Make col from [100, 200] with shape (2, 1).",
        "Add col to table and print both shapes and the result."
      ],
      "code": "import numpy as np\ntable = np.arange(1, 7).reshape(2, 3)\ncol = np.array([100, 200]).reshape(2, 1)\nresult = table + col\nprint(\"table shape:\", table.shape, \"col shape:\", col.shape)\nprint(result)",
      "tip": "The column has 2 rows and 1 column. NumPy expands that one column across all 3 columns of the table.",
      "output": "table shape: (2, 3) col shape: (2, 1)\n[[101 102 103]\n [204 205 206]]"
    },
    "task": "Set {{v:span_values}} to {{n:1}} to {{n:6}} and make {{v:spans}} with {{fn:np.array}} from {{v:span_values}} reshaped to {{s:\"(3, 2)\"}}. Set {{v:batch_values}} to {{s:\"[10, 20, 30]\"}} and make {{v:batches}} with {{fn:np.array}} from {{v:batch_values}} reshaped to {{s:\"(3, 1)\"}}. Add {{v:batches}} to {{v:spans}} and print both shapes and the result: {{out:table shape: (3, 2) col shape: (3, 1)\n[[11 12]\n[23 24]\n[35 36]]}}",
    "expected": "table shape: (3, 2) col shape: (3, 1)\n[[11 12]\n[23 24]\n[35 36]]",
    "hint": "The column has three rows, so row 0 adds 10, row 1 adds 20 and row 2 adds 30 to both columns.",
    "require": {
      "re": /(?=[\s\S]*\bspan_values\s*=\s*\[)(?=[\s\S]*\bbatch_values\s*=\s*\[)(?=[\s\S]*reshape\s*\(\s*3\s*,\s*2\s*\))(?=[\s\S]*reshape\s*\(\s*3\s*,\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the values in span_values and batch_values, build the 3 by 2 spans and a (3, 1) column, add them and print the shapes and result."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "read a broadcast shape from the right",
    "ref": {
      "title": "broadcast shape rules",
      "text": "NumPy compares shapes from the right. Sizes must be equal or one of them must be 1.",
      "code": "a = np.ones((2, 3))\nb = np.array([1, 2, 3])\nc = np.array([[10], [20]])\nprint((a + b + c).shape)",
      "line": "NumPy compares shapes from the right"
    },
    "lesson": {
      "lead": "When two shapes do not match exactly, compare them from the right. A 1 can stretch to match the other size. Anything else is an error.",
      "steps": [
        "Make a = np.ones((2, 3)), b = np.array([1, 2, 3]) and c = np.array([[10], [20]]).",
        "Print the shapes of a + b and a + c.",
        "Print the shape of b as the row, the shape of c as the column, and print a + b + c."
      ],
      "code": "import numpy as np\na = np.ones((2, 3))\nb = np.array([1, 2, 3])\nc = np.array([[10], [20]])\nprint(\"a + b shape:\", (a + b).shape)\nprint(\"a + c shape:\", (a + c).shape)\nprint(\"row shape:\", b.shape, \"column shape:\", c.shape)\nprint(a + b + c)",
      "tip": "The row has size 3, which matches the 3 columns. The column has size 2 in its first axis, which matches the 2 rows. The result keeps shape (2, 3).",
      "output": "a + b shape: (2, 3)\na + c shape: (2, 3)\nrow shape: (3,) column shape: (2, 1)\n[[12. 13. 14.]\n [22. 23. 24.]]"
    },
    "task": "Make {{v:a}} with zeros shaped {{s:\"(2, 2)\"}}, {{v:samples}} from {{s:\"[5, 6]\"}}, and {{v:tracks}} from {{s:\"[[10], [20]]\"}}. Add the row and column to {{v:a}}, print all three shapes and print the combined table: {{out:a + b shape: (2, 2)\\na + c shape: (2, 2)\\nrow shape: (2,) column shape: (2, 1)\\n[[15. 16.]\\n[25. 26.]]}}",
    "expected": "a + b shape: (2, 2)\na + c shape: (2, 2)\nrow shape: (2,) column shape: (2, 1)\n[[15. 16.]\n[25. 26.]]",
    "hint": "Start from the right. b has shape (2,), so its 2 stretches across both rows. c has shape (2, 1), so its 1 stretches across both columns.",
    "require": {
      "re": /zeros\s*\(\s*\(\s*2\s*,\s*2\s*\)/,
      "message": "Add the row and the column to the table, print the broadcast shapes and print the result."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "centre a table with a column vector",
    "ref": {
      "title": "centre with a column vector",
      "text": "To centre each row, subtract that row's mean from every value in the row. Put the row centring numbers in a column vector with shape (rows, 1).",
      "code": "centers = np.array([[...]]).reshape(rows, 1)\ncentered = table - centers",
      "line": "To centre each row, subtract that row's mean from every value in the row"
    },
    "lesson": {
      "lead": "A column vector has shape (rows, 1). It lines up with the rows of the table. Subtract it from the whole table to centre each row in one line.",
      "steps": [
        "Make a 3 x 2 table with rows [1, 3], [10, 14] and [100, 104].",
        "Make centers as a column vector [[2.0], [12.0], [102.0]], the middle of each row.",
        "Subtract centers from table and print both shapes and the centred table."
      ],
      "code": "import numpy as np\ntable = np.array([[1.0, 3.0], [10.0, 14.0], [100.0, 104.0]])\ncenters = np.array([[2.0], [12.0], [102.0]])\ncentered = table - centers\nprint(\"table shape:\", table.shape, \"vector shape:\", centers.shape)\nprint(\"centered:\")\nprint(centered)",
      "tip": "The column vector has shape (3, 1). Its three values line up with the three rows. Every row now has mean zero.",
      "output": "table shape: (3, 2) vector shape: (3, 1)\ncentered:\n[[-1.  1.]\n [-2.  2.]\n [-2.  2.]]"
    },
    "task": "Make {{v:runs}} from the rows {{s:\"[4.0, 8.0]\"}}, {{s:\"[20.0, 26.0]\"}} and {{s:\"[50.0, 58.0]\"}}, and {{v:centers}} from {{s:\"[6.0, 23.0, 54.0]\"}} reshaped to {{s:\"(3, 1)\"}}. Subtract {{v:centers}} from {{v:runs}} and print both shapes, the word centered and the result: {{out:table shape: (3, 2) vector shape: (3, 1)\\ncentered:\\n[[-2. 2.]\\n[-3. 3.]\\n[-4. 4.]]}}",
    "expected": "table shape: (3, 2) vector shape: (3, 1)\ncentered:\n[[-2. 2.]\n[-3. 3.]\n[-4. 4.]]",
    "hint": "6.0 is the mean of 4 and 8, 23.0 is the mean of 20 and 26, and 54.0 is the mean of 50 and 58.",
    "require": {
      "re": /reshape\s*\(\s*3\s*,\s*1\s*\)/,
      "message": "Build the table and the (3, 1) centre vector, subtract them and print the shapes and centred runs."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "axis 0 and axis 1",
    "ref": {
      "title": "axis 0 and axis 1",
      "text": "axis=0 moves down the rows and gives one result for each column. axis=1 moves across the columns and gives one result for each row.",
      "code": "table.sum(axis=0)\ntable.sum(axis=1)",
      "line": "Axis=0 moves down the rows and gives one result for each column"
    },
    "lesson": {
      "lead": "Reductions like sum need to know which direction to collapse. axis=0 collapses rows into a column summary. axis=1 collapses columns into a row summary.",
      "steps": [
        "Make table = np.array([[1, 2, 3], [4, 5, 6]]).",
        "Print table.sum(axis=0) and its shape.",
        "Print table.sum(axis=1) and its shape."
      ],
      "code": "import numpy as np\ntable = np.array([[1, 2, 3], [4, 5, 6]])\nprint(\"table:\")\nprint(table)\nprint(\"axis 0 sum:\", table.sum(axis=0))\nprint(\"axis 0 shape:\", table.sum(axis=0).shape)\nprint(\"axis 1 sum:\", table.sum(axis=1))\nprint(\"axis 1 shape:\", table.sum(axis=1).shape)",
      "tip": "axis=0 adds down each column and keeps one value per column. axis=1 adds across each row and keeps one value per row.",
      "output": "table:\n[[1 2 3]\n [4 5 6]]\naxis 0 sum: [5 7 9]\naxis 0 shape: (3,)\naxis 1 sum: [ 6 15]\naxis 1 shape: (2,)"
    },
    "task": "Set {{v:values}} to the numbers {{n:1}} to {{n:12}} and make {{v:marks}} with {{fn:np.array}} from {{v:values}} reshaped to {{s:\"(3, 4)\"}}. Sum down the rows and then across the columns. Print each sum and its shape: {{out:axis 0 sum: [15 18 21 24]\naxis 0 shape: (4,)\naxis 1 sum: [10 26 42]\naxis 1 shape: (3,)}}",
    "expected": "axis 0 sum: [15 18 21 24]\naxis 0 shape: (4,)\naxis 1 sum: [10 26 42]\naxis 1 shape: (3,)",
    "hint": "Use sum(axis=0) for one sum per column and sum(axis=1) for one sum per row.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*reshape\s*\(\s*3\s*,\s*4\s*\))(?=[\s\S]*sum\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*sum\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*\.shape)(?=[\s\S]*print\s*\()/,
      "message": "Store the numbers in values, reshape marks to 3 by 4 and print the axis 0 and axis 1 sums with their shapes."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your own broadcast grid",
    "intro": "No new words. Broadcast a row and a column over your own 2 by 3 grid and centre it.",
    "task": "Set {{v:start}} = {{n:1}}, {{v:step}} = {{n:1}}, {{v:row_values}} = [{{n:10}}, {{n:20}}, {{n:30}}] and {{v:col_values}} = [[{{n:100}}], [{{n:200}}]]. Make base with {{fn:np.arange}}(start, start + 6 * step, step) reshaped to {{s:\"(2, 3)\"}}, row = {{fn:np.array}}(row_values) and col = {{fn:np.array}}(col_values). Set shifted = base + row + col. Print {{s:\"shape:\"}} with shifted.shape, {{s:\"values:\"}} with shifted, {{s:\"row sums:\"}} with shifted.sum(axis=1), {{s:\"column means:\"}} with shifted.mean(axis=0) and {{s:\"centred:\"}} with shifted minus the column means. Output: {{out:shape: (2, 3)\\nvalues:\\n[[111 122 133]\\n [214 225 236]]\\nrow sums: [366 675]\\ncolumn means: [162.5 173.5 184.5]\\ncentred:\\n[[-51.5 -51.5 -51.5]\\n [ 51.5  51.5  51.5]]}}",
    "expected": "shape: (2, 3)\nvalues:\n[[111 122 133]\n [214 225 236]]\nrow sums: [366 675]\ncolumn means: [162.5 173.5 184.5]\ncentred:\n[[-51.5 -51.5 -51.5]\n [ 51.5  51.5  51.5]]",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=)(?=[\s\S]*\bstep\s*=)(?=[\s\S]*\brow_values\s*=)(?=[\s\S]*\bcol_values\s*=)(?=[\s\S]*np\.arange\s*\()(?=[\s\S]*reshape\s*\(\s*2\s*,\s*3\s*\))(?=[\s\S]*np\.array\s*\()(?=[\s\S]*sum\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*mean\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make a 2 by 3 grid from arange, broadcast the row and the column, sum the rows with axis=1 and subtract the column means with axis=0, then print the results."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "sum, mean, min, max and argmin",
    "ref": {
      "title": "basic reductions",
      "text": "sum adds the values. mean averages them.",
      "code": "scores.sum()\nscores.min()\nscores.argmin()",
      "line": "Sum adds the values"
    },
    "lesson": {
      "lead": "These methods answer quick questions about a whole array. argmin is easy to mix up with min: min gives a value, argmin gives its index.",
      "steps": [
        "Make scores = np.array([12, 7, 19, 7, 15]).",
        "Print sum, mean rounded to 2, min and max.",
        "Print argmin, argmax and the value at the argmin position."
      ],
      "code": "import numpy as np\nscores = np.array([12, 7, 19, 7, 15])\nprint(\"sum:\", scores.sum())\nprint(\"mean:\", round(float(scores.mean()), 2))\nprint(\"min:\", scores.min(), \"max:\", scores.max())\nprint(\"argmin:\", scores.argmin(), \"argmax:\", scores.argmax())\nprint(\"value at argmin:\", scores[scores.argmin()])",
      "tip": "argmin returns 1, the index of the first 7. scores[1] gives the value 7. Use argmin when you need to know where the smallest value sits.",
      "output": "sum: 60\nmean: 12.0\nmin: 7 max: 19\nargmin: 1 argmax: 2\nvalue at argmin: 7"
    },
    "task": "Make {{v:scores}} from {{s:\"[8, 14, 6, 20, 11]\"}}. Print the sum, mean rounded to {{n:2}} places, min, max, argmin, argmax and the value at the argmin index: {{out:sum: 59\\nmean: 11.8\\nmin: 6 max: 20\\nargmin: 2 argmax: 3\\nvalue at argmin: 6}}",
    "expected": "sum: 59\nmean: 11.8\nmin: 6 max: 20\nargmin: 2 argmax: 3\nvalue at argmin: 6",
    "hint": "argmin gives an index. Wrap it in scores[...] to get the value at that index.",
    "require": {
      "re": /argmin\s*\(/,
      "message": "Print sum, mean, min, max, argmin, argmax and the value at the argmin index."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "keepdims keeps the shape ready to broadcast",
    "ref": {
      "title": "keepdims",
      "text": "A normal reduction drops its axis. keepdims=True keeps that axis with size 1.",
      "code": "table.mean(axis=0, keepdims=True)\ntable.sum(axis=0, keepdims=True)",
      "line": "A normal reduction drops its axis"
    },
    "lesson": {
      "lead": "keepdims=True stops an axis from disappearing. The kept axis has length 1, so you can subtract or divide the summary back into the whole table without reshaping.",
      "steps": [
        "Make table = np.array([[2.0, 4.0, 6.0], [6.0, 10.0, 14.0]]).",
        "Print sum, mean, min, max and argmin along axis=0 with keepdims=True, and their shapes.",
        "Subtract the kept column means from table and print the centred table."
      ],
      "code": "import numpy as np\ntable = np.array([[2.0, 4.0, 6.0], [6.0, 10.0, 14.0]])\nbeams = table.sum(axis=0, keepdims=True)\naverage = table.mean(axis=0, keepdims=True)\nsmallest = table.min(axis=0, keepdims=True)\nlargest = table.max(axis=0, keepdims=True)\nwhere_small = table.argmin(axis=0, keepdims=True)\nprint(\"sum keepdims:\", beams, beams.shape)\nprint(\"mean keepdims:\", average, average.shape)\nprint(\"min keepdims:\", smallest, smallest.shape)\nprint(\"max keepdims:\", largest, largest.shape)\nprint(\"argmin keepdims:\", where_small, where_small.shape)\nprint(\"centred:\")\nprint(table - average)",
      "tip": "Each keepdims result has shape (1, 3), so it broadcasts across both rows of the table. Without keepdims the shape would be (3,) and centring would line up along columns instead.",
      "output": "sum keepdims: [[ 8. 14. 20.]] (1, 3)\nmean keepdims: [[ 4.  7. 10.]] (1, 3)\nmin keepdims: [[2. 4. 6.]] (1, 3)\nmax keepdims: [[ 6. 10. 14.]] (1, 3)\nargmin keepdims: [[0 0 0]] (1, 3)\ncentred:\n[[-2. -3. -4.]\n [ 2.  3.  4.]]"
    },
    "task": "Make {{v:grades}} from the rows {{s:\"[1.0, 3.0, 5.0]\"}} and {{s:\"[7.0, 9.0, 11.0]\"}}. Print the sum, mean, min, max and argmin down the columns with {{v:keepdims}} set to {{s:\"True\"}}, each with its shape. Then subtract the kept column mean from {{v:grades}} and print the centred grades: {{out:sum keepdims: [[ 8. 12. 16.]] (1, 3)\\nmean keepdims: [[4. 6. 8.]] (1, 3)\\nmin keepdims: [[1. 3. 5.]] (1, 3)\\nmax keepdims: [[ 7. 9. 11.]] (1, 3)\\nargmin keepdims: [[0 0 0]] (1, 3)\\ncentred:\\n[[-3. -3. -3.]\\n[ 3. 3. 3.]]}}",
    "expected": "sum keepdims: [[ 8. 12. 16.]] (1, 3)\nmean keepdims: [[4. 6. 8.]] (1, 3)\nmin keepdims: [[1. 3. 5.]] (1, 3)\nmax keepdims: [[ 7. 9. 11.]] (1, 3)\nargmin keepdims: [[0 0 0]] (1, 3)\ncentred:\n[[-3. -3. -3.]\n[ 3. 3. 3.]]",
    "hint": "Add keepdims=True to every reduction along axis=0. Every result keeps shape (1, 3).",
    "require": {
      "re": /keepdims\s*=\s*True/,
      "message": "Print all five keepdims reductions with their shapes, then subtract the kept mean from the table."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "masks pick values",
    "ref": {
      "title": "masks",
      "text": "A comparison on an array returns a True or False mask with the same shape. Putting the mask inside the brackets picks only the values where it is True.",
      "code": "mask = nums > 5\npicked = nums[mask]\ncount = mask.sum()",
      "line": "A comparison on an array returns a True or False mask with the same shape"
    },
    "lesson": {
      "lead": "A mask is a True/False array. It lets you pick or count a group of values without a loop. True values are kept when you index with the mask.",
      "steps": [
        "Make nums = np.array([4, 9, 2, 7, 5, 12]).",
        "Set mask = nums > 5 and print it.",
        "Print nums[mask] and the count as an integer."
      ],
      "code": "import numpy as np\nnums = np.array([4, 9, 2, 7, 5, 12])\nmask = nums > 5\nprint(\"mask:\", mask)\npicked = nums[mask]\nprint(\"picked:\", picked)\nprint(\"count:\", int(mask.sum()))",
      "tip": "The mask has True at 9, 7 and 12. nums[mask] keeps only those three values. True counts as 1 in sum, so mask.sum() gives the count.",
      "output": "mask: [False  True False  True False  True]\npicked: [ 9  7 12]\ncount: 3"
    },
    "task": "Make {{v:ages}} from {{s:\"[3, 8, 1, 10, 6, 15]\"}}. Make a mask for values greater than {{n:6}}, pick the matching values, and print the mask, picked values and count: {{out:mask: [false true false true false true]\\npicked: [ 8 10 15]\\ncount: 3}}",
    "expected": "mask: [false true false true false true]\npicked: [ 8 10 15]\ncount: 3",
    "hint": "Write mask = ages > 6, then use ages[mask] and int(mask.sum()).",
    "require": {
      "re": /\.sum\s*\(/,
      "message": "Build the mask, pick the matching values and print the mask, picked values and count."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "combine masks and count matches",
    "ref": {
      "title": "combine masks",
      "text": "Use & for and, | for or, and ~ for not on masks. Put brackets around each comparison.",
      "code": "both = (nums > 4) & (nums < 10)\neither = (nums < 3) | (nums > 10)\ncount = both.sum()",
      "line": "Use & for and, | for or, and ~ for not on masks"
    },
    "lesson": {
      "lead": "Each comparison makes its own mask. Join masks with &, | and ~ to ask more exact questions. np.sum(~mask) counts the places that do not match.",
      "steps": [
        "Make nums = np.array([4, 9, 2, 7, 5, 12]).",
        "Build both = (nums > 4) & (nums < 10) and either = (nums < 3) | (nums > 10).",
        "Print nums[both], the count of both, nums[either] and the count of not both."
      ],
      "code": "import numpy as np\nnums = np.array([4, 9, 2, 7, 5, 12])\nboth = (nums > 4) & (nums < 10)\neither = (nums < 3) | (nums > 10)\nprint(\"between 4 and 10:\", nums[both])\nprint(\"count between:\", int(both.sum()))\nprint(\"outside:\", nums[either])\nprint(\"not between count:\", int(np.sum(~both)))",
      "tip": "Use brackets around each comparison, then join them with & or |. ~both flips True and False, so sum(~both) counts the values outside the between range.",
      "output": "between 4 and 10: [9 7 5]\ncount between: 3\noutside: [ 2 12]\nnot between count: 3"
    },
    "task": "Make {{v:rates}} from {{s:\"[1, 6, 9, 15, 4, 11]\"}}. Build one mask for values from {{n:5}} to {{n:10}} inclusive, and one for values below {{n:3}} or above {{n:12}}. Print the values in the first mask and its count, the values in the second mask, and the count not in the first mask: {{out:between: [6 9]\\nbetween count: 2\\noutside: [ 1 15]\\nnot between count: 4}}",
    "expected": "between: [6 9]\nbetween count: 2\noutside: [ 1 15]\nnot between count: 4",
    "hint": "Join comparisons with & and |, put brackets around each comparison, and use np.sum(~between) for values outside the first mask.",
    "require": {
      "re": /[&|]/,
      "message": "Build two combined masks, pick values and print their counts including the not mask."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "where replaces values without a loop",
    "ref": {
      "title": "np.where",
      "text": "where(condition, value_if_true, value_if_false) builds a new array. It chooses from the second value where the mask is True and from the third where it is False.",
      "code": "clipped = np.where(nums < 0, 0, nums)\nlabel = np.where(nums >= 5, \"high\", \"low\")",
      "line": "Where(condition, value_if_true, value_if_false) builds a new array"
    },
    "lesson": {
      "lead": "np.where is a whole-array if/else. It returns a new array of the same shape, picking one value for True places and another for False places.",
      "steps": [
        "Make nums = np.array([-3, 5, -1, 8, 0]).",
        "Use np.where to replace negative values with 0.",
        "Use np.where again to label values 5 or more as high and the rest as low.",
        "Print the original, the clipped array, the labels and how many values changed."
      ],
      "code": "import numpy as np\nnums = np.array([-3, 5, -1, 8, 0])\nclipped = np.where(nums < 0, 0, nums)\nlabel = np.where(nums >= 5, \"high\", \"low\")\nprint(\"original:\", nums)\nprint(\"no negatives:\", clipped)\nprint(\"labels:\", label)\nprint(\"changed:\", int((nums < 0).sum()))",
      "tip": "np.where leaves the original alone and builds a new array. The mask nums < 0 finds the values that changed. The second np.where chooses between two text labels.",
      "output": "original: [-3  5 -1  8  0]\nno negatives: [0 5 0 8 0]\nlabels: ['low' 'high' 'low' 'high' 'low']\nchanged: 2"
    },
    "task": "Make {{v:loads}} from {{s:\"[2, -4, 7, -1, 9]\"}}. Use {{fn:np.where}} to replace negative values with {{n:0}} in {{v:clipped}}, and to label values of {{n:5}} or more as {{s:\"big\"}} and the rest as {{s:\"small\"}} in {{v:label}}. Print the original, clipped values, labels and how many values changed: {{out:original: [ 2 -4 7 -1 9]\\nno negatives: [2 0 7 0 9]\\nlabels: ['small' 'small' 'big' 'small' 'big']\\nchanged: 2}}",
    "expected": "original: [ 2 -4 7 -1 9]\nno negatives: [2 0 7 0 9]\nlabels: ['small' 'small' 'big' 'small' 'big']\nchanged: 2",
    "hint": "Use np.where(loads < 0, 0, loads) and np.where(loads >= 5, \"big\", \"small\"). Count negatives with (loads < 0).sum().",
    "require": {
      "re": /np\.where\s*\(/,
      "message": "Use np.where to clip negatives and to label values, then print both results and the changed count."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your scores, mask and fill",
    "intro": "No new words. Pick your own six scores, set a passing mark and clean low values.",
    "task": "Set {{v:score_values}} = [{{n:8}}, {{n:14}}, {{n:6}}, {{n:20}}, {{n:11}}, {{n:17}}], {{v:threshold}} = {{n:10}} and {{v:keepdims}} = {{s:\"True\"}}. Make scores with {{fn:np.array}}(score_values). Print {{s:\"sum:\"}} and the mean rounded to two places on one line, then {{s:\"min:\"}} and max on one line, then {{s:\"argmax:\"}}. Make passing = scores >= threshold and print the passing values and their count. Replace scores below threshold with {{n:0}} using {{fn:np.where}} and print the result, then print the shape of the mean with keepdims set to keepdims. Output: {{out:sum: 76 mean: 12.67\\nmin: 6 max: 20\\nargmax: 3\\npassing: [14 20 11 17]\\npassing count: 4\\ncleaned: [ 0 14  0 20 11 17]\\nmean shape with keepdims: (1,)}}",
    "expected": "sum: 76 mean: 12.67\nmin: 6 max: 20\nargmax: 3\npassing: [14 20 11 17]\npassing count: 4\ncleaned: [ 0 14  0 20 11 17]\nmean shape with keepdims: (1,)",
    "require": {
      "re": /(?=[\s\S]*\bscore_values\s*=)(?=[\s\S]*\bthreshold\s*=)(?=[\s\S]*\bkeepdims\s*=)(?=[\s\S]*np\.array\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*keepdims\s*=\s*keepdims)(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.argmax\s*\(\s*\))(?=[\s\S]*\.sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use a passing mask, np.where to replace low scores, mean(keepdims=True), and print the sum, mean, min, max, argmax and passing values."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "argsort gives the order",
    "ref": {
      "title": "argsort",
      "text": "argsort returns the indices that sort an array. It does not rearrange the values itself.",
      "code": "order = np.argsort(scores)\nsorted_scores = scores[order]",
      "line": "Argsort returns the indices that sort an array"
    },
    "lesson": {
      "lead": "argsort answers where each value belongs in sorted order. It is the index list. You use that list to reorder scores or any matching list of names.",
      "steps": [
        "Make scores = np.array([40, 10, 30, 20]).",
        "Set order = np.argsort(scores).",
        "Print scores, order and scores[order]."
      ],
      "code": "import numpy as np\nscores = np.array([40, 10, 30, 20])\norder = np.argsort(scores)\nprint(\"scores:\", scores)\nprint(\"order:\", order)\nprint(\"sorted:\", scores[order])",
      "tip": "The smallest value is 10 at index 1, so order starts with 1. Indexing scores with order puts the values in order without changing the original.",
      "output": "scores: [40 10 30 20]\norder: [1 3 2 0]\nsorted: [10 20 30 40]"
    },
    "task": "Make {{v:scores}} from {{s:\"[7, 3, 9, 1, 5]\"}}. Use {{fn:np.argsort}} to get {{v:order}}, then print the scores, the order and the sorted values: {{out:scores: [7 3 9 1 5]\\norder: [3 1 4 0 2]\\nsorted: [1 3 5 7 9]}}",
    "expected": "scores: [7 3 9 1 5]\norder: [3 1 4 0 2]\nsorted: [1 3 5 7 9]",
    "hint": "The smallest value is 1 at index 3, so order starts with 3. Use scores[order] for the sorted values.",
    "require": {
      "re": /argsort\s*\(/,
      "message": "Use argsort, print the index order and reorder the scores."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "take the top n with argsort",
    "ref": {
      "title": "top n with argsort",
      "text": "argsort sorts from small to large. Add [::-1] to reverse the order and get the largest first.",
      "code": "order = np.argsort(scores)[::-1]\ntop2 = order[:2]\nprint(names[top2])",
      "line": "Argsort sorts from small to large"
    },
    "lesson": {
      "lead": "To take the top n, sort the index order from largest to smallest and slice the first n indices. Use that one order list on every array that belongs together.",
      "steps": [
        "Make names with four names and scores with four numbers.",
        "Set order = np.argsort(scores)[::-1] and top2 = order[:2].",
        "Print top2, names[top2] and scores[top2]."
      ],
      "code": "import numpy as np\nnames = np.array([\"ada\", \"ben\", \"cam\", \"dee\"])\nscores = np.array([81, 95, 74, 88])\norder = np.argsort(scores)[::-1]\ntop2 = order[:2]\nprint(\"top order:\", top2)\nprint(\"top names:\", names[top2])\nprint(\"top scores:\", scores[top2])",
      "tip": "The reversed order puts the highest score first. top2 holds two indices. Using those same indices on names and scores keeps each name with its score.",
      "output": "top order: [1 3]\ntop names: ['ben' 'dee']\ntop scores: [95 88]"
    },
    "task": "Set {{v:name_values}} = [{{s:\"amy\"}}, {{s:\"bob\"}}, {{s:\"cal\"}}, {{s:\"dan\"}}], {{v:score_values}} = [{{n:70}}, {{n:90}}, {{n:60}}, {{n:85}}] and {{v:top_n}} = {{n:3}}. Make names and scores with {{fn:np.array}}. Use {{fn:np.argsort}} with reversing to pick the top names and top scores, then print {{s:\"top names:\"}} and {{s:\"top scores:\"}}. Output: {{out:top names: ['bob' 'dan' 'amy']\\ntop scores: [90 85 70]}}",
    "expected": "top names: ['bob' 'dan' 'amy']\ntop scores: [90 85 70]",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bname_values\s*=)(?=[\s\S]*\bscore_values\s*=)(?=[\s\S]*\btop_n\s*=)(?=[\s\S]*np\.array\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*\[::-1\])(?=[\s\S]*print\s*\()/,
      "message": "Sort the scores from high to low with argsort and reversing, take the top names and scores and print them."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "vstack and hstack stack arrays",
    "ref": {
      "title": "vstack and hstack",
      "text": "vstack stacks arrays one above another, so the row count grows. hstack places arrays side by side along the last axis.",
      "code": "np.vstack([a, b])\nnp.hstack([a, b])",
      "line": "Vstack stacks arrays one above another, so the row count grows"
    },
    "lesson": {
      "lead": "vstack means vertical stacking: rows on top of rows. hstack means horizontal stacking: values joined side by side. Read the result shape to check which one you got.",
      "steps": [
        "Make a = np.array([1, 2, 3]) and b = np.array([4, 5, 6]).",
        "Print np.vstack([a, b]) and its shape.",
        "Print np.hstack([a, b]) and its shape."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nvertical = np.vstack([a, b])\nhorizontal = np.hstack([a, b])\nprint(\"vstack shape:\", vertical.shape)\nprint(vertical)\nprint(\"hstack shape:\", horizontal.shape)\nprint(horizontal)",
      "tip": "vstack turned two flat rows into a (2, 3) table. hstack joined them into one flat array of shape (6,).",
      "output": "vstack shape: (2, 3)\n[[1 2 3]\n [4 5 6]]\nhstack shape: (6,)\n[1 2 3 4 5 6]"
    },
    "task": "Make {{v:a}} from {{s:\"[10, 20]\"}} and {{v:doses}} from {{s:\"[30, 40]\"}}. Stack them vertically with {{fn:np.vstack}} and horizontally with {{fn:np.hstack}}, and print both shapes and both arrays: {{out:vstack shape: (2, 2)\\n[[10 20]\\n[30 40]]\\nhstack shape: (4,)\\n[10 20 30 40]}}",
    "expected": "vstack shape: (2, 2)\n[[10 20]\n[30 40]]\nhstack shape: (4,)\n[10 20 30 40]",
    "hint": "vstack gives shape (2, 2) and hstack gives shape (4,).",
    "require": {
      "re": /(?=[\s\S]*vstack\s*\()(?=[\s\S]*hstack\s*\()/,
      "message": "Stack the two small arrays vertically and horizontally and print both shapes and arrays."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "column_stack builds columns from 1D arrays",
    "ref": {
      "title": "column_stack",
      "text": "column_stack takes one-dimensional arrays and puts each one into its own column. Two arrays of length 3 become a table with shape (3, 2).",
      "code": "table = np.column_stack([ids, scores])\ntable[:, 0]",
      "line": "Column_stack takes one-dimensional arrays and puts each one into its own column"
    },
    "lesson": {
      "lead": "vstack stacks whole rows, while column_stack treats each input as a column. Use column_stack when separate lists belong side by side as fields of one row.",
      "steps": [
        "Make ids = np.array([1, 2, 3]) and scores = np.array([90, 85, 77]).",
        "Set table = np.column_stack([ids, scores]).",
        "Print the shape, the table and each column."
      ],
      "code": "import numpy as np\nids = np.array([1, 2, 3])\nscores = np.array([90, 85, 77])\ntable = np.column_stack([ids, scores])\nprint(\"shape:\", table.shape)\nprint(table)\nprint(\"first column:\", table[:, 0])\nprint(\"second column:\", table[:, 1])",
      "tip": "Each input array becomes one column, so the table has shape (3, 2). table[:, 0] reads the first column and table[:, 1] reads the second.",
      "output": "shape: (3, 2)\n[[ 1 90]\n [ 2 85]\n [ 3 77]]\nfirst column: [1 2 3]\nsecond column: [90 85 77]"
    },
    "task": "Make {{v:ids}} from {{s:\"[101, 102, 103]\"}} and {{v:scores}} from {{s:\"[70, 80, 90]\"}}. Put them side by side as columns with {{fn:np.column_stack}} in {{v:table}}. Print its shape, the table, the first column and the second column: {{out:shape: (3, 2)\\n[[101 70]\\n[102 80]\\n[103 90]]\\nfirst column: [101 102 103]\\nsecond column: [70 80 90]}}",
    "expected": "shape: (3, 2)\n[[101 70]\n[102 80]\n[103 90]]\nfirst column: [101 102 103]\nsecond column: [70 80 90]",
    "hint": "Two arrays of length 3 make a table of shape (3, 2). Use table[:, 0] and table[:, 1] for its columns.",
    "require": {
      "re": /column_stack\s*\(/,
      "message": "Build a two-column table with column_stack and print its shape, rows and columns."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a slice is a view, not a copy",
    "ref": {
      "title": "slice views",
      "text": "A basic slice like arr[1:4] returns a view. A view shares memory with the original array.",
      "code": "part = arr[1:4]\npart[0] = 99\nprint(arr)",
      "line": "A basic slice like arr[1:4] returns a view"
    },
    "lesson": {
      "lead": "Views save memory, but they are dangerous if you edit the slice by accident. A basic slice points at the same data as the original array. Use .copy() when you plan to edit the slice and keep the original safe.",
      "steps": [
        "Make arr = np.array([1, 2, 3, 4, 5]).",
        "Set part = arr[1:4] and edit part[0] = 99.",
        "Print part, arr and whether part is a view of arr."
      ],
      "code": "import numpy as np\narr = np.array([1, 2, 3, 4, 5])\npart = arr[1:4]\npart[0] = 99\nprint(\"part:\", part)\nprint(\"arr after editing part:\", arr)\nprint(\"part is a view:\", part.base is arr)",
      "tip": "Editing part changed arr too. part.base is arr prints True because the slice shares arr's memory. A basic slice is a window into the same data.",
      "output": "part: [99  3  4]\narr after editing part: [ 1 99  3  4  5]\npart is a view: True"
    },
    "task": "Set {{v:count}} to {{n:10}} and make {{v:offsets}} with {{fn:np.arange}} from {{n:0}} to {{v:count}}. Take the slice {{v:part}} from index {{n:2}} up to {{n:5}}, then set index {{n:1}} of {{v:part}} to {{n:99}}. Print the slice, the full array after the edit, whether the slice is a view and the array sum: {{out:part: [ 2 99 4]\narr after editing part: [ 0 1 2 99 4 5 6 7 8 9]\npart is a view: true\narr sum: 141}}",
    "expected": "part: [ 2 99 4]\narr after editing part: [ 0 1 2 99 4 5 6 7 8 9]\npart is a view: true\narr sum: 141",
    "hint": "The slice starts at index 2, so part[1] is offsets[3]. Editing it changes offsets and the sum grows by 96.",
    "require": {
      "re": /(?=[\s\S]*\bcount\s*=\s*10)(?=[\s\S]*np\.arange\s*\([^)]*count)(?=[\s\S]*offsets\s*\[\s*2\s*:\s*5\s*\])(?=[\s\S]*\b99\b)(?=[\s\S]*shares_memory\s*\(|\.base\b)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set count, make offsets with np.arange, slice offsets[2:5], edit one value through the view, print both arrays, the view check and the sum."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your names, argsort and stacks",
    "intro": "No new words. Rank your own names and scores, stack arrays and edit a slice view.",
    "task": "Set {{v:name_values}} = [{{s:\"ada\"}}, {{s:\"ben\"}}, {{s:\"cam\"}}, {{s:\"dee\"}}], {{v:score_values}} = [{{n:81}}, {{n:95}}, {{n:74}}, {{n:88}}] and {{v:id_values}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]. Make names, scores and ids with {{fn:np.array}}. Sort with {{fn:np.argsort}} from high to low and print the top two names and top two scores with labels {{s:\"top names:\"}} and {{s:\"top scores:\"}}. Build table from ids beside scores with {{fn:np.column_stack}}, print {{s:\"table shape:\"}} and values, print the shape of {{fn:np.vstack}} of names above names with label {{s:\"vstack shape:\"}}, and print {{fn:np.hstack}} of the first two ids and first two scores with label {{s:\"hstack:\"}}. Make part the slice of scores from index {{n:1}} up to {{n:3}}, set its first value to {{n:100}}, print {{s:\"scores after edit:\"}} with scores and {{s:\"part is a view:\"}} with whether part is a view of scores. Output: {{out:top names: ['ben' 'dee']\\ntop scores: [95 88]\\ntable shape: (4, 2)\\n[[ 1 81]\\n [ 2 95]\\n [ 3 74]\\n [ 4 88]]\\nvstack shape: (2, 4)\\nhstack: [ 1  2 81 95]\\nscores after edit: [ 81 100  74  88]\\npart is a view: true}}",
    "expected": "top names: ['ben' 'dee']\ntop scores: [95 88]\ntable shape: (4, 2)\n[[ 1 81]\n [ 2 95]\n [ 3 74]\n [ 4 88]]\nvstack shape: (2, 4)\nhstack: [ 1  2 81 95]\nscores after edit: [ 81 100  74  88]\npart is a view: true",
    "require": {
      "re": /(?=[\s\S]*\bname_values\s*=)(?=[\s\S]*\bscore_values\s*=)(?=[\s\S]*\bid_values\s*=)(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*\[::-1\])(?=[\s\S]*np\.column_stack\s*\()(?=[\s\S]*np\.vstack\s*\()(?=[\s\S]*np\.hstack\s*\()(?=[\s\S]*\.base\b)(?=[\s\S]*print\s*\()/,
      "message": "Rank with argsort, stack with column_stack, vstack and hstack, then slice and edit the view and print the results."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "copy a slice before you edit it",
    "ref": {
      "title": "copy a slice",
      "text": "copy() on a slice makes a separate array with its own memory. Editing the copy leaves the original unchanged.",
      "code": "part = arr[1:4].copy()\npart[0] = 99\nprint(np.shares_memory(arr, part))",
      "line": "Copy() on a slice makes a separate array with its own memory"
    },
    "lesson": {
      "lead": "When you want to change a slice and keep the original safe, add .copy(). The copy takes extra memory, but editing it cannot damage the original array.",
      "steps": [
        "Make arr = np.array([1, 2, 3, 4, 5]).",
        "Set part = arr[1:4].copy() and edit part[0] = 99.",
        "Print part, arr, whether part is a view of arr and whether they share memory."
      ],
      "code": "import numpy as np\narr = np.array([1, 2, 3, 4, 5])\npart = arr[1:4].copy()\npart[0] = 99\nprint(\"part:\", part)\nprint(\"arr stays:\", arr)\nprint(\"part is a view:\", part.base is arr)\nprint(\"shares memory:\", np.shares_memory(arr, part))",
      "tip": "With .copy(), each array has its own memory. part is a view prints False and shares memory prints False. arr keeps its original values.",
      "output": "part: [99  3  4]\narr stays: [1 2 3 4 5]\npart is a view: False\nshares memory: False"
    },
    "task": "Set {{v:count}} to {{n:6}} and make {{v:shifts}} with {{fn:np.arange}} from {{n:0}} to {{v:count}}. Copy the slice from index {{n:2}} up to {{n:5}} into {{v:part}}, then set every value in {{v:part}} to {{n:0}}. Print the copy, the original array, whether the copy is a view and whether they share memory with {{fn:np.shares_memory}}: {{out:part: [0 0 0]\narr stays: [0 1 2 3 4 5]\npart is a view: false\nshares memory: false}}",
    "expected": "part: [0 0 0]\narr stays: [0 1 2 3 4 5]\npart is a view: false\nshares memory: false",
    "hint": "Calling .copy() creates separate memory. arr stays [0, 1, 2, 3, 4, 5] while part becomes three zeros.",
    "require": {
      "re": /(?=[\s\S]*\bcount\s*=\s*6)(?=[\s\S]*np\.arange\s*\([^)]*count)(?=[\s\S]*\.copy\s*\(\s*\))(?=[\s\S]*shares_memory\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set count, copy the slice, edit the copy, and print the check with np.shares_memory that the two arrays are separate."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "NaN means a missing value",
    "ref": {
      "title": "NaN",
      "text": "NaN means not a number. It marks a missing or undefined value.",
      "code": "mask = np.isnan(prices)\ncount = mask.sum()",
      "line": "NaN means not a number"
    },
    "lesson": {
      "lead": "NaN stands for a value that is not available or not valid. NumPy has special functions to find and count NaN values before you use the data.",
      "steps": [
        "Make prices = np.array([2.0, np.nan, 4.0, np.nan, 6.0]).",
        "Find missing places with np.isnan(prices) and count them.",
        "Make a NaN from np.divide(0.0, 0.0) inside np.errstate, and print the first clean value."
      ],
      "code": "import numpy as np\nprices = np.array([2.0, np.nan, 4.0, np.nan, 6.0])\nmask = np.isnan(prices)\nprint(\"prices:\", prices)\nprint(\"missing mask:\", mask)\nprint(\"missing count:\", int(mask.sum()))\nwith np.errstate(invalid=\"ignore\", divide=\"ignore\"):\n    bad = np.divide(0.0, 0.0)\nprint(\"0 / 0 is NaN:\", bool(np.isnan(bad)))\nprint(\"first clean value:\", prices[~mask][0])",
      "tip": "np.isnan turns each NaN into True. The count is 2. Dividing 0.0 by 0.0 gives NaN, and ~mask picks the clean values.",
      "output": "prices: [ 2. nan  4. nan  6.]\nmissing mask: [False  True False  True False]\nmissing count: 2\n0 / 0 is NaN: True\nfirst clean value: 2.0"
    },
    "task": "Set {{v:weights_values}} to {{n:1.5}}, {{v:np.nan}}, {{n:3.0}} and {{v:np.nan}} and make {{v:weights}} with {{fn:np.array}} using type {{v:float}}. Find missing values with {{fn:np.isnan}} and print the array, the mask and the missing count. Use {{fn:np.errstate}} to divide {{n:0.0}} by {{n:0.0}}, print whether the result is NaN, then print the first clean value: {{out:weights: [1.5 nan 3. nan]\nmissing mask: [false true false true]\nmissing count: 2\n0 / 0 is nan: true\nfirst clean value: 1.5}}",
    "expected": "weights: [1.5 nan 3. nan]\nmissing mask: [false true false true]\nmissing count: 2\n0 / 0 is nan: true\nfirst clean value: 1.5",
    "hint": "The mask is True at positions 1 and 3. weights[~mask] keeps 1.5 and 3.0, so the first clean value is 1.5.",
    "require": {
      "re": /(?=[\s\S]*\bweights_values\s*=\s*\[)(?=[\s\S]*np\.isnan\s*\()(?=[\s\S]*np\.errstate\s*\()(?=[\s\S]*np\.divide\s*\(|\/\s*0)(?=[\s\S]*print\s*\()/,
      "message": "Store the values in weights_values, find and count the NaN values with np.isnan, use np.errstate and np.divide for 0 / 0, and print the first clean value."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "how a NaN poisons a sum",
    "ref": {
      "title": "NaN poisons a sum",
      "text": "Most NumPy reductions propagate NaN. If even one value is NaN, sum returns NaN, and so do mean and min.",
      "code": "my_levels = prices.sum()\nclean = prices[~np.isnan(prices)]",
      "line": "Most NumPy reductions propagate NaN"
    },
    "lesson": {
      "lead": "NaN is contagious in ordinary reductions: one missing value turns the whole sum into NaN. Use a mask to clean the values or a nan-safe function when NaN should be ignored.",
      "steps": [
        "Make prices = np.array([2.0, np.nan, 4.0, 6.0]).",
        "Print prices.sum() and whether it is NaN.",
        "Keep clean = prices[~np.isnan(prices)] and print the clean sum and count."
      ],
      "code": "import numpy as np\nprices = np.array([2.0, np.nan, 4.0, 6.0])\nmy_temperatures = prices.sum()\nclean = prices[~np.isnan(prices)]\nprint(\"raw sum is NaN:\", bool(np.isnan(my_temperatures)))\nprint(\"raw sum:\", my_temperatures)\nprint(\"clean sum:\", clean.sum())\nprint(\"clean count:\", clean.size)",
      "tip": "The ordinary sum returns nan because one value is nan. The mask keeps 2.0, 4.0 and 6.0, so the clean sum is 12.0 and the count is 3.",
      "output": "raw sum is NaN: True\nraw sum: nan\nclean sum: 12.0\nclean count: 3"
    },
    "task": "Set {{v:gains_values}} to {{n:5.0}}, {{v:np.nan}}, {{n:7.0}} and {{n:8.0}} and make {{v:gains}} with {{fn:np.array}} using type {{v:float}}. Show that the raw sum is NaN, then remove the missing values with a mask and print the clean sum and count: {{out:raw sum is nan: true\nraw sum: nan\nclean sum: 20.0\nclean count: 3}}",
    "expected": "raw sum is nan: true\nraw sum: nan\nclean sum: 20.0\nclean count: 3",
    "hint": "The clean values are 5.0, 7.0 and 8.0. Their sum is 20.0 and there are 3 clean values.",
    "require": {
      "re": /(?=[\s\S]*\bgains_values\s*=\s*\[)(?=[\s\S]*isnan)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the values in gains_values, show the poisoned raw sum, then remove NaN with a mask and print the clean sum and count."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "nanmean and nanmin skip missing values",
    "ref": {
      "title": "nanmean and nanmin",
      "text": "nanmean ignores NaN values when it computes the mean. nanmax ignore NaN too.",
      "code": "np.nanmean(prices)\nnp.nanmin(prices)",
      "line": "Nanmean ignores NaN values when it computes the mean"
    },
    "lesson": {
      "lead": "The nan-safe functions skip NaN inside the reduction. Use them when missing values should be left out of the summary. Check the result still makes sense when every value is NaN.",
      "steps": [
        "Make prices = np.array([2.0, np.nan, 4.0, np.nan, 6.0]).",
        "Print np.nanmean, np.nanmin and np.nanmax of prices.",
        "Compare the nanmean with the mean of the masked clean values."
      ],
      "code": "import numpy as np\nprices = np.array([2.0, np.nan, 4.0, np.nan, 6.0])\nprint(\"nanmean:\", np.nanmean(prices))\nprint(\"nanmin:\", np.nanmin(prices))\nprint(\"nanmax:\", np.nanmax(prices))\nprint(\"clean mean:\", np.mean(prices[~np.isnan(prices)]))",
      "tip": "The clean values are 2.0, 4.0 and 6.0. Their mean is 4.0, their smallest is 2.0 and their largest is 6.0. The nan-safe functions skip both NaN values.",
      "output": "nanmean: 4.0\nnanmin: 2.0\nnanmax: 6.0\nclean mean: 4.0"
    },
    "task": "Set {{v:drops_values}} to {{n:1.0}}, {{v:np.nan}}, {{n:5.0}} and {{n:9.0}} and make {{v:drops}} with {{fn:np.array}} using type {{v:float}}. Print the NaN-safe mean, minimum and maximum with {{fn:np.nanmean}}, {{fn:np.nanmin}} and {{fn:np.nanmax}}, then print the mean after removing NaN with a mask: {{out:nanmean: 5.0\nnanmin: 1.0\nnanmax: 9.0\nclean mean: 5.0}}",
    "expected": "nanmean: 5.0\nnanmin: 1.0\nnanmax: 9.0\nclean mean: 5.0",
    "hint": "The clean values are 1.0, 5.0 and 9.0. Their mean is 5.0, min is 1.0 and max is 9.0.",
    "require": {
      "re": /(?=[\s\S]*\bdrops_values\s*=\s*\[)(?=[\s\S]*nanmean\s*\()(?=[\s\S]*nanmin\s*\()(?=[\s\S]*nanmax\s*\()(?=[\s\S]*isnan\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the values in drops_values, print nanmean, nanmin and nanmax, then compare with the masked clean mean."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "fixed seed gives repeatable random numbers",
    "ref": {
      "title": "fixed seed",
      "text": "default_rng(seed) makes a random generator with a fixed start. Two generators with the same seed produce the same values in the same order.",
      "code": "rng1 = np.random.default_rng(7)\na = rng1.random(3)\nrng2 = np.random.default_rng(7)\nb = rng2.random(3)",
      "line": "Default_rng(seed) makes a random generator with a fixed start"
    },
    "lesson": {
      "lead": "Random numbers are fine when they can be repeated. Set a seed so your lessons, tests and results stay the same on every run.",
      "steps": [
        "Make rng1 = np.random.default_rng(7) and draw a = rng1.random(3).",
        "Make a second generator with seed 7 and draw b = rng2.random(3).",
        "Print both rounded draws, whether they match, and two picks from a seeded choice."
      ],
      "code": "import numpy as np\nrng1 = np.random.default_rng(7)\na = rng1.random(3)\nrng2 = np.random.default_rng(7)\nb = rng2.random(3)\nrng3 = np.random.default_rng(7)\npicks = rng3.choice([10, 20, 30, 40], size=2)\nprint(\"first draw:\", a.round(3))\nprint(\"same seed again:\", b.round(3))\nprint(\"draws match:\", np.array_equal(a, b))\nprint(\"picked:\", picks)",
      "tip": "Both generators started at seed 7, so they produce the same three numbers. np.array_equal checks that every value matches.",
      "output": "first draw: [0.625 0.897 0.776]\nsame seed again: [0.625 0.897 0.776]\ndraws match: True\npicked: [40 30]"
    },
    "task": "Set {{v:seed}} to {{n:42}} and use {{fn:np.random.default_rng}} with {{v:seed}} to draw two random values twice and check that the draws match. Use a new generator {{v:rng}} with {{v:seed}} and {{fn:rng.choice}} to pick three colours from {{s:\"crimson\"}}, {{s:\"indigo\"}} and {{s:\"green\"}}. Print the first draw, the repeat draw, whether they match and the picked colours: {{out:first draw: [0.774 0.439]\nrepeat draw: [0.774 0.439]\ndraws match: true\npicked: ['crimson' 'green' 'indigo']}}",
    "expected": "first draw: [0.774 0.439]\nrepeat draw: [0.774 0.439]\ndraws match: true\npicked: ['crimson' 'green' 'indigo']",
    "hint": "Both random(2) calls use a fresh default_rng(42), so the draws match. The choice call also starts from seed 42.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*42)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\.choice\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set seed, draw twice with default_rng(seed), check they match, and draw a seeded choice of three colours."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your nans and seeded draw",
    "intro": "No new words. Pick an array with NaN cells, copy clean values and repeat a seeded draw.",
    "task": "Set {{v:raw_values}} = [{{n:4.0}}, {{n:0.0}}, {{n:9.0}}, {{n:0.0}}, {{n:2.0}}], {{v:nan_index1}} = {{n:1}}, {{v:nan_index2}} = {{n:3}}, {{v:clean_first}} = {{n:1.0}}, {{v:choices}} = [{{n:10}}, {{n:20}}, {{n:30}}, {{n:40}}, {{n:50}}] and {{v:seed}} = {{n:7}}. Make raw = {{fn:np.array}}(raw_values, dtype=float) and set raw[nan_index1] and raw[nan_index2] to {{fn:np.nan}}. Copy the values that are not NaN into clean with {{fn:copy}} and set its first value to clean_first. Print {{s:\"clean:\"}} with clean, print whether raw still has NaN with label {{s:\"raw has nan:\"}}, and print the NaN-safe mean and minimum of raw with labels {{s:\"nanmean:\"}} and {{s:\"nanmin:\"}}. Draw three values from choices with {{fn:np.random.default_rng}} and seed, print {{s:\"draw:\"}} with the draw, then repeat with the same seed and print {{s:\"same draw:\"}} with whether the draws match. Output: {{out:clean: [1. 9. 2.]\\nraw has nan: true\\nnanmean: 5.0\\nnanmin: 2.0\\ndraw: [50 40 40]\\nsame draw: true}}",
    "expected": "clean: [1. 9. 2.]\nraw has nan: true\nnanmean: 5.0\nnanmin: 2.0\ndraw: [50 40 40]\nsame draw: true",
    "require": {
      "re": /(?=[\s\S]*\braw_values\s*=)(?=[\s\S]*\bnan_index1\s*=)(?=[\s\S]*\bnan_index2\s*=)(?=[\s\S]*\bclean_first\s*=)(?=[\s\S]*\bchoices\s*=)(?=[\s\S]*\bseed\s*=)(?=[\s\S]*\.copy\s*\(\s*\))(?=[\s\S]*np\.nanmean\s*\()(?=[\s\S]*np\.nanmin\s*\()(?=[\s\S]*default_rng\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Copy the clean values with .copy(), keep NaN in raw, print nanmean and nanmin, and draw with default_rng."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "time a loop against an array on one small task",
    "ref": {
      "title": "timed comparison",
      "text": "perf_counter() reads a clock with high resolution. Measure the same square-and-add task two ways: a Python loop over a list, then one arr operation.",
      "code": "my_depths = time.perf_counter()\nloop_time = time.perf_counter() - my_depths\nratio = loop_time / array_time",
      "line": "Perf_counter() reads a clock with high resolution"
    },
    "lesson": {
      "lead": "This lesson measures one small task both ways to show why whole-array code is fast. The exact seconds change every run, so we print the ratio as a safe bucket. Do not assert exact wall-clock times in a lesson.",
      "steps": [
        "Make n = 1_000_000, arr = np.arange(n, dtype=np.int64) and values = arr.tolist(). Warm up with (arr * arr).sum() once.",
        "Time a Python loop that does total += value * value for every value, then time int((arr * arr).sum()).",
        "Compute ratio = loop_time / array_time and bucket = \"10+\" if ratio > 10 else \"under 10\". Print whether both totals match, the bucket as the loop / array time ratio, and whether the array is faster."
      ],
      "code": "import time\nimport numpy as np\nn = 1_000_000\narr = np.arange(n, dtype=np.int64)\nvalues = arr.tolist()\n_ = (arr * arr).sum()\nmy_widths = time.perf_counter()\ntotal = 0\nfor value in values:\n    total += value * value\nloop_time = time.perf_counter() - my_widths\nmy_widths = time.perf_counter()\nfast_total = int((arr * arr).sum())\narray_time = time.perf_counter() - my_widths\nratio = loop_time / array_time\nbucket = \"10+\" if ratio > 10 else \"under 10\"\nprint(\"same total:\", total == fast_total)\nprint(\"loop / array time ratio:\", bucket)\nprint(\"array is faster:\", ratio > 1)",
      "tip": "Both ways give the same total. The array finishes far faster, so the loop / array time ratio is over 10. The printed bucket stays steady even when exact seconds move.",
      "output": "same total: True\nloop / array time ratio: 10+\narray is faster: True"
    },
    "task": "Set {{v:n}} = {{n:500000}} and {{v:ratio_limit}} = {{n:10}} and time a Python loop that adds the squares of the values from {{n:1}} to n against one array sum on the same values. Print whether both totals match, the ratio bucket and whether the array is faster. Use {{s:\"10+\"}} when the loop takes more than ratio_limit times longer, otherwise {{s:\"under 10\"}}. Output: {{out:same total: true\\nloop / array time ratio: 10+\\narray is faster: true}}",
    "expected": "same total: true\nloop / array time ratio: 10+\narray is faster: true",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bn\s*=\s*\d+)(?=[\s\S]*\bratio_limit\s*=\s*\d+)(?=[\s\S]*time\.perf_counter\s*\()(?=[\s\S]*for\s+\w+\s+in\s+)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Time a Python loop and the array sum with perf_counter, compare totals, print the ratio bucket and speed check."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "array arithmetic works on every element",
    "ref": {
      "title": "array arithmetic",
      "text": "Adding, subtracting, multiplying or dividing an array by a number applies the operation to every element. Arithmetic between two arrays of the same shape works element by element.",
      "code": "a + 10\na * a\na / 2",
      "line": "Adding, subtracting, multiplying or dividing an array by a number applies the operation to…"
    },
    "lesson": {
      "lead": "Array arithmetic is vectorised: one line updates every value. The shape stays the same unless broadcasting says otherwise.",
      "steps": [
        "Make a = np.array([1, 2, 3, 4]).",
        "Print a, a + 10, a * a and a / 2.",
        "Print a + a to see element-by-element addition."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3, 4])\nprint(\"a:\", a)\nprint(\"a + 10:\", a + 10)\nprint(\"a * a:\", a * a)\nprint(\"a / 2:\", a / 2)\nprint(\"a + a:\", a + a)",
      "tip": "Each expression returns a new array of shape (4,). The original a is not changed. a / 2 uses true division and returns floats.",
      "output": "a: [1 2 3 4]\na + 10: [11 12 13 14]\na * a: [ 1  4  9 16]\na / 2: [0.5 1.  1.5 2. ]\na + a: [2 4 6 8]"
    },
    "task": "Make {{v:peaks}} from {{s:\"[2.0, 4.0, 6.0]\"}}. Print the array and the results of multiplying by {{n:2}}, adding {{n:1}}, squaring, and dividing by {{n:2}}: {{out:b: [2. 4. 6.]\\nb * 2: [ 4. 8. 12.]\\nb + 1: [3. 5. 7.]\\nb ** 2: [ 4. 16. 36.]\\nb / 2: [1. 2. 3.]}}",
    "expected": "b: [2. 4. 6.]\nb * 2: [ 4. 8. 12.]\nb + 1: [3. 5. 7.]\nb ** 2: [ 4. 16. 36.]\nb / 2: [1. 2. 3.]",
    "hint": "Each arithmetic expression updates all three values at once and returns a new array.",
    "require": {
      "re": /\*\*/,
      "message": "Print the original array and four whole-array arithmetic results."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "vectorize a scale and shift formula",
    "ref": {
      "title": "vectorized formula",
      "text": "A formula written with arrays runs on every element at once. To scale values, subtract the mean and divide by the standard deviation: (values - mean) / std.",
      "code": "scaled = (values - mean) / std",
      "line": "A formula written with arrays runs on every element at once"
    },
    "lesson": {
      "lead": "Instead of looping over values to apply a formula, write the formula once with the whole array. NumPy broadcasts the single mean and std numbers to every element.",
      "steps": [
        "Make values = np.array([2.0, 4.0, 6.0, 8.0]).",
        "Set mean = values.mean(), std = values.std() and scaled = (values - mean) / std.",
        "Print mean, std and scaled rounded to 3, then print the scaled mean and std rounded to 3."
      ],
      "code": "import numpy as np\nvalues = np.array([2.0, 4.0, 6.0, 8.0])\nmean = values.mean()\nstd = values.std()\nscaled = (values - mean) / std\nprint(\"mean:\", round(float(mean), 3), \"std:\", round(float(std), 3))\nprint(\"scaled:\", scaled.round(3))\nprint(\"scaled mean:\", round(float(scaled.mean()), 3))\nprint(\"scaled std:\", round(float(scaled.std()), 3))",
      "tip": "The formula runs on all four values without a loop. The scaled array has mean 0.0 and standard deviation 1.0, up to rounding.",
      "output": "mean: 5.0 std: 2.236\nscaled: [-1.342 -0.447  0.447  1.342]\nscaled mean: 0.0\nscaled std: 1.0"
    },
    "task": "Make {{v:waves}} from {{s:\"[10.0, 20.0, 30.0]\"}}. Scale the whole array by subtracting the mean and dividing by the standard deviation. Print the mean, standard deviation, scaled waves, scaled mean and scaled standard deviation, rounded to three places where shown: {{out:mean: 20.0 std: 8.165\\nscaled: [-1.225 0. 1.225]\\nscaled mean: 0.0\\nscaled std: 1.0}}",
    "expected": "mean: 20.0 std: 8.165\nscaled: [-1.225 0. 1.225]\nscaled mean: 0.0\nscaled std: 1.0",
    "hint": "Compute waves.mean() and waves.std(), then scaled = (waves - mean) / std. After scaling, the mean is 0 and the std is 1.",
    "require": {
      "re": /(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.std\s*\()/,
      "message": "Apply the scale-and-shift formula to the whole array and print the mean, std and scaled waves."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "count matches with masks instead of a loop",
    "ref": {
      "title": "mask counts",
      "text": "A mask turns a question into True and False for every value. mean() gives the share that match.",
      "code": "mask = (values >= 6) & (values <= 10)\ncount = mask.sum()\nshare = mask.mean()",
      "line": "A mask turns a question into True and False for every value"
    },
    "lesson": {
      "lead": "Counting with a mask is fast and readable. Use & to join two limits and use sum or mean on the mask to get the count or share.",
      "steps": [
        "Make values = np.array([3, 8, 5, 12, 7, 9]).",
        "Set mask = (values >= 6) & (values <= 10) and picked = values[mask].",
        "Print picked, the count as an integer and the share rounded to 2."
      ],
      "code": "import numpy as np\nvalues = np.array([3, 8, 5, 12, 7, 9])\nmask = (values >= 6) & (values <= 10)\npicked = values[mask]\nprint(\"picked:\", picked)\nprint(\"count:\", int(mask.sum()))\nprint(\"share:\", round(float(mask.mean()), 2))",
      "tip": "The values between 6 and 10 are 8, 7 and 9. Three of the six values match, so the share is 0.5.",
      "output": "picked: [8 7 9]\ncount: 3\nshare: 0.5"
    },
    "task": "Make {{v:tides}} from {{s:\"[2, 4, 6, 8, 10, 12, 14]\"}}. Make a mask for tides from {{n:6}} to {{n:12}} inclusive, pick the matching tides, and print them with the count and share: {{out:picked: [ 6 8 10 12]\\ncount: 4\\nshare: 0.57}}",
    "expected": "picked: [ 6 8 10 12]\ncount: 4\nshare: 0.57",
    "hint": "Use mask.sum() for the count and mask.mean() for the share. Four of seven tides match.",
    "require": {
      "re": /(?=[\s\S]*mask\.sum\s*\()(?=[\s\S]*mask\.mean\s*\()/,
      "message": "Use a between mask to pick tides, count matches and print the share."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "a few array lines make a summary",
    "ref": {
      "title": "array summary",
      "text": "A summary can be a few whole-array lines: centre the table with its column means, sum each axis and read one index. Keep the table shape in mind and use axis to choose rows or columns.",
      "code": "centered = table - table.mean(axis=0)\ncolumn_sums = centered.sum(axis=0)\nrow_means = centered.mean(axis=1)",
      "line": "A summary can be a few whole-array lines: centre the table with its column means, sum each…"
    },
    "lesson": {
      "lead": "Small array expressions replace nested loops. Centre first, then ask for a summary along the axis you need.",
      "steps": [
        "Make table with rows [1, 2, 3], [4, 5, 6], [7, 8, 9] as floats.",
        "Set centered = table - table.mean(axis=0), column_sums = centered.sum(axis=0) and row_means = centered.mean(axis=1).",
        "Print the shape, the column sums, the row means and row_means.argmax()."
      ],
      "code": "import numpy as np\ntable = np.array([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0], [7.0, 8.0, 9.0]])\ncentered = table - table.mean(axis=0)\ncolumn_sums = centered.sum(axis=0)\nrow_means = centered.mean(axis=1)\nprint(\"shape:\", table.shape)\nprint(\"column sums of centered table:\", column_sums)\nprint(\"row means of centered table:\", row_means)\nprint(\"biggest row mean index:\", row_means.argmax())",
      "tip": "Centring with axis 0 column means makes each column sum zero. The row means are -3, 0 and 3, so the biggest row mean is at index 2.",
      "output": "shape: (3, 3)\ncolumn sums of centered table: [0. 0. 0.]\nrow means of centered table: [-3.  0.  3.]\nbiggest row mean index: 2"
    },
    "task": "Set {{v:table_values}} = [[{{n:1.0}}, {{n:2.0}}], [{{n:4.0}}, {{n:5.0}}], [{{n:7.0}}, {{n:8.0}}]]. Make table with {{fn:np.array}}(table_values), three rows with two numbers each. Subtract its column means to get centred, then print {{s:\"shape:\"}} with table.shape, {{s:\"column sums of centred:\"}} with centred.sum(axis=0), {{s:\"row means of centred:\"}} with centred.mean(axis=1) and {{s:\"biggest row mean index:\"}} with the index of the biggest row mean. Output: {{out:shape: (3, 2)\\ncolumn sums of centred: [0. 0.]\\nrow means of centred: [-3.  0.  3.]\\nbiggest row mean index: 2}}",
    "expected": "shape: (3, 2)\ncolumn sums of centred: [0. 0.]\nrow means of centred: [-3.  0.  3.]\nbiggest row mean index: 2",
    "require": {
      "re": /(?=[\s\S]*\btable_values\s*=)(?=[\s\S]*np\.array\s*\()(?=[\s\S]*mean\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*sum\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*mean\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*argmax\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Centre each column by subtracting its mean, then print centered.sum(axis=0), centered.mean(axis=1) and centered.mean(axis=1).argmax()."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "intro": "Pick your own small table, centre it, then summarise its rows and columns."
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "scaled values and a timed array sum",
    "intro": "Use array arithmetic, a scaler, a mask, a centred grid, a timed sum and a seeded draw.",
    "task": "Make {{v:values}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}, {{n:10.0}}]). Print {{v:values}} times {{n:3}} minus {{n:2}} as a list. Scale {{v:values}} to mean zero and spread one, print the scaled values rounded to three places as a list, then print the original values where the scaled value is positive and their count. Make {{v:grid}} from {{n:2}} to {{n:12}} in steps of {{n:2}} (the six values 2, 4, 6, 8, 10 and 12) reshaped to {{s:\"(2, 3)\"}} and print it centred by column means, rounded to three places. Time a Python loop summing {{fn:np.arange}} from {{n:1}} to {{n:400000}} against one {{fn:sum}} call, print whether the totals match and whether the array is faster. Draw two values from {{s:\"[5, 6, 7]\"}} with {{fn:np.random.default_rng}} seed {{n:23}}. Exact output: {{out:arithmetic: [4.0, 10.0, 16.0, 22.0, 28.0]\\nscaled: [-1.414, -0.707, 0.0, 0.707, 1.414]\\npositive: [ 8. 10.] count: 2\\ncentered: [[-3. -3. -3.]\\n[ 3. 3. 3.]]\\nsame sum: true\\narray faster: true\\ndraw: [5 7]}}.",
    "expected": "arithmetic: [4.0, 10.0, 16.0, 22.0, 28.0]\nscaled: [-1.414, -0.707, 0.0, 0.707, 1.414]\npositive: [ 8. 10.] count: 2\ncentered: [[-3. -3. -3.]\n[ 3. 3. 3.]]\nsame sum: true\narray faster: true\ndraw: [5 7]",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*np\.array\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*np\.round\s*\()(?=[\s\S]*perf_counter\s*\()(?=[\s\S]*default_rng\s*\(\s*23\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Scale with mean and std, centre with np.round, time both sums with perf_counter and use default_rng(23)."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end piece step 1: clean NaN with column means",
    "ref": {
      "title": "clean NaN",
      "text": "Start the end piece by cleaning missing cells. Column means give a sensible fill value and keep the table shape unchanged.",
      "code": "col_means = np.nanmean(table, axis=0, keepdims=True)\nclean = np.where(np.isnan(table), col_means, table)",
      "line": "Start the end piece by cleaning missing cells"
    },
    "lesson": {
      "lead": "Start the end piece by cleaning missing cells. Column means give a sensible fill value and keep the table shape unchanged.",
      "steps": [
        "Make table = np.array([[2.0, 10.0, np.nan], [4.0, np.nan, 8.0], [6.0, 20.0, 12.0]]).",
        "Compute col_means with np.nanmean(table, axis=0, keepdims=True).",
        "Use np.where with np.isnan(table) to fill missing cells, then print the missing count, column means, clean table and clean missing count."
      ],
      "code": "import numpy as np\ntable = np.array([[2.0, 10.0, np.nan], [4.0, np.nan, 8.0], [6.0, 20.0, 12.0]])\ncol_means = np.nanmean(table, axis=0, keepdims=True)\nclean = np.where(np.isnan(table), col_means, table)\nprint(\"missing:\", int(np.isnan(table).sum()))\nprint(\"column means:\", col_means.round(2))\nprint(\"clean:\")\nprint(clean)\nprint(\"clean missing:\", int(np.isnan(clean).sum()))",
      "tip": "Two cells are missing. Their column means are 15 for column 1 and 10 for column 2. np.where fills only the missing places and leaves the other values alone.",
      "output": "missing: 2\ncolumn means: [[ 4. 15. 10.]]\nclean:\n[[ 2. 10. 10.]\n [ 4. 15.  8.]\n [ 6. 20. 12.]]\nclean missing: 0"
    },
    "task": "Set {{v:rows}} to the rows {{s:\"[1.0, 5.0, np.nan]\"}}, {{s:\"[3.0, np.nan, 9.0]\"}} and {{s:\"[5.0, 15.0, 11.0]\"}} and make {{v:currents}} with {{fn:np.array}} from {{v:rows}}. Use {{fn:np.nanmean}} with {{v:keepdims}} set to {{s:\"True\"}} to get the column means, replace missing cells with {{fn:np.where}}, and print the missing count, column means, clean currents and remaining missing count: {{out:missing: 2\ncolumn means: [[ 3. 10. 10.]]\nclean:\n[[ 1. 5. 10.]\n[ 3. 10. 9.]\n[ 5. 15. 11.]]\nclean missing: 0}}",
    "expected": "missing: 2\ncolumn means: [[ 3. 10. 10.]]\nclean:\n[[ 1. 5. 10.]\n[ 3. 10. 9.]\n[ 5. 15. 11.]]\nclean missing: 0",
    "hint": "Column 1 has a mean of 5.0 and column 2 has a mean of 10.0. The clean currents has two cells filled and zero NaN left.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*np\.array\s*\(\s*rows\s*\))(?=[\s\S]*np\.nanmean\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*keepdims\s*=\s*True)(?=[\s\S]*print\s*\()/,
      "message": "Store the rows in rows, fill NaN cells with the kept column means using np.nanmean and np.where, and print the missing counts, means and clean currents."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece step 2: centre and score rows",
    "ref": {
      "title": "centre and score",
      "text": "Centre a clean table by subtracting its column means with keepdims=True. Then average each centred row with mean(axis=1) to get one score per row.",
      "code": "means = clean.mean(axis=0, keepdims=True)\ncentered = clean - means\nscore = centered.mean(axis=1)\norder = np.argsort(score)[::-1]",
      "line": "Centre a clean table by subtracting its column means with keepdims=True"
    },
    "lesson": {
      "lead": "Centring removes the column level so a row score measures how that row compares across columns. Sorting the score orders the rows.",
      "steps": [
        "Make clean = np.array([[2.0, 10.0, 10.0], [4.0, 15.0, 8.0], [6.0, 20.0, 12.0]]).",
        "Set means = clean.mean(axis=0, keepdims=True) and centered = clean - means.",
        "Set row_score = centered.mean(axis=1) and order = np.argsort(row_score)[::-1]. Print means, centered, row scores and order."
      ],
      "code": "import numpy as np\nclean = np.array([[2.0, 10.0, 10.0], [4.0, 15.0, 8.0], [6.0, 20.0, 12.0]])\nmeans = clean.mean(axis=0, keepdims=True)\ncentered = clean - means\nrow_score = centered.mean(axis=1)\norder = np.argsort(row_score)[::-1]\nprint(\"column means:\", means.round(2))\nprint(\"centered:\")\nprint(centered)\nprint(\"row scores:\", row_score.round(2))\nprint(\"order:\", order)",
      "tip": "The column means are 4, 15 and 10. After centring, the row scores are about -2.33, -0.67 and 3.0. Reversed argsort puts the highest row first, so the order is 2, 1, 0.",
      "output": "column means: [[ 4. 15. 10.]]\ncentered:\n[[-2. -5.  0.]\n [ 0.  0. -2.]\n [ 2.  5.  2.]]\nrow scores: [-2.33 -0.67  3.  ]\norder: [2 1 0]"
    },
    "task": "Make {{v:clean}} from the rows {{s:\"[1.0, 5.0, 10.0]\"}}, {{s:\"[3.0, 10.0, 9.0]\"}} and {{s:\"[5.0, 15.0, 11.0]\"}}. Subtract the kept column means from {{v:clean}}, average each centred row into {{v:row_score}}, sort the indices from high to low with {{fn:np.argsort}} and print the column means, centered table, row scores and order: {{out:column means: [[ 3. 10. 10.]]\\ncentered:\\n[[-2. -5. 0.]\\n[ 0. 0. -1.]\\n[ 2. 5. 1.]]\\nrow scores: [-2.33 -0.33 2.67]\\norder: [2 1 0]}}",
    "expected": "column means: [[ 3. 10. 10.]]\ncentered:\n[[-2. -5. 0.]\n[ 0. 0. -1.]\n[ 2. 5. 1.]]\nrow scores: [-2.33 -0.33 2.67]\norder: [2 1 0]",
    "hint": "The column means are 3, 10 and 10. The row scores are about -2.33, -0.33 and 2.67, so reversed argsort gives order 2, 1, 0.",
    "require": {
      "re": /(?=[\s\S]*argsort\s*\()(?=[\s\S]*keepdims\s*=\s*True)/,
      "message": "Centre the clean table, average each row, reverse argsort and print the scores and order."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece step 3: the sorted summary",
    "ref": {
      "title": "cleaned, centred, sorted summary",
      "text": "Put the end piece together in a few array lines: fill NaN with column means, centre with kept column means, score each row, sort with reversed argsort and reorder the clean rows.",
      "code": "clean = np.where(np.isnan(table), np.nanmean(table, axis=0, keepdims=True), table)\ncentered = clean - clean.mean(axis=0, keepdims=True)\nscore = centered.mean(axis=1)\norder = np.argsort(score)[::-1]",
      "line": "Put the end piece together in a few array lines: fill NaN with column means, centre with kept…"
    },
    "lesson": {
      "lead": "This is the end piece: a small table goes in, and a cleaned, centred, sorted summary comes out in a few array lines.",
      "steps": [
        "Start with table = np.array([[2.0, 10.0, np.nan], [4.0, np.nan, 8.0], [6.0, 20.0, 12.0]]).",
        "Fill NaN with np.nanmean(axis=0, keepdims=True) using np.where, then centre with clean.mean(axis=0, keepdims=True).",
        "Score rows with centered.mean(axis=1), order with np.argsort(row_score)[::-1], and print the clean missing count, row scores, sorted rows, sorted scores, best row index and score, then the what you built line."
      ],
      "code": "import numpy as np\ntable = np.array([[2.0, 10.0, np.nan], [4.0, np.nan, 8.0], [6.0, 20.0, 12.0]])\ncol_means = np.nanmean(table, axis=0, keepdims=True)\nclean = np.where(np.isnan(table), col_means, table)\ncentered = clean - clean.mean(axis=0, keepdims=True)\nrow_score = centered.mean(axis=1)\norder = np.argsort(row_score)[::-1]\nprint(\"clean missing:\", int(np.isnan(clean).sum()))\nprint(\"row scores:\", row_score.round(2))\nprint(\"sorted rows:\")\nprint(clean[order])\nprint(\"sorted scores:\", row_score[order].round(2))\nprint(\"best row:\", int(order[0]), \"score:\", round(float(row_score[order[0]]), 2))\nprint(\"What you built: a cleaned, centred, sorted table summary in a few array lines.\")",
      "tip": "The clean table has no missing values. Its row scores are about -2.33, -0.67 and 3.0. Sorting puts row 2 first, then row 1, then row 0, and the best score is 3.0.",
      "output": "clean missing: 0\nrow scores: [-2.33 -0.67  3.  ]\nsorted rows:\n[[ 6. 20. 12.]\n [ 4. 15.  8.]\n [ 2. 10. 10.]]\nsorted scores: [ 3.   -0.67 -2.33]\nbest row: 2 score: 3.0\nWhat you built: a cleaned, centred, sorted table summary in a few array lines."
    },
    "task": "Set {{v:voltages}} to the rows {{s:\"[1.0, 5.0, np.nan]\"}}, {{s:\"[3.0, np.nan, 9.0]\"}} and {{s:\"[5.0, 15.0, 11.0]\"}} using {{fn:np.array}}. Fill missing cells with the kept column means, centre the clean voltages, average each row into a score, sort rows from high to low with {{fn:np.argsort}}, and print the clean missing count, row scores, sorted rows, sorted scores, best row index and its score, then the closing line: {{out:clean missing: 0\nrow scores: [-2.33 -0.33 2.67]\nsorted rows:\n[[ 5. 15. 11.]\n[ 3. 10. 9.]\n[ 1. 5. 10.]]\nsorted scores: [ 2.67 -0.33 -2.33]\nbest row: 2 score: 2.67\nwhat you built: a cleaned, centred, sorted table summary in a few array lines.}}",
    "expected": "clean missing: 0\nrow scores: [-2.33 -0.33 2.67]\nsorted rows:\n[[ 5. 15. 11.]\n[ 3. 10. 9.]\n[ 1. 5. 10.]]\nsorted scores: [ 2.67 -0.33 -2.33]\nbest row: 2 score: 2.67\nwhat you built: a cleaned, centred, sorted table summary in a few array lines.",
    "hint": "Combine the clean, centre and score steps. The sorted rows start with [5.0, 15.0, 11.0] and the best row index is 2.",
    "require": {
      "re": /(?=[\s\S]*\bvoltages\s*=\s*np\.array\s*\()(?=[\s\S]*nanmean\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*argsort\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build voltages from the rows, clean, centre, score, sort and print the full voltages summary with the closing line."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "your gappy grid summary",
    "intro": "No new words. Pick a grid with NaN cells, fill the gaps, score the rows and draw from a seed.",
    "task": "Set {{v:table_values}} = [[{{n:4.0}}, {{n:2.0}}, {{n:8.0}}], [{{n:6.0}}, {{n:0.0}}, {{n:10.0}}], [{{n:2.0}}, {{n:4.0}}, {{n:6.0}}], [{{n:8.0}}, {{n:6.0}}, {{n:4.0}}]], {{v:gaps}} = [[{{n:1}}, {{n:1}}], [{{n:2}}, {{n:2}}]], {{v:choices}} = [{{n:10}}, {{n:20}}, {{n:30}}, {{n:40}}] and {{v:seed}} = {{n:7}}. Make table = {{fn:np.array}}(table_values, dtype=float) and set each cell in gaps to {{fn:np.nan}}. Print {{s:\"shape:\"}} and {{s:\"ndim:\"}}. Count the missing cells, fill them with the column means from {{fn:np.nanmean}} using {{fn:np.where}}, print {{s:\"missing:\"}}, then how many you fixed and how many are left. Print the clean column means with label {{s:\"column means:\"}} and the centred column sums after centring with label {{s:\"centred column sums:\"}}. Average each row into scores rounded to two places and print them with label {{s:\"scores:\"}}. Sort with {{fn:np.argsort}} from high to low, print the sorted scores, the top two row indices, the top two scores and the positive scores with their count. Draw two values from choices with {{fn:np.random.default_rng}} and seed, and print them with label {{s:\"draw:\"}}. Output: {{out:shape: (4, 3)\\nndim: 2\\nmissing: 2\\nfixed: 2 left: 0\\ncolumn means: [5.         4.         7.33333333]\\ncentred column sums: [0. 0. 0.]\\nscores: [4.67 6.67 4.44 6.  ]\\nsorted scores: [6.67 6.   4.67 4.44]\\ntop two rows: [1 3]\\ntop two scores: [6.67 6.  ]\\npositive scores: [4.67 6.67 4.44 6.  ] count: 4\\ndraw: [40 30]}}",
    "expected": "shape: (4, 3)\nndim: 2\nmissing: 2\nfixed: 2 left: 0\ncolumn means: [5.         4.         7.33333333]\ncentred column sums: [0. 0. 0.]\nscores: [4.67 6.67 4.44 6.  ]\nsorted scores: [6.67 6.   4.67 4.44]\ntop two rows: [1 3]\ntop two scores: [6.67 6.  ]\npositive scores: [4.67 6.67 4.44 6.  ] count: 4\ndraw: [40 30]",
    "require": {
      "re": /(?=[\s\S]*\btable_values\s*=)(?=[\s\S]*\bgaps\s*=)(?=[\s\S]*\bchoices\s*=)(?=[\s\S]*\bseed\s*=)(?=[\s\S]*np\.nanmean\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*default_rng\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Fill gaps with nanmean and where, centre and score rows, sort with argsort, then draw with default_rng and print the summary."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  }
];
