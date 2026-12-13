# 10 · Backtracking

[Roadmap](../../README.md) · ← [Heap](../09-heap/README.md) · next → [Graphs](../11-graphs/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Decision tree: Subsets & Combination Sum](https://kirothanh.github.io/dsa-practice/viz.html?id=subsets) · ▶ [N-Queens with pruning](https://kirothanh.github.io/dsa-practice/viz.html?id=n-queens)

**Big idea:** when you must **generate or search all candidates** (subsets, permutations, placements, paths), build each candidate one decision at a time.
That's a DFS over a **decision tree**: **choose → explore → un-choose**. Cut branches early that can't succeed (**pruning**).

---

## 1. The decision tree

Subsets of `[1, 2, 3]`: at depth `i`, decide "take `nums[i]` or not".
```text
                         []
               +1 /             \ skip 1
               [1]                []
          +2 /    \            /      \
        [1,2]     [1]        [2]       []
       +3/  \    /  \       /  \      /  \
   [1,2,3][1,2][1,3][1]  [2,3] [2]  [3]  []     ← 2^3 = 8 leaves = 8 subsets
```
▶ [Watch the tree being explored](https://kirothanh.github.io/dsa-practice/viz.html?id=subsets)

## 2. The universal template

```java
List<List<Integer>> res = new ArrayList<>();
List<Integer> path = new ArrayList<>();

void backtrack(/* state: index, remaining, ... */) {
    if (/* goal reached */) { res.add(new ArrayList<>(path)); return; }   // COPY the path!
    for (/* each choice available now */) {
        if (/* choice is invalid */) continue;     // pruning
        path.add(choice);                          // 1. choose
        backtrack(/* updated state */);            // 2. explore
        path.remove(path.size() - 1);              // 3. un-choose (restore state)
    }
}
```
<details><summary>JavaScript / Python</summary>

```js
const res = [], path = [];
function backtrack(start) {
  res.push([...path]);                    // copy
  for (let i = start; i < nums.length; i++) {
    path.push(nums[i]);
    backtrack(i + 1);
    path.pop();
  }
}
```
```python
res, path = [], []
def backtrack(start):
    res.append(path[:])                   # copy
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1)
        path.pop()
```
</details>

## 3. The family, side by side

| Problem | Choices at each level | Recurse with | Record when |
|---|---|---|---|
| Subsets | elements from `start` | `i + 1` | at **every** node |
| Combinations (k of n) | elements from `start` | `i + 1` | `path.size() == k` |
| Combination Sum (reuse allowed) | candidates from `start` | **`i`** (same index again) | `remain == 0` |
| Permutations | any **unused** element | `used[i] = true` | `path.size() == n` |
| Letter combinations | letters of digit `i` | `i + 1` | `i == digits.length` |
| Palindrome partitioning | end index `j` of the next piece | `j + 1` | `start == n` |
| N-Queens | column in row `r` | `r + 1` | `r == n` |
| Word Search | 4 neighbours | next cell, `k + 1` | `k == word.length` |

## 4. Handling duplicates
Input with duplicates (`[1, 2, 2]`) generates duplicate answers. **Sort**, then at the same tree level skip a value equal to the previous one:
```java
for (int i = start; i < n; i++) {
    if (i > start && nums[i] == nums[i - 1]) continue;   // same level, same value → same subtree
    ...
}
```
For permutations with duplicates: skip `nums[i]` if `nums[i] == nums[i-1] && !used[i-1]`.

## 5. Pruning: the difference between TLE and AC

```text
Combination Sum, candidates sorted [2, 3, 6, 7], target 7
remain 1: try 2 → 2 > 1 → BREAK (3, 6, 7 are bigger too, no need to try them)
```
N-Queens: keep `cols`, `r - c` diagonals and `r + c` anti-diagonals in sets → "is this square attacked?" in O(1).
```text
n = 4                       r - c is constant on "\" diagonals
 . Q . .                    r + c is constant on "/" diagonals
 . . . Q
 Q . . .
 . . Q .
```
▶ [N-Queens step by step](https://kirothanh.github.io/dsa-practice/viz.html?id=n-queens)

## 6. Complexity
Exponential by nature; that's why constraints are tiny (n ≤ 10–20).

| Problem | Leaves | Work |
|---|---|---|
| Subsets | 2ⁿ | O(n · 2ⁿ) (copying each subset) |
| Permutations | n! | O(n · n!) |
| Combination Sum | depends on target / min candidate | exponential |
| N-Queens | < n! thanks to pruning | |

Space: recursion depth + the current path = O(n).

## 7. Backtracking vs. DP
If the question asks to **list** all solutions → backtracking. If it only asks to **count** them or find the **best** one, and subproblems repeat → DP (memoize the backtracking!). See [1-D DP](../13-1d-dp/README.md).

## 8. How to recognize it
* "Return **all** possible …", "generate", "every combination/permutation/partition".
* Constraints like `n ≤ 10`, `n ≤ 15`, board ≤ 9×9.
* Puzzles: N-Queens, Sudoku, word search.

## 9. Pitfalls
* Adding `path` itself instead of a **copy**: every result ends up as the same (eventually empty) list.
* Forgetting to undo (pop / unmark visited) → later branches see stale state.
* Grid DFS: mark the cell visited **before** recursing and restore after.
* Strings in Java: use `StringBuilder` + `setLength(len)` to undo, rather than creating new strings each step (or accept the copy cost for clarity).

## 10. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| copy current path | `new ArrayList<>(path)` | `[...path]` | `path[:]` or `list(path)` |
| remove last | `path.remove(path.size() - 1)` | `path.pop()` | `path.pop()` |
| used flags | `boolean[] used = new boolean[n]` | `const used = new Array(n).fill(false)` | `used = [False] * n` |
| string builder undo | `sb.append(c); ...; sb.deleteCharAt(sb.length() - 1)` | strings are immutable: pass `cur + c` | pass `cur + c` |
| char grid | `char[][] board` | `board[r][c]` | `board[r][c]` |
| built-in combos | none | none | `itertools.combinations`, `permutations`, `product` (fine for checking your answer) |

## 11. Study order
**Subsets** → Subsets II → Combinations → **Combination Sum** → Combination Sum II → Permutations → Permutations II →
Letter Combinations → Palindrome Partitioning → Word Search → **N-Queens** → Sudoku Solver.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 78 | [Subsets](https://leetcode.com/problems/subsets/) | 🟡 Medium | ⭐ | [💡](HINTS.md#78) | [stub](practice/0078-subsets/) | [✅ Java · JS · Python](solved/0078-subsets/) |
| 39 | [Combination Sum](https://leetcode.com/problems/combination-sum/) | 🟡 Medium | ⭐ | [💡](HINTS.md#39) | [stub](practice/0039-combination-sum/) | [✅ Java · JS · Python](solved/0039-combination-sum/) |
| 40 | [Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#40) | [stub](practice/0040-combination-sum-ii/) |  |
| 46 | [Permutations](https://leetcode.com/problems/permutations/) | 🟡 Medium | ⭐ | [💡](HINTS.md#46) | [stub](practice/0046-permutations/) |  |
| 90 | [Subsets II](https://leetcode.com/problems/subsets-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#90) | [stub](practice/0090-subsets-ii/) |  |
| 79 | [Word Search](https://leetcode.com/problems/word-search/) | 🟡 Medium | ⭐ | [💡](HINTS.md#79) | [stub](practice/0079-word-search/) |  |
| 131 | [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | 🟡 Medium | ⭐ | [💡](HINTS.md#131) | [stub](practice/0131-palindrome-partitioning/) |  |
| 17 | [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | 🟡 Medium | ⭐ | [💡](HINTS.md#17) | [stub](practice/0017-letter-combinations-of-a-phone-number/) |  |
| 51 | [N-Queens](https://leetcode.com/problems/n-queens/) | 🔴 Hard | ⭐ | [💡](HINTS.md#51) | [stub](practice/0051-n-queens/) | [✅ Java · JS · Python](solved/0051-n-queens/) |
| 1863 | [Sum of All Subset XOR Totals](https://leetcode.com/problems/sum-of-all-subset-xor-totals/) | 🟢 Easy | ➕ | [💡](HINTS.md#1863) | [stub](practice/1863-sum-of-all-subset-xor-totals/) |  |
| 77 | [Combinations](https://leetcode.com/problems/combinations/) | 🟡 Medium | ➕ | [💡](HINTS.md#77) | [stub](practice/0077-combinations/) |  |
| 47 | [Permutations II](https://leetcode.com/problems/permutations-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#47) | [stub](practice/0047-permutations-ii/) |  |
| 216 | [Combination Sum III](https://leetcode.com/problems/combination-sum-iii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#216) | [stub](practice/0216-combination-sum-iii/) |  |
| 93 | [Restore IP Addresses](https://leetcode.com/problems/restore-ip-addresses/) | 🟡 Medium | 🎁 | [💡](HINTS.md#93) | [stub](practice/0093-restore-ip-addresses/) |  |
| 473 | [Matchsticks to Square](https://leetcode.com/problems/matchsticks-to-square/) | 🟡 Medium | 🎁 | [💡](HINTS.md#473) | [stub](practice/0473-matchsticks-to-square/) |  |
| 698 | [Partition to K Equal Sum Subsets](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) | 🟡 Medium | 🎁 | [💡](HINTS.md#698) | [stub](practice/0698-partition-to-k-equal-sum-subsets/) |  |
| 52 | [N-Queens II](https://leetcode.com/problems/n-queens-ii/) | 🔴 Hard | 🎁 | [💡](HINTS.md#52) | [stub](practice/0052-n-queens-ii/) |  |
| 37 | [Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) | 🔴 Hard | 🎁 | [💡](HINTS.md#37) | [stub](practice/0037-sudoku-solver/) |  |

**18 problems**: ⭐ NeetCode 150 (9) · ➕ core extra (3) · 🎁 bonus (6). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
