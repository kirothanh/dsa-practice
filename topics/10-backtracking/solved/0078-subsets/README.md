# 78. Subsets · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/subsets/) · Topic: [Backtracking](../../README.md) · ▶ [Visualizer: decision tree](https://kirothanh.github.io/dsa-practice/viz.html?id=subsets) · ✍️ [practice](../../practice/0078-subsets/)

## Problem in one sentence
Return all 2ⁿ subsets of distinct integers.

## Key insight: a binary decision per element
For each element: **take it** or **skip it**. The decision tree has 2ⁿ leaves, one per subset.

```text
                    []
           take 1 /     \ skip 1
               [1]       []
          +2 /    \    +2 /  \
         [1,2]   [1]   [2]    []
        +3/ \   +3/ \  +3/ \  +3/ \
  [1,2,3][1,2][1,3][1][2,3][2][3] []
```

## The backtracking template
```text
dfs(i):
  if i == n: record a COPY of path; return
  path.add(nums[i]); dfs(i + 1)       // choose
  path.removeLast(); dfs(i + 1)       // un-choose, then explore the other branch
```
Alternative "for-loop" form (used by Combination Sum): every node of the tree is a subset → record the path at **every** call, then loop `j` from `start` and recurse with `j + 1`.

## Complexity
O(n · 2ⁿ) time (2ⁿ subsets, copying each costs up to n), O(n) recursion depth.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 78`

## Pitfall
Recording `path` itself instead of a copy: every entry of the result would be the same (eventually empty) list.
