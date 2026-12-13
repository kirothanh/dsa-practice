# 1584. Min Cost to Connect All Points · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/min-cost-to-connect-all-points/) · Topic: [Advanced Graphs](../../README.md) · ▶ [Visualizer: Kruskal](https://kirothanh.github.io/dsa-practice/viz.html?id=kruskal) · ✍️ [practice](../../practice/1584-min-cost-to-connect-all-points/)

## Problem in one sentence
Connect all points with minimum total Manhattan distance: a **minimum spanning tree** (MST) on the complete graph.

## Two MST algorithms
| | Idea | Best for | Time here |
|---|---|---|---|
| **Kruskal** | sort all edges, add the cheapest one that doesn't form a cycle (Union-Find) | sparse graphs with an edge list | O(n² log n) for n² edges |
| **Prim** | grow one tree; always add the cheapest edge leaving it | dense graphs | **O(n²)** with an array, no heap |

The graph is complete (n² edges), so **array-based Prim** is the cleanest O(n²) solution:
```text
dist[v] = cheapest edge from the tree to v (∞ at start, 0 for the first point)
repeat n times:
  u = the cheapest not-yet-added vertex      (linear scan, O(n))
  add u, cost += dist[u]
  for every v not in tree: dist[v] = min(dist[v], |xu - xv| + |yu - yv|)
```

```text
points (0,0) (2,2) (3,10) (5,2) (7,0)
add (0,0)                    cost 0
add (2,2)  dist 4            cost 4
add (5,2)  dist 3            cost 7
add (7,0)  dist 4            cost 11
add (3,10) dist 9 (from 2,2) cost 20 ✔
```

## Why greedy works (cut property)
For any split of the vertices into two groups, the cheapest edge crossing the split belongs to some MST. Prim's "cheapest edge leaving the tree" is exactly such an edge.

## Code
[Java](Solution.java) (Prim O(n²)) · [JavaScript](solution.js) (Prim) · [Python](solution.py) (Kruskal + Union-Find). Run: `./run.sh test 1584`
