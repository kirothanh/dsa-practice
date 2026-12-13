# 70. Climbing Stairs · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/climbing-stairs/) · Topic: [1-D Dynamic Programming](../../README.md) · ▶ [Visualizer: recursion → memo → table](https://kirothanh.github.io/dsa-practice/viz.html?id=dp-1d) · ✍️ [practice](../../practice/0070-climbing-stairs/)

## Problem in one sentence
Climbing 1 or 2 steps at a time, how many distinct ways reach step `n`?

## Key insight: look at the LAST move
To stand on step `i` you arrived either from `i-1` (a 1-step) or from `i-2` (a 2-step). Those sets of ways don't overlap, so
```text
ways(i) = ways(i-1) + ways(i-2),     ways(0) = 1, ways(1) = 1     → Fibonacci
```

## Four stages of the same idea
```text
1. plain recursion      ways(5)
                       /        \
                  ways(4)      ways(3)      ← ways(3) is computed twice, ways(2) three times …  O(2ⁿ)
                  /    \        /    \
              ways(3) ways(2) ways(2) ways(1)

2. memoization          cache each ways(i) the first time                O(n) time, O(n) space
3. table (bottom-up)    dp[0]=1, dp[1]=1, dp[i] = dp[i-1] + dp[i-2]      O(n) time, O(n) space
4. two variables        only the previous two values matter              O(n) time, O(1) space

i:     0  1  2  3  4  5
ways:  1  1  2  3  5  8
```
The visualizer above shows the same 4 stages on House Robber (198), a twin of this problem.

## Code
[Java](Solution.java) (all 4 stages) · [JavaScript](solution.js) · [Python](solution.py) (`@cache` memo + O(1)). Run: `./run.sh test 70`
