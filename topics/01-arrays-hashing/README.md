# 1 · Arrays & Hashing

[Roadmap](../../README.md) · ← [Foundations](../00-foundations/README.md) · next → [Two Pointers](../02-two-pointers/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Two Sum with a hash map](https://kirothanh.github.io/dsa-practice/viz.html?id=two-sum-hashmap) · ▶ [Prefix sums & product except self](https://kirothanh.github.io/dsa-practice/viz.html?id=prefix-sum)

**Big idea:** spend memory to save time. A hash map answers "have I seen X?" in **O(1)**, turning many O(n²) "check every pair" solutions into a single O(n) pass.

---

## 1. Arrays: what is fast and what is slow

An array is one contiguous block of memory, so element `i` lives at `start + i × size`. That's why indexing is O(1).

```text
index:    0    1    2    3    4
        ┌────┬────┬────┬────┬────┐
nums =  │ 3  │ 8  │ 11 │ 2  │ 7  │      nums[3] → jump straight to slot 3: O(1)
        └────┴────┴────┴────┴────┘
insert at index 1 → shift 8, 11, 2, 7 one slot to the right: O(n)
```

| Operation | Array / dynamic array | Hash map / set |
|---|---|---|
| read `a[i]` | O(1) | (no index) |
| search value | O(n) (O(log n) if sorted) | **O(1)** average |
| append at end | amortised O(1) | **O(1)** insert |
| insert / delete in the middle | O(n) | **O(1)** delete |
| keeps order? | yes | no (use `LinkedHashMap` / JS `Map` for insertion order) |

## 2. Hashing: how a hash map gets O(1)

```text
key "cat" ──hash()──▶ 1739281 % 8 = 1 ──▶ bucket 1
                                             │
buckets:  0: []                              ▼
          1: [("cat", 4)] → [("act", 9)]    ← collision: two keys share a bucket (chaining)
          2: []
          ...
```

* `hash(key)` turns a key into a number, `% capacity` picks a bucket.
* Collisions are handled by a small list per bucket. With a good hash and resizing (when the table is ~75% full) buckets stay tiny,
  so get/put are **O(1) on average** (worst case O(n) if everything collides; it never matters in interviews).
* Keys must be **immutable / hashable**: in Java use `String`, `Integer`, `List.of(...)`; in Python tuples, not lists; in JS `Map` keys are compared by reference for objects, so encode arrays as strings: `key = arr.join(",")`.

## 3. The patterns

### Pattern A · "Seen before?" (hash set / hash map lookup)
Ask while scanning: *has the value I need already appeared?* Classic: Two Sum. ▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=two-sum-hashmap)

```text
target = 9         seen (value → index)
i=0  x=3  need 6   {}            → not found, store 3→0
i=1  x=8  need 1   {3:0}         → not found, store 8→1
i=2  x=11 need -2  {3:0,8:1}     → not found, store 11→2
i=3  x=2  need 7   {...,11:2}    → not found, store 2→3
i=4  x=7  need 2   {...,2:3}     → FOUND at 3 → answer [3, 4]
```

```java
// Java
Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (seen.containsKey(need)) return new int[]{seen.get(need), i};
    seen.put(nums[i], i);
}
```
<details><summary>JavaScript / Python</summary>

```js
const seen = new Map();
for (let i = 0; i < nums.length; i++) {
  const need = target - nums[i];
  if (seen.has(need)) return [seen.get(need), i];
  seen.set(nums[i], i);
}
```
```python
seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i
```
</details>

### Pattern B · Counting / frequency map
Anagrams, majority, top-k. When the alphabet is small (26 lowercase letters), an `int[26]` is faster than a map.

```text
"anagram" → a:3 n:1 g:1 r:1 m:1        "nagaram" → same counts → anagrams ✔
count[c - 'a']++ for s, count[c - 'a']-- for t, then every slot must be 0
```

### Pattern C · Canonical key (group things that are "the same")
Group Anagrams: map every word to a key that is identical for all its anagrams: the **sorted word** (`"eat" → "aet"`) or the
**count signature** (`"1#0#0#...#1"`), then `Map<key, List<String>>`.

### Pattern D · Prefix sums
`pre[i]` = sum of the first `i` elements. Any subarray sum becomes a subtraction. ▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=prefix-sum)

```text
nums =      [ 1,  2,  3,  4,  5 ]
pre  =  [ 0,  1,  3,  6, 10, 15 ]
sum(1..3) = pre[4] - pre[1] = 10 - 1 = 9   (2 + 3 + 4)
```

**Prefix sum + hash map** (Subarray Sum Equals K) is a very common combo: a subarray `(i, j]` sums to `k` iff `pre[j] - pre[i] = k`,
so count how many earlier prefixes equal `pre[j] - k`. Always seed the map with `{0: 1}` (the empty prefix).

### Pattern E · Prefix/suffix products (or "left pass + right pass")
Product of Array Except Self: `answer[i] = left[i] × right[i]`. Fill `answer` with left products, then sweep from the right with a running suffix.

### Pattern F · Bucket sort
When values are bounded by `n` (frequencies are ≤ n!), make `buckets[0..n]` instead of sorting. Top K Frequent in O(n).

### Pattern G · Use the array as its own hash map
Values in `1..n` can mark index `v-1` (negate it or swap it into place). O(1) extra space: Disappeared Numbers, First Missing Positive.

## 4. How to recognize it

| The problem says… | Think |
|---|---|
| "find a pair / complement", "has duplicate", "seen before" | hash set / map |
| "anagram", "frequency", "most common", "majority" | counting array / map |
| "group by …" | canonical key → `Map<key, list>` |
| "subarray sum equals / divisible by" | prefix sum + hash map of prefixes |
| "range sum queries", many queries | prefix sum array |
| "without division", "except self" | prefix + suffix passes |
| values in range `1..n`, O(1) space | index marking / cyclic sort |

## 5. Pitfalls
* **Check before insert** in Two Sum, otherwise `x + x = target` matches itself.
* `Map.get` on a missing key: Java returns `null` (unboxing to `int` throws NPE!), so use `getOrDefault`. JS returns `undefined`, Python raises `KeyError` (use `dict.get` or `defaultdict`).
* Integer overflow on sums/products in Java: use `long`.
* Don't use a mutable array as a map key (Java arrays use identity hash). Use `String` or `List`.
* Sorting changes indices: if you must return indices, store `(value, index)` pairs first.

## 6. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| hash map | `Map<K,V> m = new HashMap<>();` | `const m = new Map();` | `m = {}` |
| get with default | `m.getOrDefault(k, 0)` | `m.get(k) ?? 0` | `m.get(k, 0)` |
| increment count | `m.merge(k, 1, Integer::sum)` | `m.set(k, (m.get(k) ?? 0) + 1)` | `cnt[k] += 1` (`defaultdict(int)` / `Counter`) |
| contains key | `m.containsKey(k)` | `m.has(k)` | `k in m` |
| hash set | `Set<Integer> s = new HashSet<>();` `s.add(x)` `s.contains(x)` | `const s = new Set();` `s.add(x)` `s.has(x)` | `s = set()` `s.add(x)` `x in s` |
| group into lists | `m.computeIfAbsent(k, z -> new ArrayList<>()).add(v)` | `if (!m.has(k)) m.set(k, []); m.get(k).push(v)` | `g = defaultdict(list); g[k].append(v)` |
| 26-letter count | `int[] c = new int[26]; c[ch - 'a']++` | `const c = new Array(26).fill(0); c[ch.charCodeAt(0) - 97]++` | `c = [0]*26; c[ord(ch) - 97] += 1` |
| sorted string key | `char[] a = s.toCharArray(); Arrays.sort(a); new String(a)` | `[...s].sort().join("")` | `"".join(sorted(s))` |
| iterate entries | `for (var e : m.entrySet()) e.getKey(), e.getValue()` | `for (const [k, v] of m)` | `for k, v in m.items():` |

## 7. Study order
1. Contains Duplicate → Valid Anagram → **Two Sum** (the three faces of hashing: set, count, map).
2. **Group Anagrams** (canonical key) → Top K Frequent (bucket sort).
3. **Product of Array Except Self** + Find Pivot Index (prefix/suffix thinking).
4. Subarray Sum Equals K (prefix sum + map: a must-know combo).
5. Longest Consecutive Sequence (set + "only start at the beginning of a run").

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 217 | [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | 🟢 Easy | ⭐ | [💡](HINTS.md#217) | [stub](practice/0217-contains-duplicate/) |  |
| 242 | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | 🟢 Easy | ⭐ | [💡](HINTS.md#242) | [stub](practice/0242-valid-anagram/) |  |
| 1 | [Two Sum](https://leetcode.com/problems/two-sum/) | 🟢 Easy | ⭐ | [💡](HINTS.md#1) | [stub](practice/0001-two-sum/) | [✅ Java · JS · Python](solved/0001-two-sum/) |
| 49 | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | 🟡 Medium | ⭐ | [💡](HINTS.md#49) | [stub](practice/0049-group-anagrams/) | [✅ Java · JS · Python](solved/0049-group-anagrams/) |
| 347 | [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) | 🟡 Medium | ⭐ | [💡](HINTS.md#347) | [stub](practice/0347-top-k-frequent-elements/) |  |
| 271 | [Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) 🔒 <sub>premium, free on [LintCode 659](https://www.lintcode.com/problem/659/)</sub> | 🟡 Medium | ⭐ | [💡](HINTS.md#271) | [stub](practice/0271-encode-and-decode-strings/) |  |
| 238 | [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | 🟡 Medium | ⭐ | [💡](HINTS.md#238) | [stub](practice/0238-product-of-array-except-self/) | [✅ Java · JS · Python](solved/0238-product-of-array-except-self/) |
| 36 | [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | 🟡 Medium | ⭐ | [💡](HINTS.md#36) | [stub](practice/0036-valid-sudoku/) |  |
| 128 | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | 🟡 Medium | ⭐ | [💡](HINTS.md#128) | [stub](practice/0128-longest-consecutive-sequence/) |  |
| 14 | [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) | 🟢 Easy | 🎁 | [💡](HINTS.md#14) | [stub](practice/0014-longest-common-prefix/) |  |
| 205 | [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/) | 🟢 Easy | 🎁 | [💡](HINTS.md#205) | [stub](practice/0205-isomorphic-strings/) |  |
| 169 | [Majority Element](https://leetcode.com/problems/majority-element/) | 🟢 Easy | ➕ | [💡](HINTS.md#169) | [stub](practice/0169-majority-element/) |  |
| 724 | [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | 🟢 Easy | ➕ | [💡](HINTS.md#724) | [stub](practice/0724-find-pivot-index/) |  |
| 303 | [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | 🟢 Easy | 🎁 | [💡](HINTS.md#303) | [stub](practice/0303-range-sum-query-immutable/) |  |
| 448 | [Find All Numbers Disappeared in an Array](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) | 🟢 Easy | 🎁 | [💡](HINTS.md#448) | [stub](practice/0448-find-all-numbers-disappeared-in-an-array/) |  |
| 706 | [Design HashMap](https://leetcode.com/problems/design-hashmap/) | 🟢 Easy | 🎁 | [💡](HINTS.md#706) | [stub](practice/0706-design-hashmap/) |  |
| 75 | [Sort Colors](https://leetcode.com/problems/sort-colors/) | 🟡 Medium | ➕ | [💡](HINTS.md#75) | [stub](practice/0075-sort-colors/) |  |
| 560 | [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | 🟡 Medium | ➕ | [💡](HINTS.md#560) | [stub](practice/0560-subarray-sum-equals-k/) |  |
| 523 | [Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/) | 🟡 Medium | 🎁 | [💡](HINTS.md#523) | [stub](practice/0523-continuous-subarray-sum/) |  |
| 380 | [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) | 🟡 Medium | 🎁 | [💡](HINTS.md#380) | [stub](practice/0380-insert-delete-getrandom-o1/) |  |
| 304 | [Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) | 🟡 Medium | 🎁 | [💡](HINTS.md#304) | [stub](practice/0304-range-sum-query-2d-immutable/) |  |
| 41 | [First Missing Positive](https://leetcode.com/problems/first-missing-positive/) | 🔴 Hard | 🎁 | [💡](HINTS.md#41) | [stub](practice/0041-first-missing-positive/) |  |

**22 problems**: ⭐ NeetCode 150 (9) · ➕ core extra (4) · 🎁 bonus (9). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
