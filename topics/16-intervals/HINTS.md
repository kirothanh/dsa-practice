# Hints: Intervals

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="57"></a>
### 57. Insert Interval  🟡 ⭐

[LeetCode](https://leetcode.com/problems/insert-interval/)

<details><summary>1 · Pattern</summary>

Three phases: before, overlapping, after.

</details>

<details><summary>2 · Key idea</summary>

Add intervals ending before the new one; merge all overlapping into it; add the rest.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while a[i].end<new.start add; while a[i].start<=new.end: new=merge; add new; add rest
```

</details>

<a id="56"></a>
### 56. Merge Intervals  🟡 ⭐

[LeetCode](https://leetcode.com/problems/merge-intervals/) · [reference solution](solved/0056-merge-intervals/)

<details><summary>1 · Pattern</summary>

Sort by start; compare with the last merged interval.

</details>

<details><summary>2 · Key idea</summary>

If the next start <= last end they overlap: extend the end. Otherwise start a new interval.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for iv: if res and iv.start<=res.last.end: res.last.end=max(res.last.end, iv.end) else res.add(iv)
```

</details>

<a id="435"></a>
### 435. Non-overlapping Intervals  🟡 ⭐

[LeetCode](https://leetcode.com/problems/non-overlapping-intervals/) · [reference solution](solved/0435-non-overlapping-intervals/)

<details><summary>1 · Pattern</summary>

Greedy: keep the interval that ENDS first.

</details>

<details><summary>2 · Key idea</summary>

When two overlap, removing the one that ends later leaves the most room for the rest.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by end; end=-inf; for iv: if iv.start>=end: end=iv.end else removed++
```

</details>

<a id="252"></a>
### 252. Meeting Rooms  🟢 ⭐

[LeetCode](https://leetcode.com/problems/meeting-rooms/)

<details><summary>1 · Pattern</summary>

Sort by start, check neighbours.

</details>

<details><summary>2 · Key idea</summary>

Any overlap between consecutive meetings means one person can't attend all.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for i>0: if a[i].start<a[i-1].end return false
```

</details>

<a id="253"></a>
### 253. Meeting Rooms II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/meeting-rooms-ii/)

<details><summary>1 · Pattern</summary>

Min-heap of end times (or two sorted arrays of starts/ends).

</details>

<details><summary>2 · Key idea</summary>

Rooms needed = max number of meetings happening at once.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by start; heap; for m: if heap and heap.top<=m.start pop; push m.end; best=max(best,size)
```

</details>

<a id="1851"></a>
### 1851. Minimum Interval to Include Each Query  🔴 ⭐

[LeetCode](https://leetcode.com/problems/minimum-interval-to-include-each-query/)

<details><summary>1 · Pattern</summary>

Offline: sort intervals and queries, min-heap of (size, end).

</details>

<details><summary>2 · Key idea</summary>

For each query (in increasing order) push intervals that started; pop those that already ended; the top is the smallest.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for q in sorted: while i<n and iv[i].l<=q push (size,r); while heap.top.r<q pop; ans[q]=top.size or -1
```

</details>

<a id="228"></a>
### 228. Summary Ranges  🟢 ➕

[LeetCode](https://leetcode.com/problems/summary-ranges/)

<details><summary>1 · Pattern</summary>

Extend a run while the next number is +1.

</details>

<details><summary>2 · Key idea</summary>

Emit 'a->b' or 'a' when the run breaks.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
i=0; while i<n: j=i; while j+1<n and a[j+1]==a[j]+1: j++; emit; i=j+1
```

</details>

<a id="452"></a>
### 452. Minimum Number of Arrows to Burst Balloons  🟡 ➕

[LeetCode](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/)

<details><summary>1 · Pattern</summary>

Sort by end; shoot at the end of the first balloon.

</details>

<details><summary>2 · Key idea</summary>

That arrow bursts everything that starts <= that end.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by end; arrows=0; pos=-inf; for b: if b.start>pos: arrows++; pos=b.end
```

</details>

<a id="986"></a>
### 986. Interval List Intersections  🟡 ➕

[LeetCode](https://leetcode.com/problems/interval-list-intersections/)

<details><summary>1 · Pattern</summary>

Two pointers over both lists.

</details>

<details><summary>2 · Key idea</summary>

Intersection = [max(starts), min(ends)] if valid. Advance the one that ends first.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while i,j: lo=max; hi=min; if lo<=hi add; if A[i].end<B[j].end i++ else j++
```

</details>

<a id="1288"></a>
### 1288. Remove Covered Intervals  🟡 🎁

[LeetCode](https://leetcode.com/problems/remove-covered-intervals/)

<details><summary>1 · Pattern</summary>

Sort by start asc, end desc.

</details>

<details><summary>2 · Key idea</summary>

Then an interval is covered iff its end <= the max end seen so far.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; maxEnd=0; for iv: if iv.end>maxEnd: count++; maxEnd=iv.end
```

</details>

<a id="729"></a>
### 729. My Calendar I  🟡 🎁

[LeetCode](https://leetcode.com/problems/my-calendar-i/)

<details><summary>1 · Pattern</summary>

Sorted map (TreeMap) of start -> end.

</details>

<details><summary>2 · Key idea</summary>

Check the previous booking (floor) and the next booking (ceiling) for overlap.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
prev=floor(start); next=ceiling(start); if prev and prev.end>start false; if next and next.start<end false; put
```

</details>

<a id="1094"></a>
### 1094. Car Pooling  🟡 🎁

[LeetCode](https://leetcode.com/problems/car-pooling/)

<details><summary>1 · Pattern</summary>

Difference array / line sweep.

</details>

<details><summary>2 · Key idea</summary>

+passengers at from, -passengers at to; the running sum must never exceed capacity.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
diff[from]+=p; diff[to]-=p; running prefix sum > cap -> false
```

</details>

<a id="352"></a>
### 352. Data Stream as Disjoint Intervals  🔴 🎁

[LeetCode](https://leetcode.com/problems/data-stream-as-disjoint-intervals/)

<details><summary>1 · Pattern</summary>

Sorted map of start -> end; merge with neighbours on insert.

</details>

<details><summary>2 · Key idea</summary>

A new value can join the interval on its left, on its right, both, or neither.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lo=floorEntry(v); hi=higherEntry(v); cases: inside lo -> skip; join both; extend lo; extend hi (rekey); new
```

</details>
