# 5 · Binary Search

[Roadmap](../../README.md) · ← [Stack](../04-stack/README.md) · next → [Linked List](../06-linked-list/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Binary search & lower bound](https://kirothanh.github.io/dsa-practice/viz.html?id=binary-search) · ▶ [Search in a rotated sorted array](https://kirothanh.github.io/dsa-practice/viz.html?id=rotated-search)

**Big idea:** if you can ask a yes/no question whose answers look like `F F F F T T T` (**monotonic**), you can find the boundary
by halving the search space each step: **O(log n)**. That works on sorted arrays, and just as well on an **answer range** (speeds, capacities, days).

---

## 1. Halving

```text
target = 15
 [-1, 0, 3, 5, 9, 12, 15, 21, 30]
  lo          mid             hi      a[mid]=9 < 15  → drop left half
                  lo  mid     hi      a[mid]=15      → found
n = 1,000,000 → at most 20 comparisons
```
▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=binary-search)

## 2. Two templates (pick one and use it everywhere)

### Template 1 · Exact match, closed interval `[lo, hi]`
```java
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;      // avoids (lo + hi) overflow
    if (a[mid] == target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
return -1;
```

### Template 2 · First index where `ok(i)` is true (lower bound), half-open `[lo, hi)`
```text
ok(i):  F  F  F  F  T  T  T
                    ↑ answer = first T
```
```java
int lo = 0, hi = n;                    // answer may be n ("none")
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;             // mid could be the answer: keep it
    else lo = mid + 1;                 // mid is F: answer is to the right
}
return lo;
```
<details><summary>JavaScript / Python</summary>

```js
let lo = 0, hi = n;
while (lo < hi) {
  const mid = (lo + hi) >>> 1;         // unsigned shift = floor division, no overflow
  if (ok(mid)) hi = mid; else lo = mid + 1;
}
return lo;
```
```python
lo, hi = 0, n
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid): hi = mid
    else: lo = mid + 1
return lo
# for sorted lists: bisect.bisect_left(a, x) / bisect.bisect_right(a, x)
```
</details>

With `ok(i) = a[i] >= target` this is *lower bound* (Search Insert Position, first occurrence).
With `ok(i) = a[i] > target` it's *upper bound*; `upperBound - 1` = last occurrence.

## 3. Binary search on the answer ⭐

Many "minimize the maximum / find the smallest X such that…" problems have no sorted array at all. The **answer space** is sorted:

```text
Koko Eating Bananas: piles = [3, 6, 7, 11], h = 8 hours. Smallest speed k?

k:          1    2    3    4    5   ...   11
hours(k):  27   15   10    8    8   ...    4
fits ≤ 8?   F    F    F    T    T   ...    T     ← monotonic! first T = 4
```

Recipe:
1. Bounds: `lo` = smallest possible answer, `hi` = largest that surely works.
2. `feasible(x)`: usually a greedy O(n) check.
3. Template 2 → overall **O(n log(range))**.

Same recipe: Capacity to Ship Packages, Split Array Largest Sum, Minimum Days to Make Bouquets, Sqrt(x).

## 4. Rotated sorted arrays
A rotated sorted array is two sorted runs. Around any `mid`, **one half is fully sorted**: check whether the target is inside that half's range.

```text
[15, 18, 22, 30, 2, 4, 7, 9, 12]     target 4
 lo          mid              hi     a[lo]=15 <= a[mid]=2? no → right half [2..12] is sorted
                                     is 4 in (2, 12]? yes → lo = mid + 1 ...
```
▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=rotated-search)

Find Minimum in Rotated Sorted Array: compare `a[mid]` with `a[hi]`. If bigger, the drop (minimum) is to the right.

## 5. Other shapes
* **2-D matrix** sorted row-major → treat as a 1-D array: `row = k / cols, col = k % cols`.
* **Peak finding** → compare `a[mid]` with `a[mid+1]`: walk uphill.
* **Median of two sorted arrays** → binary search the *partition* of the smaller array (hard, but the same "find the boundary" idea).

## 6. How to recognize it
* Sorted input + "find", "first/last position", "insert position", "closest".
* "Minimum possible maximum", "smallest speed/capacity/days such that…", constraints up to 10⁹ → binary search on the answer.
* O(log n) required.

## 7. Pitfalls
* `mid = (lo + hi) / 2` overflows in Java when `lo + hi > 2³¹ − 1`: use `lo + (hi - lo) / 2`.
* Infinite loops: with `lo < hi` and `hi = mid`, `mid` must round **down**; if you write `lo = mid` you need `mid = lo + (hi - lo + 1) / 2`.
* Mixing templates (`lo <= hi` with `hi = mid`) → infinite loop. Stick to one template per problem.
* Feasibility checks that overflow (`mid * mid`, sum of hours) → use `long`.

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| built-in search | `Arrays.binarySearch(a, x)` (any index of x, or `-(insertion)-1`) | none: write it | `bisect_left(a, x)`, `bisect_right(a, x)` |
| safe mid | `lo + (hi - lo) / 2` | `(lo + hi) >>> 1` or `Math.floor((lo+hi)/2)` | `(lo + hi) // 2` (no overflow in Python) |
| ceil division | `(a + b - 1) / b` | `Math.ceil(a / b)` | `-(-a // b)` or `(a + b - 1) // b` |
| long arithmetic | `long x = (long) a * b;` | numbers are doubles: exact up to 2⁵³ | unlimited ints |
| sorted map floor/ceiling | `TreeMap.floorKey(k)` / `ceilingKey(k)` | none: binary search a sorted array | `bisect` on a sorted list / `sortedcontainers` |

## 9. Study order
**Binary Search** → Search Insert Position (template 2) → First and Last Position → Search a 2D Matrix → **Koko Eating Bananas** (answer space) →
Capacity to Ship → Find Minimum in Rotated → **Search in Rotated** → Time Based Key-Value Store → Median of Two Sorted Arrays.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 704 | [Binary Search](https://leetcode.com/problems/binary-search/) | 🟢 Easy | ⭐ | [💡](HINTS.md#704) | [stub](practice/0704-binary-search/) | [✅ Java · JS · Python](solved/0704-binary-search/) |
| 74 | [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | 🟡 Medium | ⭐ | [💡](HINTS.md#74) | [stub](practice/0074-search-a-2d-matrix/) |  |
| 875 | [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) | 🟡 Medium | ⭐ | [💡](HINTS.md#875) | [stub](practice/0875-koko-eating-bananas/) | [✅ Java · JS · Python](solved/0875-koko-eating-bananas/) |
| 153 | [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) | 🟡 Medium | ⭐ | [💡](HINTS.md#153) | [stub](practice/0153-find-minimum-in-rotated-sorted-array/) |  |
| 33 | [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | 🟡 Medium | ⭐ | [💡](HINTS.md#33) | [stub](practice/0033-search-in-rotated-sorted-array/) | [✅ Java · JS · Python](solved/0033-search-in-rotated-sorted-array/) |
| 981 | [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/) | 🟡 Medium | ⭐ | [💡](HINTS.md#981) | [stub](practice/0981-time-based-key-value-store/) |  |
| 4 | [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) | 🔴 Hard | ⭐ | [💡](HINTS.md#4) | [stub](practice/0004-median-of-two-sorted-arrays/) |  |
| 35 | [Search Insert Position](https://leetcode.com/problems/search-insert-position/) | 🟢 Easy | ➕ | [💡](HINTS.md#35) | [stub](practice/0035-search-insert-position/) |  |
| 374 | [Guess Number Higher or Lower](https://leetcode.com/problems/guess-number-higher-or-lower/) | 🟢 Easy | 🎁 | [💡](HINTS.md#374) | [stub](practice/0374-guess-number-higher-or-lower/) |  |
| 69 | [Sqrt(x)](https://leetcode.com/problems/sqrtx/) | 🟢 Easy | ➕ | [💡](HINTS.md#69) | [stub](practice/0069-sqrtx/) |  |
| 367 | [Valid Perfect Square](https://leetcode.com/problems/valid-perfect-square/) | 🟢 Easy | 🎁 | [💡](HINTS.md#367) | [stub](practice/0367-valid-perfect-square/) |  |
| 34 | [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | 🟡 Medium | ➕ | [💡](HINTS.md#34) | [stub](practice/0034-find-first-and-last-position-of-element-in-sorted-array/) |  |
| 162 | [Find Peak Element](https://leetcode.com/problems/find-peak-element/) | 🟡 Medium | 🎁 | [💡](HINTS.md#162) | [stub](practice/0162-find-peak-element/) |  |
| 1011 | [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) | 🟡 Medium | ➕ | [💡](HINTS.md#1011) | [stub](practice/1011-capacity-to-ship-packages-within-d-days/) |  |
| 81 | [Search in Rotated Sorted Array II](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#81) | [stub](practice/0081-search-in-rotated-sorted-array-ii/) |  |
| 540 | [Single Element in a Sorted Array](https://leetcode.com/problems/single-element-in-a-sorted-array/) | 🟡 Medium | 🎁 | [💡](HINTS.md#540) | [stub](practice/0540-single-element-in-a-sorted-array/) |  |
| 410 | [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) | 🔴 Hard | 🎁 | [💡](HINTS.md#410) | [stub](practice/0410-split-array-largest-sum/) |  |

**17 problems**: ⭐ NeetCode 150 (7) · ➕ core extra (4) · 🎁 bonus (6). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
