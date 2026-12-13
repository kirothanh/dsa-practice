# 136. Single Number · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/single-number/) · Topic: [Bit Manipulation](../../README.md) · ▶ [Visualizer: bits playground](https://kirothanh.github.io/dsa-practice/viz.html?id=bits) · ✍️ [practice](../../practice/0136-single-number/)

## Problem in one sentence
Every number appears twice except one; find it in O(n) time and **O(1) space**.

## Key insight: XOR cancels pairs
`x ^ x = 0`, `x ^ 0 = x`, and XOR is commutative/associative, so the order doesn't matter: all pairs vanish, leaving the single number.
```text
nums = [4, 1, 2, 1, 2]
        100
      ^ 001  = 101
      ^ 010  = 111
      ^ 001  = 110
      ^ 010  = 100 = 4 ✔
```
A HashSet (add, or remove if present) also works, but uses O(n) space.

## Complexity
O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 136`

## Family
Missing Number (XOR indices and values), Single Number II (count bits mod 3), Single Number III (split by the lowest set bit of `a ^ b`).
