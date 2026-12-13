# 62. Unique Paths · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/unique-paths/) · Topic: [2-D Dynamic Programming](../../README.md) · ▶ [Visualizer: grid DP](https://kirothanh.github.io/dsa-practice/viz.html?id=unique-paths) · ✍️ [practice](../../practice/0062-unique-paths/)

## Problem in one sentence
A robot moves only right or down on an `m × n` grid; how many paths go from the top-left to the bottom-right?

## Key insight: every cell is reached from above or from the left
```text
dp[r][c] = dp[r-1][c] + dp[r][c-1],     first row and first column = 1

m = 3, n = 7
1  1  1  1  1  1  1
1  2  3  4  5  6  7
1  3  6 10 15 21 28   ← answer 28
```

## Space optimisation: one row
Row `r` only needs row `r-1`. Keep a single array: `row[c] += row[c-1]`, where `row[c]` still holds the value from above and `row[c-1]` is already the new left value.

## Math shortcut
Any path is a sequence of `m-1` downs and `n-1` rights → `C(m+n-2, m-1)`.

## Complexity
O(m·n) time, O(n) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 62`

## Family
Unique Paths II (obstacles → 0), Minimum Path Sum (`min` instead of `+`; try `mode=minsum` in the visualizer), Dungeon Game (fill from the bottom-right).
