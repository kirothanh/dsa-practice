# Hints: Backtracking

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="78"></a>
### 78. Subsets  🟡 ⭐

[LeetCode](https://leetcode.com/problems/subsets/) · [reference solution](solved/0078-subsets/)

<details><summary>1 · Pattern</summary>

Include / exclude decision for each element.

</details>

<details><summary>2 · Key idea</summary>

Depth i of the decision tree decides nums[i]; every leaf is one subset (2^n leaves).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i): if i==n: res.add(copy(path)); return; path.add(a[i]); dfs(i+1); path.removeLast(); dfs(i+1)
```

</details>

<a id="39"></a>
### 39. Combination Sum  🟡 ⭐

[LeetCode](https://leetcode.com/problems/combination-sum/) · [reference solution](solved/0039-combination-sum/)

<details><summary>1 · Pattern</summary>

Backtracking where an element can be reused (stay at index i).

</details>

<details><summary>2 · Key idea</summary>

Pass a start index so combinations are not repeated in a different order.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(start, remain): if remain==0 add; for i=start..n-1: if a[i]>remain continue/break(sorted); path.add; dfs(i, remain-a[i]); path.pop
```

</details>

<a id="40"></a>
### 40. Combination Sum II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/combination-sum-ii/)

<details><summary>1 · Pattern</summary>

Sort + skip duplicates at the same depth; each element used once (i+1).

</details>

<details><summary>2 · Key idea</summary>

At one level of the tree, choosing an equal value twice would produce the same combination.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i=start..: if i>start and a[i]==a[i-1] continue; if a[i]>remain break; dfs(i+1, remain-a[i])
```

</details>

<a id="46"></a>
### 46. Permutations  🟡 ⭐

[LeetCode](https://leetcode.com/problems/permutations/)

<details><summary>1 · Pattern</summary>

Backtracking with a 'used' array.

</details>

<details><summary>2 · Key idea</summary>

Each level picks any element not yet used; n! leaves.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(): if len(path)==n add; for i: if used[i] continue; used[i]=true; path.add; dfs(); undo
```

</details>

<a id="90"></a>
### 90. Subsets II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/subsets-ii/)

<details><summary>1 · Pattern</summary>

Sort + skip duplicate choices at the same level.

</details>

<details><summary>2 · Key idea</summary>

Use the 'for loop' form of subsets: every node of the tree is a subset.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(start): res.add(copy); for i=start..: if i>start and a[i]==a[i-1] continue; add; dfs(i+1); pop
```

</details>

<a id="79"></a>
### 79. Word Search  🟡 ⭐

[LeetCode](https://leetcode.com/problems/word-search/)

<details><summary>1 · Pattern</summary>

Grid DFS with in-place visited marking.

</details>

<details><summary>2 · Key idea</summary>

From each cell try to match word[k]; mark the cell, recurse to 4 neighbours, restore the cell.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(r,c,k): if k==len true; if out or board[r][c]!=w[k] false; tmp=board[r][c]; board[r][c]='#'; found=any 4 dirs dfs(.., k+1); restore; return found
```

</details>

<a id="131"></a>
### 131. Palindrome Partitioning  🟡 ⭐

[LeetCode](https://leetcode.com/problems/palindrome-partitioning/)

<details><summary>1 · Pattern</summary>

Choose the next cut position; only recurse if the piece is a palindrome.

</details>

<details><summary>2 · Key idea</summary>

Each level picks the end j of the next piece s[i..j].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i): if i==n add; for j=i..n-1: if isPal(i,j): path.add(s[i..j]); dfs(j+1); pop
```

</details>

<a id="17"></a>
### 17. Letter Combinations of a Phone Number  🟡 ⭐

[LeetCode](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)

<details><summary>1 · Pattern</summary>

One level per digit, one branch per letter.

</details>

<details><summary>2 · Key idea</summary>

Map digits to letters; depth = number of digits.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i, cur): if i==len add cur; for ch in map[d[i]]: dfs(i+1, cur+ch)
```

</details>

<a id="51"></a>
### 51. N-Queens  🔴 ⭐

[LeetCode](https://leetcode.com/problems/n-queens/) · [reference solution](solved/0051-n-queens/)

<details><summary>1 · Pattern</summary>

Place one queen per row; prune with sets for columns and both diagonals.

</details>

<details><summary>2 · Key idea</summary>

Cells on the same '\' diagonal share r-c; on the same '/' diagonal share r+c.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(r): if r==n add board; for c: if c in cols or r-c in d1 or r+c in d2 continue; place; dfs(r+1); remove
```

</details>

<a id="1863"></a>
### 1863. Sum of All Subset XOR Totals  🟢 ➕

[LeetCode](https://leetcode.com/problems/sum-of-all-subset-xor-totals/)

<details><summary>1 · Pattern</summary>

Subsets DFS carrying the XOR so far.

</details>

<details><summary>2 · Key idea</summary>

Each leaf contributes its XOR total.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i, x): if i==n return x; return dfs(i+1, x^a[i]) + dfs(i+1, x)
```

</details>

<a id="77"></a>
### 77. Combinations  🟡 ➕

[LeetCode](https://leetcode.com/problems/combinations/)

<details><summary>1 · Pattern</summary>

Choose k numbers from 1..n with a start index.

</details>

<details><summary>2 · Key idea</summary>

Prune: stop the loop when not enough numbers remain.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(start): if len==k add; for i=start..n-(k-len)+1: add i; dfs(i+1); pop
```

</details>

<a id="47"></a>
### 47. Permutations II  🟡 ➕

[LeetCode](https://leetcode.com/problems/permutations-ii/)

<details><summary>1 · Pattern</summary>

Sort + used[] + skip duplicates.

</details>

<details><summary>2 · Key idea</summary>

Skip a[i] if it equals a[i-1] and a[i-1] is not currently used (that branch was already explored).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if used[i] or (i>0 and a[i]==a[i-1] and !used[i-1]) continue; choose; dfs; undo
```

</details>

<a id="216"></a>
### 216. Combination Sum III  🟡 🎁

[LeetCode](https://leetcode.com/problems/combination-sum-iii/)

<details><summary>1 · Pattern</summary>

Pick k distinct numbers from 1..9 summing to n.

</details>

<details><summary>2 · Key idea</summary>

Same template as Combinations with a remaining-sum prune.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(start, remain): if len==k and remain==0 add; for i=start..9: if i>remain break; add; dfs(i+1, remain-i); pop
```

</details>

<a id="93"></a>
### 93. Restore IP Addresses  🟡 🎁

[LeetCode](https://leetcode.com/problems/restore-ip-addresses/)

<details><summary>1 · Pattern</summary>

4 levels, each taking 1-3 digits.

</details>

<details><summary>2 · Key idea</summary>

A part is valid if 0..255 and has no leading zero (unless it is '0').

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i, parts): if parts==4 and i==n add; for len 1..3: seg=s[i:i+len]; if valid: dfs(i+len, parts+1)
```

</details>

<a id="473"></a>
### 473. Matchsticks to Square  🟡 🎁

[LeetCode](https://leetcode.com/problems/matchsticks-to-square/)

<details><summary>1 · Pattern</summary>

Assign each stick to one of 4 sides; sort descending to fail fast.

</details>

<details><summary>2 · Key idea</summary>

Side length = total/4. Skip a side if it has the same length as a previous side you already tried.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i): if i==n return all sides equal; for s in 0..3: if side[s]+m[i]<=L: side[s]+=m[i]; if dfs(i+1) true; side[s]-=m[i]
```

</details>

<a id="698"></a>
### 698. Partition to K Equal Sum Subsets  🟡 🎁

[LeetCode](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/)

<details><summary>1 · Pattern</summary>

Generalisation of Matchsticks: k buckets.

</details>

<details><summary>2 · Key idea</summary>

Sort descending; prune when a bucket is empty and placing fails (other empty buckets are symmetric).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
same as matchsticks with k buckets; if bucket[j]==0 after undo: break
```

</details>

<a id="52"></a>
### 52. N-Queens II  🔴 🎁

[LeetCode](https://leetcode.com/problems/n-queens-ii/)

<details><summary>1 · Pattern</summary>

Same search as N-Queens, but only count.

</details>

<details><summary>2 · Key idea</summary>

No board building needed: just the three sets.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(r): if r==n return 1; total=0; for c: if safe: place; total+=dfs(r+1); remove; return total
```

</details>

<a id="37"></a>
### 37. Sudoku Solver  🔴 🎁

[LeetCode](https://leetcode.com/problems/sudoku-solver/)

<details><summary>1 · Pattern</summary>

Backtracking over empty cells with row/col/box sets.

</details>

<details><summary>2 · Key idea</summary>

Try digits 1-9 in the next empty cell; undo on failure.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(k): if k==len(empties) true; (r,c)=empties[k]; for d: if allowed: place; if dfs(k+1) true; remove; return false
```

</details>
