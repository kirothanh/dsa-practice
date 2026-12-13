# 98. Validate Binary Search Tree · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/validate-binary-search-tree/) · Topic: [Trees](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=validate-bst) · ✍️ [practice](../../practice/0098-validate-binary-search-tree/)

## Problem in one sentence
Is every node greater than **all** nodes in its left subtree and smaller than **all** nodes in its right subtree?

## The trap: checking only parent/child
```text
        5
       / \
      4   6        6 > 5 ✓, 3 < 6 ✓ locally…
         / \
        3   7      …but 3 is in 5's RIGHT subtree and 3 < 5 ✗
```

## Key insight: pass down an allowed range
Each node must lie in an open interval `(low, high)` inherited from its ancestors.
* Going **left**: the upper bound becomes the parent's value.
* Going **right**: the lower bound becomes the parent's value.

```text
valid(5, -∞, +∞)
├─ valid(4, -∞, 5) ✓
└─ valid(6, 5, +∞) ✓
   ├─ valid(3, 5, 6)  ✗ 3 <= 5
   └─ ...
```
Use `long` bounds (or `null`) in Java: node values can be `Integer.MIN_VALUE`/`MAX_VALUE`.

### Alternative: in-order traversal must be strictly increasing
Inorder of a BST visits values in sorted order. Keep `prev` and fail if `node.val <= prev`.

## Complexity
O(n) time, O(h) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 98`
