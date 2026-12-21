export const IMAGES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "picture as numbers",
    "ref": {
      "title": "image table",
      "text": "An image is a table of numbers. Each number is a pixel value from 0 to 255.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "An image is a table of numbers"
    },
    "lesson": {
      "lead": "An image is a table of numbers. Each number is a pixel value from 0 to 255. A 5 by 5 grey picture has 25 numbers.",
      "steps": [
        "Build a 5 by 5 grey picture as a NumPy array.",
        "Print its shape, smallest value and largest value.",
        "Draw it with imshow, save it to memory and close the figure."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nprint(\"shape:\", pic.shape)\nprint(\"min:\", int(pic.min()), \"max:\", int(pic.max()))\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"A 5 by 5 grey picture\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The picture has 5 rows and 5 columns. 0 is black, 255 is white, and the middle values are grey.",
      "output": "shape: (5, 5)\nmin: 0 max: 240\nsaved: True"
    },
    "task": "Use the same {{n:5}} by {{n:5}} {{v:pic}} array. Print its shape, min, max and size, draw it in grey with {{fn:imshow}}, and print the saved flag from the {{fn:savefig}} helper.\nShow the output:\n{{out:shape: (5, 5)\\nmin: 0 max: 240\\nvalues: 25\\nsaved: true}}",
    "expected": "shape: (5, 5)\nmin: 0 max: 240\nvalues: 25\nsaved: true",
    "hint": "Draw the picture with ax.imshow(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bpic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "one number per pixel",
    "ref": {
      "title": "grey pixels",
      "text": "In a grey image there is one number per pixel. The middle row shows how the values change along a line.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "In a grey image there is one number per pixel"
    },
    "lesson": {
      "lead": "In a grey image there is one number per pixel. The middle row shows how the values change along a line. Print the row as a list.",
      "steps": [
        "Use the same 5 by 5 grey picture.",
        "Print the middle row of pixel values and the corner value.",
        "Draw the picture with a colour bar, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nprint(\"middle row:\", pic[2].astype(int).tolist())\nprint(\"corner:\", int(pic[0, 0]))\nfig, ax = plt.subplots(figsize=(4, 4))\nim = ax.imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\nfig.colorbar(im, ax=ax)\nax.set_title(\"One number per pixel\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The middle row is [0, 160, 240, 160, 0]. The bright center is 240; the black edge is 0.",
      "output": "middle row: [0, 160, 240, 160, 0]\ncorner: 0\nsaved: True"
    },
    "task": "Use the same {{v:pic}} array. Print the middle row and the top-left corner pixel, draw it in grey with a colour bar, and print the saved flag from {{fn:savefig}}.\nShow the output:\n{{out:middle row: [0, 160, 240, 160, 0]\\ncorner: 0\\nsaved: true}}",
    "expected": "middle row: [0, 160, 240, 160, 0]\ncorner: 0\nsaved: true",
    "hint": "Add a colour bar with fig.colorbar(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bpic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "three colour layers",
    "ref": {
      "title": "colour layers",
      "text": "A colour image has three layers: crimson, green and indigo. Each layer is a grid of numbers.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A colour image has three layers: crimson, green and indigo"
    },
    "lesson": {
      "lead": "A colour image has three layers: crimson, green and indigo. Each layer is a grid of numbers. Stack the layers and the shape ends in 3.",
      "steps": [
        "Build a 5 by 5 colour image as a NumPy array with three layers.",
        "Print the shape and the mean of each layer.",
        "Draw the three layers side by side, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\nprint(\"shape:\", rgb.shape)\nprint(\"layer means:\", round(float(rgb[..., 0].mean()), 1), round(float(rgb[..., 1].mean()), 1), round(float(rgb[..., 2].mean()), 1))\nfig, axes = plt.subplots(1, 3, figsize=(8, 3))\nfor ax, layer, pixel in zip(axes, [rgb[..., 0], rgb[..., 1], rgb[..., 2]], [\"Crimson\", \"Green\", \"Indigo\"]):\n    ax.imshow(layer, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(pixel)\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shape is (5, 5, 3). rgb[..., 0] is the crimson layer, rgb[..., 1] is green and rgb[..., 2] is indigo.",
      "output": "shape: (5, 5, 3)\nlayer means: 84.0 66.4 29.4\nsaved: True"
    },
    "task": "Build {{v:rgb}} as a {{n:5}} by {{n:5}} colour array with three channels. Fill the centre {{n:3}} by {{n:3}} block with {{n:255}}, {{n:180}} and {{n:60}}, then set the centre pixel to {{n:60}}, {{n:220}} and {{n:255}}. Print the shape and all three layer means, show the layers in {{n:1}} by {{n:3}} panels, and print the saved flag.\nShow the output:\n{{out:shape: (5, 5, 3)\\nlayer means: 84.0 66.4 29.4\\nsaved: true}}",
    "expected": "shape: (5, 5, 3)\nlayer means: 84.0 66.4 29.4\nsaved: true",
    "hint": "Take each colour layer with rgb[..., 0], rgb[..., 1] and rgb[..., 2]. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "scarlet, green, teal order",
    "ref": {
      "title": "RGB order",
      "text": "Colour channels have a fixed order: scarlet first, green second, teal third. A scarlet pixel is [255, 0, 0].",
      "code": "small = np.array([[[255, 0, 0], [0, 255, 0]], [[0, 0, 255], [255, 255, 0]]], dtype=np.uint8)\nprint(\"shape:\", small.shape)\nprint(\"top left:\", small[0, 0].tolist())",
      "line": "Colour channels have a fixed order: scarlet first, green second, teal third"
    },
    "lesson": {
      "lead": "Colour channels have a fixed order: scarlet first, green second, teal third. A scarlet pixel is [255, 0, 0]. A teal pixel is [0, 0, 255]. Check the order with pure colours.",
      "steps": [
        "Build a 2 by 2 colour image with scarlet, green, teal and yellow pixels.",
        "Print each pixel list and check the teal pixel.",
        "Draw the image, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nsmall = np.array([[[255, 0, 0], [0, 255, 0]], [[0, 0, 255], [255, 255, 0]]], dtype=np.uint8)\nprint(\"shape:\", small.shape)\nprint(\"top left:\", small[0, 0].tolist())\nprint(\"bottom left:\", small[1, 0].tolist())\nprint(\"teal last:\", small[1, 0].tolist() == [0, 0, 255])\nfig, ax = plt.subplots(figsize=(3, 3))\nax.imshow(small)\nax.set_title(\"Scarlet, green, teal, yellow\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The bottom-left pixel is [0, 0, 255], so teal is the third number. The order is scarlet, green, teal.",
      "output": "shape: (2, 2, 3)\ntop left: [255, 0, 0]\nbottom left: [0, 0, 255]\nteal last: True\nsaved: True"
    },
    "task": "Build {{v:small}} as a {{n:2}} by {{n:2}} colour array with scarlet and green on the top row and teal and yellow on the bottom row, using {{v:np.uint8}}. Print its shape, the top-left and bottom-left pixels, and whether the bottom-left pixel is pure teal. Draw it, save it and print the saved flag.\nShow the output:\n{{out:shape: (2, 2, 3)\\ntop left: [255, 0, 0]\\nbottom left: [0, 0, 255]\\nteal last: true\\nsaved: true}}",
    "expected": "shape: (2, 2, 3)\ntop left: [255, 0, 0]\nbottom left: [0, 0, 255]\nteal last: true\nsaved: true",
    "hint": "Build the image with dtype=np.uint8. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bsmall\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (small), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "draw a small image",
    "ref": {
      "title": "draw with imshow",
      "text": "To see a NumPy picture, draw it with matplotlib. Use imshow, a fixed figure size, a title and no axis.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "To see a NumPy picture, draw it with matplotlib"
    },
    "lesson": {
      "lead": "To see a NumPy picture, draw it with matplotlib. Use imshow, a fixed figure size, a title and no axis. Save it to memory, close it and print the shape and mean.",
      "steps": [
        "Build the hand-made 5 by 5 grey picture.",
        "Draw it with imshow and a fixed figure size of 4 by 4.",
        "Print its shape and mean, save it to memory and close it."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nprint(\"shape:\", pic.shape)\nprint(\"mean:\", round(float(pic.mean()), 1))\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"Hand-made picture\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The mean is 48.0. The figure size is fixed, so the saved image has the same layout on every run.",
      "output": "shape: (5, 5)\nmean: 48.0\nsaved: True"
    },
    "task": "Draw your own small grey picture as a NumPy array. Show it with {{fn:imshow}}, save it with the {{fn:savefig}} helper, and print the shape, the mean and a short line about the picture.",
    "expected": "",
    "hint": "Choose any small grid of grey numbers, display it with imshow, save it and print what it shows.",
    "require": {
      "re": /(?=[\s\S]*\bnp\.array\s*\()(?=[\s\S]*\.shape\b)(?=[\s\S]*\.mean\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a NumPy picture with np.array, print its shape and mean, draw it with imshow, save it with savefig and print a short line."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "draw grey image",
    "intro": "Build your own grey grid, print its shape and stats, draw it and save it. Pick your own pixels.",
    "task": "Pick your own small grid of grey pixel values between {{n:0}} and {{n:255}} with {{fn:np.array}} (for example a {{n:4}} by {{n:4}} grid). Print its shape, min, max and mean rounded to one place, draw it in grey with {{fn:imshow}}, save it to memory with a savefig helper, close the figure, and print a saved flag and a closing line that says you built a picture from a grid of numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.array\s*\()(?=[\s\S]*\.shape\b)(?=[\s\S]*\.min\s*\()(?=[\s\S]*\.max\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a grey grid with np.array, print shape, min, max and mean, draw it with imshow, save it with savefig and print a closing line."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "shape height width",
    "ref": {
      "title": "height and width",
      "text": "A grey image has shape (height, width). The first number is the number of rows.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "A grey image has shape (height, width)"
    },
    "lesson": {
      "lead": "A grey image has shape (height, width). The first number is the number of rows. The second is the number of columns. Mixing them up turns a tall picture into a wide one.",
      "steps": [
        "Use a 4 by 5 hand-made grey picture.",
        "Print the shape, height and width.",
        "Print the shape after a transpose to show the common mistake, draw the picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nprint(\"shape:\", shape_pic.shape)\nheight, width = shape_pic.shape\nprint(\"height:\", height, \"width:\", width)\nprint(\"mixed up shape:\", shape_pic.T.shape)\nfig, ax = plt.subplots(figsize=(5, 4))\nax.imshow(shape_pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"Height 4, width 5\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shape is (4, 5). Height is 4 and width is 5. A transpose gives (5, 4), which is the wrong way round.",
      "output": "shape: (4, 5)\nheight: 4 width: 5\nmixed up shape: (5, 4)\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Print its shape, height, width and transposed shape using {{fn:shape_pic.T}}, draw it in grey, and print the saved flag.\nShow the output:\n{{out:shape: (4, 5)\\nheight: 4 width: 5\\nmixed up shape: (5, 4)\\nsaved: true}}",
    "expected": "shape: (4, 5)\nheight: 4 width: 5\nmixed up shape: (5, 4)\nsaved: true",
    "hint": "Mix up the shape with transpose or .T. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "shape with channels",
    "ref": {
      "title": "shape with channels",
      "text": "A colour image has shape (height, width, channels). The last number is 3 for rust, green and cobalt.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A colour image has shape (height, width, channels)"
    },
    "lesson": {
      "lead": "A colour image has shape (height, width, channels). The last number is 3 for rust, green and cobalt. Print all three parts so the order is clear.",
      "steps": [
        "Build the 5 by 5 colour image.",
        "Print the full shape and the height, width and channels one by one.",
        "Draw the colour image, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\nprint(\"shape:\", rgb.shape)\nprint(\"height:\", rgb.shape[0], \"width:\", rgb.shape[1], \"channels:\", rgb.shape[2])\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(rgb)\nax.set_title(\"5 by 5 colour\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shape is (5, 5, 3): height 5, width 5 and 3 colour channels. A grey image would stop at two numbers.",
      "output": "shape: (5, 5, 3)\nheight: 5 width: 5 channels: 3\nsaved: True"
    },
    "task": "Use the same {{v:rgb}} array. Print its shape and its height, width and channel count, draw it with {{fn:imshow}}, and print the saved flag.\nShow the output:\n{{out:shape: (5, 5, 3)\\nheight: 5 width: 5 channels: 3\\nsaved: true}}",
    "expected": "shape: (5, 5, 3)\nheight: 5 width: 5 channels: 3\nsaved: true",
    "hint": "Read the channel count from rgb.shape[2]. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "brightness as a mean",
    "ref": {
      "title": "brightness",
      "text": "Brightness can be one number: the mean of all pixels. Scaling the whole picture by one number scales its brightness.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "Brightness can be one number: the mean of all pixels"
    },
    "lesson": {
      "lead": "Brightness can be one number: the mean of all pixels. Scaling the whole picture by one number scales its brightness. A factor of 0.5 makes the mean half as large.",
      "steps": [
        "Use the 5 by 5 grey picture and print its mean.",
        "Scale every pixel by 0.5 and print the new mean.",
        "Draw the original and scaled picture side by side with the same range, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nscaled = pic * 0.5\nprint(\"mean:\", round(float(pic.mean()), 1))\nprint(\"scaled mean:\", round(float(scaled.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\nfor ax, image, title in zip(axes, [pic, scaled], [\"Original\", \"Scaled by 0.5\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The mean goes from 48.0 to 24.0. The same vmin and vmax on both panels show that the scaled picture is darker.",
      "output": "mean: 48.0\nscaled mean: 24.0\nsaved: True"
    },
    "task": "Use the same {{v:pic}} array. Make {{v:scaled}} by multiplying {{v:pic}} by {{n:0.5}}. Print both means, draw the two pictures side by side in grey, and print the saved flag.\nShow the output:\n{{out:mean: 48.0\\nscaled mean: 24.0\\nsaved: true}}",
    "expected": "mean: 48.0\nscaled mean: 24.0\nsaved: true",
    "hint": "Scale by multiplying pic by 0.5. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bpic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "flip one axis",
    "ref": {
      "title": "flip an axis",
      "text": "flip reverses an axis. axis=0 flips top to bottom.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "Flip reverses an axis"
    },
    "lesson": {
      "lead": "np.flip reverses an axis. axis=0 flips top to bottom. axis=1 flips left to right. On a picture that is not symmetric, the two flips give different images.",
      "steps": [
        "Use a 4 by 5 picture that is not symmetric.",
        "Flip it along axis 0 and along axis 1.",
        "Print the two top-left pixels and whether the flips match, draw all three, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nflip_rows = np.flip(shape_pic, axis=0)\nflip_cols = np.flip(shape_pic, axis=1)\nprint(\"row flip top-left:\", int(flip_rows[0, 0]))\nprint(\"col flip top-left:\", int(flip_cols[0, 0]))\nprint(\"same:\", np.array_equal(flip_rows, flip_cols))\nfig, axes = plt.subplots(1, 3, figsize=(9, 3))\nfor ax, image, title in zip(axes, [shape_pic, flip_rows, flip_cols], [\"Original\", \"Flip axis 0\", \"Flip axis 1\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "axis=0 turns the picture upside down. axis=1 turns it left to right. The two flips are not the same.",
      "output": "row flip top-left: 0\ncol flip top-left: 50\nsame: False\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Flip it along rows with {{fn:np.flip}} on axis {{n:0}} and along columns on axis {{n:1}}. Print the two top-left pixels and whether the two flipped pictures are equal, draw all three panels, and print the saved flag.\nShow the output:\n{{out:row flip top-left: 0\\ncol flip top-left: 50\\nsame: false\\nsaved: true}}",
    "expected": "row flip top-left: 0\ncol flip top-left: 50\nsame: false\nsaved: true",
    "hint": "Flip with np.flip() along axis 0 and axis 1. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "crop by slicing",
    "ref": {
      "title": "crop",
      "text": "Cropping keeps a smaller rectangle. Slice the rows first and the columns second: pic[start_row:end_row, start_col:end_col].",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "Cropping keeps a smaller rectangle"
    },
    "lesson": {
      "lead": "Cropping keeps a smaller rectangle. Slice the rows first and the columns second: pic[start_row:end_row, start_col:end_col]. The end index is not included.",
      "steps": [
        "Use the 4 by 5 picture.",
        "Crop rows 1 and 2 and columns 1, 2 and 3 with a slice.",
        "Print the old and new shape and the new mean, draw both, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\ncrop = shape_pic[1:3, 1:4]\nprint(\"old shape:\", shape_pic.shape, \"crop shape:\", crop.shape)\nprint(\"crop mean:\", round(float(crop.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(shape_pic, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Original 4 by 5\")\naxes[1].imshow(crop, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Crop 2 by 3\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "Rows 1 and 2 and columns 1, 2 and 3 give a 2 by 3 crop. The crop mean is about 143.3, much brighter than the full picture.",
      "output": "old shape: (4, 5) crop shape: (2, 3)\ncrop mean: 143.3\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Set {{v:crop}} to {{v:shape_pic}}[{{n:1}}:{{n:3}}, {{n:1}}:{{n:4}}]. Print the old shape, crop shape and crop mean, draw both pictures, and print the saved flag.\nShow the output:\n{{out:old shape: (4, 5) crop shape: (2, 3)\\ncrop mean: 143.3\\nsaved: true}}",
    "expected": "old shape: (4, 5) crop shape: (2, 3)\ncrop mean: 143.3\nsaved: true",
    "hint": "Crop with shape_pic[1:3, 1:4]. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "flip and crop",
    "intro": "Flip and crop your own small picture. Pick your own pixel grid.",
    "task": "Pick your own small 2D array {{v:shape_pic}} with {{fn:np.array}} of at least {{n:3}} rows and {{n:4}} columns. Flip both axes with {{fn:np.flip}}, then set {{v:crop}} to rows {{n:1}}:{{n:3}} and columns {{n:1}}:{{n:4}}. Print the original, flipped and crop shapes and the original and crop means rounded to one place, draw all three panels, save to memory with your savefig helper, and print the saved flag and a closing line about your flip and crop.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.flip\s*\()(?=[\s\S]*\[\s*1\s*:\s*3\s*,\s*1\s*:\s*4\s*\])(?=[\s\S]*\.shape\b)(?=[\s\S]*\.mean\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Pick shape_pic with np.array, flip with np.flip, take crop [1:3, 1:4], print shapes and means, draw three panels, save and print your closing line."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "grey from colour",
    "ref": {
      "title": "grey copy",
      "text": "A grey copy keeps one number per pixel. 114.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A grey copy keeps one number per pixel"
    },
    "lesson": {
      "lead": "A grey copy keeps one number per pixel. Use the standard weights claret 0.299, green 0.587 and navy 0.114. Multiply each layer by its weight and add the three results in one line.",
      "steps": [
        "Build the 5 by 5 colour image.",
        "Make the grey copy with the standard weights in one array line.",
        "Print the shapes and grey means, draw the colour and grey side by side, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\nprint(\"colour shape:\", rgb.shape, \"grey shape:\", grey.shape)\nprint(\"grey mean:\", round(float(grey.mean()), 1))\nprint(\"center grey:\", round(float(grey[2, 2]), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(rgb)\naxes[0].set_title(\"Colour\")\naxes[1].imshow(grey, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Grey copy\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The colour shape is (5, 5, 3) and the grey shape is (5, 5). The grey mean is about 67.4; green has the largest weight.",
      "output": "colour shape: (5, 5, 3) grey shape: (5, 5)\ngrey mean: 67.4\ncenter grey: 176.1\nsaved: True"
    },
    "task": "Build the same {{v:rgb}} colour array. Make {{v:grey}} with the standard weights {{n:0.299}}, {{n:0.587}} and {{n:0.114}}. Print both shapes, the grey mean and the centre grey value, draw both pictures, and print the saved flag.\nShow the output:\n{{out:colour shape: (5, 5, 3) grey shape: (5, 5)\\ngrey mean: 67.4\\ncenter grey: 176.1\\nsaved: true}}",
    "expected": "colour shape: (5, 5, 3) grey shape: (5, 5)\ngrey mean: 67.4\ncenter grey: 176.1\nsaved: true",
    "hint": "Use the standard grey weights 0.299, 0.587 and 0.114. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "blur by hand",
    "ref": {
      "title": "blur by hand",
      "text": "A blur replaces a pixel with the average of its neighbours. Work on the 5 by 5 number grid by hand first.",
      "code": "grey5 = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 70, 80, 90, 100],",
      "line": "A blur replaces a pixel with the average of its neighbours"
    },
    "lesson": {
      "lead": "A blur replaces a pixel with the average of its neighbours. Work on the 5 by 5 number grid by hand first. For the center pixel, take the 3 by 3 block around it, add the nine numbers and divide by nine.",
      "steps": [
        "Build the 5 by 5 number grid.",
        "Take the 3 by 3 block around the center pixel.",
        "Print the center value, the block sum and the block mean, draw the grid with a colour bar, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\ngrey5 = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 70, 80, 90, 100],\n    [110, 120, 130, 140, 150],\n    [160, 170, 180, 190, 200],\n    [210, 220, 230, 240, 250],\n], dtype=float)\nblock = grey5[1:4, 1:4]\nprint(\"center:\", int(grey5[2, 2]))\nprint(\"block sum:\", int(block.sum()))\nprint(\"block mean:\", round(float(block.mean()), 2))\nfig, ax = plt.subplots(figsize=(4, 4))\nim = ax.imshow(grey5, cmap=\"gray\", vmin=0, vmax=255)\nfig.colorbar(im, ax=ax)\nax.set_title(\"5 by 5 number grid\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The block sums to 1170. Dividing by 9 gives 130.0, the same as the center pixel. This smooth ramp does not change under the blur.",
      "output": "center: 130\nblock sum: 1170\nblock mean: 130.0\nsaved: True"
    },
    "task": "Use {{v:grey5}}. Take the centre block {{v:block}} equal to {{v:grey5}}[{{n:1}}:{{n:4}}, {{n:1}}:{{n:4}}]. Print the centre value, the block sum and the block mean, draw {{v:grey5}}, and print the saved flag.\nShow the output:\n{{out:center: 130\\nblock sum: 1170\\nblock mean: 130.0\\nsaved: true}}",
    "expected": "center: 130\nblock sum: 1170\nblock mean: 130.0\nsaved: true",
    "hint": "Take the centre block with grey5[1:4, 1:4]. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bgrey5\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (grey5), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "blur with arrays",
    "ref": {
      "title": "array blur",
      "text": "To blur every pixel, add the nine shifted copies of the padded array and divide by nine. Use edge padding so the border pixels have neighbours.",
      "code": "grey5 = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 70, 80, 90, 100],",
      "line": "To blur every pixel, add the nine shifted copies of the padded array and divide by nine"
    },
    "lesson": {
      "lead": "To blur every pixel, add the nine shifted copies of the padded array and divide by nine. Use edge padding so the border pixels have neighbours. The result keeps the same shape.",
      "steps": [
        "Pad the 5 by 5 number grid by one pixel on every side with edge values.",
        "Add the nine shifted 3 by 3 windows and divide by 9.",
        "Print the new center and shape, draw the grid and blurred grid, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\ngrey5 = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 70, 80, 90, 100],\n    [110, 120, 130, 140, 150],\n    [160, 170, 180, 190, 200],\n    [210, 220, 230, 240, 250],\n], dtype=float)\ngrey = grey5\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nprint(\"shape:\", blur.shape, \"center:\", round(float(blur[2, 2]), 2))\nprint(\"min:\", round(float(blur.min()), 1), \"max:\", round(float(blur.max()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(grey5, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Original\")\naxes[1].imshow(blur, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Blurred\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The center stays at 130.0, matching the hand sum. The blur keeps shape (5, 5) and smooths the sharp steps.",
      "output": "shape: (5, 5) center: 130.0\nmin: 30.0 max: 230.0\nsaved: True"
    },
    "task": "Use {{v:grey5}}. Pad it by {{n:1}} with {{fn:np.pad}} in edge mode, add the nine shifted windows and divide by {{n:9}} to make {{v:blur}}. Print the shape, centre, min and max, draw the original and blur, and print the saved flag.\nShow the output:\n{{out:shape: (5, 5) center: 130.0\\nmin: 30.0 max: 230.0\\nsaved: true}}",
    "expected": "shape: (5, 5) center: 130.0\nmin: 30.0 max: 230.0\nsaved: true",
    "hint": "Pad the grid with np.pad() before adding the nine windows. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bgrey5\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (grey5), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "edges by difference",
    "ref": {
      "title": "edge map",
      "text": "An edge is a place where the number changes fast. Subtract each pixel from the one beside it and take the absolute value.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "An edge is a place where the number changes fast"
    },
    "lesson": {
      "lead": "An edge is a place where the number changes fast. Subtract each pixel from the one beside it and take the absolute value. The result is an edge map with one fewer column.",
      "steps": [
        "Use the 4 by 5 hand-made picture.",
        "Subtract each pixel from the one on its right and take the absolute value.",
        "Print the edge shape, mean and max, draw the picture and edge map side by side, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nedge = np.abs(shape_pic[:, 1:] - shape_pic[:, :-1])\nprint(\"edge shape:\", edge.shape)\nprint(\"edge mean:\", round(float(edge.mean()), 1), \"max:\", int(edge.max()))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(shape_pic, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Picture\")\naxes[1].imshow(edge, cmap=\"gray\", vmin=0, vmax=float(edge.max()))\naxes[1].set_title(\"Edge map\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The picture has 5 columns and the edge map has 4, because each difference uses two side-by-side pixels. Bright cells mark sharp changes.",
      "output": "edge shape: (4, 4)\nedge mean: 30.0 max: 150\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Subtract each column from the next and take the absolute value with {{fn:np.abs}} to make {{v:edge}}. Print the edge shape, mean and max, draw both pictures, and print the saved flag.\nShow the output:\n{{out:edge shape: (4, 4)\\nedge mean: 30.0 max: 150\\nsaved: true}}",
    "expected": "edge shape: (4, 4)\nedge mean: 30.0 max: 150\nsaved: true",
    "hint": "Take the absolute difference with np.abs(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "threshold edge map",
    "ref": {
      "title": "threshold",
      "text": "A threshold turns an edge map into black and white. Pick one number: cells above it become white, the rest black.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "A threshold turns an edge map into black and white"
    },
    "lesson": {
      "lead": "A threshold turns an edge map into black and white. Pick one number: cells above it become white, the rest black. A low number shows more edges; a high number shows fewer.",
      "steps": [
        "Build the edge map from the 4 by 5 picture.",
        "Try thresholds 20, 60 and 120 and count the white pixels for each.",
        "Apply a threshold of 60, print the table and counts, draw the edge map and black-white map, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nedge = np.abs(shape_pic[:, 1:] - shape_pic[:, :-1])\nthresholds = np.array([20, 60, 120])\ncounts = [int((edge > speck).sum()) for speck in thresholds]\ntable = pd.DataFrame({\"threshold\": thresholds, \"white pixels\": counts})\nprint(table.to_string(index=False))\nthreshold = 60\nbw = (edge > threshold) * 255.0\nprint(\"threshold:\", threshold, \"on:\", int((edge > threshold).sum()), \"off:\", int((edge <= threshold).sum()))\nprint(\"bw mean:\", round(float(bw.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(edge, cmap=\"gray\", vmin=0, vmax=float(edge.max()))\naxes[0].set_title(\"Edge map\")\naxes[1].imshow(bw, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Threshold 60\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The threshold is the one number that decides how much shows. At 60 only the strong changes stay white; weaker changes turn black.",
      "output": " threshold  white pixels\n        20             5\n        60             3\n       120             1\nthreshold: 60 on: 3 off: 13\nbw mean: 47.8\nsaved: True"
    },
    "task": "Use {{v:shape_pic}} and its horizontal {{v:edge}} map. Count edges above {{n:20}}, {{n:60}} and {{n:120}} in a {{fn:pd.DataFrame}}. Print the table, then apply threshold {{n:60}} and print the on and off counts and the black-and-white mean. Draw both maps and print the saved flag.\nShow the output:\n{{out:threshold white pixels\\n20 5\\n60 3\\n120 1\\nthreshold: 60 on: 3 off: 13\\nbw mean: 47.8\\nsaved: true}}",
    "expected": "threshold white pixels\n20 5\n60 3\n120 1\nthreshold: 60 on: 3 off: 13\nbw mean: 47.8\nsaved: true",
    "hint": "Build the threshold table and make the threshold-60 map with edge > 60. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "grey, blur, edge",
    "intro": "Turn your own colour picture into grey, blur and edge maps. Pick your own pixels.",
    "task": "Build your own small colour picture {{v:rgb}} with {{fn:np.array}} of at least {{n:3}} by {{n:3}} by {{n:3}}, with values between {{n:0}} and {{n:255}}. Make {{v:grey}} with the standard weights {{n:0.299}}, {{n:0.587}} and {{n:0.114}}, {{v:blur}} with {{fn:np.pad}} and nine windows divided by {{n:9}}, and {{v:edge}} with {{fn:np.abs}} on the horizontal difference of {{v:blur}}. Print all three shapes and means rounded to one place, draw all three panels, save to memory with your savefig helper, and print the saved flag and a closing line about your grey, blur and edge steps.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*0\.299)(?=[\s\S]*0\.587)(?=[\s\S]*0\.114)(?=[\s\S]*np\.pad\s*\()(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build rgb with np.array, make grey with 0.299/0.587/0.114, blur with np.pad, edge with np.abs, print the means, draw three panels, save and print your closing line."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "threshold one number",
    "ref": {
      "title": "threshold choice",
      "text": "The threshold is one number that decides how much of the edge map shows. A low threshold turns many cells white.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "The threshold is one number that decides how much of the edge map shows"
    },
    "lesson": {
      "lead": "The threshold is one number that decides how much of the edge map shows. A low threshold turns many cells white. A high threshold keeps only the strongest edges.",
      "steps": [
        "Build the edge map from the 4 by 5 picture.",
        "Count the white pixels for thresholds 20, 60 and 120.",
        "Draw all three black-white maps side by side, print the table, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nedge = np.abs(shape_pic[:, 1:] - shape_pic[:, :-1])\nthresholds = np.array([20, 60, 120])\nbw_maps = [(edge > fleck) * 255.0 for fleck in thresholds]\nspot = [int((image > 0).sum()) for image in bw_maps]\ntable = pd.DataFrame({\"threshold\": thresholds, \"white pixels\": spot})\nprint(table.to_string(index=False))\nfig, axes = plt.subplots(1, 3, figsize=(9, 3))\nfor ax, image, fleck in zip(axes, bw_maps, thresholds):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(\"Threshold \" + str(int(fleck)))\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The low threshold turns on more cells. The high threshold turns on fewer. One number changes the whole picture.",
      "output": " threshold  white pixels\n        20             5\n        60             3\n       120             1\nsaved: True"
    },
    "task": "Use {{v:shape_pic}} and its {{v:edge}} map. Show the map at thresholds {{n:20}}, {{n:60}} and {{n:120}}, print the white-pixel table, draw all three maps, and print the saved flag.\nShow the output:\n{{out:threshold white pixels\\n20 5\\n60 3\\n120 1\\nsaved: true}}",
    "expected": "threshold white pixels\n20 5\n60 3\n120 1\nsaved: true",
    "hint": "Try the thresholds 20, 60 and 120 in a list. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "zoom by repeating",
    "ref": {
      "title": "zoom",
      "text": "To make a picture twice as big, repeat each row twice and each column twice. repeat does this with no new numbers.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "To make a picture twice as big, repeat each row twice and each column twice"
    },
    "lesson": {
      "lead": "To make a picture twice as big, repeat each row twice and each column twice. np.repeat does this with no new numbers. The new shape is twice the old height and twice the old width.",
      "steps": [
        "Use the 4 by 5 picture.",
        "Repeat every row twice and every column twice with np.repeat.",
        "Print the old and new shape, draw both, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nzoom = np.repeat(np.repeat(shape_pic, 2, axis=0), 2, axis=1)\nprint(\"old shape:\", shape_pic.shape, \"zoom shape:\", zoom.shape)\nfig, axes = plt.subplots(1, 2, figsize=(8, 3))\naxes[0].imshow(shape_pic, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Original 4 by 5\")\naxes[1].imshow(zoom, cmap=\"gray\", vmin=0, vmax=255, interpolation=\"nearest\")\naxes[1].set_title(\"Zoom 8 by 10\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shape goes from (4, 5) to (8, 10). Every original pixel becomes a 2 by 2 block of the same value.",
      "output": "old shape: (4, 5) zoom shape: (8, 10)\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Zoom it twice with {{fn:np.repeat}} on rows and columns, print both shapes, draw both pictures, and print the saved flag.\nShow the output:\n{{out:old shape: (4, 5) zoom shape: (8, 10)\\nsaved: true}}",
    "expected": "old shape: (4, 5) zoom shape: (8, 10)\nsaved: true",
    "hint": "Zoom with np.repeat() on both axes. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "zoom looks blocky",
    "ref": {
      "title": "blocky zoom",
      "text": "Zoom by repeating adds no new detail. Each 2 by 2 block holds the same number, so the picture looks blocky.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "Zoom by repeating adds no new detail"
    },
    "lesson": {
      "lead": "Zoom by repeating adds no new detail. Each 2 by 2 block holds the same number, so the picture looks blocky. Count the unique values to show nothing new was added.",
      "steps": [
        "Build the 2-times zoom of the 4 by 5 picture.",
        "Compare the number of unique values before and after.",
        "Print that blocks are equal, draw the zoom with nearest interpolation, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nzoom = np.repeat(np.repeat(shape_pic, 2, axis=0), 2, axis=1)\nprint(\"old unique:\", len(np.unique(shape_pic)), \"zoom unique:\", len(np.unique(zoom)))\nprint(\"new detail:\", 0)\nprint(\"block equal:\", np.array_equal(zoom[0:2, 0:2], np.full((2, 2), shape_pic[0, 0])))\nfig, ax = plt.subplots(figsize=(5, 4))\nax.imshow(zoom, cmap=\"gray\", vmin=0, vmax=255, interpolation=\"nearest\")\nax.set_title(\"Zoom 2x: blocky\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The unique count stays the same. Each 2 by 2 block repeats one old pixel, so the eye sees steps, not new detail.",
      "output": "old unique: 15 zoom unique: 15\nnew detail: 0\nblock equal: True\nsaved: True"
    },
    "task": "Use {{v:shape_pic}} and the same twice-zoomed picture. Use {{fn:np.unique}} to count the values in each, confirm there is no new detail, check whether the zoom blocks match the original, draw the blocky zoom, and print the saved flag.\nShow the output:\n{{out:old unique: 15 zoom unique: 15\\nnew detail: 0\\nblock equal: true\\nsaved: true}}",
    "expected": "old unique: 15 zoom unique: 15\nnew detail: 0\nblock equal: true\nsaved: true",
    "hint": "Compare unique values with np.unique(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "photo size in numbers",
    "ref": {
      "title": "photo size",
      "text": "A real photo has millions of numbers. A 3000 by 2000 colour photo has 3000 * 2000 * 3 = 18,000,000 numbers.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "A real photo has millions of numbers"
    },
    "lesson": {
      "lead": "A real photo has millions of numbers. A 3000 by 2000 colour photo has 3000 * 2000 * 3 = 18,000,000 numbers. One row of a small table has only a few numbers.",
      "steps": [
        "Compute the number of values in a 3000 by 2000 colour photo.",
        "Compare it with one table row of 6 numbers.",
        "Print the size table and the ratio, draw a small picture to keep the figure habit, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nphoto_shape = np.array([3000, 2000, 3])\nphoto_numbers = int(np.prod(photo_shape))\nrow_numbers = 6\nratio = photo_numbers // row_numbers\ntable = pd.DataFrame({\"thing\": [\"one photo\", \"one table row\"], \"numbers\": [photo_numbers, row_numbers]})\nprint(table.to_string(index=False))\nprint(\"ratio:\", ratio, \"thousands of times:\", ratio > 1000)\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"A tiny picture beside a photo\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The photo has 18,000,000 numbers. A row of 6 numbers is 3,000,000 times smaller. That is millions of times, not a small step.",
      "output": "        thing  numbers\n    one photo 18000000\none table row        6\nratio: 3000000 thousands of times: True\nsaved: True"
    },
    "task": "Store the photo shape 3000 by 2000 with 3 channels in {{v:photo_shape}} and the table row length {{n:6}} in {{v:row_numbers}}. Count the numbers with {{fn:np.prod}}, build the table, print it with the ratio and the thousands check, draw a small picture, and print the saved flag.\nShow the output:\n{{out:thing numbers\none photo 18000000\none table row 6\nratio: 3000000 thousands of times: true\nsaved: true}}",
    "expected": "thing numbers\none photo 18000000\none table row 6\nratio: 3000000 thousands of times: true\nsaved: true",
    "hint": "Set photo_shape = np.array([3000, 2000, 3]) and row_numbers = 6, count with np.prod, build the table and print the lines. Use the demo as a guide.",
    "require": {
      "re": /^(?=[\s\S]*\bphoto_shape\s*=\s*np\.array\s*\()(?=[\s\S]*\brow_numbers\s*=)(?=[\s\S]*np\.prod\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (photo_shape and row_numbers), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "model reads numbers",
    "ref": {
      "title": "model input",
      "text": "A model that reads pictures still starts from these numbers. Flatten the 5 by 5 by 3 picture into one row of 75 numbers, then scale to 0 to 1.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A model that reads pictures still starts from these numbers"
    },
    "lesson": {
      "lead": "A model that reads pictures still starts from these numbers. Flatten the 5 by 5 by 3 picture into one row of 75 numbers, then scale to 0 to 1. That row is the input.",
      "steps": [
        "Build the 5 by 5 colour image.",
        "Flatten it into one row and print the length and the first six values.",
        "Print the input shape for one model row, draw the picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\nflat = rgb.reshape(-1)\nflat_norm = flat / 255.0\nprint(\"flat length:\", int(flat.size), \"first six:\", flat[:6].tolist())\nprint(\"model input shape:\", (1, int(flat.size)))\nprint(\"range:\", round(float(flat_norm.min()), 1), round(float(flat_norm.max()), 1))\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(rgb)\nax.set_title(\"75 numbers for a model\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The flat row has 75 numbers and the model input shape is (1, 75). The values scaled to 0 to 1, so the numbers are small and ready.",
      "output": "flat length: 75 first six: [0, 0, 0, 0, 0, 0]\nmodel input shape: (1, 75)\nrange: 0.0 1.0\nsaved: True"
    },
    "task": "Use {{v:rgb}}. Flatten it with {{fn:reshape}} to {{n:75}} numbers and scale by {{n:255}}. Print the flat length, first six values, model input shape and range, draw the picture, and print the saved flag.\nShow the output:\n{{out:flat length: 75 first six: [0, 0, 0, 0, 0, 0]\\nmodel input shape: (1, 75) range: 0.0 1.0\\nsaved: true}}",
    "expected": "flat length: 75 first six: [0, 0, 0, 0, 0, 0]\nmodel input shape: (1, 75) range: 0.0 1.0\nsaved: true",
    "hint": "Flatten with reshape(-1) and scale by 255. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "zoom and photo size",
    "intro": "Zoom your own small picture twice and compare photo numbers with a table row. Pick your own sizes.",
    "task": "Pick your own small picture {{v:shape_pic}} with {{fn:np.array}} of at least {{n:3}} rows and {{n:3}} columns. Zoom it twice with {{fn:np.repeat}} and print the zoom shape. Pick your own photo width, height and channel count, and your own table row length; count their numbers with {{fn:np.prod}}, print a table line with the photo size and table row size, the ratio of photo numbers to table numbers, whether the photo has thousands of times more numbers than the table row, draw the original and zoom, save to memory with your savefig helper, and print the saved flag and a closing line about your zoom and photo size.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.repeat\s*\()(?=[\s\S]*np\.prod\s*\()(?=[\s\S]*\.shape\b)(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Pick shape_pic with np.array, zoom with np.repeat, count with np.prod, draw and save with savefig, then print your table line and closing line."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "scale to zero one",
    "ref": {
      "title": "zero to one",
      "text": "Pixel values run from 0 to 255. Models often prefer small numbers from 0 to 1.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "Pixel values run from 0 to 255"
    },
    "lesson": {
      "lead": "Pixel values run from 0 to 255. Models often prefer small numbers from 0 to 1. Divide the whole array by 255 to scale it. The shape does not change.",
      "steps": [
        "Use the 5 by 5 grey picture and divide by 255.0.",
        "Print the new smallest, largest and mean values.",
        "Draw both pictures with their own ranges, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nsmall = pic / 255.0\nprint(\"shape:\", small.shape)\nprint(\"min:\", round(float(small.min()), 2), \"max:\", round(float(small.max()), 2), \"mean:\", round(float(small.mean()), 2))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"0 to 255\")\naxes[1].imshow(small, cmap=\"gray\", vmin=0, vmax=1)\naxes[1].set_title(\"0 to 1\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The values become 0.0 to 0.94 and the mean becomes about 0.19. The picture looks the same because each panel uses its own range.",
      "output": "shape: (5, 5)\nmin: 0.0 max: 0.94 mean: 0.19\nsaved: True"
    },
    "task": "Use {{v:pic}}. Divide it by {{n:255}} to make {{v:small}}. Print the new shape, min, max and mean, draw both pictures with their own ranges, and print the saved flag.\nShow the output:\n{{out:shape: (5, 5)\\nmin: 0.0 max: 0.94 mean: 0.19\\nsaved: true}}",
    "expected": "shape: (5, 5)\nmin: 0.0 max: 0.94 mean: 0.19\nsaved: true",
    "hint": "Scale the picture by dividing by 255. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bpic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "channels last or first",
    "ref": {
      "title": "channels last",
      "text": "Colour images are usually stored with shape (height, width, channels). This is channels last.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "Colour images are usually stored with shape (height, width, channels)"
    },
    "lesson": {
      "lead": "Colour images are usually stored with shape (height, width, channels). This is channels last. Some libraries use channels first: (channels, height, width). A transpose moves the channel axis.",
      "steps": [
        "Build the 5 by 5 colour image with channels last.",
        "Transpose it to channels first with np.transpose and print both shapes.",
        "Check that the coral layer is the same in both layouts, draw the colour picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\nchannels_first = np.transpose(rgb, (2, 0, 1))\nprint(\"channels last:\", rgb.shape, \"channels first:\", channels_first.shape)\nprint(\"coral layer same:\", np.array_equal(rgb[..., 0], channels_first[0]))\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(rgb)\nax.set_title(\"Channels last: 5, 5, 3\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shape goes from (5, 5, 3) to (3, 5, 5). The coral layer is still the same numbers, just in a different position.",
      "output": "channels last: (5, 5, 3) channels first: (3, 5, 5)\ncoral layer same: True\nsaved: True"
    },
    "task": "Use {{v:rgb}}. Move its channels first with {{fn:np.transpose}}, print both shapes and the coral-layer check, draw it, and print the saved flag.\nShow the output:\n{{out:channels last: (5, 5, 3) channels first: (3, 5, 5)\\ncoral layer same: true\\nsaved: true}}",
    "expected": "channels last: (5, 5, 3) channels first: (3, 5, 5)\ncoral layer same: true\nsaved: true",
    "hint": "Move the channel axis with np.transpose(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "weights change the grey",
    "ref": {
      "title": "grey weights",
      "text": "The standard grey weights are not the only choice. A plain mean gives each layer the same weight.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "The standard grey weights are not the only choice"
    },
    "lesson": {
      "lead": "The standard grey weights are not the only choice. A plain mean gives each layer the same weight. The two grey copies look different because green is brighter to the eye than azure.",
      "steps": [
        "Build the 5 by 5 colour image.",
        "Make one grey copy with standard weights and one with equal weights.",
        "Print both means, draw both grey copies, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\ngrey_equal = rgb.astype(float).mean(axis=2)\ntable = pd.DataFrame({\"method\": [\"standard\", \"equal\"], \"amber\": [0.299, 0.333], \"green\": [0.587, 0.333], \"azure\": [0.114, 0.333]})\nprint(table.to_string(index=False))\nprint(\"standard mean:\", round(float(grey.mean()), 1), \"equal mean:\", round(float(grey_equal.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(grey, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Standard weights\")\naxes[1].imshow(grey_equal, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Equal weights\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The standard weights give more to green. The equal weights treat all three colours the same. Both are valid, but they are different grey pictures.",
      "output": "  method   amber  green  azure\nstandard 0.299  0.587 0.114\n   equal 0.333  0.333 0.333\nstandard mean: 67.4 equal mean: 59.9\nsaved: True"
    },
    "task": "Use {{v:rgb}}. Make {{v:grey}} with the standard weights and {{v:grey_equal}} with equal weights. Build the weight table, print it with both means, draw both grey pictures, and print the saved flag.\nShow the output:\n{{out:method amber green azure\\nstandard 0.299 0.587 0.114\\nequal 0.333 0.333 0.333\\nstandard mean: 67.4 equal mean: 59.9\\nsaved: true}}",
    "expected": "method amber green azure\nstandard 0.299 0.587 0.114\nequal 0.333 0.333 0.333\nstandard mean: 67.4 equal mean: 59.9\nsaved: true",
    "hint": "Compare the standard weights with equal weights in a table. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "vertical edges",
    "ref": {
      "title": "edge direction",
      "text": "A difference along columns finds changes left to right. A difference along rows finds changes top to bottom.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "A difference along columns finds changes left to right"
    },
    "lesson": {
      "lead": "A difference along columns finds changes left to right. A difference along rows finds changes top to bottom. The two maps have different shapes and show different edges.",
      "steps": [
        "Use the 4 by 5 picture.",
        "Compute the left-right difference and the up-down difference.",
        "Print both shapes and means, draw both edge maps, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nedge_left = np.abs(shape_pic[:, 1:] - shape_pic[:, :-1])\nedge_down = np.abs(shape_pic[1:, :] - shape_pic[:-1, :])\nprint(\"left-right shape:\", edge_left.shape, \"up-down shape:\", edge_down.shape)\nprint(\"left mean:\", round(float(edge_left.mean()), 1), \"down mean:\", round(float(edge_down.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\naxes[0].imshow(edge_left, cmap=\"gray\", vmin=0, vmax=float(edge_left.max()))\naxes[0].set_title(\"Left-right edges\")\naxes[1].imshow(edge_down, cmap=\"gray\", vmin=0, vmax=float(edge_down.max()))\naxes[1].set_title(\"Up-down edges\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The left-right map has shape (4, 4) and the up-down map has shape (3, 5). One loses a column, the other loses a row.",
      "output": "left-right shape: (4, 4) up-down shape: (3, 5)\nleft mean: 30.0 down mean: 78.0\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Build the left-right and up-down edge maps with {{fn:np.abs}}, print their shapes and means, draw both maps, and print the saved flag.\nShow the output:\n{{out:left-right shape: (4, 4) up-down shape: (3, 5)\\nleft mean: 30.0 down mean: 78.0\\nsaved: true}}",
    "expected": "left-right shape: (4, 4) up-down shape: (3, 5)\nleft mean: 30.0 down mean: 78.0\nsaved: true",
    "hint": "Take absolute differences with np.abs() for both edge maps. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "image as a table",
    "ref": {
      "title": "pixel table",
      "text": "A grey image can be shown as a Pandas table. Rows are image rows and columns are image columns.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "A grey image can be shown as a Pandas table"
    },
    "lesson": {
      "lead": "A grey image can be shown as a Pandas table. Rows are image rows and columns are image columns. This is the same data a model reads after flattening.",
      "steps": [
        "Use the 4 by 5 hand-made picture.",
        "Turn it into a Pandas table of whole numbers.",
        "Print the table and its shape, draw the picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\ntable = pd.DataFrame(shape_pic.astype(int))\nprint(\"table shape:\", table.shape)\nprint(table.to_string())\nfig, ax = plt.subplots(figsize=(5, 4))\nax.imshow(shape_pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"The same numbers as a picture\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The table has 4 rows and 5 columns, just like the picture. Each cell holds one pixel value from 0 to 255.",
      "output": "table shape: (4, 5)\n    0    1    2    3   4\n0  10   20   30   40  50\n1  60  210  180   90  70\n2  80  160  120  100  90\n3   0    0    0    0   0\nsaved: True"
    },
    "task": "Make your own 3 by 4 grey picture {{v:pic}} with whole numbers from {{n:0}} to {{n:255}}. Turn it into a table of whole numbers with {{fn:pd.DataFrame}} and print the table shape and the table. Draw the picture with {{fn:imshow}}, save it with {{fn:savefig}}, and print the saved flag. Then print one short sentence that says what your picture looks like.",
    "expected": "",
    "hint": "Try pic = np.array([[0, 40, 80, 120], [40, 200, 240, 120], [80, 120, 120, 40]]), then table = pd.DataFrame(pic.astype(int)), print(table.shape), print(table), and draw it with plt.imshow(pic, cmap=\"gray\").",
    "require": {
      "re": /^(?=[\s\S]*\bnp\.array\s*\()(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.shape\b)(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make pic with np.array, turn it into a pd.DataFrame, print shape and table, draw with imshow, save with savefig, print the saved flag and a sentence."
    },
    "intro": "Free choice: draw your own small grey picture and turn it into a Pandas table.",
    "open": true
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "scaled image",
    "intro": "Scale your own grey grid into zero to one and draw both versions. Pick your own pixels.",
    "task": "Pick your own small grid of whole numbers between {{n:0}} and {{n:255}} with {{fn:np.array}} called {{v:pic}}. Scale it into zero to one with division by {{n:255}}, print the shape, min, max and mean rounded to two places, draw the original and scaled pictures, save to memory with your savefig helper, and print the saved flag and a closing line about your scaled image.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*np\.array\s*\()(?=[\s\S]*\/\s*255)(?=[\s\S]*\.shape\b)(?=[\s\S]*\.min\s*\()(?=[\s\S]*\.max\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make pic with np.array, divide by 255, print shape, min, max and mean, draw both pictures, save with savefig, print the saved flag and a closing line."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "blur softens edges",
    "ref": {
      "title": "blur and edges",
      "text": "A blur averages neighbours and lowers sharp differences. Make an edge map before and after the blur and compare the largest value.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "A blur averages neighbours and lowers sharp differences"
    },
    "lesson": {
      "lead": "A blur averages neighbours and lowers sharp differences. Make an edge map before and after the blur and compare the largest value. A lower maximum means the edges are softer.",
      "steps": [
        "Use the 5 by 5 grey picture and make its edge map.",
        "Blur the picture with padded array sums and make a second edge map.",
        "Print both maximums and the strong-edge count, draw picture, blur and edge map, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\ngrey = pic\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nedge_before = np.abs(pic[:, 1:] - pic[:, :-1])\nedge_after = np.abs(blur[:, 1:] - blur[:, :-1])\nprint(\"max edge before:\", int(edge_before.max()), \"after:\", round(float(edge_after.max()), 1))\nprint(\"strong before:\", int((edge_before > 80).sum()), \"after:\", int((edge_after > 80).sum()))\nprint(\"blur lowers max edge:\", bool(edge_after.max() < edge_before.max()))\nfig, axes = plt.subplots(1, 3, figsize=(9, 3))\naxes[0].imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\naxes[0].set_title(\"Picture\")\naxes[1].imshow(blur, cmap=\"gray\", vmin=0, vmax=255)\naxes[1].set_title(\"Blurred\")\naxes[2].imshow(edge_after, cmap=\"gray\", vmin=0, vmax=float(edge_before.max()))\naxes[2].set_title(\"Edge after blur\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The blur lowers the largest edge and turns many strong edges into weak ones. That is why blurring before edge detection can hide small noise.",
      "output": "max edge before: 160 after: 62.2\nstrong before: 2 after: 0\nblur lowers max edge: True\nsaved: True"
    },
    "task": "Use {{v:pic}}. Blur it with {{fn:np.pad}} and the nine windows divided by {{n:9}}. Compare the horizontal edge maximum and strong-edge count before and after blurring, draw the picture, blur and edge map, and print the saved flag.\nShow the output:\n{{out:max edge before: 160 after: 62.2\\nstrong before: 2 after: 0\\nblur lowers max edge: true\\nsaved: true}}",
    "expected": "max edge before: 160 after: 62.2\nstrong before: 2 after: 0\nblur lowers max edge: true\nsaved: true",
    "hint": "Use np.pad() for the blur and np.abs() for the edges. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bpic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "crop then zoom",
    "ref": {
      "title": "crop and zoom",
      "text": "Crop first to keep the part you need, then zoom by repeating rows and columns. The crop is smaller and the zoom is blocky because it only repeats existing pixels.",
      "code": "shape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],",
      "line": "Crop first to keep the part you need, then zoom by repeating rows and columns"
    },
    "lesson": {
      "lead": "Crop first to keep the part you need, then zoom by repeating rows and columns. The crop is smaller and the zoom is blocky because it only repeats existing pixels.",
      "steps": [
        "Use the 4 by 5 picture and crop rows 1 to 2 and columns 1 to 3.",
        "Repeat the crop two times on each axis.",
        "Print both shapes, draw the crop and zoom, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nshape_pic = np.array([\n    [10, 20, 30, 40, 50],\n    [60, 210, 180, 90, 70],\n    [80, 160, 120, 100, 90],\n    [0, 0, 0, 0, 0],\n], dtype=float)\ncrop = shape_pic[1:3, 1:4]\nzoom = np.repeat(np.repeat(crop, 2, axis=0), 2, axis=1)\nprint(\"crop shape:\", crop.shape, \"zoom shape:\", zoom.shape)\nprint(\"crop mean:\", round(float(crop.mean()), 1), \"zoom mean:\", round(float(zoom.mean()), 1))\nfig, axes = plt.subplots(1, 2, figsize=(8, 3))\naxes[0].imshow(crop, cmap=\"gray\", vmin=0, vmax=255, interpolation=\"nearest\")\naxes[0].set_title(\"Crop 2 by 3\")\naxes[1].imshow(zoom, cmap=\"gray\", vmin=0, vmax=255, interpolation=\"nearest\")\naxes[1].set_title(\"Zoom 4 by 6\")\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The crop is 2 by 3 and the zoom is 4 by 6. The mean stays the same because each pixel is copied four times.",
      "output": "crop shape: (2, 3) zoom shape: (4, 6)\ncrop mean: 143.3 zoom mean: 143.3\nsaved: True"
    },
    "task": "Use {{v:shape_pic}}. Crop with slice {{n:1}} to {{n:3}} on rows and {{n:1}} to {{n:4}} on columns, zoom the crop twice with {{fn:np.repeat}}, print both shapes and means, draw both pictures, and print the saved flag.\nShow the output:\n{{out:crop shape: (2, 3) zoom shape: (4, 6)\\ncrop mean: 143.3 zoom mean: 143.3\\nsaved: true}}",
    "expected": "crop shape: (2, 3) zoom shape: (4, 6)\ncrop mean: 143.3 zoom mean: 143.3\nsaved: true",
    "hint": "Crop shape_pic[1:3, 1:4] then zoom with np.repeat(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\bshape_pic\s*=\s*np\.array\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (shape_pic), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "flatten for a model",
    "ref": {
      "title": "flatten",
      "text": "A model row needs a flat list of numbers. Flatten the 5 by 5 by 3 picture to 75 numbers and scale by 255.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A model row needs a flat list of numbers"
    },
    "lesson": {
      "lead": "A model row needs a flat list of numbers. Flatten the 5 by 5 by 3 picture to 75 numbers and scale by 255. Keep it as one row with shape (1, 75).",
      "steps": [
        "Build the 5 by 5 colour image and flatten it with reshape(-1).",
        "Scale the flat row by 255 and put it in a one-row Pandas table.",
        "Print the table shape and first six values, draw the picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\nflat = rgb.reshape(-1) / 255.0\nmodel_row = pd.DataFrame([flat])\nprint(\"model row shape:\", model_row.shape)\nprint(\"first six:\", [round(float(tile), 2) for tile in flat[:6]])\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(rgb)\nax.set_title(\"One row of 75 numbers\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The model row shape is (1, 75). The first six values are zeros from two black pixels; the orange square starts later in the row.",
      "output": "model row shape: (1, 75)\nfirst six: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]\nsaved: True"
    },
    "task": "Use {{v:rgb}}. Flatten and scale it into one model row with {{fn:reshape}}, build a one-row {{fn:pd.DataFrame}}, print the shape and first six values, draw it, and print the saved flag.\nShow the output:\n{{out:model row shape: (1, 75)\\nfirst six: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]\\nsaved: true}}",
    "expected": "model row shape: (1, 75)\nfirst six: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]\nsaved: true",
    "hint": "Flatten with reshape(-1), scale by 255 and wrap in a DataFrame. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "real photo table",
    "ref": {
      "title": "real photo size",
      "text": "A 3000 by 2000 colour photo has 18 million numbers. One table row has 6.",
      "code": "pic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],",
      "line": "A 3000 by 2000 colour photo has 18 million numbers"
    },
    "lesson": {
      "lead": "A 3000 by 2000 colour photo has 18 million numbers. One table row has 6. The ratio is 3 million, which is why a real photo needs arrays and not a hand loop.",
      "steps": [
        "Compute the number of values in a 3000 by 2000 colour photo.",
        "Compare it with one table row of 6 numbers and with a 1000 by 1000 colour photo.",
        "Print the table and the ratio, draw a small picture, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\npic = np.array([\n    [0, 0, 0, 0, 0],\n    [0, 80, 160, 80, 0],\n    [0, 160, 240, 160, 0],\n    [0, 80, 160, 80, 0],\n    [0, 0, 0, 0, 0],\n], dtype=float)\nphoto = 3000 * 2000 * 3\nsmall_photo = 1000 * 1000 * 3\nrow = 6\ntable = pd.DataFrame({\"thing\": [\"real photo\", \"small photo\", \"one table row\"], \"numbers\": [photo, small_photo, row]})\nprint(table.to_string(index=False))\nprint(\"real / row:\", photo // row)\nprint(\"more than thousands:\", (photo // row) > 1000)\nfig, ax = plt.subplots(figsize=(4, 4))\nax.imshow(pic, cmap=\"gray\", vmin=0, vmax=255)\nax.set_title(\"Small picture, huge photo\")\nax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "18,000,000 divided by 6 is 3,000,000. Even a small 1000 by 1000 colour photo has 3,000,000 numbers, still far more than a row.",
      "output": "        thing  numbers\n   real photo 18000000\n  small photo  3000000\none table row        6\nreal / row: 3000000\nmore than thousands: True\nsaved: True"
    },
    "task": "Set {{v:photo}} to the number of values in a real photo {{n:3000}} by {{n:2000}} with {{n:3}} channels (3000 * 2000 * 3), {{v:small_photo}} to the number of values in a small photo {{n:1000}} by {{n:1000}} with {{n:3}} channels (1000 * 1000 * 3), and {{v:row}} to {{n:6}}. Build the table, print it with the ratio and thousands check, draw a small picture, and print the saved flag.\nShow the output:\n{{out:thing numbers\nreal photo 18000000\nsmall photo 3000000\none table row 6\nreal / row: 3000000\nmore than thousands: true\nsaved: true}}",
    "expected": "thing numbers\nreal photo 18000000\nsmall photo 3000000\none table row 6\nreal / row: 3000000\nmore than thousands: true\nsaved: true",
    "hint": "Set photo = 3000 * 2000 * 3, small_photo = 1000 * 1000 * 3 and row = 6, build the table and print the lines. Use the demo as a guide.",
    "require": {
      "re": /^(?=[\s\S]*\bphoto\s*=\s*3000\s*\*\s*2000\s*\*\s*3)(?=[\s\S]*\bsmall_photo\s*=\s*1000\s*\*\s*1000\s*\*\s*3)(?=[\s\S]*\brow\s*=\s*6)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (photo, small_photo and row), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "five steps preview",
    "ref": {
      "title": "five steps",
      "text": "Put the steps together: draw the colour picture, make it grey, blur it, find edges and threshold the edge map. Show all five in one figure and print the shape and mean brightness for each.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "Put the steps together: draw the colour picture, make it grey, blur it, find edges and…"
    },
    "lesson": {
      "lead": "Put the steps together: draw the colour picture, make it grey, blur it, find edges and threshold the edge map. Show all five in one figure and print the shape and mean brightness for each.",
      "steps": [
        "Build a 5 by 5 colour picture and make grey, blur, edge and threshold copies.",
        "Print one line per step with its shape and mean brightness.",
        "Draw all five in one row, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nedge = np.abs(blur[:, 1:] - blur[:, :-1])\nbw = (edge > 25) * 255.0\nprint(\"drawn:\", rgb.shape, round(float(rgb.mean()), 1))\nprint(\"grey:\", grey.shape, round(float(grey.mean()), 1))\nprint(\"blur:\", blur.shape, round(float(blur.mean()), 1))\nprint(\"edge:\", edge.shape, round(float(edge.mean()), 1))\nprint(\"threshold:\", bw.shape, round(float(bw.mean()), 1))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\naxes[0].imshow(rgb)\naxes[0].set_title(\"Drawn\")\nfor ax, image, title in zip(axes[1:], [grey, blur, edge, bw], [\"Grey\", \"Blur\", \"Edge\", \"Threshold\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The shapes shrink only at the edge step, from (5, 5) to (5, 4). The grey, blur and threshold steps keep the grid size; the edge step drops one column.",
      "output": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nsaved: True"
    },
    "task": "Use {{v:rgb}}. Build the five forms: {{v:grey}} with standard weights, {{v:blur}} with {{fn:np.pad}} and nine windows, {{v:edge}} with {{fn:np.abs}}, and {{v:bw}} with threshold {{n:25}} times {{n:255}}. Print the shape and mean for each, draw all five panels, and print the saved flag.\nShow the output:\n{{out:drawn: (5, 5, 3) 59.9\\ngrey: (5, 5) 67.4\\nblur: (5, 5) 67.4\\nedge: (5, 4) 37.3\\nthreshold: (5, 4) 153.0\\nsaved: true}}",
    "expected": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nsaved: true",
    "hint": "Use np.pad() for the blur, np.abs() for the edges and edge > 25 for the threshold. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "diagonal glow pipeline",
    "intro": "Five-step twist: a fresh colour picture with a bright diagonal and one grey corner.",
    "task": "Build a 4 by 4 colour picture {{v:rgb}} with {{fn:np.array}}: put [{{n:240}}, {{n:40}}, {{n:20}}] at row {{n:0}} column {{n:0}}; [{{n:30}}, {{n:200}}, {{n:80}}] at row {{n:1}} column {{n:1}}; [{{n:40}}, {{n:80}}, {{n:230}}] at row {{n:2}} column {{n:2}}; [{{n:250}}, {{n:240}}, {{n:90}}] at row {{n:3}} column {{n:3}}; and [{{n:200}}, {{n:200}}, {{n:200}}] at row {{n:0}} column {{n:3}}. Other pixels stay black. Run the five steps: {{v:grey}} with the standard weights, {{v:blur}} with {{fn:np.pad}} and nine windows, {{v:edge}} with {{fn:np.abs}}, and {{v:bw}} with threshold {{n:30}} times {{n:255}}. Print the shape and mean brightness for each step, count bright pixels in {{v:bw}}, name thresholding as the easiest step, draw all five panels with {{fn:imshow}}, print the saved flag from {{fn:savefig}}, and end with the closing line shown below:\n{{out:drawn: (4, 4, 3) 44.6\\ngrey: (4, 4) 46.5\\nblur: (4, 4) 46.5\\nedge: (4, 3) 20.7\\nthreshold: (4, 3) 42.5\\nbright pixels: 2\\neasiest: thresholded\\nsaved: true\\nclosing: a diagonal glow turned into greys, blur and counted bright edges.}}",
    "expected": "drawn: (4, 4, 3) 44.6\ngrey: (4, 4) 46.5\nblur: (4, 4) 46.5\nedge: (4, 3) 20.7\nthreshold: (4, 3) 42.5\nbright pixels: 2\neasiest: thresholded\nsaved: true\nclosing: a diagonal glow turned into greys, blur and counted bright edges.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end piece picture",
    "ref": {
      "title": "end piece",
      "text": "The end piece uses one small hand-made colour picture. Draw it, grey it with standard weights, blur it with the array sum, find horizontal edges and threshold them.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "The end piece uses one small hand-made colour picture"
    },
    "lesson": {
      "lead": "The end piece uses one small hand-made colour picture. Draw it, grey it with standard weights, blur it with the array sum, find horizontal edges and threshold them. All five images go in one figure.",
      "steps": [
        "Build the 5 by 5 colour picture in code.",
        "Make the grey, blur, edge and threshold arrays.",
        "Draw all five in one row, save and close, and print each shape with its mean brightness."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nedge = np.abs(blur[:, 1:] - blur[:, :-1])\nbw = (edge > 25) * 255.0\nprint(\"drawn:\", rgb.shape, round(float(rgb.mean()), 1))\nprint(\"grey:\", grey.shape, round(float(grey.mean()), 1))\nprint(\"blur:\", blur.shape, round(float(blur.mean()), 1))\nprint(\"edge:\", edge.shape, round(float(edge.mean()), 1))\nprint(\"threshold:\", bw.shape, round(float(bw.mean()), 1))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\naxes[0].imshow(rgb)\naxes[0].set_title(\"Drawn\")\nfor ax, image, title in zip(axes[1:], [grey, blur, edge, bw], [\"Grey\", \"Blur\", \"Edge\", \"Threshold\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The five images show the same picture in five forms. Only the edge and threshold maps are one column narrower than the others.",
      "output": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nsaved: True"
    },
    "task": "Use the same five-step picture from the earlier lesson. Print the shape and mean for each step, draw all five panels, and print the saved flag.\nShow the output:\n{{out:drawn: (5, 5, 3) 59.9\\ngrey: (5, 5) 67.4\\nblur: (5, 5) 67.4\\nedge: (5, 4) 37.3\\nthreshold: (5, 4) 153.0\\nsaved: true}}",
    "expected": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nsaved: true",
    "hint": "Build the five forms with np.pad() and save all five panels. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece lines",
    "ref": {
      "title": "step lines",
      "text": "A printed line per step makes the pipeline easy to check. Each line gives the step name, the shape and the mean brightness.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "A printed line per step makes the pipeline easy to check"
    },
    "lesson": {
      "lead": "A printed line per step makes the pipeline easy to check. Each line gives the step name, the shape and the mean brightness. Then add one line that names the step where the shape is easiest to see.",
      "steps": [
        "Build the five images from the end picture.",
        "Print one line per step with shape and mean brightness.",
        "Print the easiest step, draw all five, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nedge = np.abs(blur[:, 1:] - blur[:, :-1])\nbw = (edge > 25) * 255.0\nprint(\"drawn:\", rgb.shape, round(float(rgb.mean()), 1))\nprint(\"grey:\", grey.shape, round(float(grey.mean()), 1))\nprint(\"blur:\", blur.shape, round(float(blur.mean()), 1))\nprint(\"edge:\", edge.shape, round(float(edge.mean()), 1))\nprint(\"threshold:\", bw.shape, round(float(bw.mean()), 1))\nprint(\"easiest: thresholded\")\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\naxes[0].imshow(rgb)\naxes[0].set_title(\"Drawn\")\nfor ax, image, title in zip(axes[1:], [grey, blur, edge, bw], [\"Grey\", \"Blur\", \"Edge\", \"Threshold\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The threshold step turns the edge map into pure black and white. That clean outline makes the square shape easiest to see.",
      "output": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\neasiest: thresholded\nsaved: True"
    },
    "task": "Use the same five {{v:rgb}}, {{v:grey}}, {{v:blur}}, {{v:edge}} and {{v:bw}} arrays. Print the five shape and mean lines, name thresholding as the easiest step, draw all five panels, and print the saved flag.\nShow the output:\n{{out:drawn: (5, 5, 3) 59.9\\ngrey: (5, 5) 67.4\\nblur: (5, 5) 67.4\\nedge: (5, 4) 37.3\\nthreshold: (5, 4) 153.0\\neasiest: thresholded\\nsaved: true}}",
    "expected": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\neasiest: thresholded\nsaved: true",
    "hint": "Name thresholding as the easiest step and save the five panels. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece reading",
    "ref": {
      "title": "easiest step",
      "text": "Which step makes the shape easiest to see? Compare the spread of brightness.",
      "code": "rgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]",
      "line": "Which step makes the shape easiest to see"
    },
    "lesson": {
      "lead": "Which step makes the shape easiest to see? Compare the spread of brightness. The threshold map has only black and white, so its spread is large and the outline is clear. Print the spread and name the step.",
      "steps": [
        "Build the five images from the end picture.",
        "Print the shape, mean and spread of each image.",
        "Print the easiest step, draw all five, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef savefig(fig):\n    buf = io.BytesIO()\n    fig.savefig(buf, format=\"png\")\n    plt.close(fig)\n    return len(buf.getvalue()) > 0\nrgb = np.zeros((5, 5, 3), dtype=np.uint8)\nrgb[1:4, 1:4] = [255, 180, 60]\nrgb[2, 2] = [60, 220, 255]\ngrey = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114\npad = np.pad(grey, 1, mode=\"edge\")\nblur = (pad[:-2, :-2] + pad[:-2, 1:-1] + pad[:-2, 2:] + pad[1:-1, :-2] + pad[1:-1, 1:-1] + pad[1:-1, 2:] + pad[2:, :-2] + pad[2:, 1:-1] + pad[2:, 2:]) / 9.0\nedge = np.abs(blur[:, 1:] - blur[:, :-1])\nbw = (edge > 25) * 255.0\nprint(\"drawn:\", rgb.shape, round(float(rgb.mean()), 1))\nprint(\"grey:\", grey.shape, round(float(grey.mean()), 1))\nprint(\"blur:\", blur.shape, round(float(blur.mean()), 1))\nprint(\"edge:\", edge.shape, round(float(edge.mean()), 1))\nprint(\"threshold:\", bw.shape, round(float(bw.mean()), 1))\nprint(\"spread drawn:\", round(float(rgb.std()), 1), \"grey:\", round(float(grey.std()), 1), \"blur:\", round(float(blur.std()), 1), \"edge:\", round(float(edge.std()), 1), \"threshold:\", round(float(bw.std()), 1))\nprint(\"easiest: thresholded\")\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\naxes[0].imshow(rgb)\naxes[0].set_title(\"Drawn\")\nfor ax, image, title in zip(axes[1:], [grey, blur, edge, bw], [\"Grey\", \"Blur\", \"Edge\", \"Threshold\"]):\n    ax.imshow(image, cmap=\"gray\", vmin=0, vmax=255)\n    ax.set_title(title)\nfor ax in axes:\n    ax.axis(\"off\")\nprint(\"saved:\", savefig(fig))",
      "tip": "The threshold map has a high spread because its pixels are only 0 and 255. The clean black-white outline makes the shape easiest to see.",
      "output": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nspread drawn: 93.5 grey: 90.0 blur: 41.1 edge: 15.4 threshold: 124.9\neasiest: thresholded\nsaved: True"
    },
    "task": "Build the same five arrays. Print the five shape and mean lines, print each step spread with {{fn:std}}, name thresholding as the easiest step, draw all five panels, and print the saved flag.\nShow the output:\n{{out:drawn: (5, 5, 3) 59.9\\ngrey: (5, 5) 67.4\\nblur: (5, 5) 67.4\\nedge: (5, 4) 37.3\\nthreshold: (5, 4) 153.0\\nspread drawn: 93.5 grey: 90.0 blur: 41.1 edge: 15.4 threshold: 124.9\\neasiest: thresholded\\nsaved: true}}",
    "expected": "drawn: (5, 5, 3) 59.9\ngrey: (5, 5) 67.4\nblur: (5, 5) 67.4\nedge: (5, 4) 37.3\nthreshold: (5, 4) 153.0\nspread drawn: 93.5 grey: 90.0 blur: 41.1 edge: 15.4 threshold: 124.9\neasiest: thresholded\nsaved: true",
    "hint": "Compute each step spread with .std(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "colour grid full report",
    "intro": "Whole-unit exit: one colour grid gone through grey, crop, zoom, model row, blur and edges.",
    "task": "Build a 3 by 4 colour picture {{v:rgb}}: row 0 is [240,60,40] three times then [20,200,120]; row 1 is [30,180,220] twice then [250,240,80] twice; row 2 is [255,255,255], [90,60,200] twice, [10,10,10]. Make {{v:grey}} with the standard weights, print the drawn shape and mean and the grey mean. Crop {{v:grey}} rows 1:2 and columns 1:3, zoom twice with {{fn:np.repeat}}, print the crop mean and both shapes. Flatten {{v:rgb}} with {{fn:reshape}}, divide by 255, print the model row length and first six values rounded to 2 places. Blur {{v:grey}} with {{fn:np.pad}} and nine windows, make {{v:edge}} with {{fn:np.abs}}, print the count above 25. Draw four panels with {{fn:imshow}}, then print the saved flag from {{fn:savefig}}. End with this closing line: {{out:drawn: (3, 4, 3) 134.9\\ngrey: (3, 4) 136.3\\ncrop: (1, 2) 182.2\\nzoom: (2, 4)\\nmodel row: (36,) [0.94 0.24 0.16 0.94 0.24 0.16]\\nedges over 25: 2\\nsaved: true\\nclosing: a colour grid cropped, zoomed, flattened and edged in one report.}}",
    "expected": "drawn: (3, 4, 3) 134.9\ngrey: (3, 4) 136.3\ncrop: (1, 2) 182.2\nzoom: (2, 4)\nmodel row: (36,) [0.94 0.24 0.16 0.94 0.24 0.16]\nedges over 25: 2\nsaved: true\nclosing: a colour grid cropped, zoomed, flattened and edged in one report.",
    "require": {
      "re": /^(?=[\s\S]*\brgb\s*=\s*np\.(?:zeros|array)\s*\()(?=[\s\S]*imshow\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define the data with the same name as the task (rgb), do the steps, draw with imshow, save with savefig and print the lines."
    }
  }
];
