# Algorithms & data structures — deck plan (2026-11-26, NOT BUILT YET; barebones in the hub)

Why: senior interviews, especially for companies outside the Philippines, still include LeetCode-style coding rounds.
The hub's Coding round has 22 tasks; this deck teaches the **patterns** behind them, in Java.
Deck key `algo`, name "Algorithms & data structures", code `DSA`, colour `#00796b`. Hub group: **Language & CS** (with Java).
Level: beginner → intermediate → early advanced (no competitive-programming tricks).

## Chapters (16, about 85 points)
| # | Chapter | Covers |
|---|---|---|
| 1 | Complexity | Big-O for time and space, amortised cost, reading constraints (n ≤ 10^5 → O(n log n)) |
| 2 | Arrays and strings | Two pointers, sliding window, prefix sums, in-place tricks, StringBuilder |
| 3 | Hashing | HashMap / HashSet patterns: counting, grouping, complement lookups |
| 4 | Stacks and queues | ArrayDeque, monotonic stack, matching brackets, BFS queues |
| 5 | Linked lists | Fast/slow pointers, reversal, merging, dummy head |
| 6 | Binary search | On sorted data and "on the answer" |
| 7 | Recursion and backtracking | Subsets, permutations, combinations, pruning |
| 8 | Trees | Traversals, BST rules, depth/height, lowest common ancestor, level order |
| 9 | Heaps | PriorityQueue, top-k, merge k sorted, running median |
| 10 | Graphs | BFS/DFS, grids, topological sort, union-find, Dijkstra |
| 11 | Dynamic programming I | Memo vs table, 1-D problems (climbing stairs, house robber, coin change) |
| 12 | Dynamic programming II | 2-D (grids, LCS, edit distance), knapsack, LIS |
| 13 | Greedy and intervals | Sorting + greedy, merging intervals, meeting rooms |
| 14 | Tries and string algorithms | Trie, prefix search, an introduction to KMP |
| 15 | Bits and math | Bit tricks, modular arithmetic, GCD, primes |
| 16 | The interview method | Clarify, examples, brute force first, optimise, test out loud, complexity at the end |

## Extras
- Each pattern point: when to recognise it, a Java template, one worked problem, 2-3 practice problems by name and
  difficulty (LeetCode numbers, linked), and the complexity.
- Drills: "what does this print", "fix the off-by-one", "write it from memory".
- Look-alikes: BFS vs DFS, memo vs tabulation, HashMap vs TreeMap, stack vs heap, greedy vs DP.
- Link to the existing Coding round in Senior interview prep; add more tasks per pattern.
- Mastery project: none (practice sets per pattern instead).

## Tablet now
- Everything runs on the tablet (Termux JDK, or the LeetCode app / website). Every Java template is run on JDK 21 before saving.

## Verification
- Run every template and every stated output; check complexities by reasoning, and with timings where useful.
