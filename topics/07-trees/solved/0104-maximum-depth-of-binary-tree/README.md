# 104. Maximum Depth of Binary Tree · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · Topic: [Trees](../../README.md) · ▶ [Visualizer: tree recursion](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-recursion) · ✍️ [practice](../../practice/0104-maximum-depth-of-binary-tree/)

## Problem in one sentence
Number of nodes on the longest root-to-leaf path.

## Key insight: trust the recursion
Depth of a tree = 1 + the deeper of its two subtrees. An empty tree has depth 0.

```text
        3            depth(3) = 1 + max(depth(9), depth(20))
       / \                    = 1 + max(1, 2) = 3
      9   20
         /  \        depth(20) = 1 + max(1, 1) = 2
        15   7
```
The answer comes **up** from the children (post-order). Don't track a global "current depth" unless you need it.

### Iterative alternative: BFS by levels
Count how many levels the level-order traversal produces (see [102](../0102-binary-tree-level-order-traversal/)).

## Complexity
O(n) time, O(h) space for the call stack (h = height; O(n) worst case for a skewed tree).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 104`
