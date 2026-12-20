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
