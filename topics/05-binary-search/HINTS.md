# Hints: Binary Search

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="704"></a>
### 704. Binary Search  🟢 ⭐

[LeetCode](https://leetcode.com/problems/binary-search/) · [reference solution](solved/0704-binary-search/)

<details><summary>1 · Pattern</summary>

Classic binary search on a closed interval [lo, hi].

</details>

<details><summary>2 · Key idea</summary>

Compare the middle element; throw away the half that cannot contain the target.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=n-1; while lo<=hi: mid=lo+(hi-lo)/2; if a[mid]==t return mid; if a[mid]<t lo=mid+1 else hi=mid-1; return -1
```

</details>

<a id="74"></a>
### 74. Search a 2D Matrix  🟡 ⭐

[LeetCode](https://leetcode.com/problems/search-a-2d-matrix/)

<details><summary>1 · Pattern</summary>

Treat the matrix as one sorted array of length m*n.

</details>

<details><summary>2 · Key idea</summary>

Index k maps to row k / n, column k % n.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=m*n-1; binary search with v = M[mid/n][mid%n]
```

</details>

<a id="875"></a>
### 875. Koko Eating Bananas  🟡 ⭐

[LeetCode](https://leetcode.com/problems/koko-eating-bananas/) · [reference solution](solved/0875-koko-eating-bananas/)

<details><summary>1 · Pattern</summary>

Binary search on the ANSWER (speed k).

</details>

<details><summary>2 · Key idea</summary>

If Koko finishes at speed k, she also finishes at any speed > k. Find the smallest k that works.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=1,hi=max(piles); while lo<hi: mid; hours=sum(ceil(p/mid)); if hours<=h hi=mid else lo=mid+1; return lo
```

</details>

<a id="153"></a>
### 153. Find Minimum in Rotated Sorted Array  🟡 ⭐

[LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

<details><summary>1 · Pattern</summary>

Binary search comparing a[mid] with a[hi].

</details>

<details><summary>2 · Key idea</summary>

If a[mid] > a[hi] the minimum is strictly to the right of mid; otherwise it is at mid or to the left.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=n-1; while lo<hi: mid; if a[mid]>a[hi] lo=mid+1 else hi=mid; return a[lo]
```

</details>

<a id="33"></a>
### 33. Search in Rotated Sorted Array  🟡 ⭐

[LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/) · [reference solution](solved/0033-search-in-rotated-sorted-array/)

<details><summary>1 · Pattern</summary>

One half around mid is always sorted.

</details>

<details><summary>2 · Key idea</summary>

Find which half is sorted, check if the target lies inside that sorted half's range, and discard accordingly.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if a[lo]<=a[mid]: (left sorted) if a[lo]<=t<a[mid] hi=mid-1 else lo=mid+1; else: (right sorted) if a[mid]<t<=a[hi] lo=mid+1 else hi=mid-1
```

</details>

<a id="981"></a>
### 981. Time Based Key-Value Store  🟡 ⭐

[LeetCode](https://leetcode.com/problems/time-based-key-value-store/)

<details><summary>1 · Pattern</summary>

Map key -> list of (timestamp, value), binary search for the last timestamp <= t.

</details>

<details><summary>2 · Key idea</summary>

Timestamps arrive in increasing order, so each list is already sorted.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
get(k,t): list=map[k]; find rightmost i with ts[i]<=t (upper bound - 1); return value or ''
```

</details>

<a id="4"></a>
### 4. Median of Two Sorted Arrays  🔴 ⭐

[LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)

<details><summary>1 · Pattern</summary>

Binary search the partition of the SHORTER array.

</details>

<details><summary>2 · Key idea</summary>

Choose i elements from A and half-i from B so that every left element <= every right element.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=m; while: i=mid, j=half-i; if A[i-1]>B[j] hi=i-1 elif B[j-1]>A[i] lo=i+1 else compute median from max(lefts)/min(rights)
```

</details>

<a id="35"></a>
### 35. Search Insert Position  🟢 ➕

[LeetCode](https://leetcode.com/problems/search-insert-position/)

<details><summary>1 · Pattern</summary>

Lower bound: first index with a[i] >= target.

</details>

<details><summary>2 · Key idea</summary>

Use the half-open template [lo, hi) with hi = n.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=n; while lo<hi: mid; if a[mid]<t lo=mid+1 else hi=mid; return lo
```

</details>

<a id="374"></a>
### 374. Guess Number Higher or Lower  🟢 🎁

[LeetCode](https://leetcode.com/problems/guess-number-higher-or-lower/)

<details><summary>1 · Pattern</summary>

Binary search with an API as the comparator.

</details>

<details><summary>2 · Key idea</summary>

guess(mid) tells you which half to keep.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=1,hi=n; while lo<=hi: mid; g=guess(mid); if g==0 return mid; if g<0 hi=mid-1 else lo=mid+1
```

</details>

<a id="69"></a>
### 69. Sqrt(x)  🟢 ➕

[LeetCode](https://leetcode.com/problems/sqrtx/)

<details><summary>1 · Pattern</summary>

Binary search on the answer: largest k with k*k <= x.

</details>

<details><summary>2 · Key idea</summary>

Use long (or compare mid <= x / mid) to avoid overflow.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=x; while lo<=hi: mid; if mid*mid<=x: ans=mid; lo=mid+1 else hi=mid-1
```

</details>

<a id="367"></a>
### 367. Valid Perfect Square  🟢 🎁

[LeetCode](https://leetcode.com/problems/valid-perfect-square/)

<details><summary>1 · Pattern</summary>

Binary search for k with k*k == num.

</details>

<details><summary>2 · Key idea</summary>

Same as Sqrt(x) but return true only on an exact match.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=1,hi=num; while lo<=hi: sq=mid*mid (long); compare
```

</details>

<a id="34"></a>
### 34. Find First and Last Position of Element in Sorted Array  🟡 ➕

[LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

<details><summary>1 · Pattern</summary>

Two binary searches: lower bound and upper bound.

</details>

<details><summary>2 · Key idea</summary>

first = lowerBound(t); last = lowerBound(t+1) - 1. Check that first actually holds t.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lb(x): first i with a[i]>=x; first=lb(t); if first==n or a[first]!=t return [-1,-1]; return [first, lb(t+1)-1]
```

</details>

<a id="162"></a>
### 162. Find Peak Element  🟡 🎁

[LeetCode](https://leetcode.com/problems/find-peak-element/)

<details><summary>1 · Pattern</summary>

Binary search on the slope.

</details>

<details><summary>2 · Key idea</summary>

If a[mid] < a[mid+1] a peak exists to the right (you're walking uphill); otherwise at mid or to the left.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=n-1; while lo<hi: mid; if a[mid]<a[mid+1] lo=mid+1 else hi=mid; return lo
```

</details>

<a id="1011"></a>
### 1011. Capacity To Ship Packages Within D Days  🟡 ➕

[LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)

<details><summary>1 · Pattern</summary>

Binary search on the answer (capacity).

</details>

<details><summary>2 · Key idea</summary>

lo = max weight (must fit the biggest package), hi = total weight. feasible(cap) greedily counts days.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while lo<hi: mid; if daysNeeded(mid)<=D hi=mid else lo=mid+1
```

</details>

<a id="81"></a>
### 81. Search in Rotated Sorted Array II  🟡 🎁

[LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/)

<details><summary>1 · Pattern</summary>

Same as #33, but duplicates can hide which half is sorted.

</details>

<details><summary>2 · Key idea</summary>

When a[lo]==a[mid]==a[hi] you cannot decide, so shrink both ends by one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if a[lo]==a[mid] and a[mid]==a[hi]: lo++; hi--; continue; else same logic as #33
```

</details>

<a id="540"></a>
### 540. Single Element in a Sorted Array  🟡 🎁

[LeetCode](https://leetcode.com/problems/single-element-in-a-sorted-array/)

<details><summary>1 · Pattern</summary>

Binary search on pair alignment.

</details>

<details><summary>2 · Key idea</summary>

Before the single element pairs start at even indices; after it they start at odd indices.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=0,hi=n-1; while lo<hi: mid (make even: if mid odd mid--); if a[mid]==a[mid+1] lo=mid+2 else hi=mid; return a[lo]
```

</details>

<a id="410"></a>
### 410. Split Array Largest Sum  🔴 🎁

[LeetCode](https://leetcode.com/problems/split-array-largest-sum/)

<details><summary>1 · Pattern</summary>

Binary search on the answer (max subarray sum).

</details>

<details><summary>2 · Key idea</summary>

For a candidate limit, greedily count how many pieces are needed; fewer pieces than k is also fine.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=max(a),hi=sum(a); while lo<hi: mid; if pieces(mid)<=k hi=mid else lo=mid+1
```

</details>
