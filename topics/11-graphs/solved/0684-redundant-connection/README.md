# 684. Redundant Connection · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/redundant-connection/) · Topic: [Graphs](../../README.md) · ▶ [Visualizer: union-find](https://kirothanh.github.io/dsa-practice/viz.html?id=union-find) · ✍️ [practice](../../practice/0684-redundant-connection/)

## Problem in one sentence
A tree with one extra edge added: return the edge (the last one in the input) whose removal leaves a tree.

## Key insight: Union-Find detects the first edge that closes a cycle
Process edges in order. Each `union(a, b)` merges two components. If `a` and `b` are **already in the same component**, this edge creates a cycle → it's the answer.

```text
edges: [1,2] [1,3] [2,3]
union(1,2): {1,2} {3}
union(1,3): {1,2,3}
union(2,3): find(2) == find(3) → cycle → answer [2,3]
```

## Union-Find in 10 lines
```text
parent[i] = i initially
find(x): while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]   (path compression)
union(a, b): ra = find(a), rb = find(b); if ra == rb return false
             attach the smaller tree under the larger (union by size); return true
```
With both optimisations each operation is effectively O(1) (inverse Ackermann).

## Complexity
O(n · α(n)) ≈ O(n) time, O(n) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 684`
