# Hints: Two Pointers

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="125"></a>
### 125. Valid Palindrome  🟢 ⭐

[LeetCode](https://leetcode.com/problems/valid-palindrome/)

<details><summary>1 · Pattern</summary>

Opposite-end pointers.

</details>

<details><summary>2 · Key idea</summary>

Skip non-alphanumeric characters on both sides, compare lowercase characters, move inward.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1; while l<r: skip junk on l and r; if lower(s[l])!=lower(s[r]) return false; l++; r--
```

</details>

<a id="167"></a>
### 167. Two Sum II - Input Array Is Sorted  🟡 ⭐

[LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · [reference solution](solved/0167-two-sum-ii-input-array-is-sorted/)

<details><summary>1 · Pattern</summary>

Opposite-end pointers on sorted data.

</details>

<details><summary>2 · Key idea</summary>

If the sum is too small only moving l right can help; if too big only moving r left can help.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1; while l<r: s=a[l]+a[r]; if s==t return [l+1,r+1]; if s<t l++ else r--
```

</details>

<a id="15"></a>
### 15. 3Sum  🟡 ⭐

[LeetCode](https://leetcode.com/problems/3sum/) · [reference solution](solved/0015-3sum/)

<details><summary>1 · Pattern</summary>

Sort + fix one element + Two Sum II on the rest.

</details>

<details><summary>2 · Key idea</summary>

After sorting, for each i run two pointers on i+1..n-1 for target -nums[i]. Skip duplicate values to avoid duplicate triplets.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for i: if i>0 and a[i]==a[i-1] continue; l=i+1,r=n-1; while l<r: s=a[i]+a[l]+a[r]; if s==0: add, l++, skip dups; elif s<0 l++ else r--
```

</details>

<a id="11"></a>
### 11. Container With Most Water  🟡 ⭐

[LeetCode](https://leetcode.com/problems/container-with-most-water/) · [reference solution](solved/0011-container-with-most-water/)

<details><summary>1 · Pattern</summary>

Opposite-end pointers; move the shorter wall.

</details>

<details><summary>2 · Key idea</summary>

Area is limited by the shorter wall. Moving the taller wall can never increase the area, so move the shorter one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1; while l<r: best=max(best,(r-l)*min(h[l],h[r])); if h[l]<h[r] l++ else r--
```

</details>

<a id="42"></a>
### 42. Trapping Rain Water  🔴 ⭐

[LeetCode](https://leetcode.com/problems/trapping-rain-water/)

<details><summary>1 · Pattern</summary>

Two pointers with running leftMax/rightMax (or prefix max arrays).

</details>

<details><summary>2 · Key idea</summary>

Water at i = min(maxLeft, maxRight) - h[i]. The side with the smaller max is already decided, so process that side.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1,lm=rm=0; while l<r: if h[l]<h[r]: lm=max(lm,h[l]); water+=lm-h[l]; l++ else: rm=max(rm,h[r]); water+=rm-h[r]; r--
```

</details>

<a id="680"></a>
### 680. Valid Palindrome II  🟢 ➕

[LeetCode](https://leetcode.com/problems/valid-palindrome-ii/)

<details><summary>1 · Pattern</summary>

Opposite pointers + one chance to skip.

</details>

<details><summary>2 · Key idea</summary>

At the first mismatch try skipping s[l] or skipping s[r] and check if the rest is a palindrome.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while l<r: if s[l]!=s[r] return isPal(l+1,r) or isPal(l,r-1); l++; r--; return true
```

</details>

<a id="344"></a>
### 344. Reverse String  🟢 🎁

[LeetCode](https://leetcode.com/problems/reverse-string/)

<details><summary>1 · Pattern</summary>

Opposite-end swap.

</details>

<details><summary>2 · Key idea</summary>

Swap s[l] and s[r] and move both inward until they meet.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1; while l<r: swap(s[l++], s[r--])
```

</details>

<a id="88"></a>
### 88. Merge Sorted Array  🟢 ➕

[LeetCode](https://leetcode.com/problems/merge-sorted-array/)

<details><summary>1 · Pattern</summary>

Pointers from the END.

</details>

<details><summary>2 · Key idea</summary>

Filling from the back means you never overwrite unread values of nums1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
i=m-1,j=n-1,k=m+n-1; while j>=0: if i>=0 and a[i]>b[j]: a[k--]=a[i--] else a[k--]=b[j--]
```

</details>

<a id="283"></a>
### 283. Move Zeroes  🟢 ➕

[LeetCode](https://leetcode.com/problems/move-zeroes/)

<details><summary>1 · Pattern</summary>

Slow/fast pointers (same direction).

</details>

<details><summary>2 · Key idea</summary>

slow marks where the next non-zero should go; fast scans.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slow=0; for fast: if a[fast]!=0: swap(a[slow],a[fast]); slow++
```

</details>

<a id="26"></a>
### 26. Remove Duplicates from Sorted Array  🟢 🎁

[LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

<details><summary>1 · Pattern</summary>

Slow/fast pointers.

</details>

<details><summary>2 · Key idea</summary>

In sorted input duplicates are adjacent: copy a[fast] only when it differs from the last kept value.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
k=1; for i=1..n-1: if a[i]!=a[k-1]: a[k++]=a[i]; return k
```

</details>

<a id="977"></a>
### 977. Squares of a Sorted Array  🟢 🎁

[LeetCode](https://leetcode.com/problems/squares-of-a-sorted-array/)

<details><summary>1 · Pattern</summary>

Opposite pointers, fill the result from the back.

</details>

<details><summary>2 · Key idea</summary>

The largest square is at one of the two ends (negatives can be big).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
l=0,r=n-1; for k=n-1..0: if |a[l]|>|a[r]|: res[k]=a[l]^2; l++ else res[k]=a[r]^2; r--
```

</details>

<a id="881"></a>
### 881. Boats to Save People  🟡 ➕

[LeetCode](https://leetcode.com/problems/boats-to-save-people/)

<details><summary>1 · Pattern</summary>

Sort + greedy pairing with two pointers.

</details>

<details><summary>2 · Key idea</summary>

The heaviest person must take a boat; pair them with the lightest if possible.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; l=0,r=n-1; while l<=r: if p[l]+p[r]<=limit: l++; r--; boats++
```

</details>

<a id="18"></a>
### 18. 4Sum  🟡 🎁

[LeetCode](https://leetcode.com/problems/4sum/)

<details><summary>1 · Pattern</summary>

Sort + two nested fixed indices + two pointers (generalised k-Sum).

</details>

<details><summary>2 · Key idea</summary>

Same as 3Sum with one more outer loop. Skip duplicates at every level; use long to avoid overflow.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for i: skip dup; for j>i: skip dup; two pointers on j+1..n-1 for target-a[i]-a[j]
```

</details>

<a id="189"></a>
### 189. Rotate Array  🟡 🎁

[LeetCode](https://leetcode.com/problems/rotate-array/)

<details><summary>1 · Pattern</summary>

Reverse trick.

</details>

<details><summary>2 · Key idea</summary>

Rotating right by k = reverse all, then reverse the first k, then reverse the rest.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
k%=n; reverse(0,n-1); reverse(0,k-1); reverse(k,n-1)
```

</details>

<a id="80"></a>
### 80. Remove Duplicates from Sorted Array II  🟡 🎁

[LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/)

<details><summary>1 · Pattern</summary>

Slow/fast pointers comparing with a[slow-2].

</details>

<details><summary>2 · Key idea</summary>

A value may appear at most twice: keep it if it differs from the element two positions back in the kept part.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
k=0; for x: if k<2 or x!=a[k-2]: a[k++]=x; return k
```

</details>

<a id="16"></a>
### 16. 3Sum Closest  🟡 🎁

[LeetCode](https://leetcode.com/problems/3sum-closest/)

<details><summary>1 · Pattern</summary>

Sort + fix one + two pointers, track the best distance.

</details>

<details><summary>2 · Key idea</summary>

Same movement rule as 3Sum: sum < target -> l++, else r--.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for i: l,r; while l<r: s=sum; if |s-t|<|best-t| best=s; if s<t l++ elif s>t r-- else return s
```

</details>
