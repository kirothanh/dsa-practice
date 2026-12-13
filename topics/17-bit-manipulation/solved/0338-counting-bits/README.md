# 338. Counting Bits · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/counting-bits/) · Topic: [Bit Manipulation](../../README.md) · ▶ [Visualizer: bits playground](https://kirothanh.github.io/dsa-practice/viz.html?id=bits) · ✍️ [practice](../../practice/0338-counting-bits/)

## Problem in one sentence
For every `i` in `0..n` return the number of 1 bits, in O(n) total.

## Key insight: reuse a smaller, already-computed number (DP on bits)
`i >> 1` is `i` with its last bit removed, and it's smaller than `i`:
```text
bits[i] = bits[i >> 1] + (i & 1)

i   binary   i>>1   bits
0   000      0      0
1   001      0      0 + 1 = 1
2   010      1      1 + 0 = 1
3   011      1      1 + 1 = 2
4   100      2      1 + 0 = 1
5   101      2      1 + 1 = 2
```
Equivalent: `bits[i] = bits[i & (i - 1)] + 1` (drop the lowest set bit).

## Complexity
O(n) time, O(1) extra space besides the output.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 338`
