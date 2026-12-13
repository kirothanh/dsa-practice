# 48. Rotate Image · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/rotate-image/) · Topic: [Math & Geometry](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=rotate-matrix) · ✍️ [practice](../../practice/0048-rotate-image/)

## Problem in one sentence
Rotate an n×n matrix 90° clockwise **in place**.

## Key insight: rotation = transpose + reverse each row
```text
 1  2  3        1  4  7        7  4  1
 4  5  6   →    2  5  8   →    8  5  2
 7  8  9        3  6  9        9  6  3
               transpose      reverse rows
```
Where does `(r, c)` go? Clockwise rotation sends it to `(c, n-1-r)`. Transpose sends `(r, c) → (c, r)`, then reversing the row sends `(c, r) → (c, n-1-r)`. ✔

**Transpose pitfall:** swap only for `c > r` (above the diagonal), or every pair gets swapped twice and nothing changes.

### Alternative: rotate four cells at a time, layer by layer
`top-left → top-right → bottom-right → bottom-left → top-left` with one temp variable. Same O(n²), harder to get right.

## Complexity
O(n²) time, O(1) extra space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 48`
