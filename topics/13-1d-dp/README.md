# 13 · 1-D Dynamic Programming

[Roadmap](../../README.md) · ← [Advanced Graphs](../12-advanced-graphs/README.md) · next → [2-D DP](../14-2d-dp/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Recursion → memo → table (House Robber)](https://kirothanh.github.io/dsa-practice/viz.html?id=dp-1d) · ▶ [Coin Change table](https://kirothanh.github.io/dsa-practice/viz.html?id=coin-change)

**Big idea:** DP is **recursion + remembering**. If a recursive solution solves the **same subproblem many times**, store each answer once:
top-down (**memoization**) or bottom-up (**tabulation**). Exponential becomes polynomial.

---

## 1. Why plain recursion explodes

Climbing Stairs: `ways(n) = ways(n-1) + ways(n-2)`.
```text
                    ways(5)
                 /           \
           ways(4)            ways(3)          ← ways(3) computed twice,
          /      \            /      \            ways(2) three times, …
     ways(3)   ways(2)    ways(2)  ways(1)        → O(2^n) calls
     /    \
 ways(2) ways(1)
```
There are only `n` *different* subproblems. Solve each once → O(n).
▶ [See the repeated (red) calls disappear with memoization](https://kirothanh.github.io/dsa-practice/viz.html?id=dp-1d)

## 2. Two ways to write the same DP

**Top-down (memoization):** keep the recursion, add a cache.
```java
Map<Integer, Integer> memo = new HashMap<>();
int rob(int[] a, int i) {
    if (i < 0) return 0;
    if (memo.containsKey(i)) return memo.get(i);
    int res = Math.max(rob(a, i - 1), rob(a, i - 2) + a[i]);
    memo.put(i, res);
    return res;
}
```
**Bottom-up (tabulation):** fill a table from the base cases upward; then usually shrink it to a few variables.
```java
int prev2 = 0, prev1 = 0;                 // dp[i-2], dp[i-1]
for (int x : a) {
    int cur = Math.max(prev1, prev2 + x); // skip house i, or rob it
    prev2 = prev1; prev1 = cur;
}
return prev1;
```
<details><summary>JavaScript / Python</summary>

```js
let prev2 = 0, prev1 = 0;
for (const x of nums) [prev2, prev1] = [prev1, Math.max(prev1, prev2 + x)];
return prev1;
```
```python
from functools import cache
@cache                                    # top-down in one line
def rob(i):
    return 0 if i < 0 else max(rob(i - 1), rob(i - 2) + nums[i])

prev2 = prev1 = 0                         # bottom-up
for x in nums:
    prev2, prev1 = prev1, max(prev1, prev2 + x)
```
</details>

| | Top-down (memo) | Bottom-up (table) |
|---|---|---|
| easier to derive | ✔ (write the recursion first) | |
| computes only needed states | ✔ | |
| no recursion depth limit | | ✔ |
| space optimisation (rolling variables) | | ✔ |

## 3. The 4-step recipe

1. **State**: what does `dp[i]` mean? *Say it in a sentence* ("`dp[i]` = max money robbing houses `0..i`").
2. **Recurrence**: how does `dp[i]` depend on smaller states? Think about the **last decision** (rob house i or not; the last coin; the last step size).
3. **Base cases**: the smallest states (`dp[0]`, empty prefix).
4. **Order & answer**: fill in an order where dependencies are ready; the answer is `dp[n-1]`, `dp[n]` or `max(dp)`.

## 4. The 1-D families

| Family | State | Recurrence | Problems |
|---|---|---|---|
| Fibonacci-like | `dp[i]` = ways/cost to reach `i` | `dp[i-1] (+/min) dp[i-2]` | Climbing Stairs, Min Cost Climbing, Decode Ways |
| Take / skip | best using items `0..i` | `max(dp[i-1], dp[i-2] + a[i])` | House Robber I/II, Delete and Earn |
| Unbounded knapsack | best for amount `a` | `min over coins c: dp[a-c] + 1` | Coin Change, Perfect Squares |
| 0/1 knapsack (subset sum) | reachable sums | `dp[s] |= dp[s-x]` (**iterate s downward**) | Partition Equal Subset Sum, Target Sum |
| Ending at i | best subarray/subsequence **ending at** `i` | look back at all `j < i` or at `i-1` | LIS, Max Product Subarray, Longest String Chain |
| String segmentation | can prefix `s[0..i)` be built | `dp[i] = any(dp[j] && s[j..i) in dict)` | Word Break |
| Palindromes | expand around centres | (not a table, but the same "reuse" idea) | Longest Palindromic Substring, Palindromic Substrings |

### Coin Change, filled by hand
```text
coins = [1, 3, 4], amount = 6         dp[a] = 1 + min(dp[a-1], dp[a-3], dp[a-4])

a:      0  1  2  3  4  5  6
dp[a]:  0  1  2  1  1  2  2      dp[6] = 1 + min(dp[5]=2, dp[3]=1, dp[2]=2) = 2  → 3 + 3
greedy would take 4 + 1 + 1 = 3 coins ✗
```
▶ [Fill the Coin Change table](https://kirothanh.github.io/dsa-practice/viz.html?id=coin-change)

### Why 0/1 knapsack loops backwards
```text
dp over sums, item x = 3, forward loop:  dp[3] |= dp[0] → true, then dp[6] |= dp[3] → uses 3 TWICE ✗
backward loop (s from target down to x): dp[6] reads dp[3] BEFORE it was updated for this item ✓
```

### LIS in O(n log n)
`tails[k]` = smallest possible tail of an increasing subsequence of length `k+1`. For each `x`, binary-search the first tail ≥ `x` and replace it (or append).
The length of `tails` is the answer (the array itself isn't the subsequence).

## 5. How to recognize DP
* "**Number of ways**", "**minimum/maximum** cost/length/profit", "is it **possible**".
* Choices at each step whose effects **only depend on a small state** (index, remaining amount).
* A brute-force recursion that you can draw with **repeated nodes**.
* Greedy feels right but a counterexample exists (Coin Change).

## 6. Pitfalls
* Wrong base case (e.g. `dp[0] = 1` "one way to make 0" vs `0`).
* Using `Integer.MAX_VALUE` as ∞ then adding 1 → overflow. Use `amount + 1` as ∞ for Coin Change.
* Python recursion depth: `@cache` on n = 10⁴ needs `sys.setrecursionlimit` or switch to bottom-up.
* Counting **combinations vs permutations**: Coin Change II loops coins outside (combinations); Combination Sum IV loops amounts outside (ordered sequences).

## 7. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| dp array with ∞ | `int[] dp = new int[n + 1]; Arrays.fill(dp, INF);` | `new Array(n + 1).fill(Infinity)` | `[float('inf')] * (n + 1)` |
| boolean table | `boolean[] dp = new boolean[n + 1];` | `new Array(n + 1).fill(false)` | `[False] * (n + 1)` |
| memo | `Map<Integer,Integer>` or `int[] memo` + `Arrays.fill(memo, -1)` | `new Map()` / array | `@functools.cache` |
| modulo answers | `(a + b) % 1_000_000_007` (use `long`) | `% 1_000_000_007` (beware > 2⁵³: use `BigInt` for products) | `% (10**9 + 7)` |
| lower bound for LIS | write binary search | write binary search | `bisect_left(tails, x)` |

## 8. Study order
Fibonacci → **Climbing Stairs** → Min Cost Climbing Stairs → **House Robber** → House Robber II → Delete and Earn → **Coin Change** → Perfect Squares →
Decode Ways → Word Break → Maximum Product Subarray → LIS → Partition Equal Subset Sum → Longest Palindromic Substring → Palindromic Substrings.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 70 | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | 🟢 Easy | ⭐ | [💡](HINTS.md#70) | [stub](practice/0070-climbing-stairs/) | [✅ Java · JS · Python](solved/0070-climbing-stairs/) |
| 746 | [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | 🟢 Easy | ⭐ | [💡](HINTS.md#746) | [stub](practice/0746-min-cost-climbing-stairs/) |  |
| 198 | [House Robber](https://leetcode.com/problems/house-robber/) | 🟡 Medium | ⭐ | [💡](HINTS.md#198) | [stub](practice/0198-house-robber/) | [✅ Java · JS · Python](solved/0198-house-robber/) |
| 213 | [House Robber II](https://leetcode.com/problems/house-robber-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#213) | [stub](practice/0213-house-robber-ii/) |  |
| 5 | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | 🟡 Medium | ⭐ | [💡](HINTS.md#5) | [stub](practice/0005-longest-palindromic-substring/) |  |
| 647 | [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) | 🟡 Medium | ⭐ | [💡](HINTS.md#647) | [stub](practice/0647-palindromic-substrings/) |  |
| 91 | [Decode Ways](https://leetcode.com/problems/decode-ways/) | 🟡 Medium | ⭐ | [💡](HINTS.md#91) | [stub](practice/0091-decode-ways/) |  |
| 322 | [Coin Change](https://leetcode.com/problems/coin-change/) | 🟡 Medium | ⭐ | [💡](HINTS.md#322) | [stub](practice/0322-coin-change/) | [✅ Java · JS · Python](solved/0322-coin-change/) |
| 152 | [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | 🟡 Medium | ⭐ | [💡](HINTS.md#152) | [stub](practice/0152-maximum-product-subarray/) |  |
| 139 | [Word Break](https://leetcode.com/problems/word-break/) | 🟡 Medium | ⭐ | [💡](HINTS.md#139) | [stub](practice/0139-word-break/) |  |
| 300 | [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | 🟡 Medium | ⭐ | [💡](HINTS.md#300) | [stub](practice/0300-longest-increasing-subsequence/) |  |
| 416 | [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | 🟡 Medium | ⭐ | [💡](HINTS.md#416) | [stub](practice/0416-partition-equal-subset-sum/) |  |
| 509 | [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) | 🟢 Easy | ➕ | [💡](HINTS.md#509) | [stub](practice/0509-fibonacci-number/) |  |
| 1137 | [N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) | 🟢 Easy | 🎁 | [💡](HINTS.md#1137) | [stub](practice/1137-n-th-tribonacci-number/) |  |
| 279 | [Perfect Squares](https://leetcode.com/problems/perfect-squares/) | 🟡 Medium | ➕ | [💡](HINTS.md#279) | [stub](practice/0279-perfect-squares/) |  |
| 377 | [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | 🟡 Medium | 🎁 | [💡](HINTS.md#377) | [stub](practice/0377-combination-sum-iv/) |  |
| 740 | [Delete and Earn](https://leetcode.com/problems/delete-and-earn/) | 🟡 Medium | ➕ | [💡](HINTS.md#740) | [stub](practice/0740-delete-and-earn/) |  |
| 983 | [Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/) | 🟡 Medium | 🎁 | [💡](HINTS.md#983) | [stub](practice/0983-minimum-cost-for-tickets/) |  |
| 1048 | [Longest String Chain](https://leetcode.com/problems/longest-string-chain/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1048) | [stub](practice/1048-longest-string-chain/) |  |
| 673 | [Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) | 🟡 Medium | 🎁 | [💡](HINTS.md#673) | [stub](practice/0673-number-of-longest-increasing-subsequence/) |  |
| 264 | [Ugly Number II](https://leetcode.com/problems/ugly-number-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#264) | [stub](practice/0264-ugly-number-ii/) |  |
| 32 | [Longest Valid Parentheses](https://leetcode.com/problems/longest-valid-parentheses/) | 🔴 Hard | 🎁 | [💡](HINTS.md#32) | [stub](practice/0032-longest-valid-parentheses/) |  |

**22 problems**: ⭐ NeetCode 150 (12) · ➕ core extra (3) · 🎁 bonus (7). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
