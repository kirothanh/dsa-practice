# 54. Spiral Matrix · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/spiral-matrix/) · Topic: [Math & Geometry](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=spiral-matrix) · ✍️ [practice](../../practice/0054-spiral-matrix/)

## Problem in one sentence
Return all elements of an m×n matrix in clockwise spiral order.

## Key insight: four boundaries that shrink
```text
        left        right
top  →   1   2   3   4         1. top row, left→right       then top++
         5   6   7   8         2. right column, top→bottom  then right--
         9  10  11  12         3. bottom row, right→left    then bottom--   (only if top <= bottom)
bottom  13  14  15  16         4. left column, bottom→top   then left++     (only if left <= right)

order: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
```
The two re-checks matter for non-square matrices. With a single remaining row, step 3 would walk it again backwards.

## Complexity
O(m·n) time, O(1) extra space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 54`
