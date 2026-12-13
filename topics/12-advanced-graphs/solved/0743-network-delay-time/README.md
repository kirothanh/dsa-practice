# 743. Network Delay Time · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/network-delay-time/) · Topic: [Advanced Graphs](../../README.md) · ▶ [Visualizer: Dijkstra](https://kirothanh.github.io/dsa-practice/viz.html?id=dijkstra) · ✍️ [practice](../../practice/0743-network-delay-time/)

## Problem in one sentence
A signal starts at node `k` over weighted directed edges `[u, v, w]`; time for **all** nodes to receive it (the max shortest distance), or -1.

## Key insight: Dijkstra = BFS with a priority queue
With non-negative weights, the unvisited node with the **smallest tentative distance** is final. Pop it from a min-heap, relax its edges.

```text
times: 2→1 (1), 2→3 (1), 3→4 (1), k = 2
heap [(0,2)]
pop (0,2): dist 2 = 0 → push (1,1), (1,3)
pop (1,1): dist 1 = 1
pop (1,3): dist 3 = 1 → push (2,4)
pop (2,4): dist 4 = 2
answer = max(0, 1, 1, 2) = 2
```

## Template (lazy deletion)
```text
dist = {}                       (final distances)
heap = [(0, k)]
while heap:
  d, u = pop()
  if u in dist: continue        ← a stale, longer entry
  dist[u] = d
  for (v, w) in adj[u]: if v not in dist: push(d + w, v)
```
Instead of a "decrease-key" operation we just push duplicates and skip the stale ones.

## Complexity
O(E log E) time, O(V + E) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) (with the MinHeap class) · [Python](solution.py). Run: `./run.sh test 743`
