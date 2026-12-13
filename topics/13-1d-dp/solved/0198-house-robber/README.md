# 198. House Robber · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/house-robber/) · Topic: [1-D Dynamic Programming](../../README.md) · ▶ [Visualizer: naive → memo → table](https://kirothanh.github.io/dsa-practice/viz.html?id=dp-1d) · ✍️ [practice](../../practice/0198-house-robber/)

## Problem in one sentence
Max sum of house values with no two **adjacent** houses robbed.

## Key insight: decide about the last house
`rob(i)` = best loot using houses `0..i`. For house `i` there are only two options:
```text
skip house i  → rob(i-1)
take house i  → rob(i-2) + nums[i]        (i-1 must then be skipped)
rob(i) = max(rob(i-1), rob(i-2) + nums[i])
```

```text
nums:  2   7   9   3   1
dp:    2   7  11  11  12          dp[2] = max(7, 2+9) = 11
                                  dp[4] = max(11, 11+1) = 12 ✔ (2 + 9 + 1)
```
Only `dp[i-1]` and `dp[i-2]` are used → two variables.

## Complexity
O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 198`

## Family
House Robber II (circle: run twice, excluding the first or the last house), Delete and Earn (turns into House Robber on values), Min Cost Climbing Stairs.
