# 51. N-Queens · 🔴 Hard · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/n-queens/) · Topic: [Backtracking](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=n-queens) · ✍️ [practice](../../practice/0051-n-queens/)

## Problem in one sentence
Place n queens on an n×n board so that no two attack each other; return all boards.

## Key insight: one queen per row + O(1) conflict checks
Place row by row, so rows never conflict. For columns and diagonals keep three sets:
```text
cols:      c
diag  ↘:   r - c   is constant along a "\" diagonal
anti  ↙:   r + c   is constant along a "/" diagonal

   c: 0 1 2 3
r=0   . Q . .     queen at (0,1): col 1, r-c = -1, r+c = 1
r=1   . . . Q     queen at (1,3): col 3, r-c = -2, r+c = 4
r=2   Q . . .     queen at (2,0): col 0, r-c =  2, r+c = 2
r=3   . . Q .     queen at (3,2): col 2, r-c =  1, r+c = 5   ✔ all distinct
```

## Template
```text
place(r):
  if r == n: record board; return
  for c in 0..n-1:
    if c in cols or r-c in diag or r+c in anti: continue
    put queen, add to the 3 sets
    place(r + 1)
    remove queen, remove from the 3 sets      ← backtrack
```

## Complexity
O(n!) time roughly (much less thanks to pruning), O(n²) for the board.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 51`
