# 39. Combination Sum · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/combination-sum/) · Topic: [Backtracking](../../README.md) · ▶ [Visualizer (mode = combo)](https://kirothanh.github.io/dsa-practice/viz.html?id=subsets&mode=combo) · ✍️ [practice](../../practice/0039-combination-sum/)

## Problem in one sentence
All unique combinations of `candidates` (each usable **unlimited** times) that sum to `target`.

## Key insight: loop from `start`, recurse with the **same** index
* Passing `j` (not `j + 1`) lets the same number be reused.
* Only looking at indices `>= start` prevents permutations of the same combination (`[2,3,2]` vs `[2,2,3]`).
* Sorting enables pruning: once `candidates[j] > remaining`, all later ones are too large → `break`.

```text
candidates [2,3,6,7], target 7
dfs(start=0, rem=7, [])
├─ 2 → dfs(0, 5, [2])
│   ├─ 2 → dfs(0, 3, [2,2])
│   │   ├─ 2 → dfs(0, 1, [2,2,2])   → 2 > 1 → prune
│   │   └─ 3 → dfs(1, 0, [2,2,3])   ✔
│   └─ 3 → dfs(1, 2, [2,3])         → 3 > 2 → prune
├─ 3 → dfs(1, 4, [3]) → 3 → rem 1 → prune …
├─ 6 → dfs(2, 1, [6])               → prune
└─ 7 → dfs(3, 0, [7])               ✔
```

## Complexity
Exponential: roughly O(n^(target / min)) in the worst case. Pruning cuts most of it in practice.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 39`

## Family
Combination Sum II (each used once, duplicates in input → `j + 1` and skip `j > start && c[j] == c[j-1]`), Combination Sum III, Subsets II, Permutations.
