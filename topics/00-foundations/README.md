# 0 · Foundations: Complexity & How to Practice

[Roadmap](../../README.md) · next → [Arrays & Hashing](../01-arrays-hashing/README.md)

Read this once before topic 1. It explains the vocabulary that every other page uses.

---

## 1. Big-O in one picture

Big-O describes **how the work grows** when the input size `n` grows. Constants and smaller terms are dropped,
because for large `n` only the fastest-growing term matters.

```text
How many steps for n = 1,000,000?  (a judge does ~10^8 simple steps per second)

O(1)        ▏                                              1
O(log n)    ▏                                             20
O(n)        █                                      1,000,000   ✓ instant
O(n log n)  ██                                    20,000,000   ✓ fine
O(n^2)      ████████████████████████████  1,000,000,000,000   ✗ ~3 hours
O(2^n)      ∞ … (2^1000000)                                    ✗ never
```

| Complexity | Name | n = 10⁵ → ~operations | Typical source |
|---|---|---:|---|
| O(1) | constant | 1 | array index, hash map get/put |
| O(log n) | logarithmic | 17 | binary search, heap push/pop, balanced BST |
| O(n) | linear | 10⁵ | one pass, two pointers, sliding window |
| O(n log n) | linearithmic | 1.7·10⁶ | sorting, n heap operations |
| O(n²) | quadratic | 10¹⁰ ❌ | all pairs, nested loops |
| O(2ⁿ) | exponential | ∞ ❌ | all subsets, naive recursion |
| O(n!) | factorial | ∞ ❌ | all permutations |

### The "constraints tell you the algorithm" table

A judge runs roughly **10⁸ simple operations per second**. Read `n`'s limit in the problem *first*:

| max n | Target complexity | Likely technique |
|---:|---|---|
| ≤ 10 | O(n!) / O(2ⁿ·n) | permutations, backtracking |
| ≤ 20 | O(2ⁿ) | subsets, bitmask DP |
| ≤ 500 | O(n³) | 3 nested loops, interval DP, Floyd–Warshall |
| ≤ 5 000 | O(n²) | 2-D DP, all pairs |
| ≤ 10⁵ – 10⁶ | O(n log n) or O(n) | sort, heap, binary search, hashing, two pointers, sliding window |
| ≥ 10⁹ (value range) | O(log n) | binary search on the answer, math |

### Space complexity
Count the **extra** memory you allocate: a hash map of n items = O(n); recursion depth d = O(d) stack frames;
the output itself is usually not counted.

### Amortised complexity
Some operations are occasionally expensive but cheap on average. A dynamic array (`ArrayList`, JS array, Python list) doubles its capacity
when full, so `append` is **amortised O(1)** even though one append sometimes copies everything.

---

## 2. Recursion in 60 seconds

Every recursive function needs:

1. **Base case**: the smallest input, answered directly.
2. **Recursive case**: reduce the problem, call yourself, **trust** the result, combine.

```text
factorial(4)
└─ 4 * factorial(3)
       └─ 3 * factorial(2)
              └─ 2 * factorial(1)
                     └─ 1            ← base case
call stack grows downward, results return upward: 1 → 2 → 6 → 24
```

Every call takes a stack frame, so recursion depth = extra space. Java's default stack overflows around ~10⁴ deep frames;
Python's default limit is 1000 (`sys.setrecursionlimit` raises it). Convert to an explicit stack when depth can reach n ≈ 10⁵.

---

## 3. How to practice one problem (the loop used in this repo)

```mermaid
flowchart LR
    A[Read & restate<br/>+ constraints] --> B[Examples by hand<br/>+ edge cases]
    B --> C[Brute force<br/>+ its complexity]
    C --> D[Find the pattern<br/>hint level 1]
    D --> E[Optimise<br/>hint 2 / 3 if stuck]
    E --> F[Code in Java]
    F --> G[Test on edge cases<br/>submit]
    G --> H[Write notes:<br/>time, space, insight]
```

**Time boxes:** Easy 20 min, Medium 35 min, Hard 50 min. If you're stuck at the limit, open **one** hint level, think 10 more minutes, repeat.
If you needed hint 3, flag the problem and redo it on the next review day. That's normal and it's how patterns stick.

**Edge cases to always try:** empty input, one element, all equal, already sorted / reverse sorted, negatives, duplicates,
max values (overflow: `int` in Java holds about ±2.1·10⁹, so use `long` for sums/products).

---

## 4. Spaced repetition and languages

| When | What | Language |
|---|---|---|
| Day 0 | Solve it (Java) and commit to `practice/` | Java |
| Day +3 | Re-solve from scratch, without looking | JavaScript |
| Day +10 | Re-solve from scratch | Python |
| Day +30 | Re-solve from scratch | JavaScript |

Use `./run.sh new <problem-number> js|py` to create the file next to your Java solution.
The [16-week plan](https://kirothanh.github.io/dsa-practice/plan.html) tracks which reviews are due.
Syntax help for all three languages: [CHEATSHEET.md](../../CHEATSHEET.md).
