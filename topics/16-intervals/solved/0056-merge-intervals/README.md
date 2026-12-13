# 56. Merge Intervals · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/merge-intervals/) · Topic: [Intervals](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=merge-intervals) · ✍️ [practice](../../practice/0056-merge-intervals/)

## Problem in one sentence
Merge all overlapping intervals.

## Key insight: after sorting by start, only the LAST merged interval can overlap
```text
sorted: [1,3] [2,6] [8,10] [15,18]

res = [[1,3]]
[2,6]:   2 <= 3  → overlap → extend end to max(3,6)  → [[1,6]]
[8,10]:  8 > 6   → new                                → [[1,6],[8,10]]
[15,18]: 15 > 10 → new                                → [[1,6],[8,10],[15,18]]
```
Why is comparing with the last one enough? Every earlier merged interval ends before the last one starts, and the current start is ≥ all previous starts.

Use `max` for the new end: `[1,10]` followed by `[2,3]` must stay `[1,10]`.

## Complexity
O(n log n) for sorting, O(n) for the output.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 56`
