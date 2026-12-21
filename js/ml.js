// First ML model: nearest neighbour, least squares, train/test, baselines, overfitting.
// 33 lessons, a challenge after each block of lessons, and one exit ticket.
// Every lesson adds one item to the First ML model reference tab.
// Each demo and task prints a short report, and chart lessons save PNG files,
// so every result can be checked from the output.

export const ML_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "examples in, answer out",
    "ref": {
      "title": "learning from data",
      "text": "Learning from data means finding a pattern in examples. Inputs go in, answers come out.",
      "code": "barns = np.array([1, 2, 3, 4])\nprices = np.array([30, 41, 49, 62])\nprint(barns)   # examples in\nprint(prices)  # answers out",
      "line": "Learning from data means finding a pattern in examples"
    },
    "lesson": {
      "lead": "Learning from data starts with examples. Each example has an input and the answer that goes with it. A model looks for the link between them.",
      "steps": [
        "List the inputs: one number for each example.",
        "List the answers that go with those inputs.",
        "The model will learn the link from these examples."
      ],
      "code": "import numpy as np\nsheds = np.array([1, 2, 3, 4])\nprices = np.array([30, 41, 49, 62])\nprint(\"examples in:\", sheds)\nprint(\"answers out:\", prices)\nprint(\"a model learns the link from examples\")",
      "tip": "The examples are the data. No person writes the final rule by hand; the model finds it from the examples.",
      "output": "examples in: [1 2 3 4]\nanswers out: [30 41 49 62]\na model learns the link from examples"
    },
    "task": "Make {{v:hours}} with {{fn:np.array}} holding {{n:2}}, {{n:4}} and {{n:6}}, and {{v:scores}} holding {{n:55}}, {{n:71}} and {{n:84}}. Print {{s:\"inputs:\"}} with {{v:hours}} and {{s:\"answers:\"}} with {{v:scores}} on separate lines, then print {{s:\"a model learns from examples\"}}. Print exactly: {{out:inputs: [2 4 6]\\nanswers: [55 71 84]\\na model learns from examples}}.",
    "expected": "inputs: [2 4 6]\nanswers: [55 71 84]\na model learns from examples",
    "hint": "Make two arrays, hours for inputs and scores for answers, then print the three lines in order.",
    "require": {
      "re": /np\.array\s*\(/,
      "message": "Put the examples in arrays with np.array([...])."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "features and labels",
    "ref": {
      "title": "features and labels",
      "text": "The input column is called the feature. The answer column is called the label.",
      "code": "size = np.array([1, 2, 3, 4, 5])     # feature\nprice = np.array([30, 40, 50, 63, 71])  # label",
      "line": "The input column is called the feature"
    },
    "lesson": {
      "lead": "Give the two columns their proper names. The feature is the thing you know. The label is the thing you want to predict.",
      "steps": [
        "Call the input column the feature: size.",
        "Call the answer column the label: price.",
        "Keep one number per example in each array."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nprint(\"feature:\", size)\nprint(\"label:\", price)\nprint(\"feature shape:\", size.shape)",
      "tip": "A row is one example. The feature is the input in that row, and the label is the answer in that row.",
      "output": "feature: [1 2 3 4 5]\nlabel: [30 40 50 63 71]\nfeature shape: (5,)"
    },
    "task": "Make {{v:floors}} = {{fn:np.array}}([{{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) as the feature and {{v:rent}} = {{fn:np.array}}([{{n:44}}, {{n:53}}, {{n:62}}, {{n:70}}]) as the label. Print {{s:\"feature:\"}}, {{v:floors}}, {{s:\"label:\"}}, {{v:rent}}, and {{s:\"shape:\"}}, {{v:floors.shape}}. Print exactly: {{out:feature: [2 3 4 5]\\nlabel: [44 53 62 70]\\nshape: (4,)}}.",
    "expected": "feature: [2 3 4 5]\nlabel: [44 53 62 70]\nshape: (4,)",
    "hint": "Make the floors and rent arrays, then print the feature, label and shape of floors.",
    "require": {
      "re": /rent\s*=\s*np\.array/,
      "message": "Name the answer array rent."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "train then predict",
    "ref": {
      "title": "train then predict",
      "text": "Training uses examples to choose the numbers in a model. Prediction puts a new value into the model.",
      "code": "slope = (price[-1] - price[0]) / (size[-1] - size[0])\nintercept = price[0] - slope * size[0]\nprediction = slope * 6 + intercept",
      "line": "Training uses examples to choose the numbers in a model"
    },
    "lesson": {
      "lead": "Training is when the model looks at examples and chooses its numbers. Prediction is when the model uses those numbers on a new example.",
      "steps": [
        "Train: use two examples to get a first slope and intercept.",
        "Predict: put a new size, 6, into the line.",
        "Read the two steps: train, then predict."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nslope = (price[-1] - price[0]) / (size[-1] - size[0])\nintercept = price[0] - slope * size[0]\nprediction = slope * 6 + intercept\nprint(\"trained slope:\", round(slope, 2))\nprint(\"trained intercept:\", round(intercept, 2))\nprint(\"predict size 6:\", round(prediction, 2))",
      "tip": "Here training used only the first and last example. Later lessons use every example to get better numbers.",
      "output": "trained slope: 10.25\ntrained intercept: 19.75\npredict size 6: 81.25"
    },
    "task": "Use {{v:rooms}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:rent}} = {{fn:np.array}}([{{n:25}}, {{n:36}}, {{n:45}}, {{n:55}}, {{n:64}}]). Compute {{v:slope}} from the first and last rows: last rent minus first rent, divided by last rooms minus first rooms. Set {{v:intercept}} = {{v:rent}}[{{n:0}}] - {{v:slope}} * {{v:rooms}}[{{n:0}}]. Print {{s:\"slope:\"}}, {{s:\"intercept:\"}} and {{s:\"predict:\"}} for {{n:6}} rooms, each number rounded to {{n:2}} places. Print exactly: {{out:slope: 9.75\\nintercept: 15.25\\npredict: 73.75}}.",
    "expected": "slope: 9.75\nintercept: 15.25\npredict: 73.75",
    "hint": "Find the slope from the first and last rows, get the intercept, predict for 6 rooms, and print the three lines.",
    "require": {
      "re": /slope\s*\*\s*6\s*\+\s*intercept/,
      "message": "Predict for 6 rooms with slope * 6 + intercept."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a tiny table",
    "ref": {
      "title": "a tiny table of flats",
      "text": "A table holds examples in rows and columns. One column is the feature (flat size), another is the label (price in thousands).",
      "code": "cellars = pd.DataFrame({\"size\": [1, 2, 3, 4, 5],\n                   \"price\": [30, 40, 50, 63, 71]})\nsize = np.array(cellars[\"size\"])\nprice = np.array(cellars[\"price\"])",
      "line": "A table holds examples in rows and columns"
    },
    "lesson": {
      "lead": "Here is our first table: five flats, each with a size and a price. Each row is one example. Each column is one feature or label.",
      "steps": [
        "Import pandas as pd.",
        "Build a DataFrame with a size column and a price column.",
        "Turn each column into a NumPy array for the model."
      ],
      "code": "import numpy as np\nimport pandas as pd\ngarages = pd.DataFrame({\"size\": [1, 2, 3, 4, 5], \"price\": [30, 40, 50, 63, 71]})\nprint(garages)\nsize = np.array(garages[\"size\"])\nprice = np.array(garages[\"price\"])\nprint(\"size:\", size)\nprint(\"price:\", price)",
      "tip": "The price is in thousands, so 30 means 30,000. Keep the units in mind when you read a prediction.",
      "output": "   size  price\n0     1     30\n1     2     40\n2     3     50\n3     4     63\n4     5     71\nsize: [1 2 3 4 5]\nprice: [30 40 50 63 71]"
    },
    "task": "Build a table {{v:floors}} with {{fn:pd.DataFrame}} containing column {{s:\"rooms\"}} with values {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}} and column {{s:\"rent\"}} with values {{n:26}}, {{n:34}}, {{n:43}}, {{n:51}}. Print the table. Set {{v:rooms}} = {{fn:np.array}}({{v:floors}}[{{s:\"rooms\"}}]) and {{v:rent}} = {{fn:np.array}}({{v:floors}}[{{s:\"rent\"}}]), then print {{s:\"rooms:\"}}, {{v:rooms}}, {{s:\"rent:\"}} and {{v:rent}}. Print exactly: {{out:rooms rent\\n0 1 26\\n1 2 34\\n2 3 43\\n3 4 51\\nrooms: [1 2 3 4]\\nrent: [26 34 43 51]}}.",
    "expected": "rooms rent\n0 1 26\n1 2 34\n2 3 43\n3 4 51\nrooms: [1 2 3 4]\nrent: [26 34 43 51]",
    "hint": "Build the DataFrame, print it, turn both columns into NumPy arrays, and print them.",
    "require": {
      "re": /pd\.DataFrame\s*\(/,
      "message": "Put the table in a DataFrame with pd.DataFrame({...})."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "plot the points",
    "ref": {
      "title": "plot the points",
      "text": "A picture helps you see the pattern. Plot the flats as points: size across, price up. Higher sizes sit higher on the page.",
      "code": "plt.figure()\nplt.scatter(size, price)\nplt.savefig(\"flats-points.png\")\nplt.close()",
      "line": "A picture helps you see the pattern"
    },
    "lesson": {
      "lead": "A picture helps you see the pattern. Plot the flats as points: size across, price up. Higher sizes sit higher on the page.",
      "steps": [
        "Start a figure with plt.figure().",
        "Draw the dots with plt.scatter(size, price).",
        "Save the picture as flats-points.png and close it."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nplt.figure()\nplt.scatter(size, price)\nplt.savefig(\"flats-points.png\")\nplt.close()\nprint(\"points:\", len(size))\nprint(\"saved flats-points.png\")",
      "tip": "The points rise from left to right. That shape says a bigger flat tends to cost more.",
      "output": "points: 5\nsaved flats-points.png"
    },
    "task": "Use {{v:pages}} = {{fn:np.array}}([{{n:120}}, {{n:180}}, {{n:240}}, {{n:300}}]) and {{v:price}} = {{fn:np.array}}([{{n:8}}, {{n:11}}, {{n:15}}, {{n:18}}]). Draw a scatter of {{v:price}} against {{v:pages}} with {{fn:plt.scatter}}, save {{s:\"pages-points.png\"}} with {{fn:plt.savefig}}, and close the figure. Print {{s:\"points:\"}}, {{fn:len}}({{v:pages}}), then {{s:\"saved pages-points.png\"}}. Print exactly: {{out:points: 4\\nsaved pages-points.png}}.",
    "expected": "points: 4\nsaved pages-points.png",
    "hint": "Start a figure, draw the scatter, save pages-points.png, close it, and print the two lines.",
    "require": {
      "re": /(?=[\s\S]*scatter\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw the dots with plt.scatter() and save the figure with plt.savefig()."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "garden beds scatter table",
    "intro": "Pick two small arrays, build a table, and save a scatter of your garden beds.",
    "task": "Set {{v:beds}} = {{fn:np.array}}([{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}]), {{v:sacks}} = {{fn:np.array}}([{{n:3}}, {{n:7}}, {{n:8}}, {{n:12}}]) and {{v:filename}} = {{s:\"garden-beds.png\"}}. Print {{v:beds}} after {{s:\"beds:\"}} and {{v:sacks}} after {{s:\"sacks:\"}}. Build {{v:table}} = {{fn:pd.DataFrame}} with columns {{s:\"beds\"}} and {{s:\"sacks\"}}, then print the table. Draw a scatter of {{v:sacks}} against {{v:beds}}, save it to {{v:filename}} with {{fn:plt.savefig}}, close the figure with {{fn:plt.close}}, and print the saved file name after {{s:\"saved:\"}}: {{out:beds: [2 4 6 8]\\nsacks: [ 3 7 8 12]\\nbeds sacks\\n0 2 3\\n1 4 7\\n2 6 8\\n3 8 12\\nsaved: garden-beds.png}}.",
    "expected": "beds: [2 4 6 8]\nsacks: [ 3 7 8 12]\nbeds sacks\n0 2 3\n1 4 7\n2 6 8\n3 8 12\nsaved: garden-beds.png",
    "require": {
      "re": /(?=[\s\S]*\bbeds\s*=\s*np\.array)(?=[\s\S]*\bsacks\s*=\s*np\.array)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*\btable\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*["']beds["'])(?=[\s\S]*["']sacks["'])(?=[\s\S]*plt\.scatter\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Use pd.DataFrame, plt.scatter(), plt.savefig() and plt.close(), and print the results."
    },
    "hint": "Set beds, sacks and filename, print both arrays, build table with those two columns and print it, draw plt.scatter(sacks, beds), savefig(filename), close and print the saved line."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "guess a line",
    "ref": {
      "title": "guess a line",
      "text": "A line model is price = slope * size + intercept. Start by guessing the two numbers.",
      "code": "slope = 10\nintercept = 20\npredicted = slope * size + intercept",
      "line": "A line model is price = slope * size + intercept"
    },
    "lesson": {
      "lead": "A line is a model with two numbers. Guess a slope of 10 and an intercept of 20. For each flat, multiply size by the slope and add the intercept.",
      "steps": [
        "Choose a slope: how much the price rises for one more room.",
        "Choose an intercept: the starting price at size 0.",
        "Compute predicted = slope * size + intercept for every flat."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nslope = 10\nintercept = 20\npredicted = slope * size + intercept\nprint(\"predicted:\", predicted)\nprint(\"actual:   \", price)",
      "tip": "The predicted line is 20 + 10 * size: 30, 40, 50, 60, 70. It sits close to the real prices already, but not exactly.",
      "output": "predicted: [30 40 50 60 70]\nactual:    [30 40 50 63 71]"
    },
    "task": "Use {{v:rooms}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:22}}, {{n:31}}, {{n:44}}, {{n:52}}, {{n:65}}]). Set {{v:slope}} = {{n:11}}, {{v:intercept}} = {{n:10}} and {{v:predicted}} = {{v:slope}} * {{v:rooms}} + {{v:intercept}}. Print {{s:\"predicted:\"}}, {{v:predicted}}, {{s:\"actual:\"}} and {{v:price}}. Print exactly: {{out:predicted: [21 32 43 54 65]\\nactual: [22 31 44 52 65]}}.",
    "expected": "predicted: [21 32 43 54 65]\nactual: [22 31 44 52 65]",
    "hint": "Use slope 11 and intercept 10, compute predicted, and print predicted and actual.",
    "require": {
      "re": /slope\s*\*\s*rooms\s*\+\s*intercept/,
      "message": "Predict with slope * rooms + intercept."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "error is average distance",
    "ref": {
      "title": "error of a line",
      "text": "For each point, miss = actual - predicted. Square every miss so plus and minus do not cancel and big misses count more.",
      "code": "miss = price - predicted\nerror = (miss ** 2).mean()",
      "line": "For each point, miss = actual - predicted"
    },
    "lesson": {
      "lead": "Now we need a number for how wrong the line is. Measure the miss at each point, square it, and take the average. Small error means the line sits close to the points.",
      "steps": [
        "Find each miss: actual price minus predicted price.",
        "Square each miss with miss ** 2.",
        "Take the mean for the line's error."
      ],
      "code": "import numpy as np\nlofts = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nslope = 10\nintercept = 20\npredicted = slope * lofts + intercept\nmiss = price - predicted\nprint(\"misses:\", miss)\nprint(\"squared misses:\", miss ** 2)\nprint(\"error:\", round((miss ** 2).mean(), 2))",
      "tip": "Four misses are tiny and one is 3, so the average squared error is 2.0. The square makes a big miss cost much more.",
      "output": "misses: [0 0 0 3 1]\nsquared misses: [0 0 0 9 1]\nerror: 2.0"
    },
    "task": "Use {{v:rents}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:26}}, {{n:35}}, {{n:47}}, {{n:56}}, {{n:68}}]). Set {{v:slope}} = {{n:9}}, {{v:intercept}} = {{n:15}}, {{v:predicted}} = {{v:slope}} * {{v:rents}} + {{v:intercept}} and {{v:miss}} = {{v:price}} - {{v:predicted}}. Print {{s:\"misses:\"}}, {{v:miss}}, {{s:\"squared misses:\"}}, {{v:miss}} ** {{n:2}}, and {{s:\"error:\"}} with the mean of squared misses rounded to {{n:2}} places. Print exactly: {{out:misses: [2 2 5 5 8]\\nsquared misses: [ 4 4 25 25 64]\\nerror: 24.4}}.",
    "expected": "misses: [2 2 5 5 8]\nsquared misses: [ 4 4 25 25 64]\nerror: 24.4",
    "hint": "Predict with slope 9 and intercept 15, find the misses, square them, and print the misses, squares and rounded mean.",
    "require": {
      "re": /(?=[\s\S]*\*\*\s*2)(?=[\s\S]*\.mean\s*\(\s*\))/,
      "message": "Square each miss with ** 2 and take the mean."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "try three slopes",
    "ref": {
      "title": "try three slopes",
      "text": "Try a few slopes with the same intercept and compute the error for each. The slope with the smallest error is the best of the three.",
      "code": "errors = []\nfor slope in [8, 10, 12]:\n    predicted = slope * size + 20\n    errors.append(((price - predicted) ** 2).mean())\nbest = slopes[int(np.argmin(errors))]",
      "line": "Try a few slopes with the same intercept and compute the error for each"
    },
    "lesson": {
      "lead": "Which slope is best? Try three: 8, 10 and 12. Keep the intercept at 20 and compute the error for each line. The smallest error wins.",
      "steps": [
        "Loop over slopes 8, 10 and 12.",
        "Compute the error for each line.",
        "Pick the slope with the smallest error using np.argmin."
      ],
      "code": "import numpy as np\nporches = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nslopes = [8, 10, 12]\nerrors = []\nfor slope in slopes:\n    predicted = slope * porches + 20\n    error = ((price - predicted) ** 2).mean()\n    errors.append(error)\n    print(\"slope\", slope, \"error\", round(error, 2))\nbest = slopes[int(np.argmin(errors))]\nprint(\"best slope:\", best)",
      "tip": "Slope 10 gives error 2.0, far lower than slope 8 or 12. Trying a few numbers and keeping the best is a simple kind of training.",
      "output": "slope 8 error 59.6\nslope 10 error 2.0\nslope 12 error 32.4\nbest slope: 10"
    },
    "task": "Use {{v:plots}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:20}}, {{n:29}}, {{n:38}}, {{n:49}}, {{n:58}}]). Set {{v:slopes}} = [{{n:7}}, {{n:9}}, {{n:11}}] and keep the starting number at {{n:10}}. For each {{v:slope}} in {{v:slopes}}, predict with {{v:slope}} * {{v:plots}} + {{n:10}}, find the mean squared error, append it to {{v:errors}}, and print {{s:\"slope\"}}, the slope, {{s:\"error\"}} and the error rounded to {{n:2}} places. Then print {{s:\"best slope:\"}} and the slope chosen with {{fn:np.argmin}}. Print exactly: {{out:slope 7 error 74.6\\nslope 9 error 4.2\\nslope 11 error 21.8\\nbest slope: 9}}.",
    "expected": "slope 7 error 74.6\nslope 9 error 4.2\nslope 11 error 21.8\nbest slope: 9",
    "hint": "Loop over slopes 7, 9 and 11 with intercept 10, print each rounded error, keep them in errors, and print the slope at the smallest error.",
    "require": {
      "re": /np\.argmin\s*\(\s*errors\s*\)/,
      "message": "Find the best slope with np.argmin(errors)."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "least squares slope",
    "ref": {
      "title": "least squares slope",
      "text": "Instead of trying slopes by hand, use a formula that gives the best squared error. Subtract each mean, multiply the two differences, and divide two sums.",
      "code": "x_diff = size - size.mean()\ny_diff = price - price.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)",
      "line": "Instead of trying slopes by hand, use a formula that gives the best squared error"
    },
    "lesson": {
      "lead": "Instead of trying slopes by hand, use a formula that gives the best squared error. Subtract each mean, multiply the two differences, and divide two sums.",
      "steps": [
        "Find x_diff = size - size.mean().",
        "Find y_diff = price - price.mean().",
        "Divide np.sum(x_diff * y_diff) by np.sum(x_diff ** 2)."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nx_diff = size - size.mean()\ny_diff = price - price.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nprint(\"x_diff:\", x_diff)\nprint(\"y_diff:\", y_diff)\nprint(\"slope:\", round(slope, 2))",
      "tip": "The formula gives slope 10.5. You did not guess it; the data chose it.",
      "output": "x_diff: [-2. -1.  0.  1.  2.]\ny_diff: [-20.8 -10.8  -0.8  12.2  20.2]\nslope: 10.5"
    },
    "task": "Set {{v:lots}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:24}}, {{n:35}}, {{n:46}}, {{n:57}}, {{n:68}}]). Set {{v:x_diff}} = {{v:lots}} - {{v:lots}}.{{fn:mean}}(), {{v:y_diff}} = {{v:price}} - {{v:price}}.{{fn:mean}}(), and {{v:slope}} = {{fn:np.sum}}({{v:x_diff}} * {{v:y_diff}}) / {{fn:np.sum}}({{v:x_diff}} ** {{n:2}}). Print {{s:\"x_diff:\"}}, {{v:x_diff}}, {{s:\"y_diff:\"}}, {{v:y_diff}}, and {{s:\"slope:\"}} rounded to {{n:2}} places. Print exactly: {{out:x_diff: [-2. -1. 0. 1. 2.]\\ny_diff: [-22. -11. 0. 11. 22.]\\nslope: 11.0}}.",
    "expected": "x_diff: [-2. -1. 0. 1. 2.]\ny_diff: [-22. -11. 0. 11. 22.]\nslope: 11.0",
    "hint": "Subtract the means, multiply the two differences, divide by the sum of squared x differences, and print the three lines.",
    "require": {
      "re": /(?=[\s\S]*x_diff\s*\*\s*y_diff)(?=[\s\S]*x_diff\s*\*\*\s*2)/,
      "message": "Use the least squares formula with x_diff * y_diff and x_diff ** 2."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "least squares line on the points",
    "ref": {
      "title": "least squares intercept and plot",
      "text": "mean(). plot(size, predicted).",
      "code": "intercept = price.mean() - slope * size.mean()\npredicted = slope * size + intercept\nplt.scatter(size, price)\nplt.plot(size, predicted)",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "Get the intercept from the slope, then draw the line on top of the points. The line sits as close as it can in squared error.",
      "steps": [
        "Compute slope with the least squares formula.",
        "Compute intercept = price.mean() - slope * size.mean().",
        "Draw plt.scatter for the points and plt.plot for the line."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nx_diff = size - size.mean()\ny_diff = price - price.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = price.mean() - slope * size.mean()\npredicted = slope * size + intercept\nprint(\"slope:\", round(slope, 2))\nprint(\"intercept:\", round(intercept, 2))\nprint(\"error:\", round(((price - predicted) ** 2).mean(), 2))\nplt.figure()\nplt.scatter(size, price)\nplt.plot(size, predicted)\nplt.savefig(\"flats-line.png\")\nplt.close()\nprint(\"saved flats-line.png\")",
      "tip": "The fitted line has error 0.86, lower than the guessed line. The dots sit close to the line on both sides.",
      "output": "slope: 10.5\nintercept: 19.3\nerror: 0.86\nsaved flats-line.png"
    },
    "task": "Use {{v:farms}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]) and {{v:price}} = {{fn:np.array}}([{{n:15}}, {{n:26}}, {{n:35}}, {{n:46}}]). Fit the least squares {{v:slope}} and {{v:intercept}}, then set {{v:predicted}} = {{v:slope}} * {{v:farms}} + {{v:intercept}}. Print {{s:\"slope:\"}}, {{s:\"intercept:\"}} and {{s:\"error:\"}} rounded to {{n:2}} places. Draw the points with {{fn:plt.scatter}} and the line with {{fn:plt.plot}}, save {{s:\"small-flats.png\"}}, close the figure, and print {{s:\"saved small-flats.png\"}}. Print exactly: {{out:slope: 10.2\\nintercept: 5.0\\nerror: 0.2\\nsaved small-flats.png}}.",
    "expected": "slope: 10.2\nintercept: 5.0\nerror: 0.2\nsaved small-flats.png",
    "hint": "Fit the line, print the slope, intercept and error, draw points and line, save small-flats.png, and print the saved line.",
    "require": {
      "re": /(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Draw the fitted line with plt.plot() and save the figure."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "guess and fit ferry trips",
    "intro": "Pick your own crate and cost arrays, score a guess, fit the least squares line, and plot both.",
    "task": "Set {{v:crates}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]), {{v:cost}} = {{fn:np.array}}([{{n:5}}, {{n:9}}, {{n:12}}, {{n:16}}]), {{v:guess_slope}} = {{n:2}}, {{v:guess_intercept}} = {{n:3}} and {{v:filename}} = {{s:\"ferry-fit.png\"}}. Predict costs with {{v:guess_slope}} * {{v:crates}} + {{v:guess_intercept}}, then print the mean squared error after {{s:\"guess error:\"}} rounded to {{n:2}} places. Fit the least squares slope and intercept, predict the fitted costs, and print {{s:\"slope:\"}}, {{s:\"intercept:\"}} and {{s:\"fit error:\"}} rounded to {{n:2}} places. Draw the points with {{fn:plt.scatter}} and the fitted line with {{fn:plt.plot}}, save the chart to {{v:filename}}, close the figure, and print the saved receipt after {{s:\"saved:\"}}: {{out:guess error: 9.5\\nslope: 3.6\\nintercept: 1.5\\nfit error: 0.05\\nsaved: ferry-fit.png}}.",
    "expected": "guess error: 9.5\nslope: 3.6\nintercept: 1.5\nfit error: 0.05\nsaved: ferry-fit.png",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*np\.array)(?=[\s\S]*\bcost\s*=\s*np\.array)(?=[\s\S]*\bguess_slope\s*=\s*\d)(?=[\s\S]*\bguess_intercept\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*\bguess_pred\s*=)(?=[\s\S]*(?:\*\*\s*2|np\.square))(?=[\s\S]*\bmean\s*\()(?=[\s\S]*\bslope\b)(?=[\s\S]*\bintercept\b)(?=[\s\S]*(?:np\.polyfit\s*\(|np\.sum\s*\())(?=[\s\S]*plt\.scatter\s*\()(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Compute mean squared errors, fit the line, draw plt.scatter and plt.plot, save the PNG and print the results."
    },
    "hint": "Set crates, cost, the guess values and filename, compute the guess error, fit the line, compute the fit error, then draw, save and close the chart."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "predict a new flat",
    "ref": {
      "title": "predict a new row",
      "text": "After training, put a new feature value into the line: prediction = slope * new_value + intercept. The answer is the model's guess for a row it has not seen.",
      "code": "new_size = 6\nprediction = slope * new_size + intercept\nprint(round(prediction, 2))",
      "line": "After training, put a new feature value into the line: prediction = slope * new_value +…"
    },
    "lesson": {
      "lead": "Now use the fitted line on a flat that is not in the table: size 6. Put 6 into slope * size + intercept.",
      "steps": [
        "Fit slope and intercept from the table.",
        "Choose a new size: 6.",
        "Compute prediction = slope * 6 + intercept."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nx_diff = size - size.mean()\ny_diff = price - price.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = price.mean() - slope * size.mean()\nnew_size = 6\nprediction = slope * new_size + intercept\nprint(\"new size:\", new_size)\nprint(\"predicted price:\", round(prediction, 2))\nprint(\"price is in thousands\")",
      "tip": "The model predicts 82.3, about 82,300. It is a guess from the line, not a fact.",
      "output": "new size: 6\npredicted price: 82.3\nprice is in thousands"
    },
    "task": "Use {{v:fields}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:22}}, {{n:33}}, {{n:41}}, {{n:54}}, {{n:62}}]). Fit the least squares {{v:slope}} and {{v:intercept}}, set {{v:new_size}} = {{n:8}} and {{v:prediction}} = {{v:slope}} * {{v:new_size}} + {{v:intercept}}. Print {{s:\"new size:\"}}, {{v:new_size}}, {{s:\"predicted price:\"}} rounded to {{n:2}} places, and {{s:\"price is in thousands\"}}. Print exactly: {{out:new size: 8\\npredicted price: 92.9\\nprice is in thousands}}.",
    "expected": "new size: 8\npredicted price: 92.9\nprice is in thousands",
    "hint": "Fit the line from the table, set new_size to 8, compute the prediction, and print the three lines.",
    "require": {
      "re": /slope\s*\*\s*new_size\s*\+\s*intercept/,
      "message": "Predict with slope * new_size + intercept."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "two points left out",
    "ref": {
      "title": "left-out points",
      "text": "Leave some rows out of training. Fit the line on the rest, then predict the left-out rows.",
      "code": "x_train = size[:3]; y_train = price[:3]\nx_test = size[3:];  y_test = price[3:]\n# fit on train, then score on test",
      "line": "Leave some rows out of training"
    },
    "lesson": {
      "lead": "A model should work on rows it has not seen. Leave out the last two flats, fit on the first three, then measure the error on the two left out.",
      "steps": [
        "Train on the first three rows.",
        "Predict the last two rows.",
        "Measure the test error on those two rows."
      ],
      "code": "import numpy as np\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nx_train = size[:3]\ny_train = price[:3]\nx_test = size[3:]\ny_test = price[3:]\nx_diff = x_train - x_train.mean()\ny_diff = y_train - y_train.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = y_train.mean() - slope * x_train.mean()\npredicted = slope * x_test + intercept\nprint(\"predicted test:\", np.round(predicted, 2))\nprint(\"actual test:\", y_test)\nprint(\"test error:\", round(((y_test - predicted) ** 2).mean(), 2))",
      "tip": "The first three rows give the line 20 + 10 * size. It predicts 60 and 70 for the left-out flats, compared with 63 and 71. The test error is 5.0.",
      "output": "predicted test: [60. 70.]\nactual test: [63 71]\ntest error: 5.0"
    },
    "task": "Use {{v:acres}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}]) and {{v:price}} = {{fn:np.array}}([{{n:18}}, {{n:27}}, {{n:36}}, {{n:48}}, {{n:55}}, {{n:66}}]). Set {{v:x_train}} and {{v:y_train}} to the last {{n:3}} rows, and {{v:x_test}} and {{v:y_test}} to the first {{n:3}} rows. Fit {{v:slope}} and {{v:intercept}} on the training rows, predict {{v:predicted}} = {{v:slope}} * {{v:x_test}} + {{v:intercept}}, and print the rounded predictions, actual test prices, and test error to {{n:2}} places. Print exactly: {{out:predicted test: [20.33 29.33 38.33]\\nactual test: [18 27 36]\\ntest error: 5.44}}.",
    "expected": "predicted test: [20.33 29.33 38.33]\nactual test: [18 27 36]\ntest error: 5.44",
    "hint": "Train on the last three rows, test on the first three rows, and print the rounded predictions, actual prices and test error.",
    "require": {
      "re": /(?=[\s\S]*x_train\s*=\s*acres\[3:\])(?=[\s\S]*x_test\s*=\s*acres\[:3\])/,
      "message": "Use acres[3:] for training and acres[:3] for testing."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "train and test split",
    "ref": {
      "title": "seeded train/test split",
      "text": "permutation(len(x)); train = order[:split]; test = order[split:].",
      "code": "rng = np.random.default_rng(7)\norder = rng.permutation(len(size))\nsplit = int(len(size) * 0.8)\ntrain_idx = order[:split]\ntest_idx = order[split:]",
      "line": "Permutation(len(x)); train = order[:split]; test = order[split:]"
    },
    "lesson": {
      "lead": "With more rows, pick the test rows at random. Shuffle the row numbers with a seed, then cut the list: most rows for training, the rest for testing.",
      "steps": [
        "Make a seeded generator.",
        "Shuffle row numbers with rng.permutation.",
        "Cut the shuffled list into train and test parts."
      ],
      "code": "import numpy as np\nfences = np.arange(1, 11)\nprices = np.array([30, 39, 51, 59, 70, 82, 89, 101, 110, 121])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(fences))\nsplit = int(len(fences) * 0.8)\ntrain_idx = order[:split]\ntest_idx = order[split:]\nprint(\"order:\", order)\nprint(\"train idx:\", train_idx)\nprint(\"test idx:\", test_idx)\nprint(\"train rows:\", len(train_idx), \"test rows:\", len(test_idx))\nprint(\"all rows used once:\", len(set(train_idx) | set(test_idx)) == len(fences))",
      "tip": "The seed makes the split the same every run. The test rows are kept aside, like a practice exam you only open at the end.",
      "output": "order: [8 0 7 1 3 6 2 4 5 9]\ntrain idx: [8 0 7 1 3 6 2 4]\ntest idx: [5 9]\ntrain rows: 8 test rows: 2\nall rows used once: True"
    },
    "task": "Make {{v:yards}} = {{fn:np.arange}}({{n:1}}, {{n:9}}) and {{v:prices}} = {{fn:np.array}}([{{n:30}}, {{n:38}}, {{n:47}}, {{n:55}}, {{n:64}}, {{n:73}}, {{n:81}}, {{n:90}}]). Make {{v:rng}} = {{fn:np.random.default_rng}}({{n:3}}), set {{v:order}} = {{fn:rng.permutation}}({{fn:len}}({{v:yards}})), {{v:split}} = {{fn:int}}({{fn:len}}({{v:yards}}) * {{n:0.75}}), {{v:train_idx}} = {{v:order}}[:{{v:split}}] and {{v:test_idx}} = {{v:order}}[{{v:split}}:]. Print the order, both index lists, both row counts, and whether every row appears once. Print exactly: {{out:order: [6 7 2 1 4 5 3 0]\\ntrain idx: [6 7 2 1 4 5]\\ntest idx: [3 0]\\ntrain rows: 6\ntest rows: 2\\nall rows used once: true}}.",
    "expected": "order: [6 7 2 1 4 5 3 0]\ntrain idx: [6 7 2 1 4 5]\ntest idx: [3 0]\ntrain rows: 6\ntest rows: 2\nall rows used once: true",
    "hint": "Use seed 3, shuffle the eight row numbers, split at 75 percent, and print the order, both index lists, both counts and the used-once check.",
    "require": {
      "re": /(?=[\s\S]*\byards\s*=\s*np\.arange\s*\([\s\S]*prices\s*=\s*np\.array\s*\()(?=[\s\S]*default_rng\s*\(\s*3\s*\))(?=[\s\S]*order\s*=\s*rng\.permutation\s*\(\s*len\s*\(\s*yards\s*\)\s*\))(?=[\s\S]*split\s*=)(?=[\s\S]*train_idx\s*=)(?=[\s\S]*test_idx\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Make yards and prices, seed rng = np.random.default_rng(3), permute len(yards), split into train_idx and test_idx, and print the counts and check.",
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "fit on the train rows",
    "ref": {
      "title": "fit on train",
      "text": "Fit the line using only the train rows: x_train = sizes[train_idx]; y_train = prices[train_idx]. The test rows stay hidden until scoring.",
      "code": "x_train = sizes[train_idx]\ny_train = prices[train_idx]\n# least squares on x_train and y_train",
      "line": "Fit the line using only the train rows: x_train = sizes[train_idx]; y_train = prices[train_idx]"
    },
    "lesson": {
      "lead": "Now train the line on the train part only. Select the train rows with their shuffled numbers, then use the least squares formula on just those rows.",
      "steps": [
        "Split the rows with seed 7.",
        "Take x_train and y_train from the train numbers.",
        "Fit slope and intercept on those rows only."
      ],
      "code": "import numpy as np\nsizes = np.arange(1, 11)\nprices = np.array([30, 39, 51, 59, 70, 82, 89, 101, 110, 121])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(sizes))\nsplit = int(len(sizes) * 0.8)\ntrain_idx = order[:split]\ntest_idx = order[split:]\nx_train = sizes[train_idx]\ny_train = prices[train_idx]\nx_diff = x_train - x_train.mean()\ny_diff = y_train - y_train.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = y_train.mean() - slope * x_train.mean()\nprint(\"train rows:\", len(train_idx))\nprint(\"train slope:\", round(slope, 2))\nprint(\"train intercept:\", round(intercept, 2))",
      "tip": "The test numbers are not used here at all. That keeps the test score honest.",
      "output": "train rows: 8\ntrain slope: 10.05\ntrain intercept: 19.64"
    },
    "task": "Use {{v:gardens}} = {{fn:np.arange}}({{n:1}}, {{n:11}}) and {{v:prices}} = {{fn:np.array}}([{{n:32}}, {{n:40}}, {{n:49}}, {{n:57}}, {{n:65}}, {{n:74}}, {{n:82}}, {{n:90}}, {{n:99}}, {{n:107}}]). Split with {{v:rng}} = {{fn:np.random.default_rng}}({{n:5}}), {{v:order}} = {{fn:rng.permutation}}({{fn:len}}({{v:gardens}})), {{v:split}} = {{fn:int}}({{fn:len}}({{v:gardens}}) * {{n:0.8}}), {{v:train_idx}} = {{v:order}}[:{{v:split}}] and {{v:test_idx}} = {{v:order}}[{{v:split}}:]. Set {{v:x_train}} = {{v:gardens}}[{{v:train_idx}}] and {{v:y_train}} = {{v:prices}}[{{v:train_idx}}]. Fit {{v:slope}} and {{v:intercept}} on the train rows, then print the train row count, slope and intercept rounded to {{n:2}} places. Print exactly: {{out:train rows: 8\\ntrain slope: 8.32\\ntrain intercept: 23.63}}.",
    "expected": "train rows: 8\ntrain slope: 8.32\ntrain intercept: 23.63",
    "hint": "Split with seed 5, select the train rows, fit slope and intercept on them, and print the count, slope and intercept.",
    "require": {
      "re": /gardens\s*\[\s*train_idx\s*\]/,
      "message": "Use only the train rows: gardens[train_idx] and prices[train_idx]."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "score on the test rows",
    "ref": {
      "title": "score on test",
      "text": "mean(). A small test error means the model works on unseen rows.",
      "code": "predicted = slope * x_test + intercept\ntest_error = ((y_test - predicted) ** 2).mean()",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "Last step of the split: open the test rows. Predict them with the line trained on train, then measure the test error.",
      "steps": [
        "Split and fit on train, as before.",
        "Take x_test and y_test from the test numbers.",
        "Predict the test rows and compute the mean squared error."
      ],
      "code": "import numpy as np\ngates = np.arange(1, 11)\nprices = np.array([30, 39, 51, 59, 70, 82, 89, 101, 110, 121])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(gates))\nsplit = int(len(gates) * 0.8)\ntrain_idx = order[:split]\ntest_idx = order[split:]\nx_train = gates[train_idx]\ny_train = prices[train_idx]\nx_diff = x_train - x_train.mean()\ny_diff = y_train - y_train.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = y_train.mean() - slope * x_train.mean()\nx_test = gates[test_idx]\ny_test = prices[test_idx]\npredicted = slope * x_test + intercept\ntest_error = ((y_test - predicted) ** 2).mean()\ntrain_error = ((y_train - (slope * x_train + intercept)) ** 2).mean()\nprint(\"test rows:\", len(test_idx))\nprint(\"test predicted:\", np.round(predicted, 2))\nprint(\"test actual:\", y_test)\nprint(\"train error:\", round(train_error, 2))\nprint(\"test error:\", round(test_error, 2))",
      "tip": "The test error tells you how the model does on rows it did not see during training. That is the score that matters.",
      "output": "test rows: 2\ntest predicted: [ 79.93 120.13]\ntest actual: [ 82 121]\ntrain error: 0.59\ntest error: 2.53"
    },
    "task": "Use {{v:lawns}} = {{fn:np.arange}}({{n:1}}, {{n:11}}) and {{v:prices}} = {{fn:np.array}}([{{n:32}}, {{n:40}}, {{n:49}}, {{n:57}}, {{n:65}}, {{n:74}}, {{n:82}}, {{n:90}}, {{n:99}}, {{n:107}}]). Split with seed {{n:5}} at {{n:0.8}} and fit the line on the train rows. Set {{v:x_test}} = {{v:lawns}}[{{v:test_idx}}] and {{v:y_test}} = {{v:prices}}[{{v:test_idx}}]. Predict {{v:predicted}} = {{v:slope}} * {{v:x_test}} + {{v:intercept}} and compute the test error. Print the test row count, rounded predictions, actual test prices and test error rounded to {{n:2}} places. Print exactly: {{out:test rows: 2\\ntest predicted: [73.57 98.54]\\ntest actual: [74 99]\\ntest error: 0.19}}.",
    "expected": "test rows: 2\ntest predicted: [73.57 98.54]\ntest actual: [74 99]\ntest error: 0.19",
    "hint": "Split the ten rows with seed 5, fit on train, predict the test rows, and print the test count, predictions, actual prices and error.",
    "require": {
      "re": /(?=[\s\S]*test_idx\s*\])(?=[\s\S]*\.mean\s*\(\s*\))/,
      "message": "Score the test rows using test_idx and .mean()."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "seed split on orchard rows",
    "intro": "Pick your own orchard rows and seed, split them, fit a line and score the test rows.",
    "task": "Set {{v:plot_count}} = {{n:12}}, {{v:apples}} = {{fn:np.array}}([{{n:5}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:15}}, {{n:17}}, {{n:20}}, {{n:22}}, {{n:25}}, {{n:27}}, {{n:30}}, {{n:32}}]), {{v:seed}} = {{n:4}}, {{v:train_share}} = {{n:0.75}} and {{v:predict_plot}} = {{n:5}}. Set {{v:plots}} = {{fn:np.arange}} starting at {{n:1}} with {{v:plot_count}} plots. Set {{v:rng}} = {{fn:np.random.default_rng}} with {{v:seed}} and split with {{fn:rng.permutation}} using {{v:train_share}}. Fit a line on the train rows, compute test predictions, and print the slope rounded to {{n:2}} places, the predicted apples for plot {{v:predict_plot}} rounded to {{n:2}} places, the test row count and the test error rounded to {{n:2}} places: {{out:slope: 2.45\\nprediction: 15.0\\ntest rows: 3\\ntest error: 0.18}}.",
    "expected": "slope: 2.45\nprediction: 15.0\ntest rows: 3\ntest error: 0.18",
    "require": {
      "re": /(?=[\s\S]*\bplot_count\s*=\s*\d)(?=[\s\S]*\bapples\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bpredict_plot\s*=\s*\d)(?=[\s\S]*\bplots\s*=\s*np\.arange\s*\(\s*1\s*,)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\([^\n]*train_share)(?=[\s\S]*(?:np\.polyfit\s*\(|np\.sum\s*\())(?=[\s\S]*\bslope\b)(?=[\s\S]*\bintercept\b)(?=[\s\S]*\*\*\s*2)(?=[\s\S]*\bmean\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Seed rng, split with rng.permutation, fit the line, compute the mean squared errors, and print."
    },
    "hint": "Set plot_count, apples, seed, train_share and predict_plot, make plots with arange, split with rng.permutation, fit the line on train, predict test, then print the slope, prediction, test rows and test error."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a classifier with one feature",
    "ref": {
      "title": "classifier",
      "text": "A classifier predicts a label, not a number. In nearest neighbour, the model keeps the training rows, finds the closest row to a new example, and returns that row's label.",
      "code": "weights = np.array([120, 130, 140, 220, 230, 240])\nlabels = np.array([\"apricot\", \"apricot\", \"apricot\", \"nectarine\", \"nectarine\", \"nectarine\"])",
      "line": "A classifier predicts a label, not a number"
    },
    "lesson": {
      "lead": "Now the answer is a label, not a number. Here are six fruits with their weights: three apples, then three pears. A classifier will pick a label for a new fruit.",
      "steps": [
        "Store the feature: weight in grams.",
        "Store the label for each weight: apricot or nectarine.",
        "A new weight gets the label of the closest known weight."
      ],
      "code": "import numpy as np\nweights = np.array([120, 130, 140, 220, 230, 240])\nlabels = np.array([\"apricot\", \"apricot\", \"apricot\", \"nectarine\", \"nectarine\", \"nectarine\"])\nnew_weight = 150\nprint(\"features:\", weights)\nprint(\"labels:\", labels)\nprint(\"new weight:\", new_weight)",
      "tip": "This model is called nearest neighbour. It does not need a formula; it keeps the training rows and looks for the closest one.",
      "output": "features: [120 130 140 220 230 240]\nlabels: ['apricot' 'apricot' 'apricot' 'nectarine' 'nectarine' 'nectarine']\nnew weight: 150"
    },
    "expected": "features: [110 120 130 220 230 240]\nlabels: ['apple' 'apple' 'apple' 'pear' 'pear' 'pear']\nnew weight: 225",
    "hint": "Set weights and labels with np.array and new_weight to 225, then print the three labelled lines.",
    "require": {
      "re": /(?=[\s\S]*\bweights\s*=\s*np\.array)(?=[\s\S]*\blabels\s*=\s*np\.array)(?=[\s\S]*\bnew_weight\s*=\s*\d)(?=[\s\S]*print\s*\()/,
      "message": "Make weights and labels with np.array, pick a new weight and print them."
    },
    "task": "Set {{v:weights}} = {{fn:np.array}}([{{n:110}}, {{n:120}}, {{n:130}}, {{n:220}}, {{n:230}}, {{n:240}}]), {{v:labels}} = {{fn:np.array}}([{{s:\"apple\"}}, {{s:\"apple\"}}, {{s:\"apple\"}}, {{s:\"pear\"}}, {{s:\"pear\"}}, {{s:\"pear\"}}]) and {{v:new_weight}} = {{n:225}}. Print {{v:weights}} after {{s:\"features:\"}}, {{v:labels}} after {{s:\"labels:\"}}, and {{v:new_weight}} after {{s:\"new weight:\"}}: {{out:features: [110 120 130 220 230 240]\\nlabels: ['apple' 'apple' 'apple' 'pear' 'pear' 'pear']\\nnew weight: 225}}."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "distance to every point",
    "ref": {
      "title": "distance to every point",
      "text": "For one feature, the distance between two values is abs(a - b). abs(features - new_value).",
      "code": "distances = np.abs(weights - new_weight)\nclosest = np.argmin(distances)",
      "line": "For one feature, the distance between two values is abs(a - b)"
    },
    "lesson": {
      "lead": "Measure how far the new fruit is from every known weight. For one feature, distance is just the difference without a sign: abs.",
      "steps": [
        "Subtract new_weight from every weight.",
        "Take np.abs to drop the sign.",
        "Find the smallest distance with np.argmin."
      ],
      "code": "import numpy as np\nweights = np.array([120, 130, 140, 220, 230, 240])\nnew_weight = 150\ndistances = np.abs(weights - new_weight)\nprint(\"distances:\", distances)\nprint(\"smallest distance:\", distances.min())\nprint(\"closest index:\", np.argmin(distances))",
      "tip": "The smallest distance is 10 and its index is 2. The weight at index 2 is 140 grams.",
      "output": "distances: [30 20 10 70 80 90]\nsmallest distance: 10\nclosest index: 2"
    },
    "task": "Set {{v:weights}} = {{fn:np.array}}([{{n:90}}, {{n:100}}, {{n:115}}, {{n:190}}, {{n:205}}, {{n:230}}]) and {{v:new_weight}} = {{n:160}}. Set {{v:distances}} = {{fn:np.abs}}({{v:weights}} - {{v:new_weight}}). Print {{s:\"distances:\"}}, {{v:distances}}, {{s:\"smallest distance:\"}}, {{v:distances}}.{{fn:min}}(), and {{s:\"closest index:\"}}, {{fn:np.argmin}}({{v:distances}}). Print exactly: {{out:distances: [70 60 45 30 45 70]\\nsmallest distance: 30\\nclosest index: 3}}.",
    "expected": "distances: [70 60 45 30 45 70]\nsmallest distance: 30\nclosest index: 3",
    "hint": "Subtract 160 from every weight, take the absolute value, and print the distances, smallest distance and argmin.",
    "require": {
      "re": /(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*np\.argmin\s*\()/,
      "message": "Use np.abs() for distances and np.argmin() for the closest index."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "label of the closest",
    "ref": {
      "title": "label of the closest",
      "text": "argmin(distance); prediction = labels[closest]. argmin returns the position of the smallest value.",
      "code": "closest = np.argmin(np.abs(weights - new_weight))\nprediction = labels[closest]",
      "line": "Argmin(distance); prediction = labels[closest]"
    },
    "lesson": {
      "lead": "Once you know the closest index, use it to pick the label. The index points to both the weight and its label.",
      "steps": [
        "Compute distances and get closest = np.argmin(distances).",
        "Read the closest weight: weights[closest].",
        "Read the prediction: labels[closest]."
      ],
      "code": "import numpy as np\nweights = np.array([120, 130, 140, 220, 230, 240])\nlabels = np.array([\"nectarine\", \"nectarine\", \"nectarine\", \"cherry\", \"cherry\", \"cherry\"])\nnew_weight = 150\ndistances = np.abs(weights - new_weight)\nclosest = np.argmin(distances)\nprint(\"closest weight:\", weights[closest])\nprint(\"closest label:\", labels[closest])\nprint(\"prediction:\", labels[closest])",
      "tip": "For a 150 gram fruit, the closest known weight is 140 grams, an nectarine. So the classifier predicts nectarine.",
      "output": "closest weight: 140\nclosest label: nectarine\nprediction: nectarine"
    },
    "task": "Set {{v:weights}} = {{fn:np.array}}([{{n:90}}, {{n:100}}, {{n:115}}, {{n:190}}, {{n:205}}, {{n:230}}]), {{v:labels}} = {{fn:np.array}}([{{s:\"apricot\"}}, {{s:\"apricot\"}}, {{s:\"apricot\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]) and {{v:new_weight}} = {{n:172}}. Set {{v:closest}} = {{fn:np.argmin}}({{fn:np.abs}}({{v:weights}} - {{v:new_weight}})). Print {{s:\"closest weight:\"}}, {{v:weights}}[{{v:closest}}], {{s:\"closest label:\"}}, {{v:labels}}[{{v:closest}}], and {{s:\"prediction:\"}}, {{v:labels}}[{{v:closest}}]. Print exactly: {{out:closest weight: 190\\nclosest label: peach\\nprediction: peach}}.",
    "expected": "closest weight: 190\nclosest label: peach\nprediction: peach",
    "hint": "Find the closest weight to 172, then print its weight, its label and the prediction.",
    "require": {
      "re": /labels\s*\[\s*closest\s*\]/,
      "message": "Pick the label with labels[closest]."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "distance with two features",
    "ref": {
      "title": "distance in two dimensions",
      "text": "With two features, distance uses both: sqrt((a1 - b1)**2 + (a2 - b2)**2). sqrt.",
      "code": "squared = (X - new_point) ** 2\ndistances = np.sqrt(squared.sum(axis=1))",
      "line": "With two features, distance uses both: sqrt((a1 - b1)**2 + (a2 - b2)**2)"
    },
    "lesson": {
      "lead": "Now each fruit has two features: weight and diameter. Distance in two dimensions is the straight-line distance: square both differences, add them, then take the square root.",
      "steps": [
        "Put each row's weight and diameter in X.",
        "Subtract new_point from every row and square each difference.",
        "Sum each row with axis=1, then take np.sqrt."
      ],
      "code": "import numpy as np\nX = np.array([[120, 7.0], [130, 7.2], [140, 7.4], [220, 9.0], [230, 9.2], [240, 9.4]])\nlabels = np.array([\"peach\", \"peach\", \"peach\", \"damson\", \"damson\", \"damson\"])\nnew_point = np.array([150, 7.6])\ndiff = X - new_point\ndistances = np.sqrt(((X - new_point) ** 2).sum(axis=1))\nprint(\"distances:\", distances.round(2))\nprint(\"closest index:\", np.argmin(distances))",
      "tip": "Both features count. The closest row is still [140, 7.4], 10 units away, so the closest index is 2.",
      "output": "distances: [30.01 20.   10.   70.01 80.02 90.02]\nclosest index: 2"
    },
    "task": "Use {{v:X}} = {{fn:np.array}}([[{{n:80}}, {{n:5.0}}], [{{n:90}}, {{n:5.5}}], [{{n:100}}, {{n:6.0}}], [{{n:180}}, {{n:8.0}}], [{{n:190}}, {{n:8.5}}], [{{n:200}}, {{n:9.0}}]]) and {{v:new_point}} = {{fn:np.array}}([{{n:145}}, {{n:7.0}}]). Set {{v:distances}} to the square root of the squared differences summed along axis {{n:1}}, using {{fn:np.sqrt}} and {{fn:sum}}. Print {{s:\"distances:\"}}, the distances rounded to {{n:2}} places, and {{s:\"closest index:\"}}, the index from {{fn:np.argmin}}. Print exactly: {{out:distances: [65.03 55.02 45.01 35.01 45.02 55.04]\\nclosest index: 3}}.",
    "expected": "distances: [65.03 55.02 45.01 35.01 45.02 55.04]\nclosest index: 3",
    "hint": "Subtract the new point from every row, square, sum along axis 1, take the square root, and print the rounded distances and closest index.",
    "require": {
      "re": /(?=[\s\S]*sum\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*np\.sqrt\s*\()/,
      "message": "Sum each row with axis=1 and take np.sqrt()."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "predict with two features",
    "ref": {
      "title": "predict with two features",
      "text": "argmin(distances); prediction = labels[closest].",
      "code": "distances = np.sqrt(((X - new_point) ** 2).sum(axis=1))\nclosest = np.argmin(distances)\nprediction = labels[closest]",
      "line": "Argmin(distances); prediction = labels[closest]"
    },
    "lesson": {
      "lead": "Put the two-feature distance together with the closest label. The model finds the closest row using weight and diameter, then returns its label.",
      "steps": [
        "Compute the distance from new_point to every row in X.",
        "Find closest = np.argmin(distances).",
        "Read the prediction: labels[closest]."
      ],
      "code": "import numpy as np\nX = np.array([[120, 7.0], [130, 7.2], [140, 7.4], [220, 9.0], [230, 9.2], [240, 9.4]])\nlabels = np.array([\"cherry\", \"cherry\", \"cherry\", \"greengage\", \"greengage\", \"greengage\"])\nnew_point = np.array([150, 7.6])\ndistances = np.sqrt(((X - new_point) ** 2).sum(axis=1))\nclosest = np.argmin(distances)\nprint(\"new point:\", new_point.tolist())\nprint(\"closest weight:\", X[closest, 0])\nprint(\"closest diameter:\", X[closest, 1])\nprint(\"predicted label:\", labels[closest])",
      "tip": "The new point [150, 7.6] is closest to [140, 7.4], an cherry. The classifier predicts cherry.",
      "output": "new point: [150.0, 7.6]\nclosest weight: 140.0\nclosest diameter: 7.4\npredicted label: cherry"
    },
    "task": "Use {{v:X}} = {{fn:np.array}}([[{{n:80}}, {{n:5.0}}], [{{n:90}}, {{n:5.5}}], [{{n:100}}, {{n:6.0}}], [{{n:180}}, {{n:8.0}}], [{{n:190}}, {{n:8.5}}], [{{n:200}}, {{n:9.0}}]]), {{v:labels}} = {{fn:np.array}}([{{s:\"nectarine\"}}, {{s:\"nectarine\"}}, {{s:\"nectarine\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]) and {{v:new_point}} = {{fn:np.array}}([{{n:195}}, {{n:8.8}}]). Find the closest row with {{fn:np.argmin}} on the two-feature distances, then print the new point, closest weight, closest diameter and predicted label. Print exactly: {{out:new point: [195.0, 8.8]\\nclosest weight: 200.0\\nclosest diameter: 9.0\\npredicted label: peach}}.",
    "expected": "new point: [195.0, 8.8]\nclosest weight: 200.0\nclosest diameter: 9.0\npredicted label: peach",
    "hint": "Compute the two-feature distances for the new point, find the closest index, and print the point, closest weight, diameter and label.",
    "require": {
      "re": /labels\s*\[\s*closest\s*\]/,
      "message": "Pick the predicted label with labels[closest]."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "two-feature bike lookup",
    "intro": "Pick your own two-feature bike table and queries, then use distances and argmin to look up a type.",
    "task": "Set {{v:bikes}} = {{fn:np.array}}([[{{n:120}}, {{n:7.0}}], [{{n:130}}, {{n:7.2}}], [{{n:140}}, {{n:7.4}}], [{{n:220}}, {{n:9.0}}], [{{n:230}}, {{n:9.2}}], [{{n:240}}, {{n:9.4}}]]), {{v:types}} = {{fn:np.array}}([{{s:\"city\"}}, {{s:\"city\"}}, {{s:\"trail\"}}, {{s:\"trail\"}}, {{s:\"road\"}}, {{s:\"road\"}}]) and {{v:queries}} = {{fn:np.array}}([[{{n:135}}, {{n:7.3}}], [{{n:225}}, {{n:9.1}}]]). Compute the distance from each query to every bike with {{fn:np.sqrt}} and a sum of squared differences along axis {{n:2}}, then find the closest index for each query with {{fn:np.argmin}} along axis {{n:1}}. Set {{v:predictions}} = {{v:types}}[{{v:closest}}] and print the rounded distance table, the closest indices and the predictions: {{out:distances: [[15.0, 5.0, 5.0, 85.02, 95.02, 105.02], [105.02, 95.02, 85.02, 5.0, 5.0, 15.0]]\\nclosest: [1 3]\\npredictions: ['city' 'trail']}}.",
    "expected": "distances: [[15.0, 5.0, 5.0, 85.02, 95.02, 105.02], [105.02, 95.02, 85.02, 5.0, 5.0, 15.0]]\nclosest: [1 3]\npredictions: ['city' 'trail']",
    "require": {
      "re": /(?=[\s\S]*\bbikes\s*=\s*np\.array)(?=[\s\S]*\btypes\s*=\s*np\.array)(?=[\s\S]*\bqueries\s*=\s*np\.array)(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*\*\*\s*2)(?=[\s\S]*sum\s*\([^)]*axis\s*=\s*2)(?=[\s\S]*np\.argmin\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*\bpredictions\s*=\s*types\s*\[\s*closest\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Compute distances with np.sqrt and a sum along axis 2, find closest with np.argmin along axis 1, and print."
    },
    "hint": "Set bikes, types and queries, compute distances with np.sqrt of the squared differences summed on axis 2, take np.argmin on axis 1, map types and print the three lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "accuracy on the test set",
    "ref": {
      "title": "accuracy",
      "text": "Now score the classifier on test fruits. For each test weight, find the closest training weight, then compare the predicted label with the true label.",
      "code": "predictions = np.array([\"damson\", \"damson\", \"loquat\"])\ntest_labels = np.array([\"damson\", \"damson\", \"damson\"])\naccuracy = (predictions == test_labels).mean()",
      "line": "Now score the classifier on test fruits"
    },
    "lesson": {
      "lead": "Now score the classifier on test fruits. For each test weight, find the closest training weight, then compare the predicted label with the true label.",
      "steps": [
        "Predict each test weight with nearest neighbour.",
        "Compare predictions with test_labels.",
        "Take the mean of True and False: that is accuracy."
      ],
      "code": "import numpy as np\nweights = np.array([120, 130, 140, 220, 230, 240])\nlabels = np.array([\"damson\", \"damson\", \"damson\", \"loquat\", \"loquat\", \"loquat\"])\ntest_weights = np.array([135, 145, 205, 215, 125])\ntest_labels = np.array([\"damson\", \"damson\", \"damson\", \"loquat\", \"damson\"])\npredictions = []\nfor paths in test_weights:\n    predictions.append(labels[np.argmin(np.abs(weights - paths))])\npredictions = np.array(predictions)\nprint(\"predictions:\", predictions)\nprint(\"actual:     \", test_labels)\nprint(\"accuracy:\", (predictions == test_labels).mean())",
      "tip": "Four of the five predictions are right, so accuracy is 4 / 5 = 0.8. The model missed one test fruit.",
      "output": "predictions: ['damson' 'damson' 'loquat' 'loquat' 'damson']\nactual:      ['damson' 'damson' 'damson' 'loquat' 'damson']\naccuracy: 0.8"
    },
    "task": "Use {{v:weights}} = {{fn:np.array}}([{{n:100}}, {{n:120}}, {{n:140}}, {{n:240}}, {{n:260}}, {{n:280}}]), {{v:labels}} = {{fn:np.array}}([{{s:\"cherry\"}}, {{s:\"cherry\"}}, {{s:\"cherry\"}}, {{s:\"melon\"}}, {{s:\"melon\"}}, {{s:\"melon\"}}]), {{v:test_weights}} = {{fn:np.array}}([{{n:110}}, {{n:150}}, {{n:230}}, {{n:270}}]) and {{v:test_labels}} = {{fn:np.array}}([{{s:\"cherry\"}}, {{s:\"cherry\"}}, {{s:\"cherry\"}}, {{s:\"melon\"}}]). Predict each test weight with nearest neighbour into a NumPy array {{v:predictions}}. Print the predictions, actual labels and accuracy. Print exactly: {{out:predictions: ['cherry' 'cherry' 'melon' 'melon']\\nactual: ['cherry' 'cherry' 'cherry' 'melon']\\naccuracy: 0.75}}.",
    "expected": "predictions: ['cherry' 'cherry' 'melon' 'melon']\nactual: ['cherry' 'cherry' 'cherry' 'melon']\naccuracy: 0.75",
    "hint": "Predict each of the four test weights with the closest training weight, then print predictions, actual labels and accuracy.",
    "require": {
      "re": /\.mean\s*\(\s*\)/,
      "message": "Compute accuracy with (predictions == test_labels).mean()."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "right and wrong counts",
    "ref": {
      "title": "right and wrong counts",
      "text": "sum(). Count wrong as len(test_labels) - right.",
      "code": "right = (predictions == test_labels).sum()\nwrong = len(test_labels) - right\naccuracy = right / len(test_labels)",
      "line": "Sum()"
    },
    "lesson": {
      "lead": "Accuracy comes from two counts: how many test rows are right, and how many are wrong. True counts as 1, so .sum() counts the right ones.",
      "steps": [
        "Count right = (predictions == test_labels).sum().",
        "Count wrong = len(test_labels) - right.",
        "Divide right by the total for accuracy."
      ],
      "code": "import numpy as np\npredictions = np.array([\"greengage\", \"greengage\", \"lychee\", \"lychee\", \"greengage\"])\ntest_labels = np.array([\"greengage\", \"greengage\", \"greengage\", \"lychee\", \"greengage\"])\nright = (predictions == test_labels).sum()\nwrong = len(test_labels) - right\nprint(\"right:\", right)\nprint(\"wrong:\", wrong)\nprint(\"accuracy:\", round(right / len(test_labels), 2))",
      "tip": "Four right and one wrong make 5 test rows. Accuracy is 4 / 5 = 0.8.",
      "output": "right: 4\nwrong: 1\naccuracy: 0.8"
    },
    "task": "Set {{v:predictions}} = {{fn:np.array}}([{{s:\"berry\"}}, {{s:\"berry\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"berry\"}}, {{s:\"peach\"}}]) and {{v:test_labels}} = {{fn:np.array}}([{{s:\"berry\"}}, {{s:\"berry\"}}, {{s:\"peach\"}}, {{s:\"berry\"}}, {{s:\"berry\"}}, {{s:\"peach\"}}]). Set {{v:streets}} = ({{v:predictions}} == {{v:test_labels}}).{{fn:sum}}() and {{v:wrong}} = {{fn:len}}({{v:test_labels}}) - {{v:streets}}. Print {{s:\"right:\"}}, {{v:streets}}, {{s:\"wrong:\"}}, {{v:wrong}}, and {{s:\"accuracy:\"}}, the share streets rounded to {{n:2}} places. Print exactly: {{out:right: 5\\nwrong: 1\\naccuracy: 0.83}}.",
    "expected": "right: 5\nwrong: 1\naccuracy: 0.83",
    "hint": "Compare the arrays, sum the True values for streets, subtract from 6 for wrong, and print all three lines.",
    "require": {
      "re": /\.sum\s*\(\s*\)/,
      "message": "Count the right predictions with (predictions == test_labels).sum()."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "baseline: predict the mean",
    "ref": {
      "title": "baseline: the mean",
      "text": "A baseline is a simple guess to beat. For numbers, always predict the mean of the train labels.",
      "code": "baseline = y_train.mean()\npredicted = np.full(len(y_test), baseline)\nbaseline_error = ((y_test - predicted) ** 2).mean()",
      "line": "A baseline is a simple guess to beat"
    },
    "lesson": {
      "lead": "Before trusting a model, make it beat a simple guess. For prices, the simplest guess is the mean price of the train rows. Use that same mean for every test flat.",
      "steps": [
        "Compute baseline = y_train.mean().",
        "Predict that mean for every test row with np.full.",
        "Measure the baseline error on the test rows."
      ],
      "code": "import numpy as np\ny_train = np.array([30, 40, 50])\ny_test = np.array([63, 71])\nbaseline = y_train.mean()\npredicted = np.full(len(y_test), baseline)\nbaseline_error = ((y_test - predicted) ** 2).mean()\nprint(\"baseline:\", baseline)\nprint(\"baseline predictions:\", predicted)\nprint(\"baseline error:\", round(baseline_error, 2))",
      "tip": "The mean baseline predicts 40 for both test flats and has error 745.0. Our line scored 5.0 on the same test flats, so the line is far better.",
      "output": "baseline: 40.0\nbaseline predictions: [40. 40.]\nbaseline error: 745.0"
    },
    "task": "Set {{v:y_train}} = {{fn:np.array}}([{{n:22}}, {{n:34}}, {{n:40}}]) and {{v:y_test}} = {{fn:np.array}}([{{n:48}}, {{n:60}}, {{n:28}}]). Set {{v:baseline}} = {{v:y_train}}.{{fn:mean}}() and {{v:predicted}} = {{fn:np.full}}({{fn:len}}({{v:y_test}}), {{v:baseline}}). Print the baseline, the predictions, and the baseline error rounded to {{n:2}} places. Print exactly: {{out:baseline: 32.0\\nbaseline predictions: [32. 32. 32.]\\nbaseline error: 352.0}}.",
    "expected": "baseline: 32.0\nbaseline predictions: [32. 32. 32.]\nbaseline error: 352.0",
    "hint": "Take the mean of y_train, fill a prediction array with it, and print the mean, predictions and rounded test error.",
    "require": {
      "re": /np\.full\s*\(/,
      "message": "Predict the same mean for every test row with np.full()."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "baseline: most common label",
    "ref": {
      "title": "baseline: most common label",
      "text": "For a classifier, the simple guess is the most common label in the training rows. Count the labels, find the winner, and predict it for every test row.",
      "code": "roofs, counts = np.unique(labels, return_counts=True)\nmost_common = roofs[np.argmax(counts)]\npredicted = np.full(len(test_labels), most_common)",
      "line": "For a classifier, the simple guess is the most common label in the training rows"
    },
    "lesson": {
      "lead": "For a classifier, the simple guess is the most common label in the training rows. Count the labels, find the winner, and predict it for every test row.",
      "steps": [
        "Count each label with np.unique(labels, return_counts=True).",
        "Pick the label with the highest count using np.argmax.",
        "Predict that label for every test row and measure accuracy."
      ],
      "code": "import numpy as np\nlabels = np.array([\"loquat\", \"loquat\", \"mango\", \"mango\", \"mango\"])\ntest_labels = np.array([\"loquat\", \"loquat\", \"loquat\", \"mango\", \"loquat\"])\ndrives, counts = np.unique(labels, return_counts=True)\nmost_common = drives[np.argmax(counts)]\npredicted = np.full(len(test_labels), most_common)\nprint(\"labels counted:\", drives, counts)\nprint(\"most common:\", most_common)\nprint(\"baseline accuracy:\", round((predicted == test_labels).mean(), 2))",
      "tip": "Mango is the most common train label, so the baseline predicts mango every time. It gets only 1 of the 5 test rows right: accuracy 0.2.",
      "output": "labels counted: ['loquat' 'mango'] [2 3]\nmost common: mango\nbaseline accuracy: 0.2"
    },
    "task": "Set {{v:labels}} = {{fn:np.array}}([{{s:\"cherry\"}}, {{s:\"mango\"}}, {{s:\"cherry\"}}, {{s:\"mango\"}}, {{s:\"mango\"}}]) and {{v:test_labels}} = {{fn:np.array}}([{{s:\"cherry\"}}, {{s:\"mango\"}}, {{s:\"mango\"}}, {{s:\"cherry\"}}]). Use {{fn:np.unique}} with return counts to find the most common training label, fill {{v:predicted}} with it, and print the most common label, predictions and baseline accuracy rounded to {{n:2}} places. Print exactly: {{out:most common: mango\\nbaseline predictions: ['mango' 'mango' 'mango' 'mango']\\nbaseline accuracy: 0.5}}.",
    "expected": "most common: mango\nbaseline predictions: ['mango' 'mango' 'mango' 'mango']\nbaseline accuracy: 0.5",
    "hint": "Count the training labels, take the most common one, fill a prediction array, and print the label, predictions and rounded accuracy.",
    "require": {
      "re": /(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*return_counts\s*=\s*True)(?=[\s\S]*np\.argmax\s*\()/,
      "message": "Count labels with np.unique(..., return_counts=True) and pick the winner with np.argmax()."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "beat the baseline",
    "ref": {
      "title": "check the model beats the baseline",
      "text": "Compare the model score with the baseline on the same test rows. A model is useful only if it beats the simple baseline.",
      "code": "baseline_accuracy = (baseline_preds == test_labels).mean()\nmodel_accuracy = (predictions == test_labels).mean()\nprint(\"beats baseline:\", model_accuracy > baseline_accuracy)",
      "line": "Compare the model score with the baseline on the same test rows"
    },
    "lesson": {
      "lead": "A model is only useful if it beats the simple guess. Score both on the same test rows, then compare the two numbers.",
      "steps": [
        "Predict the test rows with nearest neighbour.",
        "Predict the most common train label for the baseline.",
        "Print both accuracies and whether the model beats the baseline."
      ],
      "code": "import numpy as np\nweights = np.array([120, 130, 140, 150, 160, 170])\nlabels = np.array([\"lychee\", \"lychee\", \"lychee\", \"lychee\", \"quince\", \"quince\"])\ntest_weights = np.array([125, 145, 165, 185, 195])\ntest_labels = np.array([\"lychee\", \"lychee\", \"quince\", \"quince\", \"quince\"])\npredictions = []\nfor walls in test_weights:\n    predictions.append(labels[np.argmin(np.abs(weights - walls))])\npredictions = np.array(predictions)\nsills, beams = np.unique(labels, return_counts=True)\nmost_common = sills[np.argmax(beams)]\nbaseline_preds = np.full(len(test_labels), most_common)\nbaseline_accuracy = (baseline_preds == test_labels).mean()\nmodel_accuracy = (predictions == test_labels).mean()\nprint(\"baseline accuracy:\", round(baseline_accuracy, 2))\nprint(\"model accuracy:\", round(model_accuracy, 2))\nprint(\"beats baseline:\", model_accuracy > baseline_accuracy)",
      "tip": "The baseline scores 0.4 and the model scores 1.0 on the same five test fruits. The model beats the baseline.",
      "output": "baseline accuracy: 0.4\nmodel accuracy: 1.0\nbeats baseline: True"
    },
    "task": "Use {{v:weights}} = {{fn:np.array}}([{{n:90}}, {{n:100}}, {{n:110}}, {{n:120}}, {{n:130}}, {{n:140}}]) and {{v:labels}} = {{fn:np.array}}([{{s:\"damson\"}}, {{s:\"damson\"}}, {{s:\"damson\"}}, {{s:\"damson\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]). Set {{v:test_weights}} = {{fn:np.array}}([{{n:95}}, {{n:115}}, {{n:135}}, {{n:155}}, {{n:165}}]) and {{v:test_labels}} = {{fn:np.array}}([{{s:\"damson\"}}, {{s:\"damson\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]). Predict each test weight with nearest neighbour, compute the model accuracy, build the most-common-label baseline predictions and baseline accuracy, and print the baseline accuracy and model accuracy, both rounded to {{n:2}} places, and whether the model beats the baseline. Print exactly: {{out:baseline accuracy: 0.4\\nmodel accuracy: 1.0\\nbeats baseline: true}}.",
    "expected": "baseline accuracy: 0.4\nmodel accuracy: 1.0\nbeats baseline: true",
    "hint": "Predict the five test weights, build the most-common-label baseline, print both rounded accuracies and the comparison.",
    "require": {
      "re": /model_accuracy\s*>\s*baseline_accuracy/,
      "message": "Compare the two scores with model_accuracy > baseline_accuracy."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "baseline duel with pet guesses",
    "intro": "Pick your own train and test numbers, model guesses and pet predictions to beat a baseline.",
    "task": "Set {{v:y_train}} = {{fn:np.array}}([{{n:4}}, {{n:6}}, {{n:8}}]), {{v:y_test}} = {{fn:np.array}}([{{n:5}}, {{n:9}}]), {{v:y_model}} = {{fn:np.array}}([{{n:6}}, {{n:8}}]), {{v:preds}} = {{fn:np.array}}([{{s:\"cat\"}}, {{s:\"dog\"}}, {{s:\"cat\"}}, {{s:\"bird\"}}, {{s:\"dog\"}}]) and {{v:actual}} = {{fn:np.array}}([{{s:\"cat\"}}, {{s:\"bird\"}}, {{s:\"cat\"}}, {{s:\"bird\"}}, {{s:\"dog\"}}]). Build the mean baseline with {{fn:np.full}} from the mean of {{v:y_train}} and print the baseline error rounded to {{n:2}} places. Print the model error rounded to {{n:2}} places and whether the model beats the baseline. Count {{v:right}} and {{v:wrong}} by comparing {{v:preds}} and {{v:actual}}, then print the right count, wrong count and accuracy rounded to {{n:2}} places: {{out:baseline error: 5.0\\nmodel error: 1.0\\nbeats baseline: true\\nright: 4\\nwrong: 1\\naccuracy: 0.8}}.",
    "expected": "baseline error: 5.0\nmodel error: 1.0\nbeats baseline: true\nright: 4\nwrong: 1\naccuracy: 0.8",
    "require": {
      "re": /(?=[\s\S]*\by_train\s*=\s*np\.array)(?=[\s\S]*\by_test\s*=\s*np\.array)(?=[\s\S]*\by_model\s*=\s*np\.array)(?=[\s\S]*\bpreds\s*=\s*np\.array)(?=[\s\S]*\bactual\s*=\s*np\.array)(?=[\s\S]*np\.full\s*\()(?=[\s\S]*y_train\.mean\s*\(\s*\))(?=[\s\S]*\*\*\s*2)(?=[\s\S]*\bmean\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*len\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build the np.full baseline, compute mean errors and the accuracy count, and print the results."
    },
    "hint": "Set the five arrays, build the baseline with np.full(len(y_test), y_train.mean()), compute both mean squared errors and the comparison, count right and wrong pets, then print all six lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "overfitting: memorizing rows",
    "ref": {
      "title": "overfitting",
      "text": "Overfitting is when a model memorizes the training rows, including their noise, and fails on new rows.",
      "code": "train_preds = np.array([predict_one(x) for x in x_train])\ntrain_acc = (train_preds == y_train).mean()",
      "line": "Overfitting is when a model memorizes the training rows, including their noise, and fails on…"
    },
    "lesson": {
      "lead": "Now watch a model trick itself. Nearest neighbour looks at the training rows and copies the nearest label. On the training rows it always finds the row itself, so its train score is perfect. New rows show the truth.",
      "steps": [
        "Define predict_one: find the closest training x and return its label.",
        "Predict the training rows: every prediction matches, so train accuracy is 1.0.",
        "Predict the test rows: noisy labels make test accuracy much lower."
      ],
      "code": "import numpy as np\nx_train = np.array([1, 2, 3, 4, 5, 6, 7, 8])\ny_train = np.array([\"B\", \"A\", \"B\", \"B\", \"B\", \"A\", \"A\", \"A\"])\nx_test = np.array([1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2])\ny_test = np.array([\"A\", \"A\", \"A\", \"A\", \"B\", \"B\", \"B\", \"B\"])\ndef predict_one(x_new):\n    closest = np.argmin(np.abs(x_train - x_new))\n    return y_train[closest]\ntrain_preds = np.array([predict_one(x) for x in x_train])\ntest_preds = np.array([predict_one(x) for x in x_test])\ntrain_acc = (train_preds == y_train).mean()\ntest_acc = (test_preds == y_test).mean()\nprint(\"train accuracy:\", train_acc)\nprint(\"test accuracy:\", test_acc)\nprint(\"memorized:\", train_acc == 1.0)",
      "tip": "Train accuracy is 1.0, but test accuracy is only 0.25. The model memorized noisy labels instead of learning the pattern. This is overfitting.",
      "output": "train accuracy: 1.0\ntest accuracy: 0.25\nmemorized: True"
    },
    "task": "Use {{v:x_train}} = {{fn:np.array}}([{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"B\"}}, {{s:\"A\"}}]), {{v:x_test}} = {{fn:np.array}}([{{n:2.2}}, {{n:4.2}}, {{n:6.2}}, {{n:8.2}}]) and {{v:y_test}} = {{fn:np.array}}([{{s:\"B\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"B\"}}]). Define {{fn:predict_one}} to take {{v:x_new}} and return the label of the closest training row using {{fn:np.argmin}} and {{fn:np.abs}}. Compute and print the train accuracy, test accuracy and whether the model memorized the training rows. Print exactly: {{out:train accuracy: 1.0\\ntest accuracy: 0.25\\nmemorized: true}}.",
    "expected": "train accuracy: 1.0\ntest accuracy: 0.25\nmemorized: true",
    "hint": "Write predict_one with argmin, predict both training and test rows, print both mean accuracies and the memorized check.",
    "require": {
      "re": /(?=[\s\S]*np\.argmin\s*\()(?=[\s\S]*\.mean\s*\(\s*\))/,
      "message": "Use np.argmin() for the closest row and .mean() for each accuracy."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "fix one: more rows",
    "ref": {
      "title": "more rows help",
      "text": "More training rows put a known row closer to every new point, so single noisy rows matter less. The test score usually goes up.",
      "code": "distances = np.abs(x_test[:, None] - x_train[None, :])\nclosest = np.argmin(distances, axis=1)\npredictions = y_train[closest]",
      "line": "More training rows put a known row closer to every new point, so single noisy rows matter less"
    },
    "lesson": {
      "lead": "How do you fix overfitting? One way is more rows. With 8 training rows, a noisy label can catch a new point. With 600 rows, the closest row is usually much closer and cleaner.",
      "steps": [
        "Make a big test set with a simple true rule: label True when x is at least 5.",
        "Make a small noisy train set and a big noisy train set from the same rule.",
        "Compare nearest-neighbour accuracy on the test set."
      ],
      "code": "import numpy as np\ndef nn_accuracy(x_train, y_train, x_test, y_test):\n    distances = np.abs(x_test[:, None] - x_train[None, :])\n    closest = np.argmin(distances, axis=1)\n    predictions = y_train[closest]\n    return (predictions == y_test).mean()\nrng = np.random.default_rng(2)\nx_test = rng.uniform(0, 10, 500)\ny_test = x_test >= 5\nx_small = rng.uniform(0, 10, 8)\ny_small = (x_small >= 5) != (rng.random(8) < 0.15)\nx_big = rng.uniform(0, 10, 600)\ny_big = (x_big >= 5) != (rng.random(600) < 0.15)\nacc_small = nn_accuracy(x_small, y_small, x_test, y_test)\nacc_big = nn_accuracy(x_big, y_big, x_test, y_test)\nprint(\"8 rows:\", round(acc_small, 2))\nprint(\"600 rows:\", round(acc_big, 2))\nprint(\"more rows help:\", acc_big > acc_small)\n",
      "tip": "With only 8 rows, one noisy label can own a whole area of the line. With 600 rows, another clean row sits close to new points and the test score rises.",
      "output": "8 rows: 0.49\n600 rows: 0.81\nmore rows help: True"
    },
    "task": "Make {{v:rng}} = {{fn:np.random.default_rng}}({{n:3}}). Set {{v:x_test}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{n:200}}) and {{v:y_test}} = {{v:x_test}} >= {{n:5}}. Set {{v:x_small}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{n:12}}) and {{v:y_small}} = ({{v:x_small}} >= {{n:5}}) != ({{fn:rng.random}}({{n:12}}) < {{n:0.2}}). Set {{v:x_big}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{n:240}}) and {{v:y_big}} = ({{v:x_big}} >= {{n:5}}) != ({{fn:rng.random}}({{n:240}}) < {{n:0.2}}). Define {{fn:nn_accuracy}} with nearest-neighbour distances along axis {{n:1}} and print the small-set accuracy and big-set accuracy, both rounded to {{n:2}} places, and whether more rows help. Print exactly: {{out:12 rows: 0.75\\n240 rows: 0.8\\nmore rows help: true}}.",
    "expected": "12 rows: 0.75\n240 rows: 0.8\nmore rows help: true",
    "hint": "Use seed 3, make the test, small training and big training sets, define nn_accuracy with argmin along axis 1, and print both scores and the check.",
    "require": {
      "re": /(?=[\s\S]*uniform\s*\()(?=[\s\S]*axis\s*=\s*1)/,
      "message": "Use rng.uniform() for the rows and axis=1 for nearest-neighbour distances."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "fix two: a simpler model",
    "ref": {
      "title": "a simpler model",
      "text": "A simpler, less jumpy model ignores single noisy rows. Let the 3 nearest rows vote and take the majority label instead of trusting one row.",
      "code": "nearest3 = np.argsort(distances, axis=1)[:, :3]\nvotes = y_train[nearest3]\npred3 = votes.sum(axis=1) >= 2",
      "line": "A simpler, less jumpy model ignores single noisy rows"
    },
    "lesson": {
      "lead": "The second fix is a simpler, steadier model. Instead of copying the single closest label, let the 3 closest rows vote. Two votes out of three win, so one noisy row can no longer decide alone.",
      "steps": [
        "Compute distances from every test row to every train row.",
        "Use np.argsort to take the 3 closest rows for each test row.",
        "Take a majority vote: True when at least 2 of the 3 labels are True."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nx_train = rng.uniform(0, 10, 80)\ny_train = (x_train >= 5) != (rng.random(80) < 0.15)\nx_test = rng.uniform(0, 10, 400)\ny_test = x_test >= 5\ndistances = np.abs(x_test[:, None] - x_train[None, :])\npred1 = y_train[np.argmin(distances, axis=1)]\nnearest3 = np.argsort(distances, axis=1)[:, :3]\nvotes = y_train[nearest3]\npred3 = votes.sum(axis=1) >= 2\nprint(\"1 neighbour:\", round((pred1 == y_test).mean(), 2))\nprint(\"3 neighbour vote:\", round((pred3 == y_test).mean(), 2))\nprint(\"vote is steadier:\", (pred3 == y_test).mean() > (pred1 == y_test).mean())",
      "tip": "The 3-neighbour vote ignores one noisy row and follows the group. That makes it steadier on new points.",
      "output": "1 neighbour: 0.9\n3 neighbour vote: 0.98\nvote is steadier: True"
    },
    "task": "Make {{v:seed}} = {{n:2}} and {{v:rng}} = {{fn:np.random.default_rng}}({{v:seed}}). Set {{v:x_train}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{n:70}}), {{v:y_train}} = ({{v:x_train}} >= {{n:5}}) != ({{fn:rng.random}}({{n:70}}) < {{n:0.15}}), {{v:x_test}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{n:300}}) and {{v:y_test}} = {{v:x_test}} >= {{n:5}}. Compare one-neighbour predictions with a vote of the three closest rows, then print both accuracies rounded to {{n:2}} places and whether the vote is steadier. Print exactly: {{out:1 neighbour: 0.82\\n3 neighbour vote: 0.92\\nvote is steadier: true}}.",
    "expected": "1 neighbour: 0.82\n3 neighbour vote: 0.92\nvote is steadier: true",
    "hint": "Make the noisy train and test sets with seed 2, compare one neighbour with the three-neighbour vote, and print the three lines.",
    "require": {
      "re": /^(?=[\s\S]*seed = 2)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.argsort\s*\([^)]*\))(?=[\s\S]*\[\s*:\s*,\s*:\s*3\s*\])(?=[\s\S]*>= 2)(?=[\s\S]*print\s*\(\s*"1 neighbour:")(?=[\s\S]*print\s*\(\s*"3 neighbour vote:")(?=[\s\S]*print\s*\(\s*"vote is steadier:")/,
      "message": "Set seed = 2, make the train/test data from rng, use np.argsort() and a majority vote of three, and print both accuracies.",
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: read the CSV",
    "ref": {
      "title": "project: read a CSV",
      "text": "Time for a small project. A learner has a table of study hours and whether they passed. Write the CSV, read it with Pandas, and choose the feature and the label.",
      "code": "my_lots = pd.read_csv(\"exam.csv\")\nX = np.array(my_lots[\"hours\"])\ny = np.array(my_lots[\"passed\"])",
      "line": "Time for a small project"
    },
    "lesson": {
      "lead": "Time for a small project. A learner has a table of study hours and whether they passed. Write the CSV, read it with Pandas, and choose the feature and the label.",
      "steps": [
        "Write the CSV text into exam.csv.",
        "Read it with pd.read_csv(\"exam.csv\").",
        "Choose hours as the feature X and passed as the label y."
      ],
      "code": "import numpy as np\nimport pandas as pd\nwith open(\"exam.csv\", \"w\") as my_floors:\n    my_floors.write(\"\"\"hours,passed\n1,0\n1.5,0\n2,0\n2.5,0\n3,0\n3.5,0\n4,0\n4.5,1\n5,1\n5.5,1\n6,1\n6.5,1\n7,1\n7.5,1\n8,1\n\"\"\")\nmy_rents = pd.read_csv(\"exam.csv\")\nX = np.array(my_rents[\"hours\"])\ny = np.array(my_rents[\"passed\"])\nprint(\"rows:\", len(my_rents))\nprint(\"columns:\", list(my_rents.columns))\nprint(\"feature: hours, label: passed\")\nprint(my_rents.head(3).to_string(index=False))",
      "tip": "The CSV has 15 rows and two columns. hours is the feature, and passed (0 or 1) is the label we want to predict.",
      "output": "rows: 15\ncolumns: ['hours', 'passed']\nfeature: hours, label: passed\n hours  passed\n   1.0       0\n   1.5       0\n   2.0       0"
    },
    "task": "Write a CSV named {{s:\"study_hours.csv\"}} with header {{s:\"study_hours,passed\"}} and rows {{n:1}},{{n:0}}; {{n:2}},{{n:0}}; {{n:2.5}},{{n:0}}; {{n:3.5}},{{n:1}}; {{n:4.5}},{{n:1}}; {{n:5.5}},{{n:1}}. Read it with {{fn:pd.read_csv}}, set {{v:X}} = {{fn:np.array}}({{v:lanes}}[{{s:\"study_hours\"}}]) and {{v:avenues}} = {{fn:np.array}}({{v:lanes}}[{{s:\"passed\"}}]), and print the row count, columns, a line saying {{s:\"feature: study_hours, label: passed\"}}, and the first {{n:3}} rows without the index. Print exactly: {{out:rows: 6\\ncolumns: ['study_hours', 'passed']\\nfeature: study_hours, label: passed\\nstudy_hours passed\\n1.0 0\\n2.0 0\\n2.5 0}}.",
    "expected": "rows: 6\ncolumns: ['study_hours', 'passed']\nfeature: study_hours, label: passed\nstudy_hours passed\n1.0 0\n2.0 0\n2.5 0",
    "hint": "Write the six-row CSV, read it with Pandas, take the two columns as arrays, and print the rows, columns, feature line and first three rows.",
    "require": {
      "re": /pd\.read_csv\s*\(/,
      "message": "Read the table with pd.read_csv()."
    }
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "overfit check with trail CSV",
    "intro": "Pick your own train and test points for nearest neighbour, write a small CSV and print accuracy.",
    "task": "Set {{v:x_train}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"A\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"B\"}}]), {{v:x_test}} = {{fn:np.array}}([{{n:1.5}}, {{n:2.5}}, {{n:3.5}}, {{n:4.5}}]), {{v:y_test}} = {{fn:np.array}}([{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"B\"}}, {{s:\"A\"}}]), {{v:distance}} = [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}] and {{v:stamp}} = [{{s:\"early\"}}, {{s:\"early\"}}, {{s:\"mid\"}}, {{s:\"late\"}}, {{s:\"late\"}}]. Define nearest-neighbour {{fn:predict_one}} with {{fn:np.argmin}} and print the train accuracy and test accuracy. Build {{v:df}} = {{fn:pd.DataFrame}} with columns {{s:\"distance\"}} and {{s:\"stamp\"}}, write it to {{s:\"trail.csv\"}} without the index, read it with {{fn:pd.read_csv}}, and print the row count and the line {{s:\"feature: distance, label: stamp\"}}: {{out:train accuracy: 1.0\\ntest accuracy: 0.5\\nrows: 5\\nfeature: distance, label: stamp}}.",
    "expected": "train accuracy: 1.0\ntest accuracy: 0.5\nrows: 5\nfeature: distance, label: stamp",
    "require": {
      "re": /(?=[\s\S]*\bx_train\s*=\s*np\.array)(?=[\s\S]*\by_train\s*=\s*np\.array)(?=[\s\S]*\bx_test\s*=\s*np\.array)(?=[\s\S]*\by_test\s*=\s*np\.array)(?=[\s\S]*\bdistance\s*=\s*\[)(?=[\s\S]*\bstamp\s*=\s*\[)(?=[\s\S]*def predict_one\s*\()(?=[\s\S]*np\.argmin\s*\()(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*to_csv\s*\(\s*["']trail\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']trail\.csv["']\s*\))(?=[\s\S]*\bmean\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define predict_one with np.argmin, write and read trail.csv with pd.read_csv, and print the results."
    },
    "hint": "Set the four arrays and the distance and stamp columns, define predict_one with np.argmin, score train and test rows, write and read trail.csv, then print the four lines."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "project: split the table",
    "ref": {
      "title": "project: split the table",
      "text": "Read the CSV into a DataFrame, take the feature and label as NumPy arrays, shuffle the row numbers with a seeded generator, and cut them into train and test parts.",
      "code": "order = rng.permutation(len(df))\nsplit = int(len(df) * 0.75)\ntrain_idx = order[:split]\ntest_idx = order[split:]",
      "line": "Read the CSV into a DataFrame, take the feature and label as NumPy arrays, shuffle the row…"
    },
    "lesson": {
      "lead": "Now split the exam table into train and test rows. Shuffle the row numbers with seed 7, put 75 percent in train, and keep the rest for testing.",
      "steps": [
        "Write and read exam.csv with Pandas.",
        "Take hours and passed as NumPy arrays.",
        "Shuffle row numbers with seed 7 and split 75 / 25."
      ],
      "code": "import numpy as np\nimport pandas as pd\nwith open(\"exam.csv\", \"w\") as my_fields:\n    my_fields.write(\"\"\"hours,passed\n1,0\n1.5,0\n2,0\n2.5,0\n3,0\n3.5,0\n4,0\n4.5,1\n5,1\n5.5,1\n6,1\n6.5,1\n7,1\n7.5,1\n8,1\n\"\"\")\nmy_acres = pd.read_csv(\"exam.csv\")\nX = np.array(my_acres[\"hours\"])\nmy_yards = np.array(my_acres[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(my_acres))\nsplit = int(len(my_acres) * 0.75)\ntrain_idx = order[:split]\ntest_idx = order[split:]\nprint(\"train rows:\", len(train_idx))\nprint(\"test rows:\", len(test_idx))\nprint(\"all rows used once:\", len(set(train_idx) | set(test_idx)) == len(my_acres))",
      "tip": "The 15 rows split into 11 train rows and 4 test rows. No row appears in both parts.",
      "output": "train rows: 11\ntest rows: 4\nall rows used once: True"
    },
    "task": "Write a CSV named {{s:\"science.csv\"}} with header {{s:\"hours,passed\"}} and rows {{n:1}},{{n:0}}; {{n:1.5}},{{n:0}}; {{n:2}},{{n:0}}; {{n:3}},{{n:1}}; {{n:4}},{{n:1}}; {{n:5}},{{n:1}}; {{n:6}},{{n:1}}; {{n:7}},{{n:1}}. Read it with {{fn:pd.read_csv}}, set {{v:X}} and {{v:houses}} from its columns, then shuffle its rows with seed {{n:3}} and split at {{n:0.75}} into {{v:train_idx}} and {{v:test_idx}}. Print the train row count, test row count and whether every row is used once. Print exactly: {{out:train rows: 6\ntest rows: 2\\nall rows used once: true}}.",
    "expected": "train rows: 6\ntest rows: 2\nall rows used once: true",
    "hint": "Write and read the eight-row CSV, shuffle its rows with seed 3, split at 75 percent, and print the counts and used-once check.",
    "require": {
      "re": /(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*0\.75)/,
      "message": "Shuffle with rng.permutation() and split at 0.75."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: train, test, accuracy",
    "ref": {
      "title": "project: accuracy and meaning",
      "text": "mean(). Finish with one line that says what the score means.",
      "code": "distances = np.abs(X_test[:, None] - X_train[None, :])\nclosest = np.argmin(distances, axis=1)\npredictions = y_train[closest]\naccuracy = (predictions == y_test).mean()",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "Finish the project: train on the train rows, predict the test rows, and score. Then say in one line what the score means.",
      "steps": [
        "Read exam.csv and split the rows with seed 7.",
        "Train nearest neighbour on X_train and y_train.",
        "Predict X_test, print accuracy, and print what it means."
      ],
      "code": "import numpy as np\nimport pandas as pd\nwith open(\"exam.csv\", \"w\") as my_streets:\n    my_streets.write(\"\"\"hours,passed\n1,0\n1.5,0\n2,0\n2.5,0\n3,0\n3.5,0\n4,0\n4.5,1\n5,1\n5.5,1\n6,1\n6.5,1\n7,1\n7.5,1\n8,1\n\"\"\")\nmy_lanes = pd.read_csv(\"exam.csv\")\nX = np.array(my_lanes[\"hours\"])\nmy_avenues = np.array(my_lanes[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(my_lanes))\nsplit = int(len(my_lanes) * 0.75)\ntrain_idx = order[:split]\ntest_idx = order[split:]\nX_train = X[train_idx]\ny_train = my_avenues[train_idx]\nX_test = X[test_idx]\ny_test = my_avenues[test_idx]\ndistances = np.abs(X_test[:, None] - X_train[None, :])\nclosest = np.argmin(distances, axis=1)\npredictions = y_train[closest]\naccuracy = (predictions == y_test).mean()\nprint(\"predictions:\", predictions)\nprint(\"actual:     \", y_test)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"meaning: more study hours link to passing\")",
      "tip": "The model uses the nearest training row in hours to predict pass or fail. Accuracy says how often it is right on rows it did not train on.",
      "output": "predictions: [0 0 1 1]\nactual:      [0 0 1 1]\naccuracy: 1.0\nmeaning: more study hours link to passing"
    },
    "task": "Set {{v:hours}} = [{{n:1}}, {{n:1.5}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}], {{v:passed}} = [{{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}], {{v:seed}} = {{n:3}} and {{v:train_share}} = {{n:0.75}}. Write {{v:hours}} and {{v:passed}} to {{s:\"science.csv\"}} with header {{s:\"hours,passed\"}}, read it with {{fn:pd.read_csv}}, set {{v:X}} and {{v:y}} from its columns, then shuffle its rows with {{fn:np.random.default_rng}} using {{v:seed}} and split at {{v:train_share}} into {{v:train_idx}} and {{v:test_idx}}. Train a nearest-neighbour classifier on the training rows, predict the test rows with {{fn:np.argmin}} along axis {{n:1}}, and print the predictions, actual labels, accuracy rounded to {{n:2}} places, and {{s:\"meaning: more hours link to passing\"}}: {{out:predictions: [0 0]\\nactual: [1 0]\\naccuracy: 0.5\\nmeaning: more hours link to passing}}.",
    "expected": "predictions: [0 0]\nactual: [1 0]\naccuracy: 0.5\nmeaning: more hours link to passing",
    "hint": "Set hours, passed, seed and train_share, write and read science.csv, shuffle with default_rng(seed) and permutation, split at train_share, predict with np.argmin on axis 1, compute accuracy, then print the four lines.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*\[)(?=[\s\S]*\bpassed\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*(?:(?:with\s+)?open\s*\(\s*["']science\.csv["']|to_csv\s*\(\s*["']science\.csv["']))(?=[\s\S]*pd\.read_csv\s*\(\s*["']science\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*permutation\s*\()(?=[\s\S]*int\s*\([^\n]*train_share)(?=[\s\S]*np\.argmin\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*\bmean\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write and read science.csv, split the rows with seed and train_share, predict with np.argmin along axis 1, compute accuracy and print the four lines."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "the unit recap",
    "ref": {
      "title": "first ML model recap",
      "text": "A first model is a few numbers learned from data. Fit a line with least squares, test on held-out rows, compare with a baseline, and watch for overfitting.",
      "code": "slope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = price.mean() - slope * size.mean()\naccuracy = (predictions == test_labels).mean()",
      "line": "A first model is a few numbers learned from data"
    },
    "lesson": {
      "lead": "One program with the whole unit: fit a line, predict a new flat, run a classifier, compare with the baseline, and save the picture.",
      "steps": [
        "Fit the least squares line and predict size 6.",
        "Train nearest neighbour on fruit weights and score the test fruits.",
        "Compare with the most-common-label baseline and save the line plot."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nsize = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nx_diff = size - size.mean()\ny_diff = price - price.mean()\nslope = np.sum(x_diff * y_diff) / np.sum(x_diff ** 2)\nintercept = price.mean() - slope * size.mean()\nprint(\"slope:\", round(slope, 2))\nprint(\"intercept:\", round(intercept, 2))\nprint(\"price for size 6:\", round(slope * 6 + intercept, 2))\nweights = np.array([120, 130, 140, 220, 230, 240])\nlabels = np.array([\"mango\", \"mango\", \"apricot\", \"apricot\", \"apricot\", \"apricot\"])\ntest_w = np.array([135, 145, 205, 215, 125])\ntest_y = np.array([\"mango\", \"mango\", \"mango\", \"apricot\", \"mango\"])\npredictions = np.array([labels[np.argmin(np.abs(weights - my_houses))] for my_houses in test_w])\naccuracy = (predictions == test_y).mean()\nmy_flats, my_sheds = np.unique(labels, return_counts=True)\nmost_common = my_flats[np.argmax(my_sheds)]\nbase = (np.full(len(test_y), most_common) == test_y).mean()\nprint(\"model accuracy:\", round(accuracy, 2))\nprint(\"baseline accuracy:\", round(base, 2))\nprint(\"beats baseline:\", accuracy > base)\nplt.figure()\nplt.scatter(size, price)\nplt.plot(size, slope * size + intercept)\nplt.savefig(\"ml-recap.png\")\nplt.close()\nprint(\"saved ml-recap.png\")",
      "tip": "Fit, predict, test, and compare with a baseline. Those four habits carry into every model you build next.",
      "output": "slope: 10.5\nintercept: 19.3\nprice for size 6: 82.3\nmodel accuracy: 0.6\nbaseline accuracy: 0.2\nbeats baseline: True\nsaved ml-recap.png"
    },
    "task": "Use {{v:flats}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]) and {{v:price}} = {{fn:np.array}}([{{n:20}}, {{n:32}}, {{n:43}}, {{n:54}}, {{n:67}}]). Fit the least squares line and print the slope, intercept and predicted price for {{n:6}} rooms, rounded to {{n:2}} places. For a classifier use {{v:weights}} = {{fn:np.array}}([{{n:100}}, {{n:110}}, {{n:120}}, {{n:220}}, {{n:230}}, {{n:240}}]), {{v:labels}} = {{fn:np.array}}([{{s:\"greengage\"}}, {{s:\"greengage\"}}, {{s:\"greengage\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]), {{v:test_w}} = {{fn:np.array}}([{{n:115}}, {{n:135}}, {{n:215}}, {{n:235}}]) and {{v:test_y}} = {{fn:np.array}}([{{s:\"greengage\"}}, {{s:\"greengage\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}]). Print the model accuracy and baseline accuracy rounded to {{n:2}} places, and whether the model beats the baseline. Draw the points and fitted line, save {{s:\"first-model-recap.png\"}}, close the figure, and print {{s:\"saved first-model-recap.png\"}}. Print exactly: {{out:slope: 11.6\\nintercept: 8.4\\nprice for size 6: 78.0\\nmodel accuracy: 1.0\\nbaseline accuracy: 0.5\\nbeats baseline: true\\nsaved first-model-recap.png}}.",
    "expected": "slope: 11.6\nintercept: 8.4\nprice for size 6: 78.0\nmodel accuracy: 1.0\nbaseline accuracy: 0.5\nbeats baseline: true\nsaved first-model-recap.png",
    "hint": "Fit and print the line, predict the test fruits with argmin, compute model and baseline accuracy, then draw and save first-model-recap.png.",
    "require": {
      "re": /(?=[\s\S]*np\.argmin\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Use nearest neighbour with np.argmin() and save the figure."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "what comes next: unit 17",
    "ref": {
      "title": "what unit 17 adds",
      "text": "Unit 17 shows how a model moves its numbers step by step to lower the error, instead of guessing or using a formula.",
      "code": "print(\"next: unit 17 moves the numbers step by step to lower the error\")",
      "line": "Unit 17 shows how a model moves its numbers step by step to lower the error, instead of…"
    },
    "lesson": {
      "lead": "You have a first model: a few numbers that get better from data. Unit 17 adds the idea of moving those numbers step by step to lower the error.",
      "steps": [
        "Remember: a model is a few numbers.",
        "Data chooses the numbers.",
        "Next, unit 17 moves the numbers step by step to lower the error."
      ],
      "code": "import numpy as np\nmy_barns = np.array([1, 2, 3, 4, 5])\nprice = np.array([30, 40, 50, 63, 71])\nslope = np.sum((my_barns - my_barns.mean()) * (price - price.mean())) / np.sum((my_barns - my_barns.mean()) ** 2)\nprint(\"a model learns its numbers from data:\", round(slope, 2))\nprint(\"next: unit 17 moves the numbers step by step to lower the error\")",
      "tip": "The slope 10.5 is a few numbers learned from data. Unit 17 will show how a model can adjust its numbers step by step.",
      "output": "a model learns its numbers from data: 10.5\nnext: unit 17 moves the numbers step by step to lower the error"
    },
    "expected": "",
    "hint": "For example, print what you would like a model to guess, such as house prices or exam results.",
    "require": {
      "re": /print\s*\(/,
      "message": "Use print() to show your sentence."
    },
    "task": "Print one short sentence about what you would like a model to predict, using {{fn:print}}. Any sensible sentence is accepted.",
    "open": true
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "orchard model full check",
    "task": "Set {{v:pots}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]), {{v:kg}} = {{fn:np.array}}([{{n:12}}, {{n:24}}, {{n:35}}, {{n:47}}]), {{v:predict_pot}} = {{n:5}}, {{v:weights}} = {{fn:np.array}}([{{n:100}}, {{n:110}}, {{n:120}}, {{n:210}}, {{n:220}}]), {{v:labels}} = {{fn:np.array}}([{{s:\"plum\"}}, {{s:\"plum\"}}, {{s:\"plum\"}}, {{s:\"pear\"}}, {{s:\"pear\"}}]), {{v:test_w}} = {{fn:np.array}}([{{n:105}}, {{n:125}}, {{n:205}}, {{n:230}}]), {{v:test_y}} = {{fn:np.array}}([{{s:\"plum\"}}, {{s:\"plum\"}}, {{s:\"pear\"}}, {{s:\"pear\"}}]), {{v:garden_distance}} = [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}], {{v:garden_height}} = [{{n:5}}, {{n:9}}, {{n:12}}, {{n:16}}] and {{v:filename}} = {{s:\"orchard-check.png\"}}. Fit a least squares line to {{v:pots}} and {{v:kg}} and print the slope, intercept and prediction for pot {{v:predict_pot}}, all rounded to {{n:2}} places. Predict {{v:test_w}} by nearest neighbour with {{fn:np.argmin}} and print the model accuracy, the most-common-label baseline accuracy and whether the model beats it, all rounded to {{n:2}} places where numeric. Write {{v:garden_distance}} and {{v:garden_height}} to {{s:\"garden.csv\"}}, read it with {{fn:pd.read_csv}} and print its row count after {{s:\"garden rows:\"}}. Draw the points and fitted line, save the chart to {{v:filename}}, close it, and print the saved receipt after {{s:\"saved:\"}}: {{out:slope: 11.6\\nintercept: 0.5\\nprediction: 58.5\\nmodel accuracy: 1.0\\nbaseline accuracy: 0.5\\nbeats baseline: true\\ngarden rows: 4\\nsaved: orchard-check.png}}.",
    "expected": "slope: 11.6\nintercept: 0.5\nprediction: 58.5\nmodel accuracy: 1.0\nbaseline accuracy: 0.5\nbeats baseline: true\ngarden rows: 4\nsaved: orchard-check.png",
    "require": {
      "re": /(?=[\s\S]*\bpots\s*=\s*np\.array)(?=[\s\S]*\bkg\s*=\s*np\.array)(?=[\s\S]*\bpredict_pot\s*=\s*\d)(?=[\s\S]*\bweights\s*=\s*np\.array)(?=[\s\S]*\blabels\s*=\s*np\.array)(?=[\s\S]*\btest_w\s*=\s*np\.array)(?=[\s\S]*\btest_y\s*=\s*np\.array)(?=[\s\S]*\bgarden_distance\s*=\s*\[)(?=[\s\S]*\bgarden_height\s*=\s*\[)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*(?:np\.polyfit\s*\(|np\.sum\s*\())(?=[\s\S]*np\.argmin\s*\()(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*argmax\s*\()(?=[\s\S]*np\.full\s*\()(?=[\s\S]*(?:to_csv\s*\(\s*["']garden\.csv["']|open\s*\(\s*["']garden\.csv["']))(?=[\s\S]*pd\.read_csv\s*\(\s*["']garden\.csv["']\s*\))(?=[\s\S]*plt\.scatter\s*\()(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Use np.argmin for nearest neighbour, pd.read_csv on garden.csv, savefig to a PNG, and print."
    },
    "intro": "One full model check: pick your own pots, reference weights, test rows and CSV, then fit, score, read and save.",
    "hint": "Set all inputs, fit the line, predict the test weights with np.argmin, compute model and baseline accuracy, write and read garden.csv, draw and save the chart, close it, then print the report lines and receipt."
  }
];
