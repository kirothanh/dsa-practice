# 15 · Greedy

[Roadmap](../../README.md) · ← [2-D DP](../14-2d-dp/README.md) · next → [Intervals](../16-intervals/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Kadane's algorithm](https://kirothanh.github.io/dsa-practice/viz.html?id=kadane) · ▶ [Jump Game: farthest reach](https://kirothanh.github.io/dsa-practice/viz.html?id=jump-game)

**Big idea:** make the choice that looks best **right now** and never undo it. Greedy algorithms are short and fast (often O(n) or O(n log n)),
but they're only correct when you can argue that the local choice never blocks the optimal answer.

---

## 1. Greedy vs DP

```text
Coin Change, coins [1, 3, 4], amount 6
greedy (largest coin first): 4 + 1 + 1 = 3 coins   ✗
optimal (DP):                3 + 3     = 2 coins   ✓
```
DP explores all choices (with memo); greedy commits to one. When a greedy rule *is* provably safe, it's usually much simpler.

## 2. How to convince yourself a greedy rule is right
* **Exchange argument:** take any optimal solution that differs from greedy's first choice; show you can swap in greedy's choice without making it worse.
  (Non-overlapping Intervals: the interval that **ends earliest** leaves the most room. Swapping it in never hurts.)
* **Stays ahead:** after every step, greedy's partial result is at least as good as any other's (Jump Game: farthest reach so far).
* **Try to break it:** spend 2 minutes searching for a counterexample with tiny inputs. If you find one → DP.

## 3. Classic greedy patterns

### Kadane: drop a negative prefix
```text
nums:  -2   1  -3   4  -1   2   1  -5   4
cur:   -2   1  -2   4   3   5   6   1   5      cur = max(x, cur + x)
best:  -2   1   1   4   4   5   6   6   6      → answer 6 ([4, -1, 2, 1])
```
A running sum that went negative can only make whatever follows smaller, so restart.
▶ [Step through Kadane](https://kirothanh.github.io/dsa-practice/viz.html?id=kadane)

```java
int cur = 0, best = Integer.MIN_VALUE;
for (int x : nums) {
    cur = Math.max(x, cur + x);
    best = Math.max(best, cur);
}
```
<details><summary>JavaScript / Python</summary>

```js
let cur = 0, best = -Infinity;
for (const x of nums) { cur = Math.max(x, cur + x); best = Math.max(best, cur); }
```
```python
cur, best = 0, float('-inf')
for x in nums:
    cur = max(x, cur + x); best = max(best, cur)
```
</details>

### Farthest reach (Jump Game I & II)
```text
nums = [2, 3, 1, 1, 4]
i=0: far = 2      i=1: far = 4 ≥ last index → reachable ✓
Jump Game II = BFS over index windows: [0] → [1..2] → [3..4]: 2 jumps
```
▶ [Visualize both versions](https://kirothanh.github.io/dsa-practice/viz.html?id=jump-game)

### Running balance with restart (Gas Station)
If total gas ≥ total cost, a start exists. Scan; whenever the tank goes negative at `i`, no station between the current start and `i` can work → start at `i + 1`.

### Sort, then sweep
Sorting often *creates* the greedy order: Assign Cookies (smallest cookie that fits), Boats to Save People (heaviest with lightest), Hand of Straights (smallest card must start a group).
See also [Intervals](../16-intervals/README.md): sort by end, keep the earliest finisher.

### Range of possibilities
Valid Parenthesis String: track `[lo, hi]`, the min and max number of open brackets possible. `*` widens the range.
Fail if `hi < 0`; clamp `lo` at 0; valid if `lo == 0` at the end.

### Last occurrence (Partition Labels)
A part must extend at least to the last occurrence of every char inside it: keep `end = max(end, last[c])`, cut when `i == end`.

## 4. How to recognize it
* "Minimum number of …", "maximum number of …" with a natural ordering (by end time, by size, by position).
* "Can you reach / complete …?"
* Large n (10⁵) where O(n²) DP would be too slow, and a simple local rule seems to work.

## 5. Pitfalls
* Applying greedy without checking a counterexample (Coin Change, 0/1 knapsack).
* Kadane on an all-negative array: initialise `best` to `-∞` (or `nums[0]`), not 0.
* Sorting by the wrong key (start vs end) in interval problems.
* Overflow on sums of prices/gas in Java: `long` when values can be large.

## 6. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| sort ints | `Arrays.sort(a)` | `a.sort((x, y) => x - y)` | `a.sort()` |
| sort 2-D by column | `Arrays.sort(a, (x, y) -> Integer.compare(x[1], y[1]))` | `a.sort((x, y) => x[1] - y[1])` | `a.sort(key=lambda x: x[1])` |
| ordered counts | `TreeMap<Integer,Integer>` (`firstKey`, `merge`) | sort the unique keys | `Counter` + `sorted(cnt)` |
| last index of each char | `int[] last = new int[26]; last[s.charAt(i)-'a'] = i` | `last[s.charCodeAt(i) - 97] = i` | `last = {c: i for i, c in enumerate(s)}` |
| -∞ | `Integer.MIN_VALUE` | `-Infinity` | `float('-inf')` |

## 7. Study order
**Maximum Subarray** → Best Time to Buy and Sell Stock II → Assign Cookies / Lemonade Change → **Jump Game** → Jump Game II → Gas Station →
Partition Labels → Hand of Straights → Merge Triplets → Valid Parenthesis String → Candy.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 53 | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | 🟡 Medium | ⭐ | [💡](HINTS.md#53) | [stub](practice/0053-maximum-subarray/) | [✅ Java · JS · Python](solved/0053-maximum-subarray/) |
| 55 | [Jump Game](https://leetcode.com/problems/jump-game/) | 🟡 Medium | ⭐ | [💡](HINTS.md#55) | [stub](practice/0055-jump-game/) | [✅ Java · JS · Python](solved/0055-jump-game/) |
| 45 | [Jump Game II](https://leetcode.com/problems/jump-game-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#45) | [stub](practice/0045-jump-game-ii/) |  |
| 134 | [Gas Station](https://leetcode.com/problems/gas-station/) | 🟡 Medium | ⭐ | [💡](HINTS.md#134) | [stub](practice/0134-gas-station/) |  |
| 846 | [Hand of Straights](https://leetcode.com/problems/hand-of-straights/) | 🟡 Medium | ⭐ | [💡](HINTS.md#846) | [stub](practice/0846-hand-of-straights/) |  |
| 1899 | [Merge Triplets to Form Target Triplet](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) | 🟡 Medium | ⭐ | [💡](HINTS.md#1899) | [stub](practice/1899-merge-triplets-to-form-target-triplet/) |  |
| 763 | [Partition Labels](https://leetcode.com/problems/partition-labels/) | 🟡 Medium | ⭐ | [💡](HINTS.md#763) | [stub](practice/0763-partition-labels/) |  |
| 678 | [Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string/) | 🟡 Medium | ⭐ | [💡](HINTS.md#678) | [stub](practice/0678-valid-parenthesis-string/) |  |
| 860 | [Lemonade Change](https://leetcode.com/problems/lemonade-change/) | 🟢 Easy | ➕ | [💡](HINTS.md#860) | [stub](practice/0860-lemonade-change/) |  |
| 455 | [Assign Cookies](https://leetcode.com/problems/assign-cookies/) | 🟢 Easy | ➕ | [💡](HINTS.md#455) | [stub](practice/0455-assign-cookies/) |  |
| 122 | [Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#122) | [stub](practice/0122-best-time-to-buy-and-sell-stock-ii/) |  |
| 918 | [Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) | 🟡 Medium | 🎁 | [💡](HINTS.md#918) | [stub](practice/0918-maximum-sum-circular-subarray/) |  |
| 978 | [Longest Turbulent Subarray](https://leetcode.com/problems/longest-turbulent-subarray/) | 🟡 Medium | 🎁 | [💡](HINTS.md#978) | [stub](practice/0978-longest-turbulent-subarray/) |  |
| 376 | [Wiggle Subsequence](https://leetcode.com/problems/wiggle-subsequence/) | 🟡 Medium | 🎁 | [💡](HINTS.md#376) | [stub](practice/0376-wiggle-subsequence/) |  |
| 649 | [Dota2 Senate](https://leetcode.com/problems/dota2-senate/) | 🟡 Medium | 🎁 | [💡](HINTS.md#649) | [stub](practice/0649-dota2-senate/) |  |
| 2405 | [Optimal Partition of String](https://leetcode.com/problems/optimal-partition-of-string/) | 🟡 Medium | ➕ | [💡](HINTS.md#2405) | [stub](practice/2405-optimal-partition-of-string/) |  |
| 135 | [Candy](https://leetcode.com/problems/candy/) | 🔴 Hard | 🎁 | [💡](HINTS.md#135) | [stub](practice/0135-candy/) |  |

**17 problems**: ⭐ NeetCode 150 (8) · ➕ core extra (4) · 🎁 bonus (5). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
