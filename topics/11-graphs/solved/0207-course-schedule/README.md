# 207. Course Schedule · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/course-schedule/) · Topic: [Graphs](../../README.md) · ▶ [Visualizer: topological sort](https://kirothanh.github.io/dsa-practice/viz.html?id=topo-sort) · ✍️ [practice](../../practice/0207-course-schedule/)

## Problem in one sentence
Given prerequisite pairs `[a, b]` ("take b before a"), can all courses be finished? = Is the directed graph **acyclic**?

## Key insight: Kahn's algorithm (BFS topological sort)
1. Build edges `b → a` and count **in-degrees** (number of unmet prerequisites).
2. Queue every course with in-degree 0 (can be taken now).
3. "Take" a course: decrement its neighbours' in-degrees; any that hit 0 join the queue.
4. If we took all `n` courses → no cycle. Courses on a cycle never reach in-degree 0.

```text
n = 4, prereqs: 1←0, 2←0, 3←1, 3←2

0 → 1 → 3          indeg: 0:0  1:1  2:1  3:2
 ↘ 2 ↗             queue [0] → take 0 → indeg 1:0, 2:0 → queue [1,2]
                   take 1 → 3:1    take 2 → 3:0 → queue [3]    take 3
                   taken 4 == n ✔   (order 0,1,2,3 is a valid schedule → problem 210)
```

### Alternative: DFS with 3 colours
white = unvisited, gray = on the current DFS path, black = done. Reaching a **gray** node means a back edge → cycle.

## Complexity
O(V + E) time and space.

## Code
[Java](Solution.java) (Kahn) · [JavaScript](solution.js) (Kahn) · [Python](solution.py) (DFS 3 colours). Run: `./run.sh test 207`
