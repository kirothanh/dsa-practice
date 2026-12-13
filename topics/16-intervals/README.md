# 16 · Intervals

[Roadmap](../../README.md) · ← [Greedy](../15-greedy/README.md) · next → [Bit Manipulation](../17-bit-manipulation/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Merge Intervals on a timeline](https://kirothanh.github.io/dsa-practice/viz.html?id=merge-intervals) · ▶ [Meeting Rooms II with a min-heap](https://kirothanh.github.io/dsa-practice/viz.html?id=meeting-rooms)

**Big idea:** **sort** the intervals, then **sweep** left to right, comparing each interval with the last one you kept.
Sorting by **start** is for merging/inserting; sorting by **end** is for "keep as many as possible" greedy problems.

---

## 1. When do two intervals overlap?

```text
a = [s1, e1], b = [s2, e2]

overlap ⇔ s1 <= e2 AND s2 <= e1           (use < if touching endpoints don't count)

  a:  |-------|                    a:  |-----|
  b:       |--------|              b:          |----|     no overlap: s2 > e1
intersection = [max(s1, s2), min(e1, e2)]   (valid if max <= min)
```
Read the problem carefully: is `[1,2]` and `[2,3]` an overlap? (Merge Intervals: yes. Meeting rooms: a meeting ending at 2 frees the room for one starting at 2.)

## 2. Pattern A · Merge (sort by start)
```text
input (sorted): [1,3] [2,6] [8,10] [15,18]
                |--|
                 |-----|                     2 <= 3 → merge → [1,6]
                          |--|               8 > 6  → new interval
                                   |---|
result: [1,6] [8,10] [15,18]
```
▶ [Watch the merge on a timeline](https://kirothanh.github.io/dsa-practice/viz.html?id=merge-intervals)

```java
Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
List<int[]> res = new ArrayList<>();
for (int[] cur : iv) {
    if (!res.isEmpty() && cur[0] <= res.get(res.size() - 1)[1])
        res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
    else res.add(cur);
}
return res.toArray(new int[0][]);
```
<details><summary>JavaScript / Python</summary>

```js
iv.sort((a, b) => a[0] - b[0]);
const res = [];
for (const [s, e] of iv) {
  if (res.length && s <= res[res.length - 1][1]) res[res.length - 1][1] = Math.max(res[res.length - 1][1], e);
  else res.push([s, e]);
}
```
```python
iv.sort()
res = []
for s, e in iv:
    if res and s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)
    else: res.append([s, e])
```
</details>

**Insert Interval** (input already sorted): three phases: copy intervals ending before the new one, merge everything overlapping into it, copy the rest. O(n).

## 3. Pattern B · Keep the most / remove the fewest (sort by end)
Non-overlapping Intervals, Minimum Arrows: the interval that **ends first** leaves the most room for the rest (exchange argument, see [Greedy](../15-greedy/README.md)).
```java
Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));
int end = Integer.MIN_VALUE, removed = 0;
for (int[] x : iv) {
    if (x[0] >= end) end = x[1];      // keep it
    else removed++;                   // overlaps the one we kept → remove
}
```

## 4. Pattern C · How many overlap at once? (sweep line / heap)

```text
meetings: [0,30] [5,10] [15,20]
time →   0    5    10   15   20        30
room 1   |------------------------------|
room 2        |----|    |----|            ← room 2 is reused after [5,10] ends
answer: 2 rooms
```
* **Min-heap of end times:** sort by start; if the earliest-ending room is free (`heap.peek() <= start`), reuse it (poll), then push the new end. Max heap size = rooms.
▶ [Meeting Rooms II step by step](https://kirothanh.github.io/dsa-practice/viz.html?id=meeting-rooms)
* **Two sorted arrays / events:** `+1` at each start, `-1` at each end; sweep in time order (process ends before starts at the same time when touching is allowed).
* **Difference array:** when coordinates are small (Car Pooling): `diff[start] += k; diff[end] -= k`, then a prefix sum gives the load at each point.

## 5. Pattern D · Two sorted lists
Interval List Intersections: two pointers; intersect `[max(starts), min(ends)]`; advance whichever interval ends first.

## 6. Pattern E · Offline queries
Minimum Interval to Include Each Query: sort intervals by start **and** queries by value; push intervals that have started into a min-heap by size,
pop those that already ended; the heap top answers the query. Remember original query indices.

## 7. How to recognize it
* Input is a list of `[start, end]` pairs, meetings, bookings, balloons, ranges.
* "Merge", "overlap", "free time", "rooms", "arrows", "minimum to remove".

## 8. Pitfalls
* Sorting with `a[0] - b[0]` can overflow for values near ±2³¹: use `Integer.compare`.
* Mutating the input intervals while merging is fine in LeetCode, but be aware of it.
* Choosing `<` vs `<=` for touching intervals.
* Returning `List<int[]>` as `int[][]`: `res.toArray(new int[0][])`.

## 9. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| sort by start | `Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]))` | `iv.sort((a, b) => a[0] - b[0])` | `iv.sort()` (lists compare element-wise) |
| sort by end | `Integer.compare(a[1], b[1])` | `a[1] - b[1]` | `iv.sort(key=lambda x: x[1])` |
| last element | `res.get(res.size() - 1)` | `res[res.length - 1]` / `res.at(-1)` | `res[-1]` |
| min-heap of ends | `PriorityQueue<Integer>` | `MinHeap` ([CHEATSHEET](../../CHEATSHEET.md)) | `heapq` |
| sorted map (calendar) | `TreeMap.floorEntry / ceilingEntry` | sorted array + binary search | `bisect` on a sorted list |

## 10. Study order
Meeting Rooms → **Merge Intervals** → Insert Interval → Summary Ranges → **Non-overlapping Intervals** → Minimum Number of Arrows →
Interval List Intersections → **Meeting Rooms II** → Car Pooling → Minimum Interval to Include Each Query.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 57 | [Insert Interval](https://leetcode.com/problems/insert-interval/) | 🟡 Medium | ⭐ | [💡](HINTS.md#57) | [stub](practice/0057-insert-interval/) |  |
| 56 | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | 🟡 Medium | ⭐ | [💡](HINTS.md#56) | [stub](practice/0056-merge-intervals/) | [✅ Java · JS · Python](solved/0056-merge-intervals/) |
| 435 | [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | 🟡 Medium | ⭐ | [💡](HINTS.md#435) | [stub](practice/0435-non-overlapping-intervals/) | [✅ Java · JS · Python](solved/0435-non-overlapping-intervals/) |
| 252 | [Meeting Rooms](https://leetcode.com/problems/meeting-rooms/) 🔒 <sub>premium, free on [LintCode 920](https://www.lintcode.com/problem/920/)</sub> | 🟢 Easy | ⭐ | [💡](HINTS.md#252) | [stub](practice/0252-meeting-rooms/) |  |
| 253 | [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) 🔒 <sub>premium, free on [LintCode 919](https://www.lintcode.com/problem/919/)</sub> | 🟡 Medium | ⭐ | [💡](HINTS.md#253) | [stub](practice/0253-meeting-rooms-ii/) |  |
| 1851 | [Minimum Interval to Include Each Query](https://leetcode.com/problems/minimum-interval-to-include-each-query/) | 🔴 Hard | ⭐ | [💡](HINTS.md#1851) | [stub](practice/1851-minimum-interval-to-include-each-query/) |  |
| 228 | [Summary Ranges](https://leetcode.com/problems/summary-ranges/) | 🟢 Easy | ➕ | [💡](HINTS.md#228) | [stub](practice/0228-summary-ranges/) |  |
| 452 | [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) | 🟡 Medium | ➕ | [💡](HINTS.md#452) | [stub](practice/0452-minimum-number-of-arrows-to-burst-balloons/) |  |
| 986 | [Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/) | 🟡 Medium | ➕ | [💡](HINTS.md#986) | [stub](practice/0986-interval-list-intersections/) |  |
| 1288 | [Remove Covered Intervals](https://leetcode.com/problems/remove-covered-intervals/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1288) | [stub](practice/1288-remove-covered-intervals/) |  |
| 729 | [My Calendar I](https://leetcode.com/problems/my-calendar-i/) | 🟡 Medium | 🎁 | [💡](HINTS.md#729) | [stub](practice/0729-my-calendar-i/) |  |
| 1094 | [Car Pooling](https://leetcode.com/problems/car-pooling/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1094) | [stub](practice/1094-car-pooling/) |  |
| 352 | [Data Stream as Disjoint Intervals](https://leetcode.com/problems/data-stream-as-disjoint-intervals/) | 🔴 Hard | 🎁 | [💡](HINTS.md#352) | [stub](practice/0352-data-stream-as-disjoint-intervals/) |  |

**13 problems**: ⭐ NeetCode 150 (6) · ➕ core extra (3) · 🎁 bonus (4). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
