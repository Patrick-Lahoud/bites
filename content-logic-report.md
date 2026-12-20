# Content logic conversion report

Items below stay output-only because the current grader cannot check their logic with other inputs. They need the check named in the third column.

| Unit | Item | Why it stayed as it is | Check it needs |
| --- | --- | --- | --- |
| basics | 1 | First print lesson: the task gives the exact line to print. There is no input to change. | None; output matching plus print() is the whole skill. |
| basics | 2 | Second print lesson: the task asks for two fixed lines with two quote styles. There is no input to change. | None; output matching plus the quote rule is the whole skill. |
| basics | 3 | Comment lesson: the task asks for one fixed line and a comment. There is no input to change. | None; output matching plus the comment rule is the whole skill. |
| objects | 24 | The docstring is a class-body literal. A changed input cannot reach it, so hidden cases cannot test the value. | A structural check that reads `Rock.__doc__` or the class body in the Python worker. |
| practice | 1 | Reading a traceback lesson: the task asks for the fixed error name shown in the sample traceback. There is no input to change. | None; output matching plus the fixed error name is the whole skill. |
| errors | 26 | The task opens a fixed missing file and prints a fixed message. Hidden inputs cannot create a file that exists, so they cannot test the success path of the try/except. | A file fixture in the Python worker, with one run for a missing file and one for an existing file. |
| ml | 39 | The task asks for one free sentence about what the learner would like a model to predict. There is no input, calculation or fixed answer to check. | None; output matching plus print() is the whole skill, like basics 1. |
| more-ml | 39 | The task asks for one free sentence about the learner's favourite model prediction. There is no input, calculation or fixed answer to check. | None; output matching plus print() is the whole skill, like basics 1. |
| recursion | 8 | The task asks for one free sentence naming a job for a loop and a job for recursion. There is no fixed answer or input to change. | A fixed choice of jobs or a keyword check for loop and recursion examples, like basics 1. |
| plots | 6 | Free-choice challenge: the learner picks their own store names and sales. No input is fixed, so other input values cannot test the logic. | A choice of fixed inputs, or a check of the sorted bar values from the learner's own lists. |
| plots | 12 | Free-choice challenge: the learner picks their own numbers, bins and fences. No input is fixed, so other input values cannot test the logic. | A choice of fixed inputs, or a structural check of the quartiles and outliers in the Python worker. |
| plots | 13 | Free-choice lesson: the learner picks their own labels and sales and writes their own message. There is no fixed input or answer to change. | A choice of fixed inputs and a fixed message. |
| plots | 14 | The printed audit lines are fixed text. Changing the week labels or study hours does not change what the code prints, so hidden inputs cannot catch a fixed print. | A plot inspection check that reads the title, axis labels and plotted data in the Python worker. |
| plots | 18 | Free-choice challenge: the learner picks their own date labels and sales, axis labels and title. No input is fixed. | A choice of fixed inputs and fixed title and label text. |
| plots | 24 | Free-choice challenge: the learner picks four groups and their weekly numbers. No input is fixed. | A choice of fixed groups and weekly numbers. |
| plots | 30 | Free-choice challenge: the learner picks six x and y values. No input is fixed. | A choice of fixed pairs and a fitted-line check. |
| plots | 36 | Free-choice challenge: the learner picks their own weeks and two series. No input is fixed. | A choice of fixed weeks and series. |
| plots | 37 | The printed question lines and panel count are fixed text. Changing the dataset does not change what the code prints, so hidden inputs cannot catch a fixed print. | A plot inspection check that reads the four panels and their titles in the Python worker. |
| plots | 38 | The printed answer lines are fixed text. Changing the dataset does not change what the code prints, so hidden inputs cannot catch a fixed print. | A plot inspection check that reads the four panel titles and axis labels in the Python worker. |
| plots | 39 | Free-choice lesson: the learner picks one dataset and draws one chart, then prints their own sentence about why it helps. There is no fixed input or answer. | A choice of fixed inputs and a fixed reason sentence. |
| plots | 40 | Free-choice exit ticket: the learner picks all shop numbers and prints their own four question-and-answer lines. No input or answer is fixed. | A choice of fixed inputs and fixed summary lines. |
| dates | 3 | Free-choice lesson: the learner picks a day that matters and writes a short sentence about it. No input or answer is fixed. | A choice of fixed date and a fixed sentence. |
| dates | 6 | Free-choice challenge: the learner picks two day-first date texts of their own. No input is fixed. | A choice of fixed date texts. |
| dates | 8 | Free-choice lesson: the learner picks their own day and writes why it matters. No input or answer is fixed. | A choice of fixed date and a fixed sentence. |
| dates | 12 | Free-choice challenge: the learner picks three ISO date texts and a number of days of their own. No input is fixed. | A choice of fixed date texts and days. |
| dates | 16 | The printed table, clock line and error line are fixed text: naive and aware tzinfo values are always None and UTC. Changing the date numbers does not change what the code prints, so hidden inputs cannot catch a fixed print. | A datetime property check that reads tzinfo and the TypeError in the Python worker. |
| dates | 18 | Free-choice challenge: the learner picks one leap year, one ordinary year and a local time with their own offset. No input is fixed. | A choice of fixed years and local time. |
| dates | 24 | Free-choice challenge: the learner picks two valid ISO dates and one bad date text of their own. No input is fixed. | A choice of fixed dates and bad text. |
| dates | 30 | Free-choice challenge: the learner picks their own dated amounts across two months. No input is fixed. | A choice of fixed date and amount rows. |
| dates | 36 | Free-choice challenge: the learner picks two offset timestamps and two target zones of their own. No input is fixed. | A choice of fixed timestamps and zones. |
| dates | 40 | Free-choice exit ticket: the learner picks their own order table, weekday to highlight and chart, and prints their own report lines. No input or answer is fixed. | A choice of fixed order rows and fixed report lines. |
| words | 4 | Free-choice lesson: the learner writes a sentence about their own favourite food. No input is fixed. | A choice of fixed sentence. |
| words | 6 | Free-choice challenge: the learner picks three sentences of their own. No input is fixed. | A choice of fixed sentences and labels. |
| words | 12 | Free-choice challenge: the learner picks two sentences of their own. No input is fixed. | A choice of fixed sentences. |
| words | 18 | Free-choice challenge: the learner picks three sentences and own word vectors. No input is fixed. | A choice of fixed sentences and vectors. |
| words | 21 | Free-choice lesson: the learner picks a context, next-word counts and writes their own guess sentence. No input or answer is fixed. | A choice of fixed context, rows and answer. |
| words | 24 | Free-choice challenge: the learner picks a context, three next words and counts. No input is fixed. | A choice of fixed context and follow rows. |
| words | 30 | Free-choice challenge: the learner picks their own article, counts and missing word. No input is fixed. | A choice of fixed article and counts. |
| words | 35 | The score levels 0.0, 0.5 and 1.0 and their three printed label lines are fixed teaching values. Changing the numbers breaks the meaning of each label, so hidden inputs cannot catch a fixed print. | A score-to-label lookup check on fixed pairs. |
| words | 36 | Free-choice challenge: the learner picks three sentences of their own. No input is fixed. | A choice of fixed sentences. |
| words | 40 | Free-choice exit ticket: the learner picks four sentences and writes their own report lines. No input or answer is fixed. | A choice of fixed sentences and fixed report lines. |
| lm | 6 | Free-choice challenge: the learner picks three tokens, scores and a seed of their own. No input is fixed. | A choice of fixed tokens, scores and seed. |
| lm | 12 | Free-choice challenge: the learner picks three training rounds and losses of their own. No input is fixed. | A choice of fixed rounds and losses. |
| lm | 13 | Free-choice lesson: the learner writes their own smooth but false line. No input or answer is fixed. | A choice of fixed line. |
| lm | 14 | Free-choice lesson: the learner picks their own claim, outside check and result. No input or answer is fixed. | A choice of fixed claim, check and result. |
| lm | 18 | Free-choice challenge: the learner picks a context phrase and two prompts of their own. No input is fixed. | A choice of fixed context and prompts. |
| lm | 24 | Free-choice challenge: the learner picks two known lines and two questions of their own. No input is fixed. | A choice of fixed known lines and questions. |
| lm | 30 | Free-choice challenge: the learner picks a context phrase and three next tokens with counts of their own. No input is fixed. | A choice of fixed context and follow rows. |
| lm | 36 | Free-choice challenge: the learner picks a line of tokens and probabilities of their own. No input is fixed. | A choice of fixed line and probabilities. |
| lm | 40 | Free-choice exit ticket: the learner picks a mini text, a prompt and report lines of their own. No input or answer is fixed. | A choice of fixed mini text and fixed report lines. |
| decorators | 6 | Free-choice challenge: the learner picks their own label and word for add_label. No input is fixed. | A choice of fixed label and word. |
| decorators | 9 | Free-choice lesson: the learner picks their own marks and short word. No input or answer is fixed. | A choice of fixed marks and word. |
| decorators | 12 | Free-choice challenge: the learner picks three words for join_words. No input is fixed. | A choice of three fixed words. |
| decorators | 18 | Free-choice challenge: the learner picks their own numbers and ValueError message. No input is fixed. | A choice of fixed numbers and message. |
| decorators | 22 | Free-choice lesson: the learner picks their favourite short word for cheer. No input or answer is fixed. | A choice of fixed word. |
| decorators | 24 | Free-choice challenge: the learner picks three words for the stacked tag decorators. No input is fixed. | A choice of three fixed words. |
| decorators | 30 | Free-choice challenge: the learner picks their own function name and values. No input is fixed. | A choice of fixed function call and values. |
| decorators | 36 | Free-choice challenge: the learner picks their own word and list with None. No input is fixed. | A choice of fixed list and word. |
| decorators | 40 | Free-choice exit ticket: the learner picks their own words, layer names and docstring. No input or answer is fixed. | A choice of fixed words, layer names and docstring. |
| iterators | 4 | The two printed lines are identity checks that always print true and false for any list: an iterator returns itself, and a list makes a new iterator. Hidden list values do not change the output, so they cannot catch a fixed print. | A check that runs the identity test on a fixed iterator object. |
| iterators | 6 | Free-choice challenge: the learner picks three words of their own. No input is fixed. | A choice of three fixed words. |
| iterators | 10 | Free-choice lesson: the learner picks their own words, start number and closing sentence. No input or answer is fixed. | A choice of fixed list and start number. |
| iterators | 12 | Free-choice challenge: the learner picks their own limits, steps, words and numbers. No input is fixed. | A choice of fixed limits, steps, words and numbers. |
| iterators | 18 | Free-choice challenge: the learner writes their own four lines of text. No input is fixed. | A choice of four fixed lines. |
| iterators | 24 | Free-choice challenge: the learner picks their own log words and printed words. No input is fixed. | A choice of fixed log and printed words. |
| iterators | 27 | Free-choice lesson: the learner picks two section names and prints their own lines. No input or answer is fixed. | A choice of two fixed section names. |
| iterators | 30 | Free-choice challenge: the learner picks the limit for Fixed. No input is fixed. | A choice of fixed limit. |
| iterators | 36 | Free-choice challenge: the learner writes their own CSV parts, quantities and tag. No input is fixed. | A choice of fixed CSV rows and tag. |
| iterators | 40 | Free-choice exit ticket: the learner picks their own items, values and tag words. No input or answer is fixed. | A choice of fixed items, values and tag words. |
| sorting | 5 | Free-choice lesson: the learner picks three words of their own. No input is fixed. | A choice of three fixed words. |
| sorting | 6 | Free-choice challenge: the learner picks four numbers and three words of their own. No input is fixed. | A choice of fixed numbers and words. |
| sorting | 12 | Free-choice challenge: the learner picks four players, two groups and scores of their own. No input is fixed. | A choice of fixed player rows. |
| sorting | 18 | Free-choice challenge: the learner picks a sorted number list and a target of their own. No input is fixed. | A choice of fixed list and target. |
| sorting | 24 | Free-choice challenge: the learner picks four number texts of their own. No input is fixed. | A choice of fixed number texts. |
| sorting | 29 | Free-choice lesson: the learner picks three rows and a name to search for. No input is fixed. | A choice of fixed rows and name. |
| sorting | 30 | Free-choice challenge: the learner picks a sorted number list and targets of their own. No input is fixed. | A choice of fixed list and targets. |
| sorting | 36 | Free-choice challenge: the learner writes their own CSV items, zones and units. No input is fixed. | A choice of fixed CSV rows. |
| sorting | 40 | Free-choice exit ticket: the learner picks their own names, scores and report data. No input or answer is fixed. | A choice of fixed CSV rows and report data. |
| projects8 | 5 | Free-choice challenge: the learner picks their own sorted words and target. No input is fixed. | A choice of fixed word list and target. |
| projects8 | 10 | Free-choice challenge: the learner writes their own CSV rows, names, groups and scores. No input is fixed. | A choice of fixed CSV rows. |
| projects8 | 15 | Free-choice challenge: the learner writes their own shipment log lines and levels. No input is fixed. | A choice of fixed log lines. |
| projects8 | 20 | Free-choice challenge: the learner picks their own secret word and guesses. No input is fixed. | A choice of fixed word and guesses. |
| projects8 | 25 | Free-choice challenge: the learner picks their own pair of words. No input is fixed. | A choice of fixed word pair. |
| projects8 | 28 | Free-choice lesson: the learner picks their own sorted word list and test targets. No input is fixed. | A choice of fixed word list and targets. |
| projects8 | 30 | Free-choice exit ticket: the learner picks their own data for all six parts. No input or answer is fixed. | A choice of fixed data for all six parts. |
| realdata | 7 | Free-choice lesson: the learner writes their own three names and the short sentence about them. No input or sentence is fixed. | A choice of fixed name list and a fixed sentence pattern. |
| realdata | 15 | Free-choice lesson: the learner picks three of their own percent texts and writes the short sentence about the results. No input is fixed. | A choice of fixed percent texts. |
| realdata | 24 | Free-choice challenge: the learner writes their own seven-row team CSV and chooses the team names and amounts. No input is fixed. | A choice of fixed team CSV text. |
| realdata | 30 | Free-choice challenge: the learner writes their own order CSV, regions, dates and cutoff. No input is fixed. | A choice of fixed order CSV and cutoff date. |
| scripts | 6 | Free-choice challenge: the learner picks their own program name, flags and values for the argv audit. No input is fixed. | A choice of fixed argv list. |
| scripts | 18 | Free-choice challenge: the learner writes their own stdin lines, numbers and ok values. No input is fixed. | A choice of fixed stdin text. |
| scripts | 21 | Free-choice lesson: the learner chooses the program name, target and default mode string, and the page only asks to print both modes in their own format. No input or output layout is fixed. | A choice of fixed parser values and print labels. |
| scripts | 24 | Free-choice challenge: the learner picks their own program name, label and trial count for the argparse command. No input is fixed. | A choice of fixed argparse values. |
| scripts | 25 | Free-choice lesson: the learner picks their own environment setting name and only prints the value without a fixed label or name. No input is fixed. | A choice of fixed setting name and print label. |
| scripts | 30 | Free-choice challenge: the learner writes their own table rows, city names, folder and file name. No input is fixed. | A choice of fixed rows and path parts. |
| scripts | 36 | Free-choice challenge: the learner writes their own CSV rows, cities, amounts and statuses for the command-line report. No input is fixed. | A choice of fixed CSV text. |
| numbers | 6 | Free-choice challenge: the learner picks their own two decimals for the float gap example. No input is fixed. | A choice of fixed decimal pair. |
| numbers | 12 | Free-choice challenge: the learner picks their own fare and multiplier. No input is fixed. | A choice of fixed fare and multiplier. |
| numbers | 13 | Free-choice lesson: the learner picks their own price and writes a short note in their own words. No input or sentence is fixed. | A choice of fixed price and note text. |
| numbers | 18 | Free-choice challenge: the learner picks their own three amounts and wallet amount. No input is fixed. | A choice of fixed amounts and wallet. |
| numbers | 24 | Free-choice challenge: the learner picks their own total cents and number of people. No input is fixed. | A choice of fixed cents total and people count. |
| numbers | 30 | Free-choice challenge: the learner picks their own part, whole, allowance and budget numbers. No input is fixed. | A choice of fixed four numbers. |
| numbers | 35 | Free-choice lesson: the learner picks their own large number, whole number and share. No input is fixed. | A choice of fixed value, whole and share. |
| numbers | 36 | Free-choice challenge: the learner picks their own large number and share for the report. No input is fixed. | A choice of fixed number and share. |
| numbers | 40 | Free-choice exit ticket: the learner picks their own three items, prices and tax rate. No input is fixed. | A choice of fixed item list and tax rate. |
| manyfiles | 6 | Free-choice challenge: the learner makes their own five files with their own names. No input is fixed. | A choice of fixed file names. |
| manyfiles | 12 | Free-choice challenge: the learner picks their own three text files and line counts. No input is fixed. | A choice of fixed file names and line counts. |
| manyfiles | 18 | Free-choice challenge: the learner picks their own text files and line counts for the manifest. No input is fixed. | A choice of fixed text files and line counts. |
| manyfiles | 23 | Free-choice lesson: the learner writes their own short explanation about sorted keys and the clock. No sentence is fixed. | A choice of fixed explanation text. |
| manyfiles | 24 | Free-choice challenge: the learner picks their own file names and two-digit start number for the rename plan. No input is fixed. | A choice of fixed file names and start number. |
| manyfiles | 26 | Free-choice lesson: the learner writes their own two CSV files with their own amounts and report text. No input is fixed. | A choice of fixed amounts and file names. |
| manyfiles | 30 | Free-choice challenge: the learner writes their own ledger CSV files, amounts and bad file. No input is fixed. | A choice of fixed ledger files and amounts. |
| manyfiles | 36 | Free-choice challenge: the learner picks their own source files, line counts and new name for the archive. No input is fixed. | A choice of fixed source files and new name. |
| manyfiles | 40 | Free-choice exit ticket: the learner writes their own inbox CSV files, amounts and report. No input is fixed. | A choice of fixed inbox files and amounts. |
| projects9 | 9 | Free-choice challenge: the learner writes their own CSV memo text, names, amounts, dates and prices. No input is fixed. | A choice of fixed memo CSV text. |
| projects9 | 14 | Free-choice challenge: the learner picks their own shop menu, wallet and cart. No input is fixed. | A choice of fixed menu, wallet and cart. |
| projects9 | 24 | Free-choice challenge: the learner picks their own script name, folder name, CSV files and amounts. No input is fixed. | A choice of fixed folder files and amounts. |
| projects9 | 25 | Free-choice lesson: the learner makes their own list of three name and value pairs. No input is fixed. | A choice of fixed name and value pairs. |
| projects9 | 29 | Free-choice challenge: the learner picks their own note rows, names, amounts and count argument. No input is fixed. | A choice of fixed pipeline rows. |
| averages | 2 | Free-choice lesson: the learner picks their own four positive daily counts. No input is fixed. | A choice of fixed four counts. |
| averages | 3 | Free-choice lesson: the learner picks their own five positive daily counts. No input is fixed. | A choice of fixed five counts. |
| averages | 6 | Free-choice challenge: the learner picks their own list of seven numbers and writes a summary line. No input is fixed. | A choice of fixed number list. |
| averages | 12 | Free-choice challenge: the learner picks their own eight daily levels and four weights and writes a summary line. No input is fixed. | A choice of fixed levels and weights. |
| averages | 18 | Free-choice challenge: the learner picks their own list of numbers starting with zero and writes a summary line. No input is fixed. | A choice of fixed number list. |
| averages | 24 | Free-choice challenge: the learner picks their own list of numbers and writes a summary line. No input is fixed. | A choice of fixed number list. |
| averages | 30 | Free-choice challenge: the learner picks their own dated rows, actual values and predicted values and writes a summary line. No input is fixed. | A choice of fixed dated rows. |
| averages | 36 | Free-choice challenge: the learner picks their own dated rows and values and writes a summary line. No input is fixed. | A choice of fixed dated rows. |
| averages | 40 | Free-choice exit ticket: the learner picks their own list of at least twelve daily counts for all parts. No input is fixed. | A choice of fixed daily count list. |
| bagwords | 6 | Free-choice challenge: learner picks their own sentence, punctuation and repeated word, then describes what they built. | A choice of fixed sentence and description. |
| bagwords | 8 | Free-choice lesson: learner writes their own sentence of repeated words. | A choice of fixed sentence. |
| bagwords | 10 | Free-choice lesson: learner writes their own sentence for the vocabulary. | A choice of fixed sentence. |
| bagwords | 12 | Free-choice challenge: learner picks their own sentence and two or three stop words, then describes what they built. | A choice of fixed sentence and stop words. |
| bagwords | 18 | Free-choice challenge: learner picks their own three words and two phrases, then describes what they built. | A choice of fixed words and phrases. |
| bagwords | 24 | Free-choice challenge: learner picks their own two three-number vectors and writes a description line. | A choice of fixed vectors. |
| bagwords | 30 | Free-choice challenge: learner picks their own three words, three docs and a query, then describes what they built. | A choice of fixed words, docs and query. |
| bagwords | 36 | Free-choice challenge: learner picks their own three docs and query, then describes what they built. | A choice of fixed docs and query. |
| bagwords | 40 | Free-choice exit ticket: learner chooses their own five reviews, stop set and query, then writes a summary line. | A choice of fixed reviews, stop set and query. |
| splits | 6 | Free-choice challenge: learner picks their own rising number list and seed, then writes a summary line. | A choice of fixed number list and seed. |
| splits | 10 | Free-choice lesson: learner chooses their own actual and predicted labels and writes a sensible report. | A choice of fixed label lists. |
| splits | 12 | Free-choice challenge: learner picks their own actual and predicted numbers and labels, then writes a summary line. | A choice of fixed numbers, labels and guesses. |
| splits | 18 | Free-choice challenge: learner picks their own six actual and predicted labels, then writes a summary line. | A choice of fixed label lists. |
| splits | 24 | Free-choice challenge: learner picks their own error table of five rows and writes a summary line. | A choice of fixed error table. |
| splits | 25 | Free-choice lesson: learner makes their own list of test rows. | A choice of fixed test rows. |
| splits | 30 | Free-choice challenge: learner picks their own three model names, validation scores and test scores, then writes a summary line. | A choice of fixed model names and scores. |
| splits | 36 | Free-choice challenge: learner picks their own seed, fourteen rows and threshold, then writes a summary line. | A choice of fixed seed, rows and threshold. |
| splits | 40 | Free-choice exit ticket: learner picks their own 24 study rows, seed and threshold, then writes a summary line. | A choice of fixed rows, seed and threshold. |
| scaling | 4 | Free-choice lesson: learner chooses their own list of at least four numbers. | A choice of fixed number list. |
| scaling | 6 | Free-choice challenge: learner picks their own five delivery costs. | A choice of fixed cost list. |
| scaling | 12 | Free-choice challenge: learner picks their own list of at least five numbers and writes a summary line. | A choice of fixed number list. |
| scaling | 13 | Free-choice lesson: learner chooses their own list of at least five numbers. | A choice of fixed number list. |
| scaling | 18 | Free-choice challenge: learner picks their own train and test lists, multiplier and shift, then writes a summary line. | A choice of fixed lists, multiplier and shift. |
| scaling | 24 | Free-choice challenge: learner picks their own prices, years, query point and three parts, then writes a summary line. | A choice of fixed rows and parts. |
| scaling | 30 | Free-choice challenge: learner picks their own five rate rows and query row, then writes a summary line. | A choice of fixed rows and query. |
| scaling | 36 | Free-choice challenge: learner picks their own six rows and query, then writes a summary line. | A choice of fixed rows and query. |
| scaling | 40 | Free-choice exit ticket: learner picks their own six rows and query, then writes a summary line. | A choice of fixed rows and query. |
| projects-ten | 10 | Free-choice challenge: learner picks their own numbers, then writes a report and a what-you-built line. | A choice of fixed number list and description. |
| projects-ten | 15 | Free-choice challenge: learner picks their own dated rows, then writes a daily report and a what-you-built line. | A choice of fixed dated rows and description. |
| projects-ten | 16 | Free-choice lesson: learner writes their own two paragraphs. | A choice of fixed paragraphs. |
| projects-ten | 20 | Free-choice challenge: learner picks their own two paragraphs, then writes a word report and a what-you-built line. | A choice of fixed paragraphs and description. |
| projects-ten | 25 | Free-choice challenge: learner picks their own cards and calls for the game, then writes a what-you-built line. | A choice of fixed cards, calls and description. |
| joins | 6 | Free-choice challenge: learner picks their own customer and order lists with a missing customer, then writes a what-you-built line. | A choice of fixed tables and description. |
| joins | 12 | Free-choice challenge: learner picks their own seller and sales lists with a repeated seller and a missing seller, then writes a what-you-built line. | A choice of fixed seller and sales tables. |
| joins | 13 | Free-choice lesson: learner picks their own customers, orders, cities and totals. | A choice of fixed customer and order tables. |
| joins | 18 | Free-choice challenge: learner picks their own customer and order lists, then draws and describes their own chart. | A choice of fixed tables and description. |
| joins | 19 | Free-choice lesson: learner picks their own customers and orders across at least two months. | A choice of fixed customer and order tables. |
| joins | 24 | Free-choice challenge: learner picks their own customer and order lists and their own existing and missing tuple keys, then writes a what-you-built line. | A choice of fixed tables, keys and description. |
| joins | 30 | Free-choice challenge: learner picks their own seller and sales lists with a repeat and a miss, then writes a what-you-built line. | A choice of fixed seller and sales tables. |
| joins | 36 | Free-choice challenge: learner picks their own customer and order lists with a missing customer, then writes a what-you-built line. | A choice of fixed tables and description. |
| joins | 40 | Free-choice exit ticket: learner picks their own customer and order lists with a missing customer, then writes a what-you-built line. | A choice of fixed tables and description. |
| simulate | 1 | Free-choice lesson: learner picks their own seed and coin flips. | A choice of fixed seed. |
| simulate | 6 | Free-choice challenge: learner picks their own seed and coin outcomes, then writes a what-you-built line. | A choice of fixed seed, outcomes and description. |
| simulate | 12 | Free-choice challenge: learner picks their own seed, roll count and word cards, then writes a what-you-built line. | A choice of fixed seed, rolls, cards and description. |
| simulate | 14 | Free-choice lesson: learner picks their own seed and float count. | A choice of fixed seed and float count. |
| simulate | 18 | Free-choice challenge: learner picks their own seed, arrival counts and chips, then writes a what-you-built line. | A choice of fixed seed, arrivals, chips and description. |
| simulate | 24 | Free-choice challenge: learner picks their own numbers, groups and seeds, then writes a what-you-built line. | A choice of fixed numbers, groups, seeds and description. |
| simulate | 30 | Free-choice challenge: learner picks their own seed for the arrivals, then writes a what-you-built line. | A choice of fixed seed and description. |
| simulate | 36 | Free-choice challenge: learner picks their own weeks and two seeds, then writes a what-you-built line. | A choice of fixed weeks, seeds and description. |
| neighbours | 6 | Free-choice challenge: learner picks their own five points and query, then writes a what-you-built line. | A choice of fixed points, query and description. |
| neighbours | 12 | Free-choice challenge: learner picks their own eight points and two queries, then writes a what-you-built line. | A choice of fixed points, queries and description. |
| neighbours | 18 | Free-choice challenge: learner picks their own six rows and query, then compares raw and scaled answers. | A choice of fixed rows and query. |
| neighbours | 24 | Free-choice challenge: learner picks their own four rows and query, then picks a grid size and writes a what-you-built line. | A choice of fixed rows, query and grid. |
| neighbours | 30 | Free-choice challenge: learner picks their own training and held-out rows, then writes a what-you-built line. | A choice of fixed rows and description. |
| neighbours | 33 | Free-choice lesson: learner picks their own query point on the lesson points. | A choice of fixed query point. |
| neighbours | 35 | Free-choice lesson: learner makes their own ten points and chooses three queries of their own. | A choice of fixed points and queries. |
| neighbours | 36 | Free-choice challenge: learner picks their own eight points and query, then writes a what-you-built line. | A choice of fixed points, query and description. |
| anonymise | 6 | Free-choice challenge: learner picks their own three fake rows and emails, then writes a what-you-built line. | A choice of fixed rows, emails and description. |
| anonymise | 12 | Free-choice challenge: learner picks their own three rows and salt text, then writes a what-you-built line. | A choice of fixed rows, salt and description. |
| anonymise | 17 | Free-choice lesson: learner writes their own list of privacy rules. | A choice of fixed rule list. |
| anonymise | 18 | Free-choice challenge: learner picks their own city rows, seed, shuffled cities and privacy rules, then writes a what-you-built line. | A choice of fixed rows, seed, rules and description. |
| tuning | 6 | Free-choice challenge: learner picks their own score table, then writes a what-you-built line. | A choice of fixed score table and description. |
| tuning | 12 | Free-choice challenge: learner picks their own threshold score table with ties, then writes a what-you-built line. | A choice of fixed score table and description. |
| tuning | 18 | Free-choice challenge: learner picks their own score table and held-out answers, then writes a what-you-built line. | A choice of fixed scores, held answers and description. |
| tuning | 24 | Free-choice challenge: learner picks their own settings, rates and score grid, then writes a what-you-built line. | A choice of fixed settings, rates and description. |
| tuning | 30 | Free-choice challenge: learner picks their own validation and test score tables, then writes a what-you-built line. | A choice of fixed score tables and description. |
| tuning | 33 | Free-choice lesson: learner picks their own correct and total counts and writes a short sentence. | A choice of fixed counts and sentence. |
| tuning | 34 | Free-choice lesson: learner picks their own training and test settings, scores and note. | A choice of fixed settings, scores and note. |
| tuning | 36 | Free-choice challenge: learner picks their own score table, then writes a what-you-built line. | A choice of fixed score table and description. |
| featuretable | 4 | Free-choice lesson: learner picks two or three categories and at least four rows, then writes a sentence about the flags. | A choice of fixed categories, rows and sentence. |
| featuretable | 6 | Free-choice challenge: learner picks five raw rows, then writes a what-you-built line. | A choice of fixed raw rows and description. |
| featuretable | 12 | Free-choice challenge: learner picks six dated rows, then writes a what-you-built line. | A choice of fixed dated rows and description. |
| featuretable | 18 | Free-choice challenge: learner picks eight rows with two missing values, then writes a what-you-built line. | A choice of fixed rows and description. |
| featuretable | 24 | Free-choice challenge: learner picks four rows, then writes a what-you-built line. | A choice of fixed rows and description. |
| featuretable | 32 | Free-choice lesson: learner picks three channel names and three rows, then writes a sentence about the table. | A choice of fixed channels, rows and sentence. |
| featuretable | 40 | Free-choice exit ticket: learner picks seven rows and seven labels, then writes a what-you-built line. | A choice of fixed rows, labels and description. |
| projects-eleven | 4 | Free-choice lesson: learner builds their own order list with their own values. | A choice of fixed order list. |
| projects-eleven | 5 | Free-choice challenge: learner picks their own five orders, then writes a what-you-built line. | A choice of fixed orders and description. |
| projects-eleven | 10 | Free-choice challenge: learner picks their own orders, customers, deck and picks, then writes a what-you-built line. | A choice of fixed game data and description. |
| projects-eleven | 15 | Free-choice challenge: learner picks their own dated rows, labels and channels, then writes a what-you-built line. | A choice of fixed rows, labels and description. |
| projects-eleven | 20 | Free-choice challenge: learner picks their own rows, split point and summary. | A choice of fixed rows, split and description. |
| projects-eleven | 25 | Free-choice challenge: learner picks their own points and held row, then writes a what-you-built line. | A choice of fixed points, held row and description. |
| projects-eleven | 30 | Free-choice exit ticket: learner picks their own ten rows and threshold lists, then writes a what-you-built line. | A choice of fixed rows, lists and description. |
| ensemble | 7 | Free-choice lesson: learner chooses their own three numbers and target value. | A choice of fixed numbers and target. |
| ensemble | 12 | Free-choice challenge: learner picks their own four rows and three scores. | A choice of fixed rows and scores. |
| ensemble | 18 | Free-choice challenge: learner picks their own six rows and labels. | A choice of fixed rows and labels. |
| clusters | 6 | Free-choice challenge: learner picks eight numbers of their own and two starting centres. | A choice of fixed numbers and centres. |
| clusters | 13 | Free-choice lesson: learner chooses four of their own two-number pairs and one centre. | A choice of fixed pairs and centre. |
| clusters | 18 | Free-choice challenge: learner picks eight points of their own and two starting centres. | A choice of fixed points and centres. |
| clusters | 25 | Free-choice lesson: learner picks their own centre and three pairs, then writes a sentence about the centre. | A choice of fixed centre, pairs and sentence. |
| outliers | 6 | Free-choice challenge: learner picks nine of their own numbers and includes any unusual value they like. | A choice of fixed number list. |
| outliers | 8 | Free-choice lesson: learner picks at least six numbers of their own with one unusual value. | A choice of fixed number list. |
| outliers | 12 | Free-choice challenge: learner picks ten of their own numbers and checks drop and cap fixes. | A choice of fixed number list. |
| outliers | 18 | Free-choice challenge: learner makes twelve named rows of their own with an optional unusual amount. | A choice of fixed named rows. |
| outliers | 26 | Free-choice lesson: learner thinks of their own suspicious row, choice, reason and closing sentence. | A choice of fixed row, choice, reason and sentence. |
| confusion | 6 | Free-choice challenge: learner picks their own ten rows and line, then prints their own table. | A choice of fixed rows and line. |
| confusion | 12 | Free-choice challenge: learner picks their own ten rows and three lines, then writes a trade-off sentence. | A choice of fixed rows, lines and sentence. |
| confusion | 13 | Free-choice lesson: learner makes up their own rows, costs and lines, then writes a sentence. | A choice of fixed rows, costs, lines and sentence. |
| confusion | 18 | Free-choice challenge: learner picks their own ten rows, line and two prices, then flips one label. | A choice of fixed rows, prices and line. |
| confusion | 22 | Free-choice lesson: learner picks their own counts and writes a sentence about the guard. | A choice of fixed counts and sentence. |
| confusion | 36 | Free-choice challenge: learner picks their own eight rows, low line and high line, then writes a summary sentence. | A choice of fixed rows, lines and sentence. |
| backtest | 3 | Free-choice lesson: learner makes their own dated rows, chooses dates, values and labels, and picks a split. | A choice of fixed dated rows and split. |
| backtest | 6 | Free-choice challenge: learner picks ten dated rows with their own dates, counts and labels. | A choice of fixed dated rows. |
| backtest | 11 | Free-choice lesson: learner makes their own dated rows with labels of their choice. | A choice of fixed dated rows and labels. |
| backtest | 12 | Free-choice challenge: learner picks ten dated rows with their own dates, counts and labels. | A choice of fixed dated rows. |
| savedmodel | 2 | Free-choice lesson: learner picks their own limit and count and writes a short note. | A choice of fixed limit, count and note. |
| savedmodel | 6 | Free-choice challenge: learner picks their own model, four fresh rows and date and count values. | A choice of fixed model and rows. |
| savedmodel | 12 | Free-choice challenge: learner makes eight of their own rows, a trained date and saves and reloads their model. | A choice of fixed rows, date and model text. |
| savedmodel | 18 | Free-choice challenge: learner makes eight of their own rows, a trained date and validates their model. | A choice of fixed rows, date and model. |
| savedmodel | 22 | Free-choice lesson: learner picks their own three counts. | A choice of fixed count list. |
| savedmodel | 24 | Free-choice challenge: learner picks their own model and five rows with one missing count. | A choice of fixed model and rows. |
| regress | 3 | Free-choice lesson: learner chooses their own slope, intercept and x value. | A choice of fixed slope, intercept and x. |
| regress | 12 | Free-choice challenge: learner picks their own six pairs to fit a line. | A choice of fixed six pairs. |
| regress | 15 | Free-choice lesson: learner builds their own line dict, count and new x value. | A choice of fixed line and x. |
| regress | 18 | Free-choice challenge: learner picks their own eight pairs, two candidate lines, new x and caution sentence. | A choice of fixed pairs, lines, x and sentence. |
| regress | 40 | Free-choice exit ticket: learner makes their own clean rows, two loud rows and a new x outside the range. | A choice of fixed clean rows, loud rows and x. |
| threshold | 5 | Free-choice lesson: learner makes their own row list and writes a sentence about low and high cut-offs. | A choice of fixed rows and sentence. |
| threshold | 6 | Free-choice challenge: learner makes their own table of rows and chooses their own cut-off. | A choice of fixed rows and cut-off. |
| threshold | 12 | Free-choice challenge: learner makes their own row list and writes a what-you-built line. | A choice of fixed rows and description. |
| threshold | 24 | Free-choice challenge: learner makes their own beacon pairs, fits a line and chooses a cut-off. | A choice of fixed pairs and cut-off. |
| threshold | 34 | Free-choice lesson: learner makes their own row list, picks two cut-offs and writes a sentence. | A choice of fixed rows, cut-offs and sentence. |
| weights | 3 | Free-choice lesson: learner picks their own weights and row, then prints a short line with the guess. | A choice of fixed weights, row and line. |
| weights | 6 | Free-choice challenge: learner makes their own table of at least six rows and picks their own weights. | A choice of fixed rows and weights. |
| weights | 12 | Free-choice challenge: learner makes their own rows and weights and chooses small weight choices. | A choice of fixed rows, weights and choices. |
| weights | 18 | Free-choice challenge: learner makes their own table of at least six rows and picks their own weights. | A choice of fixed rows and weights. |
| weights | 28 | Free-choice lesson: learner chooses their own weights and three new rows, then prints one line per row. | A choice of fixed weights and new rows. |
| descent | 1 | Free-choice lesson: learner picks their own pairs and intercept, then prints their own score lines. | A choice of fixed pairs, intercept and lines. |
| descent | 6 | Free-choice challenge: learner makes their own rows, start weight, intercept and summary line. | A choice of fixed rows, start weight, intercept and summary. |
| descent | 12 | Free-choice challenge: learner makes their own rows, intercept and two step sizes, then writes a summary line. | A choice of fixed rows, intercept, steps and summary. |
| descent | 24 | Free-choice challenge: learner makes their own rows and picks a starting weight and intercept. | A choice of fixed rows, weight and intercept. |
| descent | 29 | Free-choice lesson: learner sets their own best model and three new x values. | A choice of fixed model and x values. |
| gradient | 1 | Free-choice lesson: learner picks their own five rising pairs and writes a short sentence. | A choice of fixed pairs and sentence. |
| gradient | 6 | Free-choice challenge: learner makes their own rows, intercept, three weights and rate, then writes a summary line. | A choice of fixed rows, weights, rate and summary. |
| gradient | 12 | Free-choice challenge: learner makes their own rows, start weights and rate, then writes a summary line. | A choice of fixed rows, weights, rate and summary. |
| gradient | 24 | Free-choice challenge: learner makes their own rows and picks starting weights, intercept and rate. | A choice of fixed rows, weights, intercept and rate. |
| gradient | 33 | Free-choice lesson: learner picks their own rows and rate, then writes a short sentence. | A choice of fixed rows, rate and sentence. |
| text-regex | 6 | Free-choice challenge: learner sets their own label text with parcel tags and a number after each. | A choice of fixed label text. |
| text-regex | 12 | Free-choice challenge: learner sets their own short code of lowercase letters and digits. | A choice of fixed code text. |
| text-regex | 13 | Free-choice challenge: learner writes their own short message with digit runs. | A choice of fixed message text. |
| text-regex | 18 | Free-choice challenge: learner makes up their own receipt line starting with Receipts and three numbers. | A choice of fixed receipt text. |
| text-regex | 24 | Free-choice challenge: learner sets their own line shaped like a slug reference. | A choice of fixed slug line. |
| text-regex | 30 | Free-choice challenge: learner sets their own contact line with name, phone and note. | A choice of fixed contact line. |
| text-regex | 32 | Free-choice challenge: learner writes their own shopping line with at least three prices. | A choice of fixed shopping line. |
| text-regex | 36 | Free-choice challenge: learner sets their own receipt line with a price and date. | A choice of fixed receipt line. |
| text-regex | 40 | Free-choice challenge: learner sets their own receipt line with a price and reference. | A choice of fixed receipt line. |
| classes | 6 | Free-choice challenge: learner picks their own two owner names and book counts for two lockers. | A choice of fixed owner names and counts. |
| classes | 12 | Free-choice challenge: learner picks their own notebook owner and page counts to test the page rule. | A choice of fixed owner and page counts. |
| classes | 17 | Free-choice challenge: learner picks their own prices and extra price for the basket. | A choice of fixed price list. |
| classes | 18 | Free-choice challenge: learner picks their own water amounts for the tank fill and drain. | A choice of fixed amounts. |
| classes | 24 | Free-choice challenge: learner picks their own three books with title, genre and pages. | A choice of fixed book rows. |
| classes | 30 | Free-choice challenge: learner picks their own four runner names and distances. | A choice of fixed runner rows. |
| classes | 36 | Free-choice challenge: learner picks their own item word for the shared-list bug check. | A choice of fixed item word. |
| classes | 40 | Free-choice exit ticket: learner picks their own cash, items and pack test values. | A choice of fixed wallet values. |
| projects-four | 5 | Free-choice challenge: learner writes their own noisy contact text with three people. | A choice of fixed contact text. |
| projects-four | 10 | Free-choice challenge: learner sets their own JSON order feed with items and optional fields. | A choice of fixed JSON feed. |
| projects-four | 15 | Free-choice challenge: learner picks their own cells to play Minesweeper-lite on the board. | A choice of fixed cell picks. |
| projects-four | 20 | Free-choice challenge: learner sets their own price-check feed with rows to skip. | A choice of fixed feed rows. |
| projects-four | 21 | Free-choice challenge: learner picks their own values for the one-row dataclass. | A choice of fixed row values. |
| projects-four | 25 | Free-choice challenge: learner picks their own sale rows across categories and their own price cut. | A choice of fixed sale rows and cut. |
| projects-four | 30 | Free-choice challenge: learner supplies their own cases to test the five helpers. | A choice of fixed helper test cases. |
| generators | 6 | Free-choice challenge: learner picks their own top number for the even countdown generator. | A choice of fixed top number. |
| generators | 9 | Free-choice challenge: learner chooses their own list of lines for the read and clean pipeline. | A choice of fixed line list. |
| generators | 12 | Free-choice challenge: learner picks their own raw lines for the short-word generator pipeline. | A choice of fixed raw lines. |
| generators | 18 | Free-choice challenge: learner chooses their own whole numbers to write and read as scores. | A choice of fixed score values. |
| generators | 22 | Free-choice challenge: learner picks their own item tuples with wave, category and price. | A choice of fixed item rows. |
| generators | 24 | Free-choice challenge: learner picks their own visits with places, kinds and minutes. | A choice of fixed visit rows. |
| generators | 30 | Free-choice challenge: learner picks their own tag prefix and limit for the tag generator. | A choice of fixed prefix and limit. |
| generators | 36 | Free-choice challenge: learner picks three direction words for the compass generator. | A choice of fixed direction words. |
| generators | 40 | Free-choice exit ticket: learner builds their own generator report with limits and chunks. | A choice of fixed report values. |
| classes | 20 | Free-choice lesson: learner writes one printed line naming a job for plain functions and a job for a class. | A choice of fixed sentence. |
| shipping | 6 | Free-choice challenge: learner picks their own distances, fares, feature word, unit word, date text and quote values. | A choice of fixed data and labels. |
| shipping | 12 | Free-choice challenge: learner picks their own distances, fares, unit word, date text and three refusal rows. | A choice of fixed data and rows. |
| shipping | 16 | Free-choice lesson: learner chooses any sensible prediction value and gap, then prints their own honest sentence. | A choice of fixed value and gap. |
| shipping | 20 | Free-choice lesson: learner picks their own model values and sizes, then writes their own sentence about repeat checks. | A choice of fixed model values and sentence. |
| plots-explain | 6 | Free-choice challenge: learner picks four or five store names and their own sales numbers for the sorted bar chart. | A choice of fixed store names and sales values. |
| plots-explain | 12 | Free-choice challenge: learner picks eleven numbers for dots and chooses an optional outlier for the box plot. | A choice of fixed dot values. |
| plots-explain | 13 | Free-choice challenge: learner chooses four labels and four sales values for the leading-bar chart. | A choice of fixed labels and sales values. |
| plots-explain | 18 | Free-choice challenge: learner picks four date labels and four sales values for the labelled bar chart. | A choice of fixed dates and sales values. |
| plots-explain | 24 | Free-choice challenge: learner picks four group names and four weeks of numbers for the panel story. | A choice of fixed group names and values. |
| plots-explain | 30 | Free-choice challenge: learner picks six x values and six rising y values for the fit and error panel. | A choice of fixed x and y values. |
| plots-explain | 36 | Free-choice challenge: learner picks four week labels and two lines of numbers for the two-line chart. | A choice of fixed labels and line values. |
| plots-explain | 39 | Free-choice challenge: learner chooses one small dataset, draws one chart and writes why it helps a friend. | A choice of fixed dataset, chart and sentence. |
| plots-explain | 40 | Free-choice exit ticket: learner picks all data for the four-chart report. | A choice of fixed data for all four charts. |
| projects-six | 5 | Free-choice challenge: learner makes their own sales table and picks their own amount threshold. | A choice of fixed table rows and threshold. |
| projects-six | 9 | Free-choice lesson: learner writes one plain reading sentence in their own words about the drink bar chart. | A choice of fixed sentence. |
| projects-six | 10 | Free-choice challenge: learner makes their own sales table or arrays and builds three charts. | A choice of fixed sales data. |
| projects-six | 15 | Free-choice challenge: learner makes their own orders table with bad date rows for parsing and gaps. | A choice of fixed order rows. |
| projects-six | 20 | Free-choice challenge: learner edits the Wordle-lite guesses list with their own five-letter words. | A choice of fixed guesses and secret word. |
| projects-six | 25 | Free-choice challenge: learner picks three categories and starting seeds for the text lines. | A choice of fixed categories and seeds. |
| projects-six | 30 | Free-choice challenge: learner builds their own whole-unit check run with their own cases. | A choice of fixed check cases. |
| vector-search | 6 | Free-choice prompt "score and cosine": the learner chooses their own values, words or approach. Pick your own three short documents with ids "d1", "d2" and "d3", and your own query with at least one word in common. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 12 | Free-choice prompt "matrix search top three": the learner chooses their own values, words or approach. Pick your own three short documents with ids "d1", "d2" and "d3", and your own query. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 17 | Free-choice prompt "close meaning, new words": the learner chooses their own values, words or approach. Choose your own two words and give each word a list of three meaning numbers. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 24 | Free-choice prompt "threshold, fast search": the learner chooses their own values, words or approach. Pick your own three short documents with ids "d1", "d2" and "d3", your own query, and your own minimum cosine score between 0 and 1. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 25 | Free-choice prompt "clean the query": the learner chooses their own values, words or approach. Clean your own query that has capitals, extra spaces and punctuation. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 30 | Free-choice prompt "query pipeline": the learner chooses their own values, words or approach. Pick your own noisy raw query with extra spaces, capital letters and punctuation, your own stop words, and your own three short documents with ids.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| vector-search | 36 | Free-choice prompt "weighted search report": the learner chooses their own values, words or approach. Pick your own four short documents with ids "d1", "d2", "d3" and "d4", and your own query with at least one word in common. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 5 | Free-choice prompt "draw a small image": the learner chooses their own values, words or approach. Draw your own small grey picture as a NumPy array. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 6 | Free-choice prompt "draw grey image": the learner chooses their own values, words or approach. Pick your own small grid of grey pixel values between 0 and 255 with np.array (for example a 4 by 4 grid). Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 12 | Free-choice prompt "flip and crop": the learner chooses their own values, words or approach. Pick your own small 2D array shape_pic with np.array of at least 3 rows and 4 columns. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 18 | Free-choice prompt "grey, blur, edge": the learner chooses their own values, words or approach. Build your own small colour picture rgb with np.array of at least 3 by 3 by 3, with values between 0 and 255. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 24 | Free-choice prompt "zoom and photo size": the learner chooses their own values, words or approach. Pick your own small picture shape_pic with np.array of at least 3 rows and 3 columns. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 29 | Free-choice prompt "image as a table": the learner chooses their own values, words or approach. Make your own 3 by 4 grey picture pic with whole numbers from 0 to 255. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| images-as-numbers | 30 | Free-choice prompt "scaled image": the learner chooses their own values, words or approach. Pick your own small grid of whole numbers between 0 and 255 with np.array called pic. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 4 | Free-choice prompt "memoize with a dict": the learner chooses their own values, words or approach. Memoize a small function of your choice with a dictionary called cache. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 6 | Free-choice prompt "dict cache": the learner chooses their own values, words or approach. Build a dictionary cache and a list calls. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 8 | Free-choice prompt "your own hits and misses": the learner chooses their own values, words or approach. Pick a small function of your choice and decorate it with lru_cache. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 12 | Free-choice prompt "lru_cache proof": the learner chooses their own values, words or approach. Decorate steps with lru_cache. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 18 | Free-choice prompt "class cache": the learner chooses their own values, words or approach. Write a class LRUCache with a size limit, an OrderedDict store, a hit count and a miss count, plus get and put methods. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 24 | Free-choice prompt "pipeline cache": the learner chooses their own values, words or approach. Cache CSV loads and feature builds by version. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 30 | Free-choice prompt "version cache": the learner chooses their own values, words or approach. Use a versioned value cache with key version and rack. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| caching-memoizing | 36 | Free-choice prompt "stats cache": the learner chooses their own values, words or approach. Use a table with your own columns "x" and "y", each with at least four numbers. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 4 | Free-choice prompt "hints on variables": the learner chooses their own values, words or approach. Choose your own value for three hinted variables: one int, one float and one str. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 6 | Free-choice prompt "basic hints": the learner chooses their own values, words or approach. Define three hinted functions: average takes stamp as a list of int and returns a float; label takes ticket as str and times as int and returns str.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 12 | Free-choice prompt "union and None": the learner chooses their own values, words or approach. Import Optional and get_type_hints from typing. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 18 | Free-choice prompt "TypedDict shape": the learner chooses their own values, words or approach. Import get_type_hints and TypedDict from typing. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 24 | Free-choice prompt "manual check": the learner chooses their own values, words or approach. Define safe_add with a and pattern hinted as int and a return hint of int, returning their sum. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 30 | Free-choice prompt "basket with a callable rule": the learner chooses their own values, words or approach. Import TypedDict, Callable and get_type_hints from typing. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 31 | Free-choice prompt "hints as team docs": the learner chooses their own values, words or approach. Write your own small typed function with a one-line docstring, call it, and print the result and the docstring with print. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 36 | Free-choice prompt "gradual check": the learner chooses their own values, words or approach. Import TypedDict, NotRequired and get_type_hints from typing. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| type-hints | 40 | Free-choice prompt "type hints exit": the learner chooses their own values, words or approach. Build your own typed shopping basket. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 6 | Free-choice prompt "files and text": the learner chooses their own values, words or approach. Pick your own three short words. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 12 | Free-choice prompt "CSV reading": the learner chooses their own values, words or approach. Pick your own two names, one comment with a comma inside quotes, and two marks where one mark is missing. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 18 | Free-choice prompt "JSON basics": the learner chooses their own values, words or approach. Pick your own model name, at least three rows with whole x values, and at least two tags. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 22 | Free-choice prompt "your own json stream round trip": the learner chooses their own values, words or approach. Choose your own dictionary with some text and a list of numbers. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 24 | Free-choice prompt "records and JSONL": the learner chooses their own values, words or approach. Pick your own three records with ids, where each record has an "x" value and one record has no "x" key. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 25 | Free-choice prompt "settings file edit": the learner chooses their own values, words or approach. Make your own settings dict with an epochs value and a rate value. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 30 | Free-choice prompt "model and errors": the learner chooses their own values, words or approach. Pick your own small model dict with a name, a weights list of at least two numbers, and a bias. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| files-and-json-deeper | 36 | Free-choice prompt "files and JSON": the learner chooses their own values, words or approach. Pick your own CSV text with header "user,note,mark" and two rows, where one note has a comma inside quotes and one mark is empty. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-seven | 5 | Free-choice prompt "tiny search": the learner chooses their own values, words or approach. Pick your own four short texts with ids "1" to "4" and your own query with two words. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-seven | 10 | Free-choice prompt "picture tool": the learner chooses their own values, words or approach. Pick your own 3 by 3 grey grid with values between 0 and 255, and your own threshold between 1 and 254. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-seven | 12 | Free-choice prompt "higher or lower hint": the learner chooses their own values, words or approach. Pick a secret number between 1 and 100 and a short list of guesses. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-seven | 15 | Free-choice prompt "memory number guess": the learner chooses their own values, words or approach. Play Number Guess with a memory. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 6 | Free-choice prompt "speed basics": the learner chooses their own values, words or approach. Pick a big table size (rows and cols) and a small table size (small_rows and small_cols). Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 10 | Free-choice prompt "dict lookup vs list": the learner chooses their own values, words or approach. Choose a short list of your own numbers and one target value from that list. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 12 | Free-choice prompt "loops and lookups": the learner chooses their own values, words or approach. Pick a small ruler number and count a nested loop over range of ruler twice, adding one to steps and pairs inside the inner loop. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 18 | Free-choice prompt "faster loops": the learner chooses their own values, words or approach. Pick a number link from 4 to 12. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 24 | Free-choice prompt "vector steps": the learner chooses their own values, words or approach. Pick an array size pulse from 100 to 2000. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 30 | Free-choice prompt "fewer cells": the learner chooses their own values, words or approach. Pick eight ids for a table with header "id,a,b,score" where score is id times a number you pick; read it fully and read only "score" with usecols,.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 34 | Free-choice prompt "group sums with a dict": the learner chooses their own values, words or approach. Choose your own list of pairs, each with a short label and a number. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 36 | Free-choice prompt "speed check": the learner chooses their own values, words or approach. Pick two sizes for growth, for example [30, 300], and print linear growth, quadratic growth and extra log steps using the ceiling of np.log2. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| speed-of-code | 40 | Free-choice prompt "speed of code exit": the learner chooses their own values, words or approach. Pick a list my_dial of numbers with one duplicate. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 5 | Free-choice prompt "timed lookup challenge": the learner chooses their own values, words or approach. Pick a sorted list of at least five words and a target word from the list. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 10 | Free-choice prompt "cleaner challenge": the learner chooses their own values, words or approach. Write a stronger cleaner that keeps the best duplicate. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 15 | Free-choice prompt "shipment log digest": the learner chooses their own values, words or approach. Define ShipmentLines and ShipmentReader. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 20 | Free-choice prompt "choose your hangman word": the learner chooses their own values, words or approach. Play Hangman with a secret word you pick and a guesses list of single letters you choose. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 25 | Free-choice prompt "clear cache challenge": the learner chooses their own values, words or approach. Write a stronger memoize decorator with cache, calls and hits. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 28 | Free-choice prompt "your own sorted word lookup": the learner chooses their own values, words or approach. Build your own sorted index from at least five words of your choice. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-eight | 30 | Free-choice prompt "projects viii exit": the learner chooses their own values, words or approach. Build one program with all six parts on your data. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| real-data | 7 | Free-choice prompt "clean your own names": the learner chooses their own values, words or approach. Pick three of your own names with extra spaces and mixed capitals. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| real-data | 15 | Free-choice prompt "parse your own percents": the learner chooses their own values, words or approach. Write to_percent that returns None for missing text or text without a trailing percent sign, removes the percent sign, converts the rest to a float.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| real-data | 24 | Free-choice prompt "zero total with your teams": the learner chooses their own values, words or approach. Set csv_text to your own CSV text with header "team,amount" and at least seven rows: good whole amounts, a quoted amount with a comma, a percentage.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| real-data | 30 | Free-choice prompt "pandas filter on your orders": the learner chooses their own values, words or approach. Set csv_text to your own CSV text with header "name,region,amount,order_date" and at least six rows: some good rows with mixed case and extra space.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 6 | Free-choice prompt "argv audit with your own arguments": the learner chooses their own values, words or approach. Set sys.argv to a list with your own program name and at least four arguments: at least two flags that start with "--" and at least two values that.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 18 | Free-choice prompt "stdin filter with your own lines": the learner chooses their own values, words or approach. Set sys.stdin to io.StringIO of your own lines: at least three lines that start with "ok:" and a whole number, and at least two lines that do not s.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 21 | Free-choice prompt "your own default mode": the learner chooses their own values, words or approach. Create an argparse.ArgumentParser with your own program name. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 24 | Free-choice prompt "argparse command of your choice": the learner chooses their own values, words or approach. Create an argparse.ArgumentParser with your own program name. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 25 | Free-choice prompt "environment setting": the learner chooses their own values, words or approach. Pick your own app setting name, read it with os.environ.get and the fallback "normal", and print the value. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 30 | Free-choice prompt "table and path of your choice": the learner chooses their own values, words or approach. Set rows to a list holding a header row with "city" and "score" plus at least three data rows of your own city names and score texts. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| command-line | 36 | Free-choice prompt "complete report on your rows": the learner chooses their own values, words or approach. Set rows_text to your own CSV text with header "city,amount,status" and at least four rows: at least two rows with status "ok" and good whole-numbe.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 6 | Free-choice prompt "file picker with your names": the learner chooses their own values, words or approach. In a fresh temporary folder, make at least five files with names of your choice: at least two ending in ".csv" to keep, at least one other file typ.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 12 | Free-choice prompt "largest and smallest file count": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own three ".txt" files with different line counts (each at least one line). Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 18 | Free-choice prompt "copy your own files with a manifest": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own two or more ".txt" files with different line counts. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 23 | Free-choice prompt "no clock or raw dump": the learner chooses their own values, words or approach. Write one or two short sentences that explain why a repeatable folder report prints keys in "sorted" order and leaves out the clock. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 24 | Free-choice prompt "plan then rename parts": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own three ".txt" files with different names. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 26 | Free-choice prompt "total a column": the learner chooses their own values, words or approach. Make two csv files with your own amounts in a temporary folder, one line per amount. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 30 | Free-choice prompt "ledger combined report": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own "ledger" folder with at least two good ".csv" files and one bad ".csv" file whose amount is not a number.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 36 | Free-choice prompt "archive your own folder copy": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own "src" folder with two ".txt" files with different line counts. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| many-files | 40 | Free-choice prompt "inbox backup exit": the learner chooses their own values, words or approach. In a fresh temporary folder, make your own "inbox" folder with at least two good ".csv" files and one bad ".csv" file whose amount is not a number;.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-nine | 9 | Free-choice prompt "tidy table from your memo": the learner chooses their own values, words or approach. Set briefing to your own CSV memo text with header "name,amount,note" and at least four data rows: at least two good rows like " Ada , 6 , Order 21.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-nine | 14 | Free-choice prompt "corner shop game": the learner chooses their own values, words or approach. Build the Corner Shop game with your own choices. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-nine | 24 | Free-choice prompt "folder checker with your files": the learner chooses their own values, words or approach. Set sys.argv to a list with your own script name and one folder argument, like value. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-nine | 25 | Free-choice prompt "what repeatability does": the learner chooses their own values, words or approach. Make your own list rows of three name and value pairs, mixing in spaces or capital letters. Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
| projects-nine | 29 | Free-choice prompt "repeatable pipeline with your rows": the learner chooses their own values, words or approach. Write pipeline that builds counts by lowercase name from a list of [name, amount] pairs, adds integer amounts, and returns lines like "name:3" in s.... Fixed hidden cases would replace that choice. | A fixed-input version with named inputs and hidden cases. |
