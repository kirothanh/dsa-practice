# 53. Maximum Subarray · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/maximum-subarray/) · Topic: [Greedy](../../README.md) · ▶ [Visualizer: Kadane](https://kirothanh.github.io/dsa-practice/viz.html?id=kadane) · ✍️ [practice](../../practice/0053-maximum-subarray/)

## Problem in one sentence
Largest sum of a non-empty contiguous subarray.

## Key insight (Kadane): a negative running sum is dead weight
`cur` = best sum of a subarray **ending at i**. Either extend the previous one or start fresh at `x`:
```text
cur = max(x, cur + x)          best = max(best, cur)

nums:  -2   1  -3   4  -1   2   1  -5   4
cur:   -2   1  -2   4   3   5   6   1   5
best:  -2   1   1   4   4   5   6   6   6   → 6  ([4, -1, 2, 1])
```
It's DP with O(1) state (`cur` is dp[i]), and it's also greedy: drop the prefix as soon as it's negative.

## Complexity
O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 53`

## Family
Maximum Product Subarray (track max **and** min because negatives flip), Maximum Sum Circular Subarray (`total - minSubarray`), Best Time to Buy and Sell Stock.
