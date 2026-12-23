import { tr, localizeItem, localizeMeta, localizeCategories } from "./i18n.js?v=224";

// Compact unit catalog and on-demand loaders.
// App start reads only unit names, tab labels and counts. Item metadata loads
// per unit from js/unit-meta/<id>.js, and lesson content loads from one module
// per unit when that unit opens. Generated from js/bytelette.js.

export const CATEGORIES = [
 {
  "id": "basics",
  "name": "Basics",
  "count": 63,
  "loaded": false,
  "items": null
 },
 {
  "id": "intermediate",
  "name": "Intermediate",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "data",
  "name": "Data",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "objects",
  "name": "Objects",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "practice",
  "name": "Practice",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects",
  "name": "Projects",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "errors",
  "name": "Errors",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "files",
  "name": "Files",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "modules",
  "name": "Modules",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "numpy",
  "name": "NumPy",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "pandas",
  "name": "Pandas",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-two",
  "name": "Projects II",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "charts",
  "name": "Charts",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "statistics",
  "name": "Statistics",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "probability",
  "name": "Probability",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "ml",
  "name": "First ML model",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "more-ml",
  "name": "More ML",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-three",
  "name": "Projects III",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "text-regex",
  "name": "Text and Regex",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "apis-json",
  "name": "APIs and JSON",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "testing",
  "name": "Testing",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "recursion",
  "name": "Recursion",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "classes",
  "name": "Classes",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-four",
  "name": "Projects IV",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "generators",
  "name": "Generators and Big Data",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "features-preparation",
  "name": "Features and Preparation",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "judging-model",
  "name": "Judging a Model",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "trees",
  "name": "Trees and Many Trees",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "shipping",
  "name": "Shipping a Model",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-five",
  "name": "Projects V",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "fast-numpy",
  "name": "Fast NumPy",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "plots-explain",
  "name": "Plots That Explain",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "dates",
  "name": "Working with Dates",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "words",
  "name": "Words as Numbers",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "lm",
  "name": "How a Language Model Works",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-six",
  "name": "Projects VI",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "vector-search",
  "name": "Vector Search",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "images-as-numbers",
  "name": "Images as Numbers",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "caching-memoizing",
  "name": "Caching and Memoizing",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "type-hints",
  "name": "Type Hints",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "files-and-json-deeper",
  "name": "Files and JSON Deeper",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-seven",
  "name": "Projects VII",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "speed-of-code",
  "name": "Speed of Code",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "decorators",
  "name": "Decorators",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "dataclasses",
  "name": "Dataclasses",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "iterators",
  "name": "Iterators",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "sorting",
  "name": "Sorting and Searching",
  "tab": "Sorting",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-eight",
  "name": "Projects VIII",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "real-data",
  "name": "Reading Real Data",
  "tab": "Real Data",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "regex-text",
  "name": "Regex for Real Text",
  "tab": "Regex",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "command-line",
  "name": "Command-Line Scripts",
  "tab": "Scripts",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "numbers",
  "name": "Numbers That Don't Lie",
  "tab": "Numbers",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "many-files",
  "name": "Many Files, One Job",
  "tab": "Files",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-nine",
  "name": "Projects IX",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "averages",
  "name": "Averages That Move",
  "tab": "Averages",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "bagwords",
  "name": "Text Into Numbers",
  "tab": "Text Into Numbers",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "splits",
  "name": "Splitting Data and Judging a Model",
  "tab": "Splitting and Judging",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "scaling",
  "name": "Scaling Features Fairly",
  "tab": "Scaling Features",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "simulate",
  "name": "Simulating to Understand Data",
  "tab": "Simulation",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-ten",
  "name": "Projects X",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "joins",
  "name": "Joining Data From Two Tables",
  "tab": "Joining Data",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "neighbours",
  "name": "Counting Neighbours to Predict",
  "tab": "Neighbours",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "anonymise",
  "name": "Hiding What Should Stay Private",
  "tab": "Private Data",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "tuning",
  "name": "Searching for a Good Setting",
  "tab": "Tuning",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "featuretable",
  "name": "Building a Feature Table",
  "tab": "Feature Table",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "projects-eleven",
  "name": "Projects XI",
  "count": 30,
  "loaded": false,
  "items": null
 },
 {
  "id": "ensemble",
  "name": "Many Guesses, One Answer",
  "tab": "Many Guesses",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "clusters",
  "name": "Groups Nobody Labelled",
  "tab": "Groups",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "outliers",
  "name": "Outliers That Break the Average",
  "tab": "Outliers",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "confusion",
  "name": "Sorting Right From Wrong Answers",
  "tab": "Mistakes",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "backtest",
  "name": "Testing on the Future",
  "tab": "Future",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "savedmodel",
  "name": "Saving a Model for Later",
  "tab": "Saved",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "regress",
  "name": "A Line Through the Dots",
  "tab": "Line",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "threshold",
  "name": "Yes or No From a Number",
  "tab": "Cut-off",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "weights",
  "name": "Many Inputs, One Guess",
  "tab": "Weights",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "descent",
  "name": "Small Steps Down the Hill",
  "tab": "Steps",
  "count": 40,
  "loaded": false,
  "items": null
 },
 {
  "id": "gradient",
  "name": "Which Way Is Down?",
  "tab": "Slope",
  "count": 40,
  "loaded": false,
  "items": null
 }
];

localizeCategories(CATEGORIES);

const LOADERS = {
  "basics": { module: "basics", load: () => import("./basics.js?v=224").then((m) => m.BASICS_ITEMS) },
  "intermediate": { module: "intermediate", load: () => import("./intermediate.js?v=224").then((m) => m.INTERMEDIATE_ITEMS) },
  "data": { module: "data", load: () => import("./data.js?v=224").then((m) => m.DATA_ITEMS) },
  "objects": { module: "objects", load: () => import("./objects.js?v=224").then((m) => m.OBJECTS_ITEMS) },
  "practice": { module: "practice", load: () => import("./practice.js?v=224").then((m) => m.PRACTICE_ITEMS) },
  "projects": { module: "projects", load: () => import("./projects.js?v=224").then((m) => m.PROJECTS_ITEMS) },
  "errors": { module: "errors", load: () => import("./errors.js?v=224").then((m) => m.ERRORS_ITEMS) },
  "files": { module: "files", load: () => import("./files.js?v=224").then((m) => m.FILES_ITEMS) },
  "modules": { module: "modules", load: () => import("./modules.js?v=224").then((m) => m.MODULES_ITEMS) },
  "numpy": { module: "numpy", load: () => import("./numpy.js?v=224").then((m) => m.NUMPY_ITEMS) },
  "pandas": { module: "pandas", load: () => import("./pandas.js?v=224").then((m) => m.PANDAS_ITEMS) },
  "projects-two": { module: "projects2", load: () => import("./projects2.js?v=224").then((m) => m.PROJECTS2_ITEMS) },
  "charts": { module: "charts", load: () => import("./charts.js?v=224").then((m) => m.CHARTS_ITEMS) },
  "statistics": { module: "statistics", load: () => import("./statistics.js?v=224").then((m) => m.STATS_ITEMS) },
  "probability": { module: "probability", load: () => import("./probability.js?v=224").then((m) => m.PROB_ITEMS) },
  "ml": { module: "ml", load: () => import("./ml.js?v=224").then((m) => m.ML_ITEMS) },
  "more-ml": { module: "ml2", load: () => import("./ml2.js?v=224").then((m) => m.ML2_ITEMS) },
  "projects-three": { module: "projects3", load: () => import("./projects3.js?v=224").then((m) => m.PROJECTS3_ITEMS) },
  "text-regex": { module: "text", load: () => import("./text.js?v=224").then((m) => m.TEXT_ITEMS) },
  "apis-json": { module: "api", load: () => import("./api.js?v=224").then((m) => m.API_ITEMS) },
  "testing": { module: "testing", load: () => import("./testing.js?v=224").then((m) => m.TEST_ITEMS) },
  "recursion": { module: "recursion", load: () => import("./recursion.js?v=224").then((m) => m.REC_ITEMS) },
  "classes": { module: "classes", load: () => import("./classes.js?v=224").then((m) => m.CLS_ITEMS) },
  "projects-four": { module: "projects4", load: () => import("./projects4.js?v=224").then((m) => m.PROJ4_ITEMS) },
  "generators": { module: "generators", load: () => import("./generators.js?v=224").then((m) => m.GEN_ITEMS) },
  "features-preparation": { module: "features", load: () => import("./features.js?v=224").then((m) => m.PREP_ITEMS) },
  "judging-model": { module: "eval", load: () => import("./eval.js?v=224").then((m) => m.EVAL_ITEMS) },
  "trees": { module: "trees", load: () => import("./trees.js?v=224").then((m) => m.TREES_ITEMS) },
  "shipping": { module: "shipping", load: () => import("./shipping.js?v=224").then((m) => m.SHIPPING_ITEMS) },
  "projects-five": { module: "projects5", load: () => import("./projects5.js?v=224").then((m) => m.PROJ5_ITEMS) },
  "fast-numpy": { module: "fastnp", load: () => import("./fastnp.js?v=224").then((m) => m.FASTNP_ITEMS) },
  "plots-explain": { module: "plots", load: () => import("./plots.js?v=224").then((m) => m.PLOTS_ITEMS) },
  "dates": { module: "dates", load: () => import("./dates.js?v=224").then((m) => m.DATES_ITEMS) },
  "words": { module: "words", load: () => import("./words.js?v=224").then((m) => m.WORDS_ITEMS) },
  "lm": { module: "lm", load: () => import("./lm.js?v=224").then((m) => m.LM_ITEMS) },
  "projects-six": { module: "projects6", load: () => import("./projects6.js?v=224").then((m) => m.PROJ6_ITEMS) },
  "vector-search": { module: "vector", load: () => import("./vector.js?v=224").then((m) => m.VECTOR_ITEMS) },
  "images-as-numbers": { module: "images", load: () => import("./images.js?v=224").then((m) => m.IMAGES_ITEMS) },
  "caching-memoizing": { module: "cache", load: () => import("./cache.js?v=224").then((m) => m.CACHE_ITEMS) },
  "type-hints": { module: "hints", load: () => import("./hints.js?v=224").then((m) => m.HINTS_ITEMS) },
  "files-and-json-deeper": { module: "filesjson", load: () => import("./filesjson.js?v=224").then((m) => m.FILESJSON_ITEMS) },
  "projects-seven": { module: "projects7", load: () => import("./projects7.js?v=224").then((m) => m.PROJ7_ITEMS) },
  "speed-of-code": { module: "speed", load: () => import("./speed.js?v=224").then((m) => m.SPEED_ITEMS) },
  "decorators": { module: "decorators", load: () => import("./decorators.js?v=224").then((m) => m.DECORATORS_ITEMS) },
  "dataclasses": { module: "dataclasses", load: () => import("./dataclasses.js?v=224").then((m) => m.DATACLASSES_ITEMS) },
  "iterators": { module: "iterators", load: () => import("./iterators.js?v=224").then((m) => m.ITERATORS_ITEMS) },
  "sorting": { module: "sorting", load: () => import("./sorting.js?v=224").then((m) => m.SORTING_ITEMS) },
  "projects-eight": { module: "projects8", load: () => import("./projects8.js?v=224").then((m) => m.PROJECTS8_ITEMS) },
  "real-data": { module: "realdata", load: () => import("./realdata.js?v=224").then((m) => m.REALDATA_ITEMS) },
  "regex-text": { module: "regextext", load: () => import("./regextext.js?v=224").then((m) => m.REGEXTEXT_ITEMS) },
  "command-line": { module: "scripts", load: () => import("./scripts.js?v=224").then((m) => m.SCRIPTS_ITEMS) },
  "numbers": { module: "numbers", load: () => import("./numbers.js?v=224").then((m) => m.NUMBERS_ITEMS) },
  "many-files": { module: "manyfiles", load: () => import("./manyfiles.js?v=224").then((m) => m.MANYFILES_ITEMS) },
  "projects-nine": { module: "projects9", load: () => import("./projects9.js?v=224").then((m) => m.PROJECTS9_ITEMS) },
  "averages": { module: "averages", load: () => import("./averages.js?v=224").then((m) => m.AVERAGES_ITEMS) },
  "bagwords": { module: "bagwords", load: () => import("./bagwords.js?v=224").then((m) => m.BAGWORDS_ITEMS) },
  "splits": { module: "splits", load: () => import("./splits.js?v=224").then((m) => m.SPLITS_ITEMS) },
  "scaling": { module: "scaling", load: () => import("./scaling.js?v=224").then((m) => m.SCALING_ITEMS) },
  "simulate": { module: "simulate", load: () => import("./simulate.js?v=224").then((m) => m.SIMULATE_ITEMS) },
  "projects-ten": { module: "projects10", load: () => import("./projects10.js?v=224").then((m) => m.PROJECTS10_ITEMS) },
  "joins": { module: "joins", load: () => import("./joins.js?v=224").then((m) => m.JOINS_ITEMS) },
  "neighbours": { module: "neighbours", load: () => import("./neighbours.js?v=224").then((m) => m.NEIGHBOURS_ITEMS) },
  "anonymise": { module: "anonymise", load: () => import("./anonymise.js?v=224").then((m) => m.ANONYMISE_ITEMS) },
  "tuning": { module: "tuning", load: () => import("./tuning.js?v=224").then((m) => m.TUNING_ITEMS) },
  "featuretable": { module: "featuretable", load: () => import("./featuretable.js?v=224").then((m) => m.FEATURE_TABLE_ITEMS) },
  "projects-eleven": { module: "projects11", load: () => import("./projects11.js?v=224").then((m) => m.PROJECTS11_ITEMS) },
  "ensemble": { module: "ensemble", load: () => import("./ensemble.js?v=224").then((m) => m.ENSEMBLE_ITEMS) },
  "clusters": { module: "clusters", load: () => import("./clusters.js?v=224").then((m) => m.CLUSTERS_ITEMS) },
  "outliers": { module: "outliers", load: () => import("./outliers.js?v=224").then((m) => m.OUTLIERS_ITEMS) },
  "confusion": { module: "confusion", load: () => import("./confusion.js?v=224").then((m) => m.CONFUSION_ITEMS) },
  "backtest": { module: "backtest", load: () => import("./backtest.js?v=224").then((m) => m.BACKTEST_ITEMS) },
  "savedmodel": { module: "savedmodel", load: () => import("./savedmodel.js?v=224").then((m) => m.SAVEDMODEL_ITEMS) },
  "regress": { module: "regress", load: () => import("./regress.js?v=224").then((m) => m.REGRESS_ITEMS) },
  "threshold": { module: "threshold", load: () => import("./threshold.js?v=224").then((m) => m.THRESHOLD_ITEMS) },
  "weights": { module: "weights", load: () => import("./weights.js?v=224").then((m) => m.WEIGHTS_ITEMS) },
  "descent": { module: "descent", load: () => import("./descent.js?v=224").then((m) => m.DESCENT_ITEMS) },
  "gradient": { module: "gradient", load: () => import("./gradient.js?v=224").then((m) => m.GRADIENT_ITEMS) }
};

// Content module name for a category, taken from the loader map above.
export function logicModule(id) {
  const loader = LOADERS[id];
  return loader && loader.module ? loader.module : "";
}

// Hidden logic cases are keyed by the content module name for some units and
// by the category id for others. Try the category id first, then the module.
export function logicCasesFor(cases, categoryId, itemId) {
  if (!cases || typeof cases !== "object") return undefined;
  const direct = cases[`${categoryId}:${itemId}`];
  if (direct) return direct;
  const moduleName = logicModule(categoryId);
  return moduleName ? cases[`${moduleName}:${itemId}`] : undefined;
}

const META_PENDING = new Map();
const ITEM_PENDING = new Map();

function normalizeMeta(id, raw) {
  if (!raw || raw.id !== id || !Array.isArray(raw.items)) throw new Error("Bad unit metadata: " + id);
  return localizeMeta({
    id,
    tagline: raw.tagline || "",
    blurb: raw.blurb || "",
    items: raw.items.map(([itemId, kind, title, ref]) => ({ id: itemId, kind, title, ref: !!ref }))
  });
}

function deriveMeta(cat) {
  return {
    id: cat.id,
    tagline: cat.tagline || "",
    blurb: cat.blurb || "",
    items: (cat.items || []).map((it) => ({ id: it.id, kind: it.kind, title: it.title, ref: !!it.ref }))
  };
}

export function isLoaded(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return !!(cat && cat.loaded);
}

// Load one unit's small item metadata. No lesson content comes with it.
export function loadUnitMeta(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return Promise.reject(new Error("Unknown unit: " + id));
  if (cat.meta) return Promise.resolve(cat.meta);
  if (cat.loaded && cat.items) {
    cat.meta = deriveMeta(cat);
    return Promise.resolve(cat.meta);
  }
  let job = META_PENDING.get(id);
  if (!job) {
    job = import(`./unit-meta/${id}.js?v=224`)
      .then((mod) => {
        const meta = normalizeMeta(id, mod && mod.META);
        cat.meta = meta;
        cat.tagline = meta.tagline;
        cat.blurb = meta.blurb;
        META_PENDING.delete(id);
        return meta;
      })
      .catch((err) => {
        META_PENDING.delete(id);
        throw err;
      });
    META_PENDING.set(id, job);
  }
  return job;
}

// Load one unit's items and swap them into the shared category object.
// Its small metadata loads in parallel when possible; if that fails, it is
// rebuilt from the full items, so an offline unit stays usable.
export function loadCategory(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return Promise.reject(new Error("Unknown unit: " + id));
  if (cat.loaded) return Promise.resolve(cat);
  let job = ITEM_PENDING.get(id);
  if (!job) {
    const loader = LOADERS[id] && LOADERS[id].load;
    if (!loader) return Promise.reject(new Error("No lessons for unit: " + id));
    job = Promise.all([
      Promise.resolve().then(loader),
      loadUnitMeta(id).catch(() => null)
    ])
      .then(([items, meta]) => {
        if (!Array.isArray(items)) throw new Error("Bad lesson module: " + id);
        if (cat.loaded && cat.items !== items) return cat;
        cat.items = items.map(localizeItem);
        cat.loaded = true;
        cat.loadError = null;
        if (meta) {
          cat.meta = meta;
          cat.tagline = meta.tagline;
          cat.blurb = meta.blurb;
        } else if (!cat.meta) {
          cat.meta = deriveMeta(cat);
        }
        ITEM_PENDING.delete(id);
        return cat;
      })
      .catch((err) => {
        cat.loadError = err;
        ITEM_PENDING.delete(id);
        throw err;
      });
    ITEM_PENDING.set(id, job);
  }
  return job;
}

// Warm a unit in the background when a link is hovered or focused.
export function prefetchCategory(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat || cat.loaded || ITEM_PENDING.has(id)) return;
  loadCategory(id).catch(() => {});
}
