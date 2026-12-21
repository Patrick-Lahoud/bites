// How a Language Model Works: scores, probabilities, learning and a tiny line.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the How a Language Model Works reference tab.

export const LM_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a model scores tokens",
    "ref": {
      "title": "token scores",
      "text": "A language model gives every possible next token a score. The score is a number, not a fact.",
      "code": "scores = pd.Series({\"sat\": 2.0, \"ran\": 1.0, \"slept\": 0.0})\nprint(scores.to_string())",
      "line": "A language model gives every possible next token a score"
    },
    "lesson": {
      "lead": "The model does not write a sentence in one step. It scores the next token, then the next, and so on.",
      "steps": [
        "Make a small table of next tokens and scores.",
        "Print the table.",
        "Print the top token and its score."
      ],
      "code": "import pandas as pd\nscores = pd.Series({\"sat\": 2.0, \"ran\": 1.0, \"slept\": 0.0})\nprint(scores.to_string())\nprint(\"top token:\", scores.idxmax())\nprint(\"top score:\", scores.max())",
      "tip": "The scores are hand-made. A real model learns its scores from data, but the idea is the same.",
      "output": "sat      2.0\nran      1.0\nslept    0.0\ntop token: sat\ntop score: 2.0"
    },
    "task": "Make {{v:scores}} as a {{fn:pd.Series}} with {{s:\"sun\"}} at {{n:2.5}}, {{s:\"rain\"}} at {{n:1.0}} and {{s:\"snow\"}} at {{n:0.0}}. Print the series, the top token and the top score to show {{out:sun 2.5\\nrain 1.0\\nsnow 0.0\\ntop token: sun\\ntop score: 2.5}}.",
    "expected": "sun 2.5\nrain 1.0\nsnow 0.0\ntop token: sun\ntop score: 2.5",
    "hint": "Use scores.idxmax() for the top token and scores.max() for its score.",
    "require": {
      "re": /pd\.Series[\s\S]*scores\.idxmax\s*\(\s*\)[\s\S]*(?:scores\.max\s*\(\s*\)|max\s*\(\s*scores\s*\))/,
      "message": "Use scores.idxmax() for the top token and scores.max() for its score."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "scores become probabilities",
    "ref": {
      "title": "probabilities",
      "text": "A score becomes a probability with exp(score), then divide by the total. The probabilities across the vocabulary add to one.",
      "code": "scores = pd.Series({\"sat\": 2.0, \"ran\": 1.0, \"slept\": 0.0})\nweights = scores.map(math.exp)\nprobs = weights / weights.sum()\npassage = pd.DataFrame({\"score\": scores, \"prob\": probs.round(3)})",
      "line": "A score becomes a probability with exp(score), then divide by the total"
    },
    "lesson": {
      "lead": "A probability is a share of the total. It is between 0 and 1, and all the shares add to 1.",
      "steps": [
        "Make a score Series for three next tokens.",
        "Apply math.exp to each score, then divide by the total.",
        "Print the table, the probability sum and the top token."
      ],
      "code": "import math\nimport pandas as pd\nscores = pd.Series({\"sat\": 2.0, \"ran\": 1.0, \"slept\": 0.0})\nweights = scores.map(math.exp)\nprobs = weights / weights.sum()\nphrase = pd.DataFrame({\"score\": scores, \"prob\": probs.round(3)})\nprint(phrase.to_string())\nprint(\"prob sum:\", round(probs.sum(), 3))\nprint(\"top token:\", probs.idxmax())",
      "tip": "The probabilities add to 1. The top score also has the top probability.",
      "output": "       score   prob\nsat      2.0  0.665\nran      1.0  0.245\nslept    0.0  0.090\nprob sum: 1.0\ntop token: sat"
    },
    "task": "Make {{v:scores}} for {{s:\"sun\"}} at {{n:2.0}}, {{s:\"rain\"}} at {{n:1.0}} and {{s:\"snow\"}} at {{n:0.0}}. Turn them into probabilities with {{fn:math.exp}}, then print the score and probability table, the rounded sum and the top token to show {{out:score prob\\nsun 2.0 0.665\\nrain 1.0 0.245\\nsnow 0.0 0.090\\nprob sum: 1.0\\ntop token: sun}}.",
    "expected": "score prob\nsun 2.0 0.665\nrain 1.0 0.245\nsnow 0.0 0.090\nprob sum: 1.0\ntop token: sun",
    "hint": "Map math.exp over the scores, divide each weight by the weight sum, then round to three places.",
    "require": {
      "re": /pd\.Series[\s\S]*map\s*\(\s*math\.exp\s*\)[\s\S]*weights\.sum\s*\(\s*\)[\s\S]*prob sum/,
      "message": "Map math.exp over the scores, divide each weight by the weight sum, then round to three places."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "top token or a pick",
    "ref": {
      "title": "top or pick",
      "text": "You can take the top token every time, or pick from the probabilities. A hand-rolled pick with a fixed seed gives the same result on every run.",
      "code": "probs = pd.Series({\"sat\": 0.665, \"ran\": 0.245, \"slept\": 0.090})\nseed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]",
      "line": "Take the top token every time, or pick from the probabilities"
    },
    "lesson": {
      "lead": "The top token is the safe choice. A pick from the probabilities can choose a lower token, but the fixed seed keeps it repeatable.",
      "steps": [
        "Make a probability Series for three tokens.",
        "Find the top token.",
        "Use a fixed seed and a cumulative sum to pick one token, then print both."
      ],
      "code": "import pandas as pd\nprobs = pd.Series({\"sat\": 0.665, \"ran\": 0.245, \"slept\": 0.090})\nseed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint(\"top:\", probs.idxmax())\nprint(\"seed:\", seed, \"u:\", round(u, 3))\nprint(\"pick:\", pick)",
      "tip": "The seed is part of the code. Change the seed and the pick can change; keep it and the pick stays the same.",
      "output": "top: sat\nseed: 7 u: 0.49\npick: sat"
    },
    "task": "Make probabilities {{n:0.6}} for {{s:\"sun\"}}, {{n:0.3}} for {{s:\"rain\"}} and {{n:0.1}} for {{s:\"snow\"}}, with seed {{n:7}}. Compute the seeded number and cumulative pick, then print the top token, seed, rounded number and pick to show {{out:top: sun\\nseed: 7 u: 0.49\\npick: sun}}.",
    "expected": "top: sun\nseed: 7 u: 0.49\npick: sun",
    "hint": "Use u = ((seed * 9301 + 49297) % 233280) / 233280 and pick the first cumulative sum at least u.",
    "require": {
      "re": /pd\.Series[\s\S]*\.cumsum\s*\(\s*\)[\s\S]*pick\s*=[\s\S]*seed[\s\S]*print\s*\(/,
      "message": "Use u = ((seed * 9301 + 49297) % 233280) / 233280 and pick the first cumulative sum at least u."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "context changes the score",
    "ref": {
      "title": "context",
      "text": "The words before the next token are the context. The same next token can get a different score after a different context.",
      "code": "caption = [(\"the cat\", \"sat\", 2.0), (\"the dog\", \"sat\", 0.5), (\"the cat\", \"ran\", 1.0)]\ntale = pd.DataFrame(caption, columns=[\"context\", \"next\", \"score\"])",
      "line": "The words before the next token are the context"
    },
    "lesson": {
      "lead": "The context is the few words before the gap. Change the context and the scores can change.",
      "steps": [
        "Make a table of context, next token and score.",
        "Print the table.",
        "Print the score for sat after the cat and after the dog."
      ],
      "code": "import pandas as pd\nexcerpt = [(\"the cat\", \"sat\", 2.0), (\"the dog\", \"sat\", 0.5), (\"the cat\", \"ran\", 1.0)]\nsnippet = pd.DataFrame(excerpt, columns=[\"context\", \"next\", \"score\"])\nprint(snippet.to_string(index=False))\nprint(\"sat after the cat:\", 2.0)\nprint(\"sat after the dog:\", 0.5)",
      "tip": "Sat is a good next token after the cat, but a weaker one after the dog. The context did that.",
      "output": "context next  score\nthe cat  sat    2.0\nthe dog  sat    0.5\nthe cat  ran    1.0\nsat after the cat: 2.0\nsat after the dog: 0.5"
    },
    "task": "Set {{v:rows}} to [({{s:\"at dawn\"}}, {{s:\"sun\"}}, {{n:2.0}}), ({{s:\"at dusk\"}}, {{s:\"sun\"}}, {{n:0.5}}), ({{s:\"at dawn\"}}, {{s:\"rain\"}}, {{n:1.5}})] and make a table from the rows. Print the table and the sun score after each context to show {{out:context next score\\nat dawn sun 2.0\\nat dusk sun 0.5\\nat dawn rain 1.5\\nsun at dawn: 2.0\\nsun at dusk: 0.5}}.",
    "expected": "context next score\nat dawn sun 2.0\nat dusk sun 0.5\nat dawn rain 1.5\nsun at dawn: 2.0\nsun at dusk: 0.5",
    "hint": "Filter the table for context and next, take the score with .iloc[0], and print the two lookups.",
    "require": {
      "re": /at dawn[\s\S]*at dusk[\s\S]*score/,
      "message": "Filter the table for context and next, take the score with .iloc[0], and print the two lookups."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "one sentence at a time",
    "ref": {
      "title": "sentence cost",
      "text": "A model can score a whole sentence at once. Each extra word adds more context to check, so a longer sentence costs more work.",
      "code": "message = [(1, 1), (2, 2), (4, 4), (8, 8)]\ndispatch = pd.DataFrame(message, columns=[\"words\", \"checks\"])",
      "line": "A model can score a whole sentence at once"
    },
    "lesson": {
      "lead": "The same idea works for one whole sentence. More words mean more checks, so the work grows.",
      "steps": [
        "Make a small table of sentence length and checks.",
        "Print the table.",
        "Print that longer context costs more."
      ],
      "code": "import pandas as pd\ndraft = [(1, 1), (2, 2), (4, 4), (8, 8)]\nnote = pd.DataFrame(draft, columns=[\"words\", \"checks\"])\nprint(note.to_string(index=False))\nprint(\"longer context costs more: True\")",
      "tip": "This table is a simple picture, not a full cost model. The point is that length adds work.",
      "output": " words  checks\n     1       1\n     2       2\n     4       4\n     8       8\nlonger context costs more: True"
    },
    "task": "Set {{v:words}} to [{{n:2}}, {{n:4}}, {{n:8}}, {{n:16}}] and {{v:checks}} to [{{n:4}}, {{n:8}}, {{n:16}}, {{n:32}}], then make a table with these word counts and check counts. Print the table and {{s:\"longer context costs more: true\"}} to show {{out:words checks\\n2 4\\n4 8\\n8 16\\n16 32\\nlonger context costs more: true}}.",
    "expected": "words checks\n2 4\n4 8\n8 16\n16 32\nlonger context costs more: true",
    "hint": "Pass two lists under the columns words and checks to pd.DataFrame.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*longer context costs more/,
      "message": "Pass two lists under the columns words and checks to pd.DataFrame."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your scores to a seeded pick",
    "intro": "No new words. Pick three tokens and scores, turn them into probabilities and draw with a seed.",
    "task": "Pick three tokens and a score for each, for example {{s:\"cat\"}} at {{n:1.0}}. Turn the scores into probabilities with {{fn:math.exp}} and a softmax, use a random seed of your choice, then print the table, the probability sum, the top token, the sampled pick and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*math\.exp)(?=[\s\S]*seed\s*=)/,
      "message": "Use math.exp for softmax probabilities and a fixed random seed for the pick."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "weights are the dials",
    "ref": {
      "title": "weights",
      "text": "A weight is a number the model can change. The score is the sum of each count times its weight.",
      "code": "weights = pd.Series({\"the\": 0.5, \"cat\": 1.0, \"sat\": 0.2})\npoem = pd.Series({\"the\": 1, \"cat\": 1, \"sat\": 0})\nparts = weights * poem\nverse = pd.DataFrame({\"count\": poem, \"weight\": weights, \"part\": parts})",
      "line": "A weight is a number the model can change"
    },
    "lesson": {
      "lead": "The weights are the dials. Learning means turning those dials a little, again and again.",
      "steps": [
        "Make a count Series and a weight Series with the same index.",
        "Multiply them and add the parts.",
        "Print the table and the score."
      ],
      "code": "import pandas as pd\nweights = pd.Series({\"the\": 0.5, \"cat\": 1.0, \"sat\": 0.2})\nstory = pd.Series({\"the\": 1, \"cat\": 1, \"sat\": 0})\nparts = weights * story\nfable = pd.DataFrame({\"count\": story, \"weight\": weights, \"part\": parts})\nprint(fable.to_string())\nprint(\"score:\", parts.sum())",
      "tip": "Only the words that appear add to the score. A zero count removes that weight from the sum.",
      "output": "     count  weight  part\nthe      1     0.5   0.5\ncat      1     1.0   1.0\nsat      0     0.2   0.0\nscore: 1.5"
    },
    "task": "Make {{v:weights}} for {{s:\"the\"}} at {{n:0.4}}, {{s:\"cat\"}} at {{n:0.9}} and {{s:\"sat\"}} at {{n:0.3}}, and {{v:prompt}} for the same words at {{n:1}}, {{n:2}} and {{n:1}}. Multiply weights by prompt, print the table and the rounded total score to show {{out:count weight part\\nthe 1 0.4 0.4\\ncat 2 0.9 1.8\\nsat 1 0.3 0.3\\nscore: 2.5}}.",
    "expected": "count weight part\nthe 1 0.4 0.4\ncat 2 0.9 1.8\nsat 1 0.3 0.3\nscore: 2.5",
    "hint": "Use parts = weights * prompt, put all three Series in a DataFrame, and round parts.sum() to three places.",
    "require": {
      "re": /weights\s*=\s*pd\.Series[\s\S]*prompt\s*=\s*pd\.Series[\s\S]*weights\s*\*\s*prompt[\s\S]*score/,
      "message": "Use parts = weights * prompt, put all three Series in a DataFrame, and round parts.sum() to three places."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "compare with the real next",
    "ref": {
      "title": "loss",
      "text": "After a prediction, compare it with the real next token. The loss is -log(probability of the real token).",
      "code": "probs = pd.Series({\"sat\": 0.6, \"ran\": 0.3, \"slept\": 0.1})\nreal = \"sat\"\nloss = -math.log(probs[real])\nlyric = pd.DataFrame({\"prob\": probs, \"real\": [real, \"\", \"\"]})",
      "line": "After a prediction, compare it with the real next token"
    },
    "lesson": {
      "lead": "The real next token is the answer key. The loss says how surprised the model was by that answer.",
      "steps": [
        "Make a probability Series and set the real next token.",
        "Take the probability of the real token.",
        "Print the table, the real probability and the loss."
      ],
      "code": "import math\nimport pandas as pd\nprobs = pd.Series({\"sat\": 0.6, \"ran\": 0.3, \"slept\": 0.1})\nreal = \"sat\"\nloss = -math.log(probs[real])\nstanza = pd.DataFrame({\"prob\": probs})\nprint(stanza.to_string())\nprint(\"real:\", real, \"prob:\", probs[real])\nprint(\"loss:\", round(loss, 3))",
      "tip": "A high probability for the real token gives a small loss. A low probability gives a large loss.",
      "output": "       prob\nsat     0.6\nran     0.3\nslept   0.1\nreal: sat prob: 0.6\nloss: 0.511"
    },
    "task": "Make {{v:probs}} probabilities {{n:0.6}} for {{s:\"sun\"}}, {{n:0.3}} for {{s:\"rain\"}} and {{n:0.1}} for {{s:\"snow\"}}. The real next token is {{s:\"rain\"}}. Print the probability table, the real token, its probability and the rounded loss to show {{out:prob\\nsun 0.6\\nrain 0.3\\nsnow 0.1\\nreal: rain prob: 0.3\\nloss: 1.204}}.",
    "expected": "prob\nsun 0.6\nrain 0.3\nsnow 0.1\nreal: rain prob: 0.3\nloss: 1.204",
    "hint": "The loss is -math.log(probs[real]); round it to three places.",
    "require": {
      "re": /pd\.Series[\s\S]*-\s*math\.log\s*\([\s\S]*print\s*\(/,
      "message": "The loss is -math.log(probs[real]); round it to three places."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "move the weights a little",
    "ref": {
      "title": "weight move",
      "text": "Learning moves each weight a small step. Raise the weight of the real token, lower the others, and keep the step small.",
      "code": "weights = pd.Series({\"sat\": 1.0, \"ran\": 1.0})\nreal = \"sat\"\nstep = 0.1\nafter = weights.copy()\nafter[real] = after[real] + step\nafter[\"ran\"] = after[\"ran\"] - step\nrefrain = pd.DataFrame({\"before\": weights, \"after\": after})",
      "line": "Learning moves each weight a small step"
    },
    "lesson": {
      "lead": "A small step is safer than a big jump. The model repeats the small step many times.",
      "steps": [
        "Make a weight Series for sat and ran.",
        "Set the real token and a small step.",
        "Print the before/after table and that the weights moved."
      ],
      "code": "import pandas as pd\nweights = pd.Series({\"sat\": 1.0, \"ran\": 1.0})\nreal = \"sat\"\nstep = 0.1\nafter = weights.copy()\nafter[real] = after[real] + step\nafter[\"ran\"] = after[\"ran\"] - step\nchorus = pd.DataFrame({\"before\": weights, \"after\": after})\nprint(chorus.to_string())\nprint(\"weights moved: True\")",
      "tip": "The real token goes up by 0.1. The other token goes down by 0.1. The step is small on purpose.",
      "output": "     before  after\nsat     1.0    1.1\nran     1.0    0.9\nweights moved: True"
    },
    "task": "Set {{v:weights}} to ({{n:1.0}}, {{n:1.0}}) for {{s:\"sun\"}} and {{s:\"rain\"}}. The real next token is {{v:real}} = {{s:\"sun\"}} and the step is {{v:step}} = {{n:0.1}}. Copy the weights, add the step to the real token and subtract it from the other, then print the before and after table and the moved line to show {{out:before after\\nsun 1.0 1.1\\nrain 1.0 0.9\\nweights moved: true}}.",
    "expected": "before after\nsun 1.0 1.1\nrain 1.0 0.9\nweights moved: true",
    "hint": "Use weights.copy(), update after[real] and after[\"rain\"], then make a DataFrame with before and after columns.",
    "require": {
      "re": /weights\.copy\(\)[\s\S]*after\[real\][\s\S]*weights moved/,
      "message": "Use weights.copy(), update after[real] and after[\"rain\"], then make a DataFrame with before and after columns."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "three rounds lower the loss",
    "ref": {
      "title": "three rounds",
      "text": "One round is one pass over the text. Each round moves the weights and lowers the loss.",
      "code": "pamphlet = [(1, 0.90), (2, 0.60), (3, 0.30)]\nleaflet = pd.DataFrame(pamphlet, columns=[\"round\", \"loss\"])\nprint(leaflet.to_string(index=False))",
      "line": "One round is one pass over the text"
    },
    "lesson": {
      "lead": "The loss should go down as the rounds go on. If it goes up, the step or the data is wrong.",
      "steps": [
        "Make a table of three rounds and their losses.",
        "Print the table.",
        "Print that the loss goes down."
      ],
      "code": "import pandas as pd\nchapter = [(1, 0.90), (2, 0.60), (3, 0.30)]\nvolume = pd.DataFrame(chapter, columns=[\"round\", \"loss\"])\nprint(volume.to_string(index=False))\nprint(\"loss goes down: True\")",
      "tip": "The numbers are hand-made for the example. A real training run computes them from the data.",
      "output": " round  loss\n     1   0.9\n     2   0.6\n     3   0.3\nloss goes down: True"
    },
    "task": "Set {{v:rounds}} to [{{n:1}}, {{n:2}}, {{n:3}}] and {{v:losses}} to [{{n:1.1}}, {{n:0.7}}, {{n:0.4}}], then make a table with these rounds and losses. Print the table and the loss-goes-down line to show {{out:round loss\\n1 1.1\\n2 0.7\\n3 0.4\\nloss goes down: true}}.",
    "expected": "round loss\n1 1.1\n2 0.7\n3 0.4\nloss goes down: true",
    "hint": "Pass rows of two numbers under the round and loss column names.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*loss goes down/,
      "message": "Pass rows of two numbers under the round and loss column names."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "more data helps, then stops",
    "ref": {
      "title": "data limit",
      "text": "More text usually helps at first. After a point, the loss flattens and extra data gives little gain.",
      "code": "my_phrase = [(10, 1.20), (100, 0.80), (1000, 0.60), (10000, 0.58)]\nmy_passage = pd.DataFrame(my_phrase, columns=[\"examples\", \"loss\"])\nprint(my_passage.to_string(index=False))",
      "line": "More text usually helps at first"
    },
    "lesson": {
      "lead": "More data helps, but it does not help forever. The curve bends and then goes flat.",
      "steps": [
        "Make a table of data size and loss.",
        "Print the table.",
        "Print that more data helps and then stops."
      ],
      "code": "import pandas as pd\nmy_prompt = [(10, 1.20), (100, 0.80), (1000, 0.60), (10000, 0.58)]\nmy_cue = pd.DataFrame(my_prompt, columns=[\"examples\", \"loss\"])\nprint(my_cue.to_string(index=False))\nprint(\"more data helps: True\")\nprint(\"then stops: True\")",
      "tip": "The last step from 1000 to 10000 examples gives only a small drop. That is the flat part.",
      "output": " examples  loss\n       10  1.20\n      100  0.80\n     1000  0.60\n    10000  0.58\nmore data helps: True\nthen stops: True"
    },
    "task": "Set {{v:examples}} to [{{n:10}}, {{n:100}}, {{n:1000}}, {{n:10000}}] and {{v:losses}} to [{{n:1.30}}, {{n:0.85}}, {{n:0.65}}, {{n:0.63}}], then make a data table from them. Print the table and the two notes about more data and stopping to show {{out:examples loss\\n10 1.30\\n100 0.85\\n1000 0.65\\n10000 0.63\\nmore data helps: true\\nthen stops: true}}.",
    "expected": "examples loss\n10 1.30\n100 0.85\n1000 0.65\n10000 0.63\nmore data helps: true\nthen stops: true",
    "hint": "The losses fall at first and then barely move; print both notes as given.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*more data helps[\s\S]*then stops/,
      "message": "The losses fall at first and then barely move; print both notes as given."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your loss table going down",
    "intro": "No new words. Pick your own rounds and losses, show the table and check the loss goes down.",
    "task": "Pick three training rounds and losses that go down, for example round {{n:1}} at {{n:0.9}}. Put them in a table with round and loss columns using {{fn:pd.DataFrame}}, print the table, print whether the loss goes down, and print a short summary line about weights and small moves.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*loss goes down)/,
      "message": "Build a round and loss table with pd.DataFrame and print whether the loss goes down each round."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "sounds right, can be wrong",
    "ref": {
      "title": "fluent is not true",
      "text": "A model can write a smooth line that is false. The words can sound right and the fact can still be wrong.",
      "code": "my_tale = [(\"the cat sat on the mat\", \"smooth\", \"true\"), (\"the cat flew to the moon\", \"smooth\", \"false\")]\nmy_script = pd.DataFrame(my_tale, columns=[\"line\", \"sound\", \"fact\"])\nprint(my_script.to_string(index=False))",
      "line": "A model can write a smooth line that is false"
    },
    "lesson": {
      "lead": "A good sentence is not proof. The model predicts likely words, not true facts.",
      "steps": [
        "Make a table with two lines, their sound and their fact.",
        "Print the table.",
        "Print that a smooth line can be false."
      ],
      "code": "import pandas as pd\nmy_snippet = [(\"the cat sat on the mat\", \"smooth\", \"true\"), (\"the cat flew to the moon\", \"smooth\", \"false\")]\nmy_sentence = pd.DataFrame(my_snippet, columns=[\"line\", \"sound\", \"fact\"])\nprint(my_sentence.to_string(index=False))\nprint(\"smooth can be false: True\")",
      "tip": "The second line is easy to read, but a cat cannot fly to the moon. Smooth is not the same as true.",
      "output": "                    line  sound  fact\n  the cat sat on the mat smooth  true\nthe cat flew to the moon smooth false\nsmooth can be false: True"
    },
    "task": "Write one line that sounds smooth but is not true in {{v:line}}. Print the line with {{fn:print}}, then print {{out:check outside: true}} with {{fn:print}}.",
    "expected": "",
    "open": true,
    "hint": "Make up a smooth sentence that is false, put it in a variable, then print it and print the check line.",
    "require": {
      "re": /print\s*\([\s\S]*print\s*\(/,
      "message": "Make up a smooth sentence that is false, put it in a variable, then print it and print the check line."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "check facts elsewhere",
    "ref": {
      "title": "fact check",
      "text": "The rule is simple: check a fact in a source outside the model. A book, a trusted site or a person can confirm it.",
      "code": "my_dispatch = [(\"the cat flew to the moon\", \"outside source\", \"false\")]\nmy_bulletin = pd.DataFrame(my_dispatch, columns=[\"claim\", \"check\", \"result\"])\nprint(my_bulletin.to_string(index=False))",
      "line": "The rule is simple: check a fact in a source outside the model"
    },
    "lesson": {
      "lead": "The model is not a source of truth. Use it to draft, then check the facts in another place.",
      "steps": [
        "Make a table with a claim, a check and a result.",
        "Print the table.",
        "Print the rule to check outside."
      ],
      "code": "import pandas as pd\nmy_note = [(\"the cat flew to the moon\", \"outside source\", \"false\")]\nmy_memo = pd.DataFrame(my_note, columns=[\"claim\", \"check\", \"result\"])\nprint(my_memo.to_string(index=False))\nprint(\"check outside: True\")",
      "tip": "The check is outside the model. That is the point: the model cannot confirm itself.",
      "output": "                   claim          check result\nthe cat flew to the moon outside source  false\ncheck outside: True"
    },
    "task": "Set {{v:claim}} to your own smooth claim, {{v:check}} to how you would check it outside the model and {{v:result}} to what the check shows. Print one short line with all three parts using {{fn:print}}.",
    "expected": "",
    "hint": "Pick any claim, name a real outside check such as a book or a measurement, and print your line.",
    "intro": "Free choice. Pick a smooth claim, name an outside check and print what the check shows.",
    "open": true
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a prompt adds context",
    "ref": {
      "title": "prompt",
      "text": "A prompt is the text you give the model before it writes. It only adds words to the context.",
      "code": "my_stanza = [(\"the cat\", \"the cat sat\"), (\"the cat\", \"the cat sat on the mat\")]\nmy_lyric = pd.DataFrame(my_stanza, columns=[\"context\", \"with prompt\"])\nprint(my_lyric.to_string(index=False))",
      "line": "A prompt is the text you give the model before it writes"
    },
    "lesson": {
      "lead": "The prompt is extra context. The model uses those words to score the next token.",
      "steps": [
        "Make a table with a short context and a longer context.",
        "Print the table.",
        "Print that a prompt adds words to the context."
      ],
      "code": "import pandas as pd\nmy_fable = [(\"the cat\", \"the cat sat\"), (\"the cat\", \"the cat sat on the mat\")]\nmy_poem = pd.DataFrame(my_fable, columns=[\"context\", \"with prompt\"])\nprint(my_poem.to_string(index=False))\nprint(\"prompt adds context: True\")",
      "tip": "The prompt does not teach the model a new fact. It changes the words the model sees before the next token.",
      "output": "context            with prompt\nthe cat            the cat sat\nthe cat the cat sat on the mat\nprompt adds context: True"
    },
    "task": "Set {{v:context}} to {{s:\"the bird\"}} and {{v:prompts}} to [{{s:\"the bird sang\"}}, {{s:\"the bird sang in the tree\"}}], then make a table from them. Print the table and {{s:\"prompt adds context: true\"}} to show {{out:context with prompt\\nthe bird the bird sang\\nthe bird the bird sang in the tree\\nprompt adds context: true}}.",
    "expected": "context with prompt\nthe bird the bird sang\nthe bird the bird sang in the tree\nprompt adds context: true",
    "hint": "Use columns context and with prompt with two rows.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*prompt adds context/,
      "message": "Use columns context and with prompt with two rows."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "long context costs more",
    "ref": {
      "title": "context cost",
      "text": "A long context costs more work. The model must read more tokens before it can score the next one.",
      "code": "my_booklet = [(4, 4), (16, 16), (64, 64), (256, 256)]\nmy_pamphlet = pd.DataFrame(my_booklet, columns=[\"tokens\", \"work\"])\nprint(my_pamphlet.to_string(index=False))",
      "line": "A long context costs more work"
    },
    "lesson": {
      "lead": "More context means more reading. The cost grows with the number of tokens.",
      "steps": [
        "Make a table of context length and work.",
        "Print the table.",
        "Print that a long context costs more."
      ],
      "code": "import pandas as pd\nmy_refrain = [(4, 4), (16, 16), (64, 64), (256, 256)]\nmy_chapter = pd.DataFrame(my_refrain, columns=[\"tokens\", \"work\"])\nprint(my_chapter.to_string(index=False))\nprint(\"long context costs more: True\")",
      "tip": "The table is a simple picture. The exact cost depends on the machine, but the direction is clear.",
      "output": " tokens  work\n      4     4\n     16    16\n     64    64\n    256   256\nlong context costs more: True"
    },
    "task": "Set {{v:tokens}} to [{{n:3}}, {{n:9}}, {{n:27}}, {{n:81}}] and {{v:work}} to [{{n:6}}, {{n:18}}, {{n:54}}, {{n:162}}], then make a table from them. Print the table and {{s:\"long context costs more: true\"}} to show {{out:tokens work\\n3 6\\n9 18\\n27 54\\n81 162\\nlong context costs more: true}}.",
    "expected": "tokens work\n3 6\n9 18\n27 54\n81 162\nlong context costs more: true",
    "hint": "Use columns tokens and work with four rows.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*long context costs more/,
      "message": "Use columns tokens and work with four rows."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "short clear beats long vague",
    "ref": {
      "title": "clear prompt",
      "text": "A short clear prompt gives the model useful words. A long vague prompt adds many words but little direction.",
      "code": "main_phrase = [(\"write one line about a cat\", 6, \"clear\"), (\"write something about anything for a while\", 7, \"vague\")]\nmain_excerpt = pd.DataFrame(main_phrase, columns=[\"prompt\", \"words\", \"kind\"])\nprint(main_excerpt.to_string(index=False))",
      "line": "A short clear prompt gives the model useful words"
    },
    "lesson": {
      "lead": "Clear words beat many words. The model needs direction more than length.",
      "steps": [
        "Make a table with two prompts, their word counts and their kind.",
        "Print the table.",
        "Print that the short clear prompt wins."
      ],
      "code": "import pandas as pd\nmy_digest = [(\"write one line about a cat\", 6, \"clear\"), (\"write something about anything for a while\", 7, \"vague\")]\nmain_cue = pd.DataFrame(my_digest, columns=[\"prompt\", \"words\", \"kind\"])\nprint(main_cue.to_string(index=False))\nprint(\"short clear wins: True\")",
      "tip": "The clear prompt is not always shorter, but it gives a clear job. That is the win.",
      "output": "                                    prompt  words  kind\n                write one line about a cat      6 clear\nwrite something about anything for a while      7 vague\nshort clear wins: True"
    },
    "task": "Set {{v:prompts}} to [{{s:\"name one indigo fruit\"}}, {{s:\"tell me about many things that could be indigo\"}}], {{v:words}} to [{{n:4}}, {{n:8}}] and {{v:kinds}} to [{{s:\"clear\"}}, {{s:\"vague\"}}], then make a prompt table. Print the table and {{s:\"short clear wins: true\"}} to show {{out:prompt words kind\\nname one indigo fruit 4 clear\\ntell me about many things that could be indigo 8 vague\\nshort clear wins: true}}.",
    "expected": "prompt words kind\nname one indigo fruit 4 clear\ntell me about many things that could be indigo 8 vague\nshort clear wins: true",
    "hint": "Use columns prompt, words and kind, then print the two rows without an index.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*short clear wins/,
      "message": "Use columns prompt, words and kind, then print the two rows without an index."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your prompts and token cost",
    "intro": "No new words. Pick a context and two prompts, count tokens with split and compare the cost.",
    "task": "Pick a context phrase and two prompts of your own, one short and one longer, and count the tokens in each prompt with {{fn:len}} on the split words. Build a table with context, prompt and tokens columns using {{fn:pd.DataFrame}}, print it, print that the prompt adds context and that the longer context costs more, and a short note line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*prompt adds context)/,
      "message": "Build a prompt and token table with pd.DataFrame, count tokens with split, and print the context and cost notes."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "refuse when outside data",
    "ref": {
      "title": "refusal",
      "text": "A small model only knows its small text. When a question is outside that text, the safe answer is a clear refusal.",
      "code": "question = \"what is the moon made of\"\nknown = [\"the cat sat\", \"the dog ran\"]\nmain_caption = pd.DataFrame({\"question\": [question], \"in data\": [False]})\nprint(main_caption.to_string(index=False))\nprint(\"refusal: I do not have that in my small text.\")",
      "line": "A small model only knows its small text"
    },
    "lesson": {
      "lead": "A refusal is not a failure. It is an honest answer when the data does not cover the question.",
      "steps": [
        "Set a question outside the mini text.",
        "Make a table that shows the question is not in the data.",
        "Print the table and a clear refusal."
      ],
      "code": "import pandas as pd\nquestion = \"what is the moon made of\"\nknown = [\"the cat sat\", \"the dog ran\"]\nmain_sentence = pd.DataFrame({\"question\": [question], \"in data\": [False]})\nprint(main_sentence.to_string(index=False))\nprint(\"refusal: I do not have that in my small text.\")",
      "tip": "The model should not invent an answer. It should say what it cannot cover.",
      "output": "                question  in data\nwhat is the moon made of    False\nrefusal: I do not have that in my small text."
    },
    "task": "Set {{v:question}} to {{s:\"who painted the moon\"}}. The known text is {{s:\"the cat sat\"}} and {{s:\"the dog ran\"}}. Make a one-row table with {{v:question}} and an in data value of {{v:False}}, then print the table and the refusal line to show {{out:question in data\\nwho painted the moon false\\nrefusal: i do not have that in my small text.}}.",
    "expected": "question in data\nwho painted the moon false\nrefusal: i do not have that in my small text.",
    "hint": "The question is outside the small text, so the in data value is False and the line refuses.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*refusal/,
      "message": "The question is outside the small text, so the in data value is False and the line refuses."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "a refusal is a result",
    "ref": {
      "title": "refusal reason",
      "text": "A good refusal gives a reason. The reason names the limit, so the person knows what to change.",
      "code": "main_note = [(\"who won the race\", \"outside the mini text\", \"refuse\")]\nmain_memo = pd.DataFrame(main_note, columns=[\"question\", \"reason\", \"action\"])\nprint(main_memo.to_string(index=False))",
      "line": "A good refusal gives a reason"
    },
    "lesson": {
      "lead": "A refusal with a reason is more useful than a silent stop. It tells the person what the model can cover.",
      "steps": [
        "Make a table with a question, a reason and an action.",
        "Print the table.",
        "Print that the refusal is a result."
      ],
      "code": "import pandas as pd\nmain_tale = [(\"who won the race\", \"outside the mini text\", \"refuse\")]\nmain_script = pd.DataFrame(main_tale, columns=[\"question\", \"reason\", \"action\"])\nprint(main_script.to_string(index=False))\nprint(\"refusal is a result: True\")",
      "tip": "The action is refuse, not guess. The reason is the small text, not the person.",
      "output": "        question                reason action\nwho won the race outside the mini text refuse\nrefusal is a result: True"
    },
    "task": "Set {{v:question}} to {{s:\"who painted the moon\"}}, {{v:reason}} to {{s:\"outside the mini text\"}} and {{v:action}} to {{s:\"refuse\"}}, then make a one-row table. Print the table and {{s:\"refusal is a result: true\"}} to show {{out:question reason action\\nwho painted the moon outside the mini text refuse\\nrefusal is a result: true}}.",
    "expected": "question reason action\nwho painted the moon outside the mini text refuse\nrefusal is a result: true",
    "hint": "Use columns question, reason and action.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*refusal is a result/,
      "message": "Use columns question, reason and action."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "confidence is not truth",
    "ref": {
      "title": "confidence",
      "text": "A high probability means the model likes a token. It does not mean the token is true.",
      "code": "main_fable = [(\"the cat flew to the moon\", 0.92, \"false\")]\nmain_poem = pd.DataFrame(main_fable, columns=[\"line\", \"prob\", \"fact\"])\nprint(main_poem.to_string(index=False))",
      "line": "A high probability means the model likes a token"
    },
    "lesson": {
      "lead": "A high probability is confidence, not proof. Check the fact outside the model.",
      "steps": [
        "Make a table with a line, a high probability and its fact.",
        "Print the table.",
        "Print that confidence is not truth."
      ],
      "code": "import pandas as pd\nmain_dispatch = [(\"the cat flew to the moon\", 0.92, \"false\")]\nmain_bulletin = pd.DataFrame(main_dispatch, columns=[\"line\", \"prob\", \"fact\"])\nprint(main_bulletin.to_string(index=False))\nprint(\"confidence is not truth: True\")",
      "tip": "The model can be very sure and still wrong. The probability only says how likely the words are.",
      "output": "                    line  prob  fact\nthe cat flew to the moon  0.92 false\nconfidence is not truth: True"
    },
    "task": "Set {{v:line}} to {{s:\"the moon is cheese\"}}, {{v:prob}} to {{n:0.95}} and {{v:fact}} to {{s:\"false\"}}, then make a one-row table. Print the table and {{s:\"confidence is not truth: true\"}} to show {{out:line prob fact\\nthe moon is cheese 0.95 false\\nconfidence is not truth: true}}.",
    "expected": "line prob fact\nthe moon is cheese 0.95 false\nconfidence is not truth: true",
    "hint": "Use columns line, prob and fact.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*confidence is not truth/,
      "message": "Use columns line, prob and fact."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "unknown context",
    "ref": {
      "title": "unknown context",
      "text": "If the context is not in the table, the model has no scores for it. The safe action is to refuse or ask for a known context.",
      "code": "main_refrain = [(\"the cat\", \"known\"), (\"the moon\", \"unknown\")]\nmain_chapter = pd.DataFrame(main_refrain, columns=[\"context\", \"state\"])\nprint(main_chapter.to_string(index=False))\nprint(\"action for unknown: refuse\")",
      "line": "If the context is not in the table, the model has no scores for it"
    },
    "lesson": {
      "lead": "An unknown context is a gap in the data. Do not fill the gap with a guess.",
      "steps": [
        "Make a table with a known context and an unknown context.",
        "Print the table.",
        "Print the action for the unknown context."
      ],
      "code": "import pandas as pd\nmain_stanza = [(\"the cat\", \"known\"), (\"the moon\", \"unknown\")]\nmain_lyric = pd.DataFrame(main_stanza, columns=[\"context\", \"state\"])\nprint(main_lyric.to_string(index=False))\nprint(\"action for unknown: refuse\")",
      "tip": "The model can only score a context it has seen. The moon is outside its small text.",
      "output": " context   state\n the cat   known\nthe moon unknown\naction for unknown: refuse"
    },
    "task": "Set {{v:contexts}} to [{{s:\"the sun\"}}, {{s:\"the volcano\"}}] and {{v:states}} to [{{s:\"known\"}}, {{s:\"unknown\"}}], then make a table with the contexts and states. Print the table and {{s:\"action for unknown: refuse\"}} to show {{out:context state\\nthe sun known\\nthe volcano unknown\\naction for unknown: refuse}}.",
    "expected": "context state\nthe sun known\nthe volcano unknown\naction for unknown: refuse",
    "hint": "Use columns context and state with two rows.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*action for unknown/,
      "message": "Use columns context and state with two rows."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "keep the data small",
    "ref": {
      "title": "small data",
      "text": "This unit uses a fixed mini text. The model can only cover the contexts in that text.",
      "code": "text = \"the cat sat . the dog ran .\"\ntokens = text.split()\ncontexts = [tokens[main_leaflet] + \" \" + tokens[main_leaflet + 1] for main_leaflet in range(len(tokens) - 1)]\nmain_digest = pd.DataFrame({\"context\": contexts})\nprint(main_digest.to_string(index=False))",
      "line": "This unit uses a fixed mini text"
    },
    "lesson": {
      "lead": "The mini text is small on purpose. It shows the machine without a download or a network.",
      "steps": [
        "Set a fixed mini text.",
        "Split it and make the neighbouring contexts.",
        "Print the context table and the number of contexts."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat . the dog ran .\"\ntokens = text.split()\ncontexts = [tokens[main_booklet] + \" \" + tokens[main_booklet + 1] for main_booklet in range(len(tokens) - 1)]\nmain_pamphlet = pd.DataFrame({\"context\": contexts})\nprint(main_pamphlet.to_string(index=False))\nprint(\"context count:\", len(contexts))",
      "tip": "Every context comes from the mini text. A context outside the table is outside the model.",
      "output": "context\nthe cat\ncat sat\n  sat .\n  . the\nthe dog\ndog ran\n  ran .\ncontext count: 7"
    },
    "task": "Set {{v:cue}} to {{s:\"the sun rose . the moon set .\"}}. Split it into tokens and build all neighbouring context pairs with a list comprehension. Print the context table and its count to show {{out:context\\nthe sun\\nsun rose\\nrose .\\n. the\\nthe moon\\nmoon set\\nset .\\ncontext count: 7}}.",
    "expected": "context\nthe sun\nsun rose\nrose .\n. the\nthe moon\nmoon set\nset .\ncontext count: 7",
    "hint": "Join tokens[i] and tokens[i + 1] for every i up to len(tokens) - 2.",
    "require": {
      "re": /\.split\s*\(\s*\)[\s\S]*len\s*\(\s*tokens\s*\)\s*-\s*1[\s\S]*context count/,
      "message": "Join tokens[i] and tokens[i + 1] for every i up to len(tokens) - 2."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your questions and refusal",
    "intro": "No new words. Pick known lines and questions, mark which are inside and print a refusal.",
    "task": "Pick two known lines for your mini text and two questions, at least one of which is outside your known lines. Build a {{fn:pd.DataFrame}} with question, in data and reason columns: mark a question in data when it appears inside a known line, with {{s:\"inside the mini text\"}}, otherwise not in data with {{s:\"outside the mini text\"}}. Print the table, the count of refused questions as {{s:\"refused:\"}}, and a refusal line for the first outside question.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*outside the mini text)(?=[\s\S]*refus)/,
      "message": "Build a question table with pd.DataFrame, check each question inside a known line, and print the refused count and refusal line."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "build a mini text",
    "ref": {
      "title": "mini text",
      "text": "The mini machine starts with a fixed text. Split it into tokens and build the vocabulary.",
      "code": "text = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\nvocab = sorted(set(tokens))\nraw_cue = pd.DataFrame({\"token\": tokens})\nprint(\"vocab:\", vocab)",
      "line": "The mini machine starts with a fixed text"
    },
    "lesson": {
      "lead": "The mini text is the whole world for this machine. No download and no network are needed.",
      "steps": [
        "Set the fixed mini text.",
        "Split it into tokens and build the sorted vocabulary.",
        "Print the token table, the vocabulary and its size."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\nvocab = sorted(set(tokens))\nraw_prompt = pd.DataFrame({\"token\": tokens})\nprint(raw_prompt.to_string(index=False))\nprint(\"vocab:\", vocab)\nprint(\"vocab size:\", len(vocab))",
      "tip": "The full stop is its own token. That makes the stop rule easy to see later.",
      "output": "token\n  the\n  cat\n  sat\n   on\n  the\n  mat\n    .\n  the\n  cat\n  ran\n   to\n  the\n door\n    .\n  the\n  dog\n  sat\n   on\n  the\n  mat\n    .\n  the\n  dog\n  ran\n   to\n  the\n door\n    .\nvocab: ['.', 'cat', 'dog', 'door', 'mat', 'on', 'ran', 'sat', 'the', 'to']\nvocab size: 10"
    },
    "task": "Set {{v:clue}} to {{s:\"the sun rose in the east . the sun set in the west .\"}}. Split it into tokens, build the sorted vocabulary and a token table. Print the table, the token count and the vocabulary size to show {{out:token\\nthe\\nsun\\nrose\\nin\\nthe\\neast\\n.\\nthe\\nsun\\nset\\nin\\nthe\\nwest\\n.\\ntoken count: 14\\nvocab size: 8}}.",
    "expected": "token\nthe\nsun\nrose\nin\nthe\neast\n.\nthe\nsun\nset\nin\nthe\nwest\n.\ntoken count: 14\nvocab size: 8",
    "hint": "Use clue.split(), sorted(set(tokens)) and a one-column DataFrame.",
    "require": {
      "re": /\.split\s*\(\s*\)[\s\S]*sorted\s*\(\s*set\s*\(\s*tokens\s*\)\s*\)[\s\S]*token count[\s\S]*vocab size/,
      "message": "Use clue.split(), sorted(set(tokens)) and a one-column DataFrame."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "count what follows",
    "ref": {
      "title": "follow counts",
      "text": "A follow count says how often a token comes after a context. The context here is the two tokens before the next one.",
      "code": "tokens = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\".split()\nrows = []\nfor raw_snippet in range(1, len(tokens) - 1):\n    rows.append((tokens[raw_snippet - 1] + \" \" + tokens[raw_snippet], tokens[raw_snippet + 1]))\nraw_sentence = pd.DataFrame(rows, columns=[\"context\", \"next\"])\ncounts = raw_sentence.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")",
      "line": "A follow count says how often a token comes after a context"
    },
    "lesson": {
      "lead": "The follow counts are the model's memory. They come from the mini text, not from a pretrained model.",
      "steps": [
        "Split the mini text into tokens.",
        "Make a context from each pair of tokens and record the next token.",
        "Group the rows and count each context/next pair."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\nrows = []\nfor raw_clue in range(1, len(tokens) - 1):\n    rows.append((tokens[raw_clue - 1] + \" \" + tokens[raw_clue], tokens[raw_clue + 1]))\nraw_phrase = pd.DataFrame(rows, columns=[\"context\", \"next\"])\ncounts = raw_phrase.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nprint(counts.to_string(index=False))\nprint(\"contexts:\", counts[\"context\"].nunique())",
      "tip": "The table has one row per context and next token. A count of 2 means that pair happened twice.",
      "output": " context next  count\n   . the  cat      1\n   . the  dog      2\n cat ran   to      1\n cat sat   on      1\n dog ran   to      1\n dog sat   on      1\n  door .  the      1\n   mat .  the      2\n  on the  mat      2\n  ran to  the      2\n  sat on  the      2\n the cat  ran      1\n the cat  sat      1\n the dog  ran      1\n the dog  sat      1\nthe door    .      2\n the mat    .      2\n  to the door      2\ncontexts: 15"
    },
    "task": "Set {{v:text}} to {{s:\"the sun rose in the east . the sun set in the west .\"}}. Split it, build every context/next row, and count equal pairs with {{fn:groupby}} and {{fn:size}}. Print the count table to show {{out:context next count\\n. the sun 1\\neast . the 1\\nin the east 1\\nin the west 1\\nrose in the 1\\nset in the 1\\nsun rose in 1\\nsun set in 1\\nthe east . 1\\nthe sun rose 1\\nthe sun set 1\\nthe west . 1}}.",
    "expected": "context next count\n. the sun 1\neast . the 1\nin the east 1\nin the west 1\nrose in the 1\nset in the 1\nsun rose in 1\nsun set in 1\nthe east . 1\nthe sun rose 1\nthe sun set 1\nthe west . 1",
    "hint": "Use rows from tokens[i - 1] and tokens[i] as context, with tokens[i + 1] as next.",
    "require": {
      "re": /groupby[\s\S]*size\(\)[\s\S]*count/,
      "message": "Use rows from tokens[i - 1] and tokens[i] as context, with tokens[i + 1] as next."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "turn counts into scores",
    "ref": {
      "title": "counts to probability",
      "text": "For one context, divide each next-token count by the total. The shares are the probabilities, and they add to one.",
      "code": "sub = counts[counts[\"context\"] == \"the cat\"]\nprobs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\nraw_bulletin = pd.DataFrame({\"count\": sub.set_index(\"next\")[\"count\"], \"prob\": probs.round(3)})",
      "line": "For one context, divide each next-token count by the total"
    },
    "lesson": {
      "lead": "The probability is the share of the context. A count of 1 out of 2 gives 0.5.",
      "steps": [
        "Take the rows for the context \"the cat\".",
        "Divide each count by the total count.",
        "Print the count/probability table and the probability sum."
      ],
      "code": "import pandas as pd\nraw_script = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = raw_script.split()\nrows = [(tokens[raw_draft - 1] + \" \" + tokens[raw_draft], tokens[raw_draft + 1]) for raw_draft in range(1, len(tokens) - 1)]\nraw_note = pd.DataFrame(rows, columns=[\"context\", \"next\"])\ncounts = raw_note.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nsub = counts[counts[\"context\"] == \"the cat\"]\nprobs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\ntable = pd.DataFrame({\"count\": sub.set_index(\"next\")[\"count\"], \"prob\": probs.round(3)})\nprint(table.to_string())\nprint(\"prob sum:\", round(probs.sum(), 3))",
      "tip": "The two next tokens each have a count of 1, so each probability is 0.5. They add to 1.",
      "output": "      count  prob\nnext             \nran       1   0.5\nsat       1   0.5\nprob sum: 1.0"
    },
    "task": "Set {{v:context}} to {{s:\"the sun\"}} and make a follow table with {{v:counts}} = {rose: 1, set: 3}. Turn the counts into probabilities of the context total, then print the table, the total and the probability sum to show {{out:context next count prob\\nthe sun rose 1 0.25\\nthe sun set 3 0.75\\ntotal: 4\\nprob sum: 1.0}}.",
    "expected": "context next count prob\nthe sun rose 1 0.25\nthe sun set 3 0.75\ntotal: 4\nprob sum: 1.0",
    "hint": "Divide each count by df[\"count\"].sum(), round to three places, and put it in a prob column.",
    "require": {
      "re": /\.sum\(\)[\s\S]*prob sum/,
      "message": "Divide each count by df[\"count\"].sum(), round to three places, and put it in a prob column."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "pick with a fixed seed",
    "ref": {
      "title": "seeded pick",
      "text": "A pick from the probabilities uses a number between 0 and 1. A fixed seed makes that number the same on every run.",
      "code": "seed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint(\"seed:\", seed, \"u:\", round(u, 3), \"pick:\", pick)",
      "line": "A pick from the probabilities uses a number between 0 and 1"
    },
    "lesson": {
      "lead": "The seed is a fixed number in the code. It makes the pick repeatable, so the lesson output is stable.",
      "steps": [
        "Use the probabilities for the cat context.",
        "Make a fixed seed and a number u between 0 and 1.",
        "Walk the cumulative probabilities and pick the first token that reaches u."
      ],
      "code": "import pandas as pd\nraw_story = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = raw_story.split()\nraw_fable = [(tokens[raw_poem - 1] + \" \" + tokens[raw_poem], tokens[raw_poem + 1]) for raw_poem in range(1, len(tokens) - 1)]\nraw_verse = pd.DataFrame(raw_fable, columns=[\"context\", \"next\"])\nraw_lyric = raw_verse.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nsub = raw_lyric[raw_lyric[\"context\"] == \"the cat\"]\nprobs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\nseed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint(\"seed:\", seed, \"u:\", round(u, 3))\nprint(\"pick:\", pick)",
      "tip": "The pick is not the top token by a special rule. It is the token whose cumulative share covers u.",
      "output": "seed: 7 u: 0.49\npick: ran"
    },
    "task": "Make probabilities {{n:0.6}} for {{s:\"sun\"}}, {{n:0.3}} for {{s:\"rain\"}} and {{n:0.1}} for {{s:\"snow\"}}. Use seed {{n:5}} and a seeded number to pick the first cumulative probability that reaches it. Print the seed, the rounded number and the pick to show {{out:seed: 5 u: 0.411\\npick: sun}}.",
    "expected": "seed: 5 u: 0.411\npick: sun",
    "hint": "Use the same formula u = ((seed * 9301 + 49297) % 233280) / 233280 and select from cumsum.",
    "require": {
      "re": /pd\.Series[\s\S]*\.cumsum\s*\(\s*\)[\s\S]*pick\s*=[\s\S]*seed[\s\S]*print\s*\(/,
      "message": "Use the same formula u = ((seed * 9301 + 49297) % 233280) / 233280 and select from cumsum."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "stop at a full stop",
    "ref": {
      "title": "stop rule",
      "text": "A line is built one token at a time. After each pick, add the token to the context.",
      "code": "line = \"the cat\".split()\nfor step in range(8):\n    context = \" \".join(line[-2:])\n    sub = counts[counts[\"context\"] == context]\n    if sub.empty:\n        break\n    probs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n    pick = probs.idxmax()\n    line.append(pick)\n    if pick == \".\":\n        break\nprint(\"line:\", \" \".join(line))",
      "line": "A line is built one token at a time"
    },
    "lesson": {
      "lead": "The stop rule is simple: stop when the next token is a full stop. The line stays short.",
      "steps": [
        "Start with the context \"the cat\".",
        "Pick the top next token and add it to the line.",
        "Stop when the token is a full stop, then print the line."
      ],
      "code": "import pandas as pd\nraw_volume = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = raw_volume.split()\nraw_booklet = [(tokens[raw_pamphlet - 1] + \" \" + tokens[raw_pamphlet], tokens[raw_pamphlet + 1]) for raw_pamphlet in range(1, len(tokens) - 1)]\nraw_leaflet = pd.DataFrame(raw_booklet, columns=[\"context\", \"next\"])\nnext_prompt = raw_leaflet.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nline = \"the cat\".split()\nfor step in range(8):\n    context = \" \".join(line[-2:])\n    sub = next_prompt[next_prompt[\"context\"] == context]\n    if sub.empty:\n        break\n    probs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n    pick = probs.idxmax()\n    line.append(pick)\n    if pick == \".\":\n        break\nprint(\"line:\", \" \".join(line))\nprint(\"tokens:\", len(line))",
      "tip": "The loop has a hard limit of 8 steps, so it cannot run forever. The full stop stops it sooner.",
      "output": "line: the cat ran to the door .\ntokens: 7"
    },
    "task": "Set {{v:picks}} to [{{s:\"crimson\"}}, {{s:\"fish\"}}, {{s:\"swam\"}}, {{s:\".\"}}] and {{v:probs}} to [{{n:1.0}}, {{n:1.0}}, {{n:0.5}}, {{n:0.9}}]. Add each pick to a line and stop after the full stop. Print each added token and the final line to show {{out:add: crimson prob: 1.0\\nadd: fish prob: 1.0\\nadd: swam prob: 0.5\\nadd: . prob: 0.9\\nline: crimson fish swam .}}.",
    "expected": "add: crimson prob: 1.0\nadd: fish prob: 1.0\nadd: swam prob: 0.5\nadd: . prob: 0.9\nline: crimson fish swam .",
    "hint": "Loop with range over the picks, append each token, print it, and break when the token is a full stop.",
    "require": {
      "re": /range\(len\(picks\)\)[\s\S]*break[\s\S]*line:/,
      "message": "Loop with range over the picks, append each token, print it, and break when the token is a full stop."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your follow-count pick",
    "intro": "No new words. Pick a context and next tokens with counts, then take the top pick.",
    "task": "Pick a context phrase and three next tokens with counts you choose, for example {{s:\"the cat\"}} with {{s:\"sat\"}} at {{n:3}}. Build a follow-count table using {{fn:pd.DataFrame}}, pick the next token with the largest count using {{fn:idxmax}}, and print the table, the pick and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*idxmax\s*\()/,
      "message": "Build a follow-count DataFrame and pick the next token with idxmax()."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "per-token probabilities",
    "ref": {
      "title": "per-token probability",
      "text": "Each token in a line has a probability. The probability says how likely that token was after the tokens before it.",
      "code": "next_tale = [(\"the\", 1.0), (\"cat\", 1.0), (\"sat\", 0.5), (\"on\", 1.0), (\"the\", 1.0), (\"mat\", 1.0), (\".\", 1.0)]\nnext_script = pd.DataFrame(next_tale, columns=[\"token\", \"prob\"])\nprint(next_script.to_string(index=False))",
      "line": "Each token in a line has a probability"
    },
    "lesson": {
      "lead": "The line is a chain of small choices. Each choice has its own probability.",
      "steps": [
        "Make a table of tokens and their probabilities.",
        "Print the table.",
        "Print the smallest probability and the mean probability."
      ],
      "code": "import pandas as pd\nnext_snippet = [(\"the\", 1.0), (\"cat\", 1.0), (\"sat\", 0.5), (\"on\", 1.0), (\"the\", 1.0), (\"mat\", 1.0), (\".\", 1.0)]\nnext_sentence = pd.DataFrame(next_snippet, columns=[\"token\", \"prob\"])\nprint(next_sentence.to_string(index=False))\nprint(\"min:\", next_sentence[\"prob\"].min(), \"mean:\", round(next_sentence[\"prob\"].mean(), 3))",
      "tip": "A probability of 1.0 means the model saw only one possible next token in its data. 0.5 means two choices.",
      "output": "token  prob\n  the   1.0\n  cat   1.0\n  sat   0.5\n   on   1.0\n  the   1.0\n  mat   1.0\n    .   1.0\nmin: 0.5 mean: 0.929"
    },
    "task": "Set {{v:tokens}} to [{{s:\"the\"}}, {{s:\"cat\"}}, {{s:\"sat\"}}, {{s:\".\"}}] and {{v:probs}} to [{{n:1.0}}, {{n:1.0}}, {{n:0.5}}, {{n:1.0}}], then make a per-token table. Print the table, the minimum probability and the rounded mean probability to show {{out:token prob\\nthe 1.0\\ncat 1.0\\nsat 0.5\\n. 1.0\\nmin: 0.5\\nmean: 0.875}}.",
    "expected": "token prob\nthe 1.0\ncat 1.0\nsat 0.5\n. 1.0\nmin: 0.5\nmean: 0.875",
    "hint": "Use columns token and prob, then df[\"prob\"].min() and df[\"prob\"].mean().",
    "require": {
      "re": /pd\.DataFrame[\s\S]*min\s*\([\s\S]*mean\s*\(/,
      "message": "Use columns token and prob, then df[\"prob\"].min() and df[\"prob\"].mean()."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "read the line",
    "ref": {
      "title": "line score",
      "text": "The product of the per-token probabilities is the chance of the whole line. The mean is the average chance per token.",
      "code": "probs = pd.Series([1.0, 1.0, 0.5, 1.0])\nproduct = probs.prod()\nmean = probs.mean()\nnext_memo = pd.DataFrame({\"prob\": probs, \"step\": range(1, len(probs) + 1)})",
      "line": "The product of the per-token probabilities is the chance of the whole line"
    },
    "lesson": {
      "lead": "A long line with many small probabilities has a very small product. The mean is easier to read.",
      "steps": [
        "Make a probability Series for four tokens.",
        "Compute the product and the mean.",
        "Print the table, the product and the mean."
      ],
      "code": "import pandas as pd\nprobs = pd.Series([1.0, 1.0, 0.5, 1.0])\nproduct = probs.prod()\nmean = probs.mean()\nnext_note = pd.DataFrame({\"step\": range(1, len(probs) + 1), \"prob\": probs})\nprint(next_note.to_string(index=False))\nprint(\"product:\", round(product, 3))\nprint(\"mean:\", round(mean, 3))",
      "tip": "The product is 0.5 because one token had a 0.5 chance. The mean is 0.875.",
      "output": " step  prob\n    1   1.0\n    2   1.0\n    3   0.5\n    4   1.0\nproduct: 0.5\nmean: 0.875"
    },
    "task": "Make {{v:probs}} as a probability Series with values {{n:1.0}}, {{n:1.0}}, {{n:0.5}} and {{n:1.0}}. Build a step table from one to four, then print the table, the rounded product and the rounded mean to show {{out:step prob\\n1 1.0\\n2 1.0\\n3 0.5\\n4 1.0\\nproduct: 0.5\\nmean: 0.875}}.",
    "expected": "step prob\n1 1.0\n2 1.0\n3 0.5\n4 1.0\nproduct: 0.5\nmean: 0.875",
    "hint": "Use probs.prod() and probs.mean(), and range(1, len(probs) + 1) for the step numbers.",
    "require": {
      "re": /\.prod\(\)[\s\S]*\.mean\(\)[\s\S]*product/,
      "message": "Use probs.prod() and probs.mean(), and range(1, len(probs) + 1) for the step numbers."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "the data sets the limit",
    "ref": {
      "title": "seen contexts",
      "text": "The mini machine can only follow contexts it has seen. A context outside the mini text has no next-token row.",
      "code": "next_story = [(\"the cat\", \"known\"), (\"the dog\", \"known\"), (\"the moon\", \"unknown\")]\nnext_fable = pd.DataFrame(next_story, columns=[\"context\", \"state\"])\nprint(next_fable.to_string(index=False))",
      "line": "The mini machine can only follow contexts it has seen"
    },
    "lesson": {
      "lead": "The limit is the data, not the code. More text would add more contexts.",
      "steps": [
        "Make a table with two known contexts and one unknown context.",
        "Print the table.",
        "Print the known and unknown counts and the limit."
      ],
      "code": "import pandas as pd\nnext_message = [(\"the cat\", \"known\"), (\"the dog\", \"known\"), (\"the moon\", \"unknown\")]\nnext_dispatch = pd.DataFrame(next_message, columns=[\"context\", \"state\"])\nprint(next_dispatch.to_string(index=False))\nprint(\"known:\", (next_dispatch[\"state\"] == \"known\").sum())\nprint(\"unknown:\", (next_dispatch[\"state\"] == \"unknown\").sum())\nprint(\"data sets the limit: True\")",
      "tip": "The moon is outside the mini text. The machine has no row for it, so it cannot score a next token.",
      "output": " context   state\n the cat   known\n the dog   known\nthe moon unknown\nknown: 2\nunknown: 1\ndata sets the limit: True"
    },
    "task": "Set {{v:contexts}} to [{{s:\"the sun\"}}, {{s:\"the moon\"}}, {{s:\"the volcano\"}}] and {{v:states}} to [{{s:\"known\"}}, {{s:\"known\"}}, {{s:\"unknown\"}}], then make a table with the contexts and states. Print the table, the known count and the unknown count to show {{out:context state\\nthe sun known\\nthe moon known\\nthe volcano unknown\\nknown: 2\\nunknown: 1}}.",
    "expected": "context state\nthe sun known\nthe moon known\nthe volcano unknown\nknown: 2\nunknown: 1",
    "hint": "Use columns context and state, then compare each count with (df[\"state\"] == \"known\").sum().",
    "require": {
      "re": /pd\.DataFrame[\s\S]*known[\s\S]*unknown/,
      "message": "Use columns context and state, then compare each count with (df[\"state\"] == \"known\").sum()."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "a prompt steers the line",
    "ref": {
      "title": "prompt steer",
      "text": "A prompt changes the context. A different context can lead to a different next token, so the prompt steers the line.",
      "code": "next_chorus = [(\"the cat sat\", \"on\"), (\"the cat ran\", \"to\")]\nnext_refrain = pd.DataFrame(next_chorus, columns=[\"prompt\", \"next\"])\nprint(next_refrain.to_string(index=False))",
      "line": "A prompt changes the context"
    },
    "lesson": {
      "lead": "The prompt is not a command. It is extra context, and the context changes the scores.",
      "steps": [
        "Make a table with two prompts and their top next token.",
        "Print the table.",
        "Print that the prompt steers the line."
      ],
      "code": "import pandas as pd\nnext_verse = [(\"the cat sat\", \"on\"), (\"the cat ran\", \"to\")]\nnext_stanza = pd.DataFrame(next_verse, columns=[\"prompt\", \"next\"])\nprint(next_stanza.to_string(index=False))\nprint(\"prompt steers: True\")",
      "tip": "The words sat and ran lead to different next tokens. The prompt chose which context the model sees.",
      "output": "     prompt next\nthe cat sat   on\nthe cat ran   to\nprompt steers: True"
    },
    "task": "Set {{v:prompts}} to [{{s:\"the cat sat\"}}, {{s:\"the cat ran\"}}] and {{v:nexts}} to [{{s:\"on\"}}, {{s:\"to\"}}], then make a table with prompt and next columns. Print the table and {{s:\"prompt steers: true\"}} to show {{out:prompt next\\nthe cat sat on\\nthe cat ran to\\nprompt steers: true}}.",
    "expected": "prompt next\nthe cat sat on\nthe cat ran to\nprompt steers: true",
    "hint": "Use columns prompt and next.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*prompt steers/,
      "message": "Use columns prompt and next."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "report the machine",
    "ref": {
      "title": "report",
      "text": "A short report says what the machine used, what it wrote and how sure it was. Keep the report plain and short.",
      "code": "next_leaflet = [(\"text tokens\", 24), (\"vocab\", 10), (\"line tokens\", 7), (\"mean prob\", 0.929)]\nnext_digest = pd.DataFrame(next_leaflet, columns=[\"part\", \"value\"])\nprint(next_digest.to_string(index=False))",
      "line": "A short report says what the machine used, what it wrote and how sure it was"
    },
    "lesson": {
      "lead": "The report is the bridge between the numbers and a person. It says what happened without hiding the limit.",
      "steps": [
        "Make a table with four report parts.",
        "Print the table.",
        "Print the line and the data limit."
      ],
      "code": "import pandas as pd\nnext_volume = [(\"text tokens\", 24), (\"vocab\", 10), (\"line tokens\", 7), (\"mean prob\", 0.929)]\nnext_booklet = pd.DataFrame(next_volume, columns=[\"part\", \"value\"])\nprint(next_booklet.to_string(index=False))\nprint(\"line: the cat sat on the mat .\")\nprint(\"data limit: the mini text only\")",
      "tip": "The report does not claim more than the machine can do. It names the mini text as the limit.",
      "output": "       part  value\ntext tokens 24.000\n      vocab 10.000\nline tokens  7.000\n  mean prob  0.929\nline: the cat sat on the mat .\ndata limit: the mini text only"
    },
    "task": "Set {{v:values}} to [{{n:18}}, {{n:7}}, {{n:5}}, {{n:0.875}}] for the parts text tokens, vocab, line tokens and mean prob, then make a report table. Print the table, the line {{s:\"the sun rose in the east .\"}} and the data limit line to show {{out:part value\\ntext tokens 18.000\\nvocab 7.000\\nline tokens 5.000\\nmean prob 0.875\\nline: the sun rose in the east .\\ndata limit: the mini text only}}.",
    "expected": "part value\ntext tokens 18.000\nvocab 7.000\nline tokens 5.000\nmean prob 0.875\nline: the sun rose in the east .\ndata limit: the mini text only",
    "hint": "Use columns part and value, then print the two summary lines.",
    "require": {
      "re": /pd\.DataFrame[\s\S]*line:[\s\S]*data limit/,
      "message": "Use columns part and value, then print the two summary lines."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your line probabilities",
    "intro": "No new words. Pick a short line and token probabilities, then print the product and mean.",
    "task": "Pick a short line of at least three tokens and a probability for each token, like {{s:\"the\"}} at {{n:1.0}}, including one probability below one. Print a table of token and probability, the product and mean of the probabilities rounded, the joined line, and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.prod\s*\(\s*\))(?=[\s\S]*join\s*\()/,
      "message": "Use a probability series with .prod() and mean(), then join the tokens into a line."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end piece step 1: mini text",
    "ref": {
      "title": "end piece: mini text",
      "text": "The end piece starts with a fixed mini text. Split it, build the vocabulary and count every context/next pair.",
      "code": "text = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\nvocab = sorted(set(tokens))\nrows = [(tokens[top_excerpt - 1] + \" \" + tokens[top_excerpt], tokens[top_excerpt + 1]) for top_excerpt in range(1, len(tokens) - 1)]\ntop_snippet = pd.DataFrame(rows, columns=[\"context\", \"next\"])\ncounts = top_snippet.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")",
      "line": "The end piece starts with a fixed mini text"
    },
    "lesson": {
      "lead": "The mini text is the only data. The vocabulary and the follow counts both come from it.",
      "steps": [
        "Set the fixed mini text.",
        "Split it, build the vocabulary and make the context/next rows.",
        "Group the rows and print the follow-count table and the vocabulary size."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\nvocab = sorted(set(tokens))\nrows = [(tokens[top_cue - 1] + \" \" + tokens[top_cue], tokens[top_cue + 1]) for top_cue in range(1, len(tokens) - 1)]\ntop_clue = pd.DataFrame(rows, columns=[\"context\", \"next\"])\ncounts = top_clue.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nprint(counts.to_string(index=False))\nprint(\"vocab size:\", len(vocab))",
      "tip": "The full stop is a token, so the stop rule can find it later.",
      "output": " context next  count\n   . the  cat      1\n   . the  dog      2\n cat ran   to      1\n cat sat   on      1\n dog ran   to      1\n dog sat   on      1\n  door .  the      1\n   mat .  the      2\n  on the  mat      2\n  ran to  the      2\n  sat on  the      2\n the cat  ran      1\n the cat  sat      1\n the dog  ran      1\n the dog  sat      1\nthe door    .      2\n the mat    .      2\n  to the door      2\nvocab size: 10"
    },
    "task": "Set {{v:text}} to {{s:\"the sun rose in the east . the sun set in the west .\"}}. Split it, build the vocabulary and count equal context/next pairs. Print the count table, the token count and the vocabulary size to show {{out:context next count\\n. the sun 1\\neast . the 1\\nin the east 1\\nin the west 1\\nrose in the 1\\nset in the 1\\nsun rose in 1\\nsun set in 1\\nthe east . 1\\nthe sun rose 1\\nthe sun set 1\\nthe west . 1\\ntoken count: 14\\nvocab size: 8}}.",
    "expected": "context next count\n. the sun 1\neast . the 1\nin the east 1\nin the west 1\nrose in the 1\nset in the 1\nsun rose in 1\nsun set in 1\nthe east . 1\nthe sun rose 1\nthe sun set 1\nthe west . 1\ntoken count: 14\nvocab size: 8",
    "hint": "Build context from tokens[i - 1] and tokens[i], next from tokens[i + 1], then groupby and size.",
    "require": {
      "re": /groupby[\s\S]*size\(\)[\s\S]*vocab size/,
      "message": "Build context from tokens[i - 1] and tokens[i], next from tokens[i + 1], then groupby and size."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end piece step 2: write a line",
    "ref": {
      "title": "end piece: write",
      "text": "Start with \"the cat\". Pick a next token with a fixed seed, add it to the line, and stop when the token is a full stop.",
      "code": "line = \"the cat\".split()\nprobs_list = []\nfor step in range(8):\n    context = \" \".join(line[-2:])\n    sub = counts[counts[\"context\"] == context]\n    if sub.empty:\n        break\n    probs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n    seed = 7 + step\n    top_fable = ((seed * 9301 + 49297) % 233280) / 233280\n    pick = probs.cumsum()[probs.cumsum() >= top_fable].index[0]\n    line.append(pick)\n    probs_list.append(round(float(probs[pick]), 3))\n    if pick == \".\":\n        break",
      "line": "Start with \"the cat\""
    },
    "lesson": {
      "lead": "The line is built one token at a time. The fixed seed makes the same line on every run.",
      "steps": [
        "Start with the context \"the cat\".",
        "Pick each next token with a fixed seed and add it to the line.",
        "Stop at the full stop and print the line and its probabilities."
      ],
      "code": "import pandas as pd\ntext = \"the cat sat on the mat . the cat ran to the door . the dog sat on the mat . the dog ran to the door .\"\ntokens = text.split()\ntop_tale = [(tokens[top_script - 1] + \" \" + tokens[top_script], tokens[top_script + 1]) for top_script in range(1, len(tokens) - 1)]\ntop_draft = pd.DataFrame(top_tale, columns=[\"context\", \"next\"])\ntop_memo = top_draft.groupby([\"context\", \"next\"]).size().reset_index(name=\"count\")\nline = \"the cat\".split()\nprobs_list = []\nfor step in range(8):\n    context = \" \".join(line[-2:])\n    sub = top_memo[top_memo[\"context\"] == context]\n    if sub.empty:\n        break\n    probs = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n    seed = 7 + step\n    top_bulletin = ((seed * 9301 + 49297) % 233280) / 233280\n    cum = probs.cumsum()\n    pick = cum[cum >= top_bulletin].index[0]\n    line.append(pick)\n    probs_list.append(round(float(probs[pick]), 3))\n    if pick == \".\":\n        break\nprint(\"line:\", \" \".join(line))\nprint(\"probs:\", probs_list)",
      "tip": "The hard limit of 8 steps keeps the loop safe. The full stop ends the line sooner.",
      "output": "line: the cat ran to the door .\nprobs: [0.5, 1.0, 1.0, 1.0, 1.0]"
    },
    "task": "Set {{v:text}} to {{s:\"the sun rose in the east . the sun set in the west .\"}}. Count follow pairs and build probabilities for the context {{s:\"the sun\"}}. Pick the next token by the largest count and print the choice table, the pick and the compiled line {{s:\"the sun set .\"}} to show {{out:context next count prob\\nthe sun rose 1 0.5\\nthe sun set 1 0.5\\npick: rose\\nline: the sun set .}}.",
    "expected": "context next count prob\nthe sun rose 1 0.5\nthe sun set 1 0.5\npick: rose\nline: the sun set .",
    "hint": "Filter counts for context the sun, divide count by the total, then use idxmax for the pick.",
    "require": {
      "re": /groupby[\s\S]*idxmax[\s\S]*line:/,
      "message": "Filter counts for context the sun, divide count by the total, then use idxmax for the pick."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end piece step 3: report",
    "ref": {
      "title": "end piece: report",
      "text": "The report says the line, the per-token probabilities, the mean and the data limit. It also says whether a person would accept the line.",
      "code": "probs = pd.Series(probs_list)\ntop_verse = pd.DataFrame({\"token\": line[2:], \"prob\": probs})\nprint(\"line:\", \" \".join(line))\nprint(\"mean:\", round(probs.mean(), 3))\nprint(\"human check: the line follows the mini text: True\")",
      "line": "The report says the line, the per-token probabilities, the mean and the data limit"
    },
    "lesson": {
      "lead": "A report is not just the line. It shows the numbers behind the line and names the limit.",
      "steps": [
        "Use the line and probabilities from step 2.",
        "Make a token/probability table and compute the mean.",
        "Print the line, the table, the mean, the data limit and the human check."
      ],
      "code": "import pandas as pd\nline = \"the cat sat on the mat .\".split()\nprobs_list = [0.5, 1.0, 1.0, 1.0, 1.0]\nprobs = pd.Series(probs_list)\ntop_poem = pd.DataFrame({\"token\": line[2:], \"prob\": probs})\nprint(top_poem.to_string(index=False))\nprint(\"line:\", \" \".join(line))\nprint(\"mean:\", round(probs.mean(), 3))\nprint(\"data limit: the mini text only\")\nprint(\"human check: the line follows the mini text: True\")",
      "tip": "The line is short and follows the mini text. The report says that, and it also says the data limit.",
      "output": "token  prob\n  sat   0.5\n   on   1.0\n  the   1.0\n  mat   1.0\n    .   1.0\nline: the cat sat on the mat .\nmean: 0.9\ndata limit: the mini text only\nhuman check: the line follows the mini text: True"
    },
    "task": "Set {{v:line}} to {{s:\"the sun set in the west .\"}} split into tokens and {{v:probs_list}} to [{{n:0.9}}, {{n:1.0}}, {{n:1.0}}, {{n:1.0}}, {{n:1.0}}]. Print the token and probability table for the picked tokens after the prompt, the full line, the rounded mean probability and the data limit line to show {{out:token prob\\nset 0.9\\nin 1.0\\nthe 1.0\\nwest 1.0\\n. 1.0\\nline: the sun set in the west .\\nmean: 0.98\\ndata limit: the mini text only}}.",
    "expected": "token prob\nset 0.9\nin 1.0\nthe 1.0\nwest 1.0\n. 1.0\nline: the sun set in the west .\nmean: 0.98\ndata limit: the mini text only",
    "hint": "The table tokens are line[2:] and they match the five probabilities; use pd.Series(probs_list).mean() for the mean.",
    "require": {
      "re": /probs_list[\s\S]*mean[\s\S]*data limit/,
      "message": "The table tokens are line[2:] and they match the five probabilities; use pd.Series(probs_list).mean() for the mean."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "your mini text one line",
    "intro": "No new words. Pick a mini text and prompt, build follow counts and generate one line.",
    "task": "Pick a mini text with at least two short sentences and a prompt phrase from that text. Count follow pairs from the text with {{fn:df.groupby}}, generate a short line from the last word of your prompt by taking the largest count at each step with {{fn:idxmax}} until a full stop, then print the token probability table for the picked tokens, the line, the mean probability, the data limit {{s:\"the mini text only\"}} and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*groupby\s*\()(?=[\s\S]*idxmax\s*\()/,
      "message": "Split your mini text, build follow counts with groupby, and pick each next token with idxmax() until a full stop."
    },
    "open": true
  }
];
