// Build 205 (B-061): hidden logic cases for lm items.
export const SPECS = [
  {
    key: "lm:3",
    cases: [
      { set: { seed: 11 }, label: "seed = 11" },
      { set: { seed: 23 }, label: "seed = 23" }
    ],
    good: [
      'import pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nseed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint("top:", probs.idxmax())\nprint("seed:", seed, "u:", round(u, 3))\nprint("pick:", pick)'
    ],
    bad: [
      {
        name: "hardcodes the shown pick and u",
        code: 'import pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nseed = 7\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint("top:", "sun")\nprint("seed:", 7, "u:", 0.49)\nprint("pick:", "sun")'
      }
    ]
  },
  {
    key: "lm:8",
    cases: [
      { set: { real: "sun" }, label: "real = \"sun\"" },
      { set: { real: "snow" }, label: "real = \"snow\"" }
    ],
    good: [
      'import math\nimport pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nreal = "rain"\nloss = -math.log(probs[real])\ntable = pd.DataFrame({"prob": probs})\nprint(table.to_string())\nprint("real:", real, "prob:", probs[real])\nprint("loss:", round(loss, 3))'
    ],
    bad: [
      {
        name: "uses the real token but prints the shown loss",
        code: 'import math\nimport pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nreal = "rain"\nloss = -math.log(probs[real])\nprint("prob\\nsun 0.6\\nrain 0.3\\nsnow 0.1")\nprint("real: rain prob: 0.3")\nprint("loss: 1.204")'
      }
    ]
  },
  {
    key: "lm:23",
    cases: [
      { set: { cue: "the cat sat . the dog ran ." }, label: "cue the cat sat . the dog ran ." },
      { set: { cue: "one fish two fish red fish ." }, label: "cue one fish two fish red fish ." }
    ],
    good: [
      'import pandas as pd\ncue = "the sun rose . the moon set ."\ntokens = cue.split()\npairs = [tokens[i] + " " + tokens[i + 1] for i in range(len(tokens) - 1)]\ntable = pd.DataFrame({"context": pairs})\nprint(table.to_string(index=False))\nprint("context count:", len(tokens) - 1)'
    ],
    bad: [
      {
        name: "uses the count but prints the shown pairs",
        code: 'import pandas as pd\ncue = "the sun rose . the moon set ."\ntokens = cue.split()\ncount = len(tokens) - 1\nprint("context\\nthe sun\\nsun rose\\nrose .\\n. the\\nthe moon\\nmoon set\\nset .")\nprint("context count:", count)'
      }
    ]
  },
  {
    key: "lm:25",
    cases: [
      { set: { clue: "the cat sat . the cat ran ." }, label: "clue the cat sat . the cat ran ." },
      { set: { clue: "red fish blue fish red fish ." }, label: "clue red fish blue fish red fish ." }
    ],
    good: [
      'import pandas as pd\nclue = "the sun rose in the east . the sun set in the west ."\ntokens = clue.split()\nvocab = sorted(set(tokens))\ntable = pd.DataFrame({"token": tokens})\nprint(table.to_string(index=False))\nprint("token count:", len(tokens))\nprint("vocab size:", len(vocab))'
    ],
    bad: [
      {
        name: "splits but prints the shown table",
        code: 'import pandas as pd\nclue = "the sun rose in the east . the sun set in the west ."\ntokens = clue.split()\nvocab = sorted(set(tokens))\nprint("token\\nthe\\nsun\\nrose\\nin\\nthe\\neast\\n.\\nthe\\nsun\\nset\\nin\\nthe\\nwest\\n.")\nprint("token count:", len(tokens))\nprint("vocab size:", len(vocab))'
      }
    ]
  },
  {
    key: "lm:28",
    cases: [
      { set: { seed: 11 }, label: "seed = 11" },
      { set: { seed: 23 }, label: "seed = 23" }
    ],
    good: [
      'import pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nseed = 5\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint("seed:", seed, "u:", round(u, 3))\nprint("pick:", pick)'
    ],
    bad: [
      {
        name: "hardcodes the shown seed and pick",
        code: 'import pandas as pd\nprobs = pd.Series({"sun": 0.6, "rain": 0.3, "snow": 0.1})\nseed = 5\nu = ((seed * 9301 + 49297) % 233280) / 233280\ncum = probs.cumsum()\npick = cum[cum >= u].index[0]\nprint("seed:", 5, "u:", 0.411)\nprint("pick:", "sun")'
      }
    ]
  },
  {
    key: "lm:19",
    cases: [
      { set: { question: "who built the sea" }, label: "question = \"who built the sea\"" },
      { set: { question: "how old is the sun" }, label: "question = \"how old is the sun\"" }
    ],
    good: [
      'import pandas as pd\nquestion = "who painted the moon"\nknown = "the cat sat"\nmore = "the dog ran"\nin_data = False\ntable = pd.DataFrame({"question": [question], "in data": [in_data]})\nprint(table.to_string(index=False))\nprint("refusal: i do not have that in my small text.")'
    ],
    bad: [
      {
        name: "prints the shown question line",
        code: 'import pandas as pd\nquestion = "who painted the moon"\nknown = "the cat sat"\nmore = "the dog ran"\nin_data = False\ntable = pd.DataFrame({"question": [question], "in data": [in_data]})\nprint("question in data\\nwho painted the moon false")\nprint("refusal: i do not have that in my small text.")'
      }
    ]
  }
];
