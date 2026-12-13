# Hints: Arrays & Hashing

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="217"></a>
### 217. Contains Duplicate  🟢 ⭐

[LeetCode](https://leetcode.com/problems/contains-duplicate/)

<details><summary>1 · Pattern</summary>

Hash set membership.

</details>

<details><summary>2 · Key idea</summary>

Walk the array; if a value is already in the set you found a duplicate.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
seen = {}; for x in nums: if x in seen return true; seen.add(x); return false
```

</details>

<a id="242"></a>
### 242. Valid Anagram  🟢 ⭐

[LeetCode](https://leetcode.com/problems/valid-anagram/)

<details><summary>1 · Pattern</summary>

Counting (frequency array of size 26).

</details>

<details><summary>2 · Key idea</summary>

Two strings are anagrams iff every letter appears the same number of times.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if len differs return false; cnt[26]; for i: cnt[s[i]]++, cnt[t[i]]--; return all cnt == 0
```

</details>

<a id="1"></a>
### 1. Two Sum  🟢 ⭐

[LeetCode](https://leetcode.com/problems/two-sum/) · [reference solution](solved/0001-two-sum/)

<details><summary>1 · Pattern</summary>

Hash map value -> index (complement lookup).

</details>

<details><summary>2 · Key idea</summary>

For each x you need target - x. Check if you've already seen it before storing x.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
map = {}; for i, x: if target-x in map return [map[target-x], i]; map[x] = i
```

</details>

<a id="49"></a>
### 49. Group Anagrams  🟡 ⭐

[LeetCode](https://leetcode.com/problems/group-anagrams/) · [reference solution](solved/0049-group-anagrams/)

<details><summary>1 · Pattern</summary>

Hash map with a canonical key.

</details>

<details><summary>2 · Key idea</summary>

Anagrams share the same sorted string (or the same 26-letter count signature). Use it as the key.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
groups = map<key, list>; for w: key = sorted(w) or count-signature; groups[key].add(w); return groups.values()
```

</details>

<a id="347"></a>
### 347. Top K Frequent Elements  🟡 ⭐

[LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

<details><summary>1 · Pattern</summary>

Count, then bucket sort by frequency (or a heap of size k).

</details>

<details><summary>2 · Key idea</summary>

A frequency is at most n, so make buckets[freq] = list of numbers and read buckets from high to low.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
count = map; buckets[0..n]; for (x,f): buckets[f].add(x); for f=n..1: take from buckets[f] until you have k
```

</details>

<a id="271"></a>
### 271. Encode and Decode Strings  🟡 ⭐

[LeetCode](https://leetcode.com/problems/encode-and-decode-strings/)

<details><summary>1 · Pattern</summary>

Length-prefix encoding.

</details>

<details><summary>2 · Key idea</summary>

Any delimiter can appear inside a string, so write the length first: '5#hello'.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
encode: for s: out += len(s) + '#' + s. decode: i=0; while i<n: j=index of '#' from i; len=int(s[i:j]); word=s[j+1:j+1+len]; i=j+1+len
```

</details>

<a id="238"></a>
### 238. Product of Array Except Self  🟡 ⭐

[LeetCode](https://leetcode.com/problems/product-of-array-except-self/) · [reference solution](solved/0238-product-of-array-except-self/)

<details><summary>1 · Pattern</summary>

Prefix product + suffix product.

</details>

<details><summary>2 · Key idea</summary>

answer[i] = (product of everything left of i) * (product of everything right of i). Two passes, no division.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res[i] = prefix (left->right, prefix *= nums[i] after writing); then suffix pass right->left: res[i] *= suffix; suffix *= nums[i]
```

</details>

<a id="36"></a>
### 36. Valid Sudoku  🟡 ⭐

[LeetCode](https://leetcode.com/problems/valid-sudoku/)

<details><summary>1 · Pattern</summary>

Hash sets per row, column and 3x3 box.

</details>

<details><summary>2 · Key idea</summary>

Box index = (r/3)*3 + c/3. A digit seen twice in any of its three sets is invalid.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r,c with digit v: if v in rows[r] or cols[c] or boxes[b] return false; add v to all three
```

</details>

<a id="128"></a>
### 128. Longest Consecutive Sequence  🟡 ⭐

[LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

<details><summary>1 · Pattern</summary>

Hash set + only start counting at sequence starts.

</details>

<details><summary>2 · Key idea</summary>

x is the start of a run iff x-1 is not in the set. From each start walk x+1, x+2... Total work stays O(n).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
set = all nums; for x in set: if x-1 not in set: len=1; while x+len in set: len++; best=max(best,len)
```

</details>

<a id="14"></a>
### 14. Longest Common Prefix  🟢 🎁

[LeetCode](https://leetcode.com/problems/longest-common-prefix/)

<details><summary>1 · Pattern</summary>

Vertical scanning.

</details>

<details><summary>2 · Key idea</summary>

Compare character i of every string; stop at the first mismatch or the end of the shortest string.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i in 0..len(strs[0]): c=strs[0][i]; for s in strs: if i==len(s) or s[i]!=c return strs[0][:i]
```

</details>

<a id="205"></a>
### 205. Isomorphic Strings  🟢 🎁

[LeetCode](https://leetcode.com/problems/isomorphic-strings/)

<details><summary>1 · Pattern</summary>

Two hash maps (bijection).

</details>

<details><summary>2 · Key idea</summary>

Each char of s must always map to the same char of t AND no two chars may map to the same target.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if mapST[s[i]] exists and != t[i] -> false; if mapTS[t[i]] exists and != s[i] -> false; set both
```

</details>

<a id="169"></a>
### 169. Majority Element  🟢 ➕

[LeetCode](https://leetcode.com/problems/majority-element/)

<details><summary>1 · Pattern</summary>

Boyer-Moore voting (or a count map).

</details>

<details><summary>2 · Key idea</summary>

Pair off different elements: the majority survives because it is more than half.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cand, cnt = 0; for x: if cnt==0: cand=x; cnt += (x==cand ? 1 : -1); return cand
```

</details>

<a id="724"></a>
### 724. Find Pivot Index  🟢 ➕

[LeetCode](https://leetcode.com/problems/find-pivot-index/)

<details><summary>1 · Pattern</summary>

Prefix sum.

</details>

<details><summary>2 · Key idea</summary>

right sum = total - left - nums[i]. Find the first i where left == right.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
total=sum; left=0; for i: if left == total-left-nums[i] return i; left += nums[i]; return -1
```

</details>

<a id="303"></a>
### 303. Range Sum Query - Immutable  🟢 🎁

[LeetCode](https://leetcode.com/problems/range-sum-query-immutable/)

<details><summary>1 · Pattern</summary>

Prefix sum array with a leading 0.

</details>

<details><summary>2 · Key idea</summary>

pre[i] = sum of first i elements, so sum(l..r) = pre[r+1] - pre[l].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pre[0]=0; pre[i+1]=pre[i]+nums[i]; query(l,r)=pre[r+1]-pre[l]
```

</details>

<a id="448"></a>
### 448. Find All Numbers Disappeared in an Array  🟢 🎁

[LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/)

<details><summary>1 · Pattern</summary>

Use the array itself as a hash set (mark by negating).

</details>

<details><summary>2 · Key idea</summary>

Values are in 1..n, so value v can mark index v-1 as 'seen' by making it negative.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for x: i=abs(x)-1; nums[i] = -abs(nums[i]); answer = all i where nums[i] > 0 -> i+1
```

</details>

<a id="706"></a>
### 706. Design HashMap  🟢 🎁

[LeetCode](https://leetcode.com/problems/design-hashmap/)

<details><summary>1 · Pattern</summary>

Array of buckets with chaining.

</details>

<details><summary>2 · Key idea</summary>

hash(key) = key % SIZE picks a bucket; each bucket is a small list of (key, value) pairs.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
put: find pair in bucket[h], update or append. get: scan bucket[h]. remove: delete pair from bucket[h]
```

</details>

<a id="75"></a>
### 75. Sort Colors  🟡 ➕

[LeetCode](https://leetcode.com/problems/sort-colors/)

<details><summary>1 · Pattern</summary>

Counting sort, or Dutch national flag (3 pointers).

</details>

<details><summary>2 · Key idea</summary>

Keep [0..low) = 0s, (high..n-1] = 2s; scan with mid.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
low=mid=0, high=n-1; while mid<=high: if 0 swap(low++,mid++); elif 1 mid++; else swap(mid, high--)
```

</details>

<a id="560"></a>
### 560. Subarray Sum Equals K  🟡 ➕

[LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/)

<details><summary>1 · Pattern</summary>

Prefix sum + hash map of prefix counts.

</details>

<details><summary>2 · Key idea</summary>

sum(i..j) = pre[j] - pre[i-1] = k means you need pre[i-1] = pre[j] - k. Count how many earlier prefixes equal that.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
count={0:1}; pre=0; for x: pre+=x; ans += count[pre-k]; count[pre]++
```

</details>

<a id="523"></a>
### 523. Continuous Subarray Sum  🟡 🎁

[LeetCode](https://leetcode.com/problems/continuous-subarray-sum/)

<details><summary>1 · Pattern</summary>

Prefix sum modulo k + first-seen index map.

</details>

<details><summary>2 · Key idea</summary>

If two prefixes have the same remainder mod k, the subarray between them is a multiple of k.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
first={0:-1}; pre=0; for i: pre=(pre+nums[i])%k; if pre in first: if i-first[pre]>=2 return true; else first[pre]=i
```

</details>

<a id="380"></a>
### 380. Insert Delete GetRandom O(1)  🟡 🎁

[LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1/)

<details><summary>1 · Pattern</summary>

Array + hash map value -> index.

</details>

<details><summary>2 · Key idea</summary>

Delete in O(1) by swapping the element with the last one, then popping.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
remove(v): i=idx[v]; last=arr.back; arr[i]=last; idx[last]=i; arr.pop; del idx[v]
```

</details>

<a id="304"></a>
### 304. Range Sum Query 2D - Immutable  🟡 🎁

[LeetCode](https://leetcode.com/problems/range-sum-query-2d-immutable/)

<details><summary>1 · Pattern</summary>

2D prefix sums (inclusion-exclusion).

</details>

<details><summary>2 · Key idea</summary>

P[r+1][c+1] = sum of rectangle (0,0)-(r,c). A query adds the big box and removes two strips, adding back the double-removed corner.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sum = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]
```

</details>

<a id="41"></a>
### 41. First Missing Positive  🔴 🎁

[LeetCode](https://leetcode.com/problems/first-missing-positive/)

<details><summary>1 · Pattern</summary>

Cyclic sort: put value v at index v-1.

</details>

<details><summary>2 · Key idea</summary>

The answer is in 1..n+1. Place every value 1..n at its 'home' index, then the first index i with nums[i] != i+1 gives i+1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: while 1<=nums[i]<=n and nums[nums[i]-1]!=nums[i]: swap; then scan for first mismatch
```

</details>
