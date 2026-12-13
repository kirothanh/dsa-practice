# 215. Kth Largest Element in an Array · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/) · Topic: [Heap / Priority Queue](../../README.md) · ▶ [Visualizer: heap](https://kirothanh.github.io/dsa-practice/viz.html?id=heap) · ✍️ [practice](../../practice/0215-kth-largest-element-in-an-array/)

## Problem in one sentence
Return the k-th largest value (counting duplicates) without fully sorting.

## Key insight: a min-heap of size k keeps the k largest seen so far
The heap's **top (minimum)** is the smallest of the top-k, which is exactly the k-th largest.
```text
nums = [3, 2, 1, 5, 6, 4], k = 2
push 3      heap {3}
push 2      heap {2, 3}
push 1      heap {1,2,3} → size > 2, pop 1 → {2, 3}
push 5      {2,3,5} → pop 2 → {3, 5}
push 6      {3,5,6} → pop 3 → {5, 6}
push 4      {4,5,6} → pop 4 → {5, 6}
top = 5 ✔
```

## Options
| Approach | Time | Space |
|---|---|---|
| sort | O(n log n) | O(1)–O(n) |
| **min-heap of size k** | O(n log k) | O(k) |
| Quickselect (partition like quicksort, recurse into one side) | O(n) average, O(n²) worst | O(1) |

## Code
[Java](Solution.java) (heap + quickselect) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 215`

## Takeaways
"Top k / k-th largest" → min-heap of size k. "k smallest" → max-heap of size k. JavaScript has no heap: see the `MinHeap` class in [CHEATSHEET](../../../../CHEATSHEET.md#6-heap--priority-queue).
