# 84. Largest Rectangle in Histogram · 🔴 Hard · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/largest-rectangle-in-histogram/) · Topic: [Stack](../../README.md) · ▶ [Visualizer: monotonic stack](https://kirothanh.github.io/dsa-practice/viz.html?id=monotonic-stack) · ✍️ [practice](../../practice/0084-largest-rectangle-in-histogram/)

## Problem in one sentence
Largest rectangle that fits under a histogram of bar heights (bar width 1).

## Key insight: each bar as the *shortest* bar of its rectangle
For bar `j`, the best rectangle with height `h[j]` stretches left and right until a **shorter** bar. So we need, for every bar, its previous-smaller and
next-smaller index: a **monotonic increasing stack** finds both in one pass.

When bar `i` is shorter than the stack top `j`:
* `i` is `j`'s **next smaller** (right boundary).
* After popping `j`, the new top is `j`'s **previous smaller** (left boundary).
* width = `i - newTop - 1` (or `i` if the stack is empty).

A sentinel height 0 at `i = n` flushes everything left at the end.

```text
heights: 2 1 5 6 2 3
i=1 (1): pop 2 → width 1 → area 2
i=4 (2): pop 6 → width 1 → 6;  pop 5 → width 2 (indices 2..3) → 10 ✔
i=6 (0 sentinel): pop 3 → 3; pop 2 → width 4 → 8; pop 1 → width 6 → 6
answer 10
```

## Complexity
O(n) time (each index pushed/popped once), O(n) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 84`

## Takeaways
"For each element, how far can it extend while being the min/max?" → previous/next smaller with a monotonic stack. Also used in Maximal Rectangle (85).
