# 435. Non-overlapping Intervals · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/non-overlapping-intervals/) · Topic: [Intervals](../../README.md) · ▶ [Visualizer: intervals timeline](https://kirothanh.github.io/dsa-practice/viz.html?id=merge-intervals) · ✍️ [practice](../../practice/0435-non-overlapping-intervals/)

## Problem in one sentence
Minimum number of intervals to remove so the rest don't overlap (touching at an endpoint is fine).

## Key insight: keep the interval that ENDS first
Minimising removals = maximising how many we keep (activity selection). Sort by **end**. Always keep the interval that finishes earliest, because it leaves the most room for the rest.
If an interval starts before the last kept one ends, it overlaps → remove it.

```text
[1,2] [2,3] [3,4] [1,3]    sorted by end: [1,2] [2,3] [1,3] [3,4]
keep [1,2]           end = 2
keep [2,3] (2 >= 2)  end = 3
[1,3]: 1 < 3 → remove (count 1)
keep [3,4]           end = 4          answer 1
```

### Why sorting by start fails without care
`[1,100] [2,3] [4,5]` sorted by start would keep `[1,100]` and remove the other two (2 removals), while the answer is 1.
(Sorting by start also works if, on overlap, you keep the one with the **smaller end**.)

## Complexity
O(n log n) time, O(1) extra space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 435`
