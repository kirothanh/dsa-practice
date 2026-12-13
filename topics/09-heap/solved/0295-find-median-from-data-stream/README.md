# 295. Find Median from Data Stream · 🔴 Hard · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/find-median-from-data-stream/) · Topic: [Heap / Priority Queue](../../README.md) · ▶ [Visualizer: heap](https://kirothanh.github.io/dsa-practice/viz.html?id=heap) · ✍️ [practice](../../practice/0295-find-median-from-data-stream/)

## Problem in one sentence
Support `addNum(x)` and `findMedian()` on a growing stream of numbers.

## Key insight: two heaps split the data in half
```text
  small (MAX-heap)          large (MIN-heap)
  lower half                upper half
  [1, 2, 3]  ← top 3  |  top 4 → [4, 5]

median = top of small                    if sizes differ (small has 1 extra)
       = (top of small + top of large)/2 if sizes are equal
```
Invariants:
1. every value in `small` ≤ every value in `large`;
2. `small.size == large.size` or `small.size == large.size + 1`.

`addNum(x)`: push into `small`, move `small`'s top to `large` (this fixes invariant 1), and if `large` got bigger, move its top back to `small` (fixes invariant 2).

```text
add 5: small [5]            large []          median 5
add 2: small [2]            large [5]         median 3.5
add 8: small [5, 2]         large [8]         median 5
```

## Complexity
`addNum` O(log n), `findMedian` O(1). Space O(n).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py) (max-heap via negated values). Run: `./run.sh test 295`
