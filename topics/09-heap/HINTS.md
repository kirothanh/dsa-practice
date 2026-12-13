# Hints: Heap / Priority Queue

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="703"></a>
### 703. Kth Largest Element in a Stream  🟢 ⭐

[LeetCode](https://leetcode.com/problems/kth-largest-element-in-a-stream/)

<details><summary>1 · Pattern</summary>

Min-heap of size k.

</details>

<details><summary>2 · Key idea</summary>

Keep only the k largest values; the smallest of them (heap top) is the k-th largest.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
add(v): push v; if size>k pop; return top
```

</details>

<a id="1046"></a>
### 1046. Last Stone Weight  🟢 ⭐

[LeetCode](https://leetcode.com/problems/last-stone-weight/)

<details><summary>1 · Pattern</summary>

Max-heap simulation.

</details>

<details><summary>2 · Key idea</summary>

Pop the two heaviest; push back their difference if non-zero.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while size>1: y=pop; x=pop; if y!=x push y-x; return top or 0
```

</details>

<a id="973"></a>
### 973. K Closest Points to Origin  🟡 ⭐

[LeetCode](https://leetcode.com/problems/k-closest-points-to-origin/)

<details><summary>1 · Pattern</summary>

Max-heap of size k keyed by squared distance (or quickselect).

</details>

<details><summary>2 · Key idea</summary>

Pop the farthest whenever the heap grows past k; no need for sqrt.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for p: push (dist2(p), p); if size>k pop; return heap contents
```

</details>

<a id="215"></a>
### 215. Kth Largest Element in an Array  🟡 ⭐

[LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [reference solution](solved/0215-kth-largest-element-in-an-array/)

<details><summary>1 · Pattern</summary>

Min-heap of size k (O(n log k)) or quickselect (O(n) average).

</details>

<details><summary>2 · Key idea</summary>

Same idea as the stream version, applied to a fixed array.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for x: push x; if size>k pop; return top
```

</details>

<a id="621"></a>
### 621. Task Scheduler  🟡 ⭐

[LeetCode](https://leetcode.com/problems/task-scheduler/)

<details><summary>1 · Pattern</summary>

Greedy: the most frequent task decides the frame (math), or max-heap + cooldown queue.

</details>

<details><summary>2 · Key idea</summary>

Frames: (maxFreq-1) * (n+1) + countOfTasksWithMaxFreq; answer is max(that, total tasks).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
f=max freq; c=#tasks with f; return max(len(tasks), (f-1)*(n+1)+c)
```

</details>

<a id="355"></a>
### 355. Design Twitter  🟡 ⭐

[LeetCode](https://leetcode.com/problems/design-twitter/)

<details><summary>1 · Pattern</summary>

Per-user tweet lists + k-way merge with a heap.

</details>

<details><summary>2 · Key idea</summary>

Each followee's list is sorted by time; merge the most recent 10 via a max-heap on timestamp.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
getNewsFeed: push latest tweet of each followee (and self); pop 10 times, pushing the previous tweet of that user
```

</details>

<a id="295"></a>
### 295. Find Median from Data Stream  🔴 ⭐

[LeetCode](https://leetcode.com/problems/find-median-from-data-stream/) · [reference solution](solved/0295-find-median-from-data-stream/)

<details><summary>1 · Pattern</summary>

Two heaps: max-heap for the lower half, min-heap for the upper half.

</details>

<details><summary>2 · Key idea</summary>

Keep sizes balanced (lower may have one extra); the median is at the tops.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
add(x): push to lo; move lo.top to hi; if hi.size>lo.size move hi.top to lo. median: lo.size>hi.size ? lo.top : (lo.top+hi.top)/2
```

</details>

<a id="2558"></a>
### 2558. Take Gifts From the Richest Pile  🟢 ➕

[LeetCode](https://leetcode.com/problems/take-gifts-from-the-richest-pile/)

<details><summary>1 · Pattern</summary>

Max-heap simulation.

</details>

<details><summary>2 · Key idea</summary>

k times: pop the largest pile, push back floor(sqrt(pile)).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
repeat k: x=pop; push floor(sqrt(x)); return sum(heap)
```

</details>

<a id="451"></a>
### 451. Sort Characters By Frequency  🟡 🎁

[LeetCode](https://leetcode.com/problems/sort-characters-by-frequency/)

<details><summary>1 · Pattern</summary>

Count + max-heap (or bucket sort).

</details>

<details><summary>2 · Key idea</summary>

Pop characters by frequency and append c * freq.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cnt; heap by -freq; while heap: (f,c)=pop; out+=c*f
```

</details>

<a id="692"></a>
### 692. Top K Frequent Words  🟡 ➕

[LeetCode](https://leetcode.com/problems/top-k-frequent-words/)

<details><summary>1 · Pattern</summary>

Count + heap with a custom comparator.

</details>

<details><summary>2 · Key idea</summary>

Order: higher frequency first; on ties, lexicographically smaller first.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
min-heap of size k with comparator (freq asc, word desc); pop all and reverse
```

</details>

<a id="767"></a>
### 767. Reorganize String  🟡 ➕

[LeetCode](https://leetcode.com/problems/reorganize-string/)

<details><summary>1 · Pattern</summary>

Greedy with a max-heap: always place the most frequent char that isn't the previous one.

</details>

<details><summary>2 · Key idea</summary>

Hold back the char you just used for one round, then push it back.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
prev=null; while heap: (f,c)=pop; out+=c; if prev push prev; prev = f-1>0 ? (f-1,c) : null; if out shorter -> ''
```

</details>

<a id="1985"></a>
### 1985. Find the Kth Largest Integer in the Array  🟡 🎁

[LeetCode](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/)

<details><summary>1 · Pattern</summary>

Heap with a string-number comparator.

</details>

<details><summary>2 · Key idea</summary>

Compare by length first, then lexicographically.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
min-heap of size k with cmp(a,b)= len(a)!=len(b) ? len(a)-len(b) : a.compareTo(b)
```

</details>

<a id="1834"></a>
### 1834. Single-Threaded CPU  🟡 🎁

[LeetCode](https://leetcode.com/problems/single-threaded-cpu/)

<details><summary>1 · Pattern</summary>

Sort by enqueue time + min-heap of available tasks by (processing time, index).

</details>

<details><summary>2 · Key idea</summary>

Advance time; push every task that has arrived; if none is available jump time to the next arrival.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while: push arrived; if heap empty time=next enqueue; else (p,i)=pop; time+=p; order.add(i)
```

</details>

<a id="1405"></a>
### 1405. Longest Happy String  🟡 🎁

[LeetCode](https://leetcode.com/problems/longest-happy-string/)

<details><summary>1 · Pattern</summary>

Greedy max-heap like Reorganize String.

</details>

<details><summary>2 · Key idea</summary>

Use the most frequent char unless the last two characters already equal it; then use the second most frequent.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while heap: (f,c)=pop; if last two==c: if heap empty break; use second; push first back; else use c
```

</details>

<a id="502"></a>
### 502. IPO  🔴 🎁

[LeetCode](https://leetcode.com/problems/ipo/)

<details><summary>1 · Pattern</summary>

Sort projects by capital + max-heap of profits you can afford.

</details>

<details><summary>2 · Key idea</summary>

Each round unlock every project with capital <= w, then take the most profitable one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by cap; repeat k: while i<n and cap[i]<=w push profit[i++]; if heap empty break; w+=pop
```

</details>

<a id="480"></a>
### 480. Sliding Window Median  🔴 🎁

[LeetCode](https://leetcode.com/problems/sliding-window-median/)

<details><summary>1 · Pattern</summary>

Two heaps + lazy deletion (or a balanced tree / sorted list).

</details>

<details><summary>2 · Key idea</summary>

Mark outgoing elements as 'to delete' and remove them only when they reach a heap top.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
like Median from Data Stream; on slide: mark a[i-k] deleted, rebalance by effective sizes, prune tops
```

</details>
