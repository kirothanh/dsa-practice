# 238. Product of Array Except Self · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/product-of-array-except-self/) · Topic: [Arrays & Hashing](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=prefix-sum) · ✍️ Try it first: [practice](../../practice/0238-product-of-array-except-self/)

## Problem in one sentence
For each index return the product of all *other* elements, in O(n), **without division**.

## Key insight: left × right
`answer[i] = (product of everything left of i) × (product of everything right of i)`.

```text
nums      =  1    2    3    4
left      =  1    1    2    6        (prefix products, shifted by one)
right     = 24   12    4    1        (suffix products, shifted by one)
answer    = 24   12    8    6
```

## O(1) extra space version
1. Left-to-right: `res[i] = prefix`, then `prefix *= nums[i]`.
2. Right-to-left: `res[i] *= suffix`, then `suffix *= nums[i]`.

Division would fail on zeros (`[0, 1, 2]`), and the problem forbids it anyway.

## Complexity
O(n) time, O(1) extra space (the output array doesn't count).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 238`

## Takeaways
* "Everything except i" → combine a **prefix** pass and a **suffix** pass.
* The same two-pass idea solves Trapping Rain Water (prefix max / suffix max) and Candy.
