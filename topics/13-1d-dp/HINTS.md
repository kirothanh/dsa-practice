# Hints: 1-D Dynamic Programming

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="70"></a>
### 70. Climbing Stairs  🟢 ⭐

[LeetCode](https://leetcode.com/problems/climbing-stairs/) · [reference solution](solved/0070-climbing-stairs/)

<details><summary>1 · Pattern</summary>

dp[i] = dp[i-1] + dp[i-2] (Fibonacci).

</details>

<details><summary>2 · Key idea</summary>

The last move into step i is either a 1-step from i-1 or a 2-step from i-2.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
a=1,b=1; repeat n-1: a,b = b, a+b; return b
```

</details>

<a id="746"></a>
### 746. Min Cost Climbing Stairs  🟢 ⭐

[LeetCode](https://leetcode.com/problems/min-cost-climbing-stairs/)

<details><summary>1 · Pattern</summary>

dp[i] = cost to reach step i.

</details>

<details><summary>2 · Key idea</summary>

dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2]); the top is index n.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=dp[1]=0; for i=2..n: dp[i]=min(dp[i-1]+c[i-1], dp[i-2]+c[i-2]); return dp[n]
```

</details>

<a id="198"></a>
### 198. House Robber  🟡 ⭐

[LeetCode](https://leetcode.com/problems/house-robber/) · [reference solution](solved/0198-house-robber/)

<details><summary>1 · Pattern</summary>

dp[i] = best loot using houses 0..i.

</details>

<details><summary>2 · Key idea</summary>

Either skip house i (dp[i-1]) or rob it (dp[i-2] + nums[i]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
prev2=0, prev1=0; for x: cur=max(prev1, prev2+x); prev2=prev1; prev1=cur; return prev1
```

</details>

<a id="213"></a>
### 213. House Robber II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/house-robber-ii/)

<details><summary>1 · Pattern</summary>

Circle: run House Robber twice.

</details>

<details><summary>2 · Key idea</summary>

You can't take both the first and the last house: solve on [0..n-2] and [1..n-1].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if n==1 return a[0]; return max(rob(a[0..n-2]), rob(a[1..n-1]))
```

</details>

<a id="5"></a>
### 5. Longest Palindromic Substring  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)

<details><summary>1 · Pattern</summary>

Expand around each center (2n-1 centers).

</details>

<details><summary>2 · Key idea</summary>

A palindrome mirrors around its center; expand while both ends match. Check odd and even centers.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: for (l,r) in [(i,i),(i,i+1)]: while l>=0 and r<n and s[l]==s[r]: l--, r++; update best with s[l+1..r-1]
```

</details>

<a id="647"></a>
### 647. Palindromic Substrings  🟡 ⭐

[LeetCode](https://leetcode.com/problems/palindromic-substrings/)

<details><summary>1 · Pattern</summary>

Expand around centers and count.

</details>

<details><summary>2 · Key idea</summary>

Every successful expansion step is one more palindrome.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for each center: while match: count++; expand
```

</details>

<a id="91"></a>
### 91. Decode Ways  🟡 ⭐

[LeetCode](https://leetcode.com/problems/decode-ways/)

<details><summary>1 · Pattern</summary>

dp[i] = ways to decode the first i characters.

</details>

<details><summary>2 · Key idea</summary>

Take one digit if it's not '0'; take two digits if they form 10..26.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=1; for i=1..n: if s[i-1]!='0' dp[i]+=dp[i-1]; if 10<=int(s[i-2..i-1])<=26 dp[i]+=dp[i-2]
```

</details>

<a id="322"></a>
### 322. Coin Change  🟡 ⭐

[LeetCode](https://leetcode.com/problems/coin-change/) · [reference solution](solved/0322-coin-change/)

<details><summary>1 · Pattern</summary>

Unbounded knapsack: dp[a] = min coins for amount a.

</details>

<details><summary>2 · Key idea</summary>

dp[a] = 1 + min(dp[a - c]) over coins c <= a. Greedy fails (e.g. coins 1,3,4 for 6).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp=[0]+[inf]*amount; for a=1..amount: for c: if c<=a: dp[a]=min(dp[a], dp[a-c]+1); return dp[amount] or -1
```

</details>

<a id="152"></a>
### 152. Maximum Product Subarray  🟡 ⭐

[LeetCode](https://leetcode.com/problems/maximum-product-subarray/)

<details><summary>1 · Pattern</summary>

Track both the max AND min product ending here.

</details>

<details><summary>2 · Key idea</summary>

A negative number swaps max and min: the most negative can become the most positive.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for x: cands=(x, x*mx, x*mn); mx=max(cands); mn=min(cands); best=max(best,mx)
```

</details>

<a id="139"></a>
### 139. Word Break  🟡 ⭐

[LeetCode](https://leetcode.com/problems/word-break/)

<details><summary>1 · Pattern</summary>

dp[i] = can s[0..i) be segmented.

</details>

<details><summary>2 · Key idea</summary>

dp[i] is true if some word w ends at i and dp[i - len(w)] is true.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=true; for i=1..n: for w in dict: if i>=len(w) and dp[i-len(w)] and s[i-len(w):i]==w: dp[i]=true
```

</details>

<a id="300"></a>
### 300. Longest Increasing Subsequence  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-increasing-subsequence/)

<details><summary>1 · Pattern</summary>

O(n^2) dp, or patience sorting with binary search for O(n log n).

</details>

<details><summary>2 · Key idea</summary>

dp[i] = 1 + max(dp[j]) for j<i with a[j]<a[i]. Faster: tails[k] = smallest tail of an increasing subsequence of length k+1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
tails=[]; for x: i=lowerBound(tails,x); if i==len tails.add(x) else tails[i]=x; return len(tails)
```

</details>

<a id="416"></a>
### 416. Partition Equal Subset Sum  🟡 ⭐

[LeetCode](https://leetcode.com/problems/partition-equal-subset-sum/)

<details><summary>1 · Pattern</summary>

0/1 knapsack: can a subset sum to total/2?

</details>

<details><summary>2 · Key idea</summary>

dp[s] = reachable; iterate sums BACKWARDS so each number is used at most once.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if total odd false; dp[0]=true; for x: for s=target..x: dp[s] |= dp[s-x]; return dp[target]
```

</details>

<a id="509"></a>
### 509. Fibonacci Number  🟢 ➕

[LeetCode](https://leetcode.com/problems/fibonacci-number/)

<details><summary>1 · Pattern</summary>

The hello-world of DP.

</details>

<details><summary>2 · Key idea</summary>

Write the naive recursion, add a memo, then convert to two variables.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
a=0,b=1; repeat n: a,b=b,a+b; return a
```

</details>

<a id="1137"></a>
### 1137. N-th Tribonacci Number  🟢 🎁

[LeetCode](https://leetcode.com/problems/n-th-tribonacci-number/)

<details><summary>1 · Pattern</summary>

Three rolling variables.

</details>

<details><summary>2 · Key idea</summary>

T(n) = T(n-1) + T(n-2) + T(n-3).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
a,b,c=0,1,1; repeat n-2: a,b,c=b,c,a+b+c
```

</details>

<a id="279"></a>
### 279. Perfect Squares  🟡 ➕

[LeetCode](https://leetcode.com/problems/perfect-squares/)

<details><summary>1 · Pattern</summary>

Same as Coin Change where coins are 1, 4, 9, 16, ...

</details>

<details><summary>2 · Key idea</summary>

dp[n] = 1 + min(dp[n - k*k]).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=0; for i: for k with k*k<=i: dp[i]=min(dp[i], dp[i-k*k]+1)
```

</details>

<a id="377"></a>
### 377. Combination Sum IV  🟡 🎁

[LeetCode](https://leetcode.com/problems/combination-sum-iv/)

<details><summary>1 · Pattern</summary>

Counting ordered sequences: loop the target outside, numbers inside.

</details>

<details><summary>2 · Key idea</summary>

dp[t] = sum of dp[t - x]. (Coin Change II has the loops swapped because order doesn't matter there.)

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=1; for t=1..T: for x: if x<=t dp[t]+=dp[t-x]
```

</details>

<a id="740"></a>
### 740. Delete and Earn  🟡 ➕

[LeetCode](https://leetcode.com/problems/delete-and-earn/)

<details><summary>1 · Pattern</summary>

Reduce to House Robber on values.

</details>

<details><summary>2 · Key idea</summary>

points[v] = v * count(v). Taking v forbids v-1 and v+1, exactly adjacent houses.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
build points[0..max]; run House Robber on points
```

</details>

<a id="983"></a>
### 983. Minimum Cost For Tickets  🟡 🎁

[LeetCode](https://leetcode.com/problems/minimum-cost-for-tickets/)

<details><summary>1 · Pattern</summary>

dp over days 1..365.

</details>

<details><summary>2 · Key idea</summary>

On a travel day choose a 1, 7 or 30-day pass that ends today; on other days dp[d]=dp[d-1].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[d] = travel ? min(dp[d-1]+c1, dp[max(0,d-7)]+c7, dp[max(0,d-30)]+c30) : dp[d-1]
```

</details>

<a id="1048"></a>
### 1048. Longest String Chain  🟡 🎁

[LeetCode](https://leetcode.com/problems/longest-string-chain/)

<details><summary>1 · Pattern</summary>

Sort by length + map word -> best chain ending at it.

</details>

<details><summary>2 · Key idea</summary>

For each word try deleting each character to find its predecessor.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by len; for w: dp[w]=1+max(dp.get(w without i) for i); best=max
```

</details>

<a id="673"></a>
### 673. Number of Longest Increasing Subsequence  🟡 🎁

[LeetCode](https://leetcode.com/problems/number-of-longest-increasing-subsequence/)

<details><summary>1 · Pattern</summary>

LIS dp with a parallel count array.

</details>

<details><summary>2 · Key idea</summary>

When you find a longer length reset count; when equal add counts.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: for j<i with a[j]<a[i]: if len[j]+1>len[i]: len[i]=len[j]+1; cnt[i]=cnt[j] elif equal: cnt[i]+=cnt[j]
```

</details>

<a id="264"></a>
### 264. Ugly Number II  🟡 🎁

[LeetCode](https://leetcode.com/problems/ugly-number-ii/)

<details><summary>1 · Pattern</summary>

Three pointers into the dp array (for x2, x3, x5).

</details>

<details><summary>2 · Key idea</summary>

The next ugly number is the min of dp[i2]*2, dp[i3]*3, dp[i5]*5; advance every pointer that produced it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dp[0]=1; for k: nxt=min(...); dp[k]=nxt; if nxt==dp[i2]*2 i2++ (same for 3, 5)
```

</details>

<a id="32"></a>
### 32. Longest Valid Parentheses  🔴 🎁

[LeetCode](https://leetcode.com/problems/longest-valid-parentheses/)

<details><summary>1 · Pattern</summary>

dp[i] = length of the longest valid substring ending at i (or a stack of indices).

</details>

<details><summary>2 · Key idea</summary>

Stack version: keep the index of the last unmatched ')' at the bottom as a base.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
st=[-1]; for i: if '(' push i else pop; if empty push i else best=max(best, i-st.top)
```

</details>
