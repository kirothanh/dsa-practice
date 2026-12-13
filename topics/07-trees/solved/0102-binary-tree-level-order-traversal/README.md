# 102. Binary Tree Level Order Traversal · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/) · Topic: [Trees](../../README.md) · ▶ [Visualizer (mode = level)](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-traversals&mode=level) · ✍️ [practice](../../practice/0102-binary-tree-level-order-traversal/)

## Problem in one sentence
Return node values level by level, left to right.

## Key insight: BFS with a queue, one level per round
At the start of a round the queue holds **exactly one whole level**. Read `size = queue.size()` first, then pop exactly `size` nodes
(pushing their children, which form the next level).

```text
        3
       / \          queue [3]        → level [3]
      9   20        queue [9, 20]    → level [9, 20]
         /  \       queue [15, 7]    → level [15, 7]
        15   7      queue []         → done
```
Capture `size` **before** the inner loop, because the queue grows while you process the level.

## Complexity
O(n) time, O(w) space where w = maximum width (up to n/2).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 102`

## Takeaways
The same loop solves Right Side View (last of each level), Average of Levels, Zigzag order, Minimum Depth, and BFS shortest paths on grids/graphs.
