# 9 · Heap / Priority Queue

[Roadmap](../../README.md) · ← [Tries](../08-tries/README.md) · next → [Backtracking](../10-backtracking/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Min-heap push / pop (sift up / sift down)](https://kirothanh.github.io/dsa-practice/viz.html?id=heap)

**Big idea:** a heap always hands you the **smallest (or largest)** element in O(1) and lets you add/remove in **O(log n)**.
Reach for it whenever a problem says "repeatedly take the best/cheapest/closest", "top k", or "merge k sorted things".

---

## 1. A complete binary tree stored in an array

```text
as a tree (min-heap):            as an array:
            1                    index: 0  1  2  3  4  5  6
          /   \                  value: 1  3  2  5  9  8  7
         3     2
        / \   / \                children of i: 2i+1, 2i+2
       5   9 8   7               parent of i:   (i-1)/2
```
**Heap property:** every parent ≤ its children (min-heap). Only the root is guaranteed to be the minimum; the rest is *not* sorted.

## 2. The two operations

```text
push(0): append at the end, sift UP          pop(): take root, move last to root, sift DOWN
            1                                           7  ← moved from the end
          /   \                                       /   \
         3     2        0 < 5? swap                  3     2        7 > min(3,2)=2 → swap with 2
        / \   / \       0 < 3? swap                 / \   /
       5   9 8   7      0 < 1? swap                5   9 8           7 > 8? no → stop
      /                 → 0 becomes the root
     0
```
Both walk one root-to-leaf path: **O(log n)**. Building a heap from n items at once (`heapify`) is O(n).
▶ [Watch sift up / sift down](https://kirothanh.github.io/dsa-practice/viz.html?id=heap)

## 3. Pattern A · Top-k with a heap of size k
To keep the **k largest**, use a **min-heap** of size k: the smallest of the kept elements sits on top, ready to be kicked out.

```text
k = 3, stream: 5 1 9 3 7 2 8
heap after each:  [5] [1,5] [1,5,9] → push 3, pop 1 → [3,5,9] → push 7, pop 3 → [5,7,9] → ... → [7,8,9]
top = 7 = 3rd largest
```
O(n log k) time, O(k) space. (Quickselect gives O(n) average for a fixed array.)

```java
PriorityQueue<Integer> pq = new PriorityQueue<>();      // min-heap
for (int x : nums) {
    pq.offer(x);
    if (pq.size() > k) pq.poll();
}
return pq.peek();                                         // k-th largest
```
<details><summary>JavaScript / Python</summary>

```js
// JavaScript has no built-in heap: use the MinHeap class from CHEATSHEET.md
const pq = new MinHeap((a, b) => a - b);
for (const x of nums) { pq.push(x); if (pq.size() > k) pq.pop(); }
return pq.peek();
```
```python
import heapq
h = []
for x in nums:
    heapq.heappush(h, x)
    if len(h) > k: heapq.heappop(h)
return h[0]
# or simply: heapq.nlargest(k, nums)[-1]
```
</details>

## 4. Pattern B · Two heaps (running median)
```text
lower half (MAX-heap)     upper half (MIN-heap)
   [1, 2, 3]  top=3   |   top=5  [5, 8, 9]
median = top of the bigger heap, or the average of both tops
```
Insert into `lo`, move `lo`'s top to `hi`, rebalance so `lo.size() >= hi.size()` and differs by at most 1.

## 5. Pattern C · k-way merge
Push the first element of each of k sorted lists (with which list it came from). Pop the smallest, push its successor. O(N log k).
Used by Merge k Sorted Lists, Design Twitter's feed, Kth Smallest in a Sorted Matrix.

## 6. Pattern D · Greedy simulation ("always take the best now")
Last Stone Weight, Task Scheduler, Reorganize String, IPO, Single-Threaded CPU: at every step the heap gives the best available choice.
Often paired with **sorting by time** + a pointer that pushes items as they become available.

## 7. Heaps in graphs
Dijkstra and Prim's MST are "Pattern D" on graphs: always expand the closest unvisited node. See [Advanced Graphs](../12-advanced-graphs/README.md).

## 8. How to recognize it
* "k-th largest/smallest", "top k", "k closest", "k most frequent".
* "Median of a stream".
* "Merge k sorted …".
* "Repeatedly pick the largest/smallest/earliest" in a simulation.

## 9. Pitfalls
* Java's `PriorityQueue` is a **min-heap**. Max-heap: `new PriorityQueue<>(Collections.reverseOrder())` or `(a, b) -> b - a`.
* Comparator `(a, b) -> a - b` can overflow for large/negative ints: prefer `Integer.compare(a, b)`.
* Python's `heapq` is min-only: push `-x` for a max-heap; push tuples `(priority, tiebreak, item)` because items may not be comparable.
* Iterating a heap does **not** give sorted order; only repeated `poll()` does.

## 10. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| min-heap | `PriorityQueue<Integer> pq = new PriorityQueue<>();` | `new MinHeap((a,b) => a-b)` ([CHEATSHEET](../../CHEATSHEET.md)) | `h = []` + `heapq` |
| max-heap | `new PriorityQueue<>(Collections.reverseOrder())` | `new MinHeap((a,b) => b-a)` | push `-x` |
| push / pop / peek | `offer(x)` / `poll()` / `peek()` | `push(x)` / `pop()` / `peek()` | `heappush(h, x)` / `heappop(h)` / `h[0]` |
| custom order | `new PriorityQueue<int[]>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]))` | comparator function | tuples compare element by element |
| heapify a list | `new PriorityQueue<>(list)` | push each | `heapq.heapify(lst)` (O(n)) |
| size | `pq.size()` | `pq.size()` | `len(h)` |

## 11. Study order
Kth Largest in a Stream → Last Stone Weight → **Kth Largest Element in an Array** → K Closest Points → Top K Frequent Words →
Task Scheduler → Reorganize String → Design Twitter → **Find Median from Data Stream** → IPO.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 703 | [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) | 🟢 Easy | ⭐ | [💡](HINTS.md#703) | [stub](practice/0703-kth-largest-element-in-a-stream/) |  |
| 1046 | [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) | 🟢 Easy | ⭐ | [💡](HINTS.md#1046) | [stub](practice/1046-last-stone-weight/) |  |
| 973 | [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) | 🟡 Medium | ⭐ | [💡](HINTS.md#973) | [stub](practice/0973-k-closest-points-to-origin/) |  |
| 215 | [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | 🟡 Medium | ⭐ | [💡](HINTS.md#215) | [stub](practice/0215-kth-largest-element-in-an-array/) | [✅ Java · JS · Python](solved/0215-kth-largest-element-in-an-array/) |
| 621 | [Task Scheduler](https://leetcode.com/problems/task-scheduler/) | 🟡 Medium | ⭐ | [💡](HINTS.md#621) | [stub](practice/0621-task-scheduler/) |  |
| 355 | [Design Twitter](https://leetcode.com/problems/design-twitter/) | 🟡 Medium | ⭐ | [💡](HINTS.md#355) | [stub](practice/0355-design-twitter/) |  |
| 295 | [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | 🔴 Hard | ⭐ | [💡](HINTS.md#295) | [stub](practice/0295-find-median-from-data-stream/) | [✅ Java · JS · Python](solved/0295-find-median-from-data-stream/) |
| 2558 | [Take Gifts From the Richest Pile](https://leetcode.com/problems/take-gifts-from-the-richest-pile/) | 🟢 Easy | ➕ | [💡](HINTS.md#2558) | [stub](practice/2558-take-gifts-from-the-richest-pile/) |  |
| 451 | [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/) | 🟡 Medium | 🎁 | [💡](HINTS.md#451) | [stub](practice/0451-sort-characters-by-frequency/) |  |
| 692 | [Top K Frequent Words](https://leetcode.com/problems/top-k-frequent-words/) | 🟡 Medium | ➕ | [💡](HINTS.md#692) | [stub](practice/0692-top-k-frequent-words/) |  |
| 767 | [Reorganize String](https://leetcode.com/problems/reorganize-string/) | 🟡 Medium | ➕ | [💡](HINTS.md#767) | [stub](practice/0767-reorganize-string/) |  |
| 1985 | [Find the Kth Largest Integer in the Array](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1985) | [stub](practice/1985-find-the-kth-largest-integer-in-the-array/) |  |
| 1834 | [Single-Threaded CPU](https://leetcode.com/problems/single-threaded-cpu/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1834) | [stub](practice/1834-single-threaded-cpu/) |  |
| 1405 | [Longest Happy String](https://leetcode.com/problems/longest-happy-string/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1405) | [stub](practice/1405-longest-happy-string/) |  |
| 502 | [IPO](https://leetcode.com/problems/ipo/) | 🔴 Hard | 🎁 | [💡](HINTS.md#502) | [stub](practice/0502-ipo/) |  |
| 480 | [Sliding Window Median](https://leetcode.com/problems/sliding-window-median/) | 🔴 Hard | 🎁 | [💡](HINTS.md#480) | [stub](practice/0480-sliding-window-median/) |  |

**16 problems**: ⭐ NeetCode 150 (7) · ➕ core extra (3) · 🎁 bonus (6). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
