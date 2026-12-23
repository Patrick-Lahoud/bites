import { BASICS_ITEMS } from "./basics.js?v=225";
// Lessons live in categories. A category is a numbered list of items.
//
// To add a lesson later: add one object to the category's `items` array, with the
// next `id` and `kind: "lesson"`. Nothing else needs to change.
//
// kinds:
//   "lesson"    - one concept. It adds one item to its category's reference tab.
//   "challenge" - a short mix of the last 3 to 5 lessons. It adds no reference item
//                 unless it carries a ref, as in Projects VII.
//   "exit"      - closes the unit. Passing it completes the category and opens the next.
//
// Rhythm: four or five lessons, then a challenge. The exit ticket closes the unit
// and is the culminating task at the end of the path.
//
// Each "lesson" object needs: id, kind, title, ref { title, text, code },
// lesson { lead, steps, code, output, tip }, task, expected, hint, and an
// optional require { re, message } for the challenge rule.
//
// Build 136 additions (all optional, so older items keep working):
//   ref.name / ref.line (or ref.summary) - compact reference sheet entry:
//       a short function or concept name plus one plain line.
//   task rich text - renderQuestion() in js/question.js handles explicit
//       {{v:name}} variables, {{n:42}} numbers, {{fn:print}} functions,
//       {{s:"text"}} strings and {{out:exact output line}} pills, then
//       auto-detects quoted strings, numbers, calls and code-style names.
//       Plain task strings stay safe and still work.
//   open: true - open-ended task mode: any short, sensible printed answer is
//       accepted; expected is optional and require, if present, still applies.
//       Strict tasks without open keep exact-output checking (lenient about
//       case, spacing and blank lines; see js/grader.js).

import { INTERMEDIATE_ITEMS } from "./intermediate.js?v=225";
import { DATA_ITEMS } from "./data.js?v=225";
import { OBJECTS_ITEMS } from "./objects.js?v=225";
import { PRACTICE_ITEMS } from "./practice.js?v=225";
import { PROJECTS_ITEMS } from "./projects.js?v=225";
import { ERRORS_ITEMS } from "./errors.js?v=225";
import { FILES_ITEMS } from "./files.js?v=225";
import { MODULES_ITEMS } from "./modules.js?v=225";
import { NUMPY_ITEMS } from "./numpy.js?v=225";
import { PANDAS_ITEMS } from "./pandas.js?v=225";
import { PROJECTS2_ITEMS } from "./projects2.js?v=225";
import { CHARTS_ITEMS } from "./charts.js?v=225";
import { STATS_ITEMS } from "./statistics.js?v=225";
import { PROB_ITEMS } from "./probability.js?v=225";
import { ML_ITEMS } from "./ml.js?v=225";
import { ML2_ITEMS } from "./ml2.js?v=225";
import { PROJECTS3_ITEMS } from "./projects3.js?v=225";
import { TEXT_ITEMS } from "./text.js?v=225";
import { API_ITEMS } from "./api.js?v=225";
import { TEST_ITEMS } from "./testing.js?v=225";
import { REC_ITEMS } from "./recursion.js?v=225";
import { CLS_ITEMS } from "./classes.js?v=225";
import { PROJ4_ITEMS } from "./projects4.js?v=225";
import { GEN_ITEMS } from "./generators.js?v=225";
import { PREP_ITEMS } from "./features.js?v=225";
import { EVAL_ITEMS } from "./eval.js?v=225";
import { TREES_ITEMS } from "./trees.js?v=225";
import { SHIPPING_ITEMS } from "./shipping.js?v=225";
import { PROJ5_ITEMS } from "./projects5.js?v=225";
import { FASTNP_ITEMS } from "./fastnp.js?v=225";
import { PLOTS_ITEMS } from "./plots.js?v=225";
import { DATES_ITEMS } from "./dates.js?v=225";
import { WORDS_ITEMS } from "./words.js?v=225";
import { LM_ITEMS } from "./lm.js?v=225";
import { PROJ6_ITEMS } from "./projects6.js?v=225";
import { VECTOR_ITEMS } from "./vector.js?v=225";
import { IMAGES_ITEMS } from "./images.js?v=225";
import { CACHE_ITEMS } from "./cache.js?v=225";
import { HINTS_ITEMS } from "./hints.js?v=225";
import { FILESJSON_ITEMS } from "./filesjson.js?v=225";
import { PROJ7_ITEMS } from "./projects7.js?v=225";
import { SPEED_ITEMS } from "./speed.js?v=225";
import { DECORATORS_ITEMS } from "./decorators.js?v=225";
import { DATACLASSES_ITEMS } from "./dataclasses.js?v=225";
import { ITERATORS_ITEMS } from "./iterators.js?v=225";
import { SORTING_ITEMS } from "./sorting.js?v=225";
import { PROJECTS8_ITEMS } from "./projects8.js?v=225";
import { REALDATA_ITEMS } from "./realdata.js?v=225";
import { REGEXTEXT_ITEMS } from "./regextext.js?v=225";
import { SCRIPTS_ITEMS } from "./scripts.js?v=225";
import { NUMBERS_ITEMS } from "./numbers.js?v=225";
import { MANYFILES_ITEMS } from "./manyfiles.js?v=225";
import { PROJECTS9_ITEMS } from "./projects9.js?v=225";
import { AVERAGES_ITEMS } from "./averages.js?v=225";
import { BAGWORDS_ITEMS } from "./bagwords.js?v=225";
import { SPLITS_ITEMS } from "./splits.js?v=225";
import { SCALING_ITEMS } from "./scaling.js?v=225";
import { SIMULATE_ITEMS } from "./simulate.js?v=225";
import { PROJECTS10_ITEMS } from "./projects10.js?v=225";
import { JOINS_ITEMS } from "./joins.js?v=225";
import { NEIGHBOURS_ITEMS } from "./neighbours.js?v=225";
import { ANONYMISE_ITEMS } from "./anonymise.js?v=225";
import { TUNING_ITEMS } from "./tuning.js?v=225";
import { FEATURE_TABLE_ITEMS } from "./featuretable.js?v=225";
import { PROJECTS11_ITEMS } from "./projects11.js?v=225";
import { ENSEMBLE_ITEMS } from "./ensemble.js?v=225";
import { CLUSTERS_ITEMS } from "./clusters.js?v=225";
import { OUTLIERS_ITEMS } from "./outliers.js?v=225";
import { CONFUSION_ITEMS } from "./confusion.js?v=225";
import { BACKTEST_ITEMS } from "./backtest.js?v=225";
import { SAVEDMODEL_ITEMS } from "./savedmodel.js?v=225";
import { REGRESS_ITEMS } from "./regress.js?v=225";
import { THRESHOLD_ITEMS } from "./threshold.js?v=225";
import { WEIGHTS_ITEMS } from "./weights.js?v=225";
import { DESCENT_ITEMS } from "./descent.js?v=225";
import { GRADIENT_ITEMS } from "./gradient.js?v=225";

// Unit rule: every 6th unit (6, 12, 18, ...) is a Projects unit with exactly
// 6 projects. Unit 6 is Projects; unit 12 is Projects II; unit 18 is Projects III.
export const CATEGORIES = [
  {
    id: "basics",
    name: "Basics",
    tagline: "Small python ideas, one at a time. Start from nothing.",
    blurb: "print, text, numbers, lists and loops.",
    items: BASICS_ITEMS
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "The next step. Small ideas that build on the basics.",
    blurb: "whole numbers, sets, tuples, dictionaries and functions.",
    items: INTERMEDIATE_ITEMS
  },
  {
    id: "data",
    name: "Data",
    tagline: "Real data. Read text, build records, print a short report.",
    blurb: "lines into records, totals, groups and json.",
    items: DATA_ITEMS
  },
  {
    id: "objects",
    name: "Objects",
    tagline: "Your own kinds of things, built from classes, one small step at a time.",
    blurb: "classes, attributes, methods and small tools.",
    items: OBJECTS_ITEMS
  },
  {
    id: "practice",
    name: "Practice",
    tagline: "Small real tools you can build with what you already know.",
    blurb: "error messages, money, reports and small tools.",
    items: PRACTICE_ITEMS
  },
  {
    id: "projects",
    name: "Projects",
    tagline: "Six small programs, built one step at a time, with a text adventure to play.",
    blurb: "six programs: Castle of Doors text adventure, tip splitter, word report, pantry, library and bug hunt.",
    items: PROJECTS_ITEMS
  },
  {
    id: "errors",
    name: "Errors",
    tagline: "Python stops with a message. Read it, then fix the line.",
    blurb: "tracebacks, common errors, try and except, raise.",
    items: ERRORS_ITEMS
  },
  {
    id: "files",
    name: "Files",
    tagline: "Save your work in a file, then read it back.",
    blurb: "text files, modes, paths, csv and json.",
    items: FILES_ITEMS
  },
  {
    id: "modules",
    name: "Modules",
    tagline: "Use the modules that come with Python, then write your own.",
    blurb: "imports, the standard library, packages and your own modules.",
    items: MODULES_ITEMS
  },
  {
    id: "numpy",
    name: "NumPy",
    tagline: "Put lots of numbers in an array and work on them all at once.",
    blurb: "arrays, shapes, masks, CSV files and missing values.",
    items: NUMPY_ITEMS
  },
  {
    id: "pandas",
    name: "Pandas",
    tagline: "Tables of real data: read, filter, group and count.",
    blurb: "tables, columns, filters, groupby, merge and CSV files.",
    items: PANDAS_ITEMS
  },
  {
    id: "projects-two",
    name: "Projects II",
    tagline: "Six data projects, built one step at a time, with Dice Duel to play.",
    blurb: "word report, spending, grades, weather, playable Dice Duel and a table join.",
    items: PROJECTS2_ITEMS
  },
  {
    id: "charts",
    name: "Charts",
    tagline: "Draw a picture of your data with matplotlib, read it, then save it.",
    blurb: "line charts, bars, histograms, scatter plots and saved PNG files.",
    items: CHARTS_ITEMS
  },
  {
    id: "statistics",
    name: "Statistics",
    tagline: "Turn many numbers into a short, honest summary.",
    blurb: "mean, median, spread, outliers and correlation.",
    items: STATS_ITEMS
  },
  {
    id: "probability",
    name: "Probability",
    tagline: "Chance in plain words: simulate, count, and see what noise does.",
    blurb: "chance, simulation, conditional chance, expected value, bias and noise.",
    items: PROB_ITEMS
  },
  {
    id: "ml",
    name: "First ML model",
    tagline: "Fit a few numbers from data, test them on new rows and beat a baseline.",
    blurb: "least squares, nearest neighbour, train and test, baselines and overfitting.",
    items: ML_ITEMS
  },
  {
    id: "more-ml",
    name: "More ML",
    tagline: "Two features, steadier fits, and honest scores on new rows.",
    blurb: "two features, gradient descent, scaling, validation and saving models.",
    items: ML2_ITEMS
  },
  {
    id: "projects-three",
    name: "Projects III",
    tagline: "Six projects that put models and data together, with Flower Detective to play.",
    blurb: "flat prices, word scores, playable Flower Detective kNN quiz, sales, weather and a saved model.",
    items: PROJECTS3_ITEMS
  },
  {
    id: "text-regex",
    name: "Text and Regex",
    tagline: "Pull text apart, clean it and check its shape with one small pattern.",
    blurb: "patterns, groups, split, sub, simple checks and Pandas text columns.",
    items: TEXT_ITEMS
  },
  {
    id: "apis-json",
    name: "APIs and JSON",
    tagline: "Ask a web address for data, read the JSON answer and keep a cache offline.",
    blurb: "API answers, JSON text, nested keys, caching, tables and safe checks.",
    items: API_ITEMS
  },
  {
    id: "testing",
    name: "Testing",
    tagline: "Check your code by hand, write asserts, test the edges and keep a green run.",
    blurb: "asserts, edge cases, a table of cases, files, tables and a green run.",
    items: TEST_ITEMS
  },
  {
    id: "recursion",
    name: "Recursion",
    tagline: "A function that calls itself, with a base case, a smaller input and a safe test.",
    blurb: "countdowns, the unwind, factorial, nested data, paths and loop versions.",
    items: REC_ITEMS
  },
  {
    id: "classes",
    name: "Classes",
    tagline: "Hold data and the code that works on it in one object, with methods, rules and tests.",
    blurb: "classes, self, methods, properties, dataclasses, Pandas tables, NumPy wrappers and bug fixes.",
    items: CLS_ITEMS
  },
  {
    id: "projects-four",
    name: "Projects IV",
    tagline: "Six small projects that join regex, JSON, recursion, classes and tests, with Minesweeper-lite to play.",
    blurb: "clean contacts, order reports, playable Minesweeper-lite minesweeper, price checks, data tables and one tested run.",
    items: PROJ4_ITEMS
  },
  {
    id: "generators",
    name: "Generators and Big Data",
    tagline: "Make one value at a time, chain small steps, and only pull what you need.",
    blurb: "yield, return, next, lazy pipelines, files, CSV chunks, itertools and safe generator tests.",
    items: GEN_ITEMS
  },
  {
    id: "features-preparation",
    name: "Features and Preparation",
    tagline: "Look, clean, encode, scale and split before you fit.",
    blurb: "missing values, duplicates, text numbers, one-hot, dates, scaling, leakage, outliers and prepared models.",
    items: PREP_ITEMS
  },
  {
    id: "judging-model",
    name: "Judging a Model",
    tagline: "Split the rows, score the model, compare it with a baseline and cross-check.",
    blurb: "train and test, MAE, RMSE, R2, folds, leakage, groups, precision, recall, thresholds, JSON reports and bug fixes.",
    items: EVAL_ITEMS
  },
  {
    id: "trees",
    name: "Trees and Many Trees",
    tagline: "Decide with a chain of simple yes or no questions you can read and explain.",
    blurb: "stumps, splits, depth, stopping rules, yes or no trees, forests, easier reading, JSON saving and bug fixes.",
    items: TREES_ITEMS
  },
  {
    id: "shipping",
    name: "Shipping a Model",
    tagline: "Package a model so someone else can run it on new rows and trust the answer.",
    blurb: "bundles, saving, one safe door, range checks, batches, reports, versions and bug fixes.",
    items: SHIPPING_ITEMS
  },
  {
    id: "projects-five",
    name: "Projects V",
    tagline: "Build six projects that stream, prepare, judge, explain and ship a model, with an animal tree game to play.",
    blurb: "guess the animal question tree game, chunked CSV reports, prepare and split, flat line and tree scores, bundles, safe doors, JSON reports, fixed samples, versions and tests.",
    items: PROJ5_ITEMS
  },
  {
    id: "fast-numpy",
    name: "Fast NumPy",
    tagline: "Use whole-array speed and shape without writing Python loops.",
    blurb: "shapes, reshape, broadcasting, centring, axis, keepdims, masks, where, argsort, stacking, views, copies, NaN, fixed seeds and timed array speed.",
    items: FASTNP_ITEMS
  },
  {
    id: "plots-explain",
    name: "Plots That Explain",
    tagline: "Choose the right chart and read what it says.",
    blurb: "question first, line, scatter, bar vs pie, histograms, bins, box plots, whiskers, titles, units, dates, colour, honest axes, small multiples, fitted lines, residuals and four charts from one dataset.",
    items: PLOTS_ITEMS
  },
  {
    id: "dates",
    name: "Working with Dates",
    tagline: "Read, store and report dates without losing a day.",
    blurb: "date types, fixed formats, ISO order, weekdays, timedeltas, month ends, leap years, time zones, naive and aware times, Pandas date columns, bad rows and a short order report.",
    items: DATES_ITEMS
  },
  {
    id: "words",
    name: "Words as Numbers",
    tagline: "Turn text into numbers a model can use.",
    blurb: "words to numbers, count vectors, dot products, cosine, hand-made embeddings, sentence means, tokens, next-word guesses and a nearest-pair report.",
    items: WORDS_ITEMS
  },
  {
    id: "lm",
    name: "How a Language Model Works",
    tagline: "See how a model scores and picks the next token.",
    blurb: "token scores, probabilities, top and seeded picks, context, sentence cost, weights, loss, data limits, prompts, refusals and a tiny next-word machine.",
    items: LM_ITEMS
  },
  {
    id: "projects-six",
    name: "Projects VI",
    tagline: "Six projects that join arrays, charts, dates, words and a note machine, with Wordle-lite to play.",
    blurb: "array sales report, three charts, calendar report, playable Wordle-lite puzzle, seeded note machine, fixed sample, version compare and ten checks.",
    items: PROJ6_ITEMS
  },
  {
    id: "vector-search",
    name: "Vector Search",
    tagline: "Build a small search engine by hand, from shared words to a ten-document search.",
    blurb: "stored documents, shared words, cosine, rare-word weights, arrays, ranking, stop lists, phrases, thresholds, timing buckets and a ten-document search.",
    items: VECTOR_ITEMS
  },
  {
    id: "images-as-numbers",
    name: "Images as Numbers",
    tagline: "See a picture as a grid of numbers, then grey it, blur it, edge it and threshold it.",
    blurb: "grey pixels, colour layers, shape, brightness, flips, crops, grey copies, blur, edges, thresholds, zoom and a five-step end picture.",
    items: IMAGES_ITEMS
  },
  {
    id: "caching-memoizing",
    name: "Caching and Memoizing",
    tagline: "Remember repeated results, count the saved work and keep a cache safe and small.",
    blurb: "dict caches, lru_cache, hits and misses, side effects, size limits, LRU, class caches, CSV and feature caches, versions, hit rates, timing buckets and a five-step end figure.",
    items: CACHE_ITEMS
  },
  {
    id: "type-hints",
    name: "Type Hints",
    tagline: "Write clear notes on values and functions, check them by hand and let hints guide a feature pipeline.",
    blurb: "parameter and return hints, variables, list and dict generics, unions, Optional, None returns, tuples and sets, Any, Callable, class fields, __init__, methods, TypedDict, Literal, manual checks, DataFrame columns, aliases, NumPy hints, team docs, gradual typing and a five-step typed end figure.",
    items: HINTS_ITEMS
  },
  {
    id: "files-and-json-deeper",
    name: "Files and JSON Deeper",
    tagline: "Work with bytes, lines, CSV edge cases, JSON records, settings, paths and small models in memory.",
    blurb: "disk bytes, whole reads and lines, UTF-8, newlines, write and append, StringIO, CSV by hand and Pandas, quoted commas, missing values, DictReader, csv.writer, JSON strings and dicts, dumps and loads, unsupported types, nested records, pulling fields, missing keys, DataFrames, dump and load, JSON lines, settings, PurePosixPath, saved models, corrupt JSON, big files, chunks, pretty JSON and a five-step JSON end figure.",
    items: FILESJSON_ITEMS
  },
  {
    id: "projects-seven",
    name: "Projects VII",
    tagline: "Six small complete programs with a playable number guessing game, search, images, caches and JSON.",
    blurb: "tiny search, picture tool, playable Number Guess with a Memory cache game, hinted pipeline, JSON records tool and an end-to-end job.",
    items: PROJ7_ITEMS
  },
  {
    id: "speed-of-code",
    name: "Speed of Code",
    tagline: "Count the steps, cut the work and keep the same answers.",
    blurb: "step counts, big-O growth, faster loops, lookups and sets, NumPy and Pandas vector steps, fewer columns, chunks, profiling buckets and a fast end picture.",
    items: SPEED_ITEMS
  },
  {
    id: "decorators",
    name: "Decorators",
    tagline: "Wrap a function with another function to add one clear layer.",
    blurb: "functions as values, wrappers, *args and **kwargs, functools.wraps, timing buckets, logging, counting, input guards, caching, stacking order, the @ form, decorator options, class methods and a five-step wrapped pipeline picture.",
    items: DECORATORS_ITEMS
  },
  {
    id: "dataclasses",
    name: "Dataclasses",
    tagline: "Write small record classes once and let Python build the safe parts.",
    blurb: "what a dataclass is, typed fields, defaults and order, equality and printing, frozen records, default factories, ordering, asdict, astuple, json, field options, nested records, csv rows and a summary picture.",
    items: DATACLASSES_ITEMS
  },
  {
    id: "iterators",
    name: "Iterators",
    tagline: "Small readers that hand over one value at a time and clean up after themselves.",
    blurb: "iter and next, StopIteration, iterable versus iterator, one-pass readers, custom counters and step ranges, lazy enumerate and zip, StringIO lines, with blocks, __enter__ and __exit__, a fixed-word timer, undo and restore, contextmanager sections, csv rows through iterators and a saved bar picture.",
    items: ITERATORS_ITEMS
  },
  {
    id: "sorting",
    name: "Sorting and Searching",
    tab: "Sorting",
    tagline: "Put data in order, then find what you need without waste.",
    blurb: "sorted and list.sort, key functions, records and tuple keys, string order and case-insensitive keys, stable sorts, linear search, in and index, binary search by hand, bisect_left and insort, heapq top picks, min and max keys, csv rows and an end bar picture.",
    items: SORTING_ITEMS
  },
  {
    id: "projects-eight",
    name: "Projects VIII",
    tagline: "Six small complete programs with a playable Hangman game, timing, records, caches and search.",
    blurb: "timer decorator and step counts, frozen record cleaner with asdict and json, one-pass log reader with a with manager, playable Hangman word game with six misses, memoize cache cleared by a context manager and sorted word index with binary search and bisect.",
    items: PROJECTS8_ITEMS
  },
  {
    id: "real-data",
    name: "Reading Real Data",
    tab: "Real Data",
    tagline: "Read messy data safely, clean it, and report what you skipped.",
    blurb: "messy csv strings, csv.reader and DictReader, cleaned fields, missing values and a to_number helper, numbers and percents, fixed date parsing with raw strings, duplicate rows, grouped totals with skipped counts, json lines and light pandas checks from StringIO.",
    items: REALDATA_ITEMS
  },
  {
    id: "regex-text",
    name: "Regex for Real Text",
    tab: "Regex",
    tagline: "Find, check and clean messy text with clear patterns.",
    blurb: "patterns, search and match, dot and escaping, character classes, anchors, quantifiers, groups, named groups, findall and finditer, sub and subn, non-greedy, lookahead, dates, times, emails, phones, postcodes, prices, hashtags, urls, splitting, cleaning, field dicts, counting, validation, csv cleanup, compile, flags and plain string or csv methods.",
    items: REGEXTEXT_ITEMS
  },
  {
    id: "command-line",
    name: "Command-Line Scripts",
    tab: "Scripts",
    tagline: "Run small scripts from a terminal, with clear input and output.",
    blurb: "what a script is, the main guard, argv, exit codes, stdin lines, stdout and stderr, argparse positionals, flags, defaults, typed values and help, environment settings, tidy tables, report paths, light pathlib, a complete report script and when to keep a script or move the work into a function.",
    items: SCRIPTS_ITEMS
  },
  {
    id: "numbers",
    name: "Numbers That Don't Lie",
    tab: "Numbers",
    tagline: "Work with numbers that stay exact, clear and honest.",
    blurb: "integers and floats, the 0.1 + 0.2 gap, float comparison and math.isclose, rounding and banker's rounding, Decimal money, integer cents, floor division and remainders, big integers, percentages, averages and medians, number formatting and a shopping receipt that adds up.",
    items: NUMBERS_ITEMS
  },
  {
    id: "many-files",
    name: "Many Files, One Job",
    tab: "Files",
    tagline: "Do the same job across a folder of files, safely and in a fixed order.",
    blurb: "loops over folders, os.listdir and sorted, pathlib parts and glob, picking and skipping files, output names, reading and counting across files, summaries and reports, safe folders, manifests, shutil copy and move, broken files, batch rename checks and one combined folder report.",
    items: MANYFILES_ITEMS
  },
  {
    id: "projects-nine",
    name: "Projects IX",
    tagline: "Six standard-library projects with a playable Corner Shop game, tidy data, regex, folder reports and repeatable runs.",
    blurb: "a tidy csv table with a dropped count, regex fields from free text, a playable Corner Shop receipt game where you fill a cart and stay within a wallet, a folder report that skips a bad file, a command-line checker with exit codes and a pipeline that gives the same answer twice.",
    items: PROJECTS9_ITEMS
  },
  {
    id: "averages",
    name: "Averages That Move",
    tab: "Averages",
    tagline: "Turn one number per day into a moving average, a forecast and a score.",
    blurb: "a daily number and why one point is not a trend, simple and moving averages, window 3 and 5, charts, longer windows, weighted recent averages, point and percent change, the zero baseline, window totals, lags and leakage, baselines, MAE on recent days, date strings and week labels, and a 30-day forecast project.",
    items: AVERAGES_ITEMS
  },
  {
    id: "bagwords",
    name: "Text Into Numbers",
    tab: "Text Into Numbers",
    tagline: "Turn short text into word counts, vectors and cosine scores.",
    blurb: "lowercasing and splitting, a punctuation loop, word counts with a dict and Counter, most common words, stopwords, sorted vocabularies, word and index dicts, bag-of-words and binary vectors, dot products, vector lengths, cosine similarity, nearest documents and a five-review matcher.",
    items: BAGWORDS_ITEMS
  },
  {
    id: "splits",
    name: "Splitting Data and Judging a Model",
    tab: "Splitting and Judging",
    tagline: "Split rows, set a baseline and judge a model on rows it has not seen.",
    blurb: "train and test splits by hand and with a fixed seed, mean and last-value baselines, mean absolute and root mean squared error, accuracy and majority baselines, confusion matrices, precision and recall with zero guards, train and test error curves, underfitting, overfitting, validation and a 24-row study project.",
    items: SPLITS_ITEMS
  },
  {
    id: "scaling",
    name: "Scaling Features Fairly",
    tab: "Scaling Features",
    tagline: "Compare dollars, years and ratings on a fair footing.",
    blurb: "why features on different scales need care, min-max scaling with a constant guard, extreme values, mean, gaps, variance and standard deviation, z-scores with a zero guard, a mean and sd helper, training stats for test rows, scale and shift, distance before and after scaling, z-score distances, a nearest-row loop, shares and percentages, and an eight-row house project with a clean pick line.",
    items: SCALING_ITEMS
  },
  {
    id: "simulate",
    name: "Simulating to Understand Data",
    tab: "Simulation",
    tagline: "Use seeded chance to answer questions about data.",
    blurb: "seeded coin flips and shares, a loop of 1000 flips, a dice bar chart, two-dice sums, seeded shuffles, floats in ten bins, a one-server queue, with-replacement draws, 500 bootstrap means, middle 95 and 90 percent slices, label shuffles and a 30-week bootstrap project with a range-marked chart.",
    items: SIMULATE_ITEMS
  },
  {
    id: "projects-ten",
    name: "Projects X",
    tagline: "Six complete projects with a playable Higher or Lower game, regex logs, tidy numbers, word reports and a bootstrap study.",
    blurb: "a playable Higher or Lower number prediction game with a live score, a regex log reader with level counts and busiest minute, a 40-value numbers report with mean, sd and bar chart, a 28-day totals tool with week slices and a 7-day moving average chart, a word report with stopwords, top five words and cosine similarity, and a 30-week bootstrap study with a marked chart and mean comparison line.",
    items: PROJECTS10_ITEMS
  },
  {
    id: "joins",
    name: "Joining Data From Two Tables",
    tab: "Joining Data",
    tagline: "Put two small tables together by a shared key, all offline.",
    blurb: "why a shared key links two list-of-dict tables, a customer lookup dict and one lookup by hand, the join loop and joined row shape, a missing key with dict.get and a default, reporting bad rows with try and KeyError, counted misses, repeated customer keys on the order side, duplicate customer ids where the last one wins, row counts before and after the join, city totals in a plain dict sorted highest first, a labelled bar chart saved in memory, number and string keys, composite (city, month) tuple keys and lookups, join checks for unique order ids, duplicate ids, totals and unknown buckets, formatted report lines, and an 8-customer, 12-order lookup join project with a counted misses list, sorted city totals, average order per city, a four-line report and a bar chart.",
    items: JOINS_ITEMS
  },
  {
    id: "neighbours",
    name: "Counting Neighbours to Predict",
    tab: "Neighbours",
    tagline: "Predict a label by counting the closest labelled examples.",
    blurb: "nearest-example prediction, math.sqrt distances and a distance function, a labelled points table with distances from a query, sorting rows closest first, first k slices, a plain dict majority vote and tie rules, k=1 versus k=7 jumpiness, z-score scaling before and after distance, odd k versus even ties, confidence as vote share, zipped loops for three features, 200 loop-built points and the cost of one query, held-out rows one by one, accuracy and k comparisons, scatter charts with two marker groups and a marked query, and a 15-row hours and score project with z-scores, a k of 3 prediction for three queries, printed vote shares and one chart.",
    items: NEIGHBOURS_ITEMS
  },
  {
    id: "anonymise",
    name: "Hiding What Should Stay Private",
    tab: "Private Data",
    tagline: "Clean a small table so a report keeps what it needs and nothing more.",
    blurb: "report fields, dropping a field with a dict comprehension, fake id maps, sha256 short ids, why one email hash is not safe alone, salts and per-row salts, masked phone numbers by slicing, city counts with groups under 5 hidden, rounded means, seeded shuffles with random.Random(11), plain-text rules, to_public_row keeping three fields with a hashed id, a loud public-row check, and a six-person project with a checked public view and four clean report lines.",
    items: ANONYMISE_ITEMS
  },
  {
    id: "tuning",
    name: "Searching for a Good Setting",
    tab: "Tuning",
    tagline: "Try many settings, score them fairly and keep the one that does best.",
    blurb: "setting choices, score functions, best-so-far loops, max with key, hand-aligned tables, threshold grids with round, short and long lists, tie rules, held-out rows only, tiny sample warnings, charts, nested grids, test-set inflation, and a 20-row tuning project with a bar chart of score per k.",
    items: TUNING_ITEMS
  },
  {
    id: "featuretable",
    name: "Building a Feature Table",
    tab: "Feature Table",
    tagline: "Turn raw rows into one clean table a model can read.",
    blurb: "one row per example, raw mixed rows, columns picked by name, two-value and one-hot flags, date slices with no clock, rolling averages and lags, dropping missing rows with labels kept, train-only scaling, loud length checks, aligned table prints, comma text round trips, and a 12-row feature table project.",
    items: FEATURE_TABLE_ITEMS
  },
  {
    id: "projects-eleven",
    name: "Projects XI",
    tagline: "Six fixed projects with a playable Order Pairs game, orders, features, splits, neighbours and settings.",
    blurb: "an orders table with a load and check, city counts, totals and an aligned printout; Order Pairs, a playable memory matching game where you flip two cards, join an order to its customer by key and count matched pairs and misses; a feature table from dates and a category column with a rolling average, a lag, missing rows dropped and lengths checked; an honest train and test split scaled from training rows only; a nearest-neighbour vote with a distance check and one held-out row predicted two ways; and a setting grid scored on the same rows with a short report.",
    items: PROJECTS11_ITEMS
  },
  {
    id: "ensemble",
    name: "Many Guesses, One Answer",
    tab: "Many Guesses",
    tagline: "Combine simple guesses into one answer that can beat any one alone.",
    blurb: "three simple rules wrong in different ways, an answer table, a majority vote with a dict and a fixed tie rule, averaging numbers, a weighted average from a score table, the weight sum check and hand normalisation, a hand-built comparison, shared mistakes, a disagreement count, held-out checks, an honest report, and a 12-row project with a label vote and a weighted number.",
    items: ENSEMBLE_ITEMS
  },
  {
    id: "clusters",
    name: "Groups Nobody Labelled",
    tab: "Groups",
    tagline: "Find groups in data that has no labels yet.",
    blurb: "numbers with no labels, gaps and a word picture, one-number absolute distance, two hand centres with a loop and an if, recomputed means, one full assign-and-move round, a while loop with a round counter that stops on unchanged groups, a bad start with both centres on one side, three fixed starts kept by the lowest squared-distance score, pair rows with summed distance, an aligned distance table, group sizes and means with a caution that group numbers are only names, reusable helpers and a 12-row project.",
    items: CLUSTERS_ITEMS
  },
  {
    id: "outliers",
    name: "Outliers That Break the Average",
    tab: "Outliers",
    tagline: "One strange row can ruin a summary or a model.",
    blurb: "one strange row pulling the mean, a steady median, sorted middle indices, quartiles and interquartile range, lower and upper fences, counting outliers, a labelled column report, drop and cap fixes with means side by side, named rows and outlier rows, a cap-or-drop rule, a written choice and reason, a check before any delete, a careful report, reusable helpers, and a 12-row named project with an aligned table.",
    items: OUTLIERS_ITEMS
  },
  {
    id: "confusion",
    name: "Sorting Right From Wrong Answers",
    tab: "Mistakes",
    tagline: "A yes or no model hides two very different mistakes.",
    blurb: "correct 80 percent hiding two mistakes, labels and scores, a threshold loop, four counts by hand, aligned two by two tables with sum checks, accuracy beside misses, precision and recall with counts, three lines, cost totals, guarded division by zero, the caution, helpers, a 12-row project, written choices and checked reports.",
    items: CONFUSION_ITEMS
  },
  {
    id: "backtest",
    name: "Testing on the Future",
    tab: "Future",
    tagline: "Rows in date order must be tested in date order.",
    blurb: "dated rows peeking at the future, a position split with no shuffling, row count and order checks, a train-only threshold, the overall mean leak, an honest score beside the leaked one, a scale leak example, a majority baseline, rolling backtests with one score per step, aligned summaries, worst step rows, the rule of thumb, helpers and a 12-row project.",
    items: BACKTEST_ITEMS
  },
  {
    id: "savedmodel",
    name: "Saving a Model for Later",
    tab: "Saved",
    tagline: "A finished model is numbers and a rule.",
    blurb: "training ends but the model stays, a threshold and two labels, a plain model dict, a predict function with no globals, key=value text lines in memory, hand-written version and trained date, a training function on two datasets, required key and type checks, loud plain errors, row column checks, label counts, key-by-key model comparison, the caution with training-node count and test score, and a 12-row project.",
    items: SAVEDMODEL_ITEMS
  },
  {
    id: "regress",
    name: "A Line Through the Dots",
    tab: "Line",
    tagline: "A straight line is the simplest rule from one number to another.",
    blurb: "pairs that move together, a star scatter, slope and intercept as a function, a guess line with gaps, residuals and their mean, the mean point, slope by hand and by loop, the intercept, the line as a dict, squared error, two lines compared, prediction and its caution, a curved set where a line fits poorly, and a 12-row project.",
    items: REGRESS_ITEMS
  },
  {
    id: "threshold",
    name: "Yes or No From a Number",
    tab: "Cut-off",
    tagline: "A number becomes yes or no when you pick a cut-off.",
    blurb: "a cut-off turns a number into yes or no, twelve rows and aligned guesses, right and wrong with accuracy, too low and too high, every cut-off from 0 to 10, the two named mistakes, accuracy on a mostly-no set, balanced accuracy by hand, a cut-off on a predicted score, and a 15-row project.",
    items: THRESHOLD_ITEMS
  },
  {
    id: "weights",
    name: "Many Inputs, One Guess",
    tab: "Weights",
    tagline: "Weights by hand, one input at a time, and one shared scale.",
    blurb: "one input gives a line and two inputs give a plane, a ten-row table with hours studied and hours slept, a score guess with a weight per input and a starting number, fixed weight guesses and gaps, mean gap and mean squared gap, w1, w2 and b tried one at a time by hand, two rounds and settled weights, minutes changing the weight by sixty with the same guesses, scaling columns to zero to one by hand and scaled weights, the caution about few rows and many inputs, and a twelve-row hand-search project.",
    items: WEIGHTS_ITEMS
  },
  {
    id: "descent",
    name: "Small Steps Down the Hill",
    tab: "Steps",
    tagline: "One weight takes small steps toward a lower score.",
    blurb: "a weight has a score, eight fixed rows and a starting weight, a score function with a loop, half a step up and down, ten rounds that keep a lower score, steps of 0.05 and 3 over twenty rounds, stopping when the score no longer falls or the round limit is reached, a tiny step against 0.2, a step too big that bounces, a hill table with weights and scores, and a twelve-row stepped-run project with the best weight in a dict and three predictions.",
    items: DESCENT_ITEMS
  },
  {
    id: "gradient",
    name: "Which Way Is Down?",
    tab: "Slope",
    tagline: "A slope tells you which way to move a weight.",
    blurb: "a slope from a plain difference for one weight, the sign and size of the slope, the update rule w = w - rate * slope with rate 0.05, slopes for the intercept and for two weights together, fifty rounds that print every tenth round, rates 0.001, 0.05 and 0.5, scaling inputs to zero to one, a plain caution about starts and rates, and a twelve-row project with a final weights dict and three predictions.",
    items: GRADIENT_ITEMS
  }
];
