// NumPy: numbers in arrays, one small step at a time.
// Same shape as the other categories: 33 lessons, a challenge every 4 or 5
// lessons, and the exit ticket last. Every lesson adds one reference sheet item.
//
// NumPy is loaded by the Python worker before learner code runs. Lesson tasks
// make the files they read in the same run, so no real disk is needed.

export const NUMPY_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "why lists are slow",
    "ref": {
      "title": "why NumPy",
      "text": "A plain list holds numbers one by one. To change every number you write a loop, and Python visits each item in turn.",
      "code": "numbers = [1, 2, 3, 4]\ndoubled = []\nfor n in numbers:\n    doubled.append(n * 2)\nprint(doubled)",
      "line": "A plain list holds numbers one by one"
    },
    "lesson": {
      "lead": "A list is fine for a few values. With thousands of numbers, a loop is slow.",
      "steps": [
        "A plain list keeps separate Python numbers.",
        "To change each one, you write a loop.",
        "NumPy works on the whole group in one step."
      ],
      "code": "numbers = [1, 2, 3, 4]\ndoubled = []\nfor n in numbers:\n    doubled.append(n * 2)\nprint(doubled)",
      "output": "[2, 4, 6, 8]",
      "tip": "Watch the commas. A list prints with them. A NumPy array prints without them."
    },
    "task": "Make a list called {{v:prices}} with {{n:4}}, {{n:7}} and {{n:2}}. Use a loop to add {{n:1}} to each price into a new list {{v:raised}}, then print the new list.\nThe output is:\n{{out:[5, 8, 3]}}",
    "expected": "[5, 8, 3]",
    "require": {
      "re": /for\s+\w+\s+in\s+prices\s*:/,
      "message": "Loop over prices with a for loop."
    },
    "hint": "raised = [], then for p in prices: raised.append(p + 1), then print(raised)."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a numpy array",
    "ref": {
      "title": "np.array",
      "text": "import numpy as np gives the usual short name np. array(list) turns a list into an array.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a)\nprint(type(a).__name__)",
      "line": "Import numpy as np gives the usual short name np"
    },
    "lesson": {
      "lead": "One call turns a list into an array. The array prints without commas.",
      "steps": [
        "Import numpy with the short name np.",
        "Give a list to np.array.",
        "Print the array and its type."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a)\nprint(type(a).__name__)",
      "output": "[1 2 3]\nndarray",
      "tip": "The commas are gone because this is an array, not a list."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from the list [{{n:8}}, {{n:3}}, {{n:6}}]. Print the array, then print its type name using {{fn:type}} on {{v:a}}.\nThe output is:\n{{out:[8 3 6]\nndarray}}",
    "expected": "[8 3 6]\nndarray",
    "require": {
      "re": /np\.array\s*\(/,
      "message": "Make the array with np.array."
    },
    "hint": "import numpy as np, then a = np.array([8, 3, 6]). Print a and print(type(a).__name__)."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "shape and ndim",
    "ref": {
      "title": "shape and ndim",
      "text": "shape is the number of items on each side, like (3,) or (2, 3). ndim is how many sides it has: 1 for a row, 2 for a table.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nspans = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape, spans.shape)\nprint(a.ndim, spans.ndim)",
      "line": "Shape is the number of items on each side, like (3,) or (2, 3)"
    },
    "lesson": {
      "lead": "An array knows its size in each direction. One direction is 1D; rows and columns are 2D.",
      "steps": [
        "Make a 1D array and a 2D array.",
        "Read .shape for the lengths on each side.",
        "Read .ndim for the number of sides."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\ndistances = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape, distances.shape)\nprint(a.ndim, distances.ndim)",
      "output": "(3,) (2, 3)\n1 2",
      "tip": "A 1D shape has a comma: (3,). A 2D shape has two numbers: (rows, columns)."
    },
    "task": "Make a two-dimensional array {{v:temperatures}} with {{fn:np.array}} from the rows [{{n:2}}, {{n:4}}, {{n:6}}] and [{{n:8}}, {{n:10}}, {{n:12}}]. Print {{v:temperatures}}.shape, then {{v:temperatures}}.ndim.\nThe output is:\n{{out:(2, 3)\n2}}",
    "expected": "(2, 3)\n2",
    "require": {
      "re": /\.shape\b/,
      "message": "Read the shape with temperatures.shape."
    },
    "hint": "temperatures = np.array([[2, 4, 6], [8, 10, 12]]), then print(temperatures.shape) and print(temperatures.ndim)."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "dtype and size",
    "ref": {
      "title": "dtype and size",
      "text": "dtype is the kind of value the array holds, such as int32 or float64. size is the total count of values in every row and column.",
      "code": "import numpy as np\na = np.array([1.5, 2.5, 3.5])\nprint(a.dtype)\nprint(a.size)",
      "line": "Dtype is the kind of value the array holds, such as int32 or float64"
    },
    "lesson": {
      "lead": "Every array has one type for all its values. size counts every value.",
      "steps": [
        "Make an array.",
        "Read .dtype for the value type.",
        "Read .size for the total count."
      ],
      "code": "import numpy as np\na = np.array([1.5, 2.5, 3.5])\nprint(a.dtype)\nprint(a.size)",
      "output": "float64\n3",
      "tip": "This browser Python uses int32 for whole numbers and float64 for decimals."
    },
    "task": "Make a two-dimensional array {{v:a}} of decimals with {{fn:np.array}} from the rows [{{n:1.5}}, {{n:2.5}}] and [{{n:3.5}}, {{n:4.5}}]. Print {{v:a}}.dtype, then {{v:a}}.size.\nThe output is:\n{{out:float64\n4}}",
    "expected": "float64\n4",
    "require": {
      "re": /\.dtype\b/,
      "message": "Print the type with a.dtype."
    },
    "hint": "a = np.array([[1.5, 2.5], [3.5, 4.5]]), then print(a.dtype) and print(a.size)."
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "index one value",
    "ref": {
      "title": "array indexing",
      "text": "Index an array with square brackets, like a list. a[0] is the first value and a[-1] is the last.",
      "code": "import numpy as np\na = np.array([10, 20, 30, 40])\nprint(a[0])\nprint(a[-1])",
      "line": "Index an array with square brackets, like a list"
    },
    "lesson": {
      "lead": "An array reads by position just like a list. Bracket one number to get one value.",
      "steps": [
        "Make an array.",
        "Put a position inside square brackets.",
        "Use a minus number to count from the end."
      ],
      "code": "import numpy as np\na = np.array([10, 20, 30, 40])\nprint(a[0])\nprint(a[2])\nprint(a[-1])",
      "output": "10\n30\n40",
      "tip": "The first position is 0. a[-1] is a short way to reach the last value."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:9}}, {{n:18}}, {{n:27}}, {{n:36}}]. Print the second value with {{v:a}}[{{n:1}}], then the second-to-last value with {{v:a}}[{{n:-2}}].\nThe output is:\n{{out:18\n27}}",
    "expected": "18\n27",
    "require": {
      "re": /\[\s*-2\s*\]/,
      "message": "Use a[-2] for the second-to-last value."
    },
    "hint": "a = np.array([9, 18, 27, 36]), then print(a[1]) and print(a[-2])."
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "two arrays, shape and ends",
    "intro": "No new words. Your own grid and list, read shape, type and ends.",
    "task": "Set {{v:chart_data}} = [[2, 4, 6], [1, 3, 5]] and {{v:temps_data}} = [7, 8, 9, 10]. Make chart with np.array(chart_data) and temps with np.array(temps_data). Print chart.shape and chart.ndim after {{s:\"chart:\"}}, then chart.size and temps.dtype after {{s:\"types:\"}}, then temps[1] and temps[-1] after {{s:\"ends:\"}}.",
    "expected": "chart: (2, 3) 2\ntypes: 6 int64\nends: 8 10",
    "require": {
      "re": /(?=[\s\S]*\bchart_data\s*=\s*\[)(?=[\s\S]*\btemps_data\s*=\s*\[)(?=[\s\S]*np\.array\s*\(\s*chart_data\s*\))(?=[\s\S]*np\.array\s*\(\s*temps_data\s*\))(?=[\s\S]*\.shape\b)(?=[\s\S]*\.ndim\b)(?=[\s\S]*\.size\b)(?=[\s\S]*\.dtype\b)(?=[\s\S]*\btemps\s*\[\s*1\s*\])(?=[\s\S]*\btemps\s*\[\s*-1\s*\])(?=[\s\S]*chart:)(?=[\s\S]*types:)(?=[\s\S]*ends:)(?=[\s\S]*print\s*\()/,
      "message": "Set chart_data and temps_data, use np.array, then read .shape, .ndim, .size and .dtype and index both ends."
    },
    "hint": "Make chart and temps with np.array, then print shape, ndim, size, dtype, temps[1] and temps[-1] with their labels."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "take a slice",
    "ref": {
      "title": "array slicing",
      "text": "A slice takes a piece of an array: a[1:3] gives positions 1 and 2. The stop position is not included.",
      "code": "import numpy as np\na = np.array([0, 1, 2, 3, 4])\nprint(a[1:3])\nprint(a[:2])",
      "line": "A slice takes a piece of an array: a[1:3] gives positions 1 and 2"
    },
    "lesson": {
      "lead": "Slicing works like a list. It gives a new small array, and the stop position stays out.",
      "steps": [
        "Put start and stop inside the brackets.",
        "Separate them with a colon.",
        "Remember that stop is not included."
      ],
      "code": "import numpy as np\na = np.array([0, 1, 2, 3, 4])\nprint(a[1:3])\nprint(a[:2])",
      "output": "[1 2]\n[0 1]",
      "tip": "a[2:4] gives 2 and 3. a[4:2] gives an empty array."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:5}}, {{n:10}}, {{n:15}}, {{n:20}}, {{n:25}}, {{n:30}}]. Print the slice {{v:a}}[{{n:2}}:{{n:5}}], then the slice {{v:a}}[{{n:4}}:].\nThe output is:\n{{out:[15 20 25]\n[25 30]}}",
    "expected": "[15 20 25]\n[25 30]",
    "require": {
      "re": /\[\s*2\s*:\s*5\s*\]/,
      "message": "Use a[2:5] for the first slice."
    },
    "hint": "a = np.array([5, 10, 15, 20, 25, 30]), then print(a[2:5]) and print(a[4:])."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "whole-array maths",
    "ref": {
      "title": "vectorisation",
      "text": "Vectorisation means one operation on a whole array, with no loop. a + b adds the matching values; a * b multiplies them.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)\nprint(a * b)",
      "line": "Vectorisation means one operation on a whole array, with no loop"
    },
    "lesson": {
      "lead": "Two arrays of the same shape can do maths together. One line replaces the whole loop.",
      "steps": [
        "Make two arrays with the same shape.",
        "Add or multiply them with one operator.",
        "NumPy works on every position at once."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)\nprint(a * b)",
      "output": "[11 22 33]\n[10 40 90]",
      "tip": "The same operation runs on each pair: 1 with 10, 2 with 20, 3 with 30."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:6}}, {{n:2}}, {{n:9}}] and {{v:readings}} from [{{n:4}}, {{n:8}}, {{n:1}}]. Print {{v:a}} + {{v:readings}}, then {{v:a}} * {{v:readings}}.\nThe output is:\n{{out:[10 10 10]\n[24 16 9]}}",
    "expected": "[10 10 10]\n[24 16 9]",
    "require": {
      "re": /a\s*\+\s*readings/,
      "message": "Add the arrays with a + readings."
    },
    "hint": "Make both arrays, then print(a + readings) and print(a * readings)."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "scale and shift your own array",
    "ref": {
      "title": "broadcasting",
      "text": "Broadcasting lets one number work with every item in an array. a * 2 doubles each value.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a * 2)\nprint(a + 10)",
      "line": "Broadcasting lets one number work with every item in an array"
    },
    "lesson": {
      "lead": "One number can meet a whole array. NumPy copies it to each position for you.",
      "steps": [
        "Make an array.",
        "Use the array with one number.",
        "Every value gets the same operation."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a * 2)\nprint(a + 10)",
      "output": "[2 4 6]\n[11 12 13]",
      "tip": "This is called broadcasting. The single number spreads over the array's shape."
    },
    "task": "Set {{v:values}} = [1, 2, 3, 4], {{v:factor}} = {{n:3}}, and {{v:shift}} = {{n:10}}. Make a with np.array(values). Print a times factor, then a plus shift, then one short sentence that names factor and shift.",
    "expected": "[ 3 6 9 12]\n[11 12 13 14]\nfactor 3 shift 10",
    "hint": "Make a with np.array(values), print(a * factor), print(a + shift), then print(\"factor\", factor, \"shift\", shift).",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*\bfactor\s*=\s*3\b)(?=[\s\S]*\bshift\s*=\s*10\b)(?=[\s\S]*\ba\s*=\s*np\.array\s*\(\s*values\s*\))(?=[\s\S]*\ba\s*\*\s*factor\b)(?=[\s\S]*\ba\s*\+\s*shift\b)(?=[\s\S]*print\s*\([^)]*\bfactor\b)(?=[\s\S]*print\s*\([^)]*\bshift\b)/,
      "message": "Set values, factor and shift, make a with np.array, print a * factor and a + shift, and name factor and shift in a sentence."
    },
    "intro": "Choose your own numbers and two scalars, then print the results."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "shapes must match",
    "ref": {
      "title": "matching shapes",
      "text": "Two arrays work together only when their shapes match, like (3,) with (3,). If one has 3 items and the other has 2, NumPy stops with ValueError.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(a + b)\nprint((a + b).shape)",
      "line": "Two arrays work together only when their shapes match, like (3,) with (3,)"
    },
    "lesson": {
      "lead": "Before two arrays do maths, NumPy checks their shapes. Equal shapes work; different shapes stop the line.",
      "steps": [
        "Make two arrays with the same shape.",
        "Add them and read the answer.",
        "Read .shape to confirm it is still the same."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(a + b)\nprint((a + b).shape)",
      "output": "[5 7 9]\n(3,)",
      "tip": "Shapes (3,) and (2,) do not match, so a + b would raise ValueError. A single number always matches."
    },
    "task": "Make {{v:a}} from [{{n:10}}, {{n:20}}, {{n:30}}] and {{v:levels}} from [{{n:1}}, {{n:2}}, {{n:3}}] using {{fn:np.array}}. Print {{v:a}} - {{v:levels}}, then print the shape of that result.\nThe output is:\n{{out:[ 9 18 27]\n(3,)}}",
    "expected": "[ 9 18 27]\n(3,)",
    "require": {
      "re": /a\s*-\s*levels/,
      "message": "Subtract the arrays with a - levels."
    },
    "hint": "Print(a - levels), then print((a - levels).shape)."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "zeros and ones",
    "ref": {
      "title": "np.zeros and np.ones",
      "text": "zeros(n) makes an array full of 0s. ones(n) makes one full of 1s.",
      "code": "import numpy as np\nprint(np.zeros(3))\nprint(np.ones((2, 2)))",
      "line": "Zeros(n) makes an array full of 0s"
    },
    "lesson": {
      "lead": "Need a starting array? zeros and ones fill one with the same value everywhere.",
      "steps": [
        "Give np.zeros or np.ones a length.",
        "Or give a shape in brackets for a table.",
        "Print it to see the filled values."
      ],
      "code": "import numpy as np\nprint(np.zeros(3))\nprint(np.ones((2, 2)))",
      "output": "[0. 0. 0.]\n[[1. 1.]\n [1. 1.]]",
      "tip": "The decimal points show float values: 0. and 1. are floats, not whole numbers."
    },
    "task": "Set {{v:shape}} to ({{n:2}}, {{n:2}}) and {{v:count}} to {{n:4}}. Print an array of zeros with {{v:shape}} using {{fn:np.zeros}}, then a row of {{v:count}} ones using {{fn:np.ones}}.\nThe output is:\n{{out:[[0. 0.]\n[0. 0.]]\n[1. 1. 1. 1.]}}",
    "expected": "[[0. 0.]\n[0. 0.]]\n[1. 1. 1. 1.]",
    "require": {
      "re": /^(?=[\s\S]*\bshape\s*=\s*\(\s*2\s*,\s*2\s*\))(?=[\s\S]*\bcount\s*=\s*4)(?=[\s\S]*np\.zeros\s*\(\s*shape\s*\))(?=[\s\S]*np\.ones\s*\(\s*count\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set shape to (2, 2) and count to 4, print np.zeros(shape), then print np.ones(count)."
    },
    "hint": "shape = (2, 2) and count = 4, then print(np.zeros(shape)) and print(np.ones(count)).",
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "slice, scale and ones",
    "intro": "No new words. Your own arrays with a slice, sums and zeros.",
    "task": "Set {{v:levels_data}} = [1, 2, 3, 4, 5, 6], {{v:offset_data}} = [1, 1, 1, 1, 1, 1], {{v:double_factor}} = {{n:2}}, {{v:rows}} = {{n:2}}, and {{v:cols}} = {{n:3}}. Make levels and offset with np.array. Print levels[1:5] after {{s:\"slice:\"}}, then levels + offset after {{s:\"sum:\"}}, then levels times double_factor after {{s:\"double:\"}}, then the shape of np.zeros with rows and cols after {{s:\"zeros:\"}}, then np.ones(cols) after {{s:\"ones:\"}}.",
    "expected": "slice: [2 3 4 5]\nsum: [2 3 4 5 6 7]\ndouble: [ 2 4 6 8 10 12]\nzeros: (2, 3)\nones: [1. 1. 1.]",
    "require": {
      "re": /(?=[\s\S]*\blevels_data\s*=\s*\[)(?=[\s\S]*\boffset_data\s*=\s*\[)(?=[\s\S]*\bdouble_factor\s*=\s*2\b)(?=[\s\S]*\brows\s*=\s*2\b)(?=[\s\S]*\bcols\s*=\s*3\b)(?=[\s\S]*np\.array\s*\(\s*levels_data\s*\))(?=[\s\S]*np\.array\s*\(\s*offset_data\s*\))(?=[\s\S]*levels\s*\[\s*1\s*:\s*5\s*\])(?=[\s\S]*np\.zeros\s*\([^)]*rows[^)]*cols)(?=[\s\S]*np\.ones\s*\(\s*cols\s*\))(?=[\s\S]*slice:)(?=[\s\S]*sum:)(?=[\s\S]*double:)(?=[\s\S]*zeros:)(?=[\s\S]*ones:)(?=[\s\S]*print\s*\()/,
      "message": "Set the arrays and sizes, use a slice from 1 to 5, element maths, np.zeros and np.ones, and print all labels."
    },
    "hint": "Make the two arrays, print the slice from 1 to 5, the sum, the doubled array, np.zeros((rows, cols)).shape and np.ones(cols)."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "make a range",
    "ref": {
      "title": "np.arange",
      "text": "arange(start, stop, step) makes an array of numbers. The stop value is not included.",
      "code": "import numpy as np\nprint(np.arange(1, 6))\nprint(np.arange(0, 10, 2))",
      "line": "Arange(start, stop, step) makes an array of numbers"
    },
    "lesson": {
      "lead": "arange builds an array from a start, a stop and a step, just like range().",
      "steps": [
        "Give a start and a stop.",
        "Add a step to jump by more than one.",
        "The stop number stays out."
      ],
      "code": "import numpy as np\nprint(np.arange(1, 6))\nprint(np.arange(0, 10, 2))",
      "output": "[1 2 3 4 5]\n[0 2 4 6 8]",
      "tip": "With one number, arange(4) gives 0, 1, 2, 3. It starts at 0."
    },
    "task": "Set {{v:n}} to {{n:4}}, {{v:start}} to {{n:2}}, {{v:stop}} to {{n:11}} and {{v:step}} to {{n:3}}. Print {{fn:np.arange}} with length {{v:n}}, then {{fn:np.arange}} from {{v:start}} up to {{v:stop}} in steps of {{v:step}}.\nThe output is:\n{{out:[0 1 2 3]\n[2 5 8]}}",
    "expected": "[0 1 2 3]\n[2 5 8]",
    "require": {
      "re": /^(?=[\s\S]*\bn\s*=\s*4)(?=[\s\S]*\bstart\s*=\s*2)(?=[\s\S]*\bstop\s*=\s*11)(?=[\s\S]*\bstep\s*=\s*3)(?=[\s\S]*np\.arange\s*\(\s*n\s*\))(?=[\s\S]*np\.arange\s*\(\s*start\s*,\s*stop\s*,\s*step\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set n to 4, start to 2, stop to 11 and step to 3, then print np.arange(n) and np.arange(start, stop, step)."
    },
    "hint": "n = 4, start = 2, stop = 11, step = 3, then print(np.arange(n)) and print(np.arange(start, stop, step)).",
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "even steps to a stop",
    "ref": {
      "title": "np.linspace",
      "text": "linspace(start, stop, count) makes count values from start to stop. The stop value is included, and the gaps are equal.",
      "code": "import numpy as np\nprint(np.linspace(0, 1, 5))\nprint(np.linspace(0, 10, 3))",
      "line": "Linspace(start, stop, count) makes count values from start to stop"
    },
    "lesson": {
      "lead": "linspace fills a space between two numbers with a set count of values. It includes both ends.",
      "steps": [
        "Give the start and the stop.",
        "Give how many values you want.",
        "All the gaps are the same size."
      ],
      "code": "import numpy as np\nprint(np.linspace(0, 1, 5))\nprint(np.linspace(0, 10, 3))",
      "output": "[0.   0.25 0.5  0.75 1.  ]\n[ 0.  5. 10.]",
      "tip": "linspace includes the stop. arange stops before it."
    },
    "task": "Set {{v:start}} to {{n:0}}, {{v:stop}} to {{n:4}} and {{v:count}} to {{n:5}}. Print {{v:count}} evenly spaced values from {{v:start}} to {{v:stop}} using {{fn:np.linspace}}.\nThe output is:\n{{out:[0. 1. 2. 3. 4.]}}",
    "expected": "[0. 1. 2. 3. 4.]",
    "require": {
      "re": /^(?=[\s\S]*\bstart\s*=\s*0)(?=[\s\S]*\bstop\s*=\s*4)(?=[\s\S]*\bcount\s*=\s*5)(?=[\s\S]*np\.linspace\s*\(\s*start\s*,\s*stop\s*,\s*count\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set start to 0, stop to 4 and count to 5, then print np.linspace(start, stop, count)."
    },
    "hint": "start = 0, stop = 4, count = 5, then print(np.linspace(start, stop, count)).",
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "change the shape",
    "ref": {
      "title": "reshape",
      "text": "reshape(rows, cols) gives the same values a new shape. The total count must stay the same: 6 values can become (2, 3) or (3, 2), but not (4, 2).",
      "code": "import numpy as np\na = np.arange(6)\nsamples = a.reshape(2, 3)\nprint(samples)\nprint(samples.shape)",
      "line": "Reshape(rows, cols) gives the same values a new shape"
    },
    "lesson": {
      "lead": "reshape folds a row of values into rows and columns. No value is lost or changed.",
      "steps": [
        "Start with an array of values.",
        "Call .reshape with the new rows and columns.",
        "Check the new .shape."
      ],
      "code": "import numpy as np\na = np.arange(6)\nbatches = a.reshape(2, 3)\nprint(batches)\nprint(batches.shape)",
      "output": "[[0 1 2]\n [3 4 5]]\n(2, 3)",
      "tip": "6 values fit (2, 3) because 2 times 3 is 6. reshape(4, 2) would raise ValueError."
    },
    "task": "Set {{v:n}} to {{n:8}}, {{v:rows}} to {{n:4}} and {{v:cols}} to {{n:2}}. Make {{v:a}} by reshaping {{fn:np.arange}} of length {{v:n}} into {{v:rows}} rows and {{v:cols}} columns. Print {{v:a}}, then {{v:a}}.shape.\nThe output is:\n{{out:[[0 1]\n[2 3]\n[4 5]\n[6 7]]\n(4, 2)}}",
    "expected": "[[0 1]\n[2 3]\n[4 5]\n[6 7]]\n(4, 2)",
    "require": {
      "re": /^(?=[\s\S]*\bn\s*=\s*8)(?=[\s\S]*\brows\s*=\s*4)(?=[\s\S]*\bcols\s*=\s*2)(?=[\s\S]*np\.arange\s*\(\s*n\s*\)\.reshape\s*\(\s*rows\s*,\s*cols\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set n to 8, rows to 4 and cols to 2, then reshape np.arange(n) into rows and cols and print a and a.shape."
    },
    "hint": "n = 8, rows = 4, cols = 2, a = np.arange(n).reshape(rows, cols), then print(a) and print(a.shape).",
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sum along an axis",
    "ref": {
      "title": "axis",
      "text": "On a 2D array, axis=0 works down each column and axis=1 works across each row. The axis number tells NumPy which direction to add along.",
      "code": "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.sum(axis=0))\nprint(a.sum(axis=1))",
      "line": "On a 2D array, axis=0 works down each column and axis=1 works across each row"
    },
    "lesson": {
      "lead": "A table can add down its columns or across its rows. The axis number picks the direction.",
      "steps": [
        "Make a 2D array.",
        "Use axis=0 to go down each column.",
        "Use axis=1 to go across each row."
      ],
      "code": "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.sum(axis=0))\nprint(a.sum(axis=1))",
      "output": "[5 7 9]\n[ 6 15]",
      "tip": "axis=0 gives one total per column. axis=1 gives one per row."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from the rows [{{n:2}}, {{n:4}}], [{{n:6}}, {{n:8}}] and [{{n:10}}, {{n:12}}]. Print the column totals with {{fn:a.sum}} using axis {{n:0}}, then the row totals using axis {{n:1}}.\nThe output is:\n{{out:[18 24]\n[ 6 14 22]}}",
    "expected": "[18 24]\n[ 6 14 22]",
    "require": {
      "re": /(?=[\s\S]*axis\s*=\s*0)(?=[\s\S]*axis\s*=\s*1)/,
      "message": "Use both axis=0 and axis=1."
    },
    "hint": "print(a.sum(axis=0)) then print(a.sum(axis=1))."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "mean, min, max and std",
    "ref": {
      "title": "mean, min, max, std",
      "text": "mean() is the average. max() are the smallest and largest.",
      "code": "import numpy as np\na = np.array([2, 4, 6, 8])\nprint(a.mean())\nprint(a.min(), a.max())\nprint(round(a.std(), 2))",
      "line": "Mean() is the average"
    },
    "lesson": {
      "lead": "Four calls sum up an array: the average, the smallest, the largest and the spread.",
      "steps": [
        "a.mean() gives the average.",
        "a.min() and a.max() give the ends of the range.",
        "a.std() gives the standard deviation: how far values spread from the mean."
      ],
      "code": "import numpy as np\na = np.array([2, 4, 6, 8])\nprint(a.mean())\nprint(a.min(), a.max())\nprint(round(a.std(), 2))",
      "output": "5.0\n2 8\n2.24",
      "tip": "min and max give whole numbers back for a whole-number array. mean and std give decimals."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:3}}, {{n:6}}, {{n:9}}, {{n:12}}]. Print its mean, minimum, maximum and standard deviation on separate lines, with the standard deviation rounded to {{n:2}} places.\nThe output is:\n{{out:7.5\n3\n12\n3.35}}",
    "expected": "7.5\n3\n12\n3.35",
    "require": {
      "re": /(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.std\s*\()/,
      "message": "Use a.mean() and a.std()."
    },
    "hint": "Print a.mean(), a.min(), a.max(), then round(a.std(), 2), one per line."
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "arange grid, axis stats",
    "intro": "No new words. Start your own grid, then read totals, means and spread.",
    "task": "Set {{v:start}} = {{n:1}}. Make grid by reshaping np.arange over twelve numbers from start into 4 rows and 3 columns. Print grid after {{s:\"grid:\"}}, then the column totals with axis 0 after {{s:\"cols:\"}}, then the row means with axis 1 rounded to 2 places after {{s:\"means:\"}}, then the minimum and maximum on one line after {{s:\"ends:\"}}, then the standard deviation rounded to 2 places after {{s:\"spread:\"}}.",
    "expected": "grid: [[ 1 2 3]\n[ 4 5 6]\n[ 7 8 9]\n[10 11 12]]\ncols: [22 26 30]\nmeans: [ 2. 5. 8. 11.]\nends: 1 12\nspread: 3.45",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=\s*1\b)(?=[\s\S]*np\.arange\s*\(\s*start\s*,\s*start\s*\+\s*12\s*\))(?=[\s\S]*reshape\s*\(\s*4\s*,\s*3\s*\))(?=[\s\S]*axis\s*=\s*0)(?=[\s\S]*axis\s*=\s*1)(?=[\s\S]*mean\s*\([^)]*\))(?=[\s\S]*\.min\s*\(\s*\))(?=[\s\S]*\.max\s*\(\s*\))(?=[\s\S]*std\s*\()(?=[\s\S]*grid:)(?=[\s\S]*cols:)(?=[\s\S]*means:)(?=[\s\S]*ends:)(?=[\s\S]*spread:)(?=[\s\S]*print\s*\()/,
      "message": "Set start, use arange and reshape, sum with axis=0, mean with axis=1, then min, max and std with all labels."
    },
    "hint": "Use np.arange(start, start + 12).reshape(4, 3), sum(axis=0), mean(axis=1), min, max and std."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a true or false mask",
    "ref": {
      "title": "boolean mask",
      "text": "A comparison on an array gives an array of True and False. a > 3 is a mask: True where the test passes.",
      "code": "import numpy as np\na = np.array([1, 4, 2, 5])\nprint(a > 3)",
      "line": "A comparison on an array gives an array of True and False"
    },
    "lesson": {
      "lead": "Compare an array with a number and NumPy tests every item at once, returning True or False for each.",
      "steps": [
        "Make an array.",
        "Compare it with >, < or ==.",
        "The answer is a mask of True and False values."
      ],
      "code": "import numpy as np\na = np.array([1, 4, 2, 5])\nprint(a > 3)",
      "output": "[False  True False  True]",
      "tip": "The mask has one True or False for each value, in the same order."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:12}}, {{n:5}}, {{n:9}}, {{n:2}}, {{n:15}}]. Print the mask for values below {{n:10}} with {{v:a}} < {{n:10}}, then the mask for values at least {{n:12}}.\nThe output is:\n{{out:[false true true true false]\n[ true false false false true]}}",
    "expected": "[false true true true false]\n[ true false false false true]",
    "require": {
      "re": /(?=[\s\S]*a\s*<\s*10)(?=[\s\S]*a\s*>=\s*12)/,
      "message": "Compare with a < 10 and a >= 12."
    },
    "hint": "Print(a < 10), then print(a >= 12)."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "keep only the matches",
    "ref": {
      "title": "filter with a mask",
      "text": "Put a mask inside the brackets to keep only the values where it is True. a[a > 3] gives the values bigger than 3.",
      "code": "import numpy as np\na = np.array([1, 4, 2, 5])\nprint(a[a > 3])",
      "line": "Put a mask inside the brackets to keep only the values where it is True"
    },
    "lesson": {
      "lead": "A mask is a picker. Put it inside the square brackets and only the True values come out.",
      "steps": [
        "Make a mask with a comparison.",
        "Put the mask inside a[...].",
        "The result holds only the values where the mask is True."
      ],
      "code": "import numpy as np\na = np.array([1, 4, 2, 5])\nprint(a[a > 3])",
      "output": "[4 5]",
      "tip": "The new array is shorter than the old one. The mask decides what stays."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:5}}, {{n:14}}, {{n:8}}, {{n:21}}, {{n:2}}]. Print only the values greater than {{n:10}} using mask filtering on {{v:a}}.\nThe output is:\n{{out:[14 21]}}",
    "expected": "[14 21]",
    "require": {
      "re": /a\s*\[\s*a\s*>\s*10\s*\]/,
      "message": "Filter with a[a > 10]."
    },
    "hint": "print(a[a > 10])."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "pick positions from a list",
    "ref": {
      "title": "fancy indexing",
      "text": "a[[0, 2, 4]] picks several positions at once. Put a list of positions inside the brackets.",
      "code": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[[0, 2, 4]])\nprint(a[[4, 0]])",
      "line": "A[[0, 2, 4]] picks several positions at once"
    },
    "lesson": {
      "lead": "You can ask for more than one position at once by giving a list of indexes.",
      "steps": [
        "Make an array.",
        "Put a list of positions inside the brackets.",
        "Read the values in that order."
      ],
      "code": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[[0, 2, 4]])\nprint(a[[4, 0]])",
      "output": "[10 30 50]\n[50 10]",
      "tip": "The same position can appear twice: a[[1, 1]] gives the second value two times."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:3}}, {{n:6}}, {{n:9}}, {{n:12}}, {{n:15}}]. Print the values at positions {{n:1}} and {{n:3}} with one list of positions, then the values at positions {{n:4}}, {{n:2}} and {{n:0}} in that order.\nThe output is:\n{{out:[ 6 12]\n[15 9 3]}}",
    "expected": "[ 6 12]\n[15 9 3]",
    "require": {
      "re": /a\s*\[\[/,
      "message": "Use a list of positions: a[[1, 3]]."
    },
    "hint": "Print(a[[1, 3]]) then print(a[[4, 2, 0]])."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "put values in order",
    "ref": {
      "title": "np.sort",
      "text": "sort(a) gives a new array in order, from small to large. The old array stays the same.",
      "code": "import numpy as np\na = np.array([30, 10, 20])\nprint(np.sort(a))\nprint(a)",
      "line": "Sort(a) gives a new array in order, from small to large"
    },
    "lesson": {
      "lead": "Sorting puts the smallest value first. np.sort returns a sorted copy.",
      "steps": [
        "Make an array in mixed order.",
        "Call np.sort on it.",
        "The answer is in order; the original is untouched."
      ],
      "code": "import numpy as np\na = np.array([30, 10, 20])\nprint(np.sort(a))\nprint(a)",
      "output": "[10 20 30]\n[30 10 20]",
      "tip": "For numbers, sorting goes from the smallest to the largest."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:9}}, {{n:2}}, {{n:7}}, {{n:4}}, {{n:11}}]. Print a sorted copy made with {{fn:np.sort}}, then print {{v:a}} again to show the original did not change.\nThe output is:\n{{out:[ 2 4 7 9 11]\n[ 9 2 7 4 11]}}",
    "expected": "[ 2 4 7 9 11]\n[ 9 2 7 4 11]",
    "require": {
      "re": /^(?=[\s\S]*\ba\s*=\s*np\.array\s*\()(?=[\s\S]*np\.sort\s*\(\s*a\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make a with np.array, then print np.sort(a) and print a again."
    },
    "hint": "Print(np.sort(a)), then print(a)."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "the positions in order",
    "ref": {
      "title": "np.argsort",
      "text": "Sometimes you need to know where the smallest value is. argsort gives positions instead of values.",
      "code": "import numpy as np\na = np.array([30, 10, 20])\nprint(np.argsort(a))\nprint(a[np.argsort(a)])",
      "line": "Sometimes you need to know where the smallest value is"
    },
    "lesson": {
      "lead": "Sometimes you need to know where the smallest value is. argsort gives positions instead of values.",
      "steps": [
        "Call np.argsort to get the positions in order.",
        "Read the positions: 0 is the first item.",
        "Use them as indexes to get sorted values."
      ],
      "code": "import numpy as np\na = np.array([30, 10, 20])\nprint(np.argsort(a))\nprint(a[np.argsort(a)])",
      "output": "[1 2 0]\n[10 20 30]",
      "tip": "argsort tells you where each value came from. The first position in the answer belongs to the smallest value."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:40}}, {{n:10}}, {{n:30}}, {{n:20}}]. Print the order of positions from {{fn:np.argsort}}, then print {{v:a}} indexed by those positions to show the sorted values.\nThe output is:\n{{out:[1 3 2 0]\n[10 20 30 40]}}",
    "expected": "[1 3 2 0]\n[10 20 30 40]",
    "require": {
      "re": /^(?=[\s\S]*\ba\s*=\s*np\.array\s*\()(?=[\s\S]*np\.argsort\s*\(\s*a\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make a with np.array, then print np.argsort(a) and print a[np.argsort(a)]."
    },
    "hint": "Print(np.argsort(a)), then print(a[np.argsort(a)])."
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "mask, picks and rank order",
    "intro": "No new words. Your own seven numbers, threshold and picks.",
    "task": "Set {{v:numbers_data}} = [5, 2, 8, 1, 9, 4, 7], {{v:threshold}} = {{n:5}}, and {{v:positions}} = [0, 2, 4]. Make numbers with np.array(numbers_data). Print the mask for values at least threshold after {{s:\"mask:\"}}, then only the passing values after {{s:\"keep:\"}}, then those passing values sorted with np.sort after {{s:\"sorted:\"}}, then the values at positions after {{s:\"picks:\"}}, then the order of positions from np.argsort after {{s:\"order:\"}}.",
    "expected": "mask: [ True False True False True False True]\nkeep: [5 8 9 7]\nsorted: [5 7 8 9]\npicks: [5 8 9]\norder: [3 1 5 0 6 2 4]",
    "require": {
      "re": /(?=[\s\S]*\bnumbers_data\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*5\b)(?=[\s\S]*\bpositions\s*=\s*\[)(?=[\s\S]*np\.array\s*\(\s*numbers_data\s*\))(?=[\s\S]*>=)(?=[\s\S]*np\.sort\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*mask:)(?=[\s\S]*keep:)(?=[\s\S]*sorted:)(?=[\s\S]*picks:)(?=[\s\S]*order:)(?=[\s\S]*print\s*\()/,
      "message": "Set numbers_data, threshold and positions, compare with >=, then use np.sort and np.argsort and print all labels."
    },
    "hint": "Make numbers, use numbers >= threshold, numbers[mask], np.sort(keep), numbers[positions] and np.argsort(numbers)."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "join arrays in a row",
    "ref": {
      "title": "np.concatenate",
      "text": "concatenate([a, b]) joins arrays end to end into one longer array. For 2D arrays, axis=0 joins rows and axis=1 joins columns.",
      "code": "import numpy as np\na = np.array([1, 2])\nb = np.array([3, 4])\nprint(np.concatenate([a, b]))",
      "line": "Concatenate([a, b]) joins arrays end to end into one longer array"
    },
    "lesson": {
      "lead": "concatenate puts arrays together end to end, like adding more items to a row.",
      "steps": [
        "Make two arrays.",
        "Give them to np.concatenate inside a list.",
        "Read the one longer array."
      ],
      "code": "import numpy as np\na = np.array([1, 2])\nb = np.array([3, 4])\nprint(np.concatenate([a, b]))",
      "output": "[1 2 3 4]",
      "tip": "For a 2D array, axis=0 stacks rows on top of rows; axis=1 adds columns on the right."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:5}}, {{n:7}}] and {{v:heights}} from [{{n:2}}, {{n:9}}, {{n:4}}]. Print {{fn:np.concatenate}} joined with [{{v:a}}, {{v:heights}}].\nThe output is:\n{{out:[5 7 2 9 4]}}",
    "expected": "[5 7 2 9 4]",
    "require": {
      "re": /concatenate\s*\(/,
      "message": "Use np.concatenate([a, heights])."
    },
    "hint": "print(np.concatenate([a, heights]))."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "stack into a table",
    "ref": {
      "title": "np.stack",
      "text": "stack([a, b]) puts arrays of the same shape one above the other as rows, giving a 2D array. Each array becomes one row.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(np.stack([a, b]))",
      "line": "Stack([a, b]) puts arrays of the same shape one above the other as rows, giving a 2D array"
    },
    "lesson": {
      "lead": "stack does not make a longer row. It puts whole arrays in a new row each, making a table.",
      "steps": [
        "Make two arrays with the same shape.",
        "Pass them to np.stack inside a list.",
        "Read the new 2D array."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(np.stack([a, b]))",
      "output": "[[1 2 3]\n [4 5 6]]",
      "tip": "concatenate([a, b]) gives [1 2 3 4 5 6]. stack([a, b]) gives two rows of three. The shapes must match."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:2}}, {{n:4}}, {{n:6}}] and {{v:widths}} from [{{n:1}}, {{n:3}}, {{n:5}}]. Print {{fn:np.stack}} joined with [{{v:a}}, {{v:widths}}], then print its shape.\nThe output is:\n{{out:[[2 4 6]\n[1 3 5]]\n(2, 3)}}",
    "expected": "[[2 4 6]\n[1 3 5]]\n(2, 3)",
    "require": {
      "re": /np\.stack\s*\(/,
      "message": "Use np.stack([a, widths])."
    },
    "hint": "s = np.stack([a, widths]), then print(s) and print(s.shape)."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "random with a seed",
    "ref": {
      "title": "np.random.default_rng",
      "text": "default_rng(seed) makes a random number generator. With the same seed, the same calls give the same numbers every run.",
      "code": "import numpy as np\nrng = np.random.default_rng(1)\nprint(rng.integers(1, 7, 3))",
      "line": "Default_rng(seed) makes a random number generator"
    },
    "lesson": {
      "lead": "NumPy can pick random numbers. A seed makes the results repeat, so you can check your work.",
      "steps": [
        "Make a generator with default_rng and a seed.",
        "Call rng.integers with the low, high and count.",
        "Run it again: the same seed gives the same answer."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(1)\nprint(rng.integers(1, 7, 3))",
      "output": "[3 4 5]",
      "tip": "The high number stays out, like range(). integers(1, 7, 3) picks from 1 to 6."
    },
    "task": "Set {{v:seed}} to {{n:7}}, {{v:low}} to {{n:0}}, {{v:high}} to {{n:10}} and {{v:count}} to {{n:4}}. Make a seeded generator {{v:rng}} with {{fn:np.random.default_rng}} and {{v:seed}}. Print {{v:count}} whole numbers from {{v:low}} up to but not including {{v:high}} using {{fn:rng.integers}}.\nThe output is:\n{{out:[9 6 6 8]}}",
    "expected": "[9 6 6 8]",
    "require": {
      "re": /^(?=[\s\S]*\bseed\s*=\s*7)(?=[\s\S]*\bcount\s*=\s*4)(?=[\s\S]*\blow\s*=\s*0)(?=[\s\S]*\bhigh\s*=\s*10)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.integers\s*\(\s*low\s*,\s*high\s*,\s*count\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set seed to 7, low to 0, high to 10 and count to 4, make rng with np.random.default_rng(seed) and print rng.integers(low, high, count)."
    },
    "hint": "seed = 7, low = 0, high = 10, count = 4, rng = np.random.default_rng(seed), then print(rng.integers(low, high, count)).",
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "a 2D table",
    "ref": {
      "title": "a 2D array",
      "text": "A 2D array is a table of rows and columns. a[row, col] picks one value.",
      "code": "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(a)\nprint(a[1, 2])",
      "line": "A 2D array is a table of rows and columns"
    },
    "lesson": {
      "lead": "Two rows and three columns make a table. Two numbers inside the brackets pick one cell.",
      "steps": [
        "Make a 2D array from lists of rows.",
        "Put the row and the column inside one pair of brackets.",
        "Both counts start at 0."
      ],
      "code": "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(a)\nprint(a[1, 2])",
      "output": "[[10 20 30]\n [40 50 60]]\n60",
      "tip": "a[1, 2] is row 1, column 2: the second row and the third column."
    },
    "task": "Make a {{n:3}} by {{n:3}} array {{v:a}} with {{fn:np.array}} from rows [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:8}}, {{n:10}}, {{n:12}}] and [{{n:14}}, {{n:16}}, {{n:18}}]. Print the cell at row {{n:0}}, column {{n:2}}, then the cell at row {{n:2}}, column {{n:1}}, then the whole second row with {{v:a}}[{{n:1}}].\nThe output is:\n{{out:6\n16\n[ 8 10 12]}}",
    "expected": "6\n16\n[ 8 10 12]",
    "require": {
      "re": /a\s*\[\s*0\s*,\s*2\s*\]/,
      "message": "Pick a cell with a[0, 2]."
    },
    "hint": "Print(a[0, 2]), print(a[2, 1]) and print(a[1])."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "one column of a table",
    "ref": {
      "title": "a column slice",
      "text": "The colon means every row. a[:, 1] gives every row of column 1.",
      "code": "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(a[:, 1])",
      "line": "The colon means every row"
    },
    "lesson": {
      "lead": "To read down a column, take every row and one column: a[:, col].",
      "steps": [
        "Keep the colon in the row position for every row.",
        "Put the column number after the comma.",
        "Read the values down that column."
      ],
      "code": "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(a[:, 1])",
      "output": "[20 50]",
      "tip": "a[0] is the first row. a[:, 0] is the first column. The colon changes the direction."
    },
    "task": "Make a {{n:3}} by {{n:3}} array {{v:a}} with {{fn:np.array}} from rows [{{n:1}}, {{n:2}}, {{n:3}}], [{{n:4}}, {{n:5}}, {{n:6}}] and [{{n:7}}, {{n:8}}, {{n:9}}]. Print column {{n:2}} using a colon for every row, then print the first {{n:2}} columns as a smaller table.\nThe output is:\n{{out:[3 6 9]\n[[1 2]\n[4 5]\n[7 8]]}}",
    "expected": "[3 6 9]\n[[1 2]\n[4 5]\n[7 8]]",
    "require": {
      "re": /:\s*,/,
      "message": "Take columns with a[:, col] and a[:, 0:2]."
    },
    "hint": "print(a[:, 2]) then print(a[:, 0:2])."
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "join, stack and seeded draws",
    "intro": "No new words. Your own arrays, a stack and your own seed.",
    "task": "Set {{v:left_data}} = [1, 2, 3], {{v:right_data}} = [4, 5, 6], and {{v:seed}} = {{n:7}}. Make left and right with np.array. Print np.concatenate on [left, right] after {{s:\"joined:\"}}, then the table from np.stack on [left, right] after {{s:\"table:\"}}, then column 1 of that table after {{s:\"column:\"}}, then make rng with np.random.default_rng(seed) and print 5 whole numbers from rng.integers(2, 9, 5) after {{s:\"draws:\"}}.",
    "expected": "joined: [1 2 3 4 5 6]\ntable: [[1 2 3]\n[4 5 6]]\ncolumn: [2 5]\ndraws: [8 6 6 8 6]",
    "require": {
      "re": /(?=[\s\S]*\bleft_data\s*=\s*\[)(?=[\s\S]*\bright_data\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*7\b)(?=[\s\S]*np\.array\s*\(\s*left_data\s*\))(?=[\s\S]*np\.array\s*\(\s*right_data\s*\))(?=[\s\S]*np\.concatenate\s*\()(?=[\s\S]*np\.stack\s*\()(?=[\s\S]*:\s*,\s*1\s*\])(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*integers\s*\(\s*2\s*,\s*9\s*,\s*5\s*\))(?=[\s\S]*joined:)(?=[\s\S]*table:)(?=[\s\S]*column:)(?=[\s\S]*draws:)(?=[\s\S]*print\s*\()/,
      "message": "Set left_data, right_data and seed, use np.concatenate, np.stack, table[:, 1], default_rng and integers, and print all labels."
    },
    "hint": "Use np.concatenate, np.stack, table[:, 1], np.random.default_rng(seed) and rng.integers(2, 9, 5)."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "choose with where",
    "ref": {
      "title": "np.where",
      "text": "where(test, yes, no) picks from yes where the test is True and from no where it is False. The test is a mask with the same shape.",
      "code": "import numpy as np\na = np.array([4, 9, 2, 7])\nprint(np.where(a > 5, a, 0))",
      "line": "Where(test, yes, no) picks from yes where the test is True and from no where it is False"
    },
    "lesson": {
      "lead": "where picks one value when a test is True and another when it is False, for every item at once.",
      "steps": [
        "Write the test first.",
        "Give the value to use when True.",
        "Give the value to use when False."
      ],
      "code": "import numpy as np\na = np.array([4, 9, 2, 7])\nprint(np.where(a > 5, a, 0))",
      "output": "[0 9 0 7]",
      "tip": "You can also use words: np.where(a > 5, \"big\", \"small\") gives a text array."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:3}}, {{n:8}}, {{n:5}}, {{n:12}}, {{n:1}}]. Print each value that is at least {{n:5}}, and {{n:0}} for smaller values, using {{fn:np.where}}.\nThe output is:\n{{out:[ 0 8 5 12 0]}}",
    "expected": "[ 0 8 5 12 0]",
    "require": {
      "re": /np\.where\s*\(/,
      "message": "Use np.where(a >= 5, a, 0)."
    },
    "hint": "print(np.where(a >= 5, a, 0))."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "read a CSV file",
    "ref": {
      "title": "np.loadtxt",
      "text": "loadtxt(name, delimiter=\",\") reads numbers from a text file into one array. Give dtype=int for whole numbers.",
      "code": "import numpy as np\nwith open(\"nums.csv\", \"w\") as rates:\n    rates.write(\"1,2\\n3,4\\n\")\nprint(np.loadtxt(\"nums.csv\", delimiter=\",\", dtype=int))",
      "line": "Loadtxt(name, delimiter=\",\") reads numbers from a text file into one array"
    },
    "lesson": {
      "lead": "Numbers are often kept in a CSV file, with commas between values. loadtxt reads the whole file into an array.",
      "steps": [
        "Put the numbers in a text file, one row per line.",
        "Call np.loadtxt with the file name.",
        "Set the delimiter to a comma and dtype to int."
      ],
      "code": "import numpy as np\nwith open(\"nums.csv\", \"w\") as marks:\n    marks.write(\"1,2\\n3,4\\n\")\nprint(np.loadtxt(\"nums.csv\", delimiter=\",\", dtype=int))",
      "output": "[[1 2]\n [3 4]]",
      "tip": "Without delimiter=\",\", loadtxt expects spaces between the values, not commas."
    },
    "task": "Set {{v:rows}} to a text with the two lines {{n:5}},{{n:2}} and {{n:7}},{{n:3}} (separated by a newline). Write {{v:rows}} to a file called {{s:\"temps.csv\"}}. Read it as whole numbers with {{fn:np.loadtxt}} and a comma delimiter, then print the array.\nThe output is:\n{{out:[[5 2]\n[7 3]]}}",
    "expected": "[[5 2]\n[7 3]]",
    "require": {
      "re": /^(?=[\s\S]*\brows\s*=)(?=[\s\S]*open\s*\(\s*["']temps\.csv["'])(?=[\s\S]*np\.loadtxt\s*\(\s*["']temps\.csv["'])(?=[\s\S]*delimiter\s*=\s*["'],["'])(?=[\s\S]*print\s*\()/,
      "message": "Set rows to the two lines \"5,2\" and \"7,3\", write it to temps.csv, then print np.loadtxt(\"temps.csv\", delimiter=\",\", dtype=int)."
    },
    "hint": "rows = \"5,2\\n7,3\", write rows to temps.csv, then print(np.loadtxt(\"temps.csv\", delimiter=\",\", dtype=int)).",
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "save an array",
    "ref": {
      "title": "np.save",
      "text": "np.save writes an array to a file in a form NumPy understands. It keeps the numbers and the shape.",
      "code": "import numpy as np\na = np.array([[1, 2], [3, 4]])\nnp.save(\"table.npy\", a)\nprint(\"saved\")",
      "line": "np.save writes an array to a file in a form NumPy understands"
    },
    "lesson": {
      "lead": "np.save writes an array to a file in a form NumPy understands. It keeps the numbers and the shape.",
      "steps": [
        "Make an array.",
        "Call np.save with a file name and the array.",
        "NumPy adds .npy to the file name."
      ],
      "code": "import numpy as np\na = np.array([[1, 2], [3, 4]])\nnp.save(\"table.npy\", a)\nprint(\"saved\")",
      "output": "saved",
      "tip": "Use np.save only for NumPy arrays. For text that people can read, use np.savetxt or CSV."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:4}}, {{n:8}}, {{n:12}}]. Save it as {{s:\"scores.npy\"}} with {{fn:np.save}}, then print {{out:saved}}. {{fn:np.load}} reads it back when checked.",
    "expected": "saved",
    "require": {
      "re": /^(?=[\s\S]*\ba\s*=\s*np\.array\s*\()(?=[\s\S]*np\.save\s*\(\s*["']scores\.npy["'])(?=[\s\S]*print\s*\()/,
      "message": "Make a with np.array, save it with np.save(\"scores.npy\", ...), then print \"saved\"."
    },
    "hint": "a = np.array([4, 8, 12]), np.save(\"scores.npy\", a), then print(\"saved\").",
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "load an array",
    "ref": {
      "title": "np.load",
      "text": "save. It gives the same values and the same shape.",
      "code": "import numpy as np\na = np.array([1, 2, 3])\nnp.save(\"nums.npy\", a)\ndrops = np.load(\"nums.npy\")\nprint(drops)\nprint(drops.shape)",
      "line": "Save"
    },
    "lesson": {
      "lead": "np.load brings a saved array back. You get the values, shape and type without rebuilding them.",
      "steps": [
        "Save an array with np.save.",
        "Call np.load with the same file name.",
        "Use the array like any other."
      ],
      "code": "import numpy as np\na = np.array([1, 2, 3])\nnp.save(\"nums.npy\", a)\nshifts = np.load(\"nums.npy\")\nprint(shifts)\nprint(shifts.shape)",
      "output": "[1 2 3]\n(3,)",
      "tip": "Save and load are a pair. The file keeps the shape, so a table comes back as a table."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from the rows [{{n:5}}, {{n:6}}] and [{{n:7}}, {{n:8}}]. Save it as {{s:\"grid.npy\"}} with {{fn:np.save}}, load it back into {{v:depths}} with {{fn:np.load}}, then print {{v:depths}} and {{v:depths}}.shape.\nThe output is:\n{{out:[[5 6]\n[7 8]]\n(2, 2)}}",
    "expected": "[[5 6]\n[7 8]]\n(2, 2)",
    "require": {
      "re": /np\.load\s*\(/,
      "message": "Read the array back with np.load."
    },
    "hint": "np.save(\"grid.npy\", a), depths = np.load(\"grid.npy\"), then print(depths) and print(depths.shape)."
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "csv clamp, save and reload",
    "intro": "No new words. Your own two-row CSV, clamp, save and load back.",
    "task": "Set {{v:rows}} = [[4, 9], [2, 6]] and {{v:threshold}} = {{n:5}}. Write {{s:\"river.csv\"}} with one row per pair in rows, each pair joined by a comma. Read it with np.loadtxt as whole numbers and a comma delimiter into flow. Print np.where on flow greater than threshold with matches kept and smaller values set to -1 after {{s:\"clamped:\"}}. Save flow as {{s:\"river.npy\"}} with np.save and print the array loaded back with np.load after {{s:\"loaded:\"}}.",
    "expected": "clamped: [[-1 9]\n[-1 6]]\nloaded: [[4 9]\n[2 6]]",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*5\b)(?=[\s\S]*np\.loadtxt\s*\([^)]*delimiter\s*=\s*["'],["'][^)]*dtype\s*=\s*int|np\.loadtxt\s*\([^)]*dtype\s*=\s*int[^)]*delimiter\s*=\s*["'],["'])(?=[\s\S]*np\.where\s*\([^)]*flow\s*>\s*threshold[^)]*flow\s*,\s*-1\s*\))(?=[\s\S]*np\.save\s*\(\s*["']river\.npy["'])(?=[\s\S]*np\.load\s*\(\s*["']river\.npy["'])(?=[\s\S]*clamped:)(?=[\s\S]*loaded:)(?=[\s\S]*print\s*\()/,
      "message": "Set rows and threshold, write the CSV, use np.loadtxt with a comma delimiter and int dtype, np.where, np.save and np.load, and print clamped: and loaded:."
    },
    "hint": "Write the CSV from rows, load it with delimiter=\",\" and dtype=int, use np.where(flow > threshold, flow, -1), then np.save and np.load."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "a missing number: NaN",
    "ref": {
      "title": "NaN",
      "text": "NaN means Not a Number. It marks a missing value in a float array.",
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nprint(a)\nprint(a.sum())",
      "line": "NaN means Not a Number"
    },
    "lesson": {
      "lead": "Real data has gaps. NumPy marks a missing decimal value with NaN, which stands for Not a Number.",
      "steps": [
        "Make a float array with np.nan in one spot.",
        "Print it to see nan.",
        "Any sum with a NaN in it becomes nan too."
      ],
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nprint(a)\nprint(a.sum())",
      "output": "[ 1. nan  3.]\nnan",
      "tip": "nan is a float, so the array's other values show as decimals with a dot."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:5.0}}, {{fn:np.nan}}, {{n:1.0}}, {{n:4.0}}]. Print {{v:a}}, then print its sum with {{fn:a.sum}}.\nThe output is:\n{{out:[ 5. nan 1. 4.]\nnan}}",
    "expected": "[ 5. nan 1. 4.]\nnan",
    "require": {
      "re": /np\.nan/,
      "message": "Put np.nan in the array."
    },
    "hint": "print(a) then print(a.sum())."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "find the missing values",
    "ref": {
      "title": "np.isnan",
      "text": "isnan(a) gives a True/False mask that is True where a value is NaN. sum() counts them.",
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nprint(np.isnan(a))\nprint(np.isnan(a).sum())",
      "line": "Isnan(a) gives a True/False mask that is True where a value is NaN"
    },
    "lesson": {
      "lead": "isnan turns an array into a mask for missing values. True marks a NaN, False marks a real number.",
      "steps": [
        "Call np.isnan on the array.",
        "Read True where the value is NaN.",
        "Add .sum() to count the True values."
      ],
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nprint(np.isnan(a))\nprint(np.isnan(a).sum())",
      "output": "[False  True False]\n1",
      "tip": "isnan works only on float arrays because NaN itself is a float."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:3.0}}, {{n:6.0}}, {{fn:np.nan}}, {{n:9.0}}]. Print the missing-value mask with {{fn:np.isnan}}, then print how many values are missing by summing the mask.\nThe output is:\n{{out:[false false true false]\n1}}",
    "expected": "[false false true false]\n1",
    "require": {
      "re": /np\.isnan\s*\(/,
      "message": "Use np.isnan(a)."
    },
    "hint": "Print(np.isnan(a)), then print(np.isnan(a).sum())."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "keep the real numbers",
    "ref": {
      "title": "filter out NaN",
      "text": "To work with the real values, flip the missing-value mask with ~ and filter with it.",
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nclean = a[~np.isnan(a)]\nprint(clean)\nprint(clean.mean())",
      "line": "To work with the real values, flip the missing-value mask with ~ and filter with it"
    },
    "lesson": {
      "lead": "To work with the real values, flip the missing-value mask with ~ and filter with it.",
      "steps": [
        "Make a mask with np.isnan(a).",
        "Flip it with ~ so True marks real numbers.",
        "Filter a[...] and use the clean array."
      ],
      "code": "import numpy as np\na = np.array([1.0, np.nan, 3.0])\nclean = a[~np.isnan(a)]\nprint(clean)\nprint(clean.mean())",
      "output": "[1. 3.]\n2.0",
      "tip": "clean has no NaN, so mean gives a real answer. The original array still has its NaN."
    },
    "task": "Make {{v:a}} with {{fn:np.array}} from [{{n:4.0}}, {{fn:np.nan}}, {{n:8.0}}, {{fn:np.nan}}, {{n:12.0}}]. Keep only the real numbers in {{v:clean}} by flipping the missing-value mask with the ~ sign, then print {{v:clean}}, its mean and its size.\nThe output is:\n{{out:[ 4. 8. 12.]\n8.0\n3}}",
    "expected": "[ 4. 8. 12.]\n8.0\n3",
    "require": {
      "re": /~\s*np\.isnan\s*\(/,
      "message": "Flip the mask with ~np.isnan(a)."
    },
    "hint": "clean = a[~np.isnan(a)], then print(clean), print(clean.mean()) and print(clean.size)."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "this is where data science starts",
    "ref": {
      "title": "data science starts here",
      "text": "loadtxt. A column is one slice.",
      "code": "import numpy as np\nwith open(\"scores.csv\", \"w\") as voltages:\n    voltages.write(\"10,20\\n30,40\\n\")\ndata = np.loadtxt(\"scores.csv\", delimiter=\",\", dtype=int)\nfluxes = data[:, 1]\nprint(fluxes)\nprint(fluxes.mean())",
      "line": "Loadtxt"
    },
    "lesson": {
      "lead": "Put the pieces together: read a file, pick a column and ask a question with one line.",
      "steps": [
        "Load the table from a CSV file.",
        "Take one column with a slice.",
        "Ask for its mean, max or mask."
      ],
      "code": "import numpy as np\nwith open(\"scores.csv\", \"w\") as waves:\n    waves.write(\"10,20\\n30,40\\n\")\ndata = np.loadtxt(\"scores.csv\", delimiter=\",\", dtype=int)\ntides = data[:, 1]\nprint(tides)\nprint(tides.mean())",
      "output": "[20 40]\n30.0",
      "tip": "This is where data science starts: a file of numbers becomes an array, and a column becomes an answer."
    },
    "task": "Set {{v:rows}} = [[1, 10], [2, 20], [3, 30]] and {{v:label}} = {{s:\"my column mean is\"}}. Write {{s:\"scores.csv\"}} with one row per pair in rows, each pair joined by a comma. Load it with np.loadtxt and a comma delimiter, take column 1 into speeds, then print {{v:label}} and the mean of speeds.",
    "expected": "my column mean is 20.0",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\blabel\s*=\s*["']my column mean is["'])(?=[\s\S]*np\.loadtxt\s*\([^)]*delimiter)(?=[\s\S]*\bspeeds\s*=\s*\w+\s*\[\s*:\s*,\s*1\s*\])(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set rows and label, load the CSV with np.loadtxt and a delimiter, take column 1 into speeds, then print label and speeds.mean()."
    },
    "hint": "Write the CSV from rows, load with np.loadtxt(..., delimiter=\",\", dtype=int), set speeds = data[:, 1], then print(label, speeds.mean())."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "field readings full pipeline",
    "intro": "One numpy task. Your own CSV with a gap, cleaned, saved and loaded.",
    "task": "Set {{v:rows}} = [[\"nan\", 5], [2, 7], [3, 9]] and {{v:threshold}} = {{n:6}}. Write {{s:\"field.csv\"}} with one row per pair in rows, each pair joined by a comma. Load it with np.loadtxt and a comma delimiter into data. Print data after {{s:\"data:\"}}, take column 0 into col and print its missing-value mask with np.isnan after {{s:\"missing:\"}}, then print col with the missing values removed using ~ after {{s:\"clean:\"}}, its mean after {{s:\"mean:\"}}, the rows where column 1 is over threshold after {{s:\"rows:\"}}, and the shape of clean saved with np.save as {{s:\"clean.npy\"}} and loaded back with np.load after {{s:\"shape:\"}}.",
    "expected": "data: [[nan 5.]\n[ 2. 7.]\n[ 3. 9.]]\nmissing: [ True False False]\nclean: [2. 3.]\nmean: 2.5\nrows: [[2. 7.]\n[3. 9.]]\nshape: (2,)",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*6\b)(?=[\s\S]*np\.loadtxt\s*\([^)]*delimiter)(?=[\s\S]*np\.isnan\s*\([^)]*col\s*\))(?=[\s\S]*~)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\bdata\s*\[\s*:\s*,\s*1\s*\]\s*>\s*threshold)(?=[\s\S]*np\.save\s*\([^)]*clean\.npy)(?=[\s\S]*np\.load\s*\([^)]*clean\.npy)(?=[\s\S]*data:)(?=[\s\S]*missing:)(?=[\s\S]*clean:)(?=[\s\S]*mean:)(?=[\s\S]*rows:)(?=[\s\S]*shape:)(?=[\s\S]*print\s*\()/,
      "message": "Set rows and threshold, use np.loadtxt, np.isnan with ~, a row filter over threshold, np.save and np.load, and print all labels."
    },
    "hint": "Write field.csv from rows, load with np.loadtxt and a comma delimiter, use np.isnan(col) and col[~np.isnan(col)], filter data[:, 1] > threshold, then save and load clean."
  }
];
