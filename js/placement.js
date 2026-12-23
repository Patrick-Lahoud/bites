// Placement ladder: a short adaptive test that finds a learner's starting unit.
// Each rung has two tasks from the same unit. One pass climbs; two misses step down.

import { PLACEMENT_LOGIC } from "./logic-cases.js?v=224";
import { logicCasesFor } from "./course-meta.js?v=224";
import { tr } from "./i18n.js?v=224";

export const EXPERIENCE_OPTIONS = [
  { id: "new", label: "I'm new to Python", note: "Start with the first steps.", rungs: [1, 2, 4, 6] },
  { id: "basics", label: "I know the basics", note: "Variables, loops and functions.", rungs: [2, 6, 10, 14] },
  { id: "comfortable", label: "I'm comfortable", note: "Files, classes and errors.", rungs: [8, 12, 16, 20] },
  { id: "data", label: "I've done some data and ML work", note: "Start near the first ML model.", rungs: [16, 23, 30, 37] }
];

const RUNG_IDS = { 1: "basics", 2: "intermediate", 4: "objects", 6: "projects", 8: "files", 10: "numpy", 12: "projects-two", 14: "statistics", 16: "ml", 20: "apis-json", 23: "classes", 30: "projects-five", 37: "vector-search" };

export const PLACEMENT_FIRST = {
  "basics": {
    task: "Make a list called nums with the numbers 4, 8 and 2. Loop over the list and print each number times 2. Then print the sum of the list.",
    expected: "8\n16\n4\n14\n",
    require: { re: new RegExp("for\\s+\\w+\\s+in\\s+nums"), message: "Loop over the list of numbers." }
  },
  "intermediate": {
    task: "Make a list words = [\"mash\", \"roast\", \"soup\"]. Print the list from last to first using slicing, then print the longest word, then print 17 // 5.",
    expected: "['soup', 'roast', 'mash']\nroast\n3\n",
    require: { re: new RegExp("\\[::-1\\]"), message: "Use slicing to reverse the list." }
  },
  "objects": {
    task: "Make a class Basket with __init__(self) that sets self.items = []. Add a method add(self, item) that appends item. Make one basket, add \"mash\" and \"roast\", then print the items and the count.",
    expected: "['mash', 'roast']\n2\n",
    require: { re: new RegExp("class\\s+Basket|def\\s+add"), message: "Make the Basket class with an add method." }
  },
  "projects": {
    task: "Make a function box(label, count) that returns the label in capitals and the count, like \"MASH x3\". Use labels [\"mash\", \"roast\"] with counts [3, 5]. Print each box, then print the total count.",
    expected: "MASH x3\nROAST x5\n8\n",
    require: { re: new RegExp("def\\s+box"), message: "Make the box function." }
  },
  "files": {
    task: "Write the lines [\"4\", \"9\", \"2\"] to a file called nums.txt, one per line. Read the file back, convert each line to int, and print the count, the total and the biggest number.",
    expected: "3\n15\n9\n",
    require: { re: new RegExp("with\\s+open\\(|\\.strip\\(\\)"), message: "Write and read the file with a with block, and strip the newline." }
  },
  "numpy": {
    task: "Make a NumPy array from [[1, 2, 3], [4, 5, 6]]. Print its shape, the sum of each row, the maximum value, and the array plus 10.",
    expected: "(2, 3)\n[ 6 15]\n6\n[[11 12 13]\n [14 15 16]]\n",
    require: { re: new RegExp("np\\.array|\\.shape|\\.sum\\("), message: "Use a NumPy array, its shape and a row sum." }
  },
  "projects-two": {
    task: "Make a DataFrame with name [\"Ada\", \"Ben\", \"Cy\"] and score [12, 8, 15]. Print the total score, the mean score rounded to 2 decimals, and the names sorted by score from biggest to smallest.",
    expected: "35\n11.67\n['Cy', 'Ada', 'Ben']\n",
    require: { re: new RegExp("pd\\.DataFrame|sort_values|round\\("), message: "Make the DataFrame, sort it and round the mean." }
  },
  "statistics": {
    task: "Use numbers = np.array([3, 5, 5, 7, 10]). Print the mean, the variance (the mean of the squared gaps) and the standard deviation rounded to 2 decimals.",
    expected: "6.0\n5.6\n2.37\n",
    require: { re: new RegExp("np\\.|mean|var|std"), message: "Use NumPy to get the mean, variance and standard deviation." }
  },
  "ml": {
    task: "Use train = [(1, \"low\"), (2, \"low\"), (4, \"high\"), (5, \"high\")] and test = [(1.5, \"low\"), (3, \"low\"), (4.5, \"high\")]. Guess each test point with the label of the nearest train point. Print the guesses, then the accuracy rounded to 2 decimals.",
    expected: "['low', 'low', 'high']\n1.0\n",
    require: { re: new RegExp("min\\(|argmin|abs\\("), message: "Find the nearest train point with min or argmin." }
  },
  "apis-json": {
    task: "Make data = {\"city\": \"York\", \"tags\": [\"tea\", \"cake\"]}. Print json.dumps(data, sort_keys=True), then parse text = '{\"ok\": true, \"count\": 4}' with json.loads and print ok and count.",
    expected: "{\"city\": \"York\", \"tags\": [\"tea\", \"cake\"]}\nTrue\n4\n",
    require: { re: new RegExp("json\\.dumps|json\\.loads"), message: "Use json.dumps to write the dict and json.loads to read the text." }
  },
  "classes": {
    task: "Make a class Bag with __init__(self, name) that keeps name and an empty list items. Add a method put(self, item) that adds item to items. Make a Bag called \"lunch\", put \"mash\" and \"pie\" in it, then print the name, the items and the count.",
    expected: "lunch\n['mash', 'pie']\n2\n",
    require: { re: new RegExp("class\\s+Bag|def\\s+put"), message: "Make the Bag class with a put method." }
  },
  "projects-five": {
    task: "Use train = [1, 2, 3, 4] and test = [3, 5]. Print the train mean. Write mae(prediction, actual) and print the MAE of predicting the train mean on test, and of always predicting 3, each rounded to 2 decimals. Then print which rule is better.",
    expected: "2.5\n1.5\n1.0\npredict 3\n",
    require: { re: new RegExp("def\\s+mae|mean|abs\\("), message: "Write the mae function and compare both rules on test." }
  },
  "vector-search": {
    task: "Use docs = {\"d1\": \"red apple\", \"d2\": \"green apple\", \"d3\": \"red car\"} and query = \"red apple\". Score each doc by how many query words it shares, print each id with its score from best to worst, then print the best id and how many docs scored more than 0.",
    expected: "d1 2\nd2 1\nd3 1\nbest: d1\nhits: 3\n",
    require: { re: new RegExp("set\\(|split\\(|sorted\\("), message: "Split the words, count shared words and sort the scores." }
  }
};

export const PLACEMENT_EXTRA = {
  "basics": {
    task: "Make a list called spuds with the words \"mash\", \"roast\", \"soup\". Loop over the list and print each word in capitals. Then print how many words are in the list.",
    expected: "MASH\nROAST\nSOUP\n3\n",
    require: { re: new RegExp("for\\s+\\w+\\s+in\\s+spuds"), message: "Loop over the list of spuds." }
  },
  "intermediate": {
    task: "Make a list words = [\"mash\", \"roast\", \"mash\"]. Print the list sorted backwards, then print how many times mash appears, then print 17 // 5 and 17 % 5.",
    expected: "['roast', 'mash', 'mash']\n2\n3 2\n",
    require: { re: new RegExp("sorted\\(|//|%"), message: "Use sorted, count, // and %." }
  },
  "objects": {
    task: "Make a class Spud with __init__(self, name, size) that keeps name and size, and a method label(self) that returns the name in capitals and the size, like \"MASH 3\". Make one Spud for mash with size 3, print its label, then print its size.",
    expected: "MASH 3\n3\n",
    require: { re: new RegExp("class\\s+Spud|def\\s+label"), message: "Make the Spud class with a label method." }
  },
  "projects": {
    task: "Make a function share(bill, people) that adds a 10% tip, divides by people, and returns the amount rounded to 2 decimals. Use bill 50 and 4 people. Print the share, then print the total with tip.",
    expected: "13.75\n55.0\n",
    require: { re: new RegExp("def\\s+share|round\\("), message: "Make the share function and round the money." }
  },
  "files": {
    task: "Write the lines [\"mash\", \"roast\"] to a file called spuds.txt, one per line. Read the file back, strip each line, and print each name in capitals. Then print how many lines the file has.",
    expected: "MASH\nROAST\n2\n",
    require: { re: new RegExp("with\\s+open\\(|\\.strip\\(\\)"), message: "Write and read the file with a with block, and strip the newline." }
  },
  "numpy": {
    task: "Make a NumPy array from [1, 2, 3, 4, 5, 6]. Print its shape, the sum of the values greater than 3, and the mean of the whole array.",
    expected: "(6,)\n15\n3.5\n",
    require: { re: new RegExp("np\\.array|\\.shape|\\.mean\\(\\)"), message: "Use a NumPy array, its shape, a mask and the mean." }
  },
  "projects-two": {
    task: "Make orders from {\"item\": [\"mash\", \"roast\", \"mash\"], \"qty\": [2, 4, 1]}. Print the total qty, then print the qty per item sorted by item.",
    expected: "7\n[('mash', 3), ('roast', 4)]\n",
    require: { re: new RegExp("pd\\.DataFrame|groupby\\("), message: "Make the DataFrame and group the quantities by item." }
  },
  "statistics": {
    task: "Use numbers [2, 4, 4, 6, 9]. Print the mean, the median, and the range.",
    expected: "5.0\n4.0\n7\n",
    require: { re: new RegExp("mean|median|max|min"), message: "Use the mean, median and range." }
  },
  "ml": {
    task: "Use points [(1, 2), (2, 4), (3, 6)]. Fit a least squares line. Print the slope, the intercept, and the prediction for x = 4.",
    expected: "2.0\n0.0\n8.0\n",
    require: { re: new RegExp("slope|intercept|mean"), message: "Fit the least squares line and predict." }
  },
  "apis-json": {
    task: "Use response = '{\"city\": \"Leeds\", \"orders\": [{\"qty\": 2}, {\"qty\": 3}]}'. Parse it with json.loads. Print the city, the total qty, and json.dumps of {\"city\": city, \"total\": total}.",
    expected: "Leeds\n5\n{\"city\": \"Leeds\", \"total\": 5}\n",
    require: { re: new RegExp("json\\.loads|json\\.dumps"), message: "Parse the JSON text and write the new dict with json.dumps." }
  },
  "classes": {
    task: "Make a class Account with __init__(self, name, balance=0), deposit(self, amount), and a property value that returns balance. Make an account for \"ann\" with 5, deposit 3, then print the name, balance, and value.",
    expected: "ann 8 8\n",
    require: { re: new RegExp("class\\s+Account|@property|def\\s+deposit"), message: "Make the Account class with a default balance, deposit and a property." }
  },
  "projects-five": {
    task: "Use rows = [2, 4, 6, 8]. Split the first 3 rows into train and the last row into test. Print the train mean, the MAE of the train mean on test, and the MAE of the rule \"predict 5\" on test.",
    expected: "4.0\n4.0\n3.0\n",
    require: { re: new RegExp("train|test|mean|mae"), message: "Split the rows, use the train mean as the baseline, and score both rules on test." }
  },
  "vector-search": {
    task: "Use docs = [[1, 0], [0, 1], [1, 1]] and query = [1, 0]. Write cosine(a, b) with a zero guard. Print the cosine scores rounded to 2 decimals and the best document index.",
    expected: "[1.0, 0.0, 0.71]\n0\n",
    require: { re: new RegExp("def\\s+cosine|sqrt|max\\("), message: "Write cosine with a zero guard, score every document, and pick the best index." }
  },
};

// Real first steps for a learner who is new to Python: print one line of
// text, then print two lines with the two kinds of quotes.
const NEW_BASICS_FIRST = {
  task: "Print {{out:ready, set, turnip!}} using {{fn:print}}.",
  expected: "ready, set, turnip!\n",
  require: { re: new RegExp("print\\s*\\("), message: "Use print() with your text inside the quotes." }
};

const NEW_BASICS_EXTRA = {
  task: "Print {{out:artichoke}} on the first line with double quotes, then print {{out:crunchy}} on the second line with single quotes.",
  expected: "artichoke\ncrunchy\n",
  require: { re: new RegExp("print\\(\\s*\"artichoke\"\\s*\\)"), message: "Print \"artichoke\" with double quotes, then 'crunchy' with single quotes." }
};

// Display text follows the chosen language. Expected output and regex rules stay as they are.
for (const option of EXPERIENCE_OPTIONS) {
  option.label = tr(option.label);
  option.note = tr(option.note);
}
for (const task of [...Object.values(PLACEMENT_FIRST), ...Object.values(PLACEMENT_EXTRA), NEW_BASICS_FIRST, NEW_BASICS_EXTRA]) {
  if (task && typeof task.task === "string") task.task = tr(task.task);
  if (task && task.require && typeof task.require.message === "string") task.require.message = tr(task.require.message);
}

// Hidden logic checks for placement tasks (build 203), keyed by unit id.
for (const [id, task] of Object.entries(PLACEMENT_FIRST)) {
  const logic = logicCasesFor(PLACEMENT_LOGIC, id, "first");
  if (logic && Array.isArray(logic.cases) && logic.cases.length) task.logic = { cases: logic.cases };
}
for (const [id, task] of Object.entries(PLACEMENT_EXTRA)) {
  const logic = logicCasesFor(PLACEMENT_LOGIC, id, "extra");
  if (logic && Array.isArray(logic.cases) && logic.cases.length) task.logic = { cases: logic.cases };
}

export function rungsFor(experienceId) {
  const option = EXPERIENCE_OPTIONS.find((o) => o.id === experienceId);
  return option ? option.rungs : EXPERIENCE_OPTIONS[0].rungs;
}

export function placementTasksForUnit(unit, experienceId) {
  if (experienceId === "new" && unit === 1) return [NEW_BASICS_FIRST, NEW_BASICS_EXTRA];
  const id = RUNG_IDS[unit];
  if (!id) return null;
  return [PLACEMENT_FIRST[id], PLACEMENT_EXTRA[id]];
}

export function startLadder(experienceId) {
  const rungs = rungsFor(experienceId);
  return {
    experience: experienceId,
    rungs,
    current: 0,
    low: -1,
    high: rungs.length,
    attempt: 0,
    step: 1,
    maxSteps: rungs.length + 1,
    done: false,
    placed: 1,
    passed: []
  };
}

export function ladderTask(state) {
  if (!state || state.done) return null;
  const unit = state.rungs[state.current];
  const tasks = placementTasksForUnit(unit, state.experience);
  return { unit, task: tasks[state.attempt] };
}

function finish(state) {
  // For "new", each pass is one small step up, so the last passed rung is the
  // place to start. Other paths climb two rungs at a time and add one unit.
  const last = state.low >= 0 ? state.rungs[state.low] : 1;
  const placed = state.low >= 0 ? Math.min(77, state.experience === "new" ? last : last + 1) : 1;
  return { ...state, done: true, placed };
}

export function ladderResult(state, passed) {
  if (!state || state.done) return state;
  const next = { ...state, passed: [...state.passed] };
  if (passed) {
    next.low = Math.max(next.low, next.current);
    next.passed.push(next.rungs[next.current]);
    next.attempt = 0;
    if (next.experience === "new") {
      if (next.current + 1 < next.high) next.current += 1;
      else return finish(next);
    } else if (next.current + 2 < next.high) next.current += 2;
    else if (next.current + 1 < next.high) next.current += 1;
    else return finish(next);
    next.step += 1;
    return next;
  }
  if (next.attempt === 0) {
    next.attempt = 1;
    next.step += 1;
    return next;
  }
  next.high = next.current;
  next.attempt = 0;
  if (next.low + 1 < next.high) {
    next.current = Math.floor((next.low + next.high) / 2);
    next.step += 1;
    return next;
  }
  return finish(next);
}
