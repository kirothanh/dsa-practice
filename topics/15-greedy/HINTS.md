# Hints: Greedy

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="53"></a>
### 53. Maximum Subarray  🟡 ⭐

[LeetCode](https://leetcode.com/problems/maximum-subarray/) · [reference solution](solved/0053-maximum-subarray/)

<details><summary>1 · Pattern</summary>

Kadane: drop a negative running prefix.

</details>

<details><summary>2 · Key idea</summary>

If the running sum becomes negative it can only hurt whatever comes next, so restart.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cur=0; best=-inf; for x: cur=max(x, cur+x); best=max(best,cur)
```

</details>

<a id="55"></a>
### 55. Jump Game  🟡 ⭐

[LeetCode](https://leetcode.com/problems/jump-game/) · [reference solution](solved/0055-jump-game/)

<details><summary>1 · Pattern</summary>

Track the farthest reachable index.

</details>

<details><summary>2 · Key idea</summary>

If you ever stand at an index beyond the farthest reach, you are stuck.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
far=0; for i: if i>far return false; far=max(far, i+a[i]); return true
```

</details>

<a id="45"></a>
### 45. Jump Game II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/jump-game-ii/)

<details><summary>1 · Pattern</summary>

Implicit BFS by levels over index ranges.

</details>

<details><summary>2 · Key idea</summary>

All indices reachable with j jumps form a window [l, r]; the next window ends at the farthest reach from it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
jumps=0; end=0; far=0; for i in 0..n-2: far=max(far,i+a[i]); if i==end: jumps++; end=far
```

</details>

<a id="134"></a>
### 134. Gas Station  🟡 ⭐

[LeetCode](https://leetcode.com/problems/gas-station/)

<details><summary>1 · Pattern</summary>

If total gas < total cost: impossible. Otherwise restart after every failure.

</details>

<details><summary>2 · Key idea</summary>

If you fail between start and i, no station in that range can be the start either.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if sum(gas)<sum(cost) -1; tank=0; start=0; for i: tank+=gas[i]-cost[i]; if tank<0: start=i+1; tank=0; return start
```

</details>

<a id="846"></a>
### 846. Hand of Straights  🟡 ⭐

[LeetCode](https://leetcode.com/problems/hand-of-straights/)

<details><summary>1 · Pattern</summary>

Always start a group at the smallest remaining card.

</details>

<details><summary>2 · Key idea</summary>

The smallest card can't be in the middle of any group, so it must start one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
count map; for x in sorted keys: while cnt[x]>0: for k in 0..size-1: if cnt[x+k]==0 false; cnt[x+k]--
```

</details>

<a id="1899"></a>
### 1899. Merge Triplets to Form Target Triplet  🟡 ⭐

[LeetCode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/)

<details><summary>1 · Pattern</summary>

Ignore any triplet that exceeds the target in some position.

</details>

<details><summary>2 · Key idea</summary>

From the remaining ones, check that each coordinate of the target is matched by someone.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
good=set(); for t: if all t[i]<=T[i]: for i: if t[i]==T[i] good.add(i); return len(good)==3
```

</details>

<a id="763"></a>
### 763. Partition Labels  🟡 ⭐

[LeetCode](https://leetcode.com/problems/partition-labels/)

<details><summary>1 · Pattern</summary>

Last occurrence of each char + extend the current part's end.

</details>

<details><summary>2 · Key idea</summary>

A part must extend at least to the last occurrence of every char inside it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
last[c]; start=end=0; for i: end=max(end,last[s[i]]); if i==end: res.add(end-start+1); start=i+1
```

</details>

<a id="678"></a>
### 678. Valid Parenthesis String  🟡 ⭐

[LeetCode](https://leetcode.com/problems/valid-parenthesis-string/)

<details><summary>1 · Pattern</summary>

Track a RANGE of possible open counts [lo, hi].

</details>

<details><summary>2 · Key idea</summary>

'(' -> both +1; ')' -> both -1; '*' -> lo-1, hi+1. If hi<0 fail; clamp lo at 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for c: update lo,hi; if hi<0 return false; lo=max(lo,0); return lo==0
```

</details>

<a id="860"></a>
### 860. Lemonade Change  🟢 ➕

[LeetCode](https://leetcode.com/problems/lemonade-change/)

<details><summary>1 · Pattern</summary>

Count 5s and 10s; give change with a 10 first when possible.

</details>

<details><summary>2 · Key idea</summary>

$5 bills are more flexible, so save them.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for b: if 5 five++; if 10: five--, ten++; if 20: if ten: ten--, five-- else five-=3; if five<0 false
```

</details>

<a id="455"></a>
### 455. Assign Cookies  🟢 ➕

[LeetCode](https://leetcode.com/problems/assign-cookies/)

<details><summary>1 · Pattern</summary>

Sort both, two pointers.

</details>

<details><summary>2 · Key idea</summary>

Give each child the smallest cookie that satisfies them.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort g,s; i=j=0; while i<len(g) and j<len(s): if s[j]>=g[i] i++; j++; return i
```

</details>

<a id="122"></a>
### 122. Best Time to Buy and Sell Stock II  🟡 ➕

[LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)

<details><summary>1 · Pattern</summary>

Collect every upward step.

</details>

<details><summary>2 · Key idea</summary>

Any profitable multi-day trade equals the sum of its daily increases.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if p[i]>p[i-1]: profit+=p[i]-p[i-1]
```

</details>

<a id="918"></a>
### 918. Maximum Sum Circular Subarray  🟡 🎁

[LeetCode](https://leetcode.com/problems/maximum-sum-circular-subarray/)

<details><summary>1 · Pattern</summary>

Answer = max(normal Kadane, total - min subarray).

</details>

<details><summary>2 · Key idea</summary>

A wrapping subarray is the total minus a middle subarray, so minimise that middle. Careful when all numbers are negative.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
maxK, minK via Kadane; return maxK<0 ? maxK : max(maxK, total-minK)
```

</details>

<a id="978"></a>
### 978. Longest Turbulent Subarray  🟡 🎁

[LeetCode](https://leetcode.com/problems/longest-turbulent-subarray/)

<details><summary>1 · Pattern</summary>

Sliding window / Kadane-like on comparison signs.

</details>

<details><summary>2 · Key idea</summary>

Extend while the sign of consecutive differences alternates; restart otherwise.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: cmp=sign(a[i]-a[i-1]); if cmp==0 l=i elif i>=2 and cmp==sign(a[i-1]-a[i-2]) l=i-1; best=max(best,i-l+1)
```

</details>

<a id="376"></a>
### 376. Wiggle Subsequence  🟡 🎁

[LeetCode](https://leetcode.com/problems/wiggle-subsequence/)

<details><summary>1 · Pattern</summary>

Count direction changes (up/down lengths).

</details>

<details><summary>2 · Key idea</summary>

up = down + 1 on a rise, down = up + 1 on a fall.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
up=down=1; for i: if a[i]>a[i-1] up=down+1 elif a[i]<a[i-1] down=up+1; return max(up,down)
```

</details>

<a id="649"></a>
### 649. Dota2 Senate  🟡 🎁

[LeetCode](https://leetcode.com/problems/dota2-senate/)

<details><summary>1 · Pattern</summary>

Two queues of indices; the earlier senator bans the other.

</details>

<details><summary>2 · Key idea</summary>

The winner goes back in line with index + n.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while both: r=R.pop; d=D.pop; if r<d R.push(r+n) else D.push(d+n)
```

</details>

<a id="2405"></a>
### 2405. Optimal Partition of String  🟡 ➕

[LeetCode](https://leetcode.com/problems/optimal-partition-of-string/)

<details><summary>1 · Pattern</summary>

Cut as late as possible.

</details>

<details><summary>2 · Key idea</summary>

Start a new part only when the current char already appears in the current part.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
seen={}; parts=1; for c: if c in seen: parts++; seen.clear(); seen.add(c)
```

</details>

<a id="135"></a>
### 135. Candy  🔴 🎁

[LeetCode](https://leetcode.com/problems/candy/)

<details><summary>1 · Pattern</summary>

Two passes: left-to-right then right-to-left.

</details>

<details><summary>2 · Key idea</summary>

Pass 1 satisfies left neighbours, pass 2 satisfies right neighbours while keeping pass 1's result with max.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
c=[1]*n; for i>0: if r[i]>r[i-1] c[i]=c[i-1]+1; for i<n-1 reversed: if r[i]>r[i+1] c[i]=max(c[i],c[i+1]+1)
```

</details>
