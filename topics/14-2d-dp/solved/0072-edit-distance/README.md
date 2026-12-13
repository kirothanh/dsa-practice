# 72. Edit Distance · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/edit-distance/) · Topic: [2-D Dynamic Programming](../../README.md) · ▶ [Visualizer (mode = edit)](https://kirothanh.github.io/dsa-practice/viz.html?id=lcs&mode=edit&a=horse&b=ros) · ✍️ [practice](../../practice/0072-edit-distance/)

## Problem in one sentence
Minimum number of insert / delete / replace operations to turn `word1` into `word2`.

## Key insight: three moves in the table
`dp[i][j]` = edit distance between `a[0..i)` and `b[0..j)`.
```text
a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]                  (free, nothing to do)
otherwise:         dp[i][j] = 1 + min( dp[i-1][j-1],   replace a[i-1] by b[j-1]  ↖
                                        dp[i-1][j],     delete a[i-1]             ↑
                                        dp[i][j-1] )    insert b[j-1]             ←
base: dp[i][0] = i (delete everything), dp[0][j] = j (insert everything)
```

```text
            ""  r  o  s
     ""      0  1  2  3
     h       1  1  2  3
     o       2  2  1  2
     r       3  2  2  2
     s       4  3  3  2
     e       5  4  4  3  ✔   horse → rorse (replace h) → rose (delete r) → ros (delete e)
```

## Complexity
O(m·n) time, O(m·n) space (O(n) with two rows).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 72`
