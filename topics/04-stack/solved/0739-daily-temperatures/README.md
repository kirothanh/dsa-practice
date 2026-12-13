# 739. Daily Temperatures · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/daily-temperatures/) · Topic: [Stack](../../README.md) · ▶ [Visualizer: monotonic stack](https://kirothanh.github.io/dsa-practice/viz.html?id=monotonic-stack) · ✍️ [practice](../../practice/0739-daily-temperatures/)

## Problem in one sentence
For each day, how many days until a warmer temperature (0 if never)?

## Key insight: "next greater element" → monotonic decreasing stack
Keep a stack of **indices still waiting** for a warmer day; their temperatures are decreasing from bottom to top.
When today is warmer than the top, today is the answer for that index: pop it and record `i - j`. Repeat, then push today.

```text
temps: 73 74 75 71 69 72 76 73
i=0 73  stack [0]
i=1 74  74>73 → ans[0]=1         stack [1]
i=2 75  75>74 → ans[1]=1         stack [2]
i=3 71                           stack [2,3]
i=4 69                           stack [2,3,4]
i=5 72  72>69 → ans[4]=1, 72>71 → ans[3]=2      stack [2,5]
i=6 76  ans[5]=1, ans[2]=4       stack [6]
i=7 73                           stack [6,7] → never warmer: 0
answer: [1,1,4,2,1,1,0,0]
```

## Complexity
O(n): every index is pushed once and popped at most once. O(n) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 739`
