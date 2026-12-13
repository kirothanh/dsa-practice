# Hints: 2-D Dynamic Programming

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="62"></a>
### 62. Unique Paths  🟡 ⭐

[LeetCode](https://leetcode.com/problems/unique-paths/) · [reference solution](solved/0062-unique-paths/)

<details><summary>1 · Pattern</summary>

Grid DP: dp[r][c] = dp[r-1][c] + dp[r][c-1].

</details>

<details><summary>2 · Key idea</summary>

You can only arrive from above or from the left. First row and column are all 1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
row=[1]*n; repeat m-1: for c=1..n-1: row[c]+=row[c-1]; return row[n-1]
```

</details>

<a id="1143"></a>
### 1143. Longest Common Subsequence  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-common-subsequence/) · [reference solution](solved/1143-longest-common-subsequence/)

<details><summary>1 · Pattern</summary>

dp[i][j] = LCS of a[0..i) and b[0..j).

</details>

<details><summary>2 · Key idea</summary>

If the last characters match: 1 + dp[i-1][j-1]; otherwise max(dp[i-1][j], dp[i][j-1]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: for j: dp[i][j] = a[i-1]==b[j-1] ? dp[i-1][j-1]+1 : max(dp[i-1][j], dp[i][j-1])
```

</details>

<a id="309"></a>
### 309. Best Time to Buy and Sell Stock with Cooldown  🟡 ⭐

[LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)

<details><summary>1 · Pattern</summary>

State machine DP: hold, sold, rest.

</details>

<details><summary>2 · Key idea</summary>

hold = max(hold, rest - p); sold = hold + p; rest = max(rest, prevSold).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
hold=-inf, sold=0, rest=0; for p: prevSold=sold; sold=hold+p; hold=max(hold, rest-p); rest=max(rest, prevSold); return max(sold,rest)
```

</details>

<a id="518"></a>
### 518. Coin Change II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/coin-change-ii/)

<details><summary>1 · Pattern</summary>

Count combinations: coins in the OUTER loop.

</details>

<details><summary>2 · Key idea</summary>

Processing one coin at a time means each combination is counted in a single order.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=1; for c: for a=c..amount: dp[a]+=dp[a-c]
```

</details>

<a id="494"></a>
### 494. Target Sum  🟡 ⭐

[LeetCode](https://leetcode.com/problems/target-sum/)

<details><summary>1 · Pattern</summary>

Memo on (index, current sum), or reduce to subset-sum counting.

</details>

<details><summary>2 · Key idea</summary>

P - N = target and P + N = total, so count subsets with sum (total+target)/2.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if (total+target) odd or |target|>total: 0; dp[0]=1; for x: for s=goal..x: dp[s]+=dp[s-x]
```

</details>

<a id="97"></a>
### 97. Interleaving String  🟡 ⭐

[LeetCode](https://leetcode.com/problems/interleaving-string/)

<details><summary>1 · Pattern</summary>

dp[i][j] = can s3[0..i+j) be formed from s1[0..i) and s2[0..j).

</details>

<details><summary>2 · Key idea</summary>

The last character of s3 comes from s1 or from s2.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0][0]=true; dp[i][j] = (dp[i-1][j] and s1[i-1]==s3[i+j-1]) or (dp[i][j-1] and s2[j-1]==s3[i+j-1])
```

</details>

<a id="329"></a>
### 329. Longest Increasing Path in a Matrix  🔴 ⭐

[LeetCode](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/)

<details><summary>1 · Pattern</summary>

DFS + memo on cells.

</details>

<details><summary>2 · Key idea</summary>

Strictly increasing paths can't cycle, so memoised DFS is a DP on a DAG.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(r,c): if memo return; best=1; for nb with bigger value: best=max(best,1+dfs(nb)); memo=best
```

</details>

<a id="115"></a>
### 115. Distinct Subsequences  🔴 ⭐

[LeetCode](https://leetcode.com/problems/distinct-subsequences/)

<details><summary>1 · Pattern</summary>

dp[i][j] = ways to form t[0..j) from s[0..i).

</details>

<details><summary>2 · Key idea</summary>

If s[i-1]==t[j-1] you may use it or skip it; otherwise you must skip it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[i][0]=1; dp[i][j] = dp[i-1][j] + (s[i-1]==t[j-1] ? dp[i-1][j-1] : 0)
```

</details>

<a id="72"></a>
### 72. Edit Distance  🟡 ⭐

[LeetCode](https://leetcode.com/problems/edit-distance/) · [reference solution](solved/0072-edit-distance/)

<details><summary>1 · Pattern</summary>

dp[i][j] = min ops to turn a[0..i) into b[0..j).

</details>

<details><summary>2 · Key idea</summary>

Match: dp[i-1][j-1]. Else 1 + min(insert dp[i][j-1], delete dp[i-1][j], replace dp[i-1][j-1]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[i][0]=i; dp[0][j]=j; fill row by row
```

</details>

<a id="312"></a>
### 312. Burst Balloons  🔴 ⭐

[LeetCode](https://leetcode.com/problems/burst-balloons/)

<details><summary>1 · Pattern</summary>

Interval DP: choose the LAST balloon to burst in (l, r).

</details>

<details><summary>2 · Key idea</summary>

If k is the last in the open interval (l,r), its neighbours at that time are l and r.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pad with 1s; for len: for l: r=l+len; dp[l][r]=max over k in (l,r): dp[l][k]+a[l]*a[k]*a[r]+dp[k][r]
```

</details>

<a id="10"></a>
### 10. Regular Expression Matching  🔴 ⭐

[LeetCode](https://leetcode.com/problems/regular-expression-matching/)

<details><summary>1 · Pattern</summary>

dp[i][j] = does s[i:] match p[j:] (memo recursion).

</details>

<details><summary>2 · Key idea</summary>

A 'x*' either matches zero chars (skip 2 in p) or one char (advance s, keep p) if the first char matches.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
first = i<n and p[j] in (s[i],'.'); if j+1<m and p[j+1]=='*': return dp(i,j+2) or (first and dp(i+1,j)); return first and dp(i+1,j+1)
```

</details>

<a id="63"></a>
### 63. Unique Paths II  🟡 ➕

[LeetCode](https://leetcode.com/problems/unique-paths-ii/)

<details><summary>1 · Pattern</summary>

Unique Paths with obstacles = 0 ways.

</details>

<details><summary>2 · Key idea</summary>

Same recurrence; any obstacle cell resets to 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=1 if free; for r: for c: if obstacle dp[c]=0 elif c>0 dp[c]+=dp[c-1]
```

</details>

<a id="64"></a>
### 64. Minimum Path Sum  🟡 ➕

[LeetCode](https://leetcode.com/problems/minimum-path-sum/)

<details><summary>1 · Pattern</summary>

Grid DP with min instead of sum.

</details>

<details><summary>2 · Key idea</summary>

dp[r][c] = grid[r][c] + min(top, left).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
fill first row/col with prefix sums; dp[r][c]=g[r][c]+min(dp[r-1][c], dp[r][c-1])
```

</details>

<a id="120"></a>
### 120. Triangle  🟡 🎁

[LeetCode](https://leetcode.com/problems/triangle/)

<details><summary>1 · Pattern</summary>

Bottom-up from the last row.

</details>

<details><summary>2 · Key idea</summary>

dp[c] = tri[r][c] + min(dp[c], dp[c+1]) moving upward; the answer ends at dp[0].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp=copy(last row); for r=n-2..0: for c=0..r: dp[c]=tri[r][c]+min(dp[c],dp[c+1])
```

</details>

<a id="221"></a>
### 221. Maximal Square  🟡 ➕

[LeetCode](https://leetcode.com/problems/maximal-square/)

<details><summary>1 · Pattern</summary>

dp[r][c] = side of the largest square with bottom-right corner here.

</details>

<details><summary>2 · Key idea</summary>

It's 1 + min(top, left, top-left) if the cell is '1'.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[r][c] = m[r][c]=='1' ? 1+min(dp[r-1][c],dp[r][c-1],dp[r-1][c-1]) : 0; answer side^2
```

</details>

<a id="931"></a>
### 931. Minimum Falling Path Sum  🟡 🎁

[LeetCode](https://leetcode.com/problems/minimum-falling-path-sum/)

<details><summary>1 · Pattern</summary>

Row-by-row DP from the three cells above.

</details>

<details><summary>2 · Key idea</summary>

dp[r][c] = a[r][c] + min(dp[r-1][c-1], dp[r-1][c], dp[r-1][c+1]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
rolling row; handle the edges; answer min(last row)
```

</details>

<a id="474"></a>
### 474. Ones and Zeroes  🟡 🎁

[LeetCode](https://leetcode.com/problems/ones-and-zeroes/)

<details><summary>1 · Pattern</summary>

0/1 knapsack with two capacities (zeros, ones).

</details>

<details><summary>2 · Key idea</summary>

Iterate both capacities backwards for each string.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for s: (z,o)=counts; for i=m..z: for j=n..o: dp[i][j]=max(dp[i][j], dp[i-z][j-o]+1)
```

</details>

<a id="1035"></a>
### 1035. Uncrossed Lines  🟡 🎁

[LeetCode](https://leetcode.com/problems/uncrossed-lines/)

<details><summary>1 · Pattern</summary>

It's LCS in disguise.

</details>

<details><summary>2 · Key idea</summary>

Non-crossing equal-value lines = a common subsequence.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
same table as LCS
```

</details>

<a id="516"></a>
### 516. Longest Palindromic Subsequence  🟡 ➕

[LeetCode](https://leetcode.com/problems/longest-palindromic-subsequence/)

<details><summary>1 · Pattern</summary>

Interval DP on s[i..j] (or LCS of s and reverse(s)).

</details>

<details><summary>2 · Key idea</summary>

If s[i]==s[j]: 2 + dp[i+1][j-1]; else max(dp[i+1][j], dp[i][j-1]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i=n-1..0: dp[i][i]=1; for j=i+1..n-1: apply the rule
```

</details>

<a id="877"></a>
### 877. Stone Game  🟡 🎁

[LeetCode](https://leetcode.com/problems/stone-game/)

<details><summary>1 · Pattern</summary>

Interval DP on score difference (the first player always wins, but practise the DP).

</details>

<details><summary>2 · Key idea</summary>

dp[i][j] = best (my score - opponent score) on piles i..j.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[i][j] = max(p[i]-dp[i+1][j], p[j]-dp[i][j-1]); return dp[0][n-1] > 0
```

</details>

<a id="44"></a>
### 44. Wildcard Matching  🔴 🎁

[LeetCode](https://leetcode.com/problems/wildcard-matching/)

<details><summary>1 · Pattern</summary>

dp[i][j] = s[0..i) matches p[0..j).

</details>

<details><summary>2 · Key idea</summary>

'*' matches empty (dp[i][j-1]) or one more char (dp[i-1][j]); '?' or equal char uses dp[i-1][j-1].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0][0]=true; dp[0][j]=dp[0][j-1] if p[j-1]=='*'; fill
```

</details>

<a id="123"></a>
### 123. Best Time to Buy and Sell Stock III  🔴 🎁

[LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/)

<details><summary>1 · Pattern</summary>

State machine with 4 states: buy1, sell1, buy2, sell2.

</details>

<details><summary>2 · Key idea</summary>

Each state is the best balance after that action so far.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
b1=max(b1,-p); s1=max(s1,b1+p); b2=max(b2,s1-p); s2=max(s2,b2+p); return s2
```

</details>
