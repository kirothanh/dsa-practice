# 11. Container With Most Water · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/container-with-most-water/) · Topic: [Two Pointers](../../README.md) · ▶ [Visualizer (mode = container)](https://kirothanh.github.io/dsa-practice/viz.html?id=two-pointers&mode=container&nums=1,8,6,2,5,4,8,3,7) · ✍️ [practice](../../practice/0011-container-with-most-water/)

## Problem in one sentence
Pick two vertical lines that, with the x-axis, hold the most water: maximize `(r - l) × min(h[l], h[r])`.

## Key insight: always move the shorter wall
Start with the widest container (`l = 0, r = n-1`). Suppose `h[l] < h[r]`. Any other container that uses wall `l` is **narrower**
and still capped by `h[l]`, so it can't be better. Wall `l` is finished → `l++`. (Symmetric for `r`.)

```text
h = 1 8 6 2 5 4 8 3 7
    l               r     area = 8 × 1 = 8     h[l]=1 shorter → l++
      l             r     area = 7 × 7 = 49 ✔   h[r]=7 shorter → r--
      l           r       area = 6 × 3 = 18     ...
```

## Complexity
O(n) time, O(1) space, versus O(n²) for checking every pair.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 11`
