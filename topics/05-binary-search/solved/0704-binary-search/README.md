# 704. Binary Search · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/binary-search/) · Topic: [Binary Search](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=binary-search) · ✍️ [practice](../../practice/0704-binary-search/)

## Problem in one sentence
Return the index of `target` in a sorted array, or -1, in O(log n).

## Key insight: keep an invariant on `[lo, hi]`
"If the target exists, it is inside `[lo, hi]`." Each step compares the middle and throws away the half that can't contain it.

```text
nums = [-1, 0, 3, 5, 9, 12], target 9
lo=0 hi=5 mid=2 → 3 < 9  → lo = 3
lo=3 hi=5 mid=4 → 9 == 9 → return 4
```

## Details that cause bugs
* `while (lo <= hi)`: with a closed interval, `lo == hi` is still one candidate.
* `mid = lo + (hi - lo) / 2` avoids `int` overflow of `lo + hi` in Java.
* Always move **past** `mid` (`mid + 1` / `mid - 1`) or the loop can get stuck.

## Complexity
O(log n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 704`
