# 2 · Two Pointers

[Roadmap](../../README.md) · ← [Arrays & Hashing](../01-arrays-hashing/README.md) · next → [Sliding Window](../03-sliding-window/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Opposite-end pointers (Two Sum II / Container)](https://kirothanh.github.io/dsa-practice/viz.html?id=two-pointers) · ▶ [Trapping Rain Water](https://kirothanh.github.io/dsa-practice/viz.html?id=trapping-rain-water)

**Big idea:** two indices move through the data under a rule that **safely throws away candidates** at every step,
so an O(n²) "check all pairs" search becomes a single O(n) sweep, usually with O(1) extra space.

---

## 1. Why it works: discarding candidates

Two Sum II on a **sorted** array. Picture every pair `(l, r)` as a cell in a grid; brute force checks all of them.

```text
sorted a = [1, 3, 4, 6, 8, 11, 15], target = 14

 l=0  r=6:  1 + 15 = 16 > 14  → 15 is too big even with the SMALLEST partner → discard r   (r--)
 l=0  r=5:  1 + 11 = 12 < 14  → 1 is too small even with the BIGGEST partner → discard l   (l++)
 l=1  r=5:  3 + 11 = 14 ✔
```

Each step eliminates a whole row or column of the pair grid, so at most `n` steps. ▶ [step through it](https://kirothanh.github.io/dsa-practice/viz.html?id=two-pointers)

## 2. The three shapes

### Shape A · Opposite ends, moving inward
```text
 l →                      ← r
[ 1 | 3 | 4 | 6 | 8 | 11 | 15 ]
```
Used when the input is **sorted** (or the answer depends on the two ends: palindromes, container walls).

```java
int l = 0, r = a.length - 1;
while (l < r) {
    int sum = a[l] + a[r];
    if (sum == target) return new int[]{l + 1, r + 1};
    if (sum < target) l++; else r--;
}
```
<details><summary>JavaScript / Python</summary>

```js
let l = 0, r = a.length - 1;
while (l < r) {
  const sum = a[l] + a[r];
  if (sum === target) return [l + 1, r + 1];
  if (sum < target) l++; else r--;
}
```
```python
l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target: return [l + 1, r + 1]
    if s < target: l += 1
    else: r -= 1
```
</details>

### Shape B · Same direction: slow (writer) / fast (reader)
`fast` reads every element, `slow` marks where the next "kept" element is written. In-place filtering in O(1) space.

```text
Move Zeroes: [0, 1, 0, 3, 12]
 slow=0 fast=1: a[1]=1 ≠ 0 → swap(a[0], a[1]) → [1, 0, 0, 3, 12], slow=1
 slow=1 fast=3: a[3]=3     → swap(a[1], a[3]) → [1, 3, 0, 0, 12], slow=2
 slow=2 fast=4: a[4]=12    → swap             → [1, 3, 12, 0, 0]
```

```java
int slow = 0;
for (int fast = 0; fast < a.length; fast++)
    if (a[fast] != 0) { int t = a[slow]; a[slow] = a[fast]; a[fast] = t; slow++; }
```

### Shape C · Two arrays, one pointer each
Merging two sorted arrays (Merge Sorted Array: fill from the **back** so you never overwrite unread values), intersections, "is subsequence".

## 3. k-Sum: sort + fix + two pointers

3Sum = for every `i`, run Two Sum II on `i+1 .. n-1` with target `-a[i]`. O(n²) total; generalises to 4Sum (two fixed indices).

```text
sorted: [-4, -1, -1, 0, 1, 2]
 i=0 (-4): need 4 from [-1,-1,0,1,2] → none
 i=1 (-1): need 1 → (-1, 2) ✔, (0, 1) ✔
 i=2 (-1): same value as i=1 → SKIP (avoids duplicate triplets)
```

**Duplicate skipping** is the hard part: skip equal values for the fixed index (`if i > 0 && a[i] == a[i-1] continue`) and, after a hit,
move `l` past equal values (`while l < r && a[l] == a[l-1] l++`).

## 4. Container With Most Water & Trapping Rain Water

```text
height: 1 8 6 2 5 4 8 3 7          area(l, r) = (r - l) × min(h[l], h[r])
        l               r
        └── shorter wall limits the area. Moving the TALLER wall inward
            can only shrink the width without raising the min → useless.
            So always move the shorter wall.
```

**Trapping Rain Water**: water above bar `i` = `min(maxLeft, maxRight) − h[i]`. With two pointers, whichever side has the smaller
max is already "decided": if `h[l] < h[r]`, there is a wall at least `h[l]` high on the right, so the water at `l` depends only on `leftMax`.
▶ [watch the water fill](https://kirothanh.github.io/dsa-practice/viz.html?id=trapping-rain-water)

```text
          █
      █   ██ █
  █ ≈≈█ ≈ ██████       ≈ = trapped water
 _█_██_█_██████_
```

## 5. How to recognize it

| Signal | Shape |
|---|---|
| sorted array + find a pair/triplet with a sum | opposite ends (+ fix one for k-Sum) |
| palindrome, reverse, compare both ends | opposite ends |
| "in place", "O(1) extra space", remove / move / dedupe | slow / fast writer |
| two sorted arrays / lists | one pointer per array |
| maximize area between two lines | opposite ends, move the shorter side |

## 6. Pitfalls
* Two Sum II and 3Sum need **sorted** input: sort first (O(n log n)) if allowed, and remember sorting loses original indices.
* `while (l < r)` vs `l <= r`: for pairs you need two *different* elements, so `<`.
* Forgetting to move a pointer after a match → infinite loop.
* 4Sum in Java: `a[i] + a[j] + a[l] + a[r]` can overflow `int`, so cast to `long`.

## 7. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| sort numbers ascending | `Arrays.sort(a)` | `a.sort((x, y) => x - y)` ⚠ default sort is by **string** | `a.sort()` |
| swap | `int t=a[i]; a[i]=a[j]; a[j]=t;` | `[a[i], a[j]] = [a[j], a[i]]` | `a[i], a[j] = a[j], a[i]` |
| char at / lowercase | `Character.toLowerCase(s.charAt(i))` | `s[i].toLowerCase()` | `s[i].lower()` |
| is letter or digit | `Character.isLetterOrDigit(c)` | `/[a-z0-9]/i.test(c)` | `c.isalnum()` |
| reverse in place | loop with two pointers | `a.reverse()` | `a.reverse()` / `a[::-1]` (copy) |
| list of triplets | `List<List<Integer>> res; res.add(List.of(x, y, z))` | `res.push([x, y, z])` | `res.append([x, y, z])` |

## 8. Study order
Valid Palindrome → **Two Sum II** → Move Zeroes / Merge Sorted Array (slow-fast & back-fill) → **3Sum** → **Container With Most Water** → Boats to Save People → Trapping Rain Water.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 125 | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | 🟢 Easy | ⭐ | [💡](HINTS.md#125) | [stub](practice/0125-valid-palindrome/) |  |
| 167 | [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | 🟡 Medium | ⭐ | [💡](HINTS.md#167) | [stub](practice/0167-two-sum-ii-input-array-is-sorted/) | [✅ Java · JS · Python](solved/0167-two-sum-ii-input-array-is-sorted/) |
| 15 | [3Sum](https://leetcode.com/problems/3sum/) | 🟡 Medium | ⭐ | [💡](HINTS.md#15) | [stub](practice/0015-3sum/) | [✅ Java · JS · Python](solved/0015-3sum/) |
| 11 | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | 🟡 Medium | ⭐ | [💡](HINTS.md#11) | [stub](practice/0011-container-with-most-water/) | [✅ Java · JS · Python](solved/0011-container-with-most-water/) |
| 42 | [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | 🔴 Hard | ⭐ | [💡](HINTS.md#42) | [stub](practice/0042-trapping-rain-water/) |  |
| 680 | [Valid Palindrome II](https://leetcode.com/problems/valid-palindrome-ii/) | 🟢 Easy | ➕ | [💡](HINTS.md#680) | [stub](practice/0680-valid-palindrome-ii/) |  |
| 344 | [Reverse String](https://leetcode.com/problems/reverse-string/) | 🟢 Easy | 🎁 | [💡](HINTS.md#344) | [stub](practice/0344-reverse-string/) |  |
| 88 | [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | 🟢 Easy | ➕ | [💡](HINTS.md#88) | [stub](practice/0088-merge-sorted-array/) |  |
| 283 | [Move Zeroes](https://leetcode.com/problems/move-zeroes/) | 🟢 Easy | ➕ | [💡](HINTS.md#283) | [stub](practice/0283-move-zeroes/) |  |
| 26 | [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | 🟢 Easy | 🎁 | [💡](HINTS.md#26) | [stub](practice/0026-remove-duplicates-from-sorted-array/) |  |
| 977 | [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | 🟢 Easy | 🎁 | [💡](HINTS.md#977) | [stub](practice/0977-squares-of-a-sorted-array/) |  |
| 881 | [Boats to Save People](https://leetcode.com/problems/boats-to-save-people/) | 🟡 Medium | ➕ | [💡](HINTS.md#881) | [stub](practice/0881-boats-to-save-people/) |  |
| 18 | [4Sum](https://leetcode.com/problems/4sum/) | 🟡 Medium | 🎁 | [💡](HINTS.md#18) | [stub](practice/0018-4sum/) |  |
| 189 | [Rotate Array](https://leetcode.com/problems/rotate-array/) | 🟡 Medium | 🎁 | [💡](HINTS.md#189) | [stub](practice/0189-rotate-array/) |  |
| 80 | [Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#80) | [stub](practice/0080-remove-duplicates-from-sorted-array-ii/) |  |
| 16 | [3Sum Closest](https://leetcode.com/problems/3sum-closest/) | 🟡 Medium | 🎁 | [💡](HINTS.md#16) | [stub](practice/0016-3sum-closest/) |  |

**16 problems**: ⭐ NeetCode 150 (5) · ➕ core extra (4) · 🎁 bonus (7). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
