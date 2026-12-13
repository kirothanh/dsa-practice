# 208. Implement Trie (Prefix Tree) · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/) · Topic: [Tries](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=trie) · ✍️ [practice](../../practice/0208-implement-trie-prefix-tree/)

## Problem in one sentence
Build a structure with `insert(word)`, `search(word)` (exact word) and `startsWith(prefix)`.

## Key insight: one node per prefix, edges labeled by letters
```text
insert "app", "apple", "bat"

        (root)
        /    \
       a      b
       |      |
       p      a
       |      |
       p*     t*        * = isEnd (a word ends here)
       |
       l
       |
       e*
```
* Walk the word letter by letter, creating missing children (`insert`) or failing on a missing child (`search` / `startsWith`).
* `search("ap")` reaches a node, but it's not marked `isEnd` → false. `startsWith("ap")` only needs the node to exist → true.

## Node representation
* `TrieNode[] children = new TrieNode[26]` (fast, fixed alphabet), or
* `Map<Character, TrieNode>` (any alphabet, less memory for sparse tries).

## Complexity
Each operation O(L) for a word of length L. Space O(total characters inserted × alphabet) with arrays.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 208`
