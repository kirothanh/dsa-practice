# 14 · 2-D Dynamic Programming

[Roadmap](../../README.md) · ← [1-D DP](../13-1d-dp/README.md) · next → [Greedy](../15-greedy/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Grid DP: Unique Paths / Minimum Path Sum](https://kirothanh.github.io/dsa-practice/viz.html?id=unique-paths) · ▶ [Two-string DP: LCS & Edit Distance](https://kirothanh.github.io/dsa-practice/viz.html?id=lcs)

**Big idea:** same recipe as 1-D DP, but the state needs **two numbers**: a grid cell `(r, c)`, two string prefixes `(i, j)`,
an interval `(l, r)`, or `(item, capacity)`. Draw the table, mark which neighbours each cell reads, and fill in an order that makes them ready.

---

## 1. Grid DP

Moving only **right** or **down**, cell `(r, c)` is reached from above or from the left.
```text
Unique Paths, 3 × 4                     dp[r][c] = dp[r-1][c] + dp[r][c-1]
 1   1   1   1
 1   2   3   4                          (first row / column: only one way)
 1   3   6  10   ← answer
```
With obstacles, set obstacle cells to 0. For **Minimum Path Sum**: `dp[r][c] = grid[r][c] + min(top, left)`.
▶ [Fill the grid](https://kirothanh.github.io/dsa-practice/viz.html?id=unique-paths)

```java
int[] dp = new int[n]; Arrays.fill(dp, 1);            // first row
for (int r = 1; r < m; r++)
    for (int c = 1; c < n; c++)
        dp[c] += dp[c - 1];                            // dp[c] (old) = from above, dp[c-1] = from left
return dp[n - 1];
```
**Space trick:** a row only needs the previous row, so one 1-D array is enough (O(n) instead of O(m·n)).

## 2. Two-string DP (the most important 2-D family)

`dp[i][j]` = answer for prefixes `a[0..i)` and `b[0..j)`. Row 0 / column 0 = an empty prefix.
Look at the **last characters** `a[i-1]` and `b[j-1]`:

```text
                LCS                                   Edit distance
match:     dp[i-1][j-1] + 1   ↖                      dp[i-1][j-1]       ↖ (free)
mismatch:  max(dp[i-1][j] ↑, dp[i][j-1] ←)           1 + min(↖ replace, ↑ delete, ← insert)
```
```text
LCS("abcde", "ace")
        ε  a  c  e
    ε   0  0  0  0
    a   0  1  1  1
    b   0  1  1  1
    c   0  1  2  2
    d   0  1  2  2
    e   0  1  2  3   ← answer 3 ("ace"); follow ↖ moves back to rebuild it
```
▶ [Fill LCS / Edit Distance and trace back](https://kirothanh.github.io/dsa-practice/viz.html?id=lcs)

```java
int[][] dp = new int[m + 1][n + 1];
for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
        dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                 ? dp[i - 1][j - 1] + 1
                 : Math.max(dp[i - 1][j], dp[i][j - 1]);
return dp[m][n];
```
<details><summary>JavaScript / Python</summary>

```js
const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
for (let i = 1; i <= m; i++)
  for (let j = 1; j <= n; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
return dp[m][n];
```
```python
dp = [[0] * (n + 1) for _ in range(m + 1)]      # NOT [[0]*(n+1)]*(m+1): that aliases rows!
for i in range(1, m + 1):
    for j in range(1, n + 1):
        dp[i][j] = dp[i-1][j-1] + 1 if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])
return dp[m][n]
```
</details>

Same table, different rules: Distinct Subsequences, Interleaving String, Regular Expression / Wildcard Matching, Uncrossed Lines, Longest Palindromic Subsequence (= LCS of `s` and `reverse(s)`).

## 3. Knapsack with two dimensions
* **Coin Change II** (count combinations): `dp[a] += dp[a - coin]` with coins in the **outer** loop.
* **Target Sum**: choose signs so the total is `target` → count subsets with sum `(total + target) / 2` (0/1 knapsack).
* **Ones and Zeroes**: two capacities (zeros, ones), iterate both **backwards**.

## 4. Interval DP
State = a range `[l, r]`; combine smaller ranges. Fill by **increasing length**.
* Burst Balloons: choose the balloon `k` burst **last** in `(l, r)`: `dp[l][r] = max(dp[l][k] + a[l]·a[k]·a[r] + dp[k][r])`.
* Longest Palindromic Subsequence, Stone Game.

## 5. State machines
"Buy/sell stock with cooldown / k transactions": the extra dimension is the **state** you're in (holding, sold, resting).
```text
hold[i] = max(hold[i-1], rest[i-1] - price)
sold[i] = hold[i-1] + price
rest[i] = max(rest[i-1], sold[i-1])
```

## 6. DP on a DAG (memoized DFS)
Longest Increasing Path in a Matrix: from each cell DFS to strictly larger neighbours, memoize per cell. No cycles are possible, so memo is safe.

## 7. How to recognize it
* Two strings/arrays compared position by position → `dp[i][j]` on prefixes.
* Grid with right/down moves → grid DP.
* "Burst / merge / remove from the middle" → interval DP.
* "With cooldown / at most k transactions" → extra state dimension.

## 8. Pitfalls
* Off-by-one: with an `ε` row/column, `dp[i][j]` uses characters `a[i-1]`, `b[j-1]`.
* Python `[[0] * n] * m` creates **m references to the same row**.
* Fill order: each cell must read cells that are already computed (usually row-major works; interval DP needs increasing length).
* Rolling-array optimisation for LCS/edit distance needs the old diagonal value: save it in a temp before overwriting.

## 9. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| 2-D table | `int[][] dp = new int[m + 1][n + 1];` | `Array.from({length: m+1}, () => new Array(n+1).fill(0))` | `[[0]*(n+1) for _ in range(m+1)]` |
| fill a row | `Arrays.fill(dp[i], -1)` | `dp[i].fill(-1)` | `dp[i] = [-1] * n` |
| memo on two args | `int[][] memo` or `Map<String,Integer>` with `i + "," + j` | `new Map()` with `` `${i},${j}` `` | `@cache def f(i, j)` |
| char compare | `a.charAt(i) == b.charAt(j)` | `a[i] === b[j]` | `a[i] == b[j]` |
| min of three | `Math.min(x, Math.min(y, z))` | `Math.min(x, y, z)` | `min(x, y, z)` |

## 10. Study order
**Unique Paths** → Unique Paths II → Minimum Path Sum → Maximal Square → **Longest Common Subsequence** → **Edit Distance** →
Coin Change II → Target Sum → Interleaving String → Stock with Cooldown → Longest Increasing Path in a Matrix → Distinct Subsequences → Burst Balloons → Regular Expression Matching.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 62 | [Unique Paths](https://leetcode.com/problems/unique-paths/) | 🟡 Medium | ⭐ | [💡](HINTS.md#62) | [stub](practice/0062-unique-paths/) | [✅ Java · JS · Python](solved/0062-unique-paths/) |
| 1143 | [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | 🟡 Medium | ⭐ | [💡](HINTS.md#1143) | [stub](practice/1143-longest-common-subsequence/) | [✅ Java · JS · Python](solved/1143-longest-common-subsequence/) |
| 309 | [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | 🟡 Medium | ⭐ | [💡](HINTS.md#309) | [stub](practice/0309-best-time-to-buy-and-sell-stock-with-cooldown/) |  |
| 518 | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#518) | [stub](practice/0518-coin-change-ii/) |  |
| 494 | [Target Sum](https://leetcode.com/problems/target-sum/) | 🟡 Medium | ⭐ | [💡](HINTS.md#494) | [stub](practice/0494-target-sum/) |  |
| 97 | [Interleaving String](https://leetcode.com/problems/interleaving-string/) | 🟡 Medium | ⭐ | [💡](HINTS.md#97) | [stub](practice/0097-interleaving-string/) |  |
| 329 | [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | 🔴 Hard | ⭐ | [💡](HINTS.md#329) | [stub](practice/0329-longest-increasing-path-in-a-matrix/) |  |
| 115 | [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) | 🔴 Hard | ⭐ | [💡](HINTS.md#115) | [stub](practice/0115-distinct-subsequences/) |  |
| 72 | [Edit Distance](https://leetcode.com/problems/edit-distance/) | 🟡 Medium | ⭐ | [💡](HINTS.md#72) | [stub](practice/0072-edit-distance/) | [✅ Java · JS · Python](solved/0072-edit-distance/) |
| 312 | [Burst Balloons](https://leetcode.com/problems/burst-balloons/) | 🔴 Hard | ⭐ | [💡](HINTS.md#312) | [stub](practice/0312-burst-balloons/) |  |
| 10 | [Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) | 🔴 Hard | ⭐ | [💡](HINTS.md#10) | [stub](practice/0010-regular-expression-matching/) |  |
| 63 | [Unique Paths II](https://leetcode.com/problems/unique-paths-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#63) | [stub](practice/0063-unique-paths-ii/) |  |
| 64 | [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | 🟡 Medium | ➕ | [💡](HINTS.md#64) | [stub](practice/0064-minimum-path-sum/) |  |
| 120 | [Triangle](https://leetcode.com/problems/triangle/) | 🟡 Medium | 🎁 | [💡](HINTS.md#120) | [stub](practice/0120-triangle/) |  |
| 221 | [Maximal Square](https://leetcode.com/problems/maximal-square/) | 🟡 Medium | ➕ | [💡](HINTS.md#221) | [stub](practice/0221-maximal-square/) |  |
| 931 | [Minimum Falling Path Sum](https://leetcode.com/problems/minimum-falling-path-sum/) | 🟡 Medium | 🎁 | [💡](HINTS.md#931) | [stub](practice/0931-minimum-falling-path-sum/) |  |
| 474 | [Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/) | 🟡 Medium | 🎁 | [💡](HINTS.md#474) | [stub](practice/0474-ones-and-zeroes/) |  |
| 1035 | [Uncrossed Lines](https://leetcode.com/problems/uncrossed-lines/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1035) | [stub](practice/1035-uncrossed-lines/) |  |
| 516 | [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) | 🟡 Medium | ➕ | [💡](HINTS.md#516) | [stub](practice/0516-longest-palindromic-subsequence/) |  |
| 877 | [Stone Game](https://leetcode.com/problems/stone-game/) | 🟡 Medium | 🎁 | [💡](HINTS.md#877) | [stub](practice/0877-stone-game/) |  |
| 44 | [Wildcard Matching](https://leetcode.com/problems/wildcard-matching/) | 🔴 Hard | 🎁 | [💡](HINTS.md#44) | [stub](practice/0044-wildcard-matching/) |  |
| 123 | [Best Time to Buy and Sell Stock III](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) | 🔴 Hard | 🎁 | [💡](HINTS.md#123) | [stub](practice/0123-best-time-to-buy-and-sell-stock-iii/) |  |

**22 problems**: ⭐ NeetCode 150 (11) · ➕ core extra (4) · 🎁 bonus (7). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
