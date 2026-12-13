# 994. Rotting Oranges · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/rotting-oranges/) · Topic: [Graphs](../../README.md) · ▶ [Visualizer (mode = bfs)](https://kirothanh.github.io/dsa-practice/viz.html?id=grid-islands&mode=bfs) · ✍️ [practice](../../practice/0994-rotting-oranges/)

## Problem in one sentence
Each minute rotten oranges (2) rot their fresh neighbours (1). Minutes until no fresh orange remains, or -1.

## Key insight: multi-source BFS
Put **all** rotten oranges in the queue at time 0. BFS level `k` = everything that rots at minute `k`. It's like dropping several stones in water at once:
the waves spread simultaneously.

```text
minute 0      minute 1      minute 2      minute 3      minute 4
2 1 1         2 2 1         2 2 2         2 2 2         2 2 2
1 1 0    →    2 1 0    →    2 2 0    →    2 2 0    →    2 2 0
0 1 1         0 1 1         0 1 1         0 2 1         0 2 2      → 4
```
Count fresh oranges first; decrement as they rot. If any remain at the end (unreachable), return -1.

## Complexity
O(m·n) time and space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 994`

## Takeaways
"Distance from the **nearest** of several sources" → seed the BFS queue with all sources (Walls and Gates, 01 Matrix, As Far from Land as Possible).
