# Content logic conversion report

Items below stay output-only because the grader cannot check their logic with other hidden inputs: the learner picks their own words, numbers, rows or chart data and the task names no input variable or callable function/class to rebind. Every other graded item checks hidden logic cases in `js/logic-cases.js`.

## Summary

- Graded items: 2993
- Items with hidden logic checks: 2900
- Free-choice output-only items with a logged reason: 93
- Units with working logic grading: 77/77

## Remaining output-only items

| Unit | Item | Why it stayed output-only | Check it would need |
| --- | ---: | --- | --- |
| backtest | 3 | The task names no top-level list variable or function; rows are a free learner choice, so hidden cases cannot rebind them. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| backtest | 11 | The task names no top-level list variable or function; rows and labels are free learner choices, so hidden cases cannot rebind them. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| cache | 4 | The function name and the repeated input are free choice, and the task names no variable or callable that hidden inputs can rebind. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| cache | 8 | The decorated function and its repeated inputs are free choice; the task names no variable or callable that hidden inputs can rebind. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| cache | 36 | The stats function argument order and the table are free choice; the task names no variable or fixed callable signature that hidden inputs can rebind. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| classes | 20 | Pure free-sentence lesson; no named input variable and no function/class to test. | None; output matching plus print() is the whole skill. |
| clusters | 13 | Free-choice pairs with no named point list and no function; hidden centre changes cannot produce a stable expected output across learners. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 6 | system argv is assigned as an attribute, not a plain named variable, and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 18 | input is set on sys.stdin and kept/skipped are computed results; there is no callable function to test with other input | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 21 | parser and parsed arguments are learner-chosen inline values; first and second are parse outputs, not swappable inputs | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 24 | program name, label and trials are learner-chosen inline values; no named input variable or callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 25 | environment setting name is learner-chosen inline text with no named variable or callable function | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| command-line | 30 | rows and folder are named, but the widths variable is not named and aligned whitespace is normalized; the output path also keeps the learner file name | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 3 | top-level date/datetime objects cannot be rebound through JSON set values and no function is defined for call cases | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 8 | top-level date and pandas Series objects cannot be rebound through JSON set values and no function is defined | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 12 | start date and comparison date are free choices with no named variables, so hidden cases cannot predict the gap output | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 16 | fixed-construct item: required code locks the two datetime assignments, and datetime objects cannot be rebound through JSON set values | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 18 | chosen leap/ordinary years and local datetime have no named variables to rebind | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 24 | the two good ISO dates and bad date text live in a literal DataFrame with no named input variables to rebind | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 30 | the learner builds the whole DataFrame with no named input variables to rebind | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 36 | the two offset timestamps and target zones have no named input variables to rebind | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| dates | 40 | the learner builds the whole orders table with no named input variables to rebind | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 4 | Free-choice categories and rows with no named input variables or callable function in the task. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 6 | Free-choice raw rows and city names; the named outputs are built inside the code and cannot be rebound as hidden inputs. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 12 | Free-choice dated rows with no named input variable in the task; rolling and lag values are computed internally. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 18 | Free-choice eight rows with no named input variable; kept_rows and kept_labels are outputs, not inputs. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 24 | Free-choice four rows with no named input variable or callable function in the task. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 32 | Free-choice channels and rows with no named input variable or callable function in the task. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| featuretable | 40 | Free-choice seven rows and labels with no named input variable; rolling3, lag1 and kept rows are computed internally. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| files-and-json-deeper | 6 | Free-choice three words with no named input variable or callable function; output is a report about the chosen text. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| files-and-json-deeper | 12 | Free-choice names, comment and marks with no named input variable or callable function; no hidden input can reach the CSV. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| files-and-json-deeper | 22 | Free-choice dictionary and JSON stream with no named input variable or callable function. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| images-as-numbers | 5 | free-choice drawing with no named variables or callable function to feed hidden inputs into | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| images-as-numbers | 6 | free-choice grey grid with no named variable or callable function for hidden inputs | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| iterators | 4 | Fixed identity check: the printed true/false never depends on another input, and no variable or function is named that can be called with new data. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| iterators | 18 | hum must hold an io.StringIO object built from lines the learner writes; no named text variable or callable function/class exists to rebind or call with other lines. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| iterators | 24 | Bugged and Fixed constructors and log storage are not fixed by the task (global log, class field or constructor argument), so a call cannot rely on one interface and still accept correct alternatives. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| iterators | 27 | The context manager function name is chosen by the learner and no named variables exist, so there is no stable function or input to call with new values. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 6 | learner picks unnamed tokens and scores; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 12 | learner picks unnamed rounds and losses and a free table layout; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 18 | learner picks unnamed context and prompts; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 24 | learner picks unnamed lines and questions; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 30 | learner picks unnamed context/tokens/counts; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 36 | learner picks unnamed tokens/probabilities; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| lm | 40 | learner picks unnamed mini text and prompt; no named input or callable function/class | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 12 | Free-choice file names and line counts are chosen inline in the task; no named variable controls the created files, so hidden file counts cannot be fixed. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 18 | Free-choice file names, counts and backup manifest are built in a loop over the learner own temp files; no named input controls the created files. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 23 | Free-choice explanation sentence with no input or calculation to check. | None; output matching plus print() is the whole skill. |
| many-files | 24 | Free-choice temp file names and start number are chosen in the task; renaming depends on those files and hidden inputs cannot fix them. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 26 | Free-choice csv file names and amounts with no named input or require rule. | None; output matching plus print() is the whole skill. |
| many-files | 30 | Free-choice ledger files and amounts are created in the task; rows, skipped and grand are accumulated from those learner files. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 36 | Free-choice source files and counts are created in the task; archive manifest depends on those learner files. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| many-files | 40 | Free-choice inbox files and amounts are created in the task; rows, grand and skipped are accumulated from those learner files. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| ml | 39 | Free-choice sentence about what the learner wants a model to predict; no input or calculation to check. | None; output matching plus print() is the whole skill. |
| more-ml | 39 | Open free sentence about a favourite prediction; no named input, calculation or callable function/class to test with hidden cases. Output matching plus print() is the whole skill. | None; output matching plus print() is the whole skill. |
| plots-explain | 6 | free-choice store names and sales are not named variables and no callable function exists; hidden inputs cannot change them | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| plots-explain | 13 | free-choice labels and sales are not named variables and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| plots-explain | 18 | free-choice date labels and sales are not named variables and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| plots-explain | 24 | free-choice groups and weekly numbers are not named variables and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| plots-explain | 36 | free-choice week labels and two series are not named variables and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| plots-explain | 39 | free-choice dataset and chart sentence have no input variable or callable function to test with other inputs | None; output matching plus print() is the whole skill. |
| plots-explain | 40 | free-choice data for four panels is not named and no callable function exists | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-eight | 10 | learner picks unnamed CSV rows and keeps output layout free; no named input or callable cleaner function | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-eight | 15 | learner picks unnamed shipment log text; no named input and no callable clean function | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-eleven | 4 | Free-choice table with no named list variable and no callable function; only dict key names are fixed. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-eleven | 10 | Free-choice memory game: picks depend on the learner's own card layout and only the win line wording is fixed; no named deck/data variables. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-eleven | 15 | Free-choice dated rows and labels have no named data variables; only the small check_lengths helper is named. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-nine | 24 | sys.argv is an attribute assignment the hidden-input swap cannot rebind, and the temp folder report is free-form file output. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-seven | 5 | learner picks unnamed texts and query; docs and query are not named inputs | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-six | 5 | Free-choice table and report with no named variables or callable helper; output format is learner-defined. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-six | 9 | Single free sentence reading with no input or calculation to vary. | None; output matching plus print() is the whole skill. |
| projects-six | 15 | Free-choice orders table and weekday output; the only named token is the errors string value, so hidden inputs cannot change the data or logic. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-six | 20 | Free-choice Wordle secret and guesses; hidden guesses cannot predict the learner-chosen secret and row formatting. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-six | 25 | Free-choice category dictionaries and seeds; write_line depends on learner-defined categories, so no fixed input can call it safely. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| projects-ten | 15 | the chosen start day has no named variable, so the week labels and totals vary between correct answers | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| recursion | 8 | One free sentence naming jobs for a loop and recursion; no input data or callable function to test. | None; output matching plus print() is the whole skill. |
| scaling | 4 | task names no list variable and defines no function to call; hidden input cannot rebind the learner list | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| scaling | 13 | task names no list variable and defines no function to call; hidden input cannot rebind the learner list | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| simulate | 1 | No named variable or callable function/class in the task; the learner picks a seed literal, so set/call cannot safely change the input. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| simulate | 6 | The task names no seed variable and defines no function/class call; a correct answer can inline the seed literal, so hidden inputs cannot rebind it safely. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| simulate | 14 | No named variable or callable function/class in the task; the seed and count are learner-picked literals, so hidden inputs cannot rebind them safely. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| sorting | 29 | The searched name is a free choice printed in the answer; hidden rows cannot fix its expected output, and the task names no function to call. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| sorting | 40 | The exit program names no top-level variable or function that hidden cases can rebind or call; all data names are free learner choices. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| text-regex | 13 | No named variable or callable function in the task; the learner writes a free message. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| text-regex | 32 | No named variable or callable function in the task; the learner writes a free shopping line. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| type-hints | 31 | free-choice typed function with no fixed name or named inputs; require rule checks the construct only | None; output matching plus print() is the whole skill. |
| weights | 28 | The three new rows have no named variable and predict is optional (the task allows the plain weighted sum formula), so no fixed input can override the learner rows without changing the task text. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| words | 12 | Free-choice sentences with no named variable in the task or require rule, so hidden inputs cannot be bound safely. | None; output matching plus print() is the whole skill. |
| words | 24 | Free-choice context and next words with no named variable in the task or require rule. | None; output matching plus print() is the whole skill. |
| words | 30 | Free-choice article and counts with no named variable in the task or require rule. | None; output matching plus print() is the whole skill. |
| words | 35 | Fixed printed score table only; no input variable or callable function to test with hidden values. | A choice of fixed inputs named in the task, or a structural check in the Python worker. |
| words | 36 | Free-choice sentences with no named variable in the task or require rule. | None; output matching plus print() is the whole skill. |
| words | 40 | Free-choice sentences with no named variable in the task or require rule. | None; output matching plus print() is the whole skill. |

## Per unit

| Unit | Name | Items | Logic checks | Output-only |
| --- | --- | ---: | ---: | ---: |
| basics | Basics | 63 | 63 | 0 |
| intermediate | Intermediate | 40 | 40 | 0 |
| data | Data | 40 | 40 | 0 |
| objects | Objects | 40 | 40 | 0 |
| practice | Practice | 40 | 40 | 0 |
| projects | Projects | 30 | 30 | 0 |
| errors | Errors | 40 | 40 | 0 |
| files | Files | 40 | 40 | 0 |
| modules | Modules | 40 | 40 | 0 |
| numpy | NumPy | 40 | 40 | 0 |
| pandas | Pandas | 40 | 40 | 0 |
| projects-two | Projects II | 30 | 30 | 0 |
| charts | Charts | 40 | 40 | 0 |
| statistics | Statistics | 40 | 40 | 0 |
| probability | Probability | 40 | 40 | 0 |
| ml | First ML model | 40 | 39 | 1 |
| more-ml | More ML | 40 | 39 | 1 |
| projects-three | Projects III | 30 | 30 | 0 |
| text-regex | Text and Regex | 40 | 38 | 2 |
| apis-json | APIs and JSON | 40 | 40 | 0 |
| testing | Testing | 40 | 40 | 0 |
| recursion | Recursion | 40 | 39 | 1 |
| classes | Classes | 40 | 39 | 1 |
| projects-four | Projects IV | 30 | 30 | 0 |
| generators | Generators and Big Data | 40 | 40 | 0 |
| features-preparation | Features and Preparation | 40 | 40 | 0 |
| judging-model | Judging a Model | 40 | 40 | 0 |
| trees | Trees and Many Trees | 40 | 40 | 0 |
| shipping | Shipping a Model | 40 | 40 | 0 |
| projects-five | Projects V | 30 | 30 | 0 |
| fast-numpy | Fast NumPy | 40 | 40 | 0 |
| plots-explain | Plots That Explain | 40 | 33 | 7 |
| dates | Working with Dates | 40 | 31 | 9 |
| words | Words as Numbers | 40 | 34 | 6 |
| lm | How a Language Model Works | 40 | 33 | 7 |
| projects-six | Projects VI | 30 | 25 | 5 |
| vector-search | Vector Search | 40 | 40 | 0 |
| images-as-numbers | Images as Numbers | 40 | 38 | 2 |
| caching-memoizing | Caching and Memoizing | 40 | 37 | 3 |
| type-hints | Type Hints | 40 | 39 | 1 |
| files-and-json-deeper | Files and JSON Deeper | 40 | 37 | 3 |
| projects-seven | Projects VII | 30 | 29 | 1 |
| speed-of-code | Speed of Code | 40 | 40 | 0 |
| decorators | Decorators | 40 | 40 | 0 |
| dataclasses | Dataclasses | 40 | 40 | 0 |
| iterators | Iterators | 40 | 36 | 4 |
| sorting | Sorting and Searching | 40 | 38 | 2 |
| projects-eight | Projects VIII | 30 | 28 | 2 |
| real-data | Reading Real Data | 40 | 40 | 0 |
| regex-text | Regex for Real Text | 40 | 40 | 0 |
| command-line | Command-Line Scripts | 40 | 34 | 6 |
| numbers | Numbers That Don't Lie | 40 | 40 | 0 |
| many-files | Many Files, One Job | 40 | 32 | 8 |
| projects-nine | Projects IX | 30 | 29 | 1 |
| averages | Averages That Move | 40 | 40 | 0 |
| bagwords | Text Into Numbers | 40 | 40 | 0 |
| splits | Splitting Data and Judging a Model | 40 | 40 | 0 |
| scaling | Scaling Features Fairly | 40 | 38 | 2 |
| simulate | Simulating to Understand Data | 40 | 37 | 3 |
| projects-ten | Projects X | 30 | 29 | 1 |
| joins | Joining Data From Two Tables | 40 | 40 | 0 |
| neighbours | Counting Neighbours to Predict | 40 | 40 | 0 |
| anonymise | Hiding What Should Stay Private | 40 | 40 | 0 |
| tuning | Searching for a Good Setting | 40 | 40 | 0 |
| featuretable | Building a Feature Table | 40 | 33 | 7 |
| projects-eleven | Projects XI | 30 | 27 | 3 |
| ensemble | Many Guesses, One Answer | 40 | 40 | 0 |
| clusters | Groups Nobody Labelled | 40 | 39 | 1 |
| outliers | Outliers That Break the Average | 40 | 40 | 0 |
| confusion | Sorting Right From Wrong Answers | 40 | 40 | 0 |
| backtest | Testing on the Future | 40 | 38 | 2 |
| savedmodel | Saving a Model for Later | 40 | 40 | 0 |
| regress | A Line Through the Dots | 40 | 40 | 0 |
| threshold | Yes or No From a Number | 40 | 40 | 0 |
| weights | Many Inputs, One Guess | 40 | 39 | 1 |
| descent | Small Steps Down the Hill | 40 | 40 | 0 |
| gradient | Which Way Is Down? | 40 | 40 | 0 |

