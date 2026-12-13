# 1143. Longest Common Subsequence · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/longest-common-subsequence/) · Topic: [2-D Dynamic Programming](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=lcs) · ✍️ [practice](../../practice/1143-longest-common-subsequence/)

## Problem in one sentence
Length of the longest sequence of characters that appears, in order (not necessarily contiguous), in both strings.

## Key insight: compare the last characters of two prefixes
`dp[i][j]` = LCS of `a[0..i)` and `b[0..j)`.
```text
a[i-1] == b[j-1]  → dp[i][j] = dp[i-1][j-1] + 1          (use the shared char: diagonal ↖ + 1)
otherwise         → dp[i][j] = max(dp[i-1][j], dp[i][j-1])  (drop a char from one of the strings: ↑ or ←)
row 0 and column 0 = 0 (empty prefix)
```

```text
          ""  a  c  e
     ""    0  0  0  0
     a     0  1  1  1       a == a → ↖ + 1
     b     0  1  1  1
     c     0  1  2  2       c == c → ↖ + 1
     d     0  1  2  2
     e     0  1  2  3  ✔    e == e → ↖ + 1        LCS("abcde", "ace") = 3
```
The extra row/column of zeros (size `(m+1) × (n+1)`) removes all edge cases.

## Complexity
O(m·n) time, O(m·n) space (O(min(m, n)) with two rows).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 1143`

## Family
Two-string DP: Edit Distance (72), Distinct Subsequences (115), Interleaving String (97), Longest Palindromic Subsequence (= LCS of s and reverse(s)).
