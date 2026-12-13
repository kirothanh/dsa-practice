# 3 · Sliding Window

[Roadmap](../../README.md) · ← [Two Pointers](../02-two-pointers/README.md) · next → [Stack](../04-stack/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Longest Substring Without Repeating](https://kirothanh.github.io/dsa-practice/viz.html?id=sliding-window) · ▶ [Minimum Window Substring](https://kirothanh.github.io/dsa-practice/viz.html?id=min-window)

**Big idea:** for questions about a **contiguous** subarray/substring, keep a window `[l, r]` and update its summary
(sum, counts, max…) **incrementally** as the edges move, instead of recomputing every window from scratch.
Each element enters once and leaves once → O(n).

---

## 1. From brute force to a window

```text
"longest substring without repeating characters" in s = "abcabcbb"

brute force: every (i, j) pair, check uniqueness → O(n^2) … O(n^3)

window:      a b c a b c b b
             l   r               "abc" valid, length 3
               l   r             add 'a' → duplicate → shrink: drop s[l]='a' → "bca"
```

Key property that makes it correct: if a window is **invalid**, every bigger window containing it is invalid too
(and if it's valid, every smaller window inside it is valid). That monotonicity is what lets `l` only move forward.

## 2. Two templates

### Template A · Fixed size `k`
Slide by adding `a[r]` and removing `a[r-k]`.

```text
k = 3     [2  1  5] 1  3  2     sum = 8
           2 [1  5  1] 3  2     sum = 8 - 2 + 1 = 7
```
```java
int sum = 0, best = Integer.MIN_VALUE;
for (int r = 0; r < a.length; r++) {
    sum += a[r];
    if (r >= k) sum -= a[r - k];          // element leaving the window
    if (r >= k - 1) best = Math.max(best, sum);
}
```

### Template B · Variable size: grow right, shrink left while invalid
```java
Map<Character, Integer> win = new HashMap<>();
int l = 0, best = 0;
for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r);
    win.merge(c, 1, Integer::sum);                 // 1. add the right element
    while (/* window invalid */ win.get(c) > 1) {  // 2. shrink until valid again
        char d = s.charAt(l++);
        win.merge(d, -1, Integer::sum);
    }
    best = Math.max(best, r - l + 1);              // 3. record (window is valid here)
}
```
<details><summary>JavaScript / Python</summary>

```js
const win = new Map();
let l = 0, best = 0;
for (let r = 0; r < s.length; r++) {
  win.set(s[r], (win.get(s[r]) ?? 0) + 1);
  while (win.get(s[r]) > 1) { win.set(s[l], win.get(s[l]) - 1); l++; }
  best = Math.max(best, r - l + 1);
}
```
```python
from collections import defaultdict
win = defaultdict(int); l = best = 0
for r, c in enumerate(s):
    win[c] += 1
    while win[c] > 1:
        win[s[l]] -= 1; l += 1
    best = max(best, r - l + 1)
```
</details>

▶ [Step through Template B](https://kirothanh.github.io/dsa-practice/viz.html?id=sliding-window)

### Variant · "Minimum window": shrink **while valid**
For "shortest window that satisfies X", flip the loop: expand until valid, then record + shrink **while still valid**.
Track `have` = number of distinct requirements currently met, so checking validity is O(1). ▶ [Minimum Window Substring](https://kirothanh.github.io/dsa-practice/viz.html?id=min-window)

```text
s = ADOBECODEBANC, t = ABC
[ADOBEC]ODEBANC   valid (have 3/3) → record 6, shrink
 A[DOBECODEBA]NC  ... valid again when the second A arrives
 ...         [BANC] ← answer, length 4
```

## 3. Window validity cheat sheet

| Problem | Window state | Invalid when |
|---|---|---|
| Longest substring without repeats | set / count map | new char count > 1 |
| Longest repeating char replacement | counts + `maxFreq` | `len - maxFreq > k` |
| Max consecutive ones III | number of zeros | `zeros > k` |
| Fruit into baskets / ≤ K distinct | count map | `map.size() > K` |
| Minimum size subarray sum (positives) | running sum | (minimum variant) shrink while `sum >= target` |
| Permutation / anagram in string | 26 counts, fixed size | compare counts each step |
| Sliding window maximum | **monotonic deque** | pop front when index leaves |

## 4. Monotonic deque (Sliding Window Maximum)
Keep indices in a deque with **decreasing** values. A smaller element behind a bigger, newer one can never be a maximum again → pop it.

```text
k=3, a = [1, 3, -1, -3, 5, 3, 6, 7]
i=1  push 3 → pops 1          deque values [3]
i=3  [3, -1, -3]  max = 3
i=4  push 5 → pops -3, -1, 3  deque [5]        max = 5
```

## 5. Exactly K = atMost(K) − atMost(K−1)
Counting windows with **exactly** K distinct values is awkward (not monotonic). Counting **at most** K is easy (each `r` adds `r - l + 1` windows),
so subtract. Used in Subarrays with K Different Integers, Count Nice Subarrays, …

## 6. How to recognize it
* "**contiguous** subarray / substring" + "longest / shortest / count / max sum".
* A constraint you can **update incrementally** when one element enters or leaves.
* ⚠ If numbers can be **negative** and you need a sum, a window doesn't work (shrinking might increase the sum): use prefix sums + hash map instead.

## 7. Pitfalls
* Recording the answer **before** the window is valid again.
* Off-by-one in window length: it's `r - l + 1`.
* In "Longest Repeating Character Replacement", `maxFreq` never needs to decrease (a stale max can't produce a longer *valid* answer), which surprises people.
* JS strings: `s[i]` is fine for ASCII; for counts use `s.charCodeAt(i) - 97`.

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| deque | `Deque<Integer> dq = new ArrayDeque<>();` `offerLast`, `pollFirst`, `peekFirst`, `pollLast`, `peekLast` | array: `push` / `pop` back; `shift` is O(n), so use a head index: `dq[head++]` | `from collections import deque`; `append`, `popleft`, `pop`, `dq[0]`, `dq[-1]` |
| char count array | `int[] c = new int[128]; c[s.charAt(i)]++` | `c[s.charCodeAt(i)]++` | `c[ord(s[i])] += 1` or `Counter` |
| compare two count arrays | `Arrays.equals(a, b)` | `a.every((v, i) => v === b[i])` | `a == b` |
| substring | `s.substring(l, r + 1)` | `s.slice(l, r + 1)` | `s[l:r + 1]` |
| ∞ | `Integer.MAX_VALUE` | `Infinity` | `float('inf')` |

## 9. Study order
Best Time to Buy and Sell Stock → Contains Duplicate II (fixed) → **Longest Substring Without Repeating** → Minimum Size Subarray Sum →
Longest Repeating Character Replacement → Permutation in String / Find All Anagrams → **Minimum Window Substring** → Sliding Window Maximum.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 121 | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | 🟢 Easy | ⭐ | [💡](HINTS.md#121) | [stub](practice/0121-best-time-to-buy-and-sell-stock/) |  |
| 3 | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | 🟡 Medium | ⭐ | [💡](HINTS.md#3) | [stub](practice/0003-longest-substring-without-repeating-characters/) | [✅ Java · JS · Python](solved/0003-longest-substring-without-repeating-characters/) |
| 424 | [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | 🟡 Medium | ⭐ | [💡](HINTS.md#424) | [stub](practice/0424-longest-repeating-character-replacement/) |  |
| 567 | [Permutation in String](https://leetcode.com/problems/permutation-in-string/) | 🟡 Medium | ⭐ | [💡](HINTS.md#567) | [stub](practice/0567-permutation-in-string/) |  |
| 76 | [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | 🔴 Hard | ⭐ | [💡](HINTS.md#76) | [stub](practice/0076-minimum-window-substring/) | [✅ Java · JS · Python](solved/0076-minimum-window-substring/) |
| 239 | [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) | 🔴 Hard | ⭐ | [💡](HINTS.md#239) | [stub](practice/0239-sliding-window-maximum/) |  |
| 219 | [Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/) | 🟢 Easy | ➕ | [💡](HINTS.md#219) | [stub](practice/0219-contains-duplicate-ii/) |  |
| 643 | [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | 🟢 Easy | 🎁 | [💡](HINTS.md#643) | [stub](practice/0643-maximum-average-subarray-i/) |  |
| 1343 | [Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1343) | [stub](practice/1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) |  |
| 209 | [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | 🟡 Medium | ➕ | [💡](HINTS.md#209) | [stub](practice/0209-minimum-size-subarray-sum/) |  |
| 438 | [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) | 🟡 Medium | ➕ | [💡](HINTS.md#438) | [stub](practice/0438-find-all-anagrams-in-a-string/) |  |
| 1004 | [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1004) | [stub](practice/1004-max-consecutive-ones-iii/) |  |
| 904 | [Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/) | 🟡 Medium | 🎁 | [💡](HINTS.md#904) | [stub](practice/0904-fruit-into-baskets/) |  |
| 1456 | [Maximum Number of Vowels in a Substring of Given Length](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1456) | [stub](practice/1456-maximum-number-of-vowels-in-a-substring-of-given-length/) |  |
| 1838 | [Frequency of the Most Frequent Element](https://leetcode.com/problems/frequency-of-the-most-frequent-element/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1838) | [stub](practice/1838-frequency-of-the-most-frequent-element/) |  |
| 992 | [Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/) | 🔴 Hard | 🎁 | [💡](HINTS.md#992) | [stub](practice/0992-subarrays-with-k-different-integers/) |  |

**16 problems**: ⭐ NeetCode 150 (6) · ➕ core extra (3) · 🎁 bonus (7). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
