# Hints: Tries

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="208"></a>
### 208. Implement Trie (Prefix Tree)  🟡 ⭐

[LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/) · [reference solution](solved/0208-implement-trie-prefix-tree/)

<details><summary>1 · Pattern</summary>

Node = children[26] (or map) + isEnd flag.

</details>

<details><summary>2 · Key idea</summary>

Insert creates missing nodes along the path; search checks isEnd at the last node; startsWith only needs the path.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
insert: n=root; for c: n=n.child[c] ||= new; n.end=true. walk(s): follow children or return null
```

</details>

<a id="211"></a>
### 211. Design Add and Search Words Data Structure  🟡 ⭐

[LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · [reference solution](solved/0211-design-add-and-search-words-data-structure/)

<details><summary>1 · Pattern</summary>

Trie + DFS for the '.' wildcard.

</details>

<details><summary>2 · Key idea</summary>

A '.' must try every child at that position; normal letters follow one child.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(i, node): if i==len return node.end; c=w[i]; if c=='.': any(dfs(i+1,ch) for ch in children) else dfs(i+1, child[c])
```

</details>

<a id="212"></a>
### 212. Word Search II  🔴 ⭐

[LeetCode](https://leetcode.com/problems/word-search-ii/)

<details><summary>1 · Pattern</summary>

Build a trie of words, DFS the board following trie edges.

</details>

<details><summary>2 · Key idea</summary>

The trie prunes paths that are not a prefix of any word. Store the word at its end node and remove it once found.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for each cell dfs(r,c,root): ch=board[r][c]; node=node.child[ch]; if !node return; if node.word: add, node.word=null; mark, recurse 4 dirs, unmark
```

</details>

<a id="720"></a>
### 720. Longest Word in Dictionary  🟡 ➕

[LeetCode](https://leetcode.com/problems/longest-word-in-dictionary/)

<details><summary>1 · Pattern</summary>

Trie + DFS only through nodes that end a word.

</details>

<details><summary>2 · Key idea</summary>

A word qualifies if every prefix is also a word: every node on its path has isEnd.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
insert all; dfs from root only into children with end=true; track the longest (lexicographically smallest on ties)
```

</details>

<a id="648"></a>
### 648. Replace Words  🟡 ➕

[LeetCode](https://leetcode.com/problems/replace-words/)

<details><summary>1 · Pattern</summary>

Trie of roots; for each word walk until the first isEnd.

</details>

<details><summary>2 · Key idea</summary>

The shortest root is the first end marker you meet while walking.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for w: n=root; for i,c: if !n.child[c] break; n=n.child[c]; if n.end: replace w with w[:i+1]; break
```

</details>

<a id="1268"></a>
### 1268. Search Suggestions System  🟡 ➕

[LeetCode](https://leetcode.com/problems/search-suggestions-system/)

<details><summary>1 · Pattern</summary>

Sort + binary search (or a trie storing up to 3 suggestions per node).

</details>

<details><summary>2 · Key idea</summary>

After sorting, all words with a prefix form a contiguous block; take the first 3.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort; for each prefix: i=lowerBound(prefix); take words[i..i+2] that start with prefix
```

</details>

<a id="677"></a>
### 677. Map Sum Pairs  🟡 🎁

[LeetCode](https://leetcode.com/problems/map-sum-pairs/)

<details><summary>1 · Pattern</summary>

Trie where each node stores the sum of values below it.

</details>

<details><summary>2 · Key idea</summary>

On insert add delta = val - oldVal(key) to every node on the path.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
insert(k,v): d=v-map.get(k,0); map[k]=v; for c in k: node=child; node.sum+=d. sum(p): node at p .sum
```

</details>

<a id="421"></a>
### 421. Maximum XOR of Two Numbers in an Array  🟡 🎁

[LeetCode](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/)

<details><summary>1 · Pattern</summary>

Binary trie over bits (from bit 31 down).

</details>

<details><summary>2 · Key idea</summary>

For each number greedily walk to the opposite bit when possible: a 1 in a higher bit beats everything below.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
insert all; for x: n=root; cur=0; for b=31..0: want=1-bit(x,b); if n.child[want]: cur|=1<<b; n=child[want] else n=child[1-want]
```

</details>
