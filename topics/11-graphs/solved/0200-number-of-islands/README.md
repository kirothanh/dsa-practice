# 200. Number of Islands · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/number-of-islands/) · Topic: [Graphs](../../README.md) · ▶ [Visualizer: flood fill](https://kirothanh.github.io/dsa-practice/viz.html?id=grid-islands) · ✍️ [practice](../../practice/0200-number-of-islands/)

## Problem in one sentence
Count groups of `'1'` cells connected up/down/left/right.

## Key insight: count connected components with flood fill
Scan every cell. When you find an unvisited `'1'`, that's a **new island**: count it, then DFS/BFS to mark its whole island visited, so it's never counted again.

```text
1 1 0 0 0        A A . . .
1 1 0 0 0   →    A A . . .      3 flood fills → 3 islands
0 0 1 0 0        . . B . .
0 0 0 1 1        . . . C C
```
Marking visited: overwrite the cell with `'0'` (sink the island) or keep a `visited` array if you can't modify the input.

## DFS on a grid: the 4 lines that matter
```text
dfs(r, c):
  if r, c out of bounds or grid[r][c] != '1': return
  grid[r][c] = '0'                       ← mark BEFORE recursing (or you loop forever)
  dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
```

## Complexity
O(m·n) time (each cell visited once), O(m·n) worst-case recursion depth (use BFS for huge grids).

## Code
[Java](Solution.java) (DFS) · [JavaScript](solution.js) (BFS) · [Python](solution.py) (DFS). Run: `./run.sh test 200`
