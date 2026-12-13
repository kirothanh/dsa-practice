# 167. Two Sum II: Input Array Is Sorted · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · Topic: [Two Pointers](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=two-pointers) · ✍️ [practice](../../practice/0167-two-sum-ii-input-array-is-sorted/)

## Problem in one sentence
In a **sorted** array find two numbers summing to `target`; return their **1-based** indices using O(1) extra space.

## Key insight
Put `l` at the smallest and `r` at the largest value.
* `sum < target`: `a[l]` paired with the **largest** remaining value is still too small, so `a[l]` is useless → `l++`.
* `sum > target`: `a[r]` paired with the **smallest** remaining value is still too big → `r--`.

Every step discards one element for good, so the scan is O(n).

```text
[1, 3, 4, 6, 8, 11, 15], target 14
 l                  r    16 > 14 → r--
 l              r        12 < 14 → l++
    l           r        14 ✔ → [2, 6]
```

## Complexity
O(n) time, O(1) space. (The hash map from Two Sum also works but uses O(n) space and ignores the sortedness.)

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 167`
