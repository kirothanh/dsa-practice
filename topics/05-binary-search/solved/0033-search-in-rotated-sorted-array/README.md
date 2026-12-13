# 33. Search in Rotated Sorted Array · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/) · Topic: [Binary Search](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=rotated-search) · ✍️ [practice](../../practice/0033-search-in-rotated-sorted-array/)

## Problem in one sentence
A sorted array (distinct values) was rotated; find `target`'s index in O(log n).

## Key insight: one half is always sorted
```text
[4, 5, 6, 7, 0, 1, 2]
 lo       mid      hi
 4 <= 7 → left half [4..7] is sorted
```
At every step compare `nums[lo]` with `nums[mid]`:
* `nums[lo] <= nums[mid]`: **left half sorted**. If `nums[lo] <= target < nums[mid]` go left, else go right.
* otherwise: **right half sorted**. If `nums[mid] < target <= nums[hi]` go right, else go left.

A sorted half lets you check with two comparisons whether the target can be there.

```text
target 0:  lo=0 hi=6 mid=3 (7). Left [4..7] sorted, 0 not in [4,7) → lo=4
           lo=4 hi=6 mid=5 (1). Left [0..1] sorted, 0 in [0,1) → hi=4
           lo=4 hi=4 mid=4 (0) ✔ → 4
```

## Complexity
O(log n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 33`
