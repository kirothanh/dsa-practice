# 322. Coin Change · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/coin-change/) · Topic: [1-D Dynamic Programming](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=coin-change) · ✍️ [practice](../../practice/0322-coin-change/)

## Problem in one sentence
Fewest coins (unlimited supply of each) summing to `amount`, or -1.

## Why not greedy?
`coins = [1, 3, 4], amount = 6`: greedy takes 4 + 1 + 1 = **3** coins, but 3 + 3 = **2** coins.

## Key insight: the last coin
If the last coin used is `c`, the rest is an optimal answer for `amount - c`:
```text
dp[a] = 1 + min(dp[a - c]) over coins c <= a,     dp[0] = 0, unreachable = ∞

coins [1, 3, 4]
a:    0  1  2  3  4  5  6
dp:   0  1  2  1  1  2  2
                        └ dp[6] = 1 + min(dp[5], dp[3], dp[2]) = 1 + min(2, 1, 2) = 2
```
Use `amount + 1` as "infinity": no answer can need more than `amount` coins.

## Complexity
O(amount × #coins) time, O(amount) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 322`

## Family
Unbounded knapsack: Coin Change II (count ways: loop coins **outside** to avoid counting permutations), Perfect Squares, Minimum Cost for Tickets.
