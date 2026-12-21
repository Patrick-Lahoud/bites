// Recursion: a function that calls itself, base cases, the unwind, loops and safe tests.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Recursion reference tab.

export const REC_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a function that calls itself",
    "ref": {
      "title": "recursion",
      "text": "A recursive function calls itself with a smaller input. It must have a base case where it stops.",
      "code": "def count_down(n):\n    if n == 0:\n        return\n    print(n)\n    count_down(n - 1)\n\ncount_down(3)\nprint(\"done\")",
      "line": "A recursive function calls itself with a smaller input"
    },
    "lesson": {
      "lead": "Recursion is a function that calls itself. The smallest example is a countdown from 3. The function prints a number, then calls itself with one less.",
      "steps": [
        "Write a function that takes a number n.",
        "Print n and call the same function with n - 1.",
        "Stop when n reaches 0; count_down(3) prints 3, 2, 1."
      ],
      "code": "def count_down(n):\n    if n == 0:\n        return\n    print(n)\n    count_down(n - 1)\n\ncount_down(3)\nprint(\"done\")",
      "tip": "Each call has its own value of n. Be sure every call gets a smaller input.",
      "output": "3\n2\n1\ndone"
    },
    "task": "Define {{fn:countdown}} to print numbers down from {{v:branch}}, stopping when {{v:branch}} reaches {{n:0}}. For each positive number, print {{v:branch}} and call {{fn:countdown}} with {{v:branch}} minus {{n:1}}. Call {{fn:countdown}} with {{n:5}}, then print the final line so the output is {{out:5\n4\n3\n2\n1\ngo!}}.",
    "expected": "5\n4\n3\n2\n1\ngo!",
    "hint": "Stop at branch == 0. Otherwise print branch, call countdown(branch - 1), then call countdown(5) and print go! at the end.",
    "require": {
      "re": /(?=[\s\S]*def\s+countdown)(?=[\s\S]*branch\s*==\s*0)(?=[\s\S]*countdown\s*\(\s*branch\s*-\s*1\s*\))(?=[\s\S]*countdown\s*\(\s*5\s*\))(?=[\s\S]*"go!")/,
      "message": "Define countdown with a stop at zero, call it with branch - 1, then call countdown(5) and print go!."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "the base case",
    "ref": {
      "title": "base case",
      "text": "The base case is the input where the function stops calling itself. Without it, the function calls itself forever.",
      "code": "def count_down(n):\n    if n == 0:\n        print(\"base case: stop\")\n        return\n    print(n)\n    count_down(n - 1)\n\ncount_down(3)",
      "line": "The base case is the input where the function stops calling itself"
    },
    "lesson": {
      "lead": "The base case is the input where the function stops. It is the door out of the recursion. Every recursive function needs at least one base case.",
      "steps": [
        "Find the smallest input where the answer is known.",
        "Write an if for that input and return.",
        "Make sure every other call moves toward that base case."
      ],
      "code": "def count_down(n):\n    if n == 0:\n        print(\"base case: stop at 0\")\n        return\n    print(\"count:\", n)\n    count_down(n - 1)\n\ncount_down(3)\nprint(\"safe\")",
      "tip": "The base case stops the chain. Without it, the calls never stop.",
      "output": "count: 3\ncount: 2\ncount: 1\nbase case: stop at 0\nsafe"
    },
    "task": "Define {{fn:blast}} to print {{s:\"liftoff\"}} and return when {{v:n}} is {{n:0}}. Otherwise print {{v:n}} and call {{fn:blast}} with {{v:n}} minus {{n:1}}. Call {{fn:blast}} with {{n:2}} so the output is {{out:2\n1\nliftoff}}.",
    "expected": "2\n1\nliftoff",
    "hint": "Put the n == 0 base case first; it prints liftoff and returns. Print n only for positive n, then call blast(n - 1).",
    "require": {
      "re": /(?=[\s\S]*def\s+blast)(?=[\s\S]*n\s*==\s*0)(?=[\s\S]*return)(?=[\s\S]*"liftoff")(?=[\s\S]*blast\s*\(\s*n\s*-\s*1\s*\))(?=[\s\S]*blast\s*\(\s*2\s*\))/,
      "message": "Check n == 0 first, print liftoff and return; otherwise print n and call blast(n - 1)."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "no base case, shown safely",
    "ref": {
      "title": "guard the depth",
      "text": "A recursive function with no base case keeps calling itself until Python stops with RecursionError. To show this safely, add a depth counter and stop after a set number of calls.",
      "code": "def no_base(n, depth=0):\n    if depth == 5:\n        print(\"guard: stopped at depth\", depth)\n        return\n    print(n)\n    no_base(n - 1, depth + 1)\n\nno_base(3)",
      "line": "A recursive function with no base case keeps calling itself until Python stops with…"
    },
    "lesson": {
      "lead": "What happens with no base case? The function calls itself forever, or until Python raises RecursionError. In a lesson we show it safely with a guard. The extra depth value counts the calls and stops at a small limit.",
      "steps": [
        "Add depth=0 to the function.",
        "Stop when depth reaches the guard limit.",
        "Call again with depth + 1."
      ],
      "code": "def no_base(n, depth=0):\n    if depth == 5:\n        print(\"guard: stopped at depth\", depth)\n        return\n    print(\"call:\", n, \"depth:\", depth)\n    no_base(n - 1, depth + 1)\n\nno_base(3)\nprint(\"no base case would never stop on its own\")",
      "tip": "The guard is not the base case. It is a safety stop so the lesson can show the danger without hanging.",
      "output": "call: 3 depth: 0\ncall: 2 depth: 1\ncall: 1 depth: 2\ncall: 0 depth: 3\ncall: -1 depth: 4\nguard: stopped at depth 5\nno base case would never stop on its own"
    },
    "task": "Define {{fn:drift}} with {{v:bough}} and {{v:depth}} starting at {{n:0}}. When {{v:depth}} equals {{n:3}}, print {{s:\"guard\"}} and return. Otherwise print {{v:bough}} and call {{fn:drift}} with {{v:bough}} plus {{n:1}} and {{v:depth}} plus {{n:1}}. Call {{fn:drift}} with {{n:4}} so the output is {{out:4\n5\n6\nguard}}.",
    "expected": "4\n5\n6\nguard",
    "hint": "Check depth == 3 at the top and print guard. Otherwise print bough and call drift(bough + 1, depth + 1).",
    "require": {
      "re": /(?=[\s\S]*def\s+drift)(?=[\s\S]*depth\s*==\s*3)(?=[\s\S]*"guard")(?=[\s\S]*depth\s*\+\s*1)(?=[\s\S]*drift\s*\(\s*4\s*\))/,
      "message": "Use the depth guard that stops at 3, then call drift(4)."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "the unwind",
    "ref": {
      "title": "the unwind",
      "text": "Once the base case is hit, the calls return one by one. The last call returns first, then the one before it.",
      "code": "def count_down(n):\n    if n == 0:\n        return 0\n    result = count_down(n - 1)\n    print(\"up:\", n, \"got\", result)\n    return result + n\n\nprint(\"total:\", count_down(3))",
      "line": "Once the base case is hit, the calls return one by one"
    },
    "lesson": {
      "lead": "After the base case, the work comes back up the chain. The call to 0 returns first. Then 1 gets that answer, then 2, then 3. This is the unwind.",
      "steps": [
        "Let the base case return a value.",
        "Save the result of the recursive call.",
        "Use that result, then return your own value."
      ],
      "code": "def count_down(n):\n    if n == 0:\n        return 0\n    print(\"down:\", n)\n    result = count_down(n - 1)\n    print(\"up:\", n, \"got\", result)\n    return result + n\n\nmy_root = count_down(3)\nprint(\"total:\", my_root)",
      "tip": "The code before the recursive call runs on the way down. The code after it runs on the way up.",
      "output": "down: 3\ndown: 2\ndown: 1\nup: 1 got 0\nup: 2 got 1\nup: 3 got 3\ntotal: 6"
    },
    "task": "Define {{fn:sum_down}} to return {{n:0}} when {{v:twig}} is {{n:0}}. Otherwise print {{s:\"in\"}} and {{v:twig}}, set {{v:root}} to {{fn:sum_down}} of {{v:twig}} minus {{n:1}}, print {{s:\"out\"}}, {{v:twig}} and {{v:root}}, then return {{v:root}} plus {{v:twig}}. Store {{fn:sum_down}} of {{n:2}} in {{v:stem}} and print {{s:\"sum:\"}} with {{v:stem}} so the output is {{out:in 2\nin 1\nout 1 0\nout 2 1\nsum: 3}}.",
    "expected": "in 2\nin 1\nout 1 0\nout 2 1\nsum: 3",
    "hint": "Save root = sum_down(twig - 1), print the out line, and return root + twig. At the top level print sum: and the returned stem.",
    "require": {
      "re": /(?=[\s\S]*def\s+sum_down)(?=[\s\S]*sum_down\s*\(\s*twig\s*-\s*1\s*\))(?=[\s\S]*root\s*\+\s*twig)(?=[\s\S]*"in")(?=[\s\S]*"out")(?=[\s\S]*"sum:")/,
      "message": "Use the value returned by sum_down(twig - 1), print the in and out lines, and return root + twig."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "print before and after the call",
    "ref": {
      "title": "see the down and up order",
      "text": "To see the down and up order, print before the recursive call and after it. The before lines go down the chain; the after lines come back up.",
      "code": "def visit(n):\n    print(\"enter\", n)\n    if n > 0:\n        visit(n - 1)\n    print(\"leave\", n)\n\nvisit(3)",
      "line": "To see the down and up order, print before the recursive call and after it"
    },
    "lesson": {
      "lead": "A print before the call runs on the way down. A print after the call runs on the way up. This shows the order of the whole chain.",
      "steps": [
        "Print before the recursive call.",
        "Call the function with a smaller input.",
        "Print after the call returns."
      ],
      "code": "def visit(n):\n    print(\"enter\", n)\n    if n > 0:\n        visit(n - 1)\n    print(\"leave\", n)\n\nvisit(3)",
      "tip": "The leave lines come in the opposite order from the enter lines.",
      "output": "enter 3\nenter 2\nenter 1\nenter 0\nleave 0\nleave 1\nleave 2\nleave 3"
    },
    "task": "Define {{fn:trace}} to print {{s:\"start\"}} and {{v:bud}}. If {{v:bud}} is above {{n:0}}, call {{fn:trace}} with {{v:bud}} minus {{n:1}}; after that, print {{s:\"end\"}} and {{v:bud}}. Call {{fn:trace}} with {{n:1}} so the output is {{out:start 1\nstart 0\nend 0\nend 1}}.",
    "expected": "start 1\nstart 0\nend 0\nend 1",
    "hint": "Print start before the recursive call and end after the if block, so the end lines come back in reverse.",
    "require": {
      "re": /(?=[\s\S]*def\s+trace)(?=[\s\S]*"start")(?=[\s\S]*trace\s*\(\s*bud\s*-\s*1\s*\))(?=[\s\S]*"end")(?=[\s\S]*trace\s*\(\s*1\s*\))/,
      "message": "Print start and bud, recurse when bud > 0, then print end and bud."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "tick, ground and lift trace",
    "intro": "No new words. Trace your own recursive countdown with tick, ground and lift.",
    "task": "Define {{fn:countdown_echo}} with {{v:k}} to print {{s:\"tick\"}} and k. When k is {{n:0}}, print {{s:\"ground\"}} and return. Otherwise call countdown_echo with k minus {{n:1}}, then print {{s:\"lift\"}} and k. Set {{v:start}} = {{n:3}}, call countdown_echo(start), then print {{s:\"clear\"}}. Output: {{out:tick 3\\ntick 2\\ntick 1\\ntick 0\\nground\\nlift 1\\nlift 2\\nlift 3\\nclear}}",
    "expected": "tick 3\ntick 2\ntick 1\ntick 0\nground\nlift 1\nlift 2\nlift 3\nclear",
    "require": {
      "re": /(?=[\s\S]*def\s+countdown_echo\s*\()(?=[\s\S]*if\s+k\s*==\s*0\s*:)(?=[\s\S]*print\s*\(\s*["']tick["'])(?=[\s\S]*print\s*\(\s*["']ground["'])(?=[\s\S]*countdown_echo\s*\(\s*k\s*-\s*1\s*\))(?=[\s\S]*print\s*\(\s*["']lift["'])(?=[\s\S]*\bstart\s*=\s*\d+)(?=[\s\S]*countdown_echo\s*\(\s*start\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use a base case at zero, print tick before the call and lift after it, then print clear."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "recursion versus a loop",
    "ref": {
      "title": "same job, two ways",
      "text": "A countdown can be written with recursion or with a loop. The loop uses a while or for line and no extra calls.",
      "code": "def count_rec(n):\n    if n == 0:\n        return\n    print(n)\n    count_rec(n - 1)\n\ndef count_loop(n):\n    while n > 0:\n        print(n)\n        n = n - 1\n\ncount_rec(3)\nprint(\"--\")\ncount_loop(3)",
      "line": "A countdown can be written with recursion or with a loop"
    },
    "lesson": {
      "lead": "The same countdown can use recursion or a loop. The recursive version calls itself. The loop version changes n inside a while line. Both give the same output.",
      "steps": [
        "Write the countdown with a recursive function.",
        "Write it again with a while loop.",
        "Compare the printed lines."
      ],
      "code": "def count_rec(n):\n    if n == 0:\n        return\n    print(n)\n    count_rec(n - 1)\n\ndef count_loop(n):\n    while n > 0:\n        print(n)\n        n = n - 1\n\ncount_rec(3)\nprint(\"-- loop --\")\ncount_loop(3)",
      "tip": "The loop keeps the state in the variable n. The recursive version keeps it in the call chain.",
      "output": "3\n2\n1\n-- loop --\n3\n2\n1"
    },
    "task": "Define {{fn:rec_count}} to print {{v:n}} and call itself with {{v:n}} minus {{n:1}} until {{v:n}} reaches {{n:0}}. Define {{fn:loop_count}} to print {{v:n}} and subtract {{n:1}} from {{v:n}} while {{v:n}} is above {{n:0}}. Print {{s:\"rec:\"}}, call {{fn:rec_count}} with {{n:4}}, print {{s:\"loop:\"}}, then call {{fn:loop_count}} with {{n:4}} so the output is {{out:rec:\n4\n3\n2\n1\nloop:\n4\n3\n2\n1}}.",
    "expected": "rec:\n4\n3\n2\n1\nloop:\n4\n3\n2\n1",
    "hint": "rec_count stops at n == 0 and otherwise prints n then calls itself with n - 1. loop_count prints and subtracts inside while n > 0.",
    "require": {
      "re": /(?=[\s\S]*def\s+rec_count)(?=[\s\S]*def\s+loop_count)(?=[\s\S]*while)(?=[\s\S]*rec_count\s*\(\s*n\s*-\s*1\s*\))(?=[\s\S]*"rec:")(?=[\s\S]*"loop:")/,
      "message": "Write both countdowns, one recursive and one with a while loop, then run each with 4."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "when to pick each",
    "ref": {
      "title": "recursion or loop",
      "text": "Pick a loop for simple repetition over a list or a count. Pick recursion when the data is nested, like folders, or when a problem splits into smaller copies of itself.",
      "code": "for my_burrow in [3, 2, 1]:\n    print(my_burrow)\n\ndef show(my_den):\n    for my_lair in my_den:\n        if isinstance(my_lair, list):\n            show(my_lair)\n        else:\n            print(my_lair)\n\nshow([1, [2, 3]])",
      "line": "Pick a loop for simple repetition over a list or a count"
    },
    "lesson": {
      "lead": "When should you pick recursion, and when a loop? Use a loop for a flat list or a simple count. Use recursion when the data is nested or the problem has smaller copies of itself.",
      "steps": [
        "Pick a loop for a simple count or a flat list.",
        "Pick recursion for nested data or branching problems.",
        "Pick a loop when the depth can be very large."
      ],
      "code": "print(\"loop for a flat count:\")\nfor my_bud in range(3, 0, -1):\n    print(my_bud)\n\ndef show(my_bloom):\n    for my_nest in my_bloom:\n        if isinstance(my_nest, list):\n            show(my_nest)\n        else:\n            print(\"item:\", my_nest)\n\nprint(\"recursion for nested data:\")\nshow([1, [2, [3]]])",
      "tip": "Use the simpler tool for the job. A loop is easy to read for a flat list; recursion is natural for nested data.",
      "output": "loop for a flat count:\n3\n2\n1\nrecursion for nested data:\nitem: 1\nitem: 2\nitem: 3"
    },
    "task": "In one printed line in your own words, name a job where a loop is the better choice and a job where recursion is the better choice. Use {{fn:print}}.",
    "expected": "",
    "hint": "For example: print(\"loop for a flat list; recursion for nested data\").",
    "require": {
      "re": /print\s*\(/,
      "message": "Use print() to show your one-line answer."
    },
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "factorial by recursion",
    "ref": {
      "title": "factorial",
      "text": "factorial(n) is the product of all whole numbers from 1 to n. 3!",
      "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(3))",
      "line": "Factorial(n) is the product of all whole numbers from 1 to n"
    },
    "lesson": {
      "lead": "A factorial multiplies a whole number by every smaller whole number. 1! = 1, 2! = 2, 3! = 6. The recursive rule is simple: factorial(0) is 1, and factorial(n) is n times factorial(n - 1).",
      "steps": [
        "Write the base case: factorial(0) returns 1.",
        "For any larger n, return n * factorial(n - 1).",
        "Each call uses a smaller n."
      ],
      "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nfor n in [0, 1, 2, 3, 4]:\n    print(n, \"! =\", factorial(n))",
      "tip": "factorial(0) is 1 by definition. From there, each step multiplies by the next whole number.",
      "output": "0 ! = 1\n1 ! = 1\n2 ! = 2\n3 ! = 6\n4 ! = 24"
    },
    "task": "Define {{fn:fact}} to return {{n:1}} when {{v:bloom}} is {{n:0}} and otherwise return {{v:bloom}} times {{fn:fact}} of {{v:bloom}} minus {{n:1}}. Print {{s:\"fact 5:\"}} with {{fn:fact}} of {{n:5}} and {{s:\"fact 6:\"}} with {{fn:fact}} of {{n:6}} on separate lines so the output is {{out:fact 5: 120\nfact 6: 720}}.",
    "expected": "fact 5: 120\nfact 6: 720",
    "hint": "Return 1 for bloom == 0. Otherwise return bloom * fact(bloom - 1).",
    "require": {
      "re": /(?=[\s\S]*def\s+fact)(?=[\s\S]*fact\s*\(\s*bloom\s*-\s*1\s*\))(?=[\s\S]*bloom\s*\*\s*fact)(?=[\s\S]*"fact 5:")(?=[\s\S]*"fact 6:")/,
      "message": "Write fact with a base case of 1 and a recursive call with bloom - 1."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "factorial with a loop",
    "ref": {
      "title": "factorial with a loop",
      "text": "A loop gives the same factorial answer with no recursive calls. Start at 1, multiply by each number from 2 to n.",
      "code": "def factorial_loop(n):\n    result = 1\n    for k in range(2, n + 1):\n        result = result * k\n    return result\n\nprint(factorial_loop(4))",
      "line": "A loop gives the same factorial answer with no recursive calls"
    },
    "lesson": {
      "lead": "A loop gives the same factorial answer with no recursive calls. Start result at 1 and multiply by every number from 2 to n.",
      "steps": [
        "Start result at 1.",
        "Loop k from 2 to n.",
        "Multiply result by k and return it."
      ],
      "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\ndef factorial_loop(n):\n    result = 1\n    for k in range(2, n + 1):\n        result = result * k\n    return result\n\nfor n in [3, 4, 5]:\n    print(n, \"rec:\", factorial(n), \"loop:\", factorial_loop(n))",
      "tip": "For n = 0 or 1 the loop does no turns and returns 1, which is correct.",
      "output": "3 rec: 6 loop: 6\n4 rec: 24 loop: 24\n5 rec: 120 loop: 120"
    },
    "task": "Define {{fn:fact_loop}} to start {{v:nest}} at {{n:1}}, multiply it by each {{v:k}} in {{fn:range}} from {{n:2}} through {{v:n}}, and return {{v:nest}}. Print {{s:\"loop 6:\"}} with {{fn:fact_loop}} of {{n:6}} and {{s:\"loop 7:\"}} with {{fn:fact_loop}} of {{n:7}} so the output is {{out:loop 6: 720\nloop 7: 5040}}.",
    "expected": "loop 6: 720\nloop 7: 5040",
    "hint": "Set nest = 1. Use for k in range(2, n + 1): and multiply nest by k. Return nest.",
    "require": {
      "re": /(?=[\s\S]*def\s+fact_loop)(?=[\s\S]*range\s*\(\s*2\s*,\s*n\s*\+\s*1\s*\))(?=[\s\S]*nest\s*=\s*nest\s*\*\s*k)(?=[\s\S]*"loop 6:")(?=[\s\S]*"loop 7:")/,
      "message": "Write fact_loop with a range loop that multiplies nest by k."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "sum a list by recursion",
    "ref": {
      "title": "sum by recursion",
      "text": "To sum a list by recursion, add the first item to the sum of the rest. The base case is an empty list, whose sum is 0.",
      "code": "def total(nums):\n    if len(nums) == 0:\n        return 0\n    return nums[0] + total(nums[1:])\n\nprint(total([1, 2, 3, 4]))",
      "line": "To sum a list by recursion, add the first item to the sum of the rest"
    },
    "lesson": {
      "lead": "To sum a list by recursion, add the first item to the sum of the rest. The base case is an empty list, whose sum is 0.",
      "steps": [
        "Base case: an empty list has sum 0.",
        "Take the first item: nums[0].",
        "Add it to total(nums[1:])."
      ],
      "code": "def total(nums):\n    if len(nums) == 0:\n        print(\"base: empty list\")\n        return 0\n    first = nums[0]\n    rest = total(nums[1:])\n    return first + rest\n\nprint(\"sum:\", total([1, 2, 3, 4]))",
      "tip": "nums[1:] is the rest of the list. It is one item shorter, so the recursion moves toward the empty list.",
      "output": "base: empty list\nsum: 10"
    },
    "task": "Define {{fn:add_all}} to return {{n:0}} for an empty list and otherwise return the first number plus {{fn:add_all}} of the rest. Set {{v:burrow}} to a list holding {{n:3}}, {{n:1}} and {{n:4}}. Print {{s:\"sum:\"}} with {{fn:add_all}} of {{v:burrow}} and {{s:\"empty:\"}} with {{fn:add_all}} of an empty list so the output is {{out:sum: 8\nempty: 0}}.",
    "expected": "sum: 8\nempty: 0",
    "hint": "Check len(burrow) == 0 first and return 0. Otherwise return burrow[0] + add_all(burrow[1:]).",
    "require": {
      "re": /(?=[\s\S]*def\s+add_all)(?=[\s\S]*len\s*\(\s*burrow\s*\))(?=[\s\S]*burrow\s*\[\s*0\s*\])(?=[\s\S]*burrow\s*\[\s*1\s*:\s*\])(?=[\s\S]*"sum:")(?=[\s\S]*"empty:")/,
      "message": "Write add_all with an empty-list base case and a call on burrow[1:]."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "product both ways with list sum",
    "intro": "No new words. Compare your own recursive product, loop product and list sum.",
    "task": "Define {{fn:prod}} to return {{n:1}} at {{n:0}} and otherwise multiply {{v:m}} by prod(m - 1). Define {{fn:prod_loop}} with a running product from {{n:2}} through {{v:m}}. Define {{fn:add_list}} to return {{n:0}} for an empty list and otherwise add the first number to add_list of the rest. Set {{v:number}} = {{n:5}} and {{v:nums}} = [{{n:2}}, {{n:4}}, {{n:6}}]. Print {{s:\"prod:\"}} with prod(number) and {{s:\"loop:\"}} with prod_loop(number) on the same line. Print {{s:\"sum:\"}} with add_list(nums) and {{s:\"empty:\"}} with add_list of an empty list. Output: {{out:prod: 120 loop: 120\\nsum: 12 empty: 0}}",
    "expected": "prod: 120 loop: 120\nsum: 12 empty: 0",
    "require": {
      "re": /(?=[\s\S]*def\s+prod\s*\()(?=[\s\S]*return\s+m\s*\*\s*prod\s*\(\s*m\s*-\s*1\s*\))(?=[\s\S]*def\s+prod_loop\s*\()(?=[\s\S]*for\s+n\s+in\s+range\s*\(\s*2\s*,\s*m\s*\+\s*1\s*\))(?=[\s\S]*def\s+add_list\s*\()(?=[\s\S]*return\s+nums\s*\[\s*0\s*\]\s*\+\s*add_list\s*\(\s*nums\s*\[\s*1\s*:\s*\]\s*\))(?=[\s\S]*\bnumber\s*=\s*\d+)(?=[\s\S]*\bnums\s*=\s*\[)(?=[\s\S]*print\s*\()/,
      "message": "Write prod, prod_loop and add_list, then print both products and the sums."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "sum a list with a loop",
    "ref": {
      "title": "sum with a loop",
      "text": "The loop version of a list sum starts at 0 and adds each item. It uses no extra calls and works for any length.",
      "code": "def total_loop(my_valley):\n    result = 0\n    for n in my_valley:\n        result = result + n\n    return result\n\nprint(total_loop([1, 2, 3, 4]))",
      "line": "The loop version of a list sum starts at 0 and adds each item"
    },
    "lesson": {
      "lead": "The loop version of a list sum starts at 0 and adds each item. It uses no extra calls and works for any list length.",
      "steps": [
        "Start result at 0.",
        "Loop over each number in the list.",
        "Add the number to result and return it."
      ],
      "code": "def total(my_hill):\n    if len(my_hill) == 0:\n        return 0\n    return my_hill[0] + total(my_hill[1:])\n\ndef total_loop(my_hill):\n    result = 0\n    for n in my_hill:\n        result = result + n\n    return result\n\nprint(\"3 items rec:\", total([1, 2, 3]))\nprint(\"3 items loop:\", total_loop([1, 2, 3]))\nprint(\"empty loop:\", total_loop([]))",
      "tip": "For an empty list the loop body does not run and result stays 0.",
      "output": "3 items rec: 6\n3 items loop: 6\nempty loop: 0"
    },
    "task": "Define {{fn:total_loop}} to start {{v:den}} at {{n:0}}, add each number in {{v:lair}} to {{v:den}}, and return it. Print {{s:\"loop 4:\"}} with {{fn:total_loop}} of the list {{n:2}}, {{n:5}}, {{n:1}} and {{n:4}}, then print {{s:\"empty loop:\"}} with {{fn:total_loop}} of an empty list so the output is {{out:loop 4: 12\nempty loop: 0}}.",
    "expected": "loop 4: 12\nempty loop: 0",
    "hint": "Set den = 0. Loop for n in lair and do den = den + n. Return den.",
    "require": {
      "re": /(?=[\s\S]*def\s+total_loop)(?=[\s\S]*for\s+n\s+in\s+lair)(?=[\s\S]*den\s*=\s*den\s*\+\s*n)(?=[\s\S]*"loop 4:")(?=[\s\S]*"empty loop:")/,
      "message": "Write total_loop with a for loop over lair and test it on a list and an empty list."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "count items in a nested list",
    "ref": {
      "title": "count leaves in a nested list",
      "text": "A nested list holds items inside other lists. To count the real items, loop over the outer list.",
      "code": "def count_items(items):\n    total = 0\n    for item in items:\n        if isinstance(item, list):\n            total = total + count_items(item)\n        else:\n            total = total + 1\n    return total\n\nprint(count_items([1, [2, 3], [4, [5]]]))",
      "line": "A nested list holds items inside other lists"
    },
    "lesson": {
      "lead": "A nested list holds items inside other lists. To count the real items, loop over the outer list. If an item is a list, count it with a recursive call; otherwise add 1.",
      "steps": [
        "Start total at 0 for the current level.",
        "If an item is a list, add count_items(item).",
        "Otherwise add 1 for that one item."
      ],
      "code": "def count_items(items):\n    total = 0\n    for item in items:\n        if isinstance(item, list):\n            total = total + count_items(item)\n        else:\n            total = total + 1\n    return total\n\nprint(\"count:\", count_items([1, [2, 3], [4, [5]]]))\nprint(\"empty:\", count_items([]))",
      "tip": "An empty list has zero items. It returns 0 without any recursive calls.",
      "output": "count: 5\nempty: 0"
    },
    "task": "Set {{v:hive}} to a list holding {{n:1}}, a list with {{n:2}} and {{n:3}}, an empty list, and a list holding a list with {{n:4}}. Define {{fn:count_leaves}} to start {{v:mound}} at {{n:0}}, loop over the items, add {{fn:count_leaves}} of an item when it is a list, otherwise add {{n:1}}, and return {{v:mound}}. Print {{s:\"leaves:\"}} with {{fn:count_leaves}} of {{v:hive}} and {{s:\"empty:\"}} with {{fn:count_leaves}} of an empty list so the output is {{out:leaves: 4\nempty: 0}}.",
    "expected": "leaves: 4\nempty: 0",
    "hint": "Use isinstance(item, list) inside the loop. Add count_leaves(item) for a list and 1 for anything else.",
    "require": {
      "re": /(?=[\s\S]*def\s+count_leaves)(?=[\s\S]*isinstance\s*\(\s*item\s*,\s*list\s*\))(?=[\s\S]*count_leaves\s*\(\s*item\s*\))(?=[\s\S]*return\s+mound)(?=[\s\S]*"leaves:")(?=[\s\S]*"empty:")/,
      "message": "Use isinstance to tell a list from a plain item, and recurse on inner lists."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "reverse your own word",
    "ref": {
      "title": "reverse text",
      "text": "To reverse text by recursion, reverse the rest of the text and put the first letter at the end. The base case is an empty string or one letter.",
      "code": "def reverse(text):\n    if len(text) <= 1:\n        return text\n    return reverse(text[1:]) + text[0]\n\nprint(reverse(\"leek\"))",
      "line": "To reverse text by recursion, reverse the rest of the text and put the first letter at the end"
    },
    "lesson": {
      "lead": "To reverse a word by recursion, take the first letter, reverse the rest, and put the first letter at the end. The base case is text with zero or one letter.",
      "steps": [
        "Base case: if len(text) <= 1, return text.",
        "Reverse the rest: reverse(text[1:]).",
        "Add the first letter at the end: + text[0]."
      ],
      "code": "def reverse(text):\n    if len(text) <= 1:\n        return text\n    return reverse(text[1:]) + text[0]\n\nfor word in [\"a\", \"leek\", \"fennel\"]:\n    print(word, \"->\", reverse(word))",
      "tip": "text[1:] is the word without its first letter. Each call removes one letter, so the base case is reached.",
      "output": "a -> a\nleek -> hsam\nfennel -> tsaor"
    },
    "task": "Define {{fn:rev}} to return {{v:text}} unchanged when its length is at most {{n:1}}, and otherwise put the first letter after rev of the rest. Set {{v:choice}} = {{s:\"straw\"}} and print {{s:\"reversed:\"}} followed by rev(choice). Then print a short sentence about choice and rev(choice). Output: {{out:reversed: warts\\nthe word straw reads warts backwards}}",
    "expected": "reversed: warts\nthe word straw reads warts backwards",
    "hint": "Use the named values and the requested recursive logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+rev\s*\()(?=[\s\S]*len\s*\(\s*text\s*\)\s*<=\s*1)(?=[\s\S]*rev\s*\(\s*text\s*\[\s*1\s*:\s*\]\s*\)\s*\+\s*text\s*\[\s*0\s*\])(?=[\s\S]*\bchoice\s*=\s*["'])(?=[\s\S]*print\s*\()/,
      "message": "Write a recursive rev function and print your reversed word."
    },
    "intro": "Free choice. Pick a word you like and reverse it with recursion."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "check a palindrome",
    "ref": {
      "title": "palindrome",
      "text": "A palindrome reads the same forward and backward, like level or noon. By recursion: compare the first and last letters; if they differ, return False; if they match, check the middle text.",
      "code": "def is_palindrome(text):\n    if len(text) <= 1:\n        return True\n    if text[0] != text[-1]:\n        return False\n    return is_palindrome(text[1:-1])\n\nprint(is_palindrome(\"level\"))",
      "line": "A palindrome reads the same forward and backward, like level or noon"
    },
    "lesson": {
      "lead": "A palindrome reads the same forward and backward, like level or noon. By recursion, compare the first and last letters. If they differ, return False. If they match, check the middle text.",
      "steps": [
        "Base case: zero or one letter is a palindrome.",
        "If text[0] != text[-1], return False.",
        "Otherwise check is_palindrome(text[1:-1])."
      ],
      "code": "def is_palindrome(text):\n    if len(text) <= 1:\n        return True\n    if text[0] != text[-1]:\n        return False\n    return is_palindrome(text[1:-1])\n\nfor my_basin in [\"level\", \"noon\", \"beet\", \"a\"]:\n    print(my_basin, is_palindrome(my_basin))",
      "tip": "The middle text is text[1:-1]. It drops the first and last letters and is shorter by two.",
      "output": "level True\nnoon True\nbeet False\na True"
    },
    "task": "Define {{fn:pal}} to return true when {{v:hill}} has at most {{n:1}} letter, return false when its first and last letters differ, and otherwise call {{fn:pal}} on the middle letters. Print the results for {{s:\"civic\"}}, {{s:\"python\"}} and {{s:\"kayak\"}} labelled so the output is {{out:civic: true\npython: false\nkayak: true}}.",
    "expected": "civic: true\npython: false\nkayak: true",
    "hint": "Return True for len(hill) <= 1. Return False when hill[0] != hill[-1]. Otherwise return pal(hill[1:-1]).",
    "require": {
      "re": /(?=[\s\S]*def\s+pal)(?=[\s\S]*len\s*\(\s*hill\s*\))(?=[\s\S]*hill\s*\[\s*0\s*\])(?=[\s\S]*hill\s*\[\s*-1\s*\])(?=[\s\S]*hill\s*\[\s*1\s*:\s*-1\s*\])(?=[\s\S]*"civic:")(?=[\s\S]*"python:")(?=[\s\S]*"kayak:")/,
      "message": "Compare the ends, recurse on the middle hill, and print all three labels."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the call stack in plain words",
    "ref": {
      "title": "the call stack",
      "text": "The call stack is the list of calls that are still waiting. When count_down(3) calls count_down(2), the first call waits.",
      "code": "def show(n, depth=0):\n    print(\"  \" * depth + \"call\", n, \"waits\")\n    if n > 0:\n        show(n - 1, depth + 1)\n    print(\"  \" * depth + \"call\", n, \"returns\")\n\nshow(3)",
      "line": "The call stack is the list of calls that are still waiting"
    },
    "lesson": {
      "lead": "The call stack is the list of calls that are still waiting. When one call makes another call, the first one waits. Each call waits for the one below it. The deepest call finishes first, then the others return one by one.",
      "steps": [
        "show(n) prints that call n is waiting.",
        "If n > 0, it calls show(n - 1) with one more depth.",
        "After the inner call returns, it prints that call n returns."
      ],
      "code": "def show(n, depth=0):\n    print(\"  \" * depth + \"call\", n, \"waits\")\n    if n > 0:\n        show(n - 1, depth + 1)\n    print(\"  \" * depth + \"call\", n, \"returns\")\n\nshow(3)",
      "tip": "The indentation shows the depth. The deepest call is the base case; it returns first.",
      "output": "call 3 waits\n  call 2 waits\n    call 1 waits\n      call 0 waits\n      call 0 returns\n    call 1 returns\n  call 2 returns\ncall 3 returns"
    },
    "task": "Define {{fn:stack}} with {{v:ridge}} and {{v:depth}} starting at {{n:0}}. Print {{s:\"|\"}} repeated {{v:depth}} times followed by {{s:\"open\"}} and {{v:ridge}}. If {{v:ridge}} is above {{n:0}}, call {{fn:stack}} with {{v:ridge}} minus {{n:1}} and {{v:depth}} plus {{n:1}}. Then print {{s:\"|\"}} repeated {{v:depth}} times followed by {{s:\"close\"}} and {{v:ridge}}. Call {{fn:stack}} with {{n:1}} so the output is {{out:open 1\n|open 0\n|close 0\nclose 1}}.",
    "expected": "open 1\n|open 0\n|close 0\nclose 1",
    "hint": "Build each prefix with \"|\" * depth before the word. Put the recursive call between the open and close prints.",
    "require": {
      "re": /(?=[\s\S]*def\s+stack)(?=[\s\S]*depth)(?=[\s\S]*"open")(?=[\s\S]*"close")(?=[\s\S]*depth\s*\+\s*1)(?=[\s\S]*stack\s*\(\s*1\s*\))/,
      "message": "Print the open line, recurse with one more depth, then print the close line."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "loop sum, flip and mirror stack",
    "intro": "No new words. Try your own sum, word flip, mirror check and stack trace.",
    "task": "Define {{fn:sum_loop}} to add every number in a list with a loop. Define {{fn:flip}} to return a word unchanged when its length is at most {{n:1}} and otherwise put its first letter after the flipped rest. Define {{fn:mirror}} to return true when a word reads the same both ways and false otherwise, using recursion. Define {{fn:stack_trace}} to print {{s:\"open\"}} and {{v:depth}}, call itself with depth plus {{n:1}} while depth is below {{v:limit}}, then print {{s:\"close\"}} and depth. Set {{v:nums}} = [{{n:1}}, {{n:2}}, {{n:3}}], {{v:word}} = {{s:\"star\"}}, {{v:same}} = {{s:\"level\"}}, {{v:other}} = {{s:\"river\"}}, {{v:limit}} = {{n:2}} and {{v:depth}} = {{n:0}}. Print {{s:\"sum:\"}} with sum_loop(nums), {{s:\"flip:\"}} with flip(word), {{s:\"yes:\"}} with mirror(same) and same, {{s:\"no:\"}} with mirror(other) and other, then call stack_trace(depth, limit). Output: {{out:sum: 6\\nflip: rats\\nyes: True level\\nno: False river\\nopen 0\\nopen 1\\nopen 2\\nclose 2\\nclose 1\\nclose 0}}",
    "expected": "sum: 6\nflip: rats\nyes: True level\nno: False river\nopen 0\nopen 1\nopen 2\nclose 2\nclose 1\nclose 0",
    "require": {
      "re": /(?=[\s\S]*def\s+sum_loop\s*\()(?=[\s\S]*for\s+n\s+in\s+nums)(?=[\s\S]*def\s+flip\s*\()(?=[\s\S]*flip\s*\(\s*word\s*\[\s*1\s*:\s*\]\s*\))(?=[\s\S]*def\s+mirror\s*\()(?=[\s\S]*mirror\s*\(\s*word\s*\[\s*1\s*:\s*-1\s*\]\s*\))(?=[\s\S]*def\s+stack_trace\s*\()(?=[\s\S]*print\s*\(\s*["']open["'])(?=[\s\S]*if\s+depth\s*<\s*limit)(?=[\s\S]*stack_trace\s*\(\s*depth\s*\+\s*1\s*,\s*limit\s*\))(?=[\s\S]*print\s*\(\s*["']close["'])(?=[\s\S]*\bnums\s*=\s*\[)(?=[\s\S]*\bword\s*=\s*["'])(?=[\s\S]*\bsame\s*=\s*["'])(?=[\s\S]*\bother\s*=\s*["'])(?=[\s\S]*\blimit\s*=\s*\d+)(?=[\s\S]*\bdepth\s*=\s*\d+)(?=[\s\S]*print\s*\()/,
      "message": "Write all four functions, then print the sum, flip, palindrome checks and trace."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "depth and safety: Python's default limit",
    "ref": {
      "title": "the recursion limit",
      "text": "Python stops deep recursion with RecursionError. The limit protects memory.",
      "code": "import sys\nprint(\"default limit:\", sys.getrecursionlimit())",
      "line": "Python stops deep recursion with RecursionError"
    },
    "lesson": {
      "lead": "Deep recursion hits a limit. Python keeps the call stack in memory, so it stops at a maximum depth with RecursionError. You can read the current limit with sys.getrecursionlimit().",
      "steps": [
        "Import sys.",
        "Print sys.getrecursionlimit().",
        "Remember that each recursive call uses one level of the limit."
      ],
      "code": "import sys\nprint(\"default limit:\", sys.getrecursionlimit())",
      "tip": "The limit is a safety net. It stops a runaway recursion before it uses all memory.",
      "output": "default limit: 1000"
    },
    "task": "Import {{v:sys}}. Set {{v:prefix}} = {{s:\"limit:\"}} and {{v:caution}} = {{s:\"leave room for calls\"}}. Use {{fn:print}} to show prefix with the recursion limit on the first line, then caution on the next line. Output: {{out:limit: 1000\\nleave room for calls}}",
    "expected": "limit: 1000\nleave room for calls",
    "hint": "Use the named values and the requested recursive logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+sys)(?=[\s\S]*\bprefix\s*=\s*["'])(?=[\s\S]*\bcaution\s*=\s*["'])(?=[\s\S]*sys\.getrecursionlimit\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Import sys, print the recursion limit, then print the caution line."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "deep recursion and the safer loop",
    "ref": {
      "title": "catch the limit, pick a loop",
      "text": "A function that calls itself forever hits RecursionError. Catch it with try/except to show the error safely.",
      "code": "import sys\n\ndef deep(n):\n    return deep(n + 1)\n\ntry:\n    deep(0)\nexcept RecursionError:\n    print(\"caught RecursionError\")\n\nprint(\"limit:\", sys.getrecursionlimit())",
      "line": "A function that calls itself forever hits RecursionError"
    },
    "lesson": {
      "lead": "A function that calls itself forever hits RecursionError. Catch it with try/except to show the error safely. For a plain count, a loop is safer because it does not use the call stack.",
      "steps": [
        "Call the deeply recursive function inside try.",
        "Catch RecursionError and print a safe message.",
        "Use a loop when the count can be large."
      ],
      "code": "import sys\n\ndef deep(n):\n    return deep(n + 1)\n\ntry:\n    deep(0)\nexcept RecursionError:\n    print(\"caught RecursionError\")\n\nprint(\"limit:\", sys.getrecursionlimit())\nprint(\"a loop is safer for a flat count\")",
      "tip": "The loop version of a countdown uses one variable and no extra calls, so it does not hit this limit.",
      "output": "caught RecursionError\nlimit: 1000\na loop is safer for a flat count"
    },
    "task": "Import {{v:sys}}. Define {{fn:runaway}} to return {{fn:runaway}} of {{v:peak}} plus {{n:1}}. Call {{fn:runaway}} with {{n:0}} inside a try block, catch {{fn:RecursionError}} and print {{s:\"safe: stopped\"}}. Then print the recursion limit, followed by the note flat counts use loops, so the full output is {{out:safe: stopped\nlimit: 1000\nflat counts use loops}}.",
    "expected": "safe: stopped\nlimit: 1000\nflat counts use loops",
    "hint": "Keep runaway(0) inside try and print the safe message in except RecursionError. Then print the limit and the note.",
    "require": {
      "re": /(?=[\s\S]*def\s+runaway)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+RecursionError)(?=[\s\S]*getrecursionlimit)(?=[\s\S]*"safe: stopped")(?=[\s\S]*"flat counts use loops")/,
      "message": "Catch RecursionError around runaway(0), then print the limit and the loop note."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "fibonacci by recursion",
    "ref": {
      "title": "fibonacci",
      "text": "Fibonacci numbers start 0, 1, 1, 2, 3, 5, 8. Each number is the sum of the two before it.",
      "code": "def fib(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
      "line": "Fibonacci numbers start 0, 1, 1, 2, 3, 5, 8"
    },
    "lesson": {
      "lead": "Fibonacci numbers start 0, 1, 1, 2, 3, 5, 8. Each number is the sum of the two before it. The recursive version has two base cases: 0 and 1.",
      "steps": [
        "Write two base cases: fib(0) returns 0, fib(1) returns 1.",
        "For larger n, call fib(n - 1) and fib(n - 2).",
        "Add the two answers."
      ],
      "code": "def fib(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nfor n in range(8):\n    print(n, \"->\", fib(n))",
      "tip": "There are two recursive calls. That branching is why Fibonacci is a classic recursion example.",
      "output": "0 -> 0\n1 -> 1\n2 -> 1\n3 -> 2\n4 -> 3\n5 -> 5\n6 -> 8\n7 -> 13"
    },
    "task": "Define {{fn:fib}} to return {{n:0}} at {{n:0}}, {{n:1}} at {{n:1}}, and otherwise add {{fn:fib}} of {{v:valley}} minus {{n:1}} and {{fn:fib}} of {{v:valley}} minus {{n:2}}. Print {{s:\"fib 6:\"}} with {{fn:fib}} of {{n:6}}, {{s:\"fib 9:\"}} with {{fn:fib}} of {{n:9}} and {{s:\"fib 11:\"}} with {{fn:fib}} of {{n:11}} so the output is {{out:fib 6: 8\nfib 9: 34\nfib 11: 89}}.",
    "expected": "fib 6: 8\nfib 9: 34\nfib 11: 89",
    "hint": "Use two base cases, valley == 0 and valley == 1. Then return fib(valley - 1) + fib(valley - 2).",
    "require": {
      "re": /(?=[\s\S]*def\s+fib)(?=[\s\S]*fib\s*\(\s*valley\s*-\s*1\s*\))(?=[\s\S]*fib\s*\(\s*valley\s*-\s*2\s*\))(?=[\s\S]*"fib 6:")(?=[\s\S]*"fib 11:")/,
      "message": "Use the two base cases and add fib(valley - 1) and fib(valley - 2)."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "fibonacci repeats calls",
    "ref": {
      "title": "count the calls",
      "text": "Recursive fib repeats the same work many times. fib(3) asks for fib(2) and fib(1); fib(2) asks for fib(1) and fib(0).",
      "code": "calls = 0\n\ndef fib(n):\n    global calls\n    calls = calls + 1\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(\"fib 6:\", fib(6))\nprint(\"calls:\", calls)",
      "line": "Recursive fib repeats the same work many times"
    },
    "lesson": {
      "lead": "Recursive fib repeats the same work many times. fib(3) asks for fib(2) and fib(1); fib(2) asks for fib(1) and fib(0). A counter shows how many calls happen.",
      "steps": [
        "Set calls = 0 before the function.",
        "Inside fib, add 1 to calls with global calls.",
        "After calling fib, print the result and calls."
      ],
      "code": "calls = 0\n\ndef fib(n):\n    global calls\n    calls = calls + 1\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(\"fib 6:\", fib(6))\nprint(\"calls:\", calls)",
      "tip": "For n = 6 the answer is 8, but the function makes 25 calls. Many calls repeat work already done.",
      "output": "fib 6: 8\ncalls: 25"
    },
    "task": "Set {{v:calls}} to {{n:0}}. Define {{fn:fib}} to add {{n:1}} to the global {{v:calls}}, return {{n:0}} at {{n:0}}, {{n:1}} at {{n:1}}, and otherwise return {{fn:fib}} of {{v:basin}} minus {{n:1}} plus {{fn:fib}} of {{v:basin}} minus {{n:2}}. Print {{s:\"fib 4:\"}} with {{fn:fib}} of {{n:4}} and {{s:\"calls:\"}} with {{v:calls}} so the output is {{out:fib 4: 3\ncalls: 9}}.",
    "expected": "fib 4: 3\ncalls: 9",
    "hint": "At the top of fib write global calls and calls = calls + 1 before the base cases. Then print the result and the counter.",
    "require": {
      "re": /(?=[\s\S]*global\s+calls)(?=[\s\S]*calls\s*=\s*calls\s*\+\s*1)(?=[\s\S]*def\s+fib)(?=[\s\S]*"fib 4:")(?=[\s\S]*"calls:")/,
      "message": "Count every fib call with the global calls counter, then print fib 4 and calls."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "fibonacci with a loop",
    "ref": {
      "title": "fibonacci loop",
      "text": "The loop version of Fibonacci keeps only the last two numbers. It runs n steps and uses no repeated calls, so it is much faster for large n.",
      "code": "def fib_loop(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\nprint(fib_loop(10))",
      "line": "The loop version of Fibonacci keeps only the last two numbers"
    },
    "lesson": {
      "lead": "The loop version of Fibonacci keeps only the last two numbers. It runs n steps and uses no repeated calls, so it is much faster for large n.",
      "steps": [
        "Start with a, b = 0, 1.",
        "Repeat n times: a, b = b, a + b.",
        "After the loop, a holds fib(n)."
      ],
      "code": "def fib(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\ndef fib_loop(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\nfor n in [6, 10, 15]:\n    print(n, \"rec:\", fib(n), \"loop:\", fib_loop(n))",
      "tip": "The loop does one step per number. It does not repeat old work, so fib_loop(50) is still quick.",
      "output": "6 rec: 8 loop: 8\n10 rec: 55 loop: 55\n15 rec: 610 loop: 610"
    },
    "task": "Define {{fn:fib_fast}} to start {{v:a}} and {{v:canyon}} at {{n:0}} and {{n:1}}, repeat the update that moves {{v:canyon}} into {{v:a}} and adds them, and return {{v:a}} after {{v:gorge}} steps. Print {{s:\"fast 8:\"}} with {{fn:fib_fast}} of {{n:8}}, {{s:\"fast 12:\"}} with {{fn:fib_fast}} of {{n:12}} and {{s:\"fast 25:\"}} with {{fn:fib_fast}} of {{n:25}} so the output is {{out:fast 8: 21\nfast 12: 144\nfast 25: 75025}}.",
    "expected": "fast 8: 21\nfast 12: 144\nfast 25: 75025",
    "hint": "Start a, canyon = 0, 1. Loop for _ in range(gorge): a, canyon = canyon, a + canyon. Return a.",
    "require": {
      "re": /(?=[\s\S]*def\s+fib_fast)(?=[\s\S]*a\s*,\s*canyon\s*=\s*0\s*,\s*1)(?=[\s\S]*range\s*\(\s*gorge\s*\))(?=[\s\S]*a\s*,\s*canyon\s*=\s*canyon\s*,\s*a\s*\+\s*canyon)(?=[\s\S]*"fast 8:")(?=[\s\S]*"fast 25:")/,
      "message": "Write fib_fast with two variables and a range loop."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "fibonacci ticks and safe sink",
    "intro": "No new words. Compare your own slow and fast Fibonacci and catch a sink.",
    "task": "Set {{v:ticks}} to {{n:0}}. Define {{fn:fib_slow}} to add {{n:1}} to the global ticks, return {{n:0}} at {{n:0}}, return {{n:1}} at {{n:1}}, and otherwise add fib_slow(k - 1) and fib_slow(k - 2). Define {{fn:fib_fast}} with two starting values and a loop. Define {{fn:sink}} with {{v:k}} that returns sink(k - 1). Set {{v:k}} = {{n:6}}. Print {{s:\"slow:\"}} with fib_slow(k), {{s:\"ticks:\"}} with ticks, {{s:\"fast:\"}} with fib_fast(k). Call sink({{n:0}}) in a try block, catch {{fn:RecursionError}} and print {{s:\"safe\"}}. Output: {{out:slow: 8\\nticks: 25\\nfast: 8\\nsafe}}",
    "expected": "slow: 8\nticks: 25\nfast: 8\nsafe",
    "require": {
      "re": /(?=[\s\S]*\bticks\s*=\s*0)(?=[\s\S]*def\s+fib_slow\s*\()(?=[\s\S]*global\s+ticks)(?=[\s\S]*ticks\s*\+=\s*1)(?=[\s\S]*fib_slow\s*\(\s*k\s*-\s*1\s*\)\s*\+\s*fib_slow\s*\(\s*k\s*-\s*2\s*\))(?=[\s\S]*def\s+fib_fast\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*k\s*\))(?=[\s\S]*def\s+sink\s*\()(?=[\s\S]*\bk\s*=\s*\d+)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+RecursionError)(?=[\s\S]*print\s*\()/,
      "message": "Count calls in fib_slow, write fib_fast with a loop, and catch RecursionError from sink."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "folders and files: print one path per line",
    "ref": {
      "title": "walk nested folders",
      "text": "A folder tree can be stored as nested dicts. A file is a plain string value; a folder is another dict.",
      "code": "tree = {\"docs\": {\"note.txt\": \"hello\"}, \"pics\": {\"cat.png\": \"image\"}}\n\ndef walk(folder, prefix=\"\"):\n    for name, value in folder.items():\n        path = prefix + name\n        if isinstance(value, dict):\n            walk(value, path + \"/\")\n        else:\n            print(path)\n\nwalk(tree)",
      "line": "A folder tree can be stored as nested dicts"
    },
    "lesson": {
      "lead": "Folders can hold files and other folders. A nested dict is a good model: a string value is a file, and a dict value is a folder. A recursive walk prints one path per file.",
      "steps": [
        "Loop over the name and value pairs in the folder dict.",
        "Add the name to the path prefix.",
        "If the value is a dict, recurse with path + '/'. Otherwise print the full path."
      ],
      "code": "tree = {\n    \"docs\": {\"notes.txt\": \"hello\", \"todo.txt\": \"test\"},\n    \"pics\": {\"cat.png\": \"image\", \"old\": {\"dog.png\": \"image\"}}\n}\n\ndef walk(folder, prefix=\"\"):\n    for name, value in folder.items():\n        path = prefix + name\n        if isinstance(value, dict):\n            walk(value, path + \"/\")\n        else:\n            print(path)\n\nwalk(tree)",
      "tip": "Each folder level adds its name and a slash to the prefix. A file stops the recursion and prints its full path.",
      "output": "docs/notes.txt\ndocs/todo.txt\npics/cat.png\npics/old/dog.png"
    },
    "task": "Set {{v:tree}} to a dict with a folder {{s:\"home\"}} holding a file {{s:\"readme.txt\"}} and a folder {{s:\"notes\"}} with a file {{s:\"todo.md\"}}, plus a folder {{s:\"tmp\"}} with a file {{s:\"a.txt\"}}. Define {{fn:list_files}} with {{v:folder}} and a prefix starting as an empty string. Loop over {{fn:folder.items}}, build the path from the prefix and name, recurse with a slash added when the value is a dict, and otherwise print the path. Call {{fn:list_files}} on {{v:tree}} so the output is {{out:home/readme.txt\nhome/notes/todo.md\ntmp/a.txt}}.",
    "expected": "home/readme.txt\nhome/notes/todo.md\ntmp/a.txt",
    "hint": "For each name, value in folder.items(): path = prefix + name. If isinstance(value, dict), call list_files(value, path + \"/\"); otherwise print(path).",
    "require": {
      "re": /(?=[\s\S]*def\s+list_files)(?=[\s\S]*folder\.items\s*\(\s*\))(?=[\s\S]*isinstance\s*\(\s*value)(?=[\s\S]*list_files\s*\(\s*value)(?=[\s\S]*print\s*\(\s*path\s*\))(?=[\s\S]*list_files\s*\(\s*tree\s*\))/,
      "message": "Walk folder.items(), recurse on dict values with a slash, and print each file path."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "recursion over a table: total a column holding lists",
    "ref": {
      "title": "total lists in a column",
      "text": "A Pandas column can hold a list in each row. To add all the numbers by recursion, add the total of the first row's list to the recursive total of the remaining rows.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"group\": [\"a\", \"b\"], \"values\": [[1, 2], [3, 4]]})\n\ndef total_rows(rows):\n    if len(rows) == 0:\n        return 0\n    return sum(rows[0]) + total_rows(rows[1:])\n\nprint(total_rows(list(df[\"values\"])))",
      "line": "A Pandas column can hold a list in each row"
    },
    "lesson": {
      "lead": "A table column can hold a list in each row. Recursion can walk the rows: sum the list in the first row, then add the recursive total of the rest. The base case is no rows left.",
      "steps": [
        "Take the column as a list of lists.",
        "If the list is empty, return 0.",
        "Return sum of the first list plus total_rows of the rest."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"group\": [\"a\", \"b\"], \"values\": [[1, 2], [3, 4, 5]]})\n\ndef total_rows(rows):\n    if len(rows) == 0:\n        return 0\n    return sum(rows[0]) + total_rows(rows[1:])\n\ntotal = total_rows(list(df[\"values\"]))\nprint(\"rows:\", len(df))\nprint(\"total values:\", total)",
      "tip": "list(df[\"values\"]) turns the column into a plain list of lists, which is easy to walk by recursion.",
      "output": "rows: 2\ntotal values: 15"
    },
    "task": "Import pandas as {{v:pd}}. Make {{v:ledge}} with {{fn:pd.DataFrame}} from a dict with key {{s:\"group\"}} holding {{s:\"p\"}} and {{s:\"q\"}}, and key {{s:\"values\"}} holding the lists {{n:4}} and {{n:2}}, then {{n:1}}. Define {{fn:total_rows}} to return {{n:0}} for an empty list and otherwise add the sum of the first row to {{fn:total_rows}} of the rest. Print the number of rows, then the total, so the full output is {{out:rows: 2\nsum: 7}}.",
    "expected": "rows: 2\nsum: 7",
    "hint": "Use total_rows(list(ledge[\"values\"])). Base case len(rows) == 0 returns 0; otherwise return sum(rows[0]) + total_rows(rows[1:]).",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas)(?=[\s\S]*DataFrame)(?=[\s\S]*def\s+total_rows)(?=[\s\S]*sum\s*\(\s*rows\s*\[\s*0\s*\]\s*\))(?=[\s\S]*rows\s*\[\s*1\s*:\s*\])(?=[\s\S]*"rows:")(?=[\s\S]*"sum:")/,
      "message": "Build the DataFrame, then sum the list column with a recursive total_rows function."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "find a key in nested data",
    "ref": {
      "title": "find a key and its path",
      "text": "Nested data can hold dicts inside lists inside dicts. A recursive search looks at a dict's keys and at each item in a list, and returns the path to the target key.",
      "code": "data = {\"weather\": [{\"main\": {\"temp\": 19.5}}]}\n\ndef find_path(my_tier, target, path=()):\n    if isinstance(my_tier, dict):\n        for key, child in my_tier.items():\n            if key == target:\n                return path + (key,)\n            found = find_path(child, target, path + (key,))\n            if found is not None:\n                return found\n    elif isinstance(my_tier, list):\n        for index, child in enumerate(my_tier):\n            found = find_path(child, target, path + (index,))\n            if found is not None:\n                return found\n    return None\n\nprint(find_path(data, \"temp\"))",
      "line": "Nested data can hold dicts inside lists inside dicts"
    },
    "lesson": {
      "lead": "Nested data can hold dicts inside lists inside dicts. A recursive search looks at a dict's keys and at each item in a list, and returns the path to the target key. If nothing matches, it returns None.",
      "steps": [
        "For a dict, check each key. If it matches, return path + (key,).",
        "Otherwise recurse into the child and return found if it is not None.",
        "For a list, recurse with each index added to the path."
      ],
      "code": "data = {\"shop\": {\"items\": [{\"name\": \"tea\", \"price\": 2.0}, {\"name\": \"cake\"}]}}\n\ndef find_path(my_level, target, path=()):\n    if isinstance(my_level, dict):\n        for key, child in my_level.items():\n            if key == target:\n                return path + (key,)\n            found = find_path(child, target, path + (key,))\n            if found is not None:\n                return found\n    elif isinstance(my_level, list):\n        for index, child in enumerate(my_level):\n            found = find_path(child, target, path + (index,))\n            if found is not None:\n                return found\n    return None\n\nprint(\"price path:\", find_path(data, \"price\"))\nprint(\"missing path:\", find_path(data, \"colour\"))",
      "tip": "The path is a tuple of keys and indexes. None means the target key was not found anywhere.",
      "output": "price path: ('shop', 'items', 0, 'price')\nmissing path: None"
    },
    "task": "Set {{v:step}} to a dict with key {{s:\"box\"}} holding a list of two dicts; each dict has key {{s:\"item\"}} whose stair is a dict with key {{s:\"cost\"}} and values {{n:5}} and {{n:8}}. Define {{fn:find_path}} with {{v:stair}}, {{v:target}} and a path tuple starting empty. Search dict keys and list indexes recursively, return the path tuple when a key matches, and return none when nothing matches. Print the cost path and the missing path so the full output is {{out:path: ('box', 0, 'item', 'cost')\nmissing: none}}.",
    "expected": "path: ('box', 0, 'item', 'cost')\nmissing: none",
    "hint": "For a dict check each key, then recurse into its child. For a list recurse with enumerate and the index in the path. Return None at the end.",
    "require": {
      "re": /(?=[\s\S]*def\s+find_path)(?=[\s\S]*isinstance)(?=[\s\S]*dict)(?=[\s\S]*enumerate)(?=[\s\S]*return\s+None)(?=[\s\S]*"path:")(?=[\s\S]*"missing:")/,
      "message": "Use isinstance checks for dict and list, build the path tuple, and return None when not found."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "flatten nested lists",
    "ref": {
      "title": "flatten nested lists",
      "text": "To build a flat list from nested lists, make an empty result list. For each item: if it is a list, extend the result with flatten(item); otherwise append it.",
      "code": "def flatten(items):\n    result = []\n    for item in items:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\nprint(flatten([1, [2, [3, 4]], 5]))",
      "line": "To build a flat list from nested lists, make an empty result list"
    },
    "lesson": {
      "lead": "To build a flat list from nested lists, make an empty result list. For each item: if it is a list, extend the result with flatten(item); otherwise append it.",
      "steps": [
        "Start result = [].",
        "If an item is a list, use result.extend(flatten(item)).",
        "Otherwise use result.append(item)."
      ],
      "code": "def flatten(items):\n    result = []\n    for item in items:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\nflat = flatten([1, [2, [3, 4]], 5])\nprint(\"flat:\", flat)\nprint(\"count:\", len(flat))",
      "tip": "extend adds every item from the inner flat list. append adds one plain item.",
      "output": "flat: [1, 2, 3, 4, 5]\ncount: 5"
    },
    "task": "Define {{fn:flatten}} to start an empty result list, loop over the items, extend the result with {{fn:flatten}} of an inner list, and otherwise append the item. Set {{v:nested}} to a list holding {{s:\"x\"}}, a list with {{s:\"y\"}} and a list with {{s:\"z\"}}, and {{s:\"w\"}}. Set {{v:flat}} to {{fn:flatten}} of {{v:nested}} and print {{s:\"flat:\"}} with {{v:flat}} and {{s:\"count:\"}} with its length so the output is {{out:flat: ['x', 'y', 'z', 'w']\ncount: 4}}.",
    "expected": "flat: ['x', 'y', 'z', 'w']\ncount: 4",
    "hint": "If isinstance(item, list), use result.extend(flatten(item)); otherwise use result.append(item). Return result.",
    "require": {
      "re": /(?=[\s\S]*def\s+flatten)(?=[\s\S]*isinstance)(?=[\s\S]*extend\s*\(\s*flatten)(?=[\s\S]*append)(?=[\s\S]*"flat:")(?=[\s\S]*"count:")/,
      "message": "Use extend for inner lists and append for plain items, then print the flat list and count."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "nested structure from flat rows",
    "ref": {
      "title": "build nested groups",
      "text": "Start with flat rows, each a (group, item) pair. A recursive function takes one row at a time, puts the item under its group, and calls itself for the next row.",
      "code": "def build(rows, index=0, result=None):\n    if result is None:\n        result = {}\n    if index == len(rows):\n        return result\n    group, item = rows[index]\n    result.setdefault(group, []).append(item)\n    return build(rows, index + 1, result)\n\nprint(build([(\"food\", \"quince\"), (\"drink\", \"tea\"), (\"food\", \"bread\")]))",
      "line": "Start with flat rows, each a (group, item) pair"
    },
    "lesson": {
      "lead": "Start with flat rows, each a (group, item) pair. A recursive function takes one row at a time, puts the item under its group, and calls itself for the next row. Base case: past the last row, return the result.",
      "steps": [
        "If result is None, start a new dict.",
        "If index == len(rows), return result.",
        "Put the item under its group and recurse with index + 1."
      ],
      "code": "def build(rows, index=0, result=None):\n    if result is None:\n        result = {}\n    if index == len(rows):\n        return result\n    group, item = rows[index]\n    result.setdefault(group, []).append(item)\n    return build(rows, index + 1, result)\n\nprint(build([(\"food\", \"quince\"), (\"drink\", \"tea\"), (\"food\", \"bread\")]))",
      "tip": "setdefault(group, []) gives the group's list, or makes a new empty list if the group is new.",
      "output": "{'food': ['quince', 'bread'], 'drink': ['tea']}"
    },
    "task": "Set {{v:rung}} to a list of pairs: {{s:\"crimson\"}} with {{s:\"pen\"}}, {{s:\"indigo\"}} with {{s:\"cup\"}}, and {{s:\"crimson\"}} with {{s:\"hat\"}}. Define {{fn:group_rows}} with {{v:rung}}, an index starting at {{n:0}} and a result starting as none. Stop when the index reaches the number of rung, add each item under its group with {{fn:setdefault}}, and recurse with the next index. Print {{fn:group_rows}} of {{v:rung}} so the output is {{out:{'crimson': ['pen', 'hat'], 'indigo': ['cup']} }}.",
    "expected": "{'crimson': ['pen', 'hat'], 'indigo': ['cup']}",
    "hint": "Make result = {} when it is None. Stop at index == len(rung). Use result.setdefault(group, []).append(item), then call group_rows(rung, index + 1, result).",
    "require": {
      "re": /(?=[\s\S]*def\s+group_rows)(?=[\s\S]*index\s*==\s*len\s*\(\s*rung\s*\))(?=[\s\S]*setdefault)(?=[\s\S]*index\s*\+\s*1)(?=[\s\S]*return\s+result)(?=[\s\S]*"crimson")(?=[\s\S]*"indigo")/,
      "message": "Walk the rows by index, add each item to its group with setdefault, and stop at len(rung)."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "nested bark groups and flatten",
    "intro": "No new words. Flatten your own nested words and group your own pairs.",
    "task": "Define {{fn:flatten}} to turn nested lists into one flat list with a result list, extend for inner lists and append for plain items. Define {{fn:group_pairs}} with {{v:pairs}}, an index starting at {{n:0}} and a result starting as {{v:None}}, using {{fn:setdefault}} and stopping at the end of pairs. Set {{v:nested}} = [[{{s:\"a\"}}, {{s:\"b\"}}], [{{s:\"c\"}}], [{{s:\"d\"}}, {{s:\"e\"}}]], {{v:pairs}} = [({{s:\"red\"}}, {{n:1}}), ({{s:\"blue\"}}, {{n:2}}), ({{s:\"red\"}}, {{n:3}})] and {{v:small}} = [[{{s:\"x\"}}], [{{s:\"y\"}}, {{s:\"z\"}}]]. Print {{s:\"flat:\"}} with flatten(nested), {{s:\"groups:\"}} with group_pairs(pairs), and {{s:\"count:\"}} with the length of flatten(small). Output: {{out:flat: ['a', 'b', 'c', 'd', 'e']\\ngroups: {'red': [1, 3], 'blue': [2]}\\ncount: 3}}",
    "expected": "flat: ['a', 'b', 'c', 'd', 'e']\ngroups: {'red': [1, 3], 'blue': [2]}\ncount: 3",
    "require": {
      "re": /(?=[\s\S]*def\s+flatten\s*\()(?=[\s\S]*result\.extend\s*\()(?=[\s\S]*result\.append\s*\()(?=[\s\S]*def\s+group_pairs\s*\()(?=[\s\S]*setdefault\s*\()(?=[\s\S]*group_pairs\s*\(\s*pairs\s*,\s*index\s*\+\s*1)(?=[\s\S]*\bnested\s*=\s*\[)(?=[\s\S]*\bpairs\s*=\s*\[)(?=[\s\S]*\bsmall\s*=\s*\[)(?=[\s\S]*print\s*\()/,
      "message": "Write flatten and group_pairs with setdefault, then print the flat list, groups and count."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "two branches: ways to climb steps",
    "ref": {
      "title": "two branches",
      "text": "Some problems branch into two smaller calls. To climb n steps, taking 1 or 2 steps at a time: ways(0) = 1 and ways(1) = 1; for n >= 2, ways(n) = ways(n - 1) + ways(n - 2).",
      "code": "def ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)\n\nfor n in range(6):\n    print(n, \"steps:\", ways(n))",
      "line": "Some problems branch into two smaller calls"
    },
    "lesson": {
      "lead": "A recursive function can branch into two smaller calls. Count the ways to climb n steps when each move is 1 or 2 steps. The base cases are 0 and 1 steps: there is one way. For larger n, add the ways for n - 1 and n - 2.",
      "steps": [
        "Write the base cases: ways(0) and ways(1) are 1.",
        "Write the two smaller calls: ways(n - 1) and ways(n - 2).",
        "Add their answers."
      ],
      "code": "def ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)\n\nfor n in range(6):\n    print(n, \"steps:\", ways(n))",
      "tip": "Each branch solves a smaller number of steps. The two answers are added to count all choices.",
      "output": "0 steps: 1\n1 steps: 1\n2 steps: 2\n3 steps: 3\n4 steps: 5\n5 steps: 8"
    },
    "task": "Define {{fn:climbs}} to return {{n:1}} when {{v:n}} is at most {{n:1}}, and otherwise add {{fn:climbs}} of {{v:n}} minus {{n:1}} and {{fn:climbs}} of {{v:n}} minus {{n:2}}. Print {{s:\"climbs 4:\"}} with {{fn:climbs}} of {{n:4}}, {{s:\"climbs 6:\"}} with {{fn:climbs}} of {{n:6}} and {{s:\"climbs 8:\"}} with {{fn:climbs}} of {{n:8}} so the output is {{out:climbs 4: 5\nclimbs 6: 13\nclimbs 8: 34}}.",
    "expected": "climbs 4: 5\nclimbs 6: 13\nclimbs 8: 34",
    "hint": "Return 1 for n <= 1. Otherwise return climbs(n - 1) + climbs(n - 2).",
    "require": {
      "re": /(?=[\s\S]*def\s+climbs)(?=[\s\S]*climbs\s*\(\s*n\s*-\s*1\s*\))(?=[\s\S]*climbs\s*\(\s*n\s*-\s*2\s*\))(?=[\s\S]*"climbs 4:")(?=[\s\S]*"climbs 8:")/,
      "message": "Use the base case n <= 1 and add the two smaller climbs."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "test a recursive function",
    "ref": {
      "title": "test base, one, three",
      "text": "Test a recursive function at the base case, one level up, and three levels up. Those three tests check the stop, one step of the chain, and several steps together.",
      "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\ndef test_factorial():\n    assert factorial(0) == 1, \"base case factorial(0) should be 1\"\n    assert factorial(1) == 1, \"one level factorial(1) should be 1\"\n    assert factorial(3) == 6, \"three levels factorial(3) should be 6\"\n\ntest_factorial()\nprint(\"factorial tests passed\")",
      "line": "Test a recursive function at the base case, one level up, and three levels up"
    },
    "lesson": {
      "lead": "The Testing patterns work well on recursive functions. Test the base case, one level up, and three levels up. That proves the stop works, one step works, and a longer chain works.",
      "steps": [
        "Test the base case first.",
        "Test one recursive step.",
        "Test three levels to check the chain."
      ],
      "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\ndef test_factorial():\n    assert factorial(0) == 1, \"base case factorial(0) should be 1\"\n    assert factorial(1) == 1, \"one level factorial(1) should be 1\"\n    assert factorial(3) == 6, \"three levels factorial(3) should be 6\"\n\ntest_factorial()\nprint(\"base: pass\")\nprint(\"one level: pass\")\nprint(\"three levels: pass\")",
      "tip": "If the base case is wrong, every answer is wrong. Test it first.",
      "output": "base: pass\none level: pass\nthree levels: pass"
    },
    "task": "Define {{fn:tri}} to return {{n:0}} when {{v:layer}} is {{n:0}} and otherwise return {{v:layer}} plus {{fn:tri}} of {{v:layer}} minus {{n:1}}. Define {{fn:test_tri}} with assertions that {{fn:tri}} of {{n:0}} is {{n:0}}, of {{n:1}} is {{n:1}} and of {{n:3}} is {{n:6}}. Call {{fn:test_tri}}, then print {{out:zero: pass\none step: pass\nthree steps: pass}}.",
    "expected": "zero: pass\none step: pass\nthree steps: pass",
    "hint": "tri returns 0 for layer == 0 and layer + tri(layer - 1) otherwise. Use assert statements for 0, 1 and 3 in test_tri.",
    "require": {
      "re": /(?=[\s\S]*def\s+tri)(?=[\s\S]*def\s+test_tri)(?=[\s\S]*assert\s+tri\s*\(\s*0\s*\))(?=[\s\S]*assert\s+tri\s*\(\s*1\s*\))(?=[\s\S]*assert\s+tri\s*\(\s*3\s*\))(?=[\s\S]*"zero: pass")(?=[\s\S]*"one step: pass")(?=[\s\S]*"three steps: pass")/,
      "message": "Write tri and test_tri with checks for 0, 1 and 3, then print the three pass lines."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "bug bank: missing base case",
    "ref": {
      "title": "bug: no base case",
      "text": "Bug: a recursive function with no base case never stops. Guard the depth in a lesson so it shows safely, then add the base case.",
      "code": "def buggy(n, depth=0):\n    if depth > 5:\n        raise RuntimeError(\"no base case: guard stopped the call\")\n    return n + buggy(n - 1, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as my_floor:\n    print(\"caught:\", my_floor)\n\ndef sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(\"fixed:\", sum_to(3))",
      "line": "Bug: a recursive function with no base case never stops"
    },
    "lesson": {
      "lead": "Here is the first bug in the bank: a missing base case. A recursive function with no base case never stops. To show it safely, add a depth guard that raises an error after a few calls. Then fix it by adding the base case.",
      "steps": [
        "Run the buggy function with a depth guard and catch the error.",
        "Find the missing base case.",
        "Add the base case and run the same small input again."
      ],
      "code": "def buggy(n, depth=0):\n    if depth > 5:\n        raise RuntimeError(\"no base case: guard stopped the call\")\n    return n + buggy(n - 1, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as my_deck:\n    print(\"caught:\", my_deck)\n\ndef sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(\"fixed:\", sum_to(3))",
      "tip": "The guard is only for the lesson. The real fix is the base case: if n == 0: return 0.",
      "output": "caught: no base case: guard stopped the call\nfixed: 6"
    },
    "task": "Define {{fn:buggy}} with {{v:level}} and {{v:depth}} starting at {{n:0}}: when {{v:depth}} is above {{n:3}}, raise a {{fn:RuntimeError}} with the message {{s:\"guard: no stop\"}}; otherwise return {{v:level}} plus {{fn:buggy}} of {{v:level}} minus {{n:1}} and {{v:depth}} plus {{n:1}}. Call {{fn:buggy}} with {{n:2}} in a try block and catch {{fn:RuntimeError}} as {{v:tier}} to print {{s:\"caught:\"}} and {{v:tier}}. Then define {{fn:add_down}} with a base case at {{n:0}} that returns {{n:0}} and otherwise adds {{v:level}} to {{fn:add_down}} of {{v:level}} minus {{n:1}}. Print {{s:\"fixed:\"}} with {{fn:add_down}} of {{n:5}} so the output is {{out:caught: guard: no stop\nfixed: 15}}.",
    "expected": "caught: guard: no stop\nfixed: 15",
    "hint": "Guard buggy at depth > 3 with raise RuntimeError. Catch it in try/except. Write add_down with if level == 0: return 0.",
    "require": {
      "re": /(?=[\s\S]*def\s+buggy)(?=[\s\S]*depth\s*>\s*3)(?=[\s\S]*raise\s+RuntimeError)(?=[\s\S]*except\s+RuntimeError)(?=[\s\S]*def\s+add_down)(?=[\s\S]*level\s*==\s*0)(?=[\s\S]*"fixed:")/,
      "message": "Show the guarded buggy call, catch the error, then fix add_down with a base case."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "bug bank: base case never reached",
    "ref": {
      "title": "bug: base case missed",
      "text": "Bug: the base case exists but a call skips over it. If the base case is n == 0 and the function subtracts 2 from 3, n becomes 1, then -1, and never equals 0.",
      "code": "def buggy(n, depth=0):\n    if n == 0:\n        return \"done\"\n    if depth > 5:\n        raise RuntimeError(\"base case never reached: guard stopped the call\")\n    return buggy(n - 2, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as my_fork:\n    print(\"caught:\", my_fork)\n\ndef count_by_two(n):\n    if n <= 0:\n        return \"done\"\n    return count_by_two(n - 2)\n\nprint(\"fixed odd:\", count_by_two(3))\nprint(\"fixed even:\", count_by_two(4))",
      "line": "Bug: the base case exists but a call skips over it"
    },
    "lesson": {
      "lead": "Here is the second bug: a base case that is never reached. The function checks n == 0 but steps by 2 from an odd number. It passes 0 and keeps going. A depth guard catches it safely. The fix is to check n <= 0.",
      "steps": [
        "Run the odd input with the depth guard and catch the error.",
        "See why n == 0 is skipped.",
        "Fix the base case to n <= 0 and test odd and even inputs."
      ],
      "code": "def buggy(n, depth=0):\n    if n == 0:\n        return \"done\"\n    if depth > 5:\n        raise RuntimeError(\"base case never reached: guard stopped the call\")\n    return buggy(n - 2, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as my_stack:\n    print(\"caught:\", my_stack)\n\ndef count_by_two(n):\n    if n <= 0:\n        return \"done\"\n    return count_by_two(n - 2)\n\nprint(\"fixed odd:\", count_by_two(3))\nprint(\"fixed even:\", count_by_two(4))",
      "tip": "A base case must catch every path. With steps of 2, n <= 0 catches both odd and even inputs.",
      "output": "caught: base case never reached: guard stopped the call\nfixed odd: done\nfixed even: done"
    },
    "task": "Define {{fn:buggy}} with {{v:shelf}} and {{v:depth}} starting at {{n:0}}: return {{s:\"ok\"}} when {{v:shelf}} is {{n:0}}; when {{v:depth}} is above {{n:3}}, raise a {{fn:RuntimeError}} with {{s:\"guard: missed stop\"}}; otherwise call {{fn:buggy}} with {{v:shelf}} minus {{n:2}} and {{v:depth}} plus {{n:1}}. Call {{fn:buggy}} with {{n:5}} in a try block and catch {{fn:RuntimeError}} as {{v:deck}} to print {{s:\"caught:\"}} and {{v:deck}}. Define {{fn:down_by_two}} to return {{s:\"ok\"}} when {{v:shelf}} is at most {{n:0}} and otherwise call itself with {{v:shelf}} minus {{n:2}}. Print {{s:\"odd:\"}} with {{fn:down_by_two}} of {{n:5}} and {{s:\"even:\"}} with {{fn:down_by_two}} of {{n:6}} so the output is {{out:caught: guard: missed stop\nodd: ok\neven: ok}}.",
    "expected": "caught: guard: missed stop\nodd: ok\neven: ok",
    "hint": "buggy checks shelf == 0 then steps by 2 from 5, so catch its depth guard. down_by_two uses shelf <= 0 as the base case.",
    "require": {
      "re": /(?=[\s\S]*def\s+buggy)(?=[\s\S]*raise\s+RuntimeError)(?=[\s\S]*except\s+RuntimeError)(?=[\s\S]*def\s+down_by_two)(?=[\s\S]*shelf\s*<=\s*0)(?=[\s\S]*"odd:")(?=[\s\S]*"even:")/,
      "message": "Catch the missed base case safely, then fix the check to shelf <= 0."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "bug bank: wrong smaller input",
    "ref": {
      "title": "bug: wrong next input",
      "text": "Bug: the function does not move toward the base case. If count_down(n) calls count_down(n + 1), the input gets larger, not smaller.",
      "code": "def buggy(n, depth=0):\n    if depth > 5:\n        raise RuntimeError(\"wrong input: guard stopped the call\")\n    return buggy(n + 1, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as main_bough:\n    print(\"caught:\", main_bough)\n\ndef count_down(n):\n    if n == 0:\n        return \"done\"\n    return count_down(n - 1)\n\nprint(\"fixed:\", count_down(3))",
      "line": "Bug: the function does not move toward the base case"
    },
    "lesson": {
      "lead": "Here is the third bug: a call with the wrong smaller input. To reach a base case, every call must move toward it. In count_down, calling n + 1 moves away from 0. The fix is to call n - 1.",
      "steps": [
        "Run the buggy call with a depth guard and catch the error.",
        "Check whether the input gets closer to the base case.",
        "Fix the call so the input gets smaller."
      ],
      "code": "def buggy(n, depth=0):\n    if depth > 5:\n        raise RuntimeError(\"wrong input: guard stopped the call\")\n    return buggy(n + 1, depth + 1)\n\ntry:\n    buggy(3)\nexcept RuntimeError as main_branch:\n    print(\"caught:\", main_branch)\n\ndef count_down(n):\n    if n == 0:\n        return \"done\"\n    return count_down(n - 1)\n\nprint(\"fixed:\", count_down(3))",
      "tip": "Check every recursive call: does the new input move toward the base case? If not, it is a bug.",
      "output": "caught: wrong input: guard stopped the call\nfixed: done"
    },
    "task": "Define {{fn:buggy}} with {{v:floor}} and {{v:depth}} starting at {{n:0}}: when {{v:depth}} is above {{n:3}}, raise a {{fn:RuntimeError}} with {{s:\"guard: wrong step\"}}; otherwise call {{fn:buggy}} with {{v:floor}} plus {{n:1}} and {{v:depth}} plus {{n:1}}. Call {{fn:buggy}} with {{n:0}} in a try block and catch {{fn:RuntimeError}} as {{v:stack}} to print {{s:\"caught:\"}} and {{v:stack}}. Define {{fn:count_down}} to return {{s:\"done\"}} when {{v:floor}} is {{n:0}} and otherwise call itself with {{v:floor}} minus {{n:1}}. Print {{s:\"fixed:\"}} with {{fn:count_down}} of {{n:5}} so the output is {{out:caught: guard: wrong step\nfixed: done}}.",
    "expected": "caught: guard: wrong step\nfixed: done",
    "hint": "buggy moves away with floor + 1 and stops at its depth guard. count_down moves toward zero with count_down(floor - 1).",
    "require": {
      "re": /(?=[\s\S]*def\s+buggy)(?=[\s\S]*floor\s*\+\s*1)(?=[\s\S]*RuntimeError)(?=[\s\S]*except\s+RuntimeError)(?=[\s\S]*def\s+count_down)(?=[\s\S]*floor\s*-\s*1)(?=[\s\S]*"fixed:")/,
      "message": "Show the guarded floor + 1 call caught with try/except, then fix count_down to use floor - 1."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "guarded ladder and climbing pegs",
    "intro": "No new words. Guard your own recursion, catch it, and test your own pegs.",
    "task": "Define {{fn:ladder}} with {{v:k}} and {{v:depth}} starting at {{n:0}}: when depth is above {{v:limit}}, raise a {{fn:RuntimeError}} with {{v:message}}; otherwise return k plus ladder(k - 1, depth + 1). Set {{v:k}} = {{n:4}}, {{v:limit}} = {{n:5}} and {{v:message}} = {{s:\"ladder went too deep\"}}. Call ladder(k) in a try block and catch RuntimeError as {{v:err}} to print {{s:\"caught:\"}} and err. Define {{fn:pegs}} to return {{n:1}} when k is at most {{n:1}} and otherwise add pegs(k - 1) and pegs(k - 2). Define {{fn:test_pegs}} with assertions for pegs at {{n:0}}, {{n:1}} and {{n:2}}, call it. Set {{v:peg_number}} = {{n:5}}, print {{s:\"pegs:\"}} with pegs(peg_number), then print {{s:\"tests: pass\"}}. Output: {{out:caught: ladder went too deep\\npegs: 8\\ntests: pass}}",
    "expected": "caught: ladder went too deep\npegs: 8\ntests: pass",
    "require": {
      "re": /(?=[\s\S]*def\s+ladder\s*\()(?=[\s\S]*if\s+depth\s*>\s*limit)(?=[\s\S]*raise\s+RuntimeError\s*\(\s*message\s*\))(?=[\s\S]*ladder\s*\(\s*k\s*-\s*1\s*,\s*depth\s*\+\s*1\s*\))(?=[\s\S]*def\s+pegs\s*\()(?=[\s\S]*def\s+test_pegs\s*\()(?=[\s\S]*assert\s+pegs\s*\(\s*0\s*\)\s*==\s*1)(?=[\s\S]*assert\s+pegs\s*\(\s*2\s*\)\s*==\s*2)(?=[\s\S]*\bk\s*=\s*\d+)(?=[\s\S]*\blimit\s*=\s*\d+)(?=[\s\S]*\bmessage\s*=\s*["'])(?=[\s\S]*\bpeg_number\s*=\s*\d+)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+RuntimeError\s+as\s+err)(?=[\s\S]*print\s*\()/,
      "message": "Guard ladder, catch RuntimeError, then define pegs with its assertions and print your pegs value."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: base case and smaller input",
    "ref": {
      "title": "stop and shrink",
      "text": "Every recursion needs a base case where it stops and a smaller input on every call. If either one is missing, the calls never end.",
      "code": "def count_down(n):\n    if n == 0:\n        return \"done\"\n    return count_down(n - 1)\n\nprint(count_down(3))",
      "line": "Every recursion needs a base case where it stops and a smaller input on every call"
    },
    "lesson": {
      "lead": "Recap the two rules that keep recursion safe. First, a base case where the function stops. Second, every recursive call gets a smaller input that moves toward the base case.",
      "steps": [
        "Write the base case first.",
        "Call yourself with a smaller input.",
        "Check that the input always moves toward the base case."
      ],
      "code": "def count_down(n):\n    if n == 0:\n        print(\"base case: 0\")\n        return \"done\"\n    print(\"smaller input:\", n - 1)\n    return count_down(n - 1)\n\nprint(\"result:\", count_down(3))",
      "tip": "The base case and the smaller input work as a pair. One stops the chain; the other makes sure the chain reaches it.",
      "output": "smaller input: 2\nsmaller input: 1\nsmaller input: 0\nbase case: 0\nresult: done"
    },
    "task": "Define {{fn:countdown}} to print {{s:\"bottom: 0\"}} and return {{s:\"done\"}} when {{v:fork}} is {{n:0}}; otherwise return {{fn:countdown}} of {{v:fork}} minus {{n:1}}. Print {{s:\"result:\"}} with {{fn:countdown}} of {{n:2}}. Define {{fn:sum_to}} to return {{n:0}} at {{n:0}} and otherwise add {{v:fork}} to {{fn:sum_to}} of {{v:fork}} minus {{n:1}}. Print {{s:\"sum:\"}} with {{fn:sum_to}} of {{n:5}} so the output is {{out:bottom: 0\nresult: done\nsum: 15}}.",
    "expected": "bottom: 0\nresult: done\nsum: 15",
    "hint": "Both functions check fork == 0 and call themselves with fork - 1. countdown prints the bottom line and returns done; sum_to returns 0.",
    "require": {
      "re": /(?=[\s\S]*def\s+countdown)(?=[\s\S]*bottom: 0)(?=[\s\S]*def\s+sum_to)(?=[\s\S]*sum_to\s*\(\s*fork\s*-\s*1\s*\))(?=[\s\S]*"result:")(?=[\s\S]*"sum:")/,
      "message": "Check the base case and the smaller input in countdown and sum_to, then print result and sum."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: trust the call and test the smallest case first",
    "ref": {
      "title": "trust and test",
      "text": "Trust the recursive call to return the right answer for the smaller input, then use that answer in your step.",
      "code": "def factorial(main_root):\n    if main_root == 0:\n        return 1\n    return main_root * factorial(main_root - 1)\n\ndef test_factorial():\n    assert factorial(0) == 1\n    assert factorial(1) == 1\n    assert factorial(3) == 6\n\ntest_factorial()\nprint(\"factorial tests passed\")",
      "line": "Trust the recursive call to return the right answer for the smaller input, then use that…"
    },
    "lesson": {
      "lead": "Two habits make recursion easier. Trust the recursive call: assume it gives the right answer for the smaller input, then use that answer in your step. Test the smallest case first: the base case, then one level, then three levels.",
      "steps": [
        "Write the base case and test it first.",
        "Assume the smaller call is correct.",
        "Use that returned answer to build your own result."
      ],
      "code": "def factorial(main_twig):\n    if main_twig == 0:\n        return 1\n    return main_twig * factorial(main_twig - 1)\n\ndef test_factorial():\n    assert factorial(0) == 1, \"base case\"\n    assert factorial(1) == 1, \"one level\"\n    assert factorial(3) == 6, \"three levels\"\n\ntest_factorial()\nprint(\"base: pass\")\nprint(\"one level: pass\")\nprint(\"three levels: pass\")",
      "tip": "Trusting the call keeps your code small: you write one step and one base case, and the chain does the rest.",
      "output": "base: pass\none level: pass\nthree levels: pass"
    },
    "task": "Define {{fn:shout_all}} to return an empty list when the list is empty, and otherwise return a list holding the first word in capitals with an exclamation mark, followed by {{fn:shout_all}} of the rest. Set {{v:my_branch}} to a list holding {{s:\"hi\"}} and {{s:\"yo\"}}. Print {{s:\"result:\"}} with {{fn:shout_all}} of {{v:my_branch}}. Define {{fn:test_shout}} with assertions that {{fn:shout_all}} of an empty list is an empty list, of a list with {{s:\"a\"}} is a list with {{s:\"A!\"}}, and of a list with {{s:\"a\"}} and {{s:\"b\"}} is matching shouted my_branch. Call {{fn:test_shout}} and print the three pass lines so the full output is {{out:result: ['hi!', 'yo!']\nempty: pass\none: pass\ntwo: pass}}.",
    "expected": "result: ['hi!', 'yo!']\nempty: pass\none: pass\ntwo: pass",
    "hint": "Return [] for an empty list. Otherwise return [items[0].upper() + \"!\"] + shout_all(items[1:]). Test the empty, one-word and two-word cases.",
    "require": {
      "re": /(?=[\s\S]*def\s+shout_all)(?=[\s\S]*def\s+test_shout)(?=[\s\S]*assert\s+shout_all)(?=[\s\S]*"empty: pass")(?=[\s\S]*"one: pass")(?=[\s\S]*"two: pass")/,
      "message": "Write shout_all with an empty-list base case and test it at zero, one and two words."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: put it together",
    "ref": {
      "title": "a small tested recursion",
      "text": "Put the rules together: base case, smaller input, trust the call, and tests at the base case, one level and three levels. Here two small recursive functions are checked with a named test.",
      "code": "def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\ndef test_sum_to():\n    assert sum_to(0) == 0, \"base case returns 0\"\n    assert sum_to(1) == 1, \"one level returns 1\"\n    assert sum_to(3) == 6, \"three levels returns 6\"\n\ntest_sum_to()\nprint(\"green: sum_to tests passed\")",
      "line": "Put the rules together: base case, smaller input, trust the call, and tests at the base case,…"
    },
    "lesson": {
      "lead": "Put the rules together on one small function. Write the base case, call with a smaller input, trust the returned value, and wrap the checks in a named test. Run the test and print a green line.",
      "steps": [
        "Write the recursive function with a base case.",
        "Write a test for the base case, one level and three levels.",
        "Run the test and print the green line."
      ],
      "code": "def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\ndef count_items(main_stem):\n    if len(main_stem) == 0:\n        return 0\n    return 1 + count_items(main_stem[1:])\n\ndef test_recursion():\n    assert sum_to(0) == 0, \"base case\"\n    assert sum_to(1) == 1, \"one level\"\n    assert sum_to(3) == 6, \"three levels\"\n    assert count_items([]) == 0, \"empty list\"\n    assert count_items([4, 5, 6]) == 3, \"three items\"\n\ntest_recursion()\nprint(\"green: recursion tests passed\")",
      "tip": "A named test keeps the checks together. A green run after the test means both recursive functions work.",
      "output": "green: recursion tests passed"
    },
    "task": "Define {{fn:sum_to}} to return {{n:0}} at {{n:0}} and otherwise add {{v:my_bough}} to {{fn:sum_to}} of {{v:my_bough}} minus {{n:1}}. Define {{fn:count_items}} to return {{n:0}} for an empty list and otherwise add {{n:1}} to {{fn:count_items}} of the rest. Define {{fn:test_recap}} with assertions that {{fn:sum_to}} of {{n:0}}, {{n:1}} and {{n:5}} gives {{n:0}}, {{n:1}} and {{n:15}}, and that {{fn:count_items}} of an empty list is {{n:0}} and of a list holding {{n:7}}, {{n:8}}, {{n:9}} and {{n:10}} is {{n:4}}. Call {{fn:test_recap}} and print {{out:green: recap tests passed}}.",
    "expected": "green: recap tests passed",
    "hint": "Use my_bough == 0 for sum_to and len(items) == 0 for count_items. Put the five asserts in test_recap, call it, then print the green line.",
    "require": {
      "re": /(?=[\s\S]*def\s+sum_to)(?=[\s\S]*def\s+count_items)(?=[\s\S]*def\s+test_recap)(?=[\s\S]*assert\s+sum_to)(?=[\s\S]*assert\s+count_items)(?=[\s\S]*green: recap tests passed)/,
      "message": "Test both recursive functions in one named test, then print the green line."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "recursion report complete",
    "intro": "No new words. Build your own full recursion report with numbers and words you pick.",
    "task": "Define {{fn:rocket}} with {{v:k}}: return {{n:0}} at {{n:0}}; else print {{s:\"down:\"}} and k, set {{v:bottom}} to rocket(k - 1), print {{s:\"up:\"}} and k, and return bottom plus {{n:1}}. Set {{v:start}} = {{n:3}} and call rocket(start). Define {{fn:fac}} and {{fn:fac_loop}}; set {{v:number}} = {{n:5}} and print {{s:\"rec:\"}} with fac(number) and {{s:\"loop:\"}} with fac_loop(number). Define {{fn:leaf_count}} to count plain items. Set {{v:nested}} = [{{n:1}}, [{{n:2}}, {{n:3}}], [{{n:4}}, [{{n:5}}]]] and print {{s:\"leaves:\"}} with leaf_count(nested). Set {{v:data}} = {{s:'{\"a\": [{\"target\": \"tea\"}, {\"other\": 2}], \"b\": 3}'}} and {{v:key}} = {{s:\"target\"}}. Define {{fn:find_key}} to search dicts and lists and return the path tuple or {{v:None}}; print {{s:\"path:\"}} with find_key(data, key). Define {{fn:test_fac}} with assertions for fac at {{n:0}}, {{n:1}} and {{n:3}}; call it, print {{s:\"tests ok\"}}, then print {{s:\"recursion exit done\"}}. Output: {{out:down: 3\\ndown: 2\\ndown: 1\\nup: 1\\nup: 2\\nup: 3\\nrec: 120 loop: 120\\nleaves: 5\\npath: ('a', 0)\\ntests ok\\nrecursion exit done}}",
    "expected": "down: 3\ndown: 2\ndown: 1\nup: 1\nup: 2\nup: 3\nrec: 120 loop: 120\nleaves: 5\npath: ('a', 0)\ntests ok\nrecursion exit done",
    "require": {
      "re": /(?=[\s\S]*def\s+rocket\s*\()(?=[\s\S]*print\s*\(\s*["']down:["'])(?=[\s\S]*bottom\s*=\s*rocket\s*\(\s*k\s*-\s*1\s*\))(?=[\s\S]*print\s*\(\s*["']up:["'])(?=[\s\S]*return\s+bottom\s*\+\s*1)(?=[\s\S]*def\s+fac\s*\()(?=[\s\S]*def\s+fac_loop\s*\()(?=[\s\S]*def\s+leaf_count\s*\()(?=[\s\S]*def\s+find_key\s*\()(?=[\s\S]*def\s+test_fac\s*\()(?=[\s\S]*assert\s+fac\s*\(\s*3\s*\)\s*==\s*6)(?=[\s\S]*\bstart\s*=\s*\d+)(?=[\s\S]*\bnumber\s*=\s*\d+)(?=[\s\S]*\bnested\s*=\s*\[)(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*\bkey\s*=\s*["'])(?=[\s\S]*rocket\s*\(\s*start\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write the countdown, factorials, leaf count, key search and tests, then print the report."
    },
    "hint": "Use the named values and the requested recursive logic, then print the shown lines."
  }
];
