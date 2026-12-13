# Hints: Sliding Window

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="121"></a>
### 121. Best Time to Buy and Sell Stock  🟢 ⭐

[LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

<details><summary>1 · Pattern</summary>

Track the minimum so far (a window whose left edge is the cheapest day).

</details>

<details><summary>2 · Key idea</summary>

For each day, the best sale today is price - min price before today.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=inf; for p: lo=min(lo,p); best=max(best,p-lo)
```

</details>

<a id="3"></a>
### 3. Longest Substring Without Repeating Characters  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [reference solution](solved/0003-longest-substring-without-repeating-characters/)

<details><summary>1 · Pattern</summary>

Variable-size window + set/map of characters in the window.

</details>

<details><summary>2 · Key idea</summary>

Extend r; while s[r] is already inside the window, shrink from l. The window is always duplicate-free.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0; for r: while s[r] in set: set.remove(s[l++]); set.add(s[r]); best=max(best,r-l+1)
```

</details>

<a id="424"></a>
### 424. Longest Repeating Character Replacement  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-repeating-character-replacement/)

<details><summary>1 · Pattern</summary>

Window + counts + the most frequent count in the window.

</details>

<details><summary>2 · Key idea</summary>

A window is valid if (length - maxCount) <= k: those are the chars you'd replace.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: cnt[s[r]]++; maxf=max(maxf,cnt[s[r]]); while (r-l+1)-maxf>k: cnt[s[l++]]--; best=max(best,r-l+1)
```

</details>

<a id="567"></a>
### 567. Permutation in String  🟡 ⭐

[LeetCode](https://leetcode.com/problems/permutation-in-string/)

<details><summary>1 · Pattern</summary>

Fixed-size window of len(s1) + frequency comparison.

</details>

<details><summary>2 · Key idea</summary>

Slide a window of the same length over s2 and compare letter counts (track number of matching letters for O(1) compare).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
need=count(s1); for r: add s2[r]; if r>=len1: remove s2[r-len1]; if window==need return true
```

</details>

<a id="76"></a>
### 76. Minimum Window Substring  🔴 ⭐

[LeetCode](https://leetcode.com/problems/minimum-window-substring/) · [reference solution](solved/0076-minimum-window-substring/)

<details><summary>1 · Pattern</summary>

Expand until valid, then shrink while still valid.

</details>

<details><summary>2 · Key idea</summary>

Track have (how many distinct chars meet their required count) vs need. When have==need, record and shrink from the left.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: add s[r]; if win[c]==need[c]: have++; while have==required: record; remove s[l]; if win[s[l]]<need[s[l]]: have--; l++
```

</details>

<a id="239"></a>
### 239. Sliding Window Maximum  🔴 ⭐

[LeetCode](https://leetcode.com/problems/sliding-window-maximum/)

<details><summary>1 · Pattern</summary>

Monotonic decreasing deque of indices.

</details>

<details><summary>2 · Key idea</summary>

Pop smaller values from the back (they can never be a max again); pop the front when it leaves the window.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: while dq and a[dq.back]<=a[i]: popBack; push i; if dq.front<=i-k popFront; if i>=k-1 res.add(a[dq.front])
```

</details>

<a id="219"></a>
### 219. Contains Duplicate II  🟢 ➕

[LeetCode](https://leetcode.com/problems/contains-duplicate-ii/)

<details><summary>1 · Pattern</summary>

Fixed window of size k as a hash set.

</details>

<details><summary>2 · Key idea</summary>

Keep only the last k values in a set; a hit means a duplicate within distance k.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if a[i] in set return true; set.add(a[i]); if set.size>k: set.remove(a[i-k])
```

</details>

<a id="643"></a>
### 643. Maximum Average Subarray I  🟢 🎁

[LeetCode](https://leetcode.com/problems/maximum-average-subarray-i/)

<details><summary>1 · Pattern</summary>

Fixed-size window sum.

</details>

<details><summary>2 · Key idea</summary>

Add the new element, subtract the one that left. Never recompute the whole sum.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sum=first k; best=sum; for i=k..n-1: sum+=a[i]-a[i-k]; best=max(best,sum); return best/k
```

</details>

<a id="1343"></a>
### 1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold  🟡 🎁

[LeetCode](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/)

<details><summary>1 · Pattern</summary>

Fixed-size window sum.

</details>

<details><summary>2 · Key idea</summary>

Compare sum >= threshold*k to avoid division.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slide window of k; count windows where sum >= k*threshold
```

</details>

<a id="209"></a>
### 209. Minimum Size Subarray Sum  🟡 ➕

[LeetCode](https://leetcode.com/problems/minimum-size-subarray-sum/)

<details><summary>1 · Pattern</summary>

Variable window that shrinks while valid.

</details>

<details><summary>2 · Key idea</summary>

All numbers are positive, so growing r only increases the sum and shrinking l only decreases it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: sum+=a[r]; while sum>=target: best=min(best,r-l+1); sum-=a[l++]
```

</details>

<a id="438"></a>
### 438. Find All Anagrams in a String  🟡 ➕

[LeetCode](https://leetcode.com/problems/find-all-anagrams-in-a-string/)

<details><summary>1 · Pattern</summary>

Same as Permutation in String but collect every start index.

</details>

<details><summary>2 · Key idea</summary>

Fixed window of len(p); compare counts each step.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: add s[r]; if r>=m: remove s[r-m]; if counts equal: res.add(r-m+1)
```

</details>

<a id="1004"></a>
### 1004. Max Consecutive Ones III  🟡 🎁

[LeetCode](https://leetcode.com/problems/max-consecutive-ones-iii/)

<details><summary>1 · Pattern</summary>

Window with at most k zeros.

</details>

<details><summary>2 · Key idea</summary>

Count zeros in the window; shrink while zeros > k.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: if a[r]==0 zeros++; while zeros>k: if a[l]==0 zeros--; l++; best=max(best,r-l+1)
```

</details>

<a id="904"></a>
### 904. Fruit Into Baskets  🟡 🎁

[LeetCode](https://leetcode.com/problems/fruit-into-baskets/)

<details><summary>1 · Pattern</summary>

Longest window with at most 2 distinct values.

</details>

<details><summary>2 · Key idea</summary>

Map of fruit -> count; shrink while map has more than 2 keys.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: cnt[f[r]]++; while len(cnt)>2: cnt[f[l]]--, delete if 0, l++; best=max(best,r-l+1)
```

</details>

<a id="1456"></a>
### 1456. Maximum Number of Vowels in a Substring of Given Length  🟡 🎁

[LeetCode](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/)

<details><summary>1 · Pattern</summary>

Fixed window counting vowels.

</details>

<details><summary>2 · Key idea</summary>

+1 when a vowel enters, -1 when a vowel leaves.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if vowel(s[i]) cnt++; if i>=k and vowel(s[i-k]) cnt--; best=max(best,cnt)
```

</details>

<a id="1838"></a>
### 1838. Frequency of the Most Frequent Element  🟡 🎁

[LeetCode](https://leetcode.com/problems/frequency-of-the-most-frequent-element/)

<details><summary>1 · Pattern</summary>

Sort + window where we raise everything to the right edge.

</details>

<details><summary>2 · Key idea</summary>

Cost to make window equal to a[r] = a[r]*len - sum. Shrink while cost > k.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for r: sum+=a[r]; while a[r]*(r-l+1)-sum>k: sum-=a[l++]; best=max(best,r-l+1)
```

</details>

<a id="992"></a>
### 992. Subarrays with K Different Integers  🔴 🎁

[LeetCode](https://leetcode.com/problems/subarrays-with-k-different-integers/)

<details><summary>1 · Pattern</summary>

exactly(K) = atMost(K) - atMost(K-1).

</details>

<details><summary>2 · Key idea</summary>

atMost(K) is a classic shrinking window: each r contributes r-l+1 subarrays.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
atMost(k): for r: add; while distinct>k: remove a[l++]; total+=r-l+1
```

</details>
