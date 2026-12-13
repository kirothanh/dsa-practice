# 15. 3Sum · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/3sum/) · Topic: [Two Pointers](../../README.md) · ✍️ [practice](../../practice/0015-3sum/)

## Problem in one sentence
Return all **unique** triplets `[a, b, c]` from `nums` with `a + b + c = 0`.

## Key insight: sort, fix one, Two Sum II on the rest
After sorting, for each index `i` the question "which `l < r` after `i` sum to `-nums[i]`?" is exactly Two Sum II → O(n) per `i`, O(n²) total.

**Avoiding duplicates** (the tricky part):
1. Skip `i` if `nums[i] == nums[i-1]`: the same first value would produce the same triplets.
2. After recording a triplet, move `l` past all copies of `nums[l]`.

```text
sorted: [-4, -1, -1, 0, 1, 2]
i=0 (-4): need 4  → no pair
i=1 (-1): need 1  → (-1, 2) ✔  then (0, 1) ✔
i=2 (-1): duplicate of i=1 → skip
i=3 (0):  need 0  → (1, 2) = 3 too big → none
result: [[-1,-1,2], [-1,0,1]]
```
Early exit: if `nums[i] > 0`, every later number is positive too, so no triplet can sum to 0.

## Complexity
O(n²) time, O(1) extra space besides the output (sorting may use O(log n)).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 15`
