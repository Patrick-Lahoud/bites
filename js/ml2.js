// More ML: two features, gradient descent, scaling, validation/test, k-neighbour votes, precision/recall and saving a model.
// 33 lessons, a challenge after each block of lessons, and one exit ticket.
// Every lesson adds one item to the More ML reference tab.
// Each demo and task prints a short report, so every result can be checked from the output.

export const ML2_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "two features, two weights",
    "ref": {
      "title": "two features and weights",
      "text": "A model can use more than one feature. Each feature gets its own weight.",
      "code": "X = np.column_stack([size, age])\nweights = np.array([w_size, w_age])",
      "line": "A model can use more than one feature"
    },
    "lesson": {
      "lead": "Unit 16 used one feature. A flat has more than one thing that matters. Use size and age, with one weight for each feature. The weights and the bias are the model's numbers.",
      "steps": [
        "List the rows: each flat has a size, an age and a price.",
        "Put the two features in a table with two columns.",
        "Give each feature its own weight. The bias is one extra number."
      ],
      "code": "import numpy as np\nsize = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nage = np.array([5.0, 4.0, 3.0, 2.0, 1.0])\nprice = np.array([21.0, 32.0, 43.0, 57.0, 67.0])\nX = np.column_stack([size, age])\nprint(\"features shape:\", X.shape)\nprint(\"weights: one for size, one for age\")\nprint(\"prices:\", price)",
      "tip": "Each column is a feature. With two features, the model has two weights and one bias.",
      "output": "features shape: (5, 2)\nweights: one for size, one for age\nprices: [21. 32. 43. 57. 67.]"
    },
    "expected": "shape: (4, 2)",
    "hint": "Make grams and pieces with np.array, stack them with np.column_stack into X, then print X.shape.",
    "require": {
      "re": /(?=[\s\S]*\bgrams\s*=\s*np\.array)(?=[\s\S]*\bpieces\s*=\s*np\.array)(?=[\s\S]*\bX\s*=\s*np\.column_stack\s*\()(?=[\s\S]*X\.shape)(?=[\s\S]*print\s*\()/,
      "message": "Make two feature arrays with np.array, stack them with np.column_stack into X, and print its shape."
    },
    "task": "Set {{v:grams}} = {{fn:np.array}}([{{n:40}}, {{n:60}}, {{n:80}}, {{n:100}}]) and {{v:pieces}} = {{fn:np.array}}([{{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]). Stack them side by side with {{fn:np.column_stack}} into {{v:X}} and print {{s:\"shape:\"}} and {{v:X.shape}}: {{out:shape: (4, 2)}}."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "predict with weights",
    "ref": {
      "title": "predict with weights",
      "text": "For one row: multiply each feature by its weight, add the products, then add the bias. prediction = size * w_size + age * w_age + bias.",
      "code": "pred = size * w_size + age * w_age + bias",
      "line": "For one row: multiply each feature by its weight, add the products, then add the bias"
    },
    "lesson": {
      "lead": "Now predict a price by hand. Use weight 8 for size and weight -1 for age, with a bias of 15. Age has a negative weight because older flats cost less.",
      "steps": [
        "Multiply size by 8.",
        "Multiply age by -1.",
        "Add both products and the bias 15."
      ],
      "code": "import numpy as np\nsize = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nage = np.array([5.0, 4.0, 3.0, 2.0, 1.0])\nprice = np.array([21.0, 32.0, 43.0, 57.0, 67.0])\nw_size = 8.0\nw_age = -1.0\nbias = 15.0\npreds = size * w_size + age * w_age + bias\nprint(\"weights:\", w_size, w_age, \"bias:\", bias)\nprint(\"predictions:\", preds)\nprint(\"actual:     \", price)",
      "tip": "A negative weight means a bigger feature lowers the prediction. Here more age means a lower price.",
      "output": "weights: 8.0 -1.0 bias: 15.0\npredictions: [18. 27. 36. 45. 54.]\nactual:      [21. 32. 43. 57. 67.]"
    },
    "task": "Use {{v:inputs}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}]), {{v:age}} = {{fn:np.array}}([{{n:3.0}}, {{n:2.0}}, {{n:1.0}}]), {{v:price}} = {{fn:np.array}}([{{n:30.0}}, {{n:41.0}}, {{n:52.0}}]), {{v:w_size}} = {{n:7.0}}, {{v:w_age}} = {{n:-2.0}} and {{v:bias}} = {{n:12.0}}. Set {{v:preds}} = {{v:inputs}} * {{v:w_size}} + {{v:age}} * {{v:w_age}} + {{v:bias}}. Print the weights and bias, the predictions, and the actual prices. Print exactly: {{out:weights: 7.0 -2.0 bias: 12.0\\npredictions: [20. 36. 52.]\\nactual: [30. 41. 52.]}}.",
    "expected": "weights: 7.0 -2.0 bias: 12.0\npredictions: [20. 36. 52.]\nactual: [30. 41. 52.]",
    "hint": "Write preds = inputs * w_size + age * w_age + bias, then print the weights, predictions and actual prices.",
    "require": {
      "re": /\*\s*w_age/,
      "message": "Multiply age by w_age in the prediction line."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "one line of NumPy",
    "ref": {
      "title": "weights as a vector",
      "text": "Put the weights in one array. X @ weights multiplies each feature by its weight and adds the products for every row.",
      "code": "preds = X @ weights + bias",
      "line": "Put the weights in one array"
    },
    "lesson": {
      "lead": "NumPy can do the multiply-and-add for every row at once. Put each row's features in X and the two weights in one array. Then X @ weights + bias gives all the predictions.",
      "steps": [
        "X has one row per example and one column per feature.",
        "weights has one entry per feature.",
        "X @ weights gives one prediction per row. Add the bias."
      ],
      "code": "import numpy as np\ntaps = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nage = np.array([5.0, 4.0, 3.0, 2.0, 1.0])\nX = np.column_stack([taps, age])\nweights = np.array([8.0, -1.0])\nbias = 15.0\npreds = X @ weights + bias\nprint(\"X shape:\", X.shape)\nprint(\"weights shape:\", weights.shape)\nprint(\"predictions:\", preds)",
      "tip": "The @ symbol is matrix multiplication. Read it as: every row of X, multiplied by the weights, added up.",
      "output": "X shape: (5, 2)\nweights shape: (2,)\npredictions: [18. 27. 36. 45. 54.]"
    },
    "task": "Set {{v:answers}} = {{fn:np.array}}([{{n:3.0}}, {{n:5.0}}, {{n:7.0}}]), {{v:age}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}]), {{v:X}} = {{fn:np.column_stack}}([{{v:answers}}, {{v:age}}]), {{v:weights}} = {{fn:np.array}}([{{n:4.0}}, {{n:-1.0}}]) and {{v:bias}} = {{n:5.0}}. Compute {{v:preds}} = {{v:X}} @ {{v:weights}} + {{v:bias}}. Print the shape of X, the shape of weights, and the predictions. Print exactly: {{out:x shape: (3, 2)\\nweights shape: (2,)\\npredictions: [15. 21. 27.]}}.",
    "expected": "x shape: (3, 2)\nweights shape: (2,)\npredictions: [15. 21. 27.]",
    "hint": "Multiply X by weights with the @ operator, add bias, and print the two shapes and predictions.",
    "require": {
      "re": /@\s*weights/,
      "message": "Use X @ weights for the one-line prediction."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "error over all rows",
    "ref": {
      "title": "error over all rows",
      "text": "mean(). A small error means the model sits close to the rows.",
      "code": "misses = price - preds\nerror = (misses ** 2).mean()",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "A model needs a score so it can improve. Measure how wrong it is on every row: subtract each prediction from the actual price, square the misses so signs do not cancel, then take the mean.",
      "steps": [
        "Find the miss for each row: actual minus predicted.",
        "Square every miss.",
        "Take the mean of the squared misses."
      ],
      "code": "import numpy as np\npulses = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nage = np.array([5.0, 4.0, 3.0, 2.0, 1.0])\nprice = np.array([21.0, 32.0, 43.0, 57.0, 67.0])\nX = np.column_stack([pulses, age])\nweights = np.array([8.0, -1.0])\nbias = 15.0\npreds = X @ weights + bias\nmisses = price - preds\nsquared = misses ** 2\nerror = squared.mean()\nprint(\"misses:\", misses)\nprint(\"squared misses:\", squared)\nprint(\"error:\", round(error, 2))",
      "tip": "Squaring makes every miss positive. A miss of -3 and a miss of 3 both count as 9.",
      "output": "misses: [ 3.  5.  7. 12. 13.]\nsquared misses: [  9.  25.  49. 144. 169.]\nerror: 79.2"
    },
    "task": "Use {{v:clues}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}]), {{v:age}} = {{fn:np.array}}([{{n:4.0}}, {{n:3.0}}, {{n:2.0}}, {{n:1.0}}]) and {{v:price}} = {{fn:np.array}}([{{n:25.0}}, {{n:37.0}}, {{n:50.0}}, {{n:64.0}}]). Set {{v:X}} = {{fn:np.column_stack}}([{{v:clues}}, {{v:age}}]), {{v:weights}} = {{fn:np.array}}([{{n:6.0}}, {{n:-2.0}}]) and {{v:bias}} = {{n:10.0}}. Compute {{v:preds}} = {{v:X}} @ {{v:weights}} + {{v:bias}}, {{v:misses}} = {{v:price}} - {{v:preds}} and the mean squared error. Print the misses, squared misses and error rounded to {{n:2}} places. Print exactly: {{out:misses: [11. 9. 8. 8.]\\nsquared misses: [121. 81. 64. 64.]\\nerror: 82.5}}.",
    "expected": "misses: [11. 9. 8. 8.]\nsquared misses: [121. 81. 64. 64.]\nerror: 82.5",
    "hint": "Find the misses, square them, take the mean, and print the misses, squares and rounded error.",
    "require": {
      "re": /(?=[\s\S]*\*\*\s*2)(?=[\s\S]*\.mean\s*\(\s*\))/,
      "message": "Square the misses with ** 2 and take .mean()."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "small steps: learning rate",
    "ref": {
      "title": "small steps and learning rate",
      "text": "The gradient says which way to move the weights to lower the error. The learning rate is the step size.",
      "code": "w_grad = -2 * (X.T @ miss) / len(price)\nb_grad = -2 * miss.mean()\nweights = weights - lr * w_grad\nbias = bias - lr * b_grad",
      "line": "The gradient says which way to move the weights to lower the error"
    },
    "lesson": {
      "lead": "Start with weights at zero. The gradient says how to change each weight to lower the error. Take one small step: subtract the gradient times the learning rate, which is called lr here.",
      "steps": [
        "Set the weights and bias to zero, then find the starting error.",
        "Find the gradient for the weights and the bias.",
        "Subtract lr times the gradient and compare the new error."
      ],
      "code": "import numpy as np\nsize = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nage = np.array([5.0, 4.0, 3.0, 2.0, 1.0])\nprice = np.array([21.0, 32.0, 43.0, 57.0, 67.0])\nX = np.column_stack([size, age])\nweights = np.array([0.0, 0.0])\nbias = 0.0\nlr = 0.01\npreds = X @ weights + bias\nbefore = ((price - preds) ** 2).mean()\nmiss = price - preds\nw_grad = -2 * (X.T @ miss) / len(price)\nb_grad = -2 * miss.mean()\nweights = weights - lr * w_grad\nbias = bias - lr * b_grad\npreds2 = X @ weights + bias\nafter = ((price - preds2) ** 2).mean()\nprint(\"error before:\", round(before, 2))\nprint(\"error after: \", round(after, 2))\nprint(\"went down:\", after < before)",
      "tip": "The gradient points uphill. Subtract it to walk downhill. The learning rate sets how big each step is.",
      "output": "error before: 2210.4\nerror after:  976.55\nwent down: True"
    },
    "task": "Use {{v:signals}} = {{fn:np.array}}([{{n:2.0}}, {{n:3.0}}, {{n:4.0}}]), {{v:age}} = {{fn:np.array}}([{{n:2.0}}, {{n:1.0}}, {{n:2.0}}]), {{v:price}} = {{fn:np.array}}([{{n:20.0}}, {{n:25.0}}, {{n:31.0}}]), {{v:X}} = {{fn:np.column_stack}}([{{v:signals}}, {{v:age}}]), {{v:weights}} = {{fn:np.array}}([{{n:0.0}}, {{n:0.0}}]), {{v:bias}} = {{n:0.0}} and {{v:lr}} = {{n:0.01}}. Take one gradient descent step: find the predictions, errors before, gradients, updated weights and bias, then the error after. Print the error before and after rounded to {{n:2}} places, and whether it went down. Print exactly: {{out:error before: 662.0\\nerror after: 357.49\\nwent down: true}}.",
    "expected": "error before: 662.0\nerror after: 357.49\nwent down: true",
    "hint": "Follow the steps in order: predictions, gradient for weights with X.T @ miss, gradient for bias, updates, then the new error.",
    "require": {
      "re": /(?=[\s\S]*lr\s*\*)(?=[\s\S]*w_grad)/,
      "message": "Use lr * w_grad in the weight update."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "van weights, one step",
    "intro": "Pick your own two-feature table, start weights and learning rate, then check that one gradient step lowers the error.",
    "task": "Set {{v:crates}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]), {{v:stops}} = {{fn:np.array}}([{{n:2}}, {{n:1}}, {{n:3}}, {{n:2}}]), {{v:charge}} = {{fn:np.array}}([{{n:10}}, {{n:18}}, {{n:24}}, {{n:32}}]), {{v:weights}} = {{fn:np.array}}([{{n:3.0}}, {{n:2.0}}]), {{v:bias}} = {{n:1.0}} and {{v:lr}} = {{n:0.01}}. Make {{v:X}} = {{fn:np.column_stack}}([{{v:crates}}, {{v:stops}}]). Predict with {{v:X}} @ {{v:weights}} + {{v:bias}} and print the first predictions rounded to {{n:2}} places as a list. Compute the mean squared error before the step. Take one gradient step for both weights and the bias with {{v:lr}} using {{fn:X.T}} and {{v:miss}}, predict again and compute the new error. Print the error before, error after and whether the error fell: {{out:predictions: [8.0, 9.0, 16.0, 17.0]\\nerror before: 93.5\\nerror after: 57.41\\nerror fell: true}}.",
    "expected": "predictions: [8.0, 9.0, 16.0, 17.0]\nerror before: 93.5\nerror after: 57.41\nerror fell: true",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*np\.array)(?=[\s\S]*\bstops\s*=\s*np\.array)(?=[\s\S]*\bcharge\s*=\s*np\.array)(?=[\s\S]*\bweights\s*=\s*np\.array)(?=[\s\S]*\bbias\s*=\s*\d)(?=[\s\S]*\blr\s*=\s*\d)(?=[\s\S]*X\s*=\s*np\.column_stack)(?=[\s\S]*@\s*weights\s*\+\s*bias)(?=[\s\S]*\bmean\s*\()(?=[\s\S]*\*\*\s*2)(?=[\s\S]*miss\s*=)(?=[\s\S]*X\.T\s*@\s*miss)(?=[\s\S]*weights\s*=\s*weights\s*-)(?=[\s\S]*bias\s*=\s*bias\s*-)(?=[\s\S]*print\s*\()/,
      "message": "Stack the features, predict with X @ weights + bias, compute the mean error and the gradient with X.T @ miss, and print."
    },
    "hint": "Set the arrays, bias and lr, stack X, predict with X @ weights + bias and tolist, compute both mean squared errors and the gradients with X.T @ miss, update weights and bias, then print the four lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "gradient descent by hand",
    "ref": {
      "title": "gradient descent by hand",
      "text": "Gradient descent repeats the same update. Find the error, find the gradients, move the weights and bias a small step against the gradient, then repeat.",
      "code": "dw = -2 * np.mean(x * (y - preds))\ndb = -2 * np.mean(y - preds)\nw = w - lr * dw\nb = b - lr * db",
      "line": "Gradient descent repeats the same update"
    },
    "lesson": {
      "lead": "Now run the steps in a loop on a tiny line. Start with weight and bias at zero. Each step finds the error, then moves both numbers a little to lower it. Print the error after every step.",
      "steps": [
        "Start with w = 0 and b = 0 on the tiny line y = 2x.",
        "For 10 steps, compute the error and print it.",
        "Update w and b using the two gradients and learning rate 0.1."
      ],
      "code": "import numpy as np\nx = np.array([1.0, 2.0, 3.0])\ny = np.array([2.0, 4.0, 6.0])\nw = 0.0\nb = 0.0\nlr = 0.1\nfor step in range(1, 11):\n    preds = w * x + b\n    error = ((y - preds) ** 2).mean()\n    print(f\"step {step}: error {error:.4f}\")\n    dw = -2 * np.mean(x * (y - preds))\n    db = -2 * np.mean(y - preds)\n    w = w - lr * dw\n    b = b - lr * db\nprint(\"weights:\", round(w, 2), \"bias:\", round(b, 2))",
      "tip": "This is the whole learning loop. Error, gradient, small step, repeat. The error should fall on every step.",
      "output": "step 1: error 18.6667\nstep 2: error 0.2963\nstep 3: error 0.0734\nstep 4: error 0.0674\nstep 5: error 0.0642\nstep 6: error 0.0611\nstep 7: error 0.0582\nstep 8: error 0.0554\nstep 9: error 0.0528\nstep 10: error 0.0503\nweights: 1.75 bias: 0.58"
    },
    "task": "Use {{v:x}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]) and {{v:y}} = {{fn:np.array}}([{{n:3.0}}, {{n:5.0}}, {{n:7.0}}, {{n:9.0}}]). Set {{v:w}} = {{n:0.0}}, {{v:b}} = {{n:0.0}} and {{v:lr}} = {{n:0.05}}. Run {{n:10}} steps: compute the predictions, error and print each step, then compute both gradients, update w and b, and after the loop print the final weights and bias rounded to {{n:2}} places. Print exactly: {{out:step 1: error 41.0000\\nstep 2: error 1.1288\\nstep 3: error 0.0433\\nstep 4: error 0.0134\\nstep 5: error 0.0122\\nstep 6: error 0.0118\\nstep 7: error 0.0114\\nstep 8: error 0.0111\\nstep 9: error 0.0108\\nstep 10: error 0.0105\\nweights: 2.08 bias: 0.75}}.",
    "expected": "step 1: error 41.0000\nstep 2: error 1.1288\nstep 3: error 0.0433\nstep 4: error 0.0134\nstep 5: error 0.0122\nstep 6: error 0.0118\nstep 7: error 0.0114\nstep 8: error 0.0111\nstep 9: error 0.0108\nstep 10: error 0.0105\nweights: 2.08 bias: 0.75",
    "hint": "Loop ten times. Print the error before each update, then apply the two gradients with lr.",
    "require": {
      "re": /(?=[\s\S]*for\s+step\s+in\s+range\s*\(\s*1\s*,\s*11\s*\))(?=[\s\S]*\.mean\s*\()/,
      "message": "Use a for loop with range(1, 11) and .mean() for the error."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a learning rate too small",
    "ref": {
      "title": "a rate that is too small",
      "text": "A tiny learning rate takes tiny steps. The error falls very slowly.",
      "code": "lr = 0.001\nfor step in range(20):\n    glows = glows - lr * dw\n    beams = beams - lr * db",
      "line": "A tiny learning rate takes tiny steps"
    },
    "lesson": {
      "lead": "Watch what a learning rate that is too small looks like. Use lr = 0.001 on the tiny line. The error starts at 18.6667 and falls only a little in 20 steps.",
      "steps": [
        "Set the learning rate to 0.001.",
        "Run 20 steps of gradient descent.",
        "Compare the start error and the final error."
      ],
      "code": "import numpy as np\nbursts = np.array([1.0, 2.0, 3.0])\nblips = np.array([2.0, 4.0, 6.0])\nsparks = 0.0\nflares = 0.0\nlr = 0.001\npreds = sparks * bursts + flares\nstart = ((blips - preds) ** 2).mean()\nfor step in range(20):\n    preds = sparks * bursts + flares\n    dw = -2 * np.mean(bursts * (blips - preds))\n    db = -2 * np.mean(blips - preds)\n    sparks = sparks - lr * dw\n    flares = flares - lr * db\npreds = sparks * bursts + flares\nerror = ((blips - preds) ** 2).mean()\nprint(\"start error:\", round(start, 4))\nprint(\"after 20 steps:\", round(error, 4))\nprint(\"dropped by:\", round(start - error, 4))\nprint(\"too slow:\", error > 10.0)",
      "tip": "The error does go down, but only by a small amount. A very small learning rate makes learning painfully slow.",
      "output": "start error: 18.6667\nafter 20 steps: 11.9751\ndropped by: 6.6916\ntoo slow: True"
    },
    "task": "Use {{v:factors}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]), {{v:drivers}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}]), {{v:causes}} = {{n:0.0}}, {{v:levers}} = {{n:0.0}} and {{v:lr}} = {{n:0.0002}}. Compute the starting error, run {{n:20}} gradient descent steps, then compute the final error. Print the start error and final error rounded to {{n:2}} places and whether the learning rate is too slow. Print exactly: {{out:start error: 30.0\\nafter 20 steps: 26.25\\ntoo slow: true}}.",
    "expected": "start error: 30.0\nafter 20 steps: 26.25\ntoo slow: true",
    "hint": "Set lr to 0.0002, run twenty steps, and print the starting error, final error and slow check.",
    "require": {
      "re": /(?=[\s\S]*lr\s*=\s*0\.0002)(?=[\s\S]*range\s*\(\s*20\s*\))/,
      "message": "Use lr = 0.0002 and range(20) for the slowly learning loop."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a learning rate too big",
    "ref": {
      "title": "a rate that is too big",
      "text": "A learning rate that is too big makes every step overshoot. The error bounces and grows instead of falling.",
      "code": "lr = 0.3\nfor step in range(5):\n    my_clues = my_clues - lr * dw\n    my_signals = my_signals - lr * db",
      "line": "A learning rate that is too big makes every step overshoot"
    },
    "lesson": {
      "lead": "Now try a learning rate that is too big. With lr = 0.3 on the same tiny line, each step jumps past the bottom. The error gets bigger, not smaller.",
      "steps": [
        "Use the same tiny line y = 2x.",
        "Set lr = 0.3, which is too big for this data.",
        "Print the error after each of five steps and check whether it grows."
      ],
      "code": "import numpy as np\nx = np.array([1.0, 2.0, 3.0])\ny = np.array([2.0, 4.0, 6.0])\nrays = 0.0\ntints = 0.0\nlr = 0.3\nmy_inputs = ((y - (rays * x + tints)) ** 2).mean()\nerrors = []\nfor step in range(1, 6):\n    preds = rays * x + tints\n    dw = -2 * np.mean(x * (y - preds))\n    db = -2 * np.mean(y - preds)\n    rays = rays - lr * dw\n    tints = tints - lr * db\n    preds = rays * x + tints\n    error = ((y - preds) ** 2).mean()\n    errors.append(error)\n    print(f\"step {step}: error {error:.2f}\")\nprint(\"start error:\", round(my_inputs, 2))\nprint(\"error grows:\", errors[-1] > my_inputs)",
      "tip": "When the step is too big, the weights jump across the valley and land higher up. The error grows with every step.",
      "output": "step 1: error 100.80\nstep 2: error 545.93\nstep 3: error 2958.17\nstep 4: error 16030.18\nstep 5: error 86867.88\nstart error: 18.67\nerror grows: True"
    },
    "task": "Use {{v:biases}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}]), {{v:offsets}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}]), {{v:balances}} = {{n:0.0}}, {{v:tilts}} = {{n:0.0}} and {{v:lr}} = {{n:0.35}}. Compute the starting error, run {{n:5}} gradient descent steps printing the error after each step to {{n:2}} places, then print whether the error grew. Print exactly: {{out:step 1: error 154.52\\nstep 2: error 1283.40\\nstep 3: error 10663.34\\nstep 4: error 88601.09\\nstep 5: error 736183.88\\nerror grows: true}}.",
    "expected": "step 1: error 154.52\nstep 2: error 1283.40\nstep 3: error 10663.34\nstep 4: error 88601.09\nstep 5: error 736183.88\nerror grows: true",
    "hint": "Use lr 0.35, run five steps, print each error to two places, and compare the last error with the starting error.",
    "require": {
      "re": /(?=[\s\S]*lr\s*=\s*0\.35)(?=[\s\S]*range\s*\(\s*1\s*,\s*6\s*\))/,
      "message": "Use lr = 0.35 and loop over range(1, 6)."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a good learning rate",
    "ref": {
      "title": "choosing a learning rate",
      "text": "A good learning rate makes the error fall quickly and never overshoot. Put the step sizes side by side and compare the final error.",
      "code": "for lr in [0.001, 0.1, 0.5]:\n    print(lr, run(lr))",
      "line": "A good learning rate makes the error fall quickly and never overshoot"
    },
    "lesson": {
      "lead": "Compare three step sizes on the same tiny line. Put the learning rates side by side and look at the error after 10 steps.",
      "steps": [
        "Write a function run(lr) that does 10 steps from zero.",
        "Try lr = 0.001, lr = 0.1 and lr = 0.2.",
        "A good rate makes the error small. Too big makes it grow."
      ],
      "code": "import numpy as np\nmy_factors = np.array([1.0, 2.0, 3.0])\nmy_drivers = np.array([2.0, 4.0, 6.0])\ndef run(lr, steps=10):\n    w = 0.0\n    b = 0.0\n    for _ in range(steps):\n        preds = w * my_factors + b\n        dw = -2 * np.mean(my_factors * (my_drivers - preds))\n        db = -2 * np.mean(my_drivers - preds)\n        w = w - lr * dw\n        b = b - lr * db\n    preds = w * my_factors + b\n    return ((my_drivers - preds) ** 2).mean()\nprint(\"lr 0.001:\", round(run(0.001), 4))\nprint(\"lr 0.1:  \", round(run(0.1), 4))\nprint(\"lr 0.2:  \", round(run(0.2), 2))\nprint(\"good rate: 0.1\")",
      "tip": "The middle rate gets close to the true line. The small rate is still far away, and the big rate blows up.",
      "output": "lr 0.001: 14.9492\nlr 0.1:   0.0479\nlr 0.2:   969.17\ngood rate: 0.1"
    },
    "task": "Use {{v:shifts}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]) and {{v:pulls}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}]). Define {{fn:run}} to take a learning rate and a number of steps, start w and b at {{n:0.0}}, run gradient descent using both gradients, and return the final mean squared error. Try learning rates {{n:0.001}}, {{n:0.05}} and {{n:0.15}} for {{n:15}} steps, print the three rounded errors, and print {{s:\"good rate: 0.05\"}}. Print exactly: {{out:lr 0.001: 18.1247\\nlr 0.05: 0.0395\\nlr 0.15: 6354893.53\\ngood rate: 0.05}}.",
    "expected": "lr 0.001: 18.1247\nlr 0.05: 0.0395\nlr 0.15: 6354893.53\ngood rate: 0.05",
    "hint": "Write run(lr) returning the final error, then print the three learning rates and the good one.",
    "require": {
      "re": /def\s+run\s*\(\s*lr/,
      "message": "Define a function run(lr, steps=15) to try each learning rate."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "why the big feature wins",
    "ref": {
      "title": "why scale matters",
      "text": "A feature in thousands makes much bigger gradient numbers than a feature in units. The big feature takes over the step and the small feature barely moves.",
      "code": "grads = -2 * (X.T @ miss) / len(price)",
      "line": "A feature in thousands makes much bigger gradient numbers than a feature in units"
    },
    "lesson": {
      "lead": "Now look at scale. Put a distance in metres next to a number of rooms. At the start the distance is in thousands and rooms are 1 to 5. The gradient for distance is about a thousand times bigger.",
      "steps": [
        "Make two features: distance in metres and rooms.",
        "Start with weights and bias at zero, so the miss is the price.",
        "Compute both gradients and compare their sizes."
      ],
      "code": "import numpy as np\ndistance = np.array([1000.0, 2000.0, 3000.0, 4000.0, 5000.0])\nrooms = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\nprice = np.array([160.0, 170.0, 185.0, 195.0, 205.0])\nX = np.column_stack([distance, rooms])\nmiss = price.copy()\ngrads = -2 * (X.T @ miss) / len(price)\nprint(\"gradient distance:\", round(grads[0], 1))\nprint(\"gradient rooms:   \", round(grads[1], 1))\nprint(\"distance wins:\", abs(grads[0]) > abs(grads[1]))",
      "tip": "The gradient for distance is about 1000 times larger. Gradient descent would spend its whole step on distance and almost ignore rooms.",
      "output": "gradient distance: -1144000.0\ngradient rooms:    -1144.0\ndistance wins: True"
    },
    "task": "Use {{v:distance}} = {{fn:np.array}}([{{n:200.0}}, {{n:400.0}}, {{n:600.0}}, {{n:800.0}}]), {{v:rooms}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]), {{v:price}} = {{fn:np.array}}([{{n:80.0}}, {{n:95.0}}, {{n:110.0}}, {{n:125.0}}]), {{v:X}} = {{fn:np.column_stack}}([{{v:distance}}, {{v:rooms}}]) and {{v:miss}} = {{v:price}}.{{fn:copy}}(). Compute the gradients with {{v:X}}.{{fn:T}} @ {{v:miss}} scaled by minus two over the row count. Print the gradient for distance and rooms rounded to {{n:1}} place and whether distance has the larger gradient. Print exactly: {{out:gradient distance: -110000.0\\ngradient rooms: -550.0\\ndistance wins: true}}.",
    "expected": "gradient distance: -110000.0\ngradient rooms: -550.0\ndistance wins: true",
    "hint": "Stack the features, compute the gradient with X.T @ miss, and compare the rounded gradient sizes.",
    "require": {
      "re": /X\.T\s*@\s*miss/,
      "message": "Compute the gradient with X.T @ miss."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "slow steps, quick steps",
    "intro": "Pick your own line, learning rates and step counts, then compare gradients on your own distance and room table.",
    "task": "Pick your own four x and y values for {{v:x}} and {{v:y}} with {{fn:np.array}}. Define {{fn:run}} taking a learning rate and a step count: start weight and bias at {{n:0.0}}, run gradient descent with both gradients, and return the final mean squared error. Pick two learning rates and step counts and print the error for each rounded to {{n:4}} places. Next pick your own three distances, rooms and prices for {{v:distance}}, {{v:rooms}}, {{v:price}} with {{fn:np.array}}, form {{v:X}} = {{fn:np.column_stack}}([{{v:distance}}, {{v:rooms}}]), with zero weights and zero bias. Compute the gradients from the miss and print both rounded to {{n:1}} places after {{s:\"gradient distance:\"}} and {{s:\"gradient rooms:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+run\s*\()(?=[\s\S]*X\.T\s*@)(?=[\s\S]*print\s*\()/,
      "message": "Define run with the gradient descent loop, get the gradients with X.T @ miss, and print the errors and gradients.",
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "scale: mean and spread",
    "ref": {
      "title": "standardize a feature",
      "text": "std(). After scaling, the mean is about 0 and the spread is 1.",
      "code": "scaled = (x - x.mean()) / x.std()",
      "line": "Std()"
    },
    "lesson": {
      "lead": "The fix for scale is to put every feature on the same ruler. Subtract the feature's mean, then divide by its spread. NumPy calls the spread the standard deviation, std().",
      "steps": [
        "Find the mean of each feature and subtract it.",
        "Find the spread with .std() and divide by it.",
        "Now both features have mean about 0 and spread 1."
      ],
      "code": "import numpy as np\ndistance = np.array([1000.0, 2000.0, 3000.0, 4000.0, 5000.0])\nrooms = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\ndef scale(my_causes):\n    return (my_causes - my_causes.mean()) / my_causes.std()\ndistance_s = scale(distance)\nrooms_s = scale(rooms)\nprint(\"before spread:\", round(distance.std(), 1), round(rooms.std(), 1))\nprint(\"after mean:  \", round(distance_s.mean(), 2), round(rooms_s.mean(), 2))\nprint(\"after spread:\", round(distance_s.std(), 2), round(rooms_s.std(), 2))\nprint(\"same scale:\", round(distance_s.std(), 2) == round(rooms_s.std(), 2))",
      "tip": "The spread is the standard deviation. Scaling does not change the shape of the data; it only puts features on the same ruler.",
      "output": "before spread: 1414.2 1.4\nafter mean:   0.0 0.0\nafter spread: 1.0 1.0\nsame scale: True"
    },
    "task": "Use {{v:age}} = {{fn:np.array}}([{{n:5.0}}, {{n:10.0}}, {{n:15.0}}, {{n:20.0}}, {{n:25.0}}]) and {{v:pushes}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}, {{n:10.0}}]). Define {{fn:scale}} to subtract the mean and divide by the standard deviation of an array. Scale both arrays, then print the scaled age mean, scaled age spread and scaled pushes spread, all rounded to {{n:2}} places, and whether both spreads are equal. Print exactly: {{out:age mean: 0.0\\nage spread: 1.0\\nsize spread: 1.0\\nsame scale: true}}.",
    "expected": "age mean: 0.0\nage spread: 1.0\nsize spread: 1.0\nsame scale: true",
    "hint": "Define scale with mean and standard deviation, scale both features, and print the mean and spreads.",
    "require": {
      "re": /\.std\s*\(\s*\)/,
      "message": "Divide by the spread with x.std()."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "fit again on scaled features",
    "ref": {
      "title": "fitting scaled features",
      "text": "After scaling, both features take similar step sizes. Gradient descent settles to a small error and the error curve is steadier.",
      "code": "X_scaled = np.column_stack([scale(distance), scale(rooms)])\nscaled_error = fit(X_scaled, 0.1, 200)",
      "line": "After scaling, both features take similar step sizes"
    },
    "lesson": {
      "lead": "Now fit the same two-feature model twice: once with the raw distance in metres, and once with scaled features. With scaled features, gradient descent gets a much smaller error and moves steadily.",
      "steps": [
        "Make a table with distance and rooms, and a price built from both.",
        "Fit with raw features using a tiny learning rate.",
        "Scale both features, fit again, and compare the errors."
      ],
      "code": "import numpy as np\ndistance = np.array([1000.0, 2000.0, 3000.0, 4000.0, 5000.0, 6000.0])\nrooms = np.array([1.0, 3.0, 2.0, 5.0, 4.0, 6.0])\nprice = 0.05 * distance + 4.0 * rooms + 20.0\ndef scale(my_biases):\n    return (my_biases - my_biases.mean()) / my_biases.std()\ndef fit(X, lr, steps=200):\n    w = np.zeros(2)\n    b = 0.0\n    for _ in range(steps):\n        preds = X @ w + b\n        miss = preds - price\n        w = w - lr * (2 / len(price)) * (X.T @ miss)\n        b = b - lr * 2 * miss.mean()\n    preds = X @ w + b\n    return ((price - preds) ** 2).mean()\nX_raw = np.column_stack([distance, rooms])\nX_scaled = np.column_stack([scale(distance), scale(rooms)])\nraw_error = fit(X_raw, 1e-8, 200)\nscaled_error = fit(X_scaled, 0.1, 200)\nprint(\"raw error:   \", round(raw_error, 2))\nprint(\"scaled error:\", round(scaled_error, 4))\nprint(\"scaled better:\", scaled_error < raw_error)",
      "tip": "On raw features the big distance column makes the steps uneven. On scaled features both columns move together, so the fit settles to a much smaller error.",
      "output": "raw error:    99.78\nscaled error: 0.0339\nscaled better: True"
    },
    "task": "Use {{v:distance}} = {{fn:np.array}}([{{n:500.0}}, {{n:1000.0}}, {{n:1500.0}}, {{n:2000.0}}]), {{v:rooms}} = {{fn:np.array}}([{{n:1.0}}, {{n:3.0}}, {{n:2.0}}, {{n:4.0}}]) and {{v:price}} = {{n:0.08}} * {{v:distance}} + {{n:3.0}} * {{v:rooms}} + {{n:12.0}}. Define {{fn:scale}} and {{fn:fit}} as before: fit starts w at zeros and b at zero and runs gradient descent for {{n:200}} steps. Compare the raw features with learning rate {{n:0.00000001}} against scaled features with learning rate {{n:0.1}}, then print the raw error rounded to {{n:2}} places, scaled error rounded to {{n:4}} places and whether scaled is better. Print exactly: {{out:raw error: 34.43\\nscaled error: 0.0\\nscaled better: true}}.",
    "expected": "raw error: 34.43\nscaled error: 0.0\nscaled better: true",
    "hint": "Define scale and fit, build the raw and scaled tables, and compare both final errors.",
    "require": {
      "re": /(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*X\.T\s*@\s*miss)/,
      "message": "Scale with .std() and fit with X.T @ miss."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "train, validation and test",
    "ref": {
      "title": "three sets, three jobs",
      "text": "Train fits the numbers. Validation compares settings and picks one.",
      "code": "train_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]",
      "line": "Train fits the numbers"
    },
    "lesson": {
      "lead": "If you use the test rows to choose a setting, the test score stops being new. Use three sets instead: train fits the model, validation chooses settings, and test reports the final score once.",
      "steps": [
        "Train rows fit the weights.",
        "Validation rows compare settings and pick one.",
        "Test rows are saved for one final report."
      ],
      "code": "import numpy as np\nrows = np.arange(1, 13)\ntrain_idx = rows[:6]\nval_idx = rows[6:9]\ntest_idx = rows[9:]\nprint(\"train rows:\", len(train_idx), \"-> fit the model\")\nprint(\"validation rows:\", len(val_idx), \"-> choose a setting\")\nprint(\"test rows:\", len(test_idx), \"-> report once\")\nprint(\"all rows used once:\", len(set(train_idx) | set(val_idx) | set(test_idx)) == len(rows))",
      "tip": "The validation set is for choices. The test set is for the final report. Keep test out of every choice.",
      "output": "train rows: 6 -> fit the model\nvalidation rows: 3 -> choose a setting\ntest rows: 3 -> report once\nall rows used once: True"
    },
    "task": "Set {{v:rows}} = {{fn:np.arange}}({{n:1}}, {{n:16}}). Slice it into {{v:train_idx}} with the first {{n:9}} rows, {{v:val_idx}} with the next {{n:3}} rows and {{v:test_idx}} with the last {{n:3}} rows. Print the count and role for train, validation and test, and whether every row appears once. Print exactly: {{out:train rows: 9 -> fit the model\\nvalidation rows: 3 -> choose a setting\\ntest rows: 3 -> report once\\nall rows used once: true}}.",
    "expected": "train rows: 9 -> fit the model\nvalidation rows: 3 -> choose a setting\ntest rows: 3 -> report once\nall rows used once: true",
    "hint": "Slice rows into first nine, next three and last three, then print the counts, roles and used-once check.",
    "require": {
      "re": /val_idx/,
      "message": "Make a validation set called val_idx."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "split three ways with a seed",
    "ref": {
      "title": "seeded three-way split",
      "text": "Shuffle the row numbers with a seeded generator. Cut the first 60 percent for train, the next 20 percent for validation and the rest for test.",
      "code": "order = rng.permutation(len(x))\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]",
      "line": "Shuffle the row numbers with a seeded generator"
    },
    "lesson": {
      "lead": "Split 20 rows three ways. Shuffle the row numbers with seed 7, put 60 percent in train, 20 percent in validation and 20 percent in test.",
      "steps": [
        "Make 20 rows and shuffle their numbers with seed 7.",
        "Take 12 for train, 4 for validation and 4 for test.",
        "Check that every row appears in exactly one set."
      ],
      "code": "import numpy as np\nmy_offsets = np.arange(1.0, 21.0)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(my_offsets))\nn_train = int(len(my_offsets) * 0.6)\nn_val = int(len(my_offsets) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nprint(\"order:\", order)\nprint(\"train idx:\", train_idx)\nprint(\"val idx:\", val_idx)\nprint(\"test idx:\", test_idx)\nprint(\"rows:\", len(train_idx), \"train,\", len(val_idx), \"validation,\", len(test_idx), \"test\")\nprint(\"all rows used once:\", len(set(order)) == len(my_offsets))",
      "tip": "The seed makes the split repeatable. Every row lands in one set and no row is shared.",
      "output": "order: [ 3  8 12 13 14 16 10 15  1  6  0  7  4 18  5 19 17  2  9 11]\ntrain idx: [ 3  8 12 13 14 16 10 15  1  6  0  7]\nval idx: [ 4 18  5 19]\ntest idx: [17  2  9 11]\nrows: 12 train, 4 validation, 4 test\nall rows used once: True"
    },
    "task": "Use {{v:tugs}} = {{fn:np.arange}}({{n:1.0}}, {{n:19.0}}). Set {{v:rng}} = {{fn:np.random.default_rng}}({{n:3}}), shuffle {{v:order}} = {{fn:rng.permutation}}({{fn:len}}({{v:tugs}})), then cut {{n:60}} percent for train, {{n:20}} percent for validation and the rest for test. Print the order, all three index lists, the row counts and whether every row is used once. Print exactly: {{out:order: [15 12 17 8 3 13 14 10 6 1 2 11 16 0 9 4 7 5]\\ntrain idx: [15 12 17 8 3 13 14 10 6 1]\\nval idx: [ 2 11 16]\\ntest idx: [0 9 4 7 5]\\nrows: 10 train, 3 validation, 5 test\\nall rows used once: true}}.",
    "expected": "order: [15 12 17 8 3 13 14 10 6 1 2 11 16 0 9 4 7 5]\ntrain idx: [15 12 17 8 3 13 14 10 6 1]\nval idx: [ 2 11 16]\ntest idx: [0 9 4 7 5]\nrows: 10 train, 3 validation, 5 test\nall rows used once: true",
    "hint": "Use seed 3, shuffle eighteen row numbers, cut eleven / three / four rows, and print the index arrays and counts.",
    "require": {
      "re": /rng\.permutation\s*\(/,
      "message": "Shuffle the row numbers with rng.permutation()."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "choose on validation, report on test",
    "ref": {
      "title": "choose on validation",
      "text": "Try each setting on the validation rows and keep the one with the best validation score. Then score that one setting on the test rows and report that number.",
      "code": "val_scores = [score(k, X_val, y_val) for k in ks]\nbest_k = ks[np.argmax(val_scores)]\ntest_score = score(best_k, X_test, y_test)",
      "line": "Try each setting on the validation rows and keep the one with the best validation score"
    },
    "lesson": {
      "lead": "Time to choose a setting. Try k = 1, k = 3 and k = 7 on the validation rows. Keep the k with the best validation score, then report that k on the test rows.",
      "steps": [
        "Split the rows into train, validation and test.",
        "Score k = 1, 3 and 7 on validation.",
        "Pick the best k, then score it once on test."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nx_all = rng.uniform(0, 10, 30)\ny_all = (x_all >= 5) != (rng.random(30) < 0.15)\norder = rng.permutation(30)\ntrain_idx = order[:18]\nval_idx = order[18:24]\ntest_idx = order[24:]\nX_train, y_train = x_all[train_idx], y_all[train_idx]\nX_val, y_val = x_all[val_idx], y_all[val_idx]\nX_test, y_test = x_all[test_idx], y_all[test_idx]\ndef predict_k(X_train, y_train, X_new, k):\n    distances = np.abs(X_new[:, None] - X_train[None, :])\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    return votes.mean(axis=1) >= 0.5\nks = [1, 3, 7]\nval_scores = [(predict_k(X_train, y_train, X_val, k) == y_val).mean() for k in ks]\nbest_k = ks[int(np.argmax(val_scores))]\ntest_acc = (predict_k(X_train, y_train, X_test, best_k) == y_test).mean()\nprint(\"validation 1:\", round(val_scores[0], 2))\nprint(\"validation 3:\", round(val_scores[1], 2))\nprint(\"validation 7:\", round(val_scores[2], 2))\nprint(\"chosen k:\", best_k)\nprint(\"test accuracy:\", round(test_acc, 2))",
      "tip": "Pick the setting with the best validation score. Then use the test rows once, for the final report.",
      "output": "validation 1: 0.67\nvalidation 3: 0.67\nvalidation 7: 0.5\nchosen k: 1\ntest accuracy: 0.83"
    },
    "task": "Set {{v:seed}} = {{n:2}}, {{v:row_count}} = {{n:30}}, {{v:threshold}} = {{n:5}}, {{v:noise_rate}} = {{n:0.15}}, {{v:train_size}} = {{n:18}}, {{v:val_size}} = {{n:6}} and {{v:k_values}} = [{{n:1}}, {{n:3}}, {{n:7}}]. Set {{v:rng}} = {{fn:np.random.default_rng}}({{v:seed}}), {{v:x_all}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{v:row_count}}), {{v:y_all}} = ({{v:x_all}} >= {{v:threshold}}) != ({{fn:rng.random}}({{v:row_count}}) < {{v:noise_rate}}), shuffle with {{v:order}} = {{fn:rng.permutation}}({{v:row_count}}), and split into train, validation and test rows. Define {{fn:predict_k}} with nearest-neighbour distances along axis {{n:1}} and a majority vote. Try each {{v:k}} in {{v:k_values}} on validation, pick the best, then report its test accuracy. Print the validation scores, chosen k and test accuracy, rounded to {{n:2}} places: {{out:validation 1: 0.83\\nvalidation 3: 0.83\\nvalidation 7: 0.83\\nchosen k: 1\\ntest accuracy: 0.67}}.",
    "expected": "validation 1: 0.83\nvalidation 3: 0.83\nvalidation 7: 0.83\nchosen k: 1\ntest accuracy: 0.67",
    "hint": "Set the seed, sizes, threshold, noise rate and k values, make the seed split, define predict_k with np.argsort along axis 1 and a majority vote, then print validation scores, chosen k and test accuracy.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\brow_count\s*=\s*\d)(?=[\s\S]*\bthreshold\s*=\s*\d)(?=[\s\S]*\bnoise_rate\s*=\s*\d)(?=[\s\S]*\btrain_size\s*=\s*\d)(?=[\s\S]*\bval_size\s*=\s*\d)(?=[\s\S]*\bk_values\s*=\s*\[)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.uniform\s*\()(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*def predict_k\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*\bmean\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*argmax\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make the seeded split, define predict_k with np.argsort along axis 1 and a majority vote, and print the validation scores, chosen k and test accuracy."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "scaled rooms, seeded split",
    "intro": "Pick ten two-feature rows and a seed, scale both columns, then cut the shuffled rows into three parts.",
    "task": "Set {{v:distance}} = {{fn:np.array}}([{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}, {{n:18}}, {{n:20}}]), {{v:rooms}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:2}}, {{n:3}}, {{n:3}}, {{n:4}}, {{n:4}}, {{n:5}}, {{n:5}}, {{n:6}}]), {{v:seed}} = {{n:10}}, {{v:train_size}} = {{n:5}}, {{v:val_size}} = {{n:2}} and {{v:test_size}} = {{n:3}}. Scale both columns with a {{fn:scale}} function: subtract the mean, then divide by the standard deviation. Print the scaled means and spreads rounded to {{n:2}} places. Set {{v:rng}} = {{fn:np.random.default_rng}}({{v:seed}}), shuffle ten row numbers with {{fn:rng.permutation}} into {{v:order}}, then cut {{v:train_idx}}, {{v:val_idx}} and {{v:test_idx}} with the three sizes. Print the order as a list, the row counts, whether every row is used once and the first scaled row pair rounded to {{n:2}} places: {{out:scaled distance mean: -0.0\\nscaled distance spread: 1.0\\nscaled rooms mean: -0.0\\nscaled rooms spread: 1.0\\norder: [1, 3, 2, 4, 7, 9, 5, 6, 0, 8]\\ntrain rows: 5\\nvalidation rows: 2\\ntest rows: 3\\nall rows used once: true\\nfirst scaled row: [-1.57, -1.67]}}.",
    "expected": "scaled distance mean: -0.0\nscaled distance spread: 1.0\nscaled rooms mean: -0.0\nscaled rooms spread: 1.0\norder: [1, 3, 2, 4, 7, 9, 5, 6, 0, 8]\ntrain rows: 5\nvalidation rows: 2\ntest rows: 3\nall rows used once: true\nfirst scaled row: [-1.57, -1.67]",
    "require": {
      "re": /(?=[\s\S]*\bdistance\s*=\s*np\.array)(?=[\s\S]*\brooms\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_size\s*=\s*\d)(?=[\s\S]*\bval_size\s*=\s*\d)(?=[\s\S]*\btest_size\s*=\s*\d)(?=[\s\S]*def scale\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*len\s*\(\s*set\s*\(\s*order\s*\)\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Scale with the mean and .std(), shuffle with rng.permutation(), cut train/val/test, and print."
    },
    "hint": "Set distance, rooms, seed and the sizes, scale each column with (a - a.mean()) / a.std(), print the mean and spread of each, then split with rng.permutation and print order, counts, used-once check and first scaled pair."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "k = 1, 3 and 7 on one point",
    "ref": {
      "title": "changing k changes the answer",
      "text": "k is the number of neighbours that vote. k = 1 copies the closest label.",
      "code": "order = np.argsort(distances)\nfor k in [1, 3, 7]:\n    votes = y_train[order[:k]]",
      "line": "K is the number of neighbours that vote"
    },
    "lesson": {
      "lead": "Now try k = 1, k = 3 and k = 7 on the same new point. Each neighbour gets one vote. The label with the most votes wins. Watch how the answer changes as k grows.",
      "steps": [
        "Make seven training points with labels A and B.",
        "Put a new point at 3.5 and sort the distances.",
        "Let 1, 3 and 7 neighbours vote and print each answer."
      ],
      "code": "import numpy as np\nx_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0])\ny_train = np.array([\"A\", \"A\", \"B\", \"B\", \"B\", \"A\", \"A\"])\nx_new = 3.5\ndistances = np.abs(x_train - x_new)\norder = np.argsort(distances)\nfor k in [1, 3, 7]:\n    labels = y_train[order[:k]]\n    values, my_shifts = np.unique(labels, return_counts=True)\n    pred = values[np.argmax(my_shifts)]\n    print(f\"k={k}: prediction {pred}\")",
      "tip": "With k = 1 the closest label wins. With k = 7 the wider group can outvote the close point and change the answer.",
      "output": "k=1: prediction B\nk=3: prediction B\nk=7: prediction A"
    },
    "task": "Use {{v:x_train}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"B\"}}, {{s:\"A\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"A\"}}, {{s:\"A\"}}, {{s:\"A\"}}]) and {{v:x_new}} = {{n:5.1}}. Sort the distances with {{fn:np.argsort}} and, for {{v:k}} values {{n:1}}, {{n:3}} and {{n:7}}, count the labels of the first k neighbours with {{fn:np.unique}} and pick the most common. Print one prediction line for each k. Print exactly: {{out:k=1: prediction a\\nk=3: prediction b\\nk=7: prediction a}}.",
    "expected": "k=1: prediction a\nk=3: prediction b\nk=7: prediction a",
    "hint": "Sort distances, then loop over k = 1, 3 and 7, count the labels among the first k and print the winner.",
    "require": {
      "re": /np\.argsort\s*\(/,
      "message": "Sort the neighbour distances with np.argsort()."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "k = 3 majority vote",
    "ref": {
      "title": "majority vote",
      "text": "For k = 3, take the labels of the three closest rows and let the majority win. With True and False labels, True wins when at least two of the three labels are True.",
      "code": "nearest = np.argsort(distances)[:3]\nvotes = y_train[nearest]\nprediction = votes.sum() >= 2",
      "line": "For k = 3, take the labels of the three closest rows and let the majority win"
    },
    "lesson": {
      "lead": "Let three neighbours vote. Take the three closest rows, look at their labels, and count the True votes. Two or more True votes mean the prediction is True.",
      "steps": [
        "Sort the distances from the new point to the training rows.",
        "Take the first three rows and read their labels.",
        "Count the True labels and predict True when at least two are True."
      ],
      "code": "import numpy as np\nx_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0])\ny_train = np.array([True, True, False, False, False, False, False])\nx_new = 2.4\ndistances = np.abs(x_train - x_new)\nnearest = np.argsort(distances)[:3]\nvotes = y_train[nearest]\nvote_sum = int(votes.sum())\nprediction = vote_sum >= 2\nprint(\"nearest labels:\", votes)\nprint(\"True votes:\", vote_sum)\nprint(\"prediction:\", prediction)",
      "tip": "Two votes out of three win. One noisy neighbour cannot decide alone when three neighbours vote.",
      "output": "nearest labels: [ True False  True]\nTrue votes: 2\nprediction: True"
    },
    "task": "Use {{v:x_train}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"False\"}}, {{s:\"True\"}}, {{s:\"False\"}}, {{s:\"True\"}}, {{s:\"False\"}}, {{s:\"True\"}}, {{s:\"False\"}}]) and {{v:x_new}} = {{n:5.4}}. Take the three closest rows with {{fn:np.argsort}}, collect their votes, sum the True votes and predict True when at least two votes are True. Print the nearest labels, True vote count and prediction. Print exactly: {{out:nearest labels: [false true true]\\ntrue votes: 2\\nprediction: true}}.",
    "expected": "nearest labels: [false true true]\ntrue votes: 2\nprediction: true",
    "hint": "Sort distances, take the first three rows, sum their True labels, and check whether the sum is at least two.",
    "require": {
      "re": /(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*\.sum\s*\(\s*\))/,
      "message": "Use np.argsort() for the three closest rows and .sum() for the votes."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "k = 7 is smoother",
    "ref": {
      "title": "k = 7 smooths noise",
      "text": "A single neighbour can be a noisy row. Seven neighbours vote together, so one noisy row is outvoted.",
      "code": "nearest = np.argsort(distances, axis=1)[:, :k]\nvotes = y_train[nearest]\npreds = votes.mean(axis=1) >= 0.5",
      "line": "A single neighbour can be a noisy row"
    },
    "lesson": {
      "lead": "Compare k = 1, k = 3 and k = 7 on the same noisy data. Some training labels are wrong on purpose. One neighbour trusts the closest row; seven neighbours vote and outvote a single noisy row.",
      "steps": [
        "Make noisy training rows around the true rule x >= 5.",
        "Make clean test rows from the true rule.",
        "Score k = 1, k = 3 and k = 7 on the test rows."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nx_test = rng.uniform(0, 10, 400)\ny_test = x_test >= 5\nx_train = rng.uniform(0, 10, 60)\ny_train = (x_train >= 5) != (rng.random(60) < 0.15)\ndistances = np.abs(x_test[:, None] - x_train[None, :])\ndef score(k):\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    preds = votes.mean(axis=1) >= 0.5\n    return (preds == y_test).mean()\na1, a3, a7 = score(1), score(3), score(7)\nprint(\"k=1:\", round(a1, 2))\nprint(\"k=3:\", round(a3, 2))\nprint(\"k=7:\", round(a7, 2))\nprint(\"k=7 steadier:\", a7 > a1)",
      "tip": "One neighbour trusts a single row, noise and all. Seven neighbours vote, so one noisy row gets outvoted.",
      "output": "k=1: 0.94\nk=3: 1.0\nk=7: 1.0\nk=7 steadier: True"
    },
    "task": "Set {{v:seed}} = {{n:5}}, {{v:test_size}} = {{n:300}}, {{v:train_size}} = {{n:70}}, {{v:threshold}} = {{n:5}}, {{v:noise_rate}} = {{n:0.15}} and {{v:k_values}} = [{{n:1}}, {{n:3}}, {{n:7}}]. Set {{v:rng}} = {{fn:np.random.default_rng}}({{v:seed}}), {{v:x_test}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{v:test_size}}), {{v:y_test}} = {{v:x_test}} >= {{v:threshold}}, {{v:x_train}} = {{fn:rng.uniform}}({{n:0}}, {{n:10}}, {{v:train_size}}) and {{v:y_train}} = ({{v:x_train}} >= {{v:threshold}}) != ({{fn:rng.random}}({{v:train_size}}) < {{v:noise_rate}}). Compute nearest-neighbour scores for each {{v:k}} in {{v:k_values}}, using a majority vote for each query. Print the scores rounded to {{n:2}} places and whether the last k is steadier than the first: {{out:k=1: 0.83\\nk=3: 0.92\\nk=7: 0.91\\nk=7 steadier: true}}.",
    "expected": "k=1: 0.83\nk=3: 0.92\nk=7: 0.91\nk=7 steadier: true",
    "hint": "Make the seed data, define a score function that uses np.argsort along axis 1 and a majority vote, score each k in k_values, then print the scores and the steadier check.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btest_size\s*=\s*\d)(?=[\s\S]*\btrain_size\s*=\s*\d)(?=[\s\S]*\bthreshold\s*=\s*\d)(?=[\s\S]*\bnoise_rate\s*=\s*\d)(?=[\s\S]*\bk_values\s*=\s*\[)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.uniform\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*\bmean\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*print\s*\()/,
      "message": "Make the seed data, use np.argsort() along axis 1 and a majority vote for each query, and print the scores and check."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "more than two labels",
    "ref": {
      "title": "three or more labels",
      "text": "Nearest neighbours work with any number of labels. unique, and choose the label with the most votes.",
      "code": "labels = y_train[nearest]\nmy_tugs, counts = np.unique(labels, return_counts=True)\npred = my_tugs[np.argmax(counts)]",
      "line": "Nearest neighbours work with any number of labels"
    },
    "lesson": {
      "lead": "Nearest neighbours can pick between three or more labels too. Here the labels are quince, apricot and nectarine. Let the three closest weights vote and count each label.",
      "steps": [
        "Make training weights with three labels: quince, apricot and nectarine.",
        "Put a new weight at 165 and take the three closest rows.",
        "Count the labels with np.unique and choose the most common one."
      ],
      "code": "import numpy as np\nx_train = np.array([100.0, 110.0, 120.0, 200.0, 210.0, 220.0, 300.0, 310.0, 320.0])\ny_train = np.array([\"quince\", \"quince\", \"quince\", \"apricot\", \"apricot\", \"apricot\", \"nectarine\", \"nectarine\", \"nectarine\"])\nx_new = 165.0\ndistances = np.abs(x_train - x_new)\nnearest = np.argsort(distances)[:3]\nvotes = y_train[nearest]\nmy_pushes, counts = np.unique(votes, return_counts=True)\npred = my_pushes[np.argmax(counts)]\nprint(\"nearest labels:\", votes)\nprint(\"label counts:\", counts)\nprint(\"prediction:\", pred)",
      "tip": "There are three possible labels, not just two. The same vote works: count the labels among the nearest rows and take the most common.",
      "output": "nearest labels: ['apricot' 'quince' 'apricot']\nlabel counts: [2 1]\nprediction: apricot"
    },
    "task": "Use {{v:x_train}} = {{fn:np.array}}([{{n:100.0}}, {{n:110.0}}, {{n:120.0}}, {{n:200.0}}, {{n:210.0}}, {{n:220.0}}, {{n:300.0}}, {{n:310.0}}, {{n:320.0}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"quince\"}}, {{s:\"quince\"}}, {{s:\"quince\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"peach\"}}, {{s:\"nectarine\"}}, {{s:\"nectarine\"}}, {{s:\"nectarine\"}}]) and {{v:x_new}} = {{n:235.0}}. Take the three closest weights with {{fn:np.argsort}}, count their labels with {{fn:np.unique}}, and pick the label with the most votes. Print the nearest labels, the label counts and the prediction. Print exactly: {{out:nearest labels: ['peach' 'peach' 'peach']\\nlabel counts: [3]\\nprediction: peach}}.",
    "expected": "nearest labels: ['peach' 'peach' 'peach']\nlabel counts: [3]\nprediction: peach",
    "hint": "Find the three closest weights to 245, count their labels with np.unique, and print the most common label.",
    "require": {
      "re": /(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*np\.argsort\s*\()/,
      "message": "Use np.argsort() for the closest rows and np.unique() to count the labels."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a confusion matrix by hand",
    "ref": {
      "title": "confusion matrix",
      "text": "A confusion matrix is a table: rows are the actual labels, columns are the predicted labels. The diagonal counts right predictions.",
      "code": "count = int(((actual == a) & (pred == p)).sum())\ncm = pd.DataFrame(rows, index=labels, columns=labels)",
      "line": "A confusion matrix is a table: rows are the actual labels, columns are the predicted labels"
    },
    "lesson": {
      "lead": "A confusion matrix shows where a classifier is right and where it is wrong. Build one by hand for three fruit labels. Each cell counts how many rows with an actual label got a predicted label.",
      "steps": [
        "List the actual labels and the predicted labels.",
        "For each pair of labels, count the matching rows.",
        "Put the counts in a Pandas table with actual labels as rows."
      ],
      "code": "import numpy as np\nimport pandas as pd\nactual = np.array([\"nectarine\", \"nectarine\", \"peach\", \"peach\", \"apricot\", \"apricot\"])\npred = np.array([\"nectarine\", \"peach\", \"peach\", \"peach\", \"apricot\", \"nectarine\"])\nlabels = [\"nectarine\", \"peach\", \"apricot\"]\nrows = []\nfor a in labels:\n    my_loads = []\n    for my_strains in labels:\n        my_loads.append(int(((actual == a) & (pred == my_strains)).sum()))\n    rows.append(my_loads)\ncm = pd.DataFrame(rows, index=labels, columns=labels)\nprint(cm)",
      "tip": "The diagonal shows correct predictions. Everything off the diagonal is a miss, so you can see which labels get mixed up.",
      "output": "       nectarine  peach  apricot\nnectarine      1     1     0\npeach       0     2     0\napricot       1     0     1"
    },
    "task": "Use {{v:actual}} = {{fn:np.array}}([{{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"crimson\"}}, {{s:\"green\"}}, {{s:\"indigo\"}}, {{s:\"green\"}}]), {{v:pred}} = {{fn:np.array}}([{{s:\"crimson\"}}, {{s:\"crimson\"}}, {{s:\"green\"}}, {{s:\"green\"}}, {{s:\"indigo\"}}, {{s:\"green\"}}]) and {{v:labels}} = [{{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"green\"}}]. Build the confusion table by hand: for each actual label, count every predicted label with a loop. Put the counts in a Pandas table with the labels as index and columns, and print it. Print exactly: {{out:crimson indigo green\\ncrimson 1 0 1\\nindigo 1 1 0\\ngreen 0 0 2}}.",
    "expected": "crimson indigo green\ncrimson 1 0 1\nindigo 1 1 0\ngreen 0 0 2",
    "hint": "Count each actual and predicted pair with two loops, make a DataFrame with the labels as index and columns, and print it.",
    "require": {
      "re": /pd\.DataFrame\s*\(/,
      "message": "Put the counts in a Pandas table with pd.DataFrame()."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "pet votes and hand table",
    "intro": "Pick your own nine training pets, three test points and true labels, then let the three closest neighbours vote.",
    "task": "Set {{v:x_train}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:11}}, {{n:12}}, {{n:13}}]), {{v:y_train}} = {{fn:np.array}}([{{s:\"fox\"}}, {{s:\"fox\"}}, {{s:\"owl\"}}, {{s:\"owl\"}}, {{s:\"owl\"}}, {{s:\"bat\"}}, {{s:\"bat\"}}, {{s:\"bat\"}}, {{s:\"fox\"}}]), {{v:test_x}} = {{fn:np.array}}([{{n:2.5}}, {{n:7.5}}, {{n:11.5}}]) and {{v:test_y}} = {{fn:np.array}}([{{s:\"fox\"}}, {{s:\"owl\"}}, {{s:\"bat\"}}]). For each test point, take the three closest training rows with {{fn:np.argsort}}, let their labels vote with {{fn:np.unique}} and keep the label with the most votes. Print the predictions. Build the confusion table by hand with {{fn:pd.DataFrame}} over labels bat, fox and owl and print it. Print the right count and accuracy rounded to {{n:2}} places: {{out:predictions: ['fox' 'owl' 'bat']\\nbat fox owl\\nbat 1 0 0\\nfox 0 1 0\\nowl 0 0 1\\nright: 3\\naccuracy: 1.0}}.",
    "expected": "predictions: ['fox' 'owl' 'bat']\nbat fox owl\nbat 1 0 0\nfox 0 1 0\nowl 0 0 1\nright: 3\naccuracy: 1.0",
    "require": {
      "re": /(?=[\s\S]*\bx_train\s*=\s*np\.array)(?=[\s\S]*\by_train\s*=\s*np\.array)(?=[\s\S]*\btest_x\s*=\s*np\.array)(?=[\s\S]*\btest_y\s*=\s*np\.array)(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*argmax\s*\()(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use np.argsort() for the neighbours, np.unique() for the vote count, pd.DataFrame() for the table, and print."
    },
    "hint": "Set the training and test arrays, vote over the three closest rows with np.argsort and np.unique, print predictions, build the table with pd.DataFrame, then print right count and accuracy."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "precision in plain words",
    "ref": {
      "title": "precision",
      "text": "Precision asks: when the model says yes, how often is it right? precision = tp / (tp + fp).",
      "code": "precision = tp / (tp + fp)",
      "line": "Precision asks: when the model says yes, how often is it right"
    },
    "lesson": {
      "lead": "Precision tells you how much to trust a yes. Count the correct yes answers and the wrong yes answers. Divide the correct yes answers by all the yes answers.",
      "steps": [
        "tp is a true positive: the model said yes and the answer was yes.",
        "fp is a false positive: the model said yes and the answer was no.",
        "precision = tp / (tp + fp)."
      ],
      "code": "tp = 3\nfp = 1\nmy_nudges = 2\ntn = 4\nprecision = tp / (tp + fp)\nprint(\"correct yes (tp):\", tp)\nprint(\"wrong yes (fp):\", fp)\nprint(\"precision:\", round(precision, 2))\nprint(\"of\", tp + fp, \"yes calls,\", tp, \"were right\")",
      "tip": "Precision looks only at the rows the model marked yes. Of those 4 yes calls, 3 were right, so precision is 0.75.",
      "output": "correct yes (tp): 3\nwrong yes (fp): 1\nprecision: 0.75\nof 4 yes calls, 3 were right"
    },
    "task": "Set {{v:tp}} = {{n:5}}, {{v:fp}} = {{n:3}}, {{v:strains}} = {{n:2}} and {{v:tn}} = {{n:4}}. Compute precision as correct yes answers divided by all yes answers. Print the correct yes count, wrong yes count, precision rounded to {{n:2}} places and a short sentence showing how many yes calls were right. Print exactly: {{out:correct yes (tp): 5\\nwrong yes (fp): 3\\nprecision: 0.62\\nof 8 yes calls, 5 were right}}.",
    "expected": "correct yes (tp): 5\nwrong yes (fp): 3\nprecision: 0.62\nof 8 yes calls, 5 were right",
    "hint": "Divide tp by tp + fp, then print the counts, rounded precision and sentence.",
    "require": {
      "re": /precision\s*=\s*tp\s*\/\s*\(\s*tp\s*\+\s*fp\s*\)/,
      "message": "Compute precision = tp / (tp + fp)."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "recall in plain words",
    "ref": {
      "title": "recall",
      "text": "Recall asks: of all the real yes rows, how many did the model find? recall = tp / (tp + fn).",
      "code": "recall = tp / (tp + fn)",
      "line": "Recall asks: of all the real yes rows, how many did the model find"
    },
    "lesson": {
      "lead": "Recall tells you how many real yes answers the model found. Use the same counts as before. Add the correct yes answers and the missed yes answers to get all the real yes rows.",
      "steps": [
        "tp is a true positive: found a real yes.",
        "fn is a false negative: a real yes that the model called no.",
        "recall = tp / (tp + fn)."
      ],
      "code": "tp = 3\nfp = 1\nfn = 2\ntn = 4\nrecall = tp / (tp + fn)\nprint(\"found yes (tp):\", tp)\nprint(\"missed yes (fn):\", fn)\nprint(\"recall:\", round(recall, 2))\nprint(\"of\", tp + fn, \"real yes rows,\", tp, \"were found\")",
      "tip": "Recall looks at all the real yes rows. There were 5 real yes rows and the model found 3, so recall is 0.6.",
      "output": "found yes (tp): 3\nmissed yes (fn): 2\nrecall: 0.6\nof 5 real yes rows, 3 were found"
    },
    "task": "Set {{v:tp}} = {{n:5}}, {{v:fp}} = {{n:3}}, {{v:prods}} = {{n:2}} and {{v:tn}} = {{n:4}}. Compute recall as correct yes answers divided by all real yes answers. Print the found yes count, missed yes count, recall rounded to {{n:2}} places and a short sentence showing how many real yes rows were found. Print exactly: {{out:found yes (tp): 5\\nmissed yes (fn): 2\\nrecall: 0.71\\nof 7 real yes rows, 5 were found}}.",
    "expected": "found yes (tp): 5\nmissed yes (fn): 2\nrecall: 0.71\nof 7 real yes rows, 5 were found",
    "hint": "Divide tp by tp + prods, then print the counts, rounded recall and sentence.",
    "require": {
      "re": /recall\s*=\s*tp\s*\/\s*\(\s*tp\s*\+\s*prods\s*\)/,
      "message": "Compute recall = tp / (tp + prods)."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "precision or recall",
    "ref": {
      "title": "the precision and recall trade-off",
      "text": "A careful model says yes less often: precision is high, recall is lower. An eager model says yes more often: recall is high, precision is lower.",
      "code": "precision = tp / (tp + fp)\nrecall = tp / (tp + fn)",
      "line": "A careful model says yes less often: precision is high, recall is lower"
    },
    "lesson": {
      "lead": "Precision and recall pull in different directions. Compare a careful model that says yes only when sure with an eager model that says yes more often. One gets higher precision, the other gets higher recall.",
      "steps": [
        "Write precision and recall as small calculations from counts.",
        "Score the careful model: fewer yes calls, fewer mistakes.",
        "Score the eager model: more yes calls, more mistakes."
      ],
      "code": "c_tp, c_fp, c_fn = 4, 0, 2\ne_tp, e_fp, e_fn = 6, 3, 0\nc_precision = c_tp / (c_tp + c_fp)\nc_recall = c_tp / (c_tp + c_fn)\ne_precision = e_tp / (e_tp + e_fp)\ne_recall = e_tp / (e_tp + e_fn)\nprint(\"careful precision:\", round(c_precision, 2))\nprint(\"careful recall:   \", round(c_recall, 2))\nprint(\"eager precision:  \", round(e_precision, 2))\nprint(\"eager recall:     \", round(e_recall, 2))\nprint(\"higher precision: careful\")\nprint(\"higher recall: eager\")",
      "tip": "The careful model makes no wrong yes calls, so precision is 1.0, but it misses 2 real yes rows. The eager model finds every yes row, but has 3 wrong yes calls.",
      "output": "careful precision: 1.0\ncareful recall:    0.67\neager precision:   0.67\neager recall:      1.0\nhigher precision: careful\nhigher recall: eager"
    },
    "task": "Use careful counts {{v:c_tp}}, {{v:c_fp}}, {{v:c_fn}} = {{n:6}}, {{n:1}}, {{n:2}} and eager counts {{v:e_tp}}, {{v:e_fp}}, {{v:e_fn}} = {{n:8}}, {{n:4}}, {{n:1}}. Compute precision and recall for both models. Print all four scores rounded to {{n:2}} places, then print which model has higher precision and which has higher recall. Print exactly: {{out:careful precision: 0.86\\ncareful recall: 0.75\\neager precision: 0.67\\neager recall: 0.89\\nhigher precision: careful\\nhigher recall: eager}}.",
    "expected": "careful precision: 0.86\ncareful recall: 0.75\neager precision: 0.67\neager recall: 0.89\nhigher precision: careful\nhigher recall: eager",
    "hint": "Use the two count formulas for each model, round each score to two places, and print the comparison lines.",
    "require": {
      "re": /(?=[\s\S]*precision)(?=[\s\S]*recall)/,
      "message": "Compute both precision and recall for each model."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "saving a model as a dict",
    "ref": {
      "title": "save a model with json",
      "text": "A model is just its weights and bias. dump, and write it to a file with open().",
      "code": "model = {\"weights\": [8.0, -1.0], \"bias\": 15.0}\nwith open(\"model.json\", \"w\") as my_blips:\n    json.dump(model, my_blips)",
      "line": "A model is just its weights and bias"
    },
    "lesson": {
      "lead": "A trained model is only a few numbers. Put the weights and bias in a plain dict and save the dict as JSON text. That file is the saved model.",
      "steps": [
        "Put the weights in a list and the bias in a dict.",
        "Open a file for writing and use json.dump to write the dict.",
        "The file now holds the model as plain text."
      ],
      "code": "import json\nmodel = {\"weights\": [8.0, -1.0], \"bias\": 15.0}\nwith open(\"model.json\", \"w\") as my_spikes:\n    json.dump(model, my_spikes)\nprint(\"saved:\", model)\nprint(\"weights:\", model[\"weights\"], \"bias:\", model[\"bias\"])\nprint(\"saved model.json\")",
      "tip": "JSON stores plain lists and numbers. When you load the file later, you get the same dict back.",
      "output": "saved: {'weights': [8.0, -1.0], 'bias': 15.0}\nweights: [8.0, -1.0] bias: 15.0\nsaved model.json"
    },
    "task": "Make {{v:model}} = a dictionary with {{s:\"weights\"}} [{{n:5.0}}, {{n:3.0}}] and {{s:\"bias\"}} {{n:9.0}}. Open {{s:\"simple-model.json\"}} for writing, save the dictionary with {{fn:json.dump}}, then print the saved dictionary, its weights and bias, and the line {{s:\"saved simple-model.json\"}}. Print exactly: {{out:saved: {'weights': [5.0, 3.0], 'bias': 9.0} \\nweights: [5.0, 3.0] bias: 9.0\\nsaved simple-model.json}}.",
    "expected": "saved: {'weights': [5.0, 3.0], 'bias': 9.0}\nweights: [5.0, 3.0] bias: 9.0\nsaved simple-model.json",
    "hint": "Import json, make the dict, open simple-model.json for writing, dump the dict, and print the three lines.",
    "require": {
      "re": /json\.dump\s*\(/,
      "message": "Write the model dict to the file with json.dump()."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "loading a model back",
    "ref": {
      "title": "load a model and predict",
      "text": "load. Put the weights in a NumPy array and predict with X_new @ weights + bias.",
      "code": "with open(\"model.json\") as my_glows:\n    loaded = json.load(my_glows)\nweights = np.array(loaded[\"weights\"])\npreds = X_new @ weights + loaded[\"bias\"]",
      "line": "Load"
    },
    "lesson": {
      "lead": "Now load the saved dict back from the file. Turn the weights into a NumPy array and use the same prediction line from earlier: X_new @ weights + bias.",
      "steps": [
        "Open the file and read the dict with json.load.",
        "Turn loaded[\"weights\"] into a NumPy array.",
        "Predict new rows with X_new @ weights + loaded[\"bias\"]."
      ],
      "code": "import json\nimport numpy as np\nmodel = {\"weights\": [8.0, -1.0], \"bias\": 15.0}\nwith open(\"model.json\", \"w\") as my_flares:\n    json.dump(model, my_flares)\nwith open(\"model.json\") as my_flares:\n    loaded = json.load(my_flares)\nweights = np.array(loaded[\"weights\"])\nbias = loaded[\"bias\"]\nX_new = np.array([[3.0, 3.0], [4.0, 2.0]])\npreds = X_new @ weights + bias\nprint(\"loaded weights:\", loaded[\"weights\"])\nprint(\"loaded bias:\", loaded[\"bias\"])\nprint(\"predictions:\", preds)",
      "tip": "Loading gives back the same list and number. Convert the weights to an array and prediction works exactly as before.",
      "output": "loaded weights: [8.0, -1.0]\nloaded bias: 15.0\npredictions: [36. 45.]"
    },
    "task": "Make {{v:model}} = a dictionary with {{s:\"weights\"}} [{{n:4.0}}, {{n:-2.0}}] and {{s:\"bias\"}} {{n:7.0}}. Save it to {{s:\"load-model.json\"}} with {{fn:json.dump}}, load it back with {{fn:json.load}}, convert its weights to a NumPy array, and predict {{v:X_new}} = {{fn:np.array}}([[{{n:2.0}}, {{n:1.0}}], [{{n:5.0}}, {{n:3.0}}]]) with {{v:X_new}} @ {{v:weights}} + {{v:bias}}. Print the loaded weights, loaded bias and predictions. Print exactly: {{out:loaded weights: [4.0, -2.0]\\nloaded bias: 7.0\\npredictions: [13. 21.]}}.",
    "expected": "loaded weights: [4.0, -2.0]\nloaded bias: 7.0\npredictions: [13. 21.]",
    "hint": "Save the dict, load it back, convert weights to an array, predict the two rows, and print the three lines.",
    "require": {
      "re": /(?=[\s\S]*json\.load\s*\()(?=[\s\S]*@\s*weights)/,
      "message": "Load the model with json.load() and predict with X_new @ weights + bias."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "spam counts, reloaded model",
    "intro": "Pick your own counts, weights and new rows, save and reload a model, then predict.",
    "task": "Set {{v:tp}} = {{n:8}}, {{v:fp}} = {{n:2}}, {{v:fn}} = {{n:3}}, {{v:tn}} = {{n:15}}, {{v:weights}} = [{{n:2.0}}, {{n:-1.0}}], {{v:bias}} = {{n:0.5}}, {{v:filename}} = {{s:\"spam-model.json\"}} and {{v:X_new}} = {{fn:np.array}}([[{{n:3.0}}, {{n:1.0}}], [{{n:1.0}}, {{n:4.0}}]]). Compute precision and recall and print both rounded to {{n:2}} places. Make {{v:model}} a dictionary with keys {{s:\"weights\"}} and {{s:\"bias\"}}, save it to {{v:filename}} with {{fn:json.dump}}, load it back with {{fn:json.load}}, turn the weights into an array and predict {{v:X_new}} @ {{v:weights}} + {{v:bias}}. Print the saved weights and the predictions as a list: {{out:precision: 0.8\\nrecall: 0.73\\nweights: [2.0, -1.0]\\npredictions: [5.5, -1.5]}}.",
    "expected": "precision: 0.8\nrecall: 0.73\nweights: [2.0, -1.0]\npredictions: [5.5, -1.5]",
    "require": {
      "re": /(?=[\s\S]*\btp\s*=\s*\d)(?=[\s\S]*\bfp\s*=\s*\d)(?=[\s\S]*\bfn\s*=\s*\d)(?=[\s\S]*\btn\s*=\s*\d)(?=[\s\S]*\bweights\s*=\s*\[)(?=[\s\S]*\bbias\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*\bX_new\s*=\s*np\.array)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*@)(?=[\s\S]*print\s*\()/,
      "message": "Save and load the dict with json.dump() and json.load(), predict with @, and print."
    },
    "hint": "Set the counts, weights, bias, filename and X_new, print precision and recall, build the model dict, save and load it with json, then predict with @ and print weights and predictions."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: read the table",
    "ref": {
      "title": "project: read the two-feature table",
      "text": "A CSV can hold two features and one label. column_stack and the label column in y.",
      "code": "main_signals = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_signals[\"hours\"]), np.array(main_signals[\"attendance\"])])\ny = np.array(main_signals[\"passed\"])",
      "line": "A CSV can hold two features and one label"
    },
    "lesson": {
      "lead": "Now a short project. A table records study hours, class attendance and whether a learner passed. Write the CSV, read it with Pandas, and make a two-feature table X and a label array y.",
      "steps": [
        "Write the study rows into study.csv with three columns: hours, attendance, passed.",
        "Read it with pd.read_csv.",
        "Put hours and attendance in X and passed in y."
      ],
      "code": "import numpy as np\nimport pandas as pd\nhours = np.array([1.0, 2.0, 2.0, 3.0, 3.0, 4.0, 4.0, 5.0, 5.0, 5.0, 6.0, 2.0, 7.0, 7.0, 8.0, 8.0, 9.0, 9.0, 4.0, 6.0])\nattendance = np.array([55.0, 60.0, 90.0, 55.0, 71.0, 60.0, 80.0, 65.0, 75.0, 95.0, 70.0, 55.0, 80.0, 90.0, 85.0, 95.0, 88.0, 98.0, 55.0, 55.0])\npassed = np.array([0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0])\nwith open(\"study.csv\", \"w\") as my_rays:\n    my_rays.write(\"hours,attendance,passed\\n\")\n    for my_tints, a, main_inputs in zip(hours, attendance, passed):\n        my_rays.write(f\"{my_tints},{a},{int(main_inputs)}\\n\")\nmain_answers = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_answers[\"hours\"]), np.array(main_answers[\"attendance\"])])\ny = np.array(main_answers[\"passed\"])\nprint(\"rows:\", len(main_answers))\nprint(\"columns:\", list(main_answers.columns))\nprint(\"features: hours, attendance; label: passed\")\nprint(\"X shape:\", X.shape)\nprint(main_answers.head(3).to_string(index=False))",
      "tip": "This table has two features, hours and attendance, and one label, passed. X has 20 rows and 2 columns.",
      "output": "rows: 20\ncolumns: ['hours', 'attendance', 'passed']\nfeatures: hours, attendance; label: passed\nX shape: (20, 2)\n hours  attendance  passed\n   1.0        55.0       0\n   2.0        60.0       0\n   2.0        90.0       1"
    },
    "task": "Set {{v:hours}} = {{fn:np.array}}([{{n:1.0}}, {{n:1.5}}, {{n:2.0}}, {{n:2.5}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}]), {{v:attendance}} = {{fn:np.array}}([{{n:55.0}}, {{n:60.0}}, {{n:90.0}}, {{n:55.0}}, {{n:70.0}}, {{n:65.0}}, {{n:75.0}}, {{n:85.0}}, {{n:95.0}}, {{n:90.0}}]) and {{v:passed}} = {{fn:np.array}}([{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}]). Write them to {{s:\"study.csv\"}} with columns {{s:\"hours\"}}, {{s:\"attendance\"}} and {{s:\"passed\"}}, read it with {{fn:pd.read_csv}}, make {{v:X}} from hours and attendance and {{v:y}} from passed, and print the row count, columns, a line saying {{s:\"features: hours, attendance; label: passed\"}}, the X shape, and the first three rows without the index: {{out:rows: 10\\ncolumns: ['hours', 'attendance', 'passed']\\nfeatures: hours, attendance; label: passed\\nx shape: (10, 2)\\nhours attendance passed\\n1.0 55.0 0\\n1.5 60.0 0\\n2.0 90.0 1}}.",
    "expected": "rows: 10\ncolumns: ['hours', 'attendance', 'passed']\nfeatures: hours, attendance; label: passed\nx shape: (10, 2)\nhours attendance passed\n1.0 55.0 0\n1.5 60.0 0\n2.0 90.0 1",
    "hint": "Set the three arrays, write and read study.csv, build X with np.column_stack and y from passed, then print the row count, columns, feature line, X shape and first three rows with to_string(index=False).",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*np\.array)(?=[\s\S]*\battendance\s*=\s*np\.array)(?=[\s\S]*\bpassed\s*=\s*np\.array)(?=[\s\S]*(?:(?:with\s+)?open\s*\(\s*["']study\.csv["']|to_csv\s*\(\s*["']study\.csv["']))(?=[\s\S]*pd\.read_csv\s*\(\s*["']study\.csv["']\s*\))(?=[\s\S]*np\.column_stack\s*\()(?=[\s\S]*head\s*\(\s*3\s*\))(?=[\s\S]*to_string\s*\(\s*index\s*=\s*False\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write study.csv, read it with pd.read_csv, build X and y, and print the row count, columns, feature line, X shape and first three rows."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: three-way split",
    "ref": {
      "title": "project: split train, validation, test",
      "text": "Shuffle the row numbers with a seeded generator. Cut 60 percent for train, 20 percent for validation and 20 percent for test, then use the same split in every project step.",
      "code": "order = rng.permutation(len(df))\nn_train = int(len(df) * 0.6)\nn_val = int(len(df) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]",
      "line": "Shuffle the row numbers with a seeded generator"
    },
    "lesson": {
      "lead": "Split the study table three ways. Use seed 7, shuffle the 20 row numbers, and cut 12 rows for train, 4 for validation and 4 for test.",
      "steps": [
        "Read study.csv and take X and y.",
        "Shuffle row numbers with seed 7.",
        "Cut 60 / 20 / 20 and print the counts."
      ],
      "code": "import numpy as np\nimport pandas as pd\nhours = np.array([1.0, 2.0, 2.0, 3.0, 3.0, 4.0, 4.0, 5.0, 5.0, 5.0, 6.0, 2.0, 7.0, 7.0, 8.0, 8.0, 9.0, 9.0, 4.0, 6.0])\nattendance = np.array([55.0, 60.0, 90.0, 55.0, 71.0, 60.0, 80.0, 65.0, 75.0, 95.0, 70.0, 55.0, 80.0, 90.0, 85.0, 95.0, 88.0, 98.0, 55.0, 55.0])\npassed = np.array([0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0])\nwith open(\"study.csv\", \"w\") as main_drivers:\n    main_drivers.write(\"hours,attendance,passed\\n\")\n    for main_causes, a, main_levers in zip(hours, attendance, passed):\n        main_drivers.write(f\"{main_causes},{a},{int(main_levers)}\\n\")\nmain_biases = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_biases[\"hours\"]), np.array(main_biases[\"attendance\"])])\ny = np.array(main_biases[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(main_biases))\nn_train = int(len(main_biases) * 0.6)\nn_val = int(len(main_biases) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nprint(\"order:\", order)\nprint(\"train rows:\", len(train_idx))\nprint(\"validation rows:\", len(val_idx))\nprint(\"test rows:\", len(test_idx))\nprint(\"all rows used once:\", len(set(order)) == len(main_biases))",
      "tip": "With 20 rows, 60 / 20 / 20 gives 12 train rows, 4 validation rows and 4 test rows. No row appears in two sets.",
      "output": "order: [ 3  8 12 13 14 16 10 15  1  6  0  7  4 18  5 19 17  2  9 11]\ntrain rows: 12\nvalidation rows: 4\ntest rows: 4\nall rows used once: True"
    },
    "task": "Set {{v:hours}} = {{fn:np.array}}([{{n:1.0}}, {{n:1.5}}, {{n:2.0}}, {{n:2.5}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}]), {{v:attendance}} = {{fn:np.array}}([{{n:55.0}}, {{n:60.0}}, {{n:90.0}}, {{n:55.0}}, {{n:70.0}}, {{n:65.0}}, {{n:75.0}}, {{n:85.0}}, {{n:95.0}}, {{n:90.0}}]), {{v:passed}} = {{fn:np.array}}([{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}]), {{v:seed}} = {{n:7}}, {{v:train_share}} = {{n:0.6}} and {{v:val_share}} = {{n:0.2}}. Write them to {{s:\"study.csv\"}} with columns {{s:\"hours\"}}, {{s:\"attendance\"}} and {{s:\"passed\"}}, read it with {{fn:pd.read_csv}}, and set {{v:X}} and {{v:y}} from its columns. Set {{v:rng}} = {{fn:np.random.default_rng}}({{v:seed}}), shuffle rows with {{fn:rng.permutation}}, cut train, validation and test rows with the shares, and print the order, row counts and whether every row is used once: {{out:order: [8 0 7 1 3 6 2 4 5 9]\\ntrain rows: 6\\nvalidation rows: 2\\ntest rows: 2\\nall rows used once: true}}.",
    "expected": "order: [8 0 7 1 3 6 2 4 5 9]\ntrain rows: 6\nvalidation rows: 2\ntest rows: 2\nall rows used once: true",
    "hint": "Set the three arrays, seed and shares, write and read study.csv, build X and y, shuffle with rng.permutation, cut the three splits, then print order, counts and the used-once check.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*np\.array)(?=[\s\S]*\battendance\s*=\s*np\.array)(?=[\s\S]*\bpassed\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bval_share\s*=\s*\d)(?=[\s\S]*(?:(?:with\s+)?open\s*\(\s*["']study\.csv["']|to_csv\s*\(\s*["']study\.csv["']))(?=[\s\S]*pd\.read_csv\s*\(\s*["']study\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\([^\n]*train_share)(?=[\s\S]*int\s*\([^\n]*val_share)(?=[\s\S]*len\s*\(\s*set\s*\(\s*order\s*\)\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write and read study.csv, seed rng = np.random.default_rng(seed), shuffle with rng.permutation, cut the three splits, and print."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: tune k on validation",
    "ref": {
      "title": "project: tune k on validation",
      "text": "Train the two-feature nearest-neighbour classifier on the train rows. Try k = 1, 3, 5 and 7 on the validation rows, and keep the k with the best validation accuracy.",
      "code": "distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\nnearest = np.argsort(distances, axis=1)[:, :k]\nvotes = y_train[nearest]\nreturn (votes.mean(axis=1) >= 0.5).astype(int)",
      "line": "Train the two-feature nearest-neighbour classifier on the train rows"
    },
    "lesson": {
      "lead": "Now fit the two-feature nearest-neighbour model on the train rows. Try four settings for k on the validation rows. Keep the k with the best validation accuracy.",
      "steps": [
        "Make the study table and split it with seed 7.",
        "Write knn_predict for points with two features.",
        "Score k = 1, 3, 5 and 7 on validation and pick the best."
      ],
      "code": "import numpy as np\nimport pandas as pd\nhours = np.array([1.0, 2.0, 2.0, 3.0, 3.0, 4.0, 4.0, 5.0, 5.0, 5.0, 6.0, 2.0, 7.0, 7.0, 8.0, 8.0, 9.0, 9.0, 4.0, 6.0])\nattendance = np.array([55.0, 60.0, 90.0, 55.0, 71.0, 60.0, 80.0, 65.0, 75.0, 95.0, 70.0, 55.0, 80.0, 90.0, 85.0, 95.0, 88.0, 98.0, 55.0, 55.0])\npassed = np.array([0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0])\nwith open(\"study.csv\", \"w\") as main_tilts:\n    main_tilts.write(\"hours,attendance,passed\\n\")\n    for main_shifts, a, main_pulls in zip(hours, attendance, passed):\n        main_tilts.write(f\"{main_shifts},{a},{int(main_pulls)}\\n\")\nmain_pushes = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_pushes[\"hours\"]), np.array(main_pushes[\"attendance\"])])\nmain_tugs = np.array(main_pushes[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(main_pushes))\nn_train = int(len(main_pushes) * 0.6)\nn_val = int(len(main_pushes) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nX_train, y_train = X[train_idx], main_tugs[train_idx]\nX_val, y_val = X[val_idx], main_tugs[val_idx]\nX_test, y_test = X[test_idx], main_tugs[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    return (votes.mean(axis=1) >= 0.5).astype(int)\nks = [1, 3, 5, 7]\nval_scores = [(knn_predict(X_train, y_train, X_val, k) == y_val).mean() for k in ks]\nbest_k = ks[int(np.argmax(val_scores))]\nprint(\"k=1 validation:\", round(val_scores[0], 2))\nprint(\"k=3 validation:\", round(val_scores[1], 2))\nprint(\"k=5 validation:\", round(val_scores[2], 2))\nprint(\"k=7 validation:\", round(val_scores[3], 2))\nprint(\"chosen k:\", best_k)",
      "tip": "Validation chose the setting, not the test rows. Here k = 3 gets the best validation score; k = 5 ties it, and the first best wins.",
      "output": "k=1 validation: 0.5\nk=3 validation: 1.0\nk=5 validation: 1.0\nk=7 validation: 0.25\nchosen k: 3"
    },
    "task": "Recreate the ten-row study CSV from the previous lesson in {{s:\"study.csv\"}}, read it with {{fn:pd.read_csv}}, and split it with seed {{n:7}} at {{n:60}} and {{n:20}} percent into train, validation and test rows. Define {{fn:knn_predict}} to measure two-feature distances, take the k nearest rows with {{fn:np.argsort}} along axis {{n:1}}, and vote with a mean of at least {{n:0.5}}. Try {{v:k}} values {{n:1}}, {{n:3}} and {{n:5}} on validation, pick the best, and print each validation accuracy and the chosen k. Print exactly: {{out:k=1 validation: 0.5\\nk=3 validation: 1.0\\nk=5 validation: 1.0\\nchosen k: 3}}.",
    "expected": "k=1 validation: 0.5\nk=3 validation: 1.0\nk=5 validation: 1.0\nchosen k: 3",
    "hint": "Write and read the study table, split it, define knn_predict with two-feature distances, score k = 1, 3 and 5 on validation, and print the chosen one.",
    "require": {
      "re": /(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*axis\s*=\s*1)/,
      "message": "Use np.argsort() along axis=1 for the two-feature distances."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: test and baseline",
    "ref": {
      "title": "project: report on test and compare",
      "text": "Report the chosen setting once on the test rows. Compare its accuracy with the baseline that always predicts the most common training label.",
      "code": "test_acc = (knn_predict(X_train, y_train, X_test, best_k) == y_test).mean()\nbase_acc = (np.full(len(y_test), most_common) == y_test).mean()",
      "line": "Report the chosen setting once on the test rows"
    },
    "lesson": {
      "lead": "Finish the project. Use the k that won on validation, score it once on the test rows, and compare with the baseline that always guesses the most common training label.",
      "steps": [
        "Read the study table and split it with seed 7.",
        "Pick best_k on validation, then score it on test.",
        "Build the most-common-label baseline and compare."
      ],
      "code": "import numpy as np\nimport pandas as pd\nhours = np.array([1.0, 2.0, 2.0, 3.0, 3.0, 4.0, 4.0, 5.0, 5.0, 5.0, 6.0, 2.0, 7.0, 7.0, 8.0, 8.0, 9.0, 9.0, 4.0, 6.0])\nattendance = np.array([55.0, 60.0, 90.0, 55.0, 71.0, 60.0, 80.0, 65.0, 75.0, 95.0, 70.0, 55.0, 80.0, 90.0, 85.0, 95.0, 88.0, 98.0, 55.0, 55.0])\npassed = np.array([0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0])\nwith open(\"study.csv\", \"w\") as main_strains:\n    main_strains.write(\"hours,attendance,passed\\n\")\n    for main_prods, main_nudges, main_taps in zip(hours, attendance, passed):\n        main_strains.write(f\"{main_prods},{main_nudges},{int(main_taps)}\\n\")\nmain_pulses = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_pulses[\"hours\"]), np.array(main_pulses[\"attendance\"])])\nmain_spikes = np.array(main_pulses[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(main_pulses))\nn_train = int(len(main_pulses) * 0.6)\nn_val = int(len(main_pulses) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nX_train, y_train = X[train_idx], main_spikes[train_idx]\nX_val, y_val = X[val_idx], main_spikes[val_idx]\nX_test, y_test = X[test_idx], main_spikes[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    return (votes.mean(axis=1) >= 0.5).astype(int)\nks = [1, 3, 5, 7]\nval_scores = [(knn_predict(X_train, y_train, X_val, k) == y_val).mean() for k in ks]\nbest_k = ks[int(np.argmax(val_scores))]\ntest_acc = (knn_predict(X_train, y_train, X_test, best_k) == y_test).mean()\nmain_bursts, main_blips = np.unique(y_train, return_counts=True)\nmost_common = main_bursts[np.argmax(main_blips)]\nbase_acc = (np.full(len(y_test), most_common) == y_test).mean()\nprint(\"chosen k:\", best_k)\nprint(\"test accuracy:\", round(test_acc, 2))\nprint(\"baseline accuracy:\", round(base_acc, 2))\nprint(\"beats baseline:\", test_acc > base_acc)\nprint(\"meaning: hours and attendance help predict passing\")",
      "tip": "The model is only useful if it beats the simple baseline on rows it did not train on. Report test accuracy once, after validation chose k.",
      "output": "chosen k: 3\ntest accuracy: 1.0\nbaseline accuracy: 0.75\nbeats baseline: True\nmeaning: hours and attendance help predict passing"
    },
    "task": "Set {{v:hours}} = {{fn:np.array}}([{{n:1.0}}, {{n:1.5}}, {{n:2.0}}, {{n:2.5}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}]), {{v:attendance}} = {{fn:np.array}}([{{n:55.0}}, {{n:60.0}}, {{n:90.0}}, {{n:55.0}}, {{n:70.0}}, {{n:65.0}}, {{n:75.0}}, {{n:85.0}}, {{n:95.0}}, {{n:90.0}}]), {{v:passed}} = {{fn:np.array}}([{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}]), {{v:seed}} = {{n:7}}, {{v:train_share}} = {{n:0.6}}, {{v:val_share}} = {{n:0.2}} and {{v:k_values}} = [{{n:1}}, {{n:3}}, {{n:5}}]. Write them to {{s:\"study.csv\"}} with columns {{s:\"hours\"}}, {{s:\"attendance\"}} and {{s:\"passed\"}}, read it with {{fn:pd.read_csv}}, split with {{v:seed}} using the shares, and define {{fn:knn_predict}}. Tune {{v:k}} over {{v:k_values}} on validation, choose the best k, score it once on test, and compare with the most common training label baseline from {{fn:np.unique}}. Print the chosen k, test accuracy, baseline accuracy, whether the model beats the baseline, and {{s:\"meaning: hours and attendance help predict passing\"}}: {{out:chosen k: 3\\ntest accuracy: 1.0\\nbaseline accuracy: 0.5\\nbeats baseline: true\\nmeaning: hours and attendance help predict passing}}.",
    "expected": "chosen k: 3\ntest accuracy: 1.0\nbaseline accuracy: 0.5\nbeats baseline: true\nmeaning: hours and attendance help predict passing",
    "hint": "Set the arrays, seed, shares and k values, write and read study.csv, split the rows, define knn_predict with distances and np.argsort, tune k on validation, compute test and baseline accuracy, then print the five lines.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*np\.array)(?=[\s\S]*\battendance\s*=\s*np\.array)(?=[\s\S]*\bpassed\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bval_share\s*=\s*\d)(?=[\s\S]*\bk_values\s*=\s*\[)(?=[\s\S]*pd\.read_csv\s*\(\s*["']study\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*np\.full\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Read study.csv, split with the seed, define knn_predict, tune k, compare with the np.unique most-common baseline, and print."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: save the model",
    "ref": {
      "title": "project: save and load the model",
      "text": "A nearest-neighbour model is its training rows and its setting k. load, and predict a new row.",
      "code": "model = {\"k\": int(best_k), \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist()}\nwith open(\"study-model.json\", \"w\") as raw_answers:\n    json.dump(model, raw_answers)",
      "line": "A nearest-neighbour model is its training rows and its setting k"
    },
    "lesson": {
      "lead": "Save the fitted project model as a plain dict. A nearest-neighbour model needs its training rows, their labels and the chosen k. Write the dict to a JSON file, load it back, and predict one new learner.",
      "steps": [
        "Fit the study table and choose k on validation.",
        "Save k, the training rows and the training labels in a dict.",
        "Load the dict back and predict a learner with 7.5 hours and 88 attendance."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\nhours = np.array([1.0, 2.0, 2.0, 3.0, 3.0, 4.0, 4.0, 5.0, 5.0, 5.0, 6.0, 2.0, 7.0, 7.0, 8.0, 8.0, 9.0, 9.0, 4.0, 6.0])\nattendance = np.array([55.0, 60.0, 90.0, 55.0, 71.0, 60.0, 80.0, 65.0, 75.0, 95.0, 70.0, 55.0, 80.0, 90.0, 85.0, 95.0, 88.0, 98.0, 55.0, 55.0])\npassed = np.array([0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0])\nwith open(\"study.csv\", \"w\") as main_flares:\n    main_flares.write(\"hours,attendance,passed\\n\")\n    for main_glows, a, main_beams in zip(hours, attendance, passed):\n        main_flares.write(f\"{main_glows},{a},{int(main_beams)}\\n\")\nmain_rays = pd.read_csv(\"study.csv\")\nX = np.column_stack([np.array(main_rays[\"hours\"]), np.array(main_rays[\"attendance\"])])\nmain_tints = np.array(main_rays[\"passed\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(main_rays))\nn_train = int(len(main_rays) * 0.6)\nn_val = int(len(main_rays) * 0.2)\ntrain_idx = order[:n_train]\nval_idx = order[n_train:n_train + n_val]\ntest_idx = order[n_train + n_val:]\nX_train, y_train = X[train_idx], main_tints[train_idx]\nX_val, y_val = X[val_idx], main_tints[val_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    return (votes.mean(axis=1) >= 0.5).astype(int)\nks = [1, 3, 5, 7]\nval_scores = [(knn_predict(X_train, y_train, X_val, k) == y_val).mean() for k in ks]\nbest_k = ks[int(np.argmax(val_scores))]\nmodel = {\"k\": int(best_k), \"features\": [\"hours\", \"attendance\"], \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist()}\nwith open(\"study-model.json\", \"w\") as main_flares:\n    json.dump(model, main_flares)\nwith open(\"study-model.json\") as main_flares:\n    loaded = json.load(main_flares)\nnew_X = np.array([[7.5, 88.0]])\npred = knn_predict(np.array(loaded[\"train_X\"]), np.array(loaded[\"train_y\"]), new_X, loaded[\"k\"])[0]\nprint(\"saved k:\", loaded[\"k\"])\nprint(\"features:\", loaded[\"features\"])\nprint(\"prediction for [7.5, 88]:\", int(pred))\nprint(\"predicts pass:\", bool(pred == 1))",
      "tip": "The saved dict holds the training rows and k, so the loaded model can make the same prediction without training again.",
      "output": "saved k: 3\nfeatures: ['hours', 'attendance']\nprediction for [7.5, 88]: 1\npredicts pass: True"
    },
    "task": "Set {{v:hours}} = {{fn:np.array}}([{{n:1.0}}, {{n:1.5}}, {{n:2.0}}, {{n:2.5}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}]), {{v:attendance}} = {{fn:np.array}}([{{n:55.0}}, {{n:60.0}}, {{n:90.0}}, {{n:55.0}}, {{n:70.0}}, {{n:65.0}}, {{n:75.0}}, {{n:85.0}}, {{n:95.0}}, {{n:90.0}}]), {{v:passed}} = {{fn:np.array}}([{{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}]), {{v:seed}} = {{n:7}}, {{v:train_share}} = {{n:0.6}}, {{v:val_share}} = {{n:0.2}}, {{v:k_values}} = [{{n:1}}, {{n:3}}, {{n:5}}], {{v:new_hours}} = {{n:7.5}}, {{v:new_attendance}} = {{n:88}} and {{v:filename}} = {{s:\"study-model.json\"}}. Write the rows to {{s:\"study.csv\"}} with columns {{s:\"hours\"}}, {{s:\"attendance\"}} and {{s:\"passed\"}}, read it with {{fn:pd.read_csv}}, split with {{v:seed}} and define {{fn:knn_predict}}. Tune {{v:k}} over {{v:k_values}} on validation, then make a model dictionary with the chosen k, feature names {{s:\"hours\"}} and {{s:\"attendance\"}}, training features and training labels. Save it to {{v:filename}} with {{fn:json.dump}}, load it with {{fn:json.load}}, and predict a new learner with {{v:new_hours}} hours and {{v:new_attendance}} attendance. Print the saved k, feature names, prediction and whether the learner is predicted to pass: {{out:saved k: 3\\nfeatures: ['hours', 'attendance']\\nprediction for [7.5, 88]: 1\\npredicts pass: true}}.",
    "expected": "saved k: 3\nfeatures: ['hours', 'attendance']\nprediction for [7.5, 88]: 1\npredicts pass: true",
    "hint": "Set the arrays, seed, shares, k values, new learner and filename, write and read study.csv, split and tune k, save the model dict with json.dump, load it with json.load, predict the new learner with knn_predict and print the four lines.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*np\.array)(?=[\s\S]*\battendance\s*=\s*np\.array)(?=[\s\S]*\bpassed\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bval_share\s*=\s*\d)(?=[\s\S]*\bk_values\s*=\s*\[)(?=[\s\S]*\bnew_hours\s*=\s*\d)(?=[\s\S]*\bnew_attendance\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']study\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Read study.csv, split and tune with the seed, save the dict with json.dump to filename, load it with json.load, predict the new learner and print."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "route table, tuned k",
    "intro": "Write your own route CSV, split it three ways with a seed, tune k and compare the test score with a baseline.",
    "task": "Set {{v:minutes}} = {{fn:np.array}}([{{n:10}}, {{n:15}}, {{n:20}}, {{n:25}}, {{n:30}}, {{n:35}}, {{n:40}}, {{n:45}}, {{n:50}}, {{n:55}}]), {{v:stops}} = {{fn:np.array}}([{{n:2}}, {{n:1}}, {{n:3}}, {{n:2}}, {{n:4}}, {{n:1}}, {{n:3}}, {{n:2}}, {{n:5}}, {{n:1}}]), {{v:on_time}} = {{fn:np.array}}([{{n:1}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:1}}]), {{v:seed}} = {{n:4}}, {{v:train_size}} = {{n:6}}, {{v:val_size}} = {{n:2}}, {{v:test_size}} = {{n:2}} and {{v:k_values}} = [{{n:1}}, {{n:3}}]. Write them to {{s:\"routes.csv\"}} with columns {{s:\"minutes\"}}, {{s:\"stops\"}} and {{s:\"on_time\"}}, read it with {{fn:pd.read_csv}}, and split three ways with {{fn:np.random.default_rng}} using {{v:seed}} and the sizes. Tune {{v:k}} over {{v:k_values}} on validation, build the final training set from train and validation rows together, score test with the chosen k, and compare with the most common-label baseline from the final training labels. Print the chosen k, final training row count, test accuracy, baseline accuracy and whether the model beats the baseline: {{out:chosen k: 1\\nfinal train rows: 8\\ntest accuracy: 0.0\\nbaseline accuracy: 0.0\\nbeats baseline: false}}.",
    "expected": "chosen k: 1\nfinal train rows: 8\ntest accuracy: 0.0\nbaseline accuracy: 0.0\nbeats baseline: false",
    "require": {
      "re": /(?=[\s\S]*\bminutes\s*=\s*np\.array)(?=[\s\S]*\bstops\s*=\s*np\.array)(?=[\s\S]*\bon_time\s*=\s*np\.array)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_size\s*=\s*\d)(?=[\s\S]*\bval_size\s*=\s*\d)(?=[\s\S]*\btest_size\s*=\s*\d)(?=[\s\S]*\bk_values\s*=\s*\[)(?=[\s\S]*(?:to_csv\s*\(\s*["']routes\.csv["']|open\s*\(\s*["']routes\.csv["']))(?=[\s\S]*pd\.read_csv\s*\(\s*["']routes\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*np\.vstack\s*\()(?=[\s\S]*np\.concatenate\s*\()(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write and read routes.csv, split with rng.permutation, score with np.argsort, and print."
    },
    "hint": "Set the arrays, seed, sizes and k values, write and read routes.csv, split with rng.permutation, tune k with distances and np.argsort, combine train and validation with vstack and concatenate, compute test and baseline accuracy, then print the five lines."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: weights and scaling",
    "ref": {
      "title": "more ML recap: learn the numbers",
      "text": "Two features need two weights and one bias. Error is the mean squared miss.",
      "code": "for _ in range(steps):\n    miss = X @ w + b - price\n    w = w - lr * (2 / len(price)) * (X.T @ miss)\n    b = b - lr * 2 * miss.mean()",
      "line": "Two features need two weights and one bias"
    },
    "lesson": {
      "lead": "Recap the learning part. A model with two features has two weights and one bias. Scale the features, then take gradient descent steps with a good learning rate. The error falls.",
      "steps": [
        "Scale both features with their mean and spread.",
        "Start the weights and bias at zero.",
        "Run gradient descent steps and print the final weights, bias and error."
      ],
      "code": "import numpy as np\ndistance = np.array([1000.0, 2000.0, 3000.0, 4000.0])\nrooms = np.array([1.0, 3.0, 2.0, 4.0])\nprice = 0.05 * distance + 5.0 * rooms + 10.0\ndef scale(raw_clues):\n    return (raw_clues - raw_clues.mean()) / raw_clues.std()\nX = np.column_stack([scale(distance), scale(rooms)])\nw = np.zeros(2)\nb = 0.0\nlr = 0.1\nfor _ in range(400):\n    miss = X @ w + b - price\n    w = w - lr * (2 / len(price)) * (X.T @ miss)\n    b = b - lr * 2 * miss.mean()\nprint(\"weights:\", np.round(w, 2))\nprint(\"bias:\", round(b, 2))\nprint(\"error:\", round(((price - (X @ w + b)) ** 2).mean(), 4))",
      "tip": "Scaled features keep both weights on the same scale, and a good learning rate lets gradient descent settle at a small error.",
      "output": "weights: [55.9   5.59]\nbias: 147.5\nerror: 0.0"
    },
    "task": "Use {{v:distance}} = {{fn:np.array}}([{{n:500.0}}, {{n:1000.0}}, {{n:1500.0}}, {{n:2000.0}}]), {{v:rooms}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]) and {{v:price}} = {{n:0.03}} * {{v:distance}} + {{n:4.0}} * {{v:rooms}} + {{n:11.0}}. Scale both features with {{fn:scale}}, start {{v:w}} at zeros and {{v:b}} at zero, and run {{n:300}} gradient descent steps with learning rate {{n:0.1}}. Print the final weights rounded to {{n:2}} places, the bias rounded to {{n:2}} places and the final error rounded to {{n:4}} places. Print exactly: {{out:weights: [10.62 10.62]\\nbias: 58.5\\nerror: 0.0}}.",
    "expected": "weights: [10.62 10.62]\nbias: 58.5\nerror: 0.0",
    "hint": "Scale both features, start w and b at zero, run 300 steps with lr 0.1, and print the weights, bias and error.",
    "require": {
      "re": /(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*X\.T\s*@\s*miss)/,
      "message": "Scale with .std() and update with X.T @ miss."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: scores and saved models",
    "ref": {
      "title": "more ML recap: score and save",
      "text": "Count right and wrong to get accuracy. Count true positives, false positives and false negatives to get precision and recall.",
      "code": "tp = int(((actual == 1) & (pred == 1)).sum())\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)",
      "line": "Count right and wrong to get accuracy"
    },
    "lesson": {
      "lead": "Recap the scoring and saving part. Count right and wrong, then compute precision and recall from true positives, false positives and false negatives. Save a model dict, load it back and predict a price.",
      "steps": [
        "Count tp, fp, fn and tn from actual and predicted labels.",
        "Print right count, precision and recall.",
        "Save weights and bias in a dict, load the dict and predict."
      ],
      "code": "import json\nimport numpy as np\nactual = np.array([1, 0, 1, 1, 0, 1])\npred = np.array([1, 0, 1, 0, 0, 1])\ntp = int(((actual == 1) & (pred == 1)).sum())\nfp = int(((actual == 0) & (pred == 1)).sum())\nfn = int(((actual == 1) & (pred == 0)).sum())\ntn = int(((actual == 0) & (pred == 0)).sum())\nprint(\"right:\", tp + tn, \"of\", len(actual))\nprint(\"precision:\", round(tp / (tp + fp), 2))\nprint(\"recall:\", round(tp / (tp + fn), 2))\nmodel = {\"weights\": [10.5, -2.0], \"bias\": 19.3}\nwith open(\"recap-model.json\", \"w\") as raw_factors:\n    json.dump(model, raw_factors)\nwith open(\"recap-model.json\") as raw_factors:\n    loaded = json.load(raw_factors)\nX_new = np.array([[3.0, 3.0]])\npred_price = float((X_new @ np.array(loaded[\"weights\"]) + loaded[\"bias\"])[0])\nprint(\"loaded prediction:\", round(pred_price, 1))",
      "tip": "Accuracy counts all right answers. Precision checks yes calls, and recall checks real yes rows. Saving the dict keeps the model after the program ends.",
      "output": "right: 5 of 6\nprecision: 1.0\nrecall: 0.75\nloaded prediction: 44.8"
    },
    "task": "Use {{v:actual}} = {{fn:np.array}}([{{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:0}}]) and {{v:pred}} = {{fn:np.array}}([{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}]). Count true positives, false positives, false negatives and true negatives, then print how many of the six rows are right, precision and recall rounded to {{n:2}} places. Make a model dictionary with {{s:\"weights\"}} [{{n:7.0}}, {{n:-1.0}}] and {{s:\"bias\"}} {{n:3.0}}, save it to {{s:\"recap-new.json\"}} with {{fn:json.dump}}, load it with {{fn:json.load}}, predict {{v:X_new}} = {{fn:np.array}}([[{{n:2.0}}, {{n:4.0}}]]) with {{v:X_new}} @ {{v:weights}} + {{v:bias}}, and print the loaded prediction rounded to {{n:1}} place. Print exactly: {{out:right: 4 of 6\\nprecision: 0.67\\nrecall: 0.67\\nloaded prediction: 13.0}}.",
    "expected": "right: 4 of 6\nprecision: 0.67\nrecall: 0.67\nloaded prediction: 13.0",
    "hint": "Count the four outcomes, compute precision and recall, save and load the model, and print the four lines.",
    "require": {
      "re": /json\.load\s*\(/,
      "message": "Load the saved model with json.load() and compute the score from counts."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "what comes next: unit 18",
    "ref": {
      "title": "what unit 18 adds",
      "text": "Unit 18 is a projects unit. You bring the pieces together and build a full model from raw rows to a saved report.",
      "code": "print(\"next: unit 18 is a projects unit, where you build a full model from raw rows to a saved report\")",
      "line": "Unit 18 is a projects unit"
    },
    "lesson": {
      "lead": "You now have the whole small-model toolkit: two features, weights, learning rate, scaling, validation, k neighbours, confusion matrices, precision, recall and saving. Unit 18 is a projects unit.",
      "steps": [
        "Recap: choose features and split the rows.",
        "Fit, tune on validation and report on test.",
        "Next: unit 18 is a projects unit."
      ],
      "code": "import numpy as np\nprice = np.array([21.0, 32.0, 43.0])\nprint(\"two-feature model ready:\", price.shape[0], \"rows\")\nprint(\"next: unit 18 is a projects unit, where you build a full model from raw rows to a saved report\")",
      "tip": "Unit 18 is a projects unit. You will build complete small projects from raw rows to a saved report.",
      "output": "two-feature model ready: 3 rows\nnext: unit 18 is a projects unit, where you build a full model from raw rows to a saved report"
    },
    "expected": "",
    "hint": "For example, print what you would most like a model to guess, such as the price of a flat or the weather.",
    "require": {
      "re": /print\s*\(\s*["'][^"']+["']\s*\)|print\s*\(\s*f?["'][^"']+["']/,
      "message": "Use print() to show your sentence.",
    },
    "task": "Print one short sentence about your favourite thing a model can predict, using {{fn:print}}. Any sensible sentence is accepted.",
    "open": true
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "pocket model check-in",
    "task": "Set {{v:size}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}]), {{v:age}} = {{fn:np.array}}([{{n:5}}, {{n:10}}, {{n:15}}]), {{v:price}} = {{fn:np.array}}([{{n:20}}, {{n:35}}, {{n:50}}]), {{v:weights}} = {{fn:np.array}}([{{n:6.0}}, {{n:2.0}}]), {{v:bias}} = {{n:1.0}}, {{v:train_x}} = {{fn:np.array}}([{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}]), {{v:train_y}} = {{fn:np.array}}([{{s:\"ash\"}}, {{s:\"ash\"}}, {{s:\"elm\"}}, {{s:\"elm\"}}, {{s:\"elm\"}}]), {{v:x_new}} = {{n:2.5}}, {{v:tp}} = {{n:8}}, {{v:fp}} = {{n:2}}, {{v:fn}} = {{n:3}}, {{v:filename}} = {{s:\"pocket-model.json\"}} and {{v:new_row}} = [{{n:4.0}}, {{n:12.0}}]. Stack size and age into {{v:X}}, predict with {{v:X}} @ {{v:weights}} + {{v:bias}} and print the mean squared error rounded to {{n:2}} places. Scale age with its mean and standard deviation and print the scaled mean and spread rounded to {{n:2}} places. Sort distances from {{v:x_new}} to {{v:train_x}} with {{fn:np.argsort}}, let the three closest labels vote with {{fn:np.unique}} and print the prediction. Print precision and recall rounded to {{n:2}} places. Save a dict with {{s:\"weights\"}} and {{s:\"bias\"}} to {{v:filename}} with {{fn:json.dump}}, load it with {{fn:json.load}}, predict {{v:X_new}} = {{fn:np.array}} from {{v:new_row}} using {{v:X_new}} @ {{v:weights}} + {{v:bias}}, print the saved weights, the prediction as a list, and {{s:\"unit 17 complete\"}}: {{out:mse: 4.67\\nscaled age mean: 0.0\\nscaled age spread: 1.0\\nprediction: ash\\nprecision: 0.8\\nrecall: 0.73\\nsaved weights: [6.0, 2.0]\\nnew prediction: [49.0]\\nunit 17 complete}}.",
    "expected": "mse: 4.67\nscaled age mean: 0.0\nscaled age spread: 1.0\nprediction: ash\nprecision: 0.8\nrecall: 0.73\nsaved weights: [6.0, 2.0]\nnew prediction: [49.0]\nunit 17 complete",
    "require": {
      "re": /(?=[\s\S]*\bsize\s*=\s*np\.array)(?=[\s\S]*\bage\s*=\s*np\.array)(?=[\s\S]*\bprice\s*=\s*np\.array)(?=[\s\S]*\bweights\s*=\s*np\.array)(?=[\s\S]*\bbias\s*=\s*\d)(?=[\s\S]*\btrain_x\s*=\s*np\.array)(?=[\s\S]*\btrain_y\s*=\s*np\.array)(?=[\s\S]*\bx_new\s*=\s*\d)(?=[\s\S]*\btp\s*=\s*\d)(?=[\s\S]*\bfp\s*=\s*\d)(?=[\s\S]*\bfn\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*\bnew_row\s*=\s*\[)(?=[\s\S]*np\.column_stack\s*\()(?=[\s\S]*@\s*weights\s*\+\s*bias)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*np\.argsort\s*\()(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*argmax\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use @ for predictions, np.argsort() for neighbours and json.dump() with json.load() for the saved model, and print."
    },
    "intro": "One pocket project: pick your own numbers for predictions, scaling, kNN voting, precision, recall and a saved model.",
    "hint": "Set all inputs, stack X and print the mean squared error, scale age and print its mean and spread, vote over the three closest rows with np.argsort and np.unique, print precision and recall, save and load the model dict with json, predict X_new with @, then print weights, prediction and the final line."
  }
];
